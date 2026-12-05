'use strict';
const fs=require('node:fs'),{validateLock,validateTasks,nextTasks,selectWorkflowRun,gate,read}=require('./core.cjs');
async function api(route){
 const base={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'G2-Development-Hub'};
 const auth=process.env.GH_TOKEN;
 const attempt=token=>fetch('https://api.github.com'+route,{headers:token?{...base,Authorization:'Bearer '+token}:base,signal:AbortSignal.timeout(30000)});
 let response=await attempt(auth);
 // Repo-scoped read-only token may lack peer access. Public anonymous fallback only.
 if(auth&&[401,403,404].includes(response.status)){await response.body?.cancel();response=await attempt(null);}
 if(!response.ok){const remaining=response.headers.get('x-ratelimit-remaining');throw Error('GitHub API '+response.status+' '+route+(remaining===null?'':' (rate remaining '+remaining+')'));}
 return response.json();
}
async function main(){
 const lock=validateLock(read('projects.lock.json')),tasks=validateTasks(read('task-state.json')),projects={},evidenceErrors=[];
 const attempt=async route=>{try{return await api(route)}catch(e){evidenceErrors.push(e.message);return null}};
 for(const [key,p] of Object.entries(lock.projects)){
  const branch=await attempt('/repos/'+p.repository+'/branches/'+p.branch);
  const batch=await attempt('/repos/'+p.repository+'/actions/runs?head_sha='+p.revision+'&per_page=100');
  let runs=[];
  if(batch){
   if(!Array.isArray(batch.workflow_runs)||!Number.isInteger(batch.total_count)||batch.total_count>batch.workflow_runs.length)evidenceErrors.push('Incomplete workflow list: '+p.repository);
   else runs=batch.workflow_runs;
  }
  const main=branch?.commit?.sha||null;
  if(branch&&!/^[a-f0-9]{40}$/.test(main||''))evidenceErrors.push('Invalid branch evidence: '+p.repository);
  const workflows=p.workflows.map(file=>{const run=selectWorkflowRun(runs,p.revision,file);return {file,run:run?{id:run.id,status:run.status,conclusion:run.conclusion,url:run.html_url,head_sha:run.head_sha}:null}});
  projects[key]={repository:p.repository,revision:p.revision,main,drift:main===null?null:main!==p.revision,workflows};
 }
 const report={schema:1,checkedAt:new Date().toISOString(),projects,evidenceErrors,next:nextTasks(tasks).map(t=>({id:t.id,project:t.project,title:t.title}))};
 report.pinnedWorkflowGate=gate(report);
 report.releaseReady=false;
 report.hardware=require('./hardware-gate.cjs').current();
 report.workQueue=require('./work-queue.cjs').current();
 const rows=['# G2 Development Hub — exact-commit status','','Pinned workflow gate: '+(report.pinnedWorkflowGate?'PASS':'NOT QUALIFIED'),'','This is CI evidence, not signed installation or physical qualification.','','| Project | Pinned SHA | Main drift | Workflow | Result |','|---|---|---|---|---|'];
 for(const p of Object.values(projects))for(const w of p.workflows)rows.push('| '+p.repository.split('/')[1]+' | '+p.revision.slice(0,8)+' | '+(p.drift===null?'unknown':p.drift?'yes':'no')+' | '+w.file+' | '+(w.run?'['+(w.run.conclusion||w.run.status)+']('+w.run.url+')':'no exact run')+' |');
 if(evidenceErrors.length)rows.push('','## Evidence retrieval failures',...evidenceErrors.map(e=>'- '+e));
 rows.push('','## Hardware qualification','Gate: '+(report.hardware.hardwareGate?'recorded pass':'BLOCKED'),'Next stage: '+(report.hardware.nextStage||'none'),...report.hardware.stages.map(s=>'- '+s.id+' — '+s.title+': '+s.state));
 rows.push('','## Independent implementation lanes (not acceptance)',...report.hardware.parallelWork.map(l=>'- '+l.stage+' — '+l.scope+': '+l.state+' (run '+l.run+')'));
 rows.push('','## Durable work queue (scoped evidence only)','Tasks: '+report.workQueue.tasks,'Historical successful jobs: '+report.workQueue.historicalSuccess,'Historical failed jobs: '+report.workQueue.historicalFailure,...report.workQueue.pending.map(t=>'- Pending '+t.stage+' '+t.id+' (run '+t.run+')'),...report.workQueue.ready.map(t=>'- Ready '+t.stage+' '+t.id+': '+t.next));
 rows.push('','## Eligible work',...report.next.map(t=>'- '+t.id+' — '+t.title),'','No automatic release or cross-repo writes.');
 const md=rows.join('\n')+'\n';
 fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/status.json',JSON.stringify(report,null,2)+'\n');fs.writeFileSync('reports/status.md',md);if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,md);
 console.log(md);
 if(evidenceErrors.length||process.argv.includes('--require-green')&&!report.pinnedWorkflowGate)process.exitCode=1;
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
