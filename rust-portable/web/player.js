'use strict';

function favoriteButton(inst, server) {
  const button = h('button', { class: 'icon-btn favorite-toggle', onclick: async () => {
    button.disabled = true;
    try {
      const result = await api('/instances/' + inst.id + '/servers/favorite', {
        method: 'POST', body: { address: server.address, enabled: !isFavorite() }
      });
      inst.favorites = result.favorites;
      render();
    } catch (e) { toast(e.message, 'error'); }
    finally { button.disabled = false; }
  } });
  function isFavorite() {
    return (inst.favorites || []).some(address => address.toLowerCase() === server.address.toLowerCase());
  }
  function render() {
    const active = isFavorite();
    button.title = LANG === 'en' ? (active ? 'Unfavorite' : 'Favorite') : (active ? 'Favorilerden çıkar' : 'Favorilere ekle');
    button.setAttribute('aria-pressed', String(active));
    button.textContent = active ? '★' : '☆';
  }
  render();
  return button;
}

function playerModel() {
  const model = mcFigure(6);
  const name = S.account?.name || '';
  model.setSkin(skinFor(name), S.account?.skin?.slim);
  api('/skins').then(data => {
    const active = data.items.find(item => item.id === data.active);
    if (active) model.setSkin(skinFor(name), !!active.slim);
  }).catch(() => {});
  model.el.title = LANG === 'en' ? 'Drag to rotate' : 'Döndürmek için sürükle';
  return h('div', { class: 'player-model' }, model.el);
}

function playerShortcuts(inst) {
  const en = LANG === 'en';
  const seconds = inst.play_seconds || 0;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const duration = (hours ? hours + (en ? ' h ' : ' sa ') : '') + minutes + (en ? ' min' : ' dk');
  const bar = h('div', { class: 'player-tools' },
    h('div', { class: 'session-stats', title: en ? 'Completed sessions on this profile' : 'Bu profilde tamamlanan oturumlar' },
      icon('gamepad', 20), h('strong', {}, duration), h('span', {}, (inst.sessions || 0) + (en ? ' sessions' : ' oturum'))),
    h('button', { onclick: () => { instTab = 'servers'; location.hash = '#/instance/' + inst.id; } },
      icon('globe', 16), en ? 'Servers' : 'Sunucular'),
    h('button', { onclick: () => { location.hash = '#/browse?type=mod&instance=' + inst.id; } },
      icon('compass', 16), en ? 'Discover mods' : 'Mod keşfet'));
  if (inst.favorites?.length) {
    api('/instances/' + inst.id + '/servers').then(({items}) => {
      for (const server of items) {
        if (!inst.favorites.some(address => address.toLowerCase() === server.address.toLowerCase())) continue;
        bar.append(h('button', { class: 'join-favorite', title: server.address, disabled: playState(inst).disabled,
          onclick: () => connectServer(inst.id, server.address) }, h('strong', { 'aria-hidden': 'true' }, '★'), h('span', {}, server.name), icon('play', 13, true)));
      }
    }).catch(e => { if (bar.isConnected) toast(e.message, 'error'); });
  }
  return bar;
}

let activeSettings = 0;
function settingsSections(groups) {
  const tabs = h('div', { class: 'settings-nav' });
  const content = h('div', { class: 'settings-body' });
  const buttons = groups.map(([trLabel, enLabel], i) =>
    h('button', { onclick: () => show(i) }, LANG === 'en' ? enLabel : trLabel));
  const pages = groups.map(group => h('div', { class: 'settings-page' }, group.slice(2)));
  content.append(...pages);
  function show(i) {
    const direction = Math.sign(i - activeSettings);
    activeSettings = i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    pages.forEach((page, j) => { page.hidden = i !== j; });
    if (direction && content.isConnected) enterSurface(pages[i], direction);
  }
  tabs.append(...buttons);
  show(activeSettings);
  return h('div', { class: 'settings-layout' }, tabs, content);
}

const minecraftScenes = [
  ['mc-30-2','Kiraz tepesi','Cherry Hill'], ['mc-34-3','Kehribar vadisi','Amber Valley'],
  ['mc-36-0','Buz geçidi','Ice Pass'], ['mc-5-0','Alacakaranlık','Twilight'],
  ['mc-29-0','Ay ışığında sahil','Moonlit Shore'], ['mc-19-0','Soluk bahçe','Pale Garden'],
  ['mc-17-1','Bakır odalar','Copper Chambers'], ['mc-34-1','Sonbahar kampı','Autumn Camp']
];
const landscapes = [
  ['dusk','Gün batımı','Sunset'], ['alpine','Dağ gölü','Alpine lake'],
  ['aurora','Kuzey ışıkları','Aurora'], ['sakura','Kiraz bahçesi','Cherry grove'],
  ['frost','Buzul','Glacier'], ['desert','Kızıl kanyon','Red canyon'],
  ['lagoon','Tropik koy','Lagoon'], ['moon','Ay ışığı','Moonlight'],
  ['autumn','Sonbahar','Autumn'], ['city','Neon şehir','Neon city'],
  ['grove','Zümrüt orman','Emerald forest'], ['ember','Lav vadisi','Lava valley']
];
let activeScene = 'dusk';
let sceneReady = false;
let savingScene = false;

