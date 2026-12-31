import {doc,getDocFromServer,setDoc,writeBatch,serverTimestamp,collection,query,where,or,onSnapshot,runTransaction} from 'firebase/firestore';

export const profile = (db,uid) => doc(db,'profiles',uid);
export const codePattern = /^[A-Za-z0-9]{20,40}$/;
export async function register(db,uid,name) {
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(name)) throw Error('name');
  await setDoc(profile(db,uid),{name});
}
export async function send(db,user,target) {
  if (!codePattern.test(target) || user.id === target) throw Error('code');
  const dest = await getDocFromServer(profile(db,target));
  if (!dest.exists()) throw Error('code');
  const batch = writeBatch(db);
  batch.set(doc(db,'limits',user.id),{at:serverTimestamp(),target});
  batch.set(doc(db,'links',user.id+'_'+target),{
    sender:user.id,receiver:target,fromName:user.data().name,toName:dest.data().name,
    state:'pending',created:serverTimestamp()
  });
  await batch.commit();
}
export function change(db,snapshot,accept) {
  return runTransaction(db,async tx=>{
    const fresh = await tx.get(snapshot.ref);
    if (!fresh.exists() || !fresh.data().created.isEqual(snapshot.data().created)
      || fresh.data().state !== snapshot.data().state) throw Error('changed');
    if (accept) tx.update(snapshot.ref,{state:'friends'});
    else tx.delete(snapshot.ref);
  });
}
export function watch(db,uid,receive,error) {
  const q = query(collection(db,'links'),or(where('sender','==',uid),where('receiver','==',uid)));
  return onSnapshot(q,{includeMetadataChanges:true},s=>{
    if (!s.metadata.hasPendingWrites) receive(s.docs,s.metadata.fromCache);
  },error);
}
