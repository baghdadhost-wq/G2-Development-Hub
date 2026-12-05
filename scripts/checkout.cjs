'use strict';
const cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),{validateLock,read}=require('./core.cjs');
const root=path.resolve(process.argv[2]||'workspace'),lock=validateLock(read('projects.lock.json'));
fs.mkdirSync(root,{recursive:true});
for(const [key,p] of Object.entries(lock.projects)){
 const dir=path.join(root,key);
 if(fs.existsSync(dir))throw Error('refuse to overwrite '+dir);
 fs.mkdirSync(dir);
 const git=(...args)=>cp.execFileSync('git',['-C',dir,...args],{stdio:'inherit'});
 git('init');git('remote','add','origin','https://github.com/'+p.repository+'.git');git('fetch','--depth','1','origin',p.revision);git('checkout','--detach','FETCH_HEAD');
 const actual=cp.execFileSync('git',['-C',dir,'rev-parse','HEAD'],{encoding:'utf8'}).trim();if(actual!==p.revision)throw Error('revision mismatch');
}
