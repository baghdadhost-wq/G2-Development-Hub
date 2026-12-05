'use strict';
const {read}=require('./hardware-gate.cjs');
const WRITABLE=['baghdadhost-wq/G2-Virtual-Lab','baghdadhost-wq/G2-Development-Hub','baghdadhost-wq/Faceclaw-Extended'];
const FORBIDDEN=['baghdadhost-wq/Even-G2'];
const sha=v=>typeof v==='string'&&/^[a-f0-9]{40}$/.test(v);
const positive=v=>Number.isSafeInteger(v)&&v>0;
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
function validEvidence(e){return e&&sha(e.revision)&&positive(e.run)&&positive(e.job)&&['success','failure'].includes(e.conclusion)&&nonempty(e.scope)&&e.physicalVerified===false}
function validate(q,plan){
 if(q.schema!==1||JSON.stringify(q.policy.writable)!==JSON.stringify(WRITABLE)||JSON.stringify(q.policy.forbidden)!==JSON.stringify(FORBIDDEN))throw Error('repository boundary');
 const cp=q.checkpoint;
 if(!sha(cp.reviewedLab)||!sha(cp.latestLab)||!positive(cp.reviewedRun)||!Array.isArray(cp.pendingRuns)||!cp.pendingRuns.every(positive)||cp.physicalParity!==false)throw Error('checkpoint');
 if(JSON.stringify(cp.acceptedStages)!==JSON.stringify(plan.stages.filter(s=>s.state==='verified').map(s=>s.id))||cp.acceptanceStage!==plan.stages.find(s=>s.state!=='verified')?.id)throw Error('acceptance mismatch');
 const stages=new Set(plan.stages.map(s=>s.id)),seen=new Set(),jobs=new Set();
 if(!Array.isArray(q.completedScoped)||!q.completedScoped.every(e=>validEvidence(e)&&stages.has(e.stage)&&nonempty(e.id)))throw Error('historical evidence');
 for(const e of q.completedScoped){if(jobs.has(e.job))throw Error('duplicate evidence job');jobs.add(e.job)}
 if(!Array.isArray(q.tasks)||!q.tasks.length)throw Error('tasks');
 for(const t of q.tasks){
  if(seen.has(t.id)||!nonempty(t.id)||!stages.has(t.stage)||!['ready','blocked','pending_ci','verified_scoped'].includes(t.state)||![t.next,t.blocker,t.scope].every(nonempty))throw Error('task scope');
  seen.add(t.id);
  if(t.evidence&&(!validEvidence(t.evidence)||!q.completedScoped.some(e=>e.id===t.id&&e.job===t.evidence.job&&JSON.stringify(e)===JSON.stringify(t.evidence))))throw Error('task evidence mismatch');
  if(t.state==='verified_scoped'&&t.evidence?.conclusion!=='success')throw Error('verified task without success');
  if(t.state==='pending_ci'){
   const p=t.pending;if(!p||!sha(p.revision)||!positive(p.run)||!cp.pendingRuns.includes(p.run)||!nonempty(p.jobName))throw Error('pending CI reference');
  }else if(t.pending)throw Error('stale pending reference');
 }
 return {tasks:q.tasks.length,ready:q.tasks.filter(t=>t.state==='ready').map(t=>({id:t.id,stage:t.stage,next:t.next})),pending:q.tasks.filter(t=>t.state==='pending_ci').map(t=>({id:t.id,stage:t.stage,...t.pending})),verifiedScoped:q.tasks.filter(t=>t.state==='verified_scoped').map(t=>t.id),blocked:q.tasks.filter(t=>t.state==='blocked').map(t=>({id:t.id,blocker:t.blocker})),historicalSuccess:q.completedScoped.filter(e=>e.conclusion==='success').length,historicalFailure:q.completedScoped.filter(e=>e.conclusion==='failure').length,physicalParity:false};
}
function current(){return validate(read('WORK_QUEUE.json'),read('HARDWARE_STAGES.json'))}
module.exports={validate,current};
if(require.main===module)console.log(JSON.stringify(current(),null,2));
