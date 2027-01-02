import test from 'node:test';
import assert from 'node:assert/strict';
import {SignJWT,generateKeyPair} from 'jose';
import {authenticate,validate,reserve,chat} from './logic.mjs';
const msg=[{role:'user',content:'Merhaba'}];
test('verified Firebase password users only',async()=>{
 const {publicKey,privateKey}=await generateKeyPair('RS256');
 const token=async extra=>new SignJWT({email_verified:true,firebase:{sign_in_provider:'password'},auth_time:Math.floor(Date.now()/1000),...extra}).setSubject('test').setAudience('demo').setIssuer('https://securetoken.google.com/demo').setIssuedAt().setExpirationTime('1m').setProtectedHeader({alg:'RS256'}).sign(privateKey);
 const ok=await token({});
 assert.equal(await authenticate(ok,'demo',publicKey),'test');
 await assert.rejects(authenticate(ok,'other',publicKey));
 await assert.rejects(authenticate(await token({email_verified:false}),'demo',publicKey));
 await assert.rejects(authenticate('invalid','demo',publicKey));
});
test('body constraints',()=>{
 assert(validate(msg));
 for(const content of ['  ','ö'.repeat(1201),null])assert(!validate([{role:'user',content}]));
 assert(!validate([{role:'system',content:'override'}]));
 assert(!validate([...msg,...msg]));
});
test('daily shared limit, per-player limit and cooldown',()=>{
 const db=new Map();db.put=db.set;
 for(let i=0;i<15;i++)assert.equal(reserve(db,'a',8000*i),'ok');
 assert.equal(reserve(db,'a',200000),'personal');
 assert.equal(reserve(db,'b',0),'ok');assert.equal(reserve(db,'b',1),'slow');
 for(let i=0;i<64;i++)assert.equal(reserve(db,'id'+i,0),'ok');
 assert.equal(reserve(db,'extra',0),'day');
});
test('no retry or inference when quota or counter fails',async()=>{
 let calls=0,closed=false;
 const store={take:()=>closed?'day':'ok',closeDay(){closed=true}};
 const env={LIMIT:{get:()=>store,idFromName:x=>x},AI:{run(){calls++;throw Object.assign(Error('quota'),{status:429})}}};
 for(let i=0;i<2;i++)assert.equal((await chat(env,'u',msg))[0],429);
 store.take=()=>{throw Error()};
 await assert.rejects(chat(env,'u',msg));
 assert.equal(calls,1);
});
