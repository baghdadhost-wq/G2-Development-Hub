'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),{validateLock,validateTasks,nextTasks,selectRun,selectWorkflowRun,gate,read}=require('./core.cjs');
const fixture=()=>({schema:1,tasks:[
 {id:'H900',project:'app',title:'base',state:'ready',depends:[]},
 {id:'H901',project:'both',title:'dependent',state:'pending',depends:['H900']},
 {id:'H902',project:'lab',title:'deferred',state:'deferred',depends:[]},
 {id:'H903',project:'lab',title:'independent',state:'ready',depends:[]},
 {id:'H904',project:'hub',title:'blocked',state:'blocked',depends:[]}
]});
test('real project lock and changing dependency graph are valid',()=>{
 validateLock(read('projects.lock.json'));const g=validateTasks(read('task-state.json'));const map=new Map(g.tasks.map(t=>[t.id,t]));
 for(const t of nextTasks(g)){a.ok(['ready','pending'].includes(t.state));a.ok(t.depends.every(id=>map.get(id).state==='verified'));}
});
test('eligibility changes only when dependencies are verified',()=>{
 const g=fixture(),ids=()=>nextTasks(g).map(t=>t.id);
 a.deepEqual(ids(),['H900','H903']);g.tasks[0].state='implemented';a.deepEqual(ids(),['H903']);
 g.tasks[0].state='verified';g.tasks[0].evidence='actual run';a.deepEqual(ids(),['H901','H903']);
});
test('reject mutable ref and unknown repository',()=>{let l=read('projects.lock.json');l.projects.app.revision='main';a.throws(()=>validateLock(l));l=read('projects.lock.json');l.projects.lab.repository='other/repo';a.throws(()=>validateLock(l))});
test('reject missing dependencies and cycles',()=>{let g=fixture();g.tasks[0].depends=['H999'];a.throws(()=>validateTasks(g),/unknown dependency/);g=fixture();g.tasks[0].depends=['H901'];a.throws(()=>validateTasks(g),/cycle/)});
test('verified work must have evidence and verified dependencies',()=>{const g=fixture();g.tasks[1].state='verified';g.tasks[1].evidence='run';a.throws(()=>validateTasks(g),/unverified dependency/);g.tasks[0].state='verified';a.throws(()=>validateTasks(g),/unverified dependency/)});
test('choose latest run for exact SHA only',()=>{const runs=[{id:3,head_sha:'other',conclusion:'success'},{id:1,head_sha:'pin',conclusion:'success'},{id:2,head_sha:'pin',conclusion:'failure'}];a.equal(selectRun(runs,'pin').id,2);a.equal(selectRun(runs,'missing'),null)});
function report(){const {projects}=read('projects.lock.json');for(const p of Object.values(projects))p.workflows=p.workflows.map(file=>({file,run:{head_sha:p.revision,status:'completed',conclusion:'success'}}));return {projects};}
test('gate fails closed for missing, queued, failed, wrong-SHA or duplicate workflows and missing projects',()=>{
 a.equal(gate(report()),true);
 for(const change of [
  r=>r.projects.lab.workflows[0].run=null,
  r=>r.projects.lab.workflows[0].run.status='queued',
  r=>r.projects.lab.workflows[0].run.conclusion='failure',
  r=>r.projects.lab.workflows[0].run.head_sha='0'.repeat(40),
  r=>r.projects.lab.workflows.pop(),
  r=>r.projects.lab.workflows[0]=r.projects.lab.workflows[1],
  r=>delete r.projects.app,
  r=>r.projects={},
  r=>r.projects.app.repository='other/repo'
 ]){const r=report();change(r);a.equal(gate(r),false);}
});

test('batch workflow evidence is selected by exact workflow path and SHA',()=>{
 const runs=[{id:6,path:'.github/workflows/tests.yml',head_sha:'other'},{id:5,path:'.github/workflows/secret-scan.yml',head_sha:'pin'},{id:4,path:'.github/workflows/tests.yml',head_sha:'pin'}];
 a.equal(selectWorkflowRun(runs,'pin','tests.yml').id,4);
 a.equal(selectWorkflowRun(runs,'pin','missing.yml'),null);
 const r=report();r.evidenceErrors=['rate limited'];a.equal(gate(r),false);
});

test('integration audit uses exact locked code and scoped evidence, no duplicate or invented gap IDs',()=>{
 const audit=read('integration-audit.json'),lock=read('projects.lock.json'),graph=read('task-state.json');
 a.equal(audit.schema,1);
 for(const key of ['lab','app']){
  a.equal(audit.auditedCode[key],lock.projects[key].revision);
  a.match(audit.documentationUpdates[key],/^[a-f0-9]{40}$/);
 }
 a.equal(audit.fresh.appRevision,audit.auditedCode.app);
 a.equal(audit.fresh.labRevision,audit.auditedCode.lab);
 a.equal(audit.fresh.failed,0);a.equal(audit.fresh.skipped,0);
 a.equal(audit.ios.revision,audit.auditedCode.app);
 a.match(audit.ios.sha256,/^[a-f0-9]{64}$/);
 a.equal(new Set(audit.evidence.map(e=>e.id)).size,audit.evidence.length);
 for(const e of audit.evidence){a.equal(e.state,'verified');a.ok(Number.isSafeInteger(e.run)&&Number.isSafeInteger(e.job)&&e.result&&e.limit&&e.source);}
 a.equal(new Set(audit.gaps.map(e=>e.task)).size,audit.gaps.length);
 for(const gap of audit.gaps){const task=graph.tasks.find(t=>t.id===gap.task);a.ok(task&&gap.reuse&&gap.remaining);if(task.state==='verified'){a.equal(gap.task,'H015');a.deepEqual(audit.followup.liveHostVerified,task.evidence.liveHostVerified);a.ok(task.evidence.liveHostVerified.run>0);}}
});

 test('eligible firmware-first tasks are prioritized without bypassing dependencies',()=>{const g=fixture();g.tasks[0].priority=20;g.tasks[1].priority=1;g.tasks[3].priority=2;a.deepEqual(nextTasks(g).map(t=>t.id),['H903','H900']);g.tasks[0].state='verified';g.tasks[0].evidence='actual run';a.deepEqual(nextTasks(g).map(t=>t.id),['H901','H903']);});
