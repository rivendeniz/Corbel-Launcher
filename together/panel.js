import {mountAI} from './ai.js';
import {sessionStore} from './session.js';
import {social} from './social.js';
import {initializeApp} from 'firebase/app';
import {initializeAuth,inMemoryPersistence,signInWithEmailAndPassword,createUserWithEmailAndPassword,
  sendEmailVerification,sendPasswordResetEmail,signOut,reload} from 'firebase/auth';
import {getFirestore,getDocFromServer,doc,setDoc,deleteDoc} from 'firebase/firestore';
import {profile,register,send,change,watch} from './friends.js';

export function start(config,body,panel,iceServers,ai) {
  const app=initializeApp(config,'together');
  const auth=initializeAuth(app,{persistence:document.querySelector('meta[name="corbel-session"]')?sessionStore(config):inMemoryPersistence});
  auth.languageCode='tr';
  let resetAI,aiRequested=false;let db=getFirestore(app),stop,session,epoch=0,busy=false;
  const node=(tag,...items)=>{const n=document.createElement(tag); n.append(...items); return n};
  const row=(...items)=>node('div',...items);
  const field=(label,type='text')=>{
    const n=node('input'); n.type=type; n.placeholder=label; n.setAttribute('aria-label',label);return n;
  };
  const msg=node('output');
  msg.setAttribute('role','status');
  const errors={
    'session-store':'Oturum kaydedilemedi. Windows profilini kontrol et.',
    busy:'Önce etkin oturumu sonlandır.',
    length:'Mesaj 1–1500 karakter olmalı.',
    name:'Takma ad 3–20 harf, rakam veya alt çizgi içermeli (A-Z).',
    code:'Kendi kodun dışında geçerli bir arkadaş kodu gir.',
    changed:'İstek değişti. Listeyi kontrol et.',
    'auth/too-many-requests':'Çok fazla deneme yapıldı. Daha sonra tekrar dene.',
    'auth/weak-password':'Daha güçlü bir parola seç.',
    'auth/invalid-credential':'E-posta veya parola hatalı.',
    'auth/invalid-email':'Geçerli bir e-posta gir.',
    'auth/email-already-in-use':'Kayıt tamamlanamadı. Giriş yapmayı veya parola sıfırlamayı dene.',
    'permission-denied':'İşlem reddedildi. Bekleyen istekleri kontrol et ve 30 saniye bekle.'
  };
  function fail(e) {msg.textContent=errors[e.code || e.message] || 'İşlem tamamlanamadı. Bağlantıyı ve Firebase ayarlarını kontrol et.'}
  async function run(fn) {
    if(busy)return;
    busy=true;
    msg.textContent='İşleniyor…';
    try {await fn(); if(msg.textContent==='İşleniyor…')msg.textContent='';}
    catch(e){fail(e)}
    finally {busy=false}
  }
  const button=(label,fn)=>{
    const n=node('button',label);
    n.type='button';
    n.onclick=()=>run(fn);
    return n;
  };
  function clear() {resetAI?.reset?.();resetAI?.dispose?.();resetAI=null;epoch++;stop?.();stop=null;body.replaceChildren();msg.textContent=''}
  panel.addEventListener('close',()=>{
    aiRequested=false;
    resetAI?.close?.();
    if(!session)clear();
  });
  panel.addEventListener('corbel-ai',()=>{if(resetAI)resetAI.open();else aiRequested=true});

  /* Dedicated Corbel AI page: a separate dialog with only the AI chat.
     It shares the Firebase auth instance with Together but never renders
     friends, profiles, TURN or world-sharing controls. */
  let aiEpoch=0,aiBusy=false,aiReset=null;
  const aiMsg=node('output');
  aiMsg.setAttribute('role','status');
  function aiFail(e) {aiMsg.textContent=errors[e.code || e.message] || 'İşlem tamamlanamadı. Bağlantıyı ve Firebase ayarlarını kontrol et.'}
  async function aiRun(fn) {
    if(aiBusy)return;
    aiBusy=true;
    aiMsg.textContent='İşleniyor…';
    try {await fn(); if(aiMsg.textContent==='İşleniyor…')aiMsg.textContent='';}
    catch(e){aiFail(e)}
    finally {aiBusy=false}
  }
  const aiButton=(label,fn)=>{
    const n=node('button',label);
    n.type='button';
    n.onclick=()=>aiRun(fn);
    return n;
  };
  function clearAI() {
    aiReset?.reset?.();aiReset?.dispose?.();aiReset=null;
    aiEpoch++;
    if(ai)ai.body.replaceChildren();
    aiMsg.textContent='';
  }
  if(ai)ai.panel.addEventListener('close',clearAI);
  let hadSession=false;
  auth.onAuthStateChanged(user=>{
    const signedOut=hadSession&&!user;
    hadSession=!!user;
    if(!signedOut)return;
    clearAI();
    if(ai?.panel.open)ai.panel.close();
  });
  async function aiVerify(){
    await sendEmailVerification(auth.currentUser);
    aiMsg.textContent='Doğrulama e-postası gönderildi.';
  }
  async function showAI() {
    if(!ai)return;
    clearAI();
    if(!ai.panel.open)return;
    const version=aiEpoch;
    await auth.authStateReady();
    if(version!==aiEpoch || !ai.panel.open)return;
    const user=auth.currentUser;
    if(!user) {
      const email=field('E-posta','email'),pass=field('Together parolası','password');
      pass.autocomplete='current-password';
      const login=async create=>{
        const password=pass.value;
        pass.value='';
        if(create && password.length<10) throw {code:'auth/weak-password'};
        await (create?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth,email.value.trim(),password);
        await showAI();
        if(create)await aiVerify();
      };
      pass.onkeydown=e=>{if(e.key==='Enter')aiRun(()=>login(false))};
      ai.body.append(node('small','Corbel AI yalnızca doğrulanmış Together hesabıyla çalışır. Ayrı sosyal hesap kullan; Minecraft parolanı yazma.'),
        email,pass,row(aiButton('Giriş yap',()=>login(false)),aiButton('Kayıt ol',()=>login(true))),
        aiButton('Parolamı unuttum',async()=>{
          await sendPasswordResetEmail(auth,email.value.trim());
          aiMsg.textContent='Kayıtlı adres için sıfırlama bağlantısını kontrol et.';
        }),aiMsg);
      return;
    }
    if(!user.emailVerified) {
      ai.body.append(node('small','Corbel AI için e-posta adresini doğrula: '+user.email),
        node('small','Doğrulama e-postasındaki bağlantıya bas, sonra buradan denetle.'),
        row(aiButton('Doğruladım',async()=>{
          await reload(user);await user.getIdToken(true);await showAI();
        }),aiButton('Tekrar gönder',aiVerify)),aiMsg);
      return;
    }
    const inbox=node('section');
    inbox.className='corbel-ai-only';
    aiReset=mountAI({user,node,inbox,standalone:true});
    ai.body.append(inbox);
    aiReset.open();
  }
  async function show() {
    clear();
    if(!panel.open)return;
    const version=epoch;
    await auth.authStateReady();
    if(version!==epoch||!panel.open)return;
    const user=auth.currentUser;
    const exit=button('Çıkış yap',async()=>{
      resetAI?.reset?.();resetAI?.dispose?.();resetAI=null;
      await signOut(auth);
      session?.dispose();session=null;
      await show();
    });
    if(!user) {
      const email=field('E-posta','email'),pass=field('Together parolası','password');
      pass.autocomplete='current-password';
      const login=async create=>{
        const password=pass.value;
        pass.value='';
        if(create && password.length<10) throw {code:'auth/weak-password'};
        await (create?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth,email.value.trim(),password);
        await show();
        if(create)await verify();
      };
      pass.onkeydown=e=>{if(e.key==='Enter')run(()=>login(false))};
      body.append(node('small','Ayrı sosyal hesap • Minecraft parolanı kullanma. Yeni parola en az 10 karakter olmalı. Rust sürümünde oturum bu Windows hesabında saklanır. Ortak bilgisayarda Çıkış yap düğmesini kullan.'),
        email,pass,row(button('Giriş yap',()=>login(false)),button('Kayıt ol',()=>login(true))),
        button('Parolamı unuttum',async()=>{
          await sendPasswordResetEmail(auth,email.value.trim());
          msg.textContent='Kayıtlı adres için sıfırlama bağlantısını kontrol et.';
        }),msg);
      return;
    }
    body.append(row(node('small',user.email),exit),msg);
    if(!user.emailVerified) {
      body.append(node('small','E-posta adresini doğruladıktan sonra buraya dön.'),
        row(button('Doğruladım',async()=>{
          await reload(user);await user.getIdToken(true);await show();
        }),button('Tekrar gönder',verify)));
      return;
    }
    const self=await getDocFromServer(profile(db,user.uid));
    if(version!==epoch)return;
    if(!self.exists()) {
      const name=field('Kalıcı takma ad');
      body.append(node('small','Kodunu bilenler takma adını görebilir. Bu ad Minecraft kimliği değildir.'),
        row(name,button('Profili oluştur',async()=>{await register(db,user.uid,name.value.trim());await show()})));
      return;
    }
    const code=field('Arkadaş kodun');code.value=user.uid;code.readOnly=true;
    const target=field('Arkadaşının kodu'),filter=field('İsim veya kodla filtrele','search');
    const list=node('section'),status=node('small','Liste yükleniyor…');
    body.append(node('strong',self.data().name+' · Arkadaş kodun'),
      row(code,button('Kopyala',async()=>{code.select();await navigator.clipboard.writeText(user.uid);msg.textContent='Kod kopyalandı.'})),
      row(target,button('İstek gönder',async()=>{await send(db,self,target.value.trim());target.value='';msg.textContent='İstek gönderildi.'})),
      filter,status,list);
    const listing=doc(db,'names',self.data().name.toLowerCase());
    const lookup=field('Tam kullanıcı adı');
    const result=node('small');
    const toggle=button('Adla bulunmayı aç',async()=>{
      const mine=(await getDocFromServer(listing)).data()?.uid===user.uid;
      if(mine)await deleteDoc(listing);
      else await setDoc(listing,{uid:user.uid});
      toggle.textContent=mine?'Adla bulunmayı aç':'Adla bulunmayı kapat';
    });
    toggle.disabled=true;
    getDocFromServer(listing).then(s=>{
      if(s.exists()&&s.data().uid!==user.uid){toggle.textContent='Ad alınmış · kod kullan';return}
      if(s.exists())toggle.textContent='Adla bulunmayı kapat';
      toggle.disabled=false;
    }).catch(()=>toggle.textContent='Ad dizini kullanılamıyor');
    body.append(row(lookup,button('Adı ara',async()=>{
      const name=lookup.value.trim().toLowerCase();
      target.value='';result.textContent='';
      if(!/^[a-z0-9_]{3,20}$/.test(name))throw Error('name');
      const found=(await getDocFromServer(doc(db,'names',name))).data();
      if(!found||found.uid===user.uid){result.textContent='Eşleşme yok.';return}
      target.value=found.uid;result.textContent='İstek göndermeden önce yukarıdaki kodu arkadaşınla doğrula.';
    })),result,node('small','Adla bulunmayı açarsan doğrulanmış üyeler tam adınla kodunu bulabilir.'),toggle);
    session=social({db,user,body,panel,node,row,button,field,fail,iceServers});
    const inbox=node('section'),people=node('section'),hint=node('small','Arkadaşlar yükleniyor…');
    inbox.className='corbel-inbox';
    const messages=button('Mesajlar',()=>{
      people.hidden=!people.hidden;
      messages.setAttribute('aria-expanded',String(!people.hidden));
      mark.textContent=people.hidden?'+':'−';
    });
    const mark=node('span','+');mark.className='corbel-inbox-mark';mark.setAttribute('aria-hidden','true');messages.append(mark);
    messages.setAttribute('aria-expanded','false');
    people.hidden=true;
    people.append(hint);
    inbox.append(messages,people);
    resetAI=mountAI({user,node,inbox});
    body.prepend(inbox);
    if(aiRequested){aiRequested=false;resetAI.open();}
    session.placeChat(inbox);
    body.append(filter,status,list);
    function showRecipients(docs,cached){
      const recipients=[];
      for(const item of docs){
        const d=item.data();
        if(d.state!=='friends')continue;
        const incoming=d.receiver===user.uid;
        const id=incoming?d.sender:d.receiver;
        const name=incoming?d.fromName:d.toName;
        recipients.push(button(name+' · Sohbeti aç',()=>session.openChat(id)));
      }
      if(!recipients.length){
        hint.textContent=cached?'Arkadaş listesi için bağlantı bekleniyor…':'Henüz onaylanmış arkadaşın yok. İsteğin kabul edilince burada sohbet başlatabilirsin.';
        recipients.push(hint,button('Arkadaş ekle',()=>{target.focus();target.scrollIntoView({block:'center'})}));
      }
      people.replaceChildren(...recipients);
    }
    let items=[];
    function draw() {
      list.replaceChildren();
      for(const item of items) {
        const d=item.data(),incoming=d.receiver===user.uid,friend=d.state==='friends';
        const label=incoming?d.fromName:d.toName;
        const uid=incoming?d.sender:d.receiver;
        if(!(label+' '+uid).toLowerCase().includes(filter.value.trim().toLowerCase()))continue;
        const actions=row();
        if(incoming&&!friend)actions.append(button('Kabul et',()=>change(db,item,true)),session.block(uid,label,item.ref));
        actions.append(button(friend?'Arkadaşlıktan çıkar':incoming?'Reddet':'Geri çek',async()=>{
          if(!friend || confirm(label+' arkadaşlıktan çıkarılsın mı?'))await change(db,item,false);
        }));
        list.append(node('article',node('strong',label+' · '+(friend?'Arkadaş':incoming?'Gelen istek':'Gönderildi')),node('small',uid),...(friend?[session.actions(uid)]:[]),actions));
      }
      if(!list.childElementCount)list.append(node('small',filter.value?'Eşleşme yok.':'Henüz arkadaş veya istek yok.'));
    }
    filter.oninput=draw;
    stop=watch(db,user.uid,(docs,cached)=>{
      if(epoch!==version)return;
      session.update(docs);showRecipients(docs,cached);items=docs;status.textContent=cached?'Bağlantı bekleniyor…':'Güncel · '+docs.length+' kayıt';draw();
    },e=>{if(epoch===version){status.textContent=hint.textContent='Liste alınamadı';fail(e)}});
  }
  async function verify(){
    await sendEmailVerification(auth.currentUser);
    msg.textContent='Doğrulama e-postası gönderildi.';
  }
  return {
    openTogether(){
      if(session)panel.dispatchEvent(new Event('corbel-open'));
      else if(!busy)run(show);
      else body.append(msg);
    },
    openAI(){
      if(!ai)return false;
      if(!aiBusy)aiRun(showAI);
      return true;
    }
  };
}