let ownPhoto = '';
const layouts = [['glass','Cam','Glass'],['panorama','Panorama','Panorama'],['compact','Kompakt','Compact'],['focus','Odak','Focus'],['arcade','Piksel','Pixel'],['island','Ada','Island'],['cinema','Sinema','Cinema'],['mono','Sade','Minimal'],['fjord','Fiyort','Fjord'],['paper','Buzlu cam','Frost'],['split','İkili','Duo'],['deck','Vitrin','Showcase']];
function applyLayout(mode) {
  document.documentElement.dataset.layout = mode || 'glass';
  document.querySelectorAll('[data-layout-option]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.layoutOption === mode)));
}
function appearanceControls(en) {
  const input = h('input',{type:'file',accept:'image/jpeg,image/png,image/webp',hidden:true});
  input.addEventListener('change',async()=>{
    const file=input.files[0];
    if(!file)return;
    try {
      if(file.size>30000000)throw Error('En fazla 30 MB');
      const img=await createImageBitmap(file);
      const scale=Math.min(1,2560/img.width,1600/img.height);
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close();
      const data=canvas.toDataURL('image/jpeg',.9);
      await api('/appearance/photo',{method:'POST',body:{image:data.split(',')[1]}});
      ownPhoto=data;paintScene('custom');sceneReady=true;
      document.querySelectorAll('.my-photo').forEach(b=>{b.hidden=false;b.querySelector('img').src=data;});
    } catch(e){toast(e.message,'error');}finally{input.value='';}
  });
  return h('div',{class:'appearance-controls'},h('div',{class:'layout-picks'},layouts.map(([mode,tr,eng])=>h('button',{class:'btn small','data-layout-option':mode,'aria-pressed':String(mode===document.documentElement.dataset.layout),onclick:async()=>{
    try{await api('/appearance/layout',{method:'POST',body:{mode}});applyLayout(mode);}catch(e){toast(e.message,'error');}
  }},en?eng:tr))),input,h('button',{class:'btn',onclick:()=>window.winterSettings?.()},en?'❄ Winter':'❄ Yılbaşı'),h('button',{class:'btn photo-pick',onclick:()=>input.click()},icon('plus',16),en?'Choose a photo':'Fotoğraf seç'));
}
let weatherCity='', weatherNow=null, weatherNext=0, weatherRequest=null;
function skyScene(hour,code) {
  if(hour>=20 || hour<6)return ['mc-29-0','moon'];
  if([71,73,75,77,85,86].includes(code))return ['mc-36-0','frost'];
  if(code>=51)return ['mc-19-0','grove'];
  if([45,48,3].includes(code))return ['mc-34-1','alpine'];
  if(hour>=17)return ['mc-5-0','dusk'];
  if(hour<10)return ['mc-34-3','alpine'];
  return ['mc-30-2','sakura'];
}
function refreshSky() {
  if(activeScene!=='auto')return;
  const en=LANG==='en';
  const [primary,backup]=skyScene(new Date().getHours(),weatherNow?.code);
  showPicture(primary,backup);
  const note=weatherNow ? weatherNow.place+' · '+weatherNow.temp+' °C · Open-Meteo' :
    (weatherCity ? weatherCity+' · ' : '')+(en?'Local time':'Yerel saat');
  document.querySelectorAll('.sky-status').forEach(el=>el.textContent=note);
  if(!weatherCity||weatherRequest||Date.now()<weatherNext)return;
  const controller=weatherRequest=new AbortController();
  const timer=setTimeout(()=>controller.abort(),10000);
  const city=weatherCity;
  const get=async url=>{
    const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
    if(!res.ok)throw Error();
    return res.json();
  };
  weatherNext=Date.now()+1800000;
  (async()=>{
    try{
      const geo=await get('https://geocoding-api.open-meteo.com/v1/search?count=1&language='+(en?'en':'tr')+'&name='+encodeURIComponent(city));
      const {latitude,longitude,name,country_code}=geo.results[0];
      if(!Number.isFinite(latitude)||!Number.isFinite(longitude))throw Error();
      const {current}=await get('https://api.open-meteo.com/v1/forecast?latitude='+latitude+'&longitude='+longitude+'&current=weather_code,temperature_2m');
      if(!Number.isFinite(current.weather_code)||!Number.isFinite(current.temperature_2m))throw Error();
      if(controller===weatherRequest)weatherNow={code:current.weather_code,temp:Math.round(current.temperature_2m),place:name+', '+country_code};
    }catch{if(controller===weatherRequest)weatherNow=null}
    finally{
      clearTimeout(timer);
      if(controller===weatherRequest){weatherRequest=null;refreshSky()}
    }
  })();
}
function skyControls(en) {
  const input=h('input',{type:'text',maxlength:64,value:weatherCity,placeholder:en?'City (optional)':'Şehir (isteğe bağlı)'});
  const apply=h('button',{class:'btn small',onclick:async()=>{
    apply.disabled=true;
    try{
      const result=await api('/weather-city',{method:'POST',body:{city:input.value.trim()}});
      weatherCity=input.value=result.city;
      weatherRequest?.abort();weatherRequest=null;weatherNext=0;weatherNow=null;
      refreshSky();
    }catch(e){toast(e.message,'error')}finally{apply.disabled=false}
  }},en?'Save city':'Şehri kaydet');
  return h('section',{class:'sky-card'},
    h('button',{class:'btn sky-toggle','data-landscape':'auto','aria-pressed':String(activeScene==='auto'),onclick:()=>chooseLandscape('auto')},
      en?'Automatic · time and weather':'Otomatik · saat ve hava'),
    h('div',{class:'sky-options'},h('div',{class:'sky-line'},input,apply,h('output',{class:'sky-status'})),
      h('small',{},en?'Optional. City sent to Open-Meteo every 30 min. Save a blank city for local time only.':'İsteğe bağlı. Şehir 30 dakikada bir Open-Meteo’ya gönderilir. Sadece saat için alanı boş kaydet.')));
}
setInterval(refreshSky,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshSky()});
let pictureKey='';
function showPicture(id,backup='dusk'){
  const key=id+'|'+backup;
  if(key===pictureKey&&id!=='custom')return;
  pictureKey=key;
  const apply=scene=>{
    if(pictureKey!==key)return;
    document.documentElement.dataset.landscapeId=scene;
    document.documentElement.style.setProperty('--landscape',scene==='custom'?'url("'+ownPhoto+'")':"url('/landscapes/"+scene+".png')");
  };
  if(!id.startsWith('mc-'))return apply(id);
  const img=new Image();
  img.onload=()=>apply(id);img.onerror=()=>apply(backup);
  img.src='/landscapes/'+id+'.png';
}
function paintScene(id) {
  activeScene=id;
  if(id==='auto')refreshSky();
  else{
    weatherRequest?.abort();weatherRequest=null;
    showPicture(id);
  }
  document.querySelectorAll('[data-landscape]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.landscape === id));
  });
}
function syncLandscape(id,layout,hasPhoto,city) {
  if (sceneReady || savingScene) return;
  sceneReady = true;
  weatherCity=city||'';
  applyLayout(layout||'glass');
  if(hasPhoto)api('/appearance/photo').then(r=>{
    if(ownPhoto)return;
    ownPhoto='data:image/jpeg;base64,'+r.image;
    if(id==='custom'&&activeScene==='dusk'&&!savingScene)paintScene('custom');
    document.querySelectorAll('.my-photo').forEach(b=>{b.hidden=false;b.querySelector('img').src=ownPhoto;});
  }).catch(e=>toast(e.message,'error'));
  paintScene(id==='auto'||[...minecraftScenes,...landscapes].some(item => item[0] === id) ? id : 'dusk');
}
async function chooseLandscape(id) {
  if (savingScene || id === activeScene) return;
  const previous = activeScene;
  savingScene = true;
  paintScene(id);
  try {
    await api('/landscape', { method:'POST', body:{scene:id} });
    sceneReady = true;
  } catch (e) {
    paintScene(previous);
    toast(e.message, 'error');
  } finally { savingScene = false; }
}
function landscapePanel() {
  queueMicrotask(refreshSky);
  const en = LANG === 'en';
  return h('section', {class:'panel form landscape-panel'},
    h('h3', {class:'section-title'}, en ? 'Launcher landscape' : 'Launcher manzarası'),
    appearanceControls(en),skyControls(en),
    h('h4',{class:'scene-heading'},'Minecraft'),
    h('div',{class:'landscape-gallery minecraft-gallery'},minecraftScenes.map(([id,trName,enName]) =>
      h('button',{class:'landscape-option','data-landscape':id,'aria-pressed':String(id===activeScene),onclick:()=>chooseLandscape(id)},
        h('img',{src:'/landscapes/'+id+'.png',alt:'',draggable:'false',decoding:'async',onerror:e=>{const btn=e.target.closest('button');if(btn){const grid=btn.parentElement;btn.remove();if(!grid.childElementCount)grid.previousElementSibling.hidden=true}}}),
        h('span',{},en?enName:trName)))),
    h('h4',{class:'scene-heading'},en?'Corbel landscapes':'Corbel manzaraları'),
    h('div', {class:'landscape-gallery'},h('button',{class:'landscape-option my-photo',hidden:!ownPhoto,'data-landscape':'custom','aria-pressed':String(activeScene==='custom'),onclick:()=>chooseLandscape('custom')},h('img',{src:ownPhoto||'/favicon-32.png',alt:''}),h('span',{},en?'My photo':'Fotoğrafım')), landscapes.map(([id,trName,enName]) =>
      h('button', {class:'landscape-option', 'data-landscape':id, 'aria-pressed':String(id === activeScene),
        onclick: () => chooseLandscape(id)},
        h('img', {src:'/landscapes/' + id + '.png', alt:'', draggable:'false'}),
        h('span', {}, en ? enName : trName)))));
}
function homeAppearance() {
  return h('div', {class:'form-col quick-landscapes'}, themePanel(true), landscapePanel());
}
