import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initializeApp,deleteApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,sendEmailVerification,applyActionCode,reload,signOut,signInWithEmailAndPassword} from 'firebase/auth';
import {disableNetwork,enableNetwork,getFirestore,connectFirestoreEmulator,getDocFromServer as read,collection,getDocs,doc,updateDoc,deleteDoc,setDoc,serverTimestamp,setLogLevel} from 'firebase/firestore';
import {profile,send,register,watch,change} from './friends.js';
import {randomUUID} from 'node:crypto';
const projectId='demo-corbel';
const host='http://127.0.0.1:9099';
const denied = p=>assert.rejects(p,{code:'permission-denied'});
setLogLevel('silent');
test('verified accounts and private friend lifecycle',{timeout:45000},async t=>{
  async function client(name) {
    const app=initializeApp({projectId,apiKey:'demo-only'},randomUUID());
    t.after(()=>deleteApp(app));
    const auth=getAuth(app);
    connectAuthEmulator(auth,host,{disableWarnings:true});
    const db=getFirestore(app);
    connectFirestoreEmulator(db,'127.0.0.1',8087);
    const email=randomUUID()+'@example.test',password=randomUUID();
    const {user}=await createUserWithEmailAndPassword(auth,email,password);
    const id=user.uid;
    await denied(register(db,id,name));
    await sendEmailVerification(user);
    const codes=await (await fetch(host+'/emulator/v1/projects/'+projectId+'/oobCodes')).json();
    await applyActionCode(auth,codes.oobCodes.find(c=>c.email===email).oobCode);
    await reload(user);
    await signOut(auth);
    await signInWithEmailAndPassword(auth,email,password);
    await register(db,id,name);
    return {db,id,auth,p:await read(profile(db,id))};
  }
  const a=await client('Alice'),b=await client('Bob'),c=await client('Carol');
  const link=(u,x=a,y=b)=>doc(u.db,'links',x.id+'_'+y.id);
  await denied(getDocs(collection(c.db,'profiles')));
  await denied(register(c.db,a.id,'Fake'));
  await assert.rejects(send(a.db,a.p,a.id),/code/);
  await denied(setDoc(link(a),{sender:a.id,receiver:b.id,state:'friends',created:serverTimestamp()}));
  const received=new Promise((resolve,reject)=>{
    const stop=watch(b.db,b.id,(docs,cache)=>{if(!cache && docs.length){stop();resolve(docs[0])}},reject);
    t.after(stop);
  });
  await send(a.db,a.p,b.id);
  const incoming=await received;
  await denied(send(a.db,a.p,c.id));
  await denied(send(b.db,b.p,a.id));
  await denied(read(link(c)));
  await denied(deleteDoc(link(c)));
  await denied(updateDoc(link(a),{state:'friends'}));
  await denied(updateDoc(link(b),{state:'friends',receiver:c.id}));
  await change(b.db,incoming,true);
  assert.equal((await read(link(a))).data().state,'friends');
  await assert.rejects(change(b.db,incoming,false),/changed/);
  const name=x=>doc(x.db,'names','alice');
  await denied(setDoc(name(b),{uid:b.id}));
  await setDoc(name(a),{uid:a.id});
  assert.equal((await read(name(b))).data().uid,a.id);
  await denied(getDocs(collection(b.db,'names')));
  await denied(deleteDoc(name(b)));
  await deleteDoc(name(a));
  const status=x=>doc(x.db,'presence',a.id);
  await setDoc(status(a),{at:serverTimestamp(),status:'world'});
  await denied(read(status(c)));
  assert.equal((await read(status(b))).data().status,'world');
  await denied(setDoc(doc(a.db,'blocks',a.id,'users',b.id),{at:serverTimestamp()}));
  await socialRules(a,b,c,link,denied);
  await change(a.db,await read(link(a)),false);
  await denied(read(doc(link(b),"sessions","current")));
  await denied(read(status(b))); await send(b.db,b.p,a.id);
  await change(a.db,await read(link(a,b,a)),false);
  const block=doc(a.db,"blocks",a.id,"users",c.id);
  await setDoc(block,{at:serverTimestamp()});
  await denied(send(c.db,c.p,a.id));
  await deleteDoc(block);
  await send(c.db,c.p,a.id);
  await change(c.db,await read(link(c,c,a)),false);
  await signOut(a.auth);
  await denied(read(profile(a.db,b.id)));
});
import {sendText,phase} from './social.js';
async function socialRules(a,b,c,link,denied) {
  const room=x=>doc(link(x),'sessions','current');
  const ring={caller:a.id,sid:randomUUID(),kind:'game',at:serverTimestamp(),v:1,phase:'ring'};
  await denied(setDoc(room(b),ring));
  await setDoc(room(a),ring);
  await denied(read(room(c)));
  await denied(updateDoc(room(a),{phase:'accepted'}));
  await denied(updateDoc(room(b),{phase:'answer',answer:'invalid'}));
  await phase(b.db,room(b),ring.sid,'accepted');
  await denied(updateDoc(room(a),{phase:'offer',offer:'a'.repeat(32769)}));
  await phase(a.db,room(a),ring.sid,'offer',{offer:'test'});
  await phase(b.db,room(b),ring.sid,'answer',{answer:'test'});
  await phase(a.db,room(a),ring.sid,'closed');
  await denied(updateDoc(room(b),{phase:'accepted'}));
  await denied(setDoc(room(a),{...ring,sid:randomUUID()}));
  await assert.rejects(sendText(a.db,link(a),a.id,'a'.repeat(1501)),/length/);
  await denied(sendText(c.db,link(c),c.id,'test'));
  await denied(sendText(a.db,link(a),b.id,'test'));
  await disableNetwork(b.db); await sendText(a.db,link(a),a.id,'<script>literal</script>');
  await denied(sendText(a.db,link(a),a.id,'flood'));
  await enableNetwork(b.db); const clock=(await read(doc(link(b),'clocks',a.id))).data();
  const message=x=>doc(link(x),'messages',clock.mid);
  assert.equal((await read(message(b))).data().body,'<script>literal</script>');
  await denied(read(message(c)));
  await denied(updateDoc(message(a),{body:'modified'}));
  await denied(setDoc(doc(link(b),'reads',a.id),{at:serverTimestamp()}));
  await setDoc(doc(link(b),'reads',b.id),{at:serverTimestamp()});
}

