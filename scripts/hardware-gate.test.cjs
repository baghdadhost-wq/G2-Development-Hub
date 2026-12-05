'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),{validateHardware,current,read}=require('./hardware-gate.cjs');
test('actual plan has valid sequential stages and reports gate',()=>{const r=current();a.equal(typeof r.hardwareGate,'boolean');a.equal(r.stages.length,9)});
test('later stages cannot be started before dependencies',()=>{let p=read('HARDWARE_STAGES.json'),t=read('task-state.json');p.stages[2].state='in_progress';a.throws(()=>validateHardware(p,t),/sequence/)});
test('unverified hardware blocks system development',()=>{let p=read('HARDWARE_STAGES.json'),t=read('task-state.json');t.tasks.find(x=>x.id==='H020').state='ready';a.throws(()=>validateHardware(p,t),/system work/)});
test('missing evidence fails closed',()=>{let p=read('HARDWARE_STAGES.json'),t=read('task-state.json');p.stages[0].evidence=[];a.throws(()=>validateHardware(p,t),/evidence/)});
test('CI alone cannot close physical comparison',()=>{let p=read('HARDWARE_STAGES.json'),t=read('task-state.json');for(const s of p.stages){s.state='verified';s.evidence=[{kind:'ci',revision:'a'.repeat(40),run:1,scope:'synthetic test'}]}a.throws(()=>validateHardware(p,t),/physical evidence/)});
