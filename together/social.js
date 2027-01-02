import {chatGuard} from './chat-guard.js';
import {activeTurn,packOffer,unpackOffer,splitCandidates} from './turn.js';
import {doc,collection,query,orderBy,limit,onSnapshot,serverTimestamp,writeBatch,
  getDoc,setDoc,runTransaction,deleteDoc} from 'firebase/firestore';

export async function sendText(db,link,uid,body) {
  body=body.trim();
  if(!body || body.length>1500)throw Error('length');
  const message=doc(collection(link,'messages'));
  const clockRef=doc(link,'clocks',uid);
  const current=await getDoc(clockRef);
  const old=current.exists()?current.data():null;
  const hasHistory=!!old&&Number.isInteger(old.n)&&old.n>=1&&old.n<=15
    &&Array.isArray(old.bodies)&&old.bodies.length===15
    &&!!old.times&&typeof old.times==='object'
    &&Array.from({length:15},(_,i)=>'t'+i).every(k=>k in old.times);
  const times={t0:serverTimestamp()};
  for(let i=1;i<15;i++)times['t'+i]=hasHistory?old.times['t'+(i-1)]??null:null;
  const clock={
    at:serverTimestamp(),mid:message.id,
    n:hasHistory?Math.min(old.n+1,15):1,
    bodies:[body,...(hasHistory?old.bodies.slice(0,14):Array(14).fill(''))],
    times
  };
  const batch=writeBatch(db);
  batch.set(clockRef,clock);
  batch.set(message,{v:1,sender:uid,body,at:serverTimestamp()});
  await batch.commit();
}

export function phase(db,ref,sid,phase,fields={}) {
  return runTransaction(db,async tx=>{
    const current=await tx.get(ref);
    if(current.data()?.sid!==sid)throw Error('changed');
    tx.update(ref,{phase,...fields});
  });
}
async function native(action,body={}) {
  const token=document.querySelector('meta[name="riven-token"]')?.content;
  if(!token)throw Error('native');
  const res=await fetch('/api/together/'+action,{method:'POST',headers:{
    'Content-Type':'application/json','X-Riven-Token':token},body:JSON.stringify(body)});
  if(!res.ok)throw Error('native');
  return res.json();
}
async function describe(pc,desc) {
  await pc.setLocalDescription(desc);
  if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
    const finish=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',check);resolve()};
    const check=()=>{if(pc.iceGatheringState==='complete')finish()};
    const timer=setTimeout(finish,6000);
    pc.addEventListener('icegatheringstatechange',check);check();
  });
  if(!pc.localDescription?.sdp.includes('a=candidate:'))throw Error('ice');
  return pc.localDescription.sdp;
}

