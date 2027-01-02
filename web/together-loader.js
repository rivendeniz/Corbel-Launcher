(() => {
  const open = document.createElement('button');
  open.type = 'button';
  open.id = 'together-open';
  open.textContent = 'Corbel Together';
  open.setAttribute('aria-haspopup','dialog');
  const mascot = document.createElement('button');
  mascot.type = 'button';
  mascot.id = 'corbel-ai-mascot';
  mascot.title = 'Corbel AI';
  mascot.setAttribute('aria-label','Corbel AI sohbetini aç');
  mascot.setAttribute('aria-haspopup','dialog');
  mascot.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="corbel-ai-face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2fcff"/><stop offset="1" stop-color="#8fd9ff"/></linearGradient></defs><path d="M24 5.2v5.2" stroke="#c7b6ff" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="4.4" r="2.2" fill="#ffe08a"/><rect x="8" y="11" width="32" height="27" rx="11" fill="url(#corbel-ai-face)" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.4"/><rect x="14.5" y="19" width="19" height="11.5" rx="5.7" fill="#10233f"/><circle cx="20" cy="24.7" r="2.3" fill="#7ce8ff"/><circle cx="28" cy="24.7" r="2.3" fill="#7ce8ff"/><path d="M19.5 33.4c2.8 1.9 6.2 1.9 9 0" fill="none" stroke="#1c4a72" stroke-width="1.8" stroke-linecap="round"/><circle cx="7.5" cy="24.2" r="2.4" fill="#b9a6ff" opacity=".92"/><circle cx="40.5" cy="24.2" r="2.4" fill="#b9a6ff" opacity=".92"/></svg><span class="corbel-ai-tip" aria-hidden="true">Corbel AI</span>';

  const panel = document.createElement('dialog');
  panel.id = 'together';
  panel.setAttribute('aria-label','Corbel Together');
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Kapat';
  close.onclick = () => panel.close();
  const heading = document.createElement('h2');
  heading.textContent = 'Corbel Together';
  const body = document.createElement('section');
  panel.append(close,heading,body);

  const aiPanel = document.createElement('dialog');
  aiPanel.id = 'corbel-ai-page';
  aiPanel.setAttribute('aria-label','Corbel AI');
  const aiClose = document.createElement('button');
  aiClose.type = 'button';
  aiClose.textContent = 'Kapat';
  aiClose.onclick = () => aiPanel.close();
  const aiHeading = document.createElement('h2');
  aiHeading.textContent = 'Corbel AI';
  const aiBody = document.createElement('section');
  aiPanel.append(aiClose,aiHeading,aiBody);

  document.body.append(open,mascot,panel,aiPanel);

  let ready, loading;
  function load() {
    if (ready) return Promise.resolve(ready);
    if (!loading) {
      loading = (async () => {
        const res = await fetch('/together.local.json',{cache:'no-store'});
        if (!res.ok) throw Error();
        const {apiKey,projectId,appId,iceServers=[{urls:'stun:stun.l.google.com:19302'}]} = await res.json();
        if (![apiKey,projectId,appId].every(x => typeof x === 'string' && x.trim())) throw Error();
        await new Promise((resolve,reject)=>{
          const script = document.createElement('script');
          script.src = '/together.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });
        ready = window.CorbelSocial.start({apiKey,projectId,appId},body,panel,iceServers,{body:aiBody,panel:aiPanel});
        return ready;
      })().catch(error => { loading = null; throw error; });
    }
    return loading;
  }
  async function openView(aiOnly) {
    const target = aiOnly ? aiPanel : panel;
    const other = aiOnly ? panel : aiPanel;
    const targetBody = aiOnly ? aiBody : body;
    if (other.open) other.close();
    if (!target.open) target.showModal();
    if (!ready) targetBody.textContent = 'Bağlanıyor…';
    try {
      const api = await load();
      if (!target.open) return;
      if (aiOnly) api.openAI(); else api.openTogether();
    } catch {
      if (!target.open) return;
      targetBody.textContent = aiOnly
        ? 'Corbel AI yapılandırılamadı. web/together.local.json dosyasını ve Firebase kurulumunu kontrol et. Oyun hesabın etkilenmedi.'
        : 'Together yapılandırılamadı. web/together.local.json dosyasını ve Firebase kurulumunu kontrol et. Oyun hesabın etkilenmedi.';
    }
  }
  open.onclick = () => openView(false);
  mascot.onclick = () => openView(true);
})();