// Direct REST helpers for bypass checks against the Firestore emulator.
const restBase='http://127.0.0.1:8087/v1/projects/demo-corbel/databases/(default)/documents';
const authBase='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1';
const fullName=path=>'projects/demo-corbel/databases/(default)/documents/'+path;
const S=stringValue=>({stringValue});
const I=integerValue=>({integerValue:String(integerValue)});
const A=values=>({arrayValue:{values}});
const Z=()=>({nullValue:null});
const timestampValue=ms=>({timestampValue:new Date(ms).toISOString()});
const randomId=()=>{const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';return Array.from({length:20},()=>chars[Math.floor(Math.random()*chars.length)]).join('')};
async function restJson(url,{method='GET',token,body}={}){
  const res=await fetch(url,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body)});
  const text=await res.text();
  let json=null;try{json=JSON.parse(text)}catch{}
  return {status:res.status,json,text};
}
async function directCommit(token,writes){
  return restJson(restBase+':commit',{method:'POST',token,body:{writes}});
}
async function directGet(token,path){
  const out=await restJson(restBase+'/'+path,{token});
  return out.status===200?out.json:null;
}
async function adminPatch(path,fields){
  const out=await restJson(restBase+'/'+path,{method:'PATCH',token:'owner',body:{fields}});
  assert.equal(out.status,200,'admin seed failed: '+out.text);
}
function writeDoc(path,fields,transforms=[]){
  const write={update:{name:fullName(path),fields}};
  if(transforms.length)write.updateTransforms=transforms.map(fieldPath=>({fieldPath,setToServerValue:'REQUEST_TIME'}));
  return write;
}
function restDelete(path){return {delete:fullName(path)}}
async function authUser(verified=true){
  const email=randomUUID()+'@example.test',password=randomUUID();
  const signUp=await restJson(authBase+'/accounts:signUp?key=demo-only',{method:'POST',body:{email,password,returnSecureToken:true}});
  assert.equal(signUp.status,200,'auth signUp failed: '+signUp.text);
  const uid=signUp.json.localId;
  if(!verified)return {uid,token:signUp.json.idToken,email};
  const sent=await restJson(authBase+'/accounts:sendOobCode?key=demo-only',{method:'POST',body:{requestType:'VERIFY_EMAIL',idToken:signUp.json.idToken}});
  assert.equal(sent.status,200,'auth sendOobCode failed: '+sent.text);
  const codes=await (await fetch(host+'/emulator/v1/projects/'+projectId+'/oobCodes')).json();
  const code=codes.oobCodes.find(c=>c.email===email).oobCode;
  const applied=await restJson(authBase+'/accounts:update?key=demo-only',{method:'POST',body:{oobCode:code}});
  assert.equal(applied.status,200,'auth verify failed: '+applied.text);
  const signIn=await restJson(authBase+'/accounts:signInWithPassword?key=demo-only',{method:'POST',body:{email,password,returnSecureToken:true}});
  assert.equal(signIn.status,200,'auth signIn failed: '+signIn.text);
  return {uid,token:signIn.json.idToken,email};
}
async function createProfile(user,name){
  const out=await directCommit(user.token,[writeDoc('profiles/'+user.uid,{name:S(name)})]);
  assert.equal(out.status,200,'profile create failed: '+out.text);
}
function linkFields(from,to,state='pending',created=false){
  return {sender:S(from.uid),receiver:S(to.uid),fromName:S(from.name),toName:S(to.name),state:S(state),...created?{created:Z()}:{}};
}
async function directMessageWrite(token,linkPath,sender,body,{mid=randomId(),clockFields,clockTransforms=['at','times.t0'],messageFields={},messageSender=sender,messageBody=body,writes}={}){
  const old=await directGet('owner',`${linkPath}/clocks/${sender}`);
  const oldFields=old?.fields;
  const oldN=oldFields?.n?Number(oldFields.n.integerValue):0;
  const oldBodies=oldFields?.bodies?.arrayValue?.values?.map(v=>v.stringValue)||[];
  const oldTimes=oldFields?.times?.mapValue?.fields;
  const hasHistory=oldN>=1&&oldN<=15&&oldBodies.length===15
    &&oldTimes&&Array.from({length:15},(_,i)=>'t'+i).every(k=>k in oldTimes);
  const n=hasHistory?Math.min(oldN+1,15):1;
  const bodies=[body,...(hasHistory?oldBodies.slice(0,14):Array(14).fill(''))];
  const times={};
  for(let i=0;i<15;i++)times['t'+i]=i===0?Z():hasHistory?oldTimes['t'+(i-1)]:Z();
  const fields={at:Z(),mid:S(mid),n:I(n),bodies:A(bodies.map(S)),times:{mapValue:{fields:times}}};
  Object.assign(fields,clockFields||{});
  const message={v:I(1),sender:S(messageSender),body:S(messageBody),at:Z(),...messageFields};
  const batch=writes||[
    writeDoc(`${linkPath}/clocks/${sender}`,fields,clockTransforms),
    writeDoc(`${linkPath}/messages/${mid}`,message,['at'])
  ];
  return {mid,result:await directCommit(token,batch)};
}
function freshHistoryFields(body,mid){
  const times={};
  for(let i=0;i<15;i++)times['t'+i]=Z();
  return {at:Z(),mid:S(mid),n:I(1),bodies:A([S(body),...Array.from({length:14},()=>S(''))]),times:{mapValue:{fields:times}}};
}

