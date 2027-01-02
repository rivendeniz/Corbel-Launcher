(() => {
  const open = document.createElement('button');
  open.type = 'button';
  open.id = 'together-open';
  open.textContent = 'Corbel Together';
  open.setAttribute('aria-haspopup','dialog');
  const panel = document.createElement('dialog');
  panel.id = 'together';
  panel.setAttribute('aria-label','Corbel Together');
  const close = document.createElement('button');
  close.textContent = 'Kapat';
  close.onclick = () => panel.close();
  const heading = document.createElement('h2');
  heading.textContent = 'Corbel Together';
  const body = document.createElement('section');
  panel.append(close,heading,body);
  document.body.append(open,panel);
  let ready;
  open.onclick = async () => {
    panel.showModal();
    try {
      if (!ready) {
        body.textContent = 'Bağlanıyor…';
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
        ready = window.CorbelSocial.start({apiKey,projectId,appId},body,panel,iceServers);
      }
      if (panel.open) ready();
    } catch {
      body.textContent = 'Together yapılandırılamadı. web/together.local.json dosyasını ve Firebase kurulumunu kontrol et. Oyun hesabın etkilenmedi.';
    }
  };
})();
