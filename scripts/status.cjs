'use strict';
const fs=require('node:fs'),{validateLock,validateTasks,nextTasks,selectRun,gate,read}=require('./core.cjs');
const api=async route=>{
 const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'G2-Development-Hub'};
 if(process.env.GH_TOKEN)headers.Authorization='Bearer '+process.env.GH_TOKEN;
 const response=await fetch('https://api.github.com'+route,{headers,signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('GitHub API '+response.status+' '+route);
 return response.json();
};
async function main(){
 const lock=validateLock(read('projects.lock.json')),tasks=validateTasks(read('task-state.json')),projects={};
 for(const [key,p] of Object.entries(lock.projects)){
  const branch=await api('/repos/'+p.repository+'/branches/'+p.branch);
  const workflows=[];
  for(const file of p.workflows){
   const runs=await api('/repos/'+p.repository+'/actions/workflows/'+file+'/runs?head_sha='+p.revision+'&per_page=30');
   const run=selectRun(runs.workflow_runs,p.revision);
   workflows.push({file,run:run?{id:run.id,status:run.status,conclusion:run.conclusion,url:run.html_url,head_sha:run.head_sha}:null});
  }
  projects[key]={repository:p.repository,revision:p.revision,main:branch.commit.sha,drift:branch.commit.sha!==p.revision,workflows};
 }
 const report={schema:1,checkedAt:new Date().toISOString(),projects,next:nextTasks(tasks).map(t=>({id:t.id,project:t.project,title:t.title}))};
 report.pinnedWorkflowGate=gate(report);
 report.releaseReady=false; // signed install, hardware acceptance and artifact checks are separate.
 const rows=['# G2 Development Hub — exact-commit status','','Pinned workflow gate: '+(report.pinnedWorkflowGate?'PASS':'NOT QUALIFIED'),'','This is CI evidence, not signed installation or physical qualification.','','| Project | Pinned SHA | Main drift | Workflow | Result |','|---|---|---|---|---|'];
 for(const p of Object.values(projects))for(const w of p.workflows)rows.push('| '+p.repository.split('/')[1]+' | '+p.revision.slice(0,8)+' | '+(p.drift?'yes':'no')+' | '+w.file+' | '+(w.run?'['+(w.run.conclusion||w.run.status)+']('+w.run.url+')':'no exact run')+' |');
 rows.push('','## Eligible work',...report.next.map(t=>'- '+t.id+' — '+t.title),'','No automatic release or cross-repo writes.');
 const md=rows.join('\n')+'\n';
 fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/status.json',JSON.stringify(report,null,2)+'\n');fs.writeFileSync('reports/status.md',md);if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,md);
 console.log(md);
 if(process.argv.includes('--require-green')&&!report.pinnedWorkflowGate)process.exitCode=1;
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
