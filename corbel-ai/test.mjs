import test from 'node:test';
import assert from 'node:assert/strict';
import {SignJWT,generateKeyPair} from 'jose';
import {authenticate,validate,reserve,chat} from './logic.mjs';
import {handleFetch,readLimited} from './http.mjs';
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
class Storage{
 constructor(){this.data=new Map()}
 get(k){return this.data.get(k)}
 put(k,v){this.data.set(k,v)}
 transactionSync(fn){return fn()}
}
function limiter(){
 const stores=new Map();
 return {idFromName:name=>name,get(id){
  if(!stores.has(id)){
   const storage=new Storage();
   stores.set(id,{take:(uid,day)=>storage.transactionSync(()=>reserve(storage,uid,Date.now())),closeDay(){storage.put('closed',true)}});
  }
  return stores.get(id);
 }};
}
test('concurrent requests cannot pass per-player cooldown or daily shared quota',async()=>{
 let calls=0;
 const env={LIMIT:limiter(),AI:{async run(){calls++;return {response:'tamam'}}}};
 const same=await Promise.all(Array.from({length:20},()=>chat(env,'same-user',msg)));
 assert.equal(same.filter(r=>r[0]===200).length,1);
 assert.equal(same.filter(r=>r[0]===429&&r[1].error==='slow').length,19);
 assert.equal(calls,1);
 calls=0;
 const shared={LIMIT:limiter(),AI:{async run(){calls++;return {response:'tamam'}}}};
 const many=await Promise.all(Array.from({length:100},(_,i)=>chat(shared,'user-'+i,msg)));
 assert.equal(many.filter(r=>r[0]===200).length,80);
 assert.equal(many.filter(r=>r[0]===429&&r[1].error==='day').length,20);
 assert.equal(calls,80);
});
test('no retry or inference when quota or counter fails',async()=>{
 let calls=0,closed=false;
 const store={take:()=>closed?'day':'ok',closeDay(){closed=true}};
 const env={LIMIT:{get:()=>store,idFromName:x=>x},AI:{run(){calls++;throw Object.assign(Error('quota'),{status:429})}}};
 for(let i=0;i<2;i++)assert.equal((await chat(env,'u',msg))[0],429);
 assert.equal((await chat(env,'other',msg))[0],429);
 store.take=()=>{throw Error()};
 await assert.rejects(chat(env,'u',msg));
 assert.equal(calls,1);
});
function streamRequest(chunks,{cancelled,open=false,headers={}}={}){
 const encoder=new TextEncoder();
 const body=new ReadableStream({
  start(controller){for(const chunk of chunks)controller.enqueue(typeof chunk==='string'?encoder.encode(chunk):chunk);if(!open)controller.close()},
  cancel(){if(cancelled)cancelled.value=true}
 });
 const req=new Request('https://corbel-ai.example/chat',{method:'POST',body,duplex:'half',headers:{Origin:'http://127.0.0.1:54321','Content-Type':'application/json','Authorization':'Bearer demo-token',...headers}});
 if(!('Content-Length' in headers))assert.equal(req.headers.get('Content-Length'),null,'test request must not declare Content-Length');
 return req;
}
test('chat body works without Content-Length and is capped by actual bytes read',async()=>{
 let verified=0,received;
 const deps={verify:async(token,project)=>{verified++;assert.equal(token,'demo-token');assert.equal(project,'demo');return 'uid'},runChat:async(env,uid,messages)=>{received=messages;return [200,{reply:'ok'}]}};
 const ok=await handleFetch(streamRequest([JSON.stringify({messages:msg})]),{PROJECT:'demo'},deps);
 assert.equal(ok.status,200);
 assert.deepEqual(received,msg);
 assert.equal(ok.headers.get('Access-Control-Allow-Origin'),'http://127.0.0.1:54321');
 assert.equal(verified,1);
 const cancelled={value:false};
 const big=await handleFetch(streamRequest([JSON.stringify({messages:[{role:'user',content:'x'.repeat(12001)}]})],{cancelled,open:true}),{PROJECT:'demo'},deps);
 assert.equal(big.status,413);
 assert.equal(cancelled.value,true,'oversized stream should be cancelled');
 verified=0;received=null;
 const declared=await handleFetch(streamRequest([JSON.stringify({messages:msg})],{headers:{'Content-Length':'12001'}}),{PROJECT:'demo'},deps);
 assert.equal(declared.status,413);
 assert.equal(verified,0,'declared oversize is rejected before auth or reading');
 const lie=await handleFetch(streamRequest(['x'.repeat(12001)],{headers:{'Content-Length':'10'}}),{PROJECT:'demo'},deps);
 assert.equal(lie.status,413,'actual stream size wins over a smaller header');
 const invalid=await handleFetch(streamRequest([JSON.stringify({messages:msg})],{headers:{'Content-Length':'abc'}}),{PROJECT:'demo'},deps);
 assert.equal(invalid.status,413);
 const badJson=await handleFetch(streamRequest(['{']),{PROJECT:'demo'},deps);
 assert.equal(badJson.status,400);
 const extra=await handleFetch(streamRequest([JSON.stringify({messages:msg,extra:1})]),{PROJECT:'demo'},deps);
 assert.equal(extra.status,400);
});
test('readLimited rejects empty and over-limit buffers',async()=>{
 const empty=new Request('https://x/',{method:'POST',body:new ReadableStream({start(c){c.close()}}),duplex:'half'});
 await assert.rejects(readLimited(empty),e=>e.status===413);
 const chunks=[new Uint8Array(6000),new Uint8Array(6001)];
 const req=new Request('https://x/',{method:'POST',body:new ReadableStream({start(c){for(const x of chunks)c.enqueue(x);c.close()}}),duplex:'half'});
 assert.equal(req.headers.get('Content-Length'),null);
 await assert.rejects(readLimited(req),e=>e.status===413);
});