test('direct Firestore REST API cannot bypass verification, friendship, blocking or chat spam limits',{timeout:60000},async()=>{
  const d=await authUser(),e=await authUser(),f=await authUser(),u=await authUser(false);
  d.name='Dora';e.name='Erin';f.name='Finn';
  await createProfile(d,d.name);await createProfile(e,e.name);await createProfile(f,f.name);
  const linkPath=`links/${d.uid}_${e.uid}`;
  const pendingLimits=await directCommit(d.token,[
    writeDoc('limits/'+d.uid,{target:S(e.uid)},['at']),
    writeDoc(linkPath,linkFields(d,e,'pending',true),['created'])
  ]);
  assert.equal(pendingLimits.status,200,'direct friend request should work: '+pendingLimits.text);

  // Unverified, anonymous and non-member API calls are refused.
  assert.equal((await restJson(restBase+'/profiles/'+d.uid)).status,403);
  assert.equal((await restJson(restBase+'/'+linkPath,{token:u.token})).status,403);
  assert.equal((await restJson(restBase+'/'+linkPath,{token:f.token})).status,403);
  assert.equal((await directMessageWrite(f.token,linkPath,f.uid,'merhaba')).result.status,403);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'beklemede')).result.status,403,'pending link cannot carry a message');
  assert.equal((await directGet(f.token,`${linkPath}/messages/doesnotexist0000000`)),null);

  // Only the receiver can accept; other members cannot rewrite fields or spoof sender.
  const accept=await directCommit(e.token,[{
    update:{name:fullName(linkPath),fields:{state:S('friends')}},updateMask:{fieldPaths:['state']}
  }]);
  assert.equal(accept.status,200,'receiver accept failed: '+accept.text);
  assert.equal((await directCommit(d.token,[{
    update:{name:fullName(linkPath),fields:{state:S('pending')}},updateMask:{fieldPaths:['state']}
  }])).status,403);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'spoof',{messageSender:e.uid})).result.status,403);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'clock-other',{writes:[writeDoc(`${linkPath}/clocks/${e.uid}`,freshHistoryFields('x','A'.repeat(20)),['at','t0'])]})).result.status,403);

  const first=await directMessageWrite(d.token,linkPath,d.uid,'bir');
  assert.equal(first.result.status,200,'first direct message failed: '+first.result.text);
  assert.equal((await directGet(e.token,`${linkPath}/messages/${first.mid}`)).fields.body.stringValue,'bir');
  assert.equal((await restJson(restBase+'/'+`${linkPath}/messages/${first.mid}`,{token:f.token})).status,403);

  // Immediate second write: cooldown is enforced by the server even with valid clock history.
  const second=await directMessageWrite(d.token,linkPath,d.uid,'iki');
  assert.equal(second.result.status,403,'cooldown bypass must be denied');
  // Clock-only write or message-only write cannot bypass the paired commit checks.
  const fakeMid=randomId();
  const clockOnly=writeDoc(`${linkPath}/clocks/${d.uid}`,freshHistoryFields('yalnız-saat',fakeMid),['at','t0']);
  assert.equal((await directCommit(d.token,[clockOnly])).status,403);
  const msgOnly=writeDoc(`${linkPath}/messages/${fakeMid}`,{v:I(1),sender:S(d.uid),body:S('yalnız-mesaj'),at:Z()},['at']);
  assert.equal((await directCommit(d.token,[msgOnly])).status,403);

  await new Promise(resolve=>setTimeout(resolve,1300));
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'BIR')).result.status,403,'case-variant duplicate must be denied');
  await new Promise(resolve=>setTimeout(resolve,1300));
  const resetMid=randomId();
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'sıfırla',{
    mid:resetMid,clockFields:freshHistoryFields('sıfırla',resetMid)
  })).result.status,403,'forged fresh history must be denied');
  await new Promise(resolve=>setTimeout(resolve,1300));
  const alteredMid=randomId();
  const oldClock=await directGet('owner',`${linkPath}/clocks/${d.uid}`);
  const previousBodies=oldClock.fields.bodies.arrayValue.values.map(v=>v.stringValue);
  const alteredBodies=['üç','sahte',...previousBodies.slice(2)].map(S);
  assert.equal(alteredBodies.length,15);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'üç',{
    mid:alteredMid,clockFields:{bodies:A(alteredBodies)}
  })).result.status,403,'rewriting previous history must be denied');

  await new Promise(resolve=>setTimeout(resolve,1300));
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'iki')).result.status,200);
  for(const body of ['üç','dört','beş']){
    await new Promise(resolve=>setTimeout(resolve,1300));
    const sent=await directMessageWrite(d.token,linkPath,d.uid,body);
    assert.equal(sent.result.status,200,'legit message denied: '+body+' '+sent.result.text);
  }
  await new Promise(resolve=>setTimeout(resolve,1300));
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'altı')).result.status,403,'5 messages / 15 seconds bypass must be denied');

  // Seed a full 15-message history through the emulator's admin bypass to test the 15/30s cap.
  const now=Date.now();
  const bodies=Array.from({length:15},(_,i)=>'seed-'+i);
  const seedTimes=oldest=>[
    now-2000,now-13500,now-14000,now-14500,now-16000,
    now-17000,now-18000,now-19000,now-20000,now-21000,
    now-22000,now-23000,now-24000,now-25000,now-oldest
  ];
  async function seedClock(oldest){
    const times=seedTimes(oldest);
    const fields={at:timestampValue(times[0]),mid:S('S'.repeat(20)),n:I(15),bodies:A(bodies.map(S)),times:{mapValue:{fields:{}}}};
    times.forEach((t,i)=>fields.times.mapValue.fields['t'+i]=timestampValue(t));
    await adminPatch(`${linkPath}/clocks/${d.uid}`,fields);
  }
  await seedClock(26000);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'on altı')).result.status,403,'15 messages / 30 seconds bypass must be denied');
  await seedClock(31000);
  assert.equal((await directMessageWrite(d.token,linkPath,d.uid,'on yedi')).result.status,200,'older history should allow a new message');

  // Existing at/mid-only clocks from the deployed schema migrate once after the cooldown.
  await adminPatch(`${linkPath}/clocks/${d.uid}`,{at:timestampValue(Date.now()-2000),mid:S('L'.repeat(20))});
  const migrated=await directMessageWrite(d.token,linkPath,d.uid,'taşındı');
  assert.equal(migrated.result.status,200,'legacy clock migration failed: '+migrated.result.text);

  // Messages and clocks are immutable once stored.
  const latest=await directGet('owner',`${linkPath}/clocks/${d.uid}`);
  const latestMid=latest.fields.mid.stringValue;
  assert.equal((await directCommit(d.token,[{
    update:{name:fullName(`${linkPath}/messages/${latestMid}`),fields:{body:S('değiştirildi')}},updateMask:{fieldPaths:['body']}
  }])).status,403);
  assert.equal((await directCommit(d.token,[restDelete(`${linkPath}/messages/${latestMid}`)])).status,403);
  assert.equal((await directCommit(d.token,[restDelete(`${linkPath}/clocks/${d.uid}`)])).status,403);

  // Blocking removes the friendship atomically and blocks new requests in both directions.
  const blockPath=`blocks/${e.uid}/users/${d.uid}`;
  assert.equal((await directCommit(e.token,[writeDoc(blockPath,{at:Z()},['at'])])).status,403,'block must delete the link in the same commit');
  const blocked=await directCommit(e.token,[writeDoc(blockPath,{at:Z()},['at']),restDelete(linkPath)]);
  assert.equal(blocked.status,200,'atomic block failed: '+blocked.text);
  assert.equal((await restJson(restBase+'/'+`${linkPath}/messages/${latestMid}`,{token:d.token})).status,403);
  assert.equal((await directCommit(d.token,[writeDoc(`${linkPath}/clocks/${d.uid}`,freshHistoryFields('engelli','B'.repeat(20)),['at','t0']),writeDoc(`${linkPath}/messages/${'B'.repeat(20)}`,{v:I(1),sender:S(d.uid),body:S('engelli'),at:Z()},['at'])])).status,403);
  assert.equal((await directCommit('owner',[restDelete('limits/'+d.uid)])).status,200);
  const retry=await directCommit(d.token,[
    writeDoc('limits/'+d.uid,{target:S(e.uid)},['at']),
    writeDoc(`links/${d.uid}_${e.uid}`,linkFields(d,e,'pending',true),['created'])
  ]);
  assert.equal(retry.status,403,'blocked user must not send a new friend request');
  assert.equal((await directGet(e.token,blockPath))!==null,true,'block record remains visible to its owner');
});
