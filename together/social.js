import {doc,collection,query,orderBy,limit,onSnapshot,serverTimestamp,writeBatch,
  setDoc,runTransaction,deleteDoc} from 'firebase/firestore';

export async function sendText(db,link,uid,body) {
  body=body.trim();
  if(!body || body.length>1500)throw Error('length');
  const message=doc(collection(link,'messages'));
  const batch=writeBatch(db);
  batch.set(doc(link,'clocks',uid),{at:serverTimestamp(),mid:message.id});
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
  function end(reason,notify=true){
    const a=active;if(!a)return;
    active=null;
    clearTimeout(a.timer);clearTimeout(a.lost);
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
    active=a;a.route=node('small');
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
    const pc=a.pc=new RTCPeerConnection({iceServers});
    a.status.textContent='Bağlanıyor…';
    pc.onconnectionstatechange=()=>{
      if(active!==a)return;
      const state=pc.connectionState;
      if(state==='connected'){
        route(a).catch(()=>{});
        clearTimeout(a.timer);clearTimeout(a.lost);
        if(!voice && a.socket?.readyState===1)a.status.textContent='Dünya bağlı';
        if(voice)a.status.textContent='Ses bağlı';
      }else if(state==='failed')lost(a);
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
    if(!a.caller)await pc.setRemoteDescription({type:'offer',sdp:d.offer});
    const type=a.caller?'offer':'answer';
    const sdp=await describe(pc,a.caller?await pc.createOffer():await pc.createAnswer());
    if(active===a)await phase(db,a.p.ref,a.sid,type,{[type]:sdp});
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
        a.answered=true;await a.pc.setRemoteDescription({type:'answer',sdp:d.answer});
      }
    }catch(e){if(active===a)end(e.name==='NotAllowedError'?'Mikrofon izni verilmedi.':'Bağlantı kurulamadı. Cihazı ve ağı kontrol et.')}
  }
  function closeChat(){conversation?.stop();conversation=null;chat.replaceChildren()}
  function read(p){
    if(panel.open&&!document.hidden&&conversation?.p===p&&p.last&&p.last.sender!==uid&&p.unread){
      p.readAt=p.last.at.toMillis();p.unread=false;redraw();
      setDoc(doc(p.link,'reads',uid),{at:serverTimestamp()}).catch(fail);
    }
  }
  const visible=()=>{if(conversation)read(conversation.p)};
  document.addEventListener('visibilitychange',visible);
  panel.addEventListener('corbel-open',visible);
  function talk(p){
    closeChat();
    const feed=node('div'),input=field('Mesaj yaz'),seen=node('small');
    feed.className='corbel-feed';input.maxLength=1500;
    const send=button('Gönder',async()=>{await sendText(db,p.link,uid,input.value);input.value=''});
    input.onkeydown=e=>{if(e.key==='Enter')send.click()};
    chat.append(row(node('strong',p.name+' · Son 50 mesaj'),button('Sohbeti kapat',closeChat)),feed,seen,row(input,send));
    const stops=[onSnapshot(query(collection(p.link,'messages'),orderBy('at','desc'),limit(50)),s=>{
      feed.replaceChildren(...s.docs.reverse().map(it=>{
        const d=it.data();return node('p',node('strong',d.sender===uid?'Sen · ':p.name+' · '),d.body);
      }));
      feed.scrollTop=feed.scrollHeight;
    },fail),onSnapshot(doc(p.link,'reads',p.uid),s=>{
      seen.textContent=s.data()?.at?'Son okuma · '+s.data().at.toDate().toLocaleString('tr-TR'):'';
    },fail)];
    conversation={p,stop:()=>stops.forEach(f=>f())};
    read(p);input.focus();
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
      onSnapshot(latest,s=>{p.last=s.docs[0]?.data();update()},denied),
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
    disposed=true;clearInterval(timer);cancelBlocks();end('');closeChat();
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
  },actions(id){
    const p=peers.get(id);
    return row(p.badge,button('Mesaj',()=>talk(p)),button('Sesli ara',()=>invite(p,'voice')),
      button('Davet et',()=>invite(p,'game')),block(id,p.name,p.link));
  }};
}
