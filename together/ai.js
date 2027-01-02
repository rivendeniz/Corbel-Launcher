import {localBook,recipePanel,recipeQuery} from './recipes.js';
const bytes=t=>new TextEncoder().encode(t).length;

export function mountAI({user,node,inbox,standalone=false}){
  const toggle=node('button','✦ Corbel AI'),box=node('section');
  toggle.type='button';toggle.className='ai-toggle';box.className='ai-box';box.hidden=!standalone;
  toggle.setAttribute('aria-expanded','false');
  const open=()=>{
    box.hidden=false;
    toggle.setAttribute('aria-expanded','true');
    box.querySelector('textarea')?.focus();
  };
  const close=()=>{
    reset();
    box.hidden=true;
    toggle.setAttribute('aria-expanded','false');
  };
  toggle.onclick=()=>box.hidden?open():close();
  if(!standalone)inbox.append(toggle);inbox.append(box);
  const feed=node('div'),form=node('div'),draft=node('textarea'),send=node('button','Gönder'),clear=node('button','Sohbeti temizle'),note=node('output');
  feed.className='corbel-feed';feed.setAttribute('role','log');
  form.className='corbel-compose';draft.placeholder='Corbel AI’a sor';draft.rows=2;draft.maxLength=1000;
  draft.setAttribute('aria-label',draft.placeholder);
  send.type=clear.type='button';send.disabled=true;
  note.setAttribute('role','status');
  const history=[];
  let running;
  const reset=()=>{
    running?.abort();running=null;history.length=0;feed.replaceChildren();
    note.textContent='';draft.value='';draft.disabled=false;send.disabled=true;
  };
  clear.onclick=reset;
  draft.oninput=()=>{send.disabled=!!running||!draft.value.trim()};
  draft.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send.click()}};
  function bubble(own,text){
    const line=node('p',node('strong',own?'Sen':'Corbel AI'),node('span',text));
    line.className=own?'outgoing':'incoming';
    feed.append(line);if(feed.childElementCount>30)feed.firstChild.remove();
    feed.scrollTop=feed.scrollHeight;
    return line;
  }
  send.onclick=async()=>{
    const text=draft.value.trim();
    if(running||!text)return;
    if(bytes(text)>2400){note.textContent='Lütfen daha kısa bir mesaj yaz.';return}
    const source=window.corbelRecipeSource;
    const query=source?recipeQuery(text):null;
    const messages=[...history,{role:'user',content:text}];
    while(messages.reduce((n,m)=>n+bytes(m.content),0)>2400)messages.splice(0,2);
    const ctrl=running=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),35000);
    send.disabled=draft.disabled=true;
    const pending=bubble(true,text);
    note.textContent='Yanıt hazırlanıyor…';
    try{
      if(query!==null){
        note.textContent='Yerel tarifler okunuyor…';
        let reply;
        try{reply=(await localBook(source)).answer(query,text)}
        catch(e){reply=e.message||'Yerel tarifler okunamadı.'}
        if(running!==ctrl)return;
        draft.value='';note.textContent='';
        bubble(false,reply).querySelector('strong').textContent='Tarif kitabı · Yerel';
        return;
      }
      const token=await user.getIdToken();
      if(running!==ctrl)return;
      const res=await fetch('/api/service/query',{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:ctrl.signal,
        headers:{'X-Riven-Token':document.querySelector('meta[name=riven-token]')?.content||'','Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({messages})});
      const data=await res.json();
      if(running!==ctrl)return;
      if(!res.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error(data.error||'unavailable');
      history.push({role:'user',content:text},{role:'assistant',content:data.reply});
      if(history.length>4)history.splice(0,2);
      draft.value='';note.textContent='';bubble(false,data.reply);
    }catch(e){
      if(running!==ctrl)return;
      pending.remove();
      note.textContent=({day:'Günlük ücretsiz kota doldu. Türkiye saatiyle 03.00’ten sonra tekrar dene.',personal:'Bugünkü 20 mesaj hakkın doldu.',slow:'Mesajlar arasında 8 saniye bekle.',auth:'Together oturumunu yenile.',message:'Mesajı kısalt.'})[e.message]||'Yanıt alınamadı. Bağlantını kontrol et ve tekrar dene.';
    }finally{
      clearTimeout(timer);
      if(running===ctrl){running=null;draft.disabled=false;draft.oninput();if(!box.hidden)draft.focus()}
    }
  };
  form.append(draft,send);
  if(window.corbelRecipeSource)box.append(recipePanel(window.corbelRecipeSource,node));
  box.append(node('small','Yerel tarifler kotadan düşmez. AI soruları ve son AI iletileri Cloudflare’a gider. Şifre veya kişisel bilgi paylaşma. Yanıtlar hatalı olabilir.'),feed,note,form,clear);
  return {reset,open,close,dispose(){reset();box.hidden=true;toggle.setAttribute('aria-expanded','false')}};
}
