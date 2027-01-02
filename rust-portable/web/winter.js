'use strict';
(() => {
  const chip=window.winterChip;
  const flake='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 12 12)" d="M12 12V2m-3 2 3 3 3-3"/>').join('')+'</svg>';
  const en=()=>LANG==='en';
  const label=(tr,eng)=>en()?eng:tr;
  const root=document.documentElement;
  const box=h('div',{class:'winter-hub ny-nodeco'});
  const trigger=h('button',{class:'winter-gear',type:'button',onclick:()=>window.winterSettings()});
  trigger.innerHTML=flake;
  box.append(chip,trigger);
  function mount(){
    const bar=document.getElementById('topbar');
    if(!bar)return;
    trigger.title=label('Yılbaşı ayarları','Winter settings');
    trigger.setAttribute('aria-label',trigger.title);
    chip.title=label('Havai fişek gösterisi','Fireworks');
    if(box.parentNode!==bar)bar.append(box);
    if(!bar.querySelector('.winter-shine'))bar.prepend(h('div',{class:'winter-shine','aria-hidden':'true'},h('i',{}),h('i',{}),h('i',{})));
  }
  window.mountWinterBar=mount;
  window.winterSettings=()=>{
    if(document.querySelector('.winter-settings'))return;
    const panel=h('div',{class:'winter-settings ny-nodeco'});
    const actions=[];
    const sync=()=>actions.forEach(([btn,match])=>btn.setAttribute('aria-pressed',String(match(window.nyCfg))));
    async function enable(){
      if(root.dataset.theme==='newyear')return;
      window.__nyPrevTheme=root.dataset.theme;
      await api('/theme',{method:'POST',body:{theme:'newyear'}});
      applyTheme('newyear');
    }
    function pick(title,match,make,cls=''){
      const btn=h('button',{class:'winter-choice '+cls,type:'button',onclick:async()=>{
        try{await enable();window.setWinterOptions(make(window.nyCfg));sync();}
        catch(e){toast(e.message,'error');}
      }},title);
      actions.push([btn,match]);return btn;
    }
    const presets=[
      ['ice','Kutup gecesi','Polar night','#70dcff','#5978fa'],
      ['warm','Altın ışık','Golden hour','#ffd074','#e97842'],
      ['ruby','Kızıl çam','Red pine','#fb677b','#117967'],
      ['color','Konfeti','Confetti','#de9aff','#52ddd0'],
      ['violet','Mor gece','Violet night','#b694ff','#f556ac'],
      ['mint','Nane şekeri','Candy mint','#69e6bd','#ee5667']
    ];
    const cards=presets.map(([key,tr,eng,color,second])=>{
      const btn=pick(label(tr,eng),c=>c.lightset===key,()=>({lightset:key,lights:true,aurora:true,accent:color,snow:key==='ice'?'heavy':'mid'}),'winter-card');
      btn.style.setProperty('--a',color);btn.style.setProperty('--b',second);return btn;
    });
    const segment=h('div',{class:'winter-segments'},[['off','Yok','Off'],['low','Hafif','Light'],['mid','Orta','Medium'],['heavy','Yoğun','Heavy']].map(([v,tr,eng])=>pick(label(tr,eng),c=>c.snow===v,()=>({snow:v}))));
    const switches=[['aurora','Kuzey ışıkları','Aurora'],['shooting','Kayan yıldızlar','Shooting stars'],['lights','Işık zinciri','String lights'],['chip','Geri sayım','Countdown'],['sound','Fişek sesi','Firework sound'],['forest','Çam ormanı','Pine forest'],['crystals','Kristal kar','Snow crystals'],['breeze','Rüzgâr','Breeze']].map(([k,tr,eng])=>pick(label(tr,eng),c=>c[k],c=>({[k]:!c[k]}),'winter-switch'));
    panel.append(h('div',{class:'winter-cards'},cards),h('div',{class:'winter-snow'},h('strong',{},label('Kar yağışı','Snowfall')),segment),h('div',{class:'winter-switches'},switches));
    sync();
    openModal(label('Yılbaşı','Winter'),panel,[
      {label:label('Kutla','Celebrate'),cls:'primary',fn:async close=>{try{await enable();close();chip.click();}catch(e){toast(e.message,'error');}}},
      {label:label('Tamam','Done'),fn:close=>close()}
    ]);
  };
  mount();
})();
