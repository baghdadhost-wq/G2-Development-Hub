'use strict';
const fs=require('node:fs'),path=require('node:path');
const expected={lab:{repository:'baghdadhost-wq/G2-Virtual-Lab',license:'MIT',workflows:['tests.yml','emulation.yml','peer-compatibility.yml']},app:{repository:'baghdadhost-wq/Faceclaw-Extended',license:'GPL-3.0',workflows:['tests.yml','secret-scan.yml','extended-ios.yml','dependency-audit.yml']}};
function validateLock(lock){
 if(lock.schema!==1||Object.keys(lock.projects||{}).sort().join(',')!=='app,lab')throw Error('invalid lock schema');
 for(const [key,ex] of Object.entries(expected)){const p=lock.projects[key];if(p.repository!==ex.repository||p.branch!=='main'||p.license!==ex.license||!/^[a-f0-9]{40}$/.test(p.revision)||JSON.stringify(p.workflows)!==JSON.stringify(ex.workflows))throw Error('invalid project '+key)}
 return lock;
}
function validateTasks(graph){
 if(graph.schema!==1||!Array.isArray(graph.tasks))throw Error('invalid task schema');
 const map=new Map();
 for(const t of graph.tasks){if(!/^H\d{3}$/.test(t.id)||map.has(t.id)||!['hub','lab','app','both'].includes(t.project)||!['implemented','verified','ready','pending','blocked','deferred'].includes(t.state)||!Array.isArray(t.depends)||typeof t.title!=='string')throw Error('invalid task '+t.id);map.set(t.id,t)}
 function walk(id,trail){if(trail.has(id))throw Error('dependency cycle '+id);const t=map.get(id);if(!t)throw Error('unknown dependency '+id);for(const d of t.depends)walk(d,new Set([...trail,id]))}
 for(const t of map.values()){walk(t.id,new Set());if(t.state==='verified'&&(!t.evidence||!t.depends.every(d=>map.get(d).state==='verified')))throw Error('unverified dependency/evidence '+t.id)}
 return graph;
}
function nextTasks(graph){validateTasks(graph);const done=new Set(graph.tasks.filter(t=>t.state==='verified').map(t=>t.id));return graph.tasks.filter(t=>['ready','pending'].includes(t.state)&&t.depends.every(d=>done.has(d))).sort((a,b)=>(a.priority??100)-(b.priority??100))}
function selectRun(runs,sha){return runs.filter(r=>r.head_sha===sha).sort((a,b)=>b.id-a.id||b.run_attempt-a.run_attempt)[0]||null}
function selectWorkflowRun(runs,sha,file){return selectRun(runs.filter(r=>r.path==='.github/workflows/'+file),sha)}
function gate(report){
 if(report?.evidenceErrors?.length)return false;
 const projects=report?.projects;
 if(!projects||Object.keys(projects).sort().join(',')!=='app,lab')return false;
 return Object.entries(expected).every(([key,ex])=>{
  const p=projects[key];
  return p&&p.repository===ex.repository&&/^[a-f0-9]{40}$/.test(p.revision||'')&&Array.isArray(p.workflows)&&p.workflows.length===ex.workflows.length&&ex.workflows.every(file=>{
   const matches=p.workflows.filter(w=>w.file===file);if(matches.length!==1)return false;
   const r=matches[0].run;return r&&r.head_sha===p.revision&&r.status==='completed'&&r.conclusion==='success';
  });
 });
}
function read(name){return JSON.parse(fs.readFileSync(path.join(__dirname,'..',name),'utf8'))}
module.exports={validateLock,validateTasks,nextTasks,selectRun,selectWorkflowRun,gate,read};
