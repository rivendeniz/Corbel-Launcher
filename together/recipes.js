const short=x=>String(x||'').replace(/^minecraft:/,'');
const fold=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const stations={crafting_shaped:'Üretim',crafting_shapeless:'Sırasız üretim',stonecutting:'Taş kesici',smelting:'Fırın',blasting:'Maden fırını',smoking:'Tütsü fırını',campfire_cooking:'Kamp ateşi',smithing_transform:'Demirci masası',smithing_trim:'Zırh süsleme',brewing:'İksir standı',crafting_transmute:'Dönüştürme',crafting_dye:'Boyama'};
const aliases={'demir kask':'iron_helmet','demir migfer':'iron_helmet','demir gogusluk':'iron_chestplate','demir zirh':'iron_chestplate','demir bot':'iron_boots','elmas kask':'diamond_helmet','calisma masasi':'crafting_table','uretim masasi':'crafting_table','mesale':'torch','kova':'bucket','demir kazma':'iron_pickaxe','kitaplik':'bookshelf','sandik':'chest','firin':'furnace','kalkan':'shield','cubuk':'stick','kagit':'paper','cakmak':'flint_and_steel','kirmizi tas mesalesi':'redstone_torch','buyu masasi':'enchanting_table','iksir standi':'brewing_stand'};
export function recipeQuery(text){
 const s=fold(text.replace(/^(?:minecraft\s+)?(?:java\s+)?\d+(?:\.\d+)+(?:[’']?(?:da|de|ta|te))?\s+/iu,''));
 if(!/\b(tarif\w*|craft\w*|yapimi|nasil (yap\w*|uret\w*|pisir\w*)|malzemeleri|recipe)\b/.test(s))return null;
 return s.replace(/\b(?:merhaba|selam|peki|minecraft|ta|te|da|de|bir|bana|lutfen|nasil|yaparim|yapabilirim|yapiliyor|yapilir|yapimi|uretilir|uretiliyor|uretebilirim|pisirilir|tarif\w*|ver|nedir|ne|anlat|misin|soyler|goster|malzemeleri|craft|edilir|recipe|tek cumleyle yanitla)\b/g,' ').replace(/ +/g,' ').trim();
}
export function indexRecipes({version,recipes,tags={},tr={},skipped=0}){
 const name=id=>tr['item.minecraft.'+id]||tr['block.minecraft.'+id]||id.replaceAll('_',' ');
 function item(x,depth=0){
  if(depth>8)return '…';
  if(Array.isArray(x))return [...new Set(x.map(v=>item(v,depth+1)))].join(' / ');
  if(!x)return '—';
  if(typeof x==='object'&&!x.id&&!x.item&&!x.tag){
   return Object.entries(x).map(([k,v])=>k+' = '+item(v,depth+1)).join(', ')||'Özel çıktı';
  }
  const id=short(x.id||x.item||(x.tag?'#'+x.tag:x));
  if(id.startsWith('#')){
   const k=short(id.slice(1)),list=tags[k];
   if(k==='planks')return 'Herhangi bir kalas';
   if(k==='wooden_slabs')return 'Ahşap basamak';
   if(!Array.isArray(list)||!list.length)return '#'+k;
   const first=item(list[0],depth+1);
   return list.length===1?first:first+' ('+k+' grubundan)';
  }
  const potion=short(x.potion_contents?.potions||x.components?.['minecraft:potion_contents']?.potion);
  const label=potion?(tr['item.minecraft.'+id+'.effect.'+potion]||name(id)+' · '+name(potion)):name(id);
  return label+(Number.isInteger(x.data)?' ['+x.data+']':'');
 }
 const rows=Object.entries(recipes).map(([key,r])=>{
  const result=r.result||r.output;
  const out=typeof result==='string'||result?.id||result?.item?result:null;
  const id=short(out?.id||out?.item||out||key), type=short(r.type);
  const label=out?item(out):name(key),station=stations[type]||'Özel üretim';
  return {key,r,id,type,label,station,terms:[fold(label),fold(id),fold(key)]};
 }).sort((a,b)=>a.label.localeCompare(b.label,'tr')||a.key.localeCompare(b.key));
 function describe(row){
  const {key,r,type,label,station}=row;
  const count=r.result?.count||r.output?.count||r.count||1;
  const fixed=r.result?.item||r.result?.id||typeof r.result==='string';
  const lines=['Java '+version+' · '+station+' · '+(fixed?count+' × ':'')+label];
  if(Array.isArray(r.pattern)&&r.key){
   const counts=new Map();
   lines.push('Üstten alta · — boş kare');
   for(const line of r.pattern){
    const cells=Array.from(line,c=>{
     if(c===' ')return '—';
     const s=item(r.key[c]);counts.set(s,(counts.get(s)||0)+1);return s;
    });
    lines.push(cells.join(' | '));
   }
   lines.push('Toplam: '+[...counts].map(([k,v])=>v+' × '+k).join(', '));
  }else if(Array.isArray(r.ingredients)){
   const counts=new Map();
   for(const x of r.ingredients){const k=item(x);counts.set(k,(counts.get(k)||0)+1)}
   lines.push('Dizilim serbest. '+[...counts].map(([k,v])=>v+' × '+k).join(', '));
  }else if(type==='brewing')lines.push(item(r.input)+' + '+item(r.reagent));
  else if(r.ingredient)lines.push('Girdi: '+item(r.ingredient));
  else if(r.base)lines.push([r.template,r.base,r.addition].filter(Boolean).map(x=>item(x)).join(' + '));
  else if(type==='crafting_decorated_pot'&&r.front)lines.push('Üst orta: '+item(r.back)+' · sol: '+item(r.left)+' · sağ: '+item(r.right)+' · alt orta: '+item(r.front));
  else if(type==='crafting_special_firework_rocket'&&r.shell)lines.push(item(r.shell)+' + 1–3 × '+item(r.fuel)+' + isteğe bağlı '+item(r.star));
  else if(type==='crafting_special_mapextending')lines.push('Haritayı ortaya koy, çevresini 8 kâğıtla doldur.');
  else if(type==='crafting_special_repairitem')lines.push('Aynı türden iki hasarlı eşyayı birleştir. Normal büyüler kaybolabilir.');
  else if(r.input&&r.material)lines.push(item(r.input)+' + '+item(r.material));
  else if(r.target&&r.dye)lines.push(item(r.target)+' + '+item(r.dye));
  else if(type==='crafting_imbue'&&r.source)lines.push('Merkez: '+item(r.source)+' · çevresine 8 × '+item(r.material));
  else {
   const parts=Object.entries(r).filter(([k])=>!['type','group','category','result','show_notification'].includes(k));
   lines.push('Özel oyun kuralı. Tam dizilim dosyada belirtilmemiş.'+(parts.length?'\n'+parts.map(([k,v])=>k+': '+item(v)).join(', '):''));
  }
  return lines.join('\n');
 }
 function search(query,exact=false){
  const q=fold(query),alias=Object.hasOwn(aliases,q)?aliases[q]:null;
  if(!q)return rows;
  const hits=rows.filter(x=>x.id===alias||x.terms.includes(q));
  if(exact&&hits.length)return hits;
  return rows.filter(x=>x.id===alias||x.terms.some(t=>t.includes(q)));
 }
 function answer(query,text=''){
  const requested=text.match(/\b\d+(?:\.\d+)+\b/)?.[0];
  if(requested&&requested!==version)return 'Seçili sürüm Java '+version+'. '+requested+' için o sürümün profilini seç.';
  if(/\bbedrock\b/i.test(text))return 'Yerel kitap yalnız Java sürümünün temel tariflerini içerir.';
  if(!rows.length)return 'Java '+version+' için okunabilir tarif dosyası bulunamadı.';
  if(!query)return 'Java '+version+' · '+rows.length+' yerel tarif. Tarif kitabından bir eşya seç veya “Meşale tarifi” yaz.';
  const hits=search(query,true);
  if(!hits.length)return 'Java '+version+' içinde eşleşme yok. Tarif kitabında Türkçe veya İngilizce eşya adıyla ara.';
  if(hits.length>1&&!hits.some(x=>x.terms.includes(fold(query))||x.id===aliases[fold(query)]))
   return 'Java '+version+' · Hangisi? '+[...new Set(hits.map(x=>x.label))].slice(0,8).join(', ')+'. Tarif kitabından seçebilirsin.';
  return hits.slice(0,3).map(describe).join('\n\n')+(hits.length>3?'\nTüm seçenekler tarif kitabında.':'');
 }
 return {version,rows,search,answer,describe,skipped};
}

let cache;
export async function localBook(source){
 const profile=source.profile();
 if(!profile)throw Error('Önce ana ekrandan bir Minecraft profili seç.');
 const key=JSON.stringify([profile.id,profile.version]);
 if(cache?.key!==key){
  const pending=source.read(profile.id).then(indexRecipes);
  cache={key,pending};
  pending.catch(()=>{if(cache?.pending===pending)cache=null});
 }
 const book=await cache.pending;
 if(key!==JSON.stringify([source.profile()?.id,source.profile()?.version]))throw Error('Profil değişti. Tekrar dene.');
 return book;
}

export function recipePanel(source,node){
 const panel=node('details'),title=node('summary','Tarif kitabı · Yerel'),find=node('input'),list=node('select'),result=node('div'),note=node('small');
 title.style.cursor='pointer';find.placeholder='Türkçe veya İngilizce eşya ara';find.setAttribute('aria-label',find.placeholder);
 list.setAttribute('aria-label','Tarif seç');list.size=4;
 for(const e of [find,list])e.style.cssText='display:block;width:100%;margin:6px 0;border-radius:8px;padding:6px;color:#eefaff;background:#152438;border:1px solid #537188';
 result.style.cssText='white-space:pre-wrap;overflow:auto;max-height:140px;line-height:1.45;font-size:13px;overflow-wrap:anywhere';
 panel.append(title,note,find,list,result);
 let book,items=[];
 function render(){
  items=book.search(find.value);
  list.replaceChildren(...items.map((x,i)=>{const o=node('option',x.label+' · '+x.station+' · '+x.key);o.value=String(i);return o}));
  list.selectedIndex=items.length?0:-1;list.onchange();
 }
 list.onchange=()=>{result.textContent=items[list.selectedIndex]?book.describe(items[list.selectedIndex]):'Eşleşme yok.'};
 find.oninput=()=>{if(book)render()};
 panel.ontoggle=async()=>{
  if(!panel.open)return;
  note.textContent='Tarifler okunuyor…';find.disabled=true;list.replaceChildren();result.textContent='';
  try{
   book=await localBook(source);
   note.textContent='Java '+book.version+' · '+book.rows.length+' temel oyun tarifi · AI kotası kullanılmaz'+(book.skipped?' · '+book.skipped+' kayıt okunamadı':'');
   find.disabled=false;render();
  }catch(e){note.textContent=e.message}
 };
 return panel;
}
