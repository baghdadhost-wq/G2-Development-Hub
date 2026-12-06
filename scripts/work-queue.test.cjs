'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),{validate,current}=require('./work-queue.cjs'),{read}=require('./hardware-gate.cjs');
const q=()=>read('WORK_QUEUE.json'),p=()=>read('HARDWARE_STAGES.json');
test('actual queue validates',()=>{const r=current();a.ok(r.tasks>=16);a.equal(r.physicalParity,false)});
test('foreign repository forbidden',()=>{let x=q();x.policy.writable.push('baghdadhost-wq/Even-G2');a.throws(()=>validate(x,p()),/repository boundary/)});
test('cannot promote acceptance from scoped CI',()=>{let x=q();x.checkpoint.acceptedStages.push('S01');a.throws(()=>validate(x,p()),/acceptance mismatch/)});
test('cannot verify without actual successful evidence',()=>{let x=q();let t=x.tasks.find(t=>t.state==='ready');t.state='verified_scoped';a.throws(()=>validate(x,p()),/without success/)});
test('pending requires tracked CI even when real queue has no pending tasks',()=>{let x=q();let task=x.tasks.find(t=>t.state==='ready');task.state='pending_ci';task.pending={revision:x.checkpoint.latestLab,run:1,jobName:'synthetic negative control'};a.throws(()=>validate(x,p()),/pending CI/)});
test('duplicate historical job rejected',()=>{let x=q();x.completedScoped.push(x.completedScoped[0]);a.throws(()=>validate(x,p()),/duplicate evidence/)});
