import test from 'node:test';
import assert from 'node:assert/strict';
import {chatGuard} from './chat-guard.js';
test('repeat, invisible characters, time limits, failed send and isolation',()=>{
 let t=0;
 const guard=chatGuard(()=>t);
 assert.ok(guard('a','\u200b').reason);
 guard('a','  merhaba  dünya ');
 assert.ok(guard('a','MERHABA\u200b   DÜNYA').reason);
 assert.ok(guard('a','başka').reason);
 assert.ok(!guard('b','merhaba dünya').reason);
 for(let i=1;i<=4;i++){t+=1300;assert.ok(!guard('a',String(i)).reason)}
 t=10000;assert.ok(guard('a','burst').reason);
 t=15000;guard('a','new').cancel();assert.ok(!guard('a','new').reason);
 t=29999;assert.ok(guard('a','merhaba dünya').reason);
 t=30000;assert.ok(!guard('a','merhaba dünya').reason);
});
test('limits multi-recipient floods',()=>{
 const guard=chatGuard(()=>0);
 for(let i=0;i<15;i++)assert.ok(!guard(i,'hi').reason);
 assert.ok(guard(15,'hi').reason);
});
