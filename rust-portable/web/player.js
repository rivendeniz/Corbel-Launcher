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
    activeSettings = i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    pages.forEach((page, j) => { page.hidden = i !== j; });
  }
  tabs.append(...buttons);
  show(activeSettings);
  return h('div', { class: 'settings-layout' }, tabs, content);
}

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
function paintScene(id) {
  activeScene = id;
  document.documentElement.dataset.landscapeId = id;
  document.documentElement.style.setProperty('--landscape', id==='custom' ? 'url("'+ownPhoto+'")' : "url('/landscapes/" + id + ".png')");
  document.querySelectorAll('[data-landscape]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.landscape === id));
  });
}
function syncLandscape(id,layout,hasPhoto) {
  if (sceneReady || savingScene) return;
  sceneReady = true;
  applyLayout(layout||'glass');
  if(hasPhoto)api('/appearance/photo').then(r=>{
    if(ownPhoto)return;
    ownPhoto='data:image/jpeg;base64,'+r.image;
    if(id==='custom'&&activeScene==='dusk'&&!savingScene)paintScene('custom');
    document.querySelectorAll('.my-photo').forEach(b=>{b.hidden=false;b.querySelector('img').src=ownPhoto;});
  }).catch(e=>toast(e.message,'error'));
  paintScene(landscapes.some(item => item[0] === id) ? id : 'dusk');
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
  const en = LANG === 'en';
  return h('section', {class:'panel form landscape-panel'},
    h('h3', {class:'section-title'}, en ? 'Launcher landscape' : 'Launcher manzarası'),
    appearanceControls(en),
    h('div', {class:'landscape-gallery'},h('button',{class:'landscape-option my-photo',hidden:!ownPhoto,'data-landscape':'custom','aria-pressed':String(activeScene==='custom'),onclick:()=>chooseLandscape('custom')},h('img',{src:ownPhoto||'/favicon-32.png',alt:''}),h('span',{},en?'My photo':'Fotoğrafım')), landscapes.map(([id,trName,enName]) =>
      h('button', {class:'landscape-option', 'data-landscape':id, 'aria-pressed':String(id === activeScene),
        onclick: () => chooseLandscape(id)},
        h('img', {src:'/landscapes/' + id + '.png', alt:'', draggable:'false'}),
        h('span', {}, en ? enName : trName)))));
}
function homeAppearance() {
  return h('div', {class:'form-col quick-landscapes'}, themePanel(true), landscapePanel());
}
