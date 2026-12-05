'use strict';
const fs=require('node:fs'),path=require('node:path');
const ids=Array.from({length:9},(_,i)=>'S'+String(i).padStart(2,'0'));
function validateHardware(plan,tasks){
 if(plan.schema!==1||!Array.isArray(plan.stages)||plan.stages.length!==ids.length)throw Error('invalid hardware stage plan');
 let earlier=true;const active=[];
 for(let i=0;i<ids.length;i++){
  const s=plan.stages[i],deps=i?[ids[i-1]]:[];
  if(s.id!==ids[i]||JSON.stringify(s.depends)!==JSON.stringify(deps)||!['pending','in_progress','blocked','verified'].includes(s.state)||!Array.isArray(s.accept)||!s.accept.length)throw Error('invalid hardware stage '+ids[i]);
  if((s.state==='verified'||s.state==='in_progress')&&!earlier)throw Error('stage out of sequence '+s.id);
  if(s.state==='verified'){
   if(!Array.isArray(s.evidence)||!s.evidence.length||!s.evidence.every(e=>typeof e.scope==='string'&&e.scope.length>0&&((e.kind==='ci'&&/^[a-f0-9]{40}$/.test(e.revision)&&Number.isSafeInteger(e.run)&&e.run>0)||(e.kind==='physical'&&typeof e.reference==='string'&&e.reference.length>0))))throw Error('missing stage evidence '+s.id);
   if(i===8&&!s.evidence.some(e=>e.kind==='physical'))throw Error('physical evidence required');
  } else {if(s.state==='blocked'&&!s.blocker)throw Error('missing blocker');if(s.state==='in_progress')active.push(s.id);earlier=false;}
 }
 if(active.length>1)throw Error('multiple active stages');
 const parallel=plan.parallelWork?.lanes;
 if(!Array.isArray(parallel)||parallel.length!==5)throw Error('invalid parallel work plan');
 const seen=new Set();
 for(const lane of parallel){
  if(!ids.slice(2,7).includes(lane.stage)||seen.has(lane.stage)||!['pending','in_progress','blocked','tested'].includes(lane.state)||typeof lane.scope!=='string'||!lane.scope||!Array.isArray(lane.jobs)||!lane.jobs.length||!lane.jobs.every(x=>typeof x==='string'&&x.length)||JSON.stringify(lane.dependsOnAccepted)!=='["S00"]'||!/^[a-f0-9]{40}$/.test(lane.revision)||!Number.isSafeInteger(lane.run)||lane.run<=0)throw Error('invalid parallel lane');
  seen.add(lane.stage);
  if(['in_progress','tested'].includes(lane.state)&&plan.stages[0].state!=='verified')throw Error('parallel work prerequisite missing');
 }
 const map=new Map(tasks.tasks.map(t=>[t.id,t]));
 const ready=earlier&&['H016','H017','H019'].every(id=>map.get(id)?.state==='verified');
 if(['H020','H021','H022'].some(id=>['ready','implemented','verified','in_progress'].includes(map.get(id)?.state))&&!ready)throw Error('system work before hardware acceptance');
 return {hardwareGate:ready,nextStage:plan.stages.find(s=>s.state!=='verified')?.id||null,physicalParity:ready?'recorded evidence; independent review still required':'unverified',stages:plan.stages.map(s=>({id:s.id,title:s.title,state:s.state})),parallelWork:parallel.map(l=>({stage:l.stage,id:l.id,state:l.state,scope:l.scope,jobs:l.jobs,run:l.run,revision:l.revision}))};
}
function read(name){return JSON.parse(fs.readFileSync(path.join(__dirname,'..',name),'utf8'))}
function current(){return validateHardware(read('HARDWARE_STAGES.json'),read('task-state.json'))}
module.exports={validateHardware,current,read};
if(require.main===module)console.log(JSON.stringify(current(),null,2));