export function social({db,user,body,panel,node,row,button,field,fail,iceServers}) {
  const uid=user.uid,peers=new Map(),bar=node('section'),alerts=node('section'),chat=node('section');
  const note=node('output'),blocked=node('div'),mic=node('select');
  mic.setAttribute('aria-label','Mikrofon');
  mic.add(new Option('Varsayılan mikrofon',''));
  async function devices() {
    if(!navigator.mediaDevices)return;
    const selected=mic.value;
    const list=await navigator.mediaDevices.enumerateDevices();
    mic.length=1;
    for(const d of list)if(d.kind==='audioinput'&&d.deviceId&&d.deviceId!=='default')
      mic.add(new Option(d.label || 'Mikrofon '+mic.length,d.deviceId));
    if([...mic.options].some(o=>o.value===selected))mic.value=selected;
  }
  devices().catch(()=>{});
  const open=document.querySelector('#together-open');
  let pending=false;
  const title=()=>{open.textContent=active?.kind==='voice'?'Together · Ses':active?.kind==='game'?'Together · Dünya':
    pending||[...peers.values()].some(p=>p.ring||p.unread)?'Together · Yeni':'Corbel Together'};
  let active,conversation,disposed=false,syncing=false,sharing=false,generation=0;
  body.append(bar,note,alerts,chat,row(mic,button('Cihazları yenile',devices)),blocked);
  const report=text=>{note.textContent=text};
  const cancelBlocks=onSnapshot(collection(db,'blocks',uid,'users'),s=>{
    blocked.replaceChildren(...s.docs.map(b=>button('Engeli kaldır · '+b.id.slice(0,8),()=>deleteDoc(b.ref))));
  },fail);
  const relay=node('select');
  relay.setAttribute('aria-label','Bağlantı yöntemi');
  relay.add(new Option('Otomatik · P2P öncelikli','auto'));
  relay.add(new Option('Yalnız P2P · kota kullanma','direct'));
  relay.add(new Option('Yalnız TURN · kota kullanır','relay'));
  const turnNote=node('small','Doğrudan bağlantı öncelikli. Misafir ayar yapmadan katılabilir.');
  const settings=node('details'),ident=field('Xirsys ident'),key=field('Xirsys API Key','password');
  key.autocomplete='off';ident.autocomplete='off';key.maxLength=512;ident.maxLength=128;
  const requestTurn=(op,data={})=>native('turn',{uid,op,...data});
  const clearInput=()=>{key.value=''};
  panel.addEventListener('close',clearInput);
  settings.ontoggle=()=>{if(!settings.open)clearInput()};
  const forget=button('Kaydı kaldır',async()=>{
    if(!confirm('Bu Together profili için kayıtlı TURN anahtarı kaldırılsın mı?'))return;
    await requestTurn('clear');clearInput();ident.value='';setConfigured(false);
  });
  function setConfigured(ok){
    forget.hidden=!ok;
    turnNote.textContent=ok?'TURN kayıtlı · Otomatik bağlantı hazır.':'Bu profilde anahtar yok. Misafir için gerekli değil.';
  }
  forget.hidden=true;
  const guideLink=node('a','global.xirsys.net/dashboard/connect');
  guideLink.href='https://global.xirsys.net/dashboard/connect';guideLink.target='_blank';guideLink.rel='noopener';
  const guide=node('details',node('summary','Xirsys kurulum eğitimi · adım adım aç'),
    node('ol',
      node('li','Bağlantıya tıklayıp ücretsiz Xirsys hesabı aç: e-postanı yaz, parolanı belirle, gelen doğrulama bağlantısına tıkla. Kart ekleme, Free planda kal.',guideLink),
      node('li','Üye girişinden sonra Connect sekmesine gir ve kanal adı corbel olan kanalı aç. Kanal yoksa adına corbel yazarak oluştur.'),
      node('li','Channel Credentials bölümünde Dynamic başlığındaki ident ve secret değerlerini kopyala. Static seçeneğini kullanma; bu alanlara Xirsys parolanı yazma.'),
      node('li','Bu ekrandaki Xirsys ident alanına ident değerini, Xirsys API Key alanına secret değerini yapıştır ve Doğrula ve kaydet düğmesine bas. TURN kayıtlı yazısını görmelisin.'),
      node('li','Kontrol için TURN kontrolü düğmesine bas: Geçici erişim alındı yazısını görmelisin. Görmezsen ident, secret, corbel kanalı ve bağlantını kontrol et.'),
      node('li','Bitti. Artık arkadaşını davet edebilirsin; misafir TURN ayarı yapmaz. Free kota 500 MB/aydır, dolarsa ücretli plana geçmeden aylık yenilemeyi bekle.'),
      node('li','Güvenlik: ident ve secret değerlerini kimseyle paylaşma; kopyaladıysan panoyu temizle. Anahtar bu Windows hesabında şifrelenir, paketlere girmez.')
    ));
  settings.append(node('summary','TURN ayarları · yalnız ev sahibi'),
    node('small','Xirsys Free · geliştirme testi · 500 MB/ay. Kanal adı corbel. Anahtar bu Windows hesabında şifrelenir. Daveti kabul eden arkadaşın kısa süreli aktarım erişimi alır.'),
    guide,
    row(ident,key),row(button('Doğrula ve kaydet',async()=>{
      const data={ident:ident.value.trim(),key:key.value.trim()};clearInput();
      if(!data.ident||!data.key){turnNote.textContent='Ident ve API anahtarını gir.';return}
      turnNote.textContent='Xirsys doğrulanıyor…';
      try{
        await requestTurn('save',data);ident.value='';setConfigured(true);settings.open=false;
      }catch{turnNote.textContent='Kaydedilemedi. Ident, API Key, corbel kanalı ve bağlantını kontrol et.'}
    }),forget));
  body.append(row(relay,button('TURN kontrolü',async()=>{
    try{
      const t=await requestTurn('issue');
      turnNote.textContent=activeTurn(t).length?'Geçici erişim alındı.':'Geçerli erişim yok. Misafir için ayar gerekmez.';
    }catch{turnNote.textContent='TURN doğrulanamadı. Anahtarı, kotayı ve ağı kontrol et.'}
  })),turnNote,settings);
  requestTurn('status').then(t=>setConfigured(!!t.configured)).catch(()=>{});
  async function remote(a,type,sdp){
    const pc=a.pc;
    const parts=a.mode==='auto'?splitCandidates(sdp):{sdp,later:[]};
    await pc.setRemoteDescription({type,sdp:parts.sdp});
    if(!parts.later.length||active!==a)return;
    a.fallback=async()=>{
      if(active!==a||!a.fallback)return;
      a.fallback=null;
      if(pc.connectionState!=='connected')a.status.textContent='TURN yolu deneniyor…';
      try{
        for(const c of parts.later)await pc.addIceCandidate(c);
        await pc.addIceCandidate(null);
      }catch{if(active===a&&pc.connectionState!=='connected')lost(a)}
    };
    if(a.caller)a.retry=setTimeout(()=>a.fallback?.(),4000);
  }
  function end(reason,notify=true){
    const a=active;if(!a)return;
    active=null;relay.disabled=false;
    clearTimeout(a.timer);clearTimeout(a.lost);clearTimeout(a.retry);a.fallback=null;
    a.stream?.getTracks().forEach(t=>t.stop());
    if(a.audio){a.audio.pause();a.audio.srcObject=null}
    a.pc?.close();a.socket?.close();
    if(a.kind==='game')native('close').catch(()=>{});
    if(notify)phase(db,a.p.ref,a.sid,'closed').catch(()=>{});
    bar.replaceChildren();mic.disabled=false;report(reason);title();
  }
  function lost(a){
    if(active!==a)return;
    end('Bağlantı kesildi. Yeni davet gerekebilir. Kısıtlı ağlarda yetkili TURN gerekebilir.');
    if(a.kind==='game' && a.caller && sharing){
      note.append(button('Yeniden davet et',()=>{
        if(peers.get(a.p.uid)!==a.p||generation!==a.generation)throw Error('changed');
        return invite(a.p,'game');
      }));
    }
  }
  async function route(a){
    const stats=await a.pc.getStats();
    if(active!==a)return;
    for(const t of stats.values()){
      if(t.type!=='transport'||!t.selectedCandidatePairId)continue;
      const pair=stats.get(t.selectedCandidatePairId);
      const types=[stats.get(pair?.localCandidateId)?.candidateType,stats.get(pair?.remoteCandidateId)?.candidateType];
      if(types.every(Boolean))a.route.textContent=types.includes('relay')?'TURN aktarması':'Doğrudan P2P';
    }
  }
  function begin(p,d) {
    if(active)throw Error('busy');
    const a={p,generation,sid:d.sid,kind:d.kind,caller:d.caller===uid,status:node('strong','Yanıt bekleniyor…')};
    active=a;relay.disabled=true;a.route=node('small');
    a.timer=setTimeout(()=>{if(a===active)end('Davet zaman aşımına uğradı.')},120000);
    bar.replaceChildren(node('strong',p.name+' · '+(d.kind==='game'?'Dünya':'Ses')),a.status,a.route,
      button('Sonlandır',()=>end('Oturum kapandı.')));
    report('');title();
    return a;
  }
  async function invite(p,kind) {
    if(kind==='game'&&!sharing){report('Önce Fabric 26.1.2 içinde ESC → Dünyayı Paylaş seç.');return}
    const d={kind,sid:crypto.randomUUID(),v:1,at:serverTimestamp(),caller:uid,phase:'ring'};
    const a=begin(p,d);
    try{await setDoc(p.ref,d)}catch(e){if(active===a)end('Davet gönderilemedi. Tekrar denemeden önce 10 saniye bekle.',false);throw e}
  }
  function bridge(a,dc){
    dc.binaryType='arraybuffer';
    const stop=()=>{lost(a)};
    dc.onclose=dc.onerror=stop;
    const queue=[];let ready=false,total=0;
    dc.onmessage=e=>{
      if(!(e.data instanceof ArrayBuffer)||e.data.byteLength>16389||(a.socket?.bufferedAmount||0)+total>8388608)return stop();
      if(ready)a.socket.send(e.data);else{queue.push(e.data);total+=e.data.byteLength}
    };
    dc.onopen=async()=>{
      try{
        if(active!==a)return dc.close();
        const info=await native('connect',{host:a.caller,generation:a.generation});
        if(active!==a)return;
        const ws=a.socket=new WebSocket('ws://127.0.0.1:'+info.ws);
        ws.binaryType='arraybuffer';ws.onopen=()=>ws.send(info.token);
        ws.onclose=ws.onerror=stop;
        ws.onmessage=e=>{
          if(!ready&&e.data==='ready'){
            ready=true;
            for(const data of queue)ws.send(data);
            queue.length=0;total=0;
            a.status.textContent=a.caller?'Dünya bağlantısı hazır':'Çok Oyunculu → Doğrudan Bağlan';
            if(!a.caller){
              const address='127.0.0.1:'+info.port;
              bar.append(row(node('code',address),button('Adresi kopyala',()=>navigator.clipboard.writeText(address))));
            }
          }else if(ready&&e.data instanceof ArrayBuffer&&dc.bufferedAmount<8388608)dc.send(e.data);
          else stop();
        };
      }catch{stop()}
    };
  }
  async function negotiate(a,d){
    if(active!==a)return;
    const voice=a.kind==='voice';
    if(a.negotiating)return;
    a.negotiating=true;
    const offer=a.caller?null:unpackOffer(d.offer);
    const mode=a.mode=relay.value;
    let ticket=offer?.ticket;
    if(mode!=='direct'&&!activeTurn(ticket).length){
      try{ticket=await requestTurn('issue')}
      catch{turnNote.textContent='TURN erişimi alınamadı. Ağ ve kota durumunu kontrol et.'}
    }
    const extra=mode==='direct'?[]:activeTurn(ticket);
    if(active!==a)return;
    if(mode==='relay'&&!extra.length)return end('TURN erişimi yok veya süresi doldu. TURN ayarlarını kontrol et.');
    const stun=iceServers.flatMap(s=>[].concat(s.urls||[])).filter(u=>/^stuns?:/i.test(u)).map(urls=>({urls}));
    const config={iceServers:[...stun,...extra],iceTransportPolicy:mode==='relay'?'relay':'all'};
    let pc;
    try{pc=new RTCPeerConnection(config)}
    catch(e){
      if(mode!=='auto'||!extra.length)throw e;
      pc=new RTCPeerConnection({iceServers:stun});
    }
    a.pc=pc;
    a.status.textContent='Bağlanıyor…';
    pc.onconnectionstatechange=()=>{
      if(active!==a)return;
      const state=pc.connectionState;
      if(state==='connected'){
        route(a).catch(()=>{});
        clearTimeout(a.timer);clearTimeout(a.lost);
        if(!voice && a.socket?.readyState===1)a.status.textContent='Dünya bağlı';
        if(voice)a.status.textContent='Ses bağlı';
      }else if(state==='failed'){if(a.fallback)a.fallback();else lost(a)}
      else if(state==='disconnected'){
        a.status.textContent='Bağlantı kesildi, yeniden deneniyor…';
        clearTimeout(a.lost);a.lost=setTimeout(()=>{lost(a)},12000);
      }
    };
    if(voice){
      mic.disabled=true;
      const stream=await navigator.mediaDevices.getUserMedia({video:false,audio:{
        ...(mic.value?{deviceId:{exact:mic.value}}:{}),echoCancellation:true,noiseSuppression:true,autoGainControl:true
      }});
      if(active!==a){stream.getTracks().forEach(t=>t.stop());return}
      a.stream=stream;
      const track=stream.getAudioTracks()[0];pc.addTrack(track,stream);
      track.onended=()=>{if(active===a)end('Mikrofon bağlantısı kesildi.')};
      const mute=button('Sessize al',()=>{track.enabled=!track.enabled;mute.textContent=track.enabled?'Sessize al':'Mikrofonu aç'});
      bar.append(mute);
      pc.ontrack=e=>{
        if(active!==a||e.track.kind!=='audio')return;
        const audio=a.audio=new Audio();audio.srcObject=new MediaStream([e.track]);
        audio.play().catch(()=>{if(active===a)bar.append(button('Sesi başlat',()=>audio.play()))});
      };
    }else if(a.caller)bridge(a,pc.createDataChannel('corbel-v1',{ordered:true}));
    else pc.ondatachannel=e=>{
      if(e.channel.label!=='corbel-v1'||a.channel)return e.channel.close();
      a.channel=e.channel;bridge(a,e.channel);
    };
    if(!a.caller)await remote(a,'offer',offer.sdp);
    const type=a.caller?'offer':'answer';
    const sdp=await describe(pc,a.caller?await pc.createOffer():await pc.createAnswer());
    if(mode==='relay'&&!sdp.includes(' typ relay '))throw Error('ice');
    if(active===a)await phase(db,a.p.ref,a.sid,type,{[type]:a.caller?packOffer(sdp,ticket,mode):sdp});
    if(active===a&&!a.caller&&a.fallback)a.retry=setTimeout(()=>a.fallback?.(),4500);
  }
  function redraw() {
    alerts.replaceChildren();
    for(const p of peers.values()) {
      if(p.unread)alerts.append(button(p.name+' · Yeni mesaj',()=>talk(p)));
      const d=p.ring;
      if(!d)continue;
      alerts.append(node('article',node('strong',p.name+(d.kind==='voice'?' arıyor':' dünyasına davet ediyor')),
        node('small','Kabul edersen doğrudan bağlantı için IP adresin paylaşılabilir.'),
        row(button('Kabul et',async()=>{
          const a=begin(p,d);
          try{await phase(db,p.ref,d.sid,'accepted')}catch(e){if(active===a)end('Davet geçersiz.',false);throw e}
        }),button('Reddet',()=>phase(db,p.ref,d.sid,'closed')))));
    }
    title();
  }
  async function signal(p,s){
    if(disposed||s.metadata.fromCache||s.metadata.hasPendingWrites)return;
    const d=s.data(),a=active;
    clearTimeout(p.timer);p.ring=null;
    if(d?.phase==='ring'&&d.caller!==uid){
      const left=d.at.toMillis()+120000-Date.now();
      if(left>0){
        p.ring=d;p.timer=setTimeout(()=>{p.ring=null;redraw()},left);
      }
    }
    redraw();
    if(!a||a.p!==p)return;
    if(!d || (a.caller && !a.confirmed && d.sid!==a.sid))return;
    if(d.sid===a.sid)a.confirmed=true;
    if(d.sid!==a.sid||d.phase==='closed')return end('Karşı taraf oturumu kapattı.',false);
    try{
      if(!a.pc&&((d.phase==='accepted'&&a.caller)||(d.phase==='offer'&&!a.caller)))await negotiate(a,d);
      else if(d.phase==='answer'&&a.caller&&a.pc&&!a.answered){
        a.answered=true;await remote(a,'answer',d.answer);
      }
    }catch(e){if(active===a)end(e.message==='ice'&&relay.value==='relay'?'TURN bağlantısı kurulamadı. Kota, ağ ve geçici erişimi kontrol et.':e.name==='NotAllowedError'?'Mikrofon izni verilmedi.':'Bağlantı kurulamadı. Cihazı ve ağı kontrol et.')}
  }
  const reserve=chatGuard();
  function closeChat(){conversation?.stop();conversation=null;chat.replaceChildren()}
  function read(p){
    if(panel.open&&!document.hidden&&conversation?.p===p&&conversation.canRead()&&p.last&&p.last.sender!==uid&&p.unread){
      p.readAt=p.last.at.toMillis();p.unread=false;redraw();
      setDoc(doc(p.link,'reads',uid),{at:serverTimestamp()}).catch(fail);
    }
  }
  const visible=()=>{if(conversation)read(conversation.p)};
  document.addEventListener('visibilitychange',visible);
  panel.addEventListener('corbel-open',visible);
  function talk(p){
    if(conversation?.p===p){conversation.input.focus();chat.scrollIntoView({block:'nearest'});return}
    closeChat();
    const feed=node('div'),input=node('textarea'),seen=node('small');
    feed.className='corbel-feed';feed.setAttribute('role','log');
    feed.setAttribute('aria-label',p.name+' ile sohbet');
    input.placeholder='Mesaj yaz';input.setAttribute('aria-label',input.placeholder);
    input.maxLength=1500;input.rows=1;
    const send=node('button','Gönder');
    send.type='button';send.disabled=true;
    const warning=node('output');
    warning.setAttribute('role','status');warning.hidden=true;
    let sending=false;
    function resize(){
      input.style.height='auto';
      input.style.height=Math.min(input.scrollHeight+2,105)+'px';
      send.disabled=sending||!input.value.trim();
    }
    input.oninput=()=>{warning.hidden=true;resize()};
    send.onclick=async()=>{
      if(sending||!input.value.trim())return;
      const draft=input.value;
      const ticket=reserve(p.uid,draft);
      if(ticket.reason){warning.textContent=ticket.reason;warning.hidden=false;input.focus();return}
      warning.hidden=true;sending=true;resize();input.focus();
      try{
        await sendText(db,p.link,uid,draft);
        if(input.value===draft)input.value='';
      }catch(e){ticket.cancel();if(conversation?.input===input)fail(e)}
      finally{sending=false;resize()}
    };
    input.onkeydown=e=>{
      if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send.click()}
    };
    const latest=button('Yeni mesaj ↓',()=>{feed.scrollTop=feed.scrollHeight;check()});
    latest.hidden=true;
    const header=row(node('strong',p.name+' · Son 50 mesaj'),button('Sohbeti kapat',closeChat));
    const compose=row(input,send);
    compose.className='corbel-compose';
    chat.append(header,feed,latest,seen,warning,compose);
    const clock=new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit'});
    const bubbles=new Map();
    const atBottom=()=>feed.scrollHeight-feed.scrollTop-feed.clientHeight<24;
    function check(){
      if(atBottom()){latest.hidden=true;read(p)}
    }
    feed.onscroll=check;
    const stops=[onSnapshot(query(collection(p.link,'messages'),orderBy('at','desc'),limit(50)),s=>{
      if(conversation?.input!==input)return;
      const follow=!bubbles.size||atBottom();
      for(const change of s.docChanges()){
        const it=change.doc,d=it.data();
        if(change.type==='removed'){bubbles.get(it.id)?.remove();bubbles.delete(it.id);continue}
        const own=d.sender===uid;
        const when=node('time',d.at?clock.format(d.at.toDate()):'Gönderiliyor…');
        if(d.at)when.title=d.at.toDate().toLocaleString('tr-TR');
        const bubble=node('p',node('strong',own?'Sen':p.name),when,node('span',d.body));
        bubble.className=own?'outgoing':'incoming';
        const old=bubbles.get(it.id);
        old?.replaceWith(bubble);
        bubbles.set(it.id,bubble);
        if(!follow&&!own&&change.type==='added')latest.hidden=false;
      }
      let before=feed.firstChild;
      for(const it of s.docs.reverse()){
        const el=bubbles.get(it.id);
        if(el!==before)feed.insertBefore(el,before);
        before=el.nextSibling;
      }
      if(follow)feed.scrollTop=feed.scrollHeight;
      check();
    },fail),onSnapshot(doc(p.link,'reads',p.uid),s=>{
      seen.textContent=s.data()?.at?'Son okuma · '+s.data().at.toDate().toLocaleString('tr-TR'):'';
    },fail)];
    conversation={p,input,canRead:()=>atBottom()&&bubbles.has(p.lastId),stop:()=>stops.forEach(f=>f())};
    input.focus();chat.scrollIntoView({block:'nearest'});
  }
  const presence=doc(db,'presence',uid);
  let visibleStatus=false,lastStatus='',lastBeat=0;
  const privacy=button('Durumu paylaş',async()=>{
    if(visibleStatus){
      visibleStatus=false;
      try{await deleteDoc(presence)}catch(e){visibleStatus=true;throw e}
      privacy.textContent='Durumu paylaş';
    }else{
      await beat();visibleStatus=true;privacy.textContent='Durumu gizle';
    }
  });
  body.append(row(privacy,node('small','Bu oturumda arkadaşlarına çevrimiçi durumunu ve dünya paylaşımını göster.')),
    node('small','Ses ve dünya bağlantılarında karşı taraf IP adresini görebilir.'));
  async function beat(){
    const status=sharing?'world':'online';
    lastBeat=Date.now();lastStatus=status;
    await setDoc(presence,{status,at:serverTimestamp()});
  }
  function block(id,name,link){
    return button('Engelle',async()=>{
      if(!confirm(name+' engellensin ve bağlantı silinsin mi?'))return;
      const b=writeBatch(db);b.set(doc(db,'blocks',uid,'users',id),{at:serverTimestamp()});b.delete(link);await b.commit();
    });
  }
  function attach(p) {
    p.ref=doc(p.link,'sessions','current');
    const denied=()=>{if(active?.p===p)end('Arkadaş erişimi sona erdi.',false)};
    const latest=query(collection(p.link,'messages'),orderBy('at','desc'),limit(1));
    function update(){
      p.unread=!!(p.last?.sender===p.uid && p.last.at?.toMillis()> (p.readAt||0));
      redraw();read(p);
    }
    const stops=[onSnapshot(p.ref,{includeMetadataChanges:true},s=>signal(p,s),denied),
      onSnapshot(latest,s=>{p.lastId=s.docs[0]?.id;p.last=s.docs[0]?.data();update()},denied),
      onSnapshot(doc(p.link,'reads',uid),s=>{if(!s.metadata.hasPendingWrites){p.readAt=Math.max(p.readAt||0,s.data()?.at?.toMillis()||0);update()}},denied)];
    p.badge=node('small','Durum gizli veya çevrimdışı');
    stops.push(onSnapshot(doc(db,'presence',p.uid),s=>{
      clearTimeout(p.expiry);
      const d=s.data(),left=(d?.at?.toMillis()||0)+180000-Date.now();
      const reset=()=>p.badge.textContent='Durum gizli veya çevrimdışı';
      if(left<=0)return reset();
      p.badge.textContent=d.status==='world'?'Dünya paylaşıyor':'Çevrimiçi';
      p.expiry=setTimeout(reset,left);
    },()=>p.badge.textContent='Durum alınamadı'));
    p.stop=()=>{clearTimeout(p.expiry);clearTimeout(p.timer);stops.forEach(f=>f());if(conversation?.p===p)closeChat();denied()};
  }
  async function sync(){
    if(disposed||syncing||!document.querySelector('meta[name="riven-token"]'))return;
    syncing=true;
    try{
      const res=await native('sync',{friends:[...peers.values()].map(({uid,name})=>({uid,name}))});
      if(disposed)return;
      sharing=res.sharing;generation=res.generation;
      if(active?.caller&&(!sharing||active.generation!==generation)&&active.kind==='game')end('Paylaşım durdu.');
      if(res.invite&&peers.has(res.invite))await invite(peers.get(res.invite),'game');
    }catch(e){if(e.message!=='native')fail(e)}
    finally{syncing=false}
  }
  const timer=setInterval(sync,2500);
  const heartbeat=setInterval(()=>{
    if(visibleStatus && (Date.now()-lastBeat>=120000 || lastStatus!==(sharing?'world':'online')))beat().catch(fail);
  },15000);
  function dispose(){
    clearInterval(heartbeat);
    if(visibleStatus)deleteDoc(presence).catch(()=>{});
    if(disposed)return;
    disposed=true;clearInput();panel.removeEventListener('close',clearInput);clearInterval(timer);cancelBlocks();end('');closeChat();
    for(const p of peers.values())p.stop();
    peers.clear();title();
    document.removeEventListener('visibilitychange',visible);panel.removeEventListener('corbel-open',visible);
    window.removeEventListener('pagehide',dispose);
    native('logout').catch(()=>{});
  }
  window.addEventListener('pagehide',dispose);
  return {dispose,block,update(items){
    pending=items.some(i=>i.data().receiver===uid&&i.data().state==='pending');
    const keep=new Set();
    for(const item of items){
      const d=item.data();if(d.state!=='friends')continue;
      const other=d.sender===uid?d.receiver:d.sender;keep.add(other);
      if(!peers.has(other)){
        const p={uid:other,name:d.sender===uid?d.toName:d.fromName,link:item.ref};
        peers.set(other,p);attach(p);
      }
    }
    for(const [id,p] of peers)if(!keep.has(id)){p.stop();peers.delete(id)}
    redraw();sync();
  },placeChat(inbox){inbox.after(chat)},openChat(id){
    const p=peers.get(id);
    if(!p)throw Error('changed');
    talk(p);
  },actions(id){
    const p=peers.get(id);
    return row(p.badge,button('Mesaj',()=>talk(p)),button('Sesli ara',()=>invite(p,'voice')),
      button('Davet et',()=>invite(p,'game')),block(id,p.name,p.link));
  }};
}
