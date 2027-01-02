var CorbelSocial=(()=>{var Vl=Object.defineProperty;var uw=Object.getOwnPropertyDescriptor;var lw=Object.getOwnPropertyNames;var hw=Object.prototype.hasOwnProperty;var Bw=(r,e)=>{for(var t in e)Vl(r,t,{get:e[t],enumerable:!0})},dw=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of lw(e))!hw.call(r,s)&&s!==t&&Vl(r,s,{get:()=>e[s],enumerable:!(n=uw(e,s))||n.enumerable});return r};var fw=r=>dw(Vl({},"__esModule",{value:!0}),r);var oA={};Bw(oA,{start:()=>aA});var Ca=r=>String(r||"").replace(/^minecraft:/,""),ls=r=>r.toLocaleLowerCase("tr").replaceAll("\u0131","i").normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]+/g," ").trim(),pw={crafting_shaped:"\xDCretim",crafting_shapeless:"S\u0131ras\u0131z \xFCretim",stonecutting:"Ta\u015F kesici",smelting:"F\u0131r\u0131n",blasting:"Maden f\u0131r\u0131n\u0131",smoking:"T\xFCts\xFC f\u0131r\u0131n\u0131",campfire_cooking:"Kamp ate\u015Fi",smithing_transform:"Demirci masas\u0131",smithing_trim:"Z\u0131rh s\xFCsleme",brewing:"\u0130ksir stand\u0131",crafting_transmute:"D\xF6n\xFC\u015Ft\xFCrme",crafting_dye:"Boyama"},Ml={"demir kask":"iron_helmet","demir migfer":"iron_helmet","demir gogusluk":"iron_chestplate","demir zirh":"iron_chestplate","demir bot":"iron_boots","elmas kask":"diamond_helmet","calisma masasi":"crafting_table","uretim masasi":"crafting_table",mesale:"torch",kova:"bucket","demir kazma":"iron_pickaxe",kitaplik:"bookshelf",sandik:"chest",firin:"furnace",kalkan:"shield",cubuk:"stick",kagit:"paper",cakmak:"flint_and_steel","kirmizi tas mesalesi":"redstone_torch","buyu masasi":"enchanting_table","iksir standi":"brewing_stand"};function Pg(r){let e=ls(r.replace(/^(?:minecraft\s+)?(?:java\s+)?\d+(?:\.\d+)+(?:[’']?(?:da|de|ta|te))?\s+/iu,""));return/\b(tarif\w*|craft\w*|yapimi|nasil (yap\w*|uret\w*|pisir\w*)|malzemeleri|recipe)\b/.test(e)?e.replace(/\b(?:merhaba|selam|peki|minecraft|ta|te|da|de|bir|bana|lutfen|nasil|yaparim|yapabilirim|yapiliyor|yapilir|yapimi|uretilir|uretiliyor|uretebilirim|pisirilir|tarif\w*|ver|nedir|ne|anlat|misin|soyler|goster|malzemeleri|craft|edilir|recipe|tek cumleyle yanitla)\b/g," ").replace(/ +/g," ").trim():null}function gw({version:r,recipes:e,tags:t={},tr:n={},skipped:s=0}){let i=d=>n["item.minecraft."+d]||n["block.minecraft."+d]||d.replaceAll("_"," ");function a(d,g=0){if(g>8)return"\u2026";if(Array.isArray(d))return[...new Set(d.map(P=>a(P,g+1)))].join(" / ");if(!d)return"\u2014";if(typeof d=="object"&&!d.id&&!d.item&&!d.tag)return Object.entries(d).map(([P,F])=>P+" = "+a(F,g+1)).join(", ")||"\xD6zel \xE7\u0131kt\u0131";let C=Ca(d.id||d.item||(d.tag?"#"+d.tag:d));if(C.startsWith("#")){let P=Ca(C.slice(1)),F=t[P];if(P==="planks")return"Herhangi bir kalas";if(P==="wooden_slabs")return"Ah\u015Fap basamak";if(!Array.isArray(F)||!F.length)return"#"+P;let K=a(F[0],g+1);return F.length===1?K:K+" ("+P+" grubundan)"}let p=Ca(d.potion_contents?.potions||d.components?.["minecraft:potion_contents"]?.potion);return(p?n["item.minecraft."+C+".effect."+p]||i(C)+" \xB7 "+i(p):i(C))+(Number.isInteger(d.data)?" ["+d.data+"]":"")}let c=Object.entries(e).map(([d,g])=>{let C=g.result||g.output,p=typeof C=="string"||C?.id||C?.item?C:null,S=Ca(p?.id||p?.item||p||d),P=Ca(g.type),F=p?a(p):i(d),K=pw[P]||"\xD6zel \xFCretim";return{key:d,r:g,id:S,type:P,label:F,station:K,terms:[ls(F),ls(S),ls(d)]}}).sort((d,g)=>d.label.localeCompare(g.label,"tr")||d.key.localeCompare(g.key));function u(d){let{key:g,r:C,type:p,label:S,station:P}=d,F=C.result?.count||C.output?.count||C.count||1,K=C.result?.item||C.result?.id||typeof C.result=="string",j=["Java "+r+" \xB7 "+P+" \xB7 "+(K?F+" \xD7 ":"")+S];if(Array.isArray(C.pattern)&&C.key){let Z=new Map;j.push("\xDCstten alta \xB7 \u2014 bo\u015F kare");for(let se of C.pattern){let Q=Array.from(se,T=>{if(T===" ")return"\u2014";let _=a(C.key[T]);return Z.set(_,(Z.get(_)||0)+1),_});j.push(Q.join(" | "))}j.push("Toplam: "+[...Z].map(([se,Q])=>Q+" \xD7 "+se).join(", "))}else if(Array.isArray(C.ingredients)){let Z=new Map;for(let se of C.ingredients){let Q=a(se);Z.set(Q,(Z.get(Q)||0)+1)}j.push("Dizilim serbest. "+[...Z].map(([se,Q])=>Q+" \xD7 "+se).join(", "))}else if(p==="brewing")j.push(a(C.input)+" + "+a(C.reagent));else if(C.ingredient)j.push("Girdi: "+a(C.ingredient));else if(C.base)j.push([C.template,C.base,C.addition].filter(Boolean).map(Z=>a(Z)).join(" + "));else if(p==="crafting_decorated_pot"&&C.front)j.push("\xDCst orta: "+a(C.back)+" \xB7 sol: "+a(C.left)+" \xB7 sa\u011F: "+a(C.right)+" \xB7 alt orta: "+a(C.front));else if(p==="crafting_special_firework_rocket"&&C.shell)j.push(a(C.shell)+" + 1\u20133 \xD7 "+a(C.fuel)+" + iste\u011Fe ba\u011Fl\u0131 "+a(C.star));else if(p==="crafting_special_mapextending")j.push("Haritay\u0131 ortaya koy, \xE7evresini 8 k\xE2\u011F\u0131tla doldur.");else if(p==="crafting_special_repairitem")j.push("Ayn\u0131 t\xFCrden iki hasarl\u0131 e\u015Fyay\u0131 birle\u015Ftir. Normal b\xFCy\xFCler kaybolabilir.");else if(C.input&&C.material)j.push(a(C.input)+" + "+a(C.material));else if(C.target&&C.dye)j.push(a(C.target)+" + "+a(C.dye));else if(p==="crafting_imbue"&&C.source)j.push("Merkez: "+a(C.source)+" \xB7 \xE7evresine 8 \xD7 "+a(C.material));else{let Z=Object.entries(C).filter(([se])=>!["type","group","category","result","show_notification"].includes(se));j.push("\xD6zel oyun kural\u0131. Tam dizilim dosyada belirtilmemi\u015F."+(Z.length?`
`+Z.map(([se,Q])=>se+": "+a(Q)).join(", "):""))}return j.join(`
`)}function l(d,g=!1){let C=ls(d),p=Object.hasOwn(Ml,C)?Ml[C]:null;if(!C)return c;let S=c.filter(P=>P.id===p||P.terms.includes(C));return g&&S.length?S:c.filter(P=>P.id===p||P.terms.some(F=>F.includes(C)))}function B(d,g=""){let C=g.match(/\b\d+(?:\.\d+)+\b/)?.[0];if(C&&C!==r)return"Se\xE7ili s\xFCr\xFCm Java "+r+". "+C+" i\xE7in o s\xFCr\xFCm\xFCn profilini se\xE7.";if(/\bbedrock\b/i.test(g))return"Yerel kitap yaln\u0131z Java s\xFCr\xFCm\xFCn\xFCn temel tariflerini i\xE7erir.";if(!c.length)return"Java "+r+" i\xE7in okunabilir tarif dosyas\u0131 bulunamad\u0131.";if(!d)return"Java "+r+" \xB7 "+c.length+" yerel tarif. Tarif kitab\u0131ndan bir e\u015Fya se\xE7 veya \u201CMe\u015Fale tarifi\u201D yaz.";let p=l(d,!0);return p.length?p.length>1&&!p.some(S=>S.terms.includes(ls(d))||S.id===Ml[ls(d)])?"Java "+r+" \xB7 Hangisi? "+[...new Set(p.map(S=>S.label))].slice(0,8).join(", ")+". Tarif kitab\u0131ndan se\xE7ebilirsin.":p.slice(0,3).map(u).join(`

`)+(p.length>3?`
T\xFCm se\xE7enekler tarif kitab\u0131nda.`:""):"Java "+r+" i\xE7inde e\u015Fle\u015Fme yok. Tarif kitab\u0131nda T\xFCrk\xE7e veya \u0130ngilizce e\u015Fya ad\u0131yla ara."}return{version:r,rows:c,search:l,answer:B,describe:u,skipped:s}}var Ea;async function Gl(r){let e=r.profile();if(!e)throw Error("\xD6nce ana ekrandan bir Minecraft profili se\xE7.");let t=JSON.stringify([e.id,e.version]);if(Ea?.key!==t){let s=r.read(e.id).then(gw);Ea={key:t,pending:s},s.catch(()=>{Ea?.pending===s&&(Ea=null)})}let n=await Ea.pending;if(t!==JSON.stringify([r.profile()?.id,r.profile()?.version]))throw Error("Profil de\u011Fi\u015Fti. Tekrar dene.");return n}function Ng(r,e){let t=e("details"),n=e("summary","Tarif kitab\u0131 \xB7 Yerel"),s=e("input"),i=e("select"),a=e("div"),c=e("small");n.style.cursor="pointer",s.placeholder="T\xFCrk\xE7e veya \u0130ngilizce e\u015Fya ara",s.setAttribute("aria-label",s.placeholder),i.setAttribute("aria-label","Tarif se\xE7"),i.size=4;for(let d of[s,i])d.style.cssText="display:block;width:100%;margin:6px 0;border-radius:8px;padding:6px;color:#eefaff;background:#152438;border:1px solid #537188";a.style.cssText="white-space:pre-wrap;overflow:auto;max-height:140px;line-height:1.45;font-size:13px;overflow-wrap:anywhere",t.append(n,c,s,i,a);let u,l=[];function B(){l=u.search(s.value),i.replaceChildren(...l.map((d,g)=>{let C=e("option",d.label+" \xB7 "+d.station+" \xB7 "+d.key);return C.value=String(g),C})),i.selectedIndex=l.length?0:-1,i.onchange()}return i.onchange=()=>{a.textContent=l[i.selectedIndex]?u.describe(l[i.selectedIndex]):"E\u015Fle\u015Fme yok."},s.oninput=()=>{u&&B()},t.ontoggle=async()=>{if(t.open){c.textContent="Tarifler okunuyor\u2026",s.disabled=!0,i.replaceChildren(),a.textContent="";try{u=await Gl(r),c.textContent="Java "+u.version+" \xB7 "+u.rows.length+" temel oyun tarifi \xB7 AI kotas\u0131 kullan\u0131lmaz"+(u.skipped?" \xB7 "+u.skipped+" kay\u0131t okunamad\u0131":""),s.disabled=!1,B()}catch(d){c.textContent=d.message}}},t}var Og=r=>new TextEncoder().encode(r).length;function Ul({user:r,node:e,inbox:t,standalone:n=!1}){let s=e("button","\u2726 Corbel AI"),i=e("section");s.type="button",s.className="ai-toggle",i.className="ai-box",i.hidden=!n,s.setAttribute("aria-expanded","false");let a=()=>{i.hidden=!1,s.setAttribute("aria-expanded","true"),i.querySelector("textarea")?.focus()},c=()=>{P(),i.hidden=!0,s.setAttribute("aria-expanded","false")};s.onclick=()=>i.hidden?a():c(),n||t.append(s),t.append(i);let u=e("div"),l=e("div"),B=e("textarea"),d=e("button","G\xF6nder"),g=e("button","Sohbeti temizle"),C=e("output");u.className="corbel-feed",u.setAttribute("role","log"),l.className="corbel-compose",B.placeholder="Corbel AI\u2019a sor",B.rows=2,B.maxLength=1e3,B.setAttribute("aria-label",B.placeholder),d.type=g.type="button",d.disabled=!0,C.setAttribute("role","status");let p=[],S,P=()=>{S?.abort(),S=null,p.length=0,u.replaceChildren(),C.textContent="",B.value="",B.disabled=!1,d.disabled=!0};g.onclick=P,B.oninput=()=>{d.disabled=!!S||!B.value.trim()},B.onkeydown=K=>{K.key==="Enter"&&!K.shiftKey&&!K.isComposing&&(K.preventDefault(),d.click())};function F(K,j){let Z=e("p",e("strong",K?"Sen":"Corbel AI"),e("span",j));return Z.className=K?"outgoing":"incoming",u.append(Z),u.childElementCount>30&&u.firstChild.remove(),u.scrollTop=u.scrollHeight,Z}return d.onclick=async()=>{let K=B.value.trim();if(S||!K)return;if(Og(K)>2400){C.textContent="L\xFCtfen daha k\u0131sa bir mesaj yaz.";return}let j=window.corbelRecipeSource,Z=j?Pg(K):null,se=[...p,{role:"user",content:K}];for(;se.reduce((D,A)=>D+Og(A.content),0)>2400;)se.splice(0,2);let Q=S=new AbortController,T=setTimeout(()=>Q.abort(),35e3);d.disabled=B.disabled=!0;let _=F(!0,K);C.textContent="Yan\u0131t haz\u0131rlan\u0131yor\u2026";try{if(Z!==null){C.textContent="Yerel tarifler okunuyor\u2026";let N;try{N=(await Gl(j)).answer(Z,K)}catch(w){N=w.message||"Yerel tarifler okunamad\u0131."}if(S!==Q)return;B.value="",C.textContent="",F(!1,N).querySelector("strong").textContent="Tarif kitab\u0131 \xB7 Yerel";return}let D=await r.getIdToken();if(S!==Q)return;let A=await fetch("/api/service/query",{method:"POST",cache:"no-store",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal:Q.signal,headers:{"X-Riven-Token":document.querySelector("meta[name=riven-token]")?.content||"","Content-Type":"application/json",Authorization:"Bearer "+D},body:JSON.stringify({messages:se})}),b=await A.json();if(S!==Q)return;if(!A.ok||typeof b.reply!="string"||!b.reply.trim())throw Error(b.error||"unavailable");p.push({role:"user",content:K},{role:"assistant",content:b.reply}),p.length>4&&p.splice(0,2),B.value="",C.textContent="",F(!1,b.reply)}catch(D){if(S!==Q)return;_.remove(),C.textContent={day:"G\xFCnl\xFCk \xFCcretsiz kota doldu. T\xFCrkiye saatiyle 03.00\u2019ten sonra tekrar dene.",personal:"Bug\xFCnk\xFC 20 mesaj hakk\u0131n doldu.",slow:"Mesajlar aras\u0131nda 8 saniye bekle.",auth:"Together oturumunu yenile.",message:"Mesaj\u0131 k\u0131salt."}[D.message]||"Yan\u0131t al\u0131namad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et ve tekrar dene."}finally{clearTimeout(T),S===Q&&(S=null,B.disabled=!1,B.oninput(),i.hidden||B.focus())}},l.append(B,d),window.corbelRecipeSource&&i.append(Ng(window.corbelRecipeSource,e)),i.append(e("small","Yerel tarifler kotadan d\xFC\u015Fmez. AI sorular\u0131 ve son AI iletileri Cloudflare\u2019a gider. \u015Eifre veya ki\u015Fisel bilgi payla\u015Fma. Yan\u0131tlar hatal\u0131 olabilir."),u,C,l,g),{reset:P,open:a,close:c,dispose(){P(),i.hidden=!0,s.setAttribute("aria-expanded","false")}}}function kg(r){let e=document.querySelector('meta[name="riven-token"]')?.content;async function t(n,s){let i=await fetch("/api/together/session",{method:"POST",cache:"no-store",headers:{"X-Riven-Token":e,"Content-Type":"application/json"},body:JSON.stringify({op:n,user:s})});if(!i.ok)throw Error("session-store");return i.json()}return class{static type="LOCAL";type="LOCAL";async _isAvailable(){return!!e}async _get(s){if(!s.startsWith("firebase:authUser:"))return null;let i=await t("load");return i?.apiKey===r.apiKey&&i.appName==="together"?i:null}async _set(s,i){s.startsWith("firebase:authUser:")&&await t("save",i)}async _remove(s){s.startsWith("firebase:authUser:")&&await t("clear")}_addListener(){}_removeListener(){}}}function xg(r=()=>performance.now()){let e=[];return(t,n)=>{let s=r();for(;e.length&&s-e[0].time>=3e4;)e.shift();let i=n.normalize("NFKC").toLocaleLowerCase("tr-TR").replace(/[\p{Cf}\u0307\ufe0f]/gu,"").replace(/\s+/gu," ").trim();if(!i)return{reason:"Mesaj bo\u015F olamaz."};let a=e.filter(g=>g.recipient===t),c=a.find(g=>g.key===i),u=a.filter(g=>s-g.time<15e3),l=(g,C,p)=>({reason:p+" "+Math.ceil((g.time+C-s)/1e3)+" sn bekle."});if(c)return l(c,3e4,"Ayn\u0131 mesaj\u0131 az \xF6nce g\xF6nderdin.");if(u.length>=5)return l(u[0],15e3,"\xC7ok h\u0131zl\u0131 yaz\u0131yorsun.");if(e.length>=15)return l(e[0],3e4,"Mesaj s\u0131n\u0131r\u0131na ula\u015Ft\u0131n.");let B=a.at(-1);if(B&&s-B.time<1200)return l(B,1200,"Biraz yava\u015Fla.");let d={recipient:t,key:i,time:s};return e.push(d),{cancel(){let g=e.indexOf(d);g>=0&&e.splice(g,1)}}}}function ya(r,e=Date.now()){if(!Number.isSafeInteger(r?.expiresAt)||r.expiresAt-e<3e4||r.expiresAt-e>18e4||!Array.isArray(r.servers))return[];let t=[];for(let n of r.servers.slice(0,16)){if(typeof n?.username!="string"||!n.username||typeof n.credential!="string"||!n.credential)continue;let s=[].concat(n.urls||[]).filter(i=>typeof i=="string"&&/^turns?:(?:[a-z0-9-]+\.)+xirsys\.(net|com)(?::[0-9]{1,5})?(?:\?transport=(tcp|udp))?$/i.test(i));s.length&&t.push({urls:s,username:n.username,credential:n.credential})}return t}function Fg(r,e,t){let n=ya(e);if(!n.length||t==="direct")return r;let s=JSON.stringify({v:2,sdp:r,relayOnly:t==="relay",ticket:{expiresAt:e.expiresAt,servers:n}});return s.length<=32768?s:r}function Lg(r){if(!r.startsWith("{"))return{sdp:r};let e=JSON.parse(r);if(e.v!==2||typeof e.sdp!="string"||!e.sdp.startsWith("v=0"))throw Error("offer");return{sdp:e.sdp,relayOnly:e.relayOnly===!0,ticket:e.ticket}}function Vg(r){let e=r.split(/\r?\n/),t=-1,n=[],s=[];for(let i of e)i.startsWith("m=")&&t++,i.startsWith("a=candidate:")&&i.includes(" typ relay ")?n.push({candidate:i.slice(2),sdpMLineIndex:t}):i!=="a=end-of-candidates"&&s.push(i);return!n.length||!s.some(i=>i.startsWith("a=candidate:"))?{sdp:r,later:[]}:{sdp:s.join(`\r
`),later:n}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mg=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hg=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},mw=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],c=r[t++],u=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},qg={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,c=a?r[s+1]:0,u=s+2<r.length,l=u?r[s+2]:0,B=i>>2,d=(i&3)<<4|c>>4,g=(c&15)<<2|l>>6,C=l&63;u||(C=64,a||(g=64)),n.push(t[B],t[d],t[g],t[C])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Hg(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):mw(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],c=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new jl;let g=i<<2|c>>4;if(n.push(g),l!==64){let C=c<<4&240|l>>2;if(n.push(C),d!==64){let p=l<<6&192|d;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},jl=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Cw=function(r){let e=Hg(r);return qg.encodeByteArray(e,!0)},_a=function(r){return Cw(r).replace(/\./g,"")},Bc=function(r){try{return qg.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ew=()=>jg().__FIREBASE_DEFAULTS__,yw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},_w=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ww=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Gg=new Set;function Hl(r){Gg.has(r)||(Gg.add(r),console.warn(`[@firebase/util] ${r}`))}function Dw(r){if(typeof r!="string")return!1;let e=ww.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function Iw(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(Hl("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!_w.test(t))Hl(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];Dw(s)||(Hl(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var Tw=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Bc(r[1]);return e?Iw(JSON.parse(e)):void 0},dc=()=>{try{return Mg()||Ew()||yw()||Tw()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Kg=r=>dc()?.emulatorHosts?.[r],zg=r=>{let e=Kg(r);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},zl=()=>dc()?.config,Jg=r=>dc()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wg(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[_a(JSON.stringify(t)),_a(JSON.stringify(a)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function St(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Qg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(St())}function bw(){let r=dc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function $g(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Yg(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Xg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Zg(){let r=St();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function em(){return!bw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Jl(){try{return typeof indexedDB=="object"}catch{return!1}}function tm(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Aw="FirebaseError",Ut=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Aw,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Yn.prototype.create)}},Yn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?vw(i,n):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new Ut(s,c,n)}};function vw(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),c=e[a];n+=r.substring(t,s)+(c!=null?String(c):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(Ug(i)&&Ug(a)){if(!Xn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function Ug(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fc(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function si(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function ii(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nm(r,e){let t=new Kl(r,e);return t.subscribe.bind(t)}var Kl=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Sw(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=ql),s.error===void 0&&(s.error=ql),s.complete===void 0&&(s.complete=ql);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Sw(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function ql(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CA=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function He(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ai(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Wl(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ln=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hs="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ql=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new ri;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Pw(e))try{this.getOrInitializeService({instanceIdentifier:hs})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=hs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hs){return this.instances.has(e)}getOptions(e=hs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);n===c&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Rw(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=hs){return this.component?this.component.multipleInstances?e:hs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Rw(r){return r===hs?void 0:r}function Pw(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Ql(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rm;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(rm||(rm={}));var sm;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(sm||(sm={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nw=[],Ce;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Ce||(Ce={}));var Ow={debug:Ce.DEBUG,verbose:Ce.VERBOSE,info:Ce.INFO,warn:Ce.WARN,error:Ce.ERROR,silent:Ce.SILENT},kw=Ce.INFO,xw={[Ce.DEBUG]:"log",[Ce.VERBOSE]:"log",[Ce.INFO]:"info",[Ce.WARN]:"warn",[Ce.ERROR]:"error"},Fw=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=xw[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Rr=class{constructor(e){this.name=e,this._logLevel=kw,this._logHandler=Fw,this._userLogHandler=null,Nw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ce))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Ow[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ce.DEBUG,...e),this._logHandler(this,Ce.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ce.VERBOSE,...e),this._logHandler(this,Ce.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ce.INFO,...e),this._logHandler(this,Ce.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ce.WARN,...e),this._logHandler(this,Ce.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ce.ERROR,...e),this._logHandler(this,Ce.ERROR,...e)}};var Lw=(r,e)=>e.some(t=>r instanceof t),im,am;function Vw(){return im||(im=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Mw(){return am||(am=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var om=new WeakMap,Yl=new WeakMap,cm=new WeakMap,$l=new WeakMap,Zl=new WeakMap;function Gw(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Nn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&om.set(t,r)}).catch(()=>{}),Zl.set(e,r),e}function Uw(r){if(Yl.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});Yl.set(r,e)}var Xl={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Yl.get(r);if(e==="objectStoreNames")return r.objectStoreNames||cm.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Nn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function um(r){Xl=r(Xl)}function Hw(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(gc(this),e,...t);return cm.set(n,e.sort?e.sort():[e]),Nn(n)}:Mw().includes(r)?function(...e){return r.apply(gc(this),e),Nn(om.get(this))}:function(...e){return Nn(r.apply(gc(this),e))}}function qw(r){return typeof r=="function"?Hw(r):(r instanceof IDBTransaction&&Uw(r),Lw(r,Vw())?new Proxy(r,Xl):r)}function Nn(r){if(r instanceof IDBRequest)return Gw(r);if($l.has(r))return $l.get(r);let e=qw(r);return e!==r&&($l.set(r,e),Zl.set(e,r)),e}var gc=r=>Zl.get(r);function hm(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),c=Nn(a);return n&&a.addEventListener("upgradeneeded",u=>{n(Nn(a.result),u.oldVersion,u.newVersion,Nn(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var jw=["get","getKey","getAll","getAllKeys","count"],Kw=["put","add","delete","clear"],eh=new Map;function lm(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(eh.get(e))return eh.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=Kw.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||jw.includes(t)))return;let i=async function(a,...c){let u=this.transaction(a,s?"readwrite":"readonly"),l=u.store;return n&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return eh.set(e,i),i}um(r=>({...r,get:(e,t,n)=>lm(e,t)||r.get(e,t,n),has:(e,t)=>!!lm(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nh=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(zw(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function zw(r){return r.getComponent()?.type==="VERSION"}var rh="@firebase/app",Bm="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var On=new Rr("@firebase/app"),Jw="@firebase/app-compat",Ww="@firebase/analytics-compat",Qw="@firebase/analytics",$w="@firebase/app-check-compat",Yw="@firebase/app-check",Xw="@firebase/auth",Zw="@firebase/auth-compat",eD="@firebase/crashlytics",tD="@firebase/database",nD="@firebase/data-connect",rD="@firebase/database-compat",sD="@firebase/functions",iD="@firebase/functions-compat",aD="@firebase/installations",oD="@firebase/installations-compat",cD="@firebase/messaging",uD="@firebase/messaging-compat",lD="@firebase/performance",hD="@firebase/performance-compat",BD="@firebase/remote-config",dD="@firebase/remote-config-compat",fD="@firebase/storage",pD="@firebase/storage-compat",gD="@firebase/firestore",mD="@firebase/ai",CD="@firebase/firestore-compat",ED="firebase",yD="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sh="[DEFAULT]",_D={[rh]:"fire-core",[Jw]:"fire-core-compat",[Qw]:"fire-analytics",[Ww]:"fire-analytics-compat",[Yw]:"fire-app-check",[$w]:"fire-app-check-compat",[Xw]:"fire-auth",[Zw]:"fire-auth-compat",[eD]:"fire-cls",[tD]:"fire-rtdb",[nD]:"fire-data-connect",[rD]:"fire-rtdb-compat",[sD]:"fire-fn",[iD]:"fire-fn-compat",[aD]:"fire-iid",[oD]:"fire-iid-compat",[cD]:"fire-fcm",[uD]:"fire-fcm-compat",[lD]:"fire-perf",[hD]:"fire-perf-compat",[BD]:"fire-rc",[dD]:"fire-rc-compat",[fD]:"fire-gcs",[pD]:"fire-gcs-compat",[gD]:"fire-fst",[CD]:"fire-fst-compat",[mD]:"fire-vertex","fire-js":"fire-js",[ED]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cc=new Map,wD=new Map,ih=new Map;function dm(r,e){try{r.container.addComponent(e)}catch(t){On.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Pr(r){let e=r.name;if(ih.has(e))return On.debug(`There were multiple attempts to register component ${e}.`),!1;ih.set(e,r);for(let t of Cc.values())dm(t,r);for(let t of wD.values())dm(t,r);return!0}function Ec(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Zt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DD={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zn=new Yn("app","Firebase",DD);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ah=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new ln("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oi=yD;function lh(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:sh,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Zn.create("bad-app-name",{appName:String(s)});if(t||(t=zl()),!t)throw Zn.create("no-options");let i=Cc.get(s);if(i)if(Xn(t,i.options)){if(Xn(n,i.config))return i;throw Zn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Zn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new pc(s);for(let u of ih.values())a.addComponent(u);let c=new ah(t,n,a);return Cc.set(s,c),c}function hh(r=sh){let e=Cc.get(r);if(!e&&r===sh&&zl())return lh();if(!e)throw Zn.create("no-app",{appName:r});return e}function _n(r,e,t){let n=_D[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),On.warn(a.join(" "));return}Pr(new ln(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ID="firebase-heartbeat-database",TD=1,wa="firebase-heartbeat-store",th=null;function mm(){return th||(th=hm(ID,TD,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(wa)}catch(t){console.warn(t)}}}}).catch(r=>{throw Zn.create("idb-open",{originalErrorMessage:r.message})})),th}async function bD(r){try{let t=(await mm()).transaction(wa),n=await t.objectStore(wa).get(Cm(r));return await t.done,n}catch(e){if(e instanceof Ut)On.warn(e.message);else{let t=Zn.create("idb-get",{originalErrorMessage:e?.message});On.warn(t.message)}}}async function fm(r,e){try{let n=(await mm()).transaction(wa,"readwrite");await n.objectStore(wa).put(e,Cm(r)),await n.done}catch(t){if(t instanceof Ut)On.warn(t.message);else{let n=Zn.create("idb-set",{originalErrorMessage:t?.message});On.warn(n.message)}}}function Cm(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var AD=1024,vD=30,oh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ch(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=pm();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>vD){let s=RD(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){On.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=pm(),{heartbeatsToSend:t,unsentEntries:n}=SD(this._heartbeatsCache.heartbeats),s=_a(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return On.warn(e),""}}};function pm(){return new Date().toISOString().substring(0,10)}function SD(r,e=AD){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),gm(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),gm(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var ch=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Jl()?tm().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await bD(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return fm(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return fm(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function gm(r){return _a(JSON.stringify({version:2,heartbeats:r})).length}function RD(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PD(r){Pr(new ln("platform-logger",e=>new nh(e),"PRIVATE")),Pr(new ln("heartbeat",e=>new oh(e),"PRIVATE")),_n(rh,Bm,r),_n(rh,Bm,"esm2020"),_n("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uh="firebase-js-sdk-policy",ND=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],mc,Em=!1;function ym(r){if(!ND.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function OD(){if(mc===void 0){mc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{mc=r.createPolicy(uh,{createScriptURL:ym})}catch{Em=!0}}return mc}function _m(r,e){ym(e);let t=OD();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw Em&&On.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${uh}" Trusted Types policy. To fix this, add "${uh}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */PD("");var wm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Dm={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var er,Bh;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,_){function D(){}D.prototype=_.prototype,T.F=_.prototype,T.prototype=new D,T.prototype.constructor=T,T.D=function(A,b,N){for(var w=Array(arguments.length-2),Se=2;Se<arguments.length;Se++)w[Se-2]=arguments[Se];return _.prototype[b].apply(A,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,_,D){D||(D=0);let A=Array(16);if(typeof _=="string")for(var b=0;b<16;++b)A[b]=_.charCodeAt(D++)|_.charCodeAt(D++)<<8|_.charCodeAt(D++)<<16|_.charCodeAt(D++)<<24;else for(b=0;b<16;++b)A[b]=_[D++]|_[D++]<<8|_[D++]<<16|_[D++]<<24;_=T.g[0],D=T.g[1],b=T.g[2];let N=T.g[3],w;w=_+(N^D&(b^N))+A[0]+3614090360&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(b^_&(D^b))+A[1]+3905402710&4294967295,N=_+(w<<12&4294967295|w>>>20),w=b+(D^N&(_^D))+A[2]+606105819&4294967295,b=N+(w<<17&4294967295|w>>>15),w=D+(_^b&(N^_))+A[3]+3250441966&4294967295,D=b+(w<<22&4294967295|w>>>10),w=_+(N^D&(b^N))+A[4]+4118548399&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(b^_&(D^b))+A[5]+1200080426&4294967295,N=_+(w<<12&4294967295|w>>>20),w=b+(D^N&(_^D))+A[6]+2821735955&4294967295,b=N+(w<<17&4294967295|w>>>15),w=D+(_^b&(N^_))+A[7]+4249261313&4294967295,D=b+(w<<22&4294967295|w>>>10),w=_+(N^D&(b^N))+A[8]+1770035416&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(b^_&(D^b))+A[9]+2336552879&4294967295,N=_+(w<<12&4294967295|w>>>20),w=b+(D^N&(_^D))+A[10]+4294925233&4294967295,b=N+(w<<17&4294967295|w>>>15),w=D+(_^b&(N^_))+A[11]+2304563134&4294967295,D=b+(w<<22&4294967295|w>>>10),w=_+(N^D&(b^N))+A[12]+1804603682&4294967295,_=D+(w<<7&4294967295|w>>>25),w=N+(b^_&(D^b))+A[13]+4254626195&4294967295,N=_+(w<<12&4294967295|w>>>20),w=b+(D^N&(_^D))+A[14]+2792965006&4294967295,b=N+(w<<17&4294967295|w>>>15),w=D+(_^b&(N^_))+A[15]+1236535329&4294967295,D=b+(w<<22&4294967295|w>>>10),w=_+(b^N&(D^b))+A[1]+4129170786&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^b&(_^D))+A[6]+3225465664&4294967295,N=_+(w<<9&4294967295|w>>>23),w=b+(_^D&(N^_))+A[11]+643717713&4294967295,b=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(b^N))+A[0]+3921069994&4294967295,D=b+(w<<20&4294967295|w>>>12),w=_+(b^N&(D^b))+A[5]+3593408605&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^b&(_^D))+A[10]+38016083&4294967295,N=_+(w<<9&4294967295|w>>>23),w=b+(_^D&(N^_))+A[15]+3634488961&4294967295,b=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(b^N))+A[4]+3889429448&4294967295,D=b+(w<<20&4294967295|w>>>12),w=_+(b^N&(D^b))+A[9]+568446438&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^b&(_^D))+A[14]+3275163606&4294967295,N=_+(w<<9&4294967295|w>>>23),w=b+(_^D&(N^_))+A[3]+4107603335&4294967295,b=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(b^N))+A[8]+1163531501&4294967295,D=b+(w<<20&4294967295|w>>>12),w=_+(b^N&(D^b))+A[13]+2850285829&4294967295,_=D+(w<<5&4294967295|w>>>27),w=N+(D^b&(_^D))+A[2]+4243563512&4294967295,N=_+(w<<9&4294967295|w>>>23),w=b+(_^D&(N^_))+A[7]+1735328473&4294967295,b=N+(w<<14&4294967295|w>>>18),w=D+(N^_&(b^N))+A[12]+2368359562&4294967295,D=b+(w<<20&4294967295|w>>>12),w=_+(D^b^N)+A[5]+4294588738&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^b)+A[8]+2272392833&4294967295,N=_+(w<<11&4294967295|w>>>21),w=b+(N^_^D)+A[11]+1839030562&4294967295,b=N+(w<<16&4294967295|w>>>16),w=D+(b^N^_)+A[14]+4259657740&4294967295,D=b+(w<<23&4294967295|w>>>9),w=_+(D^b^N)+A[1]+2763975236&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^b)+A[4]+1272893353&4294967295,N=_+(w<<11&4294967295|w>>>21),w=b+(N^_^D)+A[7]+4139469664&4294967295,b=N+(w<<16&4294967295|w>>>16),w=D+(b^N^_)+A[10]+3200236656&4294967295,D=b+(w<<23&4294967295|w>>>9),w=_+(D^b^N)+A[13]+681279174&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^b)+A[0]+3936430074&4294967295,N=_+(w<<11&4294967295|w>>>21),w=b+(N^_^D)+A[3]+3572445317&4294967295,b=N+(w<<16&4294967295|w>>>16),w=D+(b^N^_)+A[6]+76029189&4294967295,D=b+(w<<23&4294967295|w>>>9),w=_+(D^b^N)+A[9]+3654602809&4294967295,_=D+(w<<4&4294967295|w>>>28),w=N+(_^D^b)+A[12]+3873151461&4294967295,N=_+(w<<11&4294967295|w>>>21),w=b+(N^_^D)+A[15]+530742520&4294967295,b=N+(w<<16&4294967295|w>>>16),w=D+(b^N^_)+A[2]+3299628645&4294967295,D=b+(w<<23&4294967295|w>>>9),w=_+(b^(D|~N))+A[0]+4096336452&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~b))+A[7]+1126891415&4294967295,N=_+(w<<10&4294967295|w>>>22),w=b+(_^(N|~D))+A[14]+2878612391&4294967295,b=N+(w<<15&4294967295|w>>>17),w=D+(N^(b|~_))+A[5]+4237533241&4294967295,D=b+(w<<21&4294967295|w>>>11),w=_+(b^(D|~N))+A[12]+1700485571&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~b))+A[3]+2399980690&4294967295,N=_+(w<<10&4294967295|w>>>22),w=b+(_^(N|~D))+A[10]+4293915773&4294967295,b=N+(w<<15&4294967295|w>>>17),w=D+(N^(b|~_))+A[1]+2240044497&4294967295,D=b+(w<<21&4294967295|w>>>11),w=_+(b^(D|~N))+A[8]+1873313359&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~b))+A[15]+4264355552&4294967295,N=_+(w<<10&4294967295|w>>>22),w=b+(_^(N|~D))+A[6]+2734768916&4294967295,b=N+(w<<15&4294967295|w>>>17),w=D+(N^(b|~_))+A[13]+1309151649&4294967295,D=b+(w<<21&4294967295|w>>>11),w=_+(b^(D|~N))+A[4]+4149444226&4294967295,_=D+(w<<6&4294967295|w>>>26),w=N+(D^(_|~b))+A[11]+3174756917&4294967295,N=_+(w<<10&4294967295|w>>>22),w=b+(_^(N|~D))+A[2]+718787259&4294967295,b=N+(w<<15&4294967295|w>>>17),w=D+(N^(b|~_))+A[9]+3951481745&4294967295,T.g[0]=T.g[0]+_&4294967295,T.g[1]=T.g[1]+(b+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+b&4294967295,T.g[3]=T.g[3]+N&4294967295}n.prototype.v=function(T,_){_===void 0&&(_=T.length);let D=_-this.blockSize,A=this.C,b=this.h,N=0;for(;N<_;){if(b==0)for(;N<=D;)s(this,T,N),N+=this.blockSize;if(typeof T=="string"){for(;N<_;)if(A[b++]=T.charCodeAt(N++),b==this.blockSize){s(this,A),b=0;break}}else for(;N<_;)if(A[b++]=T[N++],b==this.blockSize){s(this,A),b=0;break}}this.h=b,this.o+=_},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var _=1;_<T.length-8;++_)T[_]=0;_=this.o*8;for(var D=T.length-8;D<T.length;++D)T[D]=_&255,_/=256;for(this.v(T),T=Array(16),_=0,D=0;D<4;++D)for(let A=0;A<32;A+=8)T[_++]=this.g[D]>>>A&255;return T};function i(T,_){var D=c;return Object.prototype.hasOwnProperty.call(D,T)?D[T]:D[T]=_(T)}function a(T,_){this.h=_;let D=[],A=!0;for(let b=T.length-1;b>=0;b--){let N=T[b]|0;A&&N==_||(D[b]=N,A=!1)}this.g=D}var c={};function u(T){return-128<=T&&T<128?i(T,function(_){return new a([_|0],_<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return P(l(-T));let _=[],D=1;for(let A=0;T>=D;A++)_[A]=T/D|0,D*=4294967296;return new a(_,0)}function B(T,_){if(T.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(T.charAt(0)=="-")return P(B(T.substring(1),_));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(_,8)),A=d;for(let N=0;N<T.length;N+=8){var b=Math.min(8,T.length-N);let w=parseInt(T.substring(N,N+b),_);b<8?(b=l(Math.pow(_,b)),A=A.j(b).add(l(w))):(A=A.j(D),A=A.add(l(w)))}return A}var d=u(0),g=u(1),C=u(16777216);r=a.prototype,r.m=function(){if(S(this))return-P(this).m();let T=0,_=1;for(let D=0;D<this.g.length;D++){let A=this.i(D);T+=(A>=0?A:4294967296+A)*_,_*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(p(this))return"0";if(S(this))return"-"+P(this).toString(T);let _=l(Math.pow(T,6));var D=this;let A="";for(;;){let b=Z(D,_).g;D=F(D,b.j(_));let N=((D.g.length>0?D.g[0]:D.h)>>>0).toString(T);if(D=b,p(D))return N+A;for(;N.length<6;)N="0"+N;A=N+A}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function p(T){if(T.h!=0)return!1;for(let _=0;_<T.g.length;_++)if(T.g[_]!=0)return!1;return!0}function S(T){return T.h==-1}r.l=function(T){return T=F(this,T),S(T)?-1:p(T)?0:1};function P(T){let _=T.g.length,D=[];for(let A=0;A<_;A++)D[A]=~T.g[A];return new a(D,~T.h).add(g)}r.abs=function(){return S(this)?P(this):this},r.add=function(T){let _=Math.max(this.g.length,T.g.length),D=[],A=0;for(let b=0;b<=_;b++){let N=A+(this.i(b)&65535)+(T.i(b)&65535),w=(N>>>16)+(this.i(b)>>>16)+(T.i(b)>>>16);A=w>>>16,N&=65535,w&=65535,D[b]=w<<16|N}return new a(D,D[D.length-1]&-2147483648?-1:0)};function F(T,_){return T.add(P(_))}r.j=function(T){if(p(this)||p(T))return d;if(S(this))return S(T)?P(this).j(P(T)):P(P(this).j(T));if(S(T))return P(this.j(P(T)));if(this.l(C)<0&&T.l(C)<0)return l(this.m()*T.m());let _=this.g.length+T.g.length,D=[];for(var A=0;A<2*_;A++)D[A]=0;for(A=0;A<this.g.length;A++)for(let b=0;b<T.g.length;b++){let N=this.i(A)>>>16,w=this.i(A)&65535,Se=T.i(b)>>>16,it=T.i(b)&65535;D[2*A+2*b]+=w*it,K(D,2*A+2*b),D[2*A+2*b+1]+=N*it,K(D,2*A+2*b+1),D[2*A+2*b+1]+=w*Se,K(D,2*A+2*b+1),D[2*A+2*b+2]+=N*Se,K(D,2*A+2*b+2)}for(T=0;T<_;T++)D[T]=D[2*T+1]<<16|D[2*T];for(T=_;T<2*_;T++)D[T]=0;return new a(D,0)};function K(T,_){for(;(T[_]&65535)!=T[_];)T[_+1]+=T[_]>>>16,T[_]&=65535,_++}function j(T,_){this.g=T,this.h=_}function Z(T,_){if(p(_))throw Error("division by zero");if(p(T))return new j(d,d);if(S(T))return _=Z(P(T),_),new j(P(_.g),P(_.h));if(S(_))return _=Z(T,P(_)),new j(P(_.g),_.h);if(T.g.length>30){if(S(T)||S(_))throw Error("slowDivide_ only works with positive integers.");for(var D=g,A=_;A.l(T)<=0;)D=se(D),A=se(A);var b=Q(D,1),N=Q(A,1);for(A=Q(A,2),D=Q(D,2);!p(A);){var w=N.add(A);w.l(T)<=0&&(b=b.add(D),N=w),A=Q(A,1),D=Q(D,1)}return _=F(T,b.j(_)),new j(b,_)}for(b=d;T.l(_)>=0;){for(D=Math.max(1,Math.floor(T.m()/_.m())),A=Math.ceil(Math.log(D)/Math.LN2),A=A<=48?1:Math.pow(2,A-48),N=l(D),w=N.j(_);S(w)||w.l(T)>0;)D-=A,N=l(D),w=N.j(_);p(N)&&(N=g),b=b.add(N),T=F(T,w)}return new j(b,T)}r.B=function(T){return Z(this,T).h},r.and=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let A=0;A<_;A++)D[A]=this.i(A)&T.i(A);return new a(D,this.h&T.h)},r.or=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let A=0;A<_;A++)D[A]=this.i(A)|T.i(A);return new a(D,this.h|T.h)},r.xor=function(T){let _=Math.max(this.g.length,T.g.length),D=[];for(let A=0;A<_;A++)D[A]=this.i(A)^T.i(A);return new a(D,this.h^T.h)};function se(T){let _=T.g.length+1,D=[];for(let A=0;A<_;A++)D[A]=T.i(A)<<1|T.i(A-1)>>>31;return new a(D,T.h)}function Q(T,_){let D=_>>5;_%=32;let A=T.g.length-D,b=[];for(let N=0;N<A;N++)b[N]=_>0?T.i(N+D)>>>_|T.i(N+D+1)<<32-_:T.i(N+D);return new a(b,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Bh=Dm.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=B,er=Dm.Integer=a}).apply(typeof wm<"u"?wm:typeof self<"u"?self:typeof window<"u"?window:{});function ft(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var yc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var dh,kD,ci,fh,Da,_c,ph,gh,mh;(function(){var r,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof yc=="object"&&yc];for(var h=0;h<o.length;++h){var f=o[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(o,h){if(h)e:{var f=n;o=o.split(".");for(var m=0;m<o.length-1;m++){var O=o[m];if(!(O in f))break e;f=f[O]}o=o[o.length-1],m=f[o],h=h(m),h!=m&&h!=null&&e(f,o,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(o){return o||function(h){var f=[],m;for(m in h)Object.prototype.hasOwnProperty.call(h,m)&&f.push([m,h[m]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function c(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function u(o,h,f){return o.call.apply(o.bind,arguments)}function l(o,h,f){return l=u,l.apply(null,arguments)}function B(o,h){var f=Array.prototype.slice.call(arguments,1);return function(){var m=f.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function d(o,h){function f(){}f.prototype=h.prototype,o.Z=h.prototype,o.prototype=new f,o.prototype.constructor=o,o.Ob=function(m,O,x){for(var $=Array(arguments.length-2),pe=2;pe<arguments.length;pe++)$[pe-2]=arguments[pe];return h.prototype[O].apply(m,$)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function C(o){let h=o.length;if(h>0){let f=Array(h);for(let m=0;m<h;m++)f[m]=o[m];return f}return[]}function p(o,h){for(let m=1;m<arguments.length;m++){let O=arguments[m];var f=typeof O;if(f=f!="object"?f:O?Array.isArray(O)?"array":f:"null",f=="array"||f=="object"&&typeof O.length=="number"){f=o.length||0;let x=O.length||0;o.length=f+x;for(let $=0;$<x;$++)o[f+$]=O[$]}else o.push(O)}}class S{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function P(o){a.setTimeout(()=>{throw o},0)}function F(){var o=T;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class K{constructor(){this.h=this.g=null}add(h,f){let m=j.get();m.set(h,f),this.h?this.h.next=m:this.g=m,this.h=m}}var j=new S(()=>new Z,o=>o.reset());class Z{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let se,Q=!1,T=new K,_=()=>{let o=Promise.resolve(void 0);se=()=>{o.then(D)}};function D(){for(var o;o=F();){try{o.h.call(o.g)}catch(f){P(f)}var h=j;h.j(o),h.h<100&&(h.h++,o.next=h.g,h.g=o)}Q=!1}function A(){this.u=this.u,this.C=this.C}A.prototype.u=!1,A.prototype.dispose=function(){this.u||(this.u=!0,this.N())},A.prototype[Symbol.dispose]=function(){this.dispose()},A.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function b(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}b.prototype.h=function(){this.defaultPrevented=!0};var N=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let f=()=>{};a.addEventListener("test",f,h),a.removeEventListener("test",f,h)}catch{}return o})();function w(o){return/^[\s\xa0]*$/.test(o)}function Se(o,h){b.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,h)}d(Se,b),Se.prototype.init=function(o,h){let f=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget,h||(f=="mouseover"?h=o.fromElement:f=="mouseout"&&(h=o.toElement)),this.relatedTarget=h,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&Se.Z.h.call(this)},Se.prototype.h=function(){Se.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var it="closure_listenable_"+(Math.random()*1e6|0),Tn=0;function an(o,h,f,m,O){this.listener=o,this.proxy=null,this.src=h,this.type=f,this.capture=!!m,this.ha=O,this.key=++Tn,this.da=this.fa=!1}function At(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Wt(o,h,f){for(let m in o)h.call(f,o[m],m,o)}function ge(o,h){for(let f in o)h.call(void 0,o[f],f,o)}function he(o){let h={};for(let f in o)h[f]=o[f];return h}let Re="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function vt(o,h){let f,m;for(let O=1;O<arguments.length;O++){m=arguments[O];for(f in m)o[f]=m[f];for(let x=0;x<Re.length;x++)f=Re[x],Object.prototype.hasOwnProperty.call(m,f)&&(o[f]=m[f])}}function Dt(o){this.src=o,this.g={},this.h=0}Dt.prototype.add=function(o,h,f,m,O){let x=o.toString();o=this.g[x],o||(o=this.g[x]=[],this.h++);let $=Pe(o,h,m,O);return $>-1?(h=o[$],f||(h.fa=!1)):(h=new an(h,this.src,x,!!m,O),h.fa=f,o.push(h)),h};function ht(o,h){let f=h.type;if(f in o.g){var m=o.g[f],O=Array.prototype.indexOf.call(m,h,void 0),x;(x=O>=0)&&Array.prototype.splice.call(m,O,1),x&&(At(h),o.g[f].length==0&&(delete o.g[f],o.h--))}}function Pe(o,h,f,m){for(let O=0;O<o.length;++O){let x=o[O];if(!x.da&&x.listener==h&&x.capture==!!f&&x.ha==m)return O}return-1}var Bt="closure_lm_"+(Math.random()*1e6|0),bn={};function An(o,h,f,m,O){if(Array.isArray(h)){for(let x=0;x<h.length;x++)An(o,h[x],f,m,O);return null}return f=Wn(f),o&&o[it]?o.J(h,f,c(m)?!!m.capture:!1,O):zn(o,h,f,!1,m,O)}function zn(o,h,f,m,O,x){if(!h)throw Error("Invalid event type");let $=c(O)?!!O.capture:!!O,pe=$t(o);if(pe||(o[Bt]=pe=new Dt(o)),f=pe.add(h,f,m,$,x),f.proxy)return f;if(m=Jn(),f.proxy=m,m.src=o,m.listener=f,o.addEventListener)N||(O=$),O===void 0&&(O=!1),o.addEventListener(h.toString(),m,O);else if(o.attachEvent)o.attachEvent(Qt(h.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Jn(){function o(f){return h.call(o.src,o.listener,f)}let h=Cr;return o}function on(o,h,f,m,O){if(Array.isArray(h))for(var x=0;x<h.length;x++)on(o,h[x],f,m,O);else m=c(m)?!!m.capture:!!m,f=Wn(f),o&&o[it]?(o=o.i,x=String(h).toString(),x in o.g&&(h=o.g[x],f=Pe(h,f,m,O),f>-1&&(At(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete o.g[x],o.h--)))):o&&(o=$t(o))&&(h=o.g[h.toString()],o=-1,h&&(o=Pe(h,f,m,O)),(f=o>-1?h[o]:null)&&Ft(f))}function Ft(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[it])ht(h.i,o);else{var f=o.type,m=o.proxy;h.removeEventListener?h.removeEventListener(f,m,o.capture):h.detachEvent?h.detachEvent(Qt(f),m):h.addListener&&h.removeListener&&h.removeListener(m),(f=$t(h))?(ht(f,o),f.h==0&&(f.src=null,h[Bt]=null)):At(o)}}}function Qt(o){return o in bn?bn[o]:bn[o]="on"+o}function Cr(o,h){if(o.da)o=!0;else{h=new Se(h,this);let f=o.listener,m=o.ha||o.src;o.fa&&Ft(o),o=f.call(m,h)}return o}function $t(o){return o=o[Bt],o instanceof Dt?o:null}var cn="__closure_events_fn_"+(Math.random()*1e9>>>0);function Wn(o){return typeof o=="function"?o:(o[cn]||(o[cn]=function(h){return o.handleEvent(h)}),o[cn])}function Ge(){A.call(this),this.i=new Dt(this),this.M=this,this.G=null}d(Ge,A),Ge.prototype[it]=!0,Ge.prototype.removeEventListener=function(o,h,f,m){on(this,o,h,f,m)};function Ke(o,h){var f,m=o.G;if(m)for(f=[];m;m=m.G)f.push(m);if(o=o.M,m=h.type||h,typeof h=="string")h=new b(h,o);else if(h instanceof b)h.target=h.target||o;else{var O=h;h=new b(m,o),vt(h,O)}O=!0;let x,$;if(f)for($=f.length-1;$>=0;$--)x=h.g=f[$],O=de(x,m,!0,h)&&O;if(x=h.g=o,O=de(x,m,!0,h)&&O,O=de(x,m,!1,h)&&O,f)for($=0;$<f.length;$++)x=h.g=f[$],O=de(x,m,!1,h)&&O}Ge.prototype.N=function(){if(Ge.Z.N.call(this),this.i){var o=this.i;for(let h in o.g){let f=o.g[h];for(let m=0;m<f.length;m++)At(f[m]);delete o.g[h],o.h--}}this.G=null},Ge.prototype.J=function(o,h,f,m){return this.i.add(String(o),h,!1,f,m)},Ge.prototype.K=function(o,h,f,m){return this.i.add(String(o),h,!0,f,m)};function de(o,h,f,m){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();let O=!0;for(let x=0;x<h.length;++x){let $=h[x];if($&&!$.da&&$.capture==f){let pe=$.listener,ct=$.ha||$.src;$.fa&&ht(o.i,$),O=pe.call(ct,m)!==!1&&O}}return O&&!m.defaultPrevented}function xe(o,h){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(o,h||0)}function Ze(o){o.g=xe(()=>{o.g=null,o.i&&(o.i=!1,Ze(o))},o.l);let h=o.h;o.h=null,o.m.apply(null,h)}class at extends A{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Ze(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ue(o){A.call(this),this.h=o,this.g={}}d(Ue,A);var Yt=[];function vn(o){Wt(o.g,function(h,f){this.g.hasOwnProperty(f)&&Ft(h)},o),o.g={}}Ue.prototype.N=function(){Ue.Z.N.call(this),vn(this)},Ue.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Er=a.JSON.stringify,Il=a.JSON.parse,Tl=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function ei(){}function I(){}var J={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function H(){b.call(this,"d")}d(H,b);function ne(){b.call(this,"c")}d(ne,b);var ue={},_e=null;function Fe(){return _e=_e||new Ge}ue.Ia="serverreachability";function et(o){b.call(this,ue.Ia,o)}d(et,b);function ot(o){let h=Fe();Ke(h,new et(h))}ue.STAT_EVENT="statevent";function ze(o,h){b.call(this,ue.STAT_EVENT,o),this.stat=h}d(ze,b);function Qe(o){let h=Fe();Ke(h,new ze(h,o))}ue.Ja="timingevent";function yr(o,h){b.call(this,ue.Ja,o),this.size=h}d(yr,b);function we(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},h)}function Lt(){this.g=!0}Lt.prototype.ua=function(){this.g=!1};function _r(o,h,f,m,O,x){o.info(function(){if(o.g)if(x){var $="",pe=x.split("&");for(let ke=0;ke<pe.length;ke++){var ct=pe[ke].split("=");if(ct.length>1){let dt=ct[0];ct=ct[1];let Pn=dt.split("_");$=Pn.length>=2&&Pn[1]=="type"?$+(dt+"="+ct+"&"):$+(dt+"=redacted&")}}}else $=null;else $=x;return"XMLHTTP REQ ("+m+") [attempt "+O+"]: "+h+`
`+f+`
`+$})}function wr(o,h,f,m,O,x,$){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+O+"]: "+h+`
`+f+`
`+x+" "+$})}function Oe(o,h,f,m){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+ss(o,f)+(m?" "+m:"")})}function Dr(o,h){o.info(function(){return"TIMEOUT: "+h})}Lt.prototype.info=function(){};function ss(o,h){if(!o.g)return h;if(!h)return null;try{let x=JSON.parse(h);if(x){for(o=0;o<x.length;o++)if(Array.isArray(x[o])){var f=x[o];if(!(f.length<2)){var m=f[1];if(Array.isArray(m)&&!(m.length<1)){var O=m[0];if(O!="noop"&&O!="stop"&&O!="close")for(let $=1;$<m.length;$++)m[$]=""}}}}return Er(x)}catch{return h}}var Sn={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},un={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Qn;function is(){}d(is,ei),is.prototype.g=function(){return new XMLHttpRequest},Qn=new is;function Ir(o){return encodeURIComponent(String(o))}function oa(o){var h=1;o=o.split(":");let f=[];for(;h>0&&o.length;)f.push(o.shift()),h--;return o.length&&f.push(o.join(":")),f}function $n(o,h,f,m){this.j=o,this.i=h,this.l=f,this.S=m||1,this.V=new Ue(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Wp}function Wp(){this.i=null,this.g="",this.h=!1}var Qp={},bl={};function Al(o,h,f){o.M=1,o.A=rc(Rn(h)),o.u=f,o.R=!0,$p(o,null)}function $p(o,h){o.F=Date.now(),nc(o),o.B=Rn(o.A);var f=o.B,m=o.S;Array.isArray(m)||(m=[String(m)]),ug(f.i,"t",m),o.C=0,f=o.j.L,o.h=new Wp,o.g=Ag(o.j,f?h:null,!o.u),o.P>0&&(o.O=new at(l(o.Y,o,o.g),o.P)),h=o.V,f=o.g,m=o.ba;var O="readystatechange";Array.isArray(O)||(O&&(Yt[0]=O.toString()),O=Yt);for(let x=0;x<O.length;x++){let $=An(f,O[x],m||h.handleEvent,!1,h.h||h);if(!$)break;h.g[$.key]=$}h=o.J?he(o.J):{},o.u?(o.v||(o.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,h)):(o.v="GET",o.g.ea(o.B,o.v,null,h)),ot(),_r(o.i,o.v,o.B,o.l,o.S,o.u)}$n.prototype.ba=function(o){o=o.target;let h=this.O;h&&Ar(o)==3?h.j():this.Y(o)},$n.prototype.Y=function(o){try{if(o==this.g)e:{let pe=Ar(this.g),ct=this.g.ya(),ke=this.g.ca();if(!(pe<3)&&(pe!=3||this.g&&(this.h.h||this.g.la()||gg(this.g)))){this.K||pe!=4||ct==7||(ct==8||ke<=0?ot(3):ot(2)),vl(this);var h=this.g.ca();this.X=h;var f=z_(this);if(this.o=h==200,wr(this.i,this.v,this.B,this.l,this.S,pe,h),this.o){if(this.U&&!this.L){t:{if(this.g){var m,O=this.g;if((m=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(m)){var x=m;break t}}x=null}if(o=x)Oe(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Sl(this,o);else{this.o=!1,this.m=3,Qe(12),as(this),ca(this);break e}}if(this.R){o=!0;let dt;for(;!this.K&&this.C<f.length;)if(dt=J_(this,f),dt==bl){pe==4&&(this.m=4,Qe(14),o=!1),Oe(this.i,this.l,null,"[Incomplete Response]");break}else if(dt==Qp){this.m=4,Qe(15),Oe(this.i,this.l,f,"[Invalid Chunk]"),o=!1;break}else Oe(this.i,this.l,dt,null),Sl(this,dt);if(Yp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),pe!=4||f.length!=0||this.h.h||(this.m=1,Qe(16),o=!1),this.o=this.o&&o,!o)Oe(this.i,this.l,f,"[Invalid Chunked Response]"),as(this),ca(this);else if(f.length>0&&!this.W){this.W=!0;var $=this.j;$.g==this&&$.aa&&!$.P&&($.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Fl($),$.P=!0,Qe(11))}}else Oe(this.i,this.l,f,null),Sl(this,f);pe==4&&as(this),this.o&&!this.K&&(pe==4?Dg(this.j,this):(this.o=!1,nc(this)))}else ow(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,Qe(12)):(this.m=0,Qe(13)),as(this),ca(this)}}}catch{}};function z_(o){if(!Yp(o))return o.g.la();let h=gg(o.g);if(h==="")return"";let f="",m=h.length,O=Ar(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return as(o),ca(o),"";o.h.i=new a.TextDecoder}for(let x=0;x<m;x++)o.h.h=!0,f+=o.h.i.decode(h[x],{stream:!(O&&x==m-1)});return h.length=0,o.h.g+=f,o.C=0,o.h.g}function Yp(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function J_(o,h){var f=o.C,m=h.indexOf(`
`,f);return m==-1?bl:(f=Number(h.substring(f,m)),isNaN(f)?Qp:(m+=1,m+f>h.length?bl:(h=h.slice(m,m+f),o.C=m+f,h)))}$n.prototype.cancel=function(){this.K=!0,as(this)};function nc(o){o.T=Date.now()+o.H,Xp(o,o.H)}function Xp(o,h){if(o.D!=null)throw Error("WatchDog timer not null");o.D=we(l(o.aa,o),h)}function vl(o){o.D&&(a.clearTimeout(o.D),o.D=null)}$n.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(Dr(this.i,this.B),this.M!=2&&(ot(),Qe(17)),as(this),this.m=2,ca(this)):Xp(this,this.T-o)};function ca(o){o.j.I==0||o.K||Dg(o.j,o)}function as(o){vl(o);var h=o.O;h&&typeof h.dispose=="function"&&h.dispose(),o.O=null,vn(o.V),o.g&&(h=o.g,o.g=null,h.abort(),h.dispose())}function Sl(o,h){try{var f=o.j;if(f.I!=0&&(f.g==o||Rl(f.h,o))){if(!o.L&&Rl(f.h,o)&&f.I==3){try{var m=f.Ba.g.parse(h)}catch{m=null}if(Array.isArray(m)&&m.length==3){var O=m;if(O[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<o.F)uc(f),oc(f);else break e;xl(f),Qe(18)}}else f.xa=O[1],0<f.xa-f.K&&O[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=we(l(f.Va,f),6e3));tg(f.h)<=1&&f.ta&&(f.ta=void 0)}else cs(f,11)}else if((o.L||f.g==o)&&uc(f),!w(h))for(O=f.Ba.g.parse(h),h=0;h<O.length;h++){let ke=O[h],dt=ke[0];if(!(dt<=f.K))if(f.K=dt,ke=ke[1],f.I==2)if(ke[0]=="c"){f.M=ke[1],f.ba=ke[2];let Pn=ke[3];Pn!=null&&(f.ka=Pn,f.j.info("VER="+f.ka));let us=ke[4];us!=null&&(f.za=us,f.j.info("SVER="+f.za));let vr=ke[5];vr!=null&&typeof vr=="number"&&vr>0&&(m=1.5*vr,f.O=m,f.j.info("backChannelRequestTimeoutMs_="+m)),m=f;let Sr=o.g;if(Sr){let hc=Sr.g?Sr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(hc){var x=m.h;x.g||hc.indexOf("spdy")==-1&&hc.indexOf("quic")==-1&&hc.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(Pl(x,x.h),x.h=null))}if(m.G){let Ll=Sr.g?Sr.g.getResponseHeader("X-HTTP-Session-Id"):null;Ll&&(m.wa=Ll,Ve(m.J,m.G,Ll))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-o.F,f.j.info("Handshake RTT: "+f.T+"ms")),m=f;var $=o;if(m.na=bg(m,m.L?m.ba:null,m.W),$.L){ng(m.h,$);var pe=$,ct=m.O;ct&&(pe.H=ct),pe.D&&(vl(pe),nc(pe)),m.g=$}else _g(m);f.i.length>0&&cc(f)}else ke[0]!="stop"&&ke[0]!="close"||cs(f,7);else f.I==3&&(ke[0]=="stop"||ke[0]=="close"?ke[0]=="stop"?cs(f,7):kl(f):ke[0]!="noop"&&f.l&&f.l.qa(ke),f.A=0)}}ot(4)}catch{}}var W_=class{constructor(o,h){this.g=o,this.map=h}};function Zp(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function eg(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function tg(o){return o.h?1:o.g?o.g.size:0}function Rl(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function Pl(o,h){o.g?o.g.add(h):o.h=h}function ng(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}Zp.prototype.cancel=function(){if(this.i=rg(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function rg(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let h=o.i;for(let f of o.g.values())h=h.concat(f.G);return h}return C(o.i)}var sg=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Q_(o,h){if(o){o=o.split("&");for(let f=0;f<o.length;f++){let m=o[f].indexOf("="),O,x=null;m>=0?(O=o[f].substring(0,m),x=o[f].substring(m+1)):O=o[f],h(O,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function Tr(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;o instanceof Tr?(this.l=o.l,ua(this,o.j),this.o=o.o,this.g=o.g,la(this,o.u),this.h=o.h,Nl(this,lg(o.i)),this.m=o.m):o&&(h=String(o).match(sg))?(this.l=!1,ua(this,h[1]||"",!0),this.o=ha(h[2]||""),this.g=ha(h[3]||"",!0),la(this,h[4]),this.h=ha(h[5]||"",!0),Nl(this,h[6]||"",!0),this.m=ha(h[7]||"")):(this.l=!1,this.i=new da(null,this.l))}Tr.prototype.toString=function(){let o=[];var h=this.j;h&&o.push(Ba(h,ig,!0),":");var f=this.g;return(f||h=="file")&&(o.push("//"),(h=this.o)&&o.push(Ba(h,ig,!0),"@"),o.push(Ir(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&o.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(Ba(f,f.charAt(0)=="/"?X_:Y_,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",Ba(f,ew)),o.join("")},Tr.prototype.resolve=function(o){let h=Rn(this),f=!!o.j;f?ua(h,o.j):f=!!o.o,f?h.o=o.o:f=!!o.g,f?h.g=o.g:f=o.u!=null;var m=o.h;if(f)la(h,o.u);else if(f=!!o.h){if(m.charAt(0)!="/")if(this.g&&!this.h)m="/"+m;else{var O=h.h.lastIndexOf("/");O!=-1&&(m=h.h.slice(0,O+1)+m)}if(O=m,O==".."||O==".")m="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){m=O.lastIndexOf("/",0)==0,O=O.split("/");let x=[];for(let $=0;$<O.length;){let pe=O[$++];pe=="."?m&&$==O.length&&x.push(""):pe==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),m&&$==O.length&&x.push("")):(x.push(pe),m=!0)}m=x.join("/")}else m=O}return f?h.h=m:f=o.i.toString()!=="",f?Nl(h,lg(o.i)):f=!!o.m,f&&(h.m=o.m),h};function Rn(o){return new Tr(o)}function ua(o,h,f){o.j=f?ha(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function la(o,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);o.u=h}else o.u=null}function Nl(o,h,f){h instanceof da?(o.i=h,tw(o.i,o.l)):(f||(h=Ba(h,Z_)),o.i=new da(h,o.l))}function Ve(o,h,f){o.i.set(h,f)}function rc(o){return Ve(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function ha(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ba(o,h,f){return typeof o=="string"?(o=encodeURI(o).replace(h,$_),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function $_(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var ig=/[#\/\?@]/g,Y_=/[#\?:]/g,X_=/[#\?]/g,Z_=/[#\?@]/g,ew=/#/g;function da(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function os(o){o.g||(o.g=new Map,o.h=0,o.i&&Q_(o.i,function(h,f){o.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}r=da.prototype,r.add=function(o,h){os(this),this.i=null,o=ti(this,o);let f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(h),this.h+=1,this};function ag(o,h){os(o),h=ti(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function og(o,h){return os(o),h=ti(o,h),o.g.has(h)}r.forEach=function(o,h){os(this),this.g.forEach(function(f,m){f.forEach(function(O){o.call(h,O,m,this)},this)},this)};function cg(o,h){os(o);let f=[];if(typeof h=="string")og(o,h)&&(f=f.concat(o.g.get(ti(o,h))));else for(o=Array.from(o.g.values()),h=0;h<o.length;h++)f=f.concat(o[h]);return f}r.set=function(o,h){return os(this),this.i=null,o=ti(this,o),og(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},r.get=function(o,h){return o?(o=cg(this,o),o.length>0?String(o[0]):h):h};function ug(o,h,f){ag(o,h),f.length>0&&(o.i=null,o.g.set(ti(o,h),C(f)),o.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],h=Array.from(this.g.keys());for(let m=0;m<h.length;m++){var f=h[m];let O=Ir(f);f=cg(this,f);for(let x=0;x<f.length;x++){let $=O;f[x]!==""&&($+="="+Ir(f[x])),o.push($)}}return this.i=o.join("&")};function lg(o){let h=new da;return h.i=o.i,o.g&&(h.g=new Map(o.g),h.h=o.h),h}function ti(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function tw(o,h){h&&!o.j&&(os(o),o.i=null,o.g.forEach(function(f,m){let O=m.toLowerCase();m!=O&&(ag(this,m),ug(this,O,f))},o)),o.j=h}function nw(o,h){let f=new Lt;if(a.Image){let m=new Image;m.onload=B(br,f,"TestLoadImage: loaded",!0,h,m),m.onerror=B(br,f,"TestLoadImage: error",!1,h,m),m.onabort=B(br,f,"TestLoadImage: abort",!1,h,m),m.ontimeout=B(br,f,"TestLoadImage: timeout",!1,h,m),a.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else h(!1)}function rw(o,h){let f=new Lt,m=new AbortController,O=setTimeout(()=>{m.abort(),br(f,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:m.signal}).then(x=>{clearTimeout(O),x.ok?br(f,"TestPingServer: ok",!0,h):br(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(O),br(f,"TestPingServer: error",!1,h)})}function br(o,h,f,m,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),m(f)}catch{}}function sw(){this.g=new Tl}function sc(o){this.i=o.Sb||null,this.h=o.ab||!1}d(sc,ei),sc.prototype.g=function(){return new ic(this.i,this.h)};function ic(o,h){Ge.call(this),this.H=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ic,Ge),r=ic.prototype,r.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=h,this.readyState=1,pa(this)},r.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(h.body=o),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,fa(this)),this.readyState=0},r.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,pa(this)),this.g&&(this.readyState=3,pa(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;hg(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function hg(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}r.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?fa(this):pa(this),this.readyState==3&&hg(this)}},r.Oa=function(o){this.g&&(this.response=this.responseText=o,fa(this))},r.Na=function(o){this.g&&(this.response=o,fa(this))},r.ga=function(){this.g&&fa(this)};function fa(o){o.readyState=4,o.l=null,o.j=null,o.B=null,pa(o)}r.setRequestHeader=function(o,h){this.A.append(o,h)},r.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=h.next();return o.join(`\r
`)};function pa(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ic.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Bg(o){let h="";return Wt(o,function(f,m){h+=m,h+=":",h+=f,h+=`\r
`}),h}function Ol(o,h,f){e:{for(m in f){var m=!1;break e}m=!0}m||(f=Bg(f),typeof o=="string"?f!=null&&Ir(f):Ve(o,h,f))}function Je(o){Ge.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Je,Ge);var iw=/^https?$/i,aw=["POST","PUT"];r=Je.prototype,r.Fa=function(o){this.H=o},r.ea=function(o,h,f,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Qn.g(),this.g.onreadystatechange=g(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(x){dg(this,x);return}if(o=f||"",f=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var O in m)f.set(O,m[O]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let x of m.keys())f.set(x,m.get(x));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(f.keys()).find(x=>x.toLowerCase()=="content-type"),O=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(aw,h,void 0)>=0)||m||O||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,$]of f)this.g.setRequestHeader(x,$);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(x){dg(this,x)}};function dg(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.o=5,fg(o),ac(o)}function fg(o){o.A||(o.A=!0,Ke(o,"complete"),Ke(o,"error"))}r.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Ke(this,"complete"),Ke(this,"abort"),ac(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ac(this,!0)),Je.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?pg(this):this.Xa())},r.Xa=function(){pg(this)};function pg(o){if(o.h&&typeof i<"u"){if(o.v&&Ar(o)==4)setTimeout(o.Ca.bind(o),0);else if(Ke(o,"readystatechange"),Ar(o)==4){o.h=!1;try{let x=o.ca();e:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var m;if(m=x===0){let $=String(o.D).match(sg)[1]||null;!$&&a.self&&a.self.location&&($=a.self.location.protocol.slice(0,-1)),m=!iw.test($?$.toLowerCase():"")}f=m}if(f)Ke(o,"complete"),Ke(o,"success");else{o.o=6;try{var O=Ar(o)>2?o.g.statusText:""}catch{O=""}o.l=O+" ["+o.ca()+"]",fg(o)}}finally{ac(o)}}}}function ac(o,h){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let f=o.g;o.g=null,h||Ke(o,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function Ar(o){return o.g?o.g.readyState:0}r.ca=function(){try{return Ar(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),Il(h)}};function gg(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function ow(o){let h={};o=(o.g&&Ar(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if(w(o[m]))continue;var f=oa(o[m]);let O=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let x=h[O]||[];h[O]=x,x.push(f)}ge(h,function(m){return m.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ga(o,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||h}function mg(o){this.za=0,this.i=[],this.j=new Lt,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ga("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ga("baseRetryDelayMs",5e3,o),this.Za=ga("retryDelaySeedMs",1e4,o),this.Ta=ga("forwardChannelMaxRetries",2,o),this.va=ga("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Zp(o&&o.concurrentRequestLimit),this.Ba=new sw,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=mg.prototype,r.ka=8,r.I=1,r.connect=function(o,h,f,m){Qe(0),this.W=o,this.H=h||{},f&&m!==void 0&&(this.H.OSID=f,this.H.OAID=m),this.F=this.X,this.J=bg(this,null,this.W),cc(this)};function kl(o){if(Cg(o),o.I==3){var h=o.V++,f=Rn(o.J);if(Ve(f,"SID",o.M),Ve(f,"RID",h),Ve(f,"TYPE","terminate"),ma(o,f),h=new $n(o,o.j,h),h.M=2,h.A=rc(Rn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=h.A,f=!0),f||(h.g=Ag(h.j,null),h.g.ea(h.A)),h.F=Date.now(),nc(h)}Tg(o)}function oc(o){o.g&&(Fl(o),o.g.cancel(),o.g=null)}function Cg(o){oc(o),o.v&&(a.clearTimeout(o.v),o.v=null),uc(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function cc(o){if(!eg(o.h)&&!o.m){o.m=!0;var h=o.Ea;se||_(),Q||(se(),Q=!0),T.add(h,o),o.D=0}}function cw(o,h){return tg(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=h.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=we(l(o.Ea,o,h),Ig(o,o.D)),o.D++,!0)}r.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let O=new $n(this,this.j,o),x=this.o;if(this.U&&(x?(x=he(x),vt(x,this.U)):x=this.U),this.u!==null||this.R||(O.J=x,x=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var m=this.i[f];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(h+=m,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=yg(this,O,h),f=Rn(this.J),Ve(f,"RID",o),Ve(f,"CVER",22),this.G&&Ve(f,"X-HTTP-Session-Id",this.G),ma(this,f),x&&(this.R?h="headers="+Ir(Bg(x))+"&"+h:this.u&&Ol(f,this.u,x)),Pl(this.h,O),this.Ra&&Ve(f,"TYPE","init"),this.S?(Ve(f,"$req",h),Ve(f,"SID","null"),O.U=!0,Al(O,f,null)):Al(O,f,h),this.I=2}}else this.I==3&&(o?Eg(this,o):this.i.length==0||eg(this.h)||Eg(this))};function Eg(o,h){var f;h?f=h.l:f=o.V++;let m=Rn(o.J);Ve(m,"SID",o.M),Ve(m,"RID",f),Ve(m,"AID",o.K),ma(o,m),o.u&&o.o&&Ol(m,o.u,o.o),f=new $n(o,o.j,f,o.D+1),o.u===null&&(f.J=o.o),h&&(o.i=h.G.concat(o.i)),h=yg(o,f,1e3),f.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),Pl(o.h,f),Al(f,m,h)}function ma(o,h){o.H&&Wt(o.H,function(f,m){Ve(h,m,f)}),o.l&&Wt({},function(f,m){Ve(h,m,f)})}function yg(o,h,f){f=Math.min(o.i.length,f);let m=o.l?l(o.l.Ka,o.l,o):null;e:{var O=o.i;let pe=-1;for(;;){let ct=["count="+f];pe==-1?f>0?(pe=O[0].g,ct.push("ofs="+pe)):pe=0:ct.push("ofs="+pe);let ke=!0;for(let dt=0;dt<f;dt++){var x=O[dt].g;let Pn=O[dt].map;if(x-=pe,x<0)pe=Math.max(0,O[dt].g-100),ke=!1;else try{x="req"+x+"_"||"";try{var $=Pn instanceof Map?Pn:Object.entries(Pn);for(let[us,vr]of $){let Sr=vr;c(vr)&&(Sr=Er(vr)),ct.push(x+us+"="+encodeURIComponent(Sr))}}catch(us){throw ct.push(x+"type="+encodeURIComponent("_badmap")),us}}catch{m&&m(Pn)}}if(ke){$=ct.join("&");break e}}$=void 0}return o=o.i.splice(0,f),h.G=o,$}function _g(o){if(!o.g&&!o.v){o.Y=1;var h=o.Da;se||_(),Q||(se(),Q=!0),T.add(h,o),o.A=0}}function xl(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=we(l(o.Da,o),Ig(o,o.A)),o.A++,!0)}r.Da=function(){if(this.v=null,wg(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=we(l(this.Wa,this),o)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Qe(10),oc(this),wg(this))};function Fl(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function wg(o){o.g=new $n(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var h=Rn(o.na);Ve(h,"RID","rpc"),Ve(h,"SID",o.M),Ve(h,"AID",o.K),Ve(h,"CI",o.F?"0":"1"),!o.F&&o.ia&&Ve(h,"TO",o.ia),Ve(h,"TYPE","xmlhttp"),ma(o,h),o.u&&o.o&&Ol(h,o.u,o.o),o.O&&(o.g.H=o.O);var f=o.g;o=o.ba,f.M=1,f.A=rc(Rn(h)),f.u=null,f.R=!0,$p(f,o)}r.Va=function(){this.C!=null&&(this.C=null,oc(this),xl(this),Qe(19))};function uc(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Dg(o,h){var f=null;if(o.g==h){uc(o),Fl(o),o.g=null;var m=2}else if(Rl(o.h,h))f=h.G,ng(o.h,h),m=1;else return;if(o.I!=0){if(h.o)if(m==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var O=o.D;m=Fe(),Ke(m,new yr(m,f)),cc(o)}else _g(o);else if(O=h.m,O==3||O==0&&h.X>0||!(m==1&&cw(o,h)||m==2&&xl(o)))switch(f&&f.length>0&&(h=o.h,h.i=h.i.concat(f)),O){case 1:cs(o,5);break;case 4:cs(o,10);break;case 3:cs(o,6);break;default:cs(o,2)}}}function Ig(o,h){let f=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(f*=2),f*h}function cs(o,h){if(o.j.info("Error code "+h),h==2){var f=l(o.bb,o),m=o.Ua;let O=!m;m=new Tr(m||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||ua(m,"https"),rc(m),O?nw(m.toString(),f):rw(m.toString(),f)}else Qe(2);o.I=0,o.l&&o.l.pa(h),Tg(o),Cg(o)}r.bb=function(o){o?(this.j.info("Successfully pinged google.com"),Qe(2)):(this.j.info("Failed to ping google.com"),Qe(1))};function Tg(o){if(o.I=0,o.ja=[],o.l){let h=rg(o.h);(h.length!=0||o.i.length!=0)&&(p(o.ja,h),p(o.ja,o.i),o.h.i.length=0,C(o.i),o.i.length=0),o.l.oa()}}function bg(o,h,f){var m=f instanceof Tr?Rn(f):new Tr(f);if(m.g!="")h&&(m.g=h+"."+m.g),la(m,m.u);else{var O=a.location;m=O.protocol,h=h?h+"."+O.hostname:O.hostname,O=+O.port;let x=new Tr(null);m&&ua(x,m),h&&(x.g=h),O&&la(x,O),f&&(x.h=f),m=x}return f=o.G,h=o.wa,f&&h&&Ve(m,f,h),Ve(m,"VER",o.ka),ma(o,m),m}function Ag(o,h,f){if(h&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Aa&&!o.ma?new Je(new sc({ab:f})):new Je(o.ma),h.Fa(o.L),h}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function vg(){}r=vg.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function lc(){}lc.prototype.g=function(o,h){return new Xt(o,h)};function Xt(o,h){Ge.call(this),this.g=new mg(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(o?o["X-WebChannel-Client-Profile"]=h.sa:o={"X-WebChannel-Client-Profile":h.sa}),this.g.U=o,(o=h&&h.Qb)&&!w(o)&&(this.g.u=o),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!w(h)&&(this.g.G=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new ni(this)}d(Xt,Ge),Xt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Xt.prototype.close=function(){kl(this.g)},Xt.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.v&&(f={},f.__data__=Er(o),o=f);h.i.push(new W_(h.Ya++,o)),h.I==3&&cc(h)},Xt.prototype.N=function(){this.g.l=null,delete this.j,kl(this.g),delete this.g,Xt.Z.N.call(this)};function Sg(o){H.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(let f in h){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}d(Sg,H);function Rg(){ne.call(this),this.status=1}d(Rg,ne);function ni(o){this.g=o}d(ni,vg),ni.prototype.ra=function(){Ke(this.g,"a")},ni.prototype.qa=function(o){Ke(this.g,new Sg(o))},ni.prototype.pa=function(o){Ke(this.g,new Rg)},ni.prototype.oa=function(){Ke(this.g,"b")},lc.prototype.createWebChannel=lc.prototype.g,Xt.prototype.send=Xt.prototype.o,Xt.prototype.open=Xt.prototype.m,Xt.prototype.close=Xt.prototype.close,mh=tr.createWebChannelTransport=function(){return new lc},gh=tr.getStatEventTarget=function(){return Fe()},ph=tr.Event=ue,_c=tr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Sn.NO_ERROR=0,Sn.TIMEOUT=8,Sn.HTTP_ERROR=6,Da=tr.ErrorCode=Sn,un.COMPLETE="complete",fh=tr.EventType=un,I.EventType=J,J.OPEN="a",J.CLOSE="b",J.ERROR="c",J.MESSAGE="d",Ge.prototype.listen=Ge.prototype.J,ci=tr.WebChannel=I,kD=tr.FetchXmlHttpFactory=sc,Je.prototype.listenOnce=Je.prototype.K,Je.prototype.getLastError=Je.prototype.Ha,Je.prototype.getLastErrorCode=Je.prototype.ya,Je.prototype.getStatus=Je.prototype.ca,Je.prototype.getResponseJson=Je.prototype.La,Je.prototype.getResponseText=Je.prototype.la,Je.prototype.send=Je.prototype.ea,Je.prototype.setWithCredentials=Je.prototype.Fa,dh=tr.XhrIo=Je}).apply(typeof yc<"u"?yc:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var M=class Bs{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Bs.CLASS_NL|Bs.DOT_NL;static PERL=Bs.CLASS_NL|Bs.ONE_LINE|Bs.PERL_X|Bs.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},It={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Aa=128,Dh=new Int32Array(Aa),Ih=new Int32Array(Aa),wc=65535;for(let r=0;r<Aa;r++)r>=97&&r<=122?Dh[r]=r-32:Dh[r]=r,r>=65&&r<=90?Ih[r]=r+32:Ih[r]=r;var G=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Aa)return Dh[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>wc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>wc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Aa)return Ih[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>wc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>wc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},E=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},xD="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",tC=new Uint8Array(256);for(let r=0;r<64;r++)tC[xD.charCodeAt(r)]=r;var nC=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=tC[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},y=(r,e)=>{let t=nC(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let c=0;c<n;c++)i+=t[a++],s[c*3]=i,i+=t[a++],s[c*3+1]=i,s[c*3+2]=e?1:t[a++];return s},FD=r=>{let e=nC(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},Dc=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Vt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=FD("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new E(y("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Dc({C:()=>new E(y("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new E(y("AfgDgB",!0)),Cf:()=>new E(y("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new E(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new E(y("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new E(y("gg2B--B",!0)),L:()=>new E(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new E(y("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new E(y("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new E(y("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new E(y("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new E(y("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new E(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new E(y("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new E(y("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new E(y("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new E(y("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new E(y("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new E(y("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new E(y("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new E(y("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new E(y("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new E(y("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new E(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new E(y("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new E(y("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new E(y("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new E(y("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new E(y("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new E(y("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new E(y("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new E(y("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new E(y("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new E(y("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new E(y("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new E(y("ohIA",!0)),Zp:()=>new E(y("phIA",!0)),Zs:()=>new E(y("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new E(y("wBJIFbF",!0)),Alphabetic:()=>new E(y("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new E(y("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new E(y("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new E(y("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new E(y("7-8DE",!0)),Emoji_Modifier_Base:()=>new E(y("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new E(y("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new E(y("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new E(y("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new E(y("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new E(y("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new E(y("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new E(y("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new E(y("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new E(y("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Dc({Adlam:()=>new E(y("go6DrCFJFB",!0)),Ahom:()=>new E(y("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new E(y("ggxCmS",!0)),Arabic:()=>new E(y("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new E(y("xpBlBDxBDCks9BE",!0)),Avestan:()=>new E(y("g4iC1BEG",!0)),Balinese:()=>new E(y("g4GsCCxB",!0)),Bamum:()=>new E(y("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new E(y("w26CdDF",!0)),Batak:()=>new E(y("g+GzBJD",!0)),Bengali:()=>new E(y("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new E(y("g17CYDY",!0)),Bhaiksuki:()=>new E(y("ggnCICsBCNLc",!0)),Bopomofo:()=>new E(y("qXB6wLqBxDf",!0)),Brahmi:()=>new E(y("ggkCtCFjBKA",!0)),Braille:()=>new E(y("ggK-H",!0)),Buginese:()=>new E(y("gwGbDB",!0)),Buhid:()=>new E(y("g6FT",!0)),Canadian_Aboriginal:()=>new E(y("ggF-TxRlC7tgCP",!0)),Carian:()=>new E(y("g1gCwB",!0)),Caucasian_Albanian:()=>new E(y("wphCzBMA",!0)),Chakma:()=>new E(y("gokC0BCR",!0)),Cham:()=>new E(y("gwqB2BKNDJDD",!0)),Cherokee:()=>new E(y("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new E(y("w9jCb",!0)),Common:()=>new E(y("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new E(y("ifNxkKzDGG",!0)),Cuneiform:()=>new E(y("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new E(y("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new E(y("w8rCiD",!0)),Cyrillic:()=>new E(y("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new E(y("gghCvC",!0)),Devanagari:()=>new E(y("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new E(y("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new E(y("ggmC7B",!0)),Duployan:()=>new E(y("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new E(y("ggsC1iBL68D",!0)),Elbasan:()=>new E(y("gohCnB",!0)),Elymaic:()=>new E(y("g-jCW",!0)),Ethiopic:()=>new E(y("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new E(y("gqjClBEcJB",!0)),Georgian:()=>new E(y("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new E(y("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new E(y("w5gCa",!0)),Grantha:()=>new E(y("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new E(y("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new E(y("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new E(y("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new E(y("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new E(y("go4C5B",!0)),Han:()=>new E(y("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new E(y("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new E(y("gojCnBJJ",!0)),Hanunoo:()=>new E(y("g5FU",!0)),Hatran:()=>new E(y("gniCSCBGE",!0)),Hebrew:()=>new E(y("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new E(y("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new E(y("giiCVCI",!0)),Inherited:()=>new E(y("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new E(y("g7iCSGH",!0)),Inscriptional_Parthian:()=>new E(y("g6iCVDH",!0)),Javanese:()=>new E(y("gsqBtCDJFB",!0)),Kaithi:()=>new E(y("gkkCiCLA",!0)),Kannada:()=>new E(y("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new E(y("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new E(y("g4nCQCoBEc",!0)),Kayah_Li:()=>new E(y("goqBtBCA",!0)),Kharoshthi:()=>new E(y("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new E(y("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new E(y("g8F9CDJHJnPf",!0)),Khojki:()=>new E(y("gwkCRCuB",!0)),Khudawadi:()=>new E(y("w1kC6BGJ",!0)),Kirat_Rai:()=>new E(y("gq7C5B",!0)),Lao:()=>new E(y("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new E(y("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new E(y("ggH3BEOEC",!0)),Limbu:()=>new E(y("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new E(y("gwhC2JKVLH",!0)),Linear_B:()=>new E(y("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new E(y("wmpBvBx1eA",!0)),Lycian:()=>new E(y("g0gCc",!0)),Lydian:()=>new E(y("gpiCZGA",!0)),Mahajani:()=>new E(y("wqkCmB",!0)),Makasar:()=>new E(y("g3nCY",!0)),Malayalam:()=>new E(y("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new E(y("giCbDA",!0)),Manichaean:()=>new E(y("g2iCmBFL",!0)),Marchen:()=>new E(y("wjnCfDVCN",!0)),Masaram_Gondi:()=>new E(y("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new E(y("gy7C6C",!0)),Meetei_Mayek:()=>new E(y("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new E(y("gg6DkGDP",!0)),Meroitic_Cursive:()=>new E(y("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new E(y("gsiCf",!0)),Miao:()=>new E(y("g47CqCF4BIQ",!0)),Modi:()=>new E(y("gwlCkCMJ",!0)),Mongolian:()=>new E(y("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new E(y("gy6CeCJFB",!0)),Multani:()=>new E(y("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new E(y("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new E(y("gkiCeJI",!0)),Nag_Mundari:()=>new E(y("wm5DpB",!0)),Nandinagari:()=>new E(y("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new E(y("gsGrBFZHKEB",!0)),Newa:()=>new E(y("gglC7CCE",!0)),Nko:()=>new E(y("g+B6BDC",!0)),Nushu:()=>new E(y("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new E(y("go4DsBENDJFB",!0)),Ogham:()=>new E(y("g0Fc",!0)),Ol_Chiki:()=>new E(y("wiHvB",!0)),Ol_Onal:()=>new E(y("wu5DqBFA",!0)),Old_Hungarian:()=>new E(y("gkjCyBOyBIF",!0)),Old_Italic:()=>new E(y("g4gCjBKC",!0)),Old_North_Arabian:()=>new E(y("g0iCf",!0)),Old_Permic:()=>new E(y("w6gCqB",!0)),Old_Persian:()=>new E(y("g9gCjBFN",!0)),Old_Sogdian:()=>new E(y("g4jCnB",!0)),Old_South_Arabian:()=>new E(y("gziCf",!0)),Old_Turkic:()=>new E(y("ggjCoC",!0)),Old_Uyghur:()=>new E(y("w7jCZ",!0)),Oriya:()=>new E(y("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new E(y("wlhCjBFjB",!0)),Osmanya:()=>new E(y("gkhCdDJ",!0)),Pahawh_Hmong:()=>new E(y("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new E(y("gjiCf",!0)),Pau_Cin_Hau:()=>new E(y("g2mC4B",!0)),Phags_Pa:()=>new E(y("giqB3B",!0)),Phoenician:()=>new E(y("goiCbEA",!0)),Psalter_Pahlavi:()=>new E(y("g8iCRIDNG",!0)),Rejang:()=>new E(y("wpqBjBMA",!0)),Runic:()=>new E(y("g1FqCEK",!0)),Samaritan:()=>new E(y("ggCtBDO",!0)),Saurashtra:()=>new E(y("gkqBlCJL",!0)),Sharada:()=>new E(y("gskC-ChsCH",!0)),Shavian:()=>new E(y("wihCvB",!0)),Siddham:()=>new E(y("gslC1BDlB",!0)),Sidetic:()=>new E(y("gqiCZ",!0)),SignWriting:()=>new E(y("gg2DrUQECO",!0)),Sinhala:()=>new E(y("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new E(y("w5jCpB",!0)),Sora_Sompeng:()=>new E(y("wmkCYIJ",!0)),Soyombo:()=>new E(y("wymCyC",!0)),Sundanese:()=>new E(y("g8G-BhIH",!0)),Sunuwar:()=>new E(y("g+mChBPJ",!0)),Syloti_Nagri:()=>new E(y("ggqBsB",!0)),Syriac:()=>new E(y("g4BNC7BDCxIK",!0)),Tagalog:()=>new E(y("g4FVKA",!0)),Tagbanwa:()=>new E(y("g7FMCCCB",!0)),Tai_Le:()=>new E(y("wqGdDE",!0)),Tai_Tham:()=>new E(y("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new E(y("g0qBiCZE",!0)),Tai_Yo:()=>new E(y("g25DeCVJB",!0)),Takri:()=>new E(y("g0lC5BHJ",!0)),Tamil:()=>new E(y("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new E(y("wz6CuCCJ",!0)),Tangut:()=>new E(y("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new E(y("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new E(y("g8BxB",!0)),Thai:()=>new E(y("hwD5BGb",!0)),Tibetan:()=>new E(y("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new E(y("wpL3BIBPA",!0)),Tirhuta:()=>new E(y("gklCnCJJ",!0)),Todhri:()=>new E(y("guhCzB",!0)),Tolong_Siki:()=>new E(y("wtnCrBFJ",!0)),Toto:()=>new E(y("w04De",!0)),Tulu_Tigalari:()=>new E(y("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new E(y("g8gCdCA",!0)),Unknown:()=>new E(y("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new E(y("gopBrJ",!0)),Vithkuqi:()=>new E(y("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new E(y("g24D5BGA",!0)),Warang_Citi:()=>new E(y("glmCyCNA",!0)),Yezidi:()=>new E(y("g0jCpBCCDB",!0)),Yi:()=>new E(y("ggoBskBE2B",!0)),Zanabazar_Square:()=>new E(y("gwmCnC",!0))});static FOLD_CATEGORIES=new Dc({L:()=>new E(y("laA",!0)),LC:()=>new E(y("laA",!0)),Ll:()=>new E(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new E(y("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new E(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new E(y("5cgBgBlgHAB",!1)),Mn:()=>new E(y("5cgBgBlgHAB",!1)),Emoji:()=>new E(y("8mJA",!0)),Extended_Pictographic:()=>new E(y("8mJA",!0)),Lowercase:()=>new E(y("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new E(y("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new E(y("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Dc({Common:()=>new E(y("8cgBgB",!1)),Greek:()=>new E(y("1FwUwU",!1)),Inherited:()=>new E(y("5cgBgBlgHAB",!1))})},Ch=null,Y=class pt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===pt.RUNE_ERROR||e>=pt.MIN_HIGH_SURROGATE&&e<=pt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),c=e.getHi(i);if(a<=t&&t<=c){let u=e.getStride(i);return(t-a)%u===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=pt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&pt.is32(e,t)}static isPrint(e){return e<=pt.MAX_LATIN1?e>=32&&e<pt.MAX_ASCII||e>=161&&e!==173:pt.is(Vt.Print,e)}static simpleFold(e){if(Vt.CASE_ORBIT.has(e))return Vt.CASE_ORBIT.get(e);if(e<=pt.MAX_ASCII){let t=G.toLowerCase(e);return t!==e?t:G.toUpperCase(e)}return e}static foldOrbits(){if(Ch===null){let e=Array.from(Vt.CASE_ORBIT.keys());for(let i=0;i<=pt.MAX_ASCII;i++)Vt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>pt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=pt.simpleFold(t[i]);a!==t[i];a=pt.simpleFold(a))s.push(a)}n[t.length]=s.length,Ch={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return Ch}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=pt.MAX_ASCII&&t<=pt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=pt.simpleFold(e);n!==e;n=pt.simpleFold(n))if(n===t)return!0;return!1}},va=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Ae=class extends va{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Ta=class extends va{constructor(r){super(r),this.name="RE2JSCompileException"}},Ht=class extends va{constructor(r){super(r),this.name="RE2JSGroupException"}},rC=class extends va{constructor(r){super(r),this.name="RE2JSFlagsException"}},Sc=class extends va{constructor(r){super(r),this.name="RE2JSInternalException"}},Sh=256,sC=new Uint8Array(Sh);for(let r=0;r<Sh;r++)sC[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var Eh=null,yh=null,U=class Te{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Te.typeName(e)}static checkPattern(e){if(!Te.isString(e))throw new TypeError(`The pattern must be a string, not ${Te.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Te.checkInput(e),!Te.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Te.isString(e)&&!Te.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Te.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Te.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Te.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Te.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Te.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Te.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Te.isString(e))throw new TypeError(`${t} must be a string, not ${Te.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Te.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Te.typeName(e)}`)}static checkFlags(e){let t=It.MULTILINE|It.DOTALL|It.CASE_INSENSITIVE|It.DISABLE_UNICODE_GROUPS|It.LONGEST_MATCH|It.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new rC("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return G.CODES[0]<=e&&e<=G.CODES[9]||G.CODES.a<=e&&e<=G.CODES.z||G.CODES.A<=e&&e<=G.CODES.Z}static unhex(e){return G.CODES[0]<=e&&e<=G.CODES[9]?e-G.CODES[0]:G.CODES.a<=e&&e<=G.CODES.f?e-G.CODES.a+10:G.CODES.A<=e&&e<=G.CODES.F?e-G.CODES.A+10:-1}static escapeRune(e){let t="";if(Y.isPrint(e))Te.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case G.CODES['"']:t+='\\"';break;case G.CODES["\\"]:t+="\\\\";break;case G.CODES["	"]:t+="\\t";break;case G.CODES[`
`]:t+="\\n";break;case G.CODES["\r"]:t+="\\r";break;case G.CODES["\b"]:t+="\\b";break;case G.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>Y.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Sh?sC[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Te.EMPTY_BEGIN_TEXT|Te.EMPTY_BEGIN_LINE),e===10&&(n|=Te.EMPTY_BEGIN_LINE),t<0&&(n|=Te.EMPTY_END_TEXT|Te.EMPTY_END_LINE),t===10&&(n|=Te.EMPTY_END_LINE),Te.isWordRune(e)!==Te.isWordRune(t)?n|=Te.EMPTY_WORD_BOUNDARY:n|=Te.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Te.checkString(e,"The text to quote"),Te.toText(e).split("").map(t=>Te.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>Y.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Eh||(Eh=new TextEncoder),Eh.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===Y.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===Y.MIN_LOW_SURROGATE?(i=Y.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){yh||(yh=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return yh.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],c=e[n++],u=e[n++],l=((i&7)<<18|(a&63)<<12|(c&63)<<6|u&63)-Y.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(Y.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(Y.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],c=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|c&63)}}return t.join("")}}},iC=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},ms=class Th{static Encoding=iC(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Th.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Th.Encoding.UTF_16}},Im=class extends ms{constructor(r=null){super(),this.given=r,this.bytes=U.toBytes(r),this.bytes!==null&&U.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return ms.Encoding.UTF_8}asCharSequence(){return U.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},LD=class extends ms{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return ms.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return U.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},gs=class{static utf16(r){return U.checkStringInput(r),new LD(U.toText(r))}static utf8(r){return U.checkInput(r),U.isByteArray(r)?new Im(r):new Im(U.stringToUtf8ByteArray(U.toText(r)))}},Mt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},VD=class ui extends Mt{static RUNE_ERROR_STEP=Y.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),U.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Mt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return ui.RUNE_ERROR_STEP;if(e+n>this.end)return ui.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>a)return ui.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return ui.RUNE_ERROR_STEP;if(s=s<<6|u&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return ui.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:Y.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:Y.RUNE_ERROR}return U.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,c=typeof e.indexOf=="function",u=n;for(;u<=a;){if(c){if(u=e.indexOf(i,u),u===-1||u>a)return-1}else{for(;u<=a&&e[u]!==i;)u++;if(u>a)return-1}let l=!0;for(let B=1;B<s;B++)if(e[u+B]!==t[B]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},MD=class extends Mt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Mt.EOF();let e=this.charSequence.charCodeAt(r);if(e<Y.MIN_HIGH_SURROGATE||e>Y.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=Y.MIN_LOW_SURROGATE&&t<=Y.MAX_LOW_SURROGATE?(e-Y.MIN_HIGH_SURROGATE)*1024+(t-Y.MIN_LOW_SURROGATE)+Y.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return U.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},ve=class{static fromUTF8(r,e=0,t=r.length,n=t){return new VD(U.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return U.checkStringInput(r),r=U.toText(r),t=t??r.length,new MD(r,e,t,n??t)}},Tm=class aC{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return U.checkString(e,"The text to quote"),e=U.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===G.CODES["\\"]||s===G.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===G.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof ms?this.resetMatcherInput(t):U.isByteArray(t)?this.resetMatcherInput(gs.utf8(t)):this.resetMatcherInput(gs.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=M.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof ms||(U.isByteArray(e)?e=gs.utf8(e):e=gs.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(U.isString(e)){e=U.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ht(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(U.isString(e)){e=U.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Ht(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Ht("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Ht(`Group index out of bounds: ${U.describe(e)}`);if(!this.hasMatch)throw new Ht("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Ht("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,M.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,M.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Ht(`start index out of bounds: ${U.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?ve.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):ve.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,M.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?U.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(U.checkString(e,"The replacement"),e=U.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===G.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Ht("character to be escaped is missing");n=i,i++;continue}if(a===G.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Ht("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(G.CODES[0]<=c&&c<=G.CODES[9]){let u=c-G.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<G.CODES[0]||d>G.CODES[9]||u*10+d-G.CODES[0]>this.patternGroupCount)break;u=u*10+d-G.CODES[0]}if(u>this.patternGroupCount)throw new Ht(`n > number of groups: ${u}`);let B=this.group(u);B!==null&&(t+=B),i=l,n=i}else if(c===G.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==G.CODES["}"];)u++;if(u>=s)throw new Ht("named capture group is missing trailing '}'");let l=e.substring(i+2,u),B=this.group(l);B!==null&&(t+=B),i=u+1,n=i}else throw new Ht("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=c=>c>=48&&c<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let c=e.indexOf("$",i);if(c<0)break;s+=e.substring(i,c),i=c;let u=e.charCodeAt(i+1);if(u===G.CODES.$)s+="$",i+=2;else if(u===G.CODES["&"])s+=this.group(0),i+=2;else if(u===G.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(u===G.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(u)){let l=1,B=u-48,d=e.charCodeAt(i+2);if(t(d)&&B*10+d-48<=n&&(l=2,B=B*10+d-48),B>=1&&B<=n){let g=this.group(B);g!==null&&(s+=g)}else s+=e.substring(i,i+1+l);i+=1+l}else if(u===G.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let B=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,B)){let d=this.group(B);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){U.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":U.toText(e),c=null;if(i){if(this.groupCount()>=aC.MAX_REPLACER_ARGS)throw new Ht("Too many capture groups to safely invoke replacer function");c=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,c):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},k=class gt{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return gt.RUNE<=e&&e<=gt.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=U.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&M.FOLD_CASE)!==0?Y.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&M.FOLD_CASE)!==0?Y.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case gt.ALT:return`alt -> ${this.out}, ${this.arg}`;case gt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case gt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case gt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case gt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case gt.FAIL:return"fail";case gt.NOP:return`nop -> ${this.out}`;case gt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case gt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case gt.RUNE:return this.runes===null?"rune <null>":["rune ",gt.escapeRunes(this.runes),(this.arg&M.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case gt.RUNE1:return`rune1 ${gt.escapeRunes(this.runes)} -> ${this.out}`;case gt.RUNE_ANY:return`any -> ${this.out}`;case gt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},bm=class oC{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,oC.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},GD=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},cC=class bh{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new bh;return t.prog=e.prog,t.re2=e,t.q0=new bm(t.prog.numInst()),t.q1=new bm(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?U.emptyInts():U.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===U.EMPTY_ALL||(n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,c=t,u=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let B=a&&s!==null,d=this.q0,g=this.q1,C=e.step(u),p=C>>3,S=C&7,P=-1,F=0;C!==Mt.EOF()&&(C=e.step(u+S),P=C>>3,F=C&7);let K=e.context(u);for(a&&(l?this.restoreLookbehinds(s,d,K):this.spawnLookbehinds(d,u,K));;){if(d.mainThreads===0){if((i&U.EMPTY_BEGIN_TEXT)!==0&&u!==0||n!==M.UNANCHORED&&u>c||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&P!==this.re2.prefixRune&&e.canCheckPrefix()){let se=e.index(this.re2,u);if(se<0)break;u+=se,C=e.step(u),p=C>>3,S=C&7,C=e.step(u+S),P=C>>3,F=C&7,K=e.context(u)}}u>=c&&(B&&(this.saveLookbehinds(s,d,u),B=!1),!this.matched&&(u===c||n===M.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,K)));let j=u+S;if(K=e.context(j),this.step(d,g,u,j,p,K,n,u===e.endPos()),S===0||this.ncap===0&&this.matched)break;u+=S,p=P,S=F,p!==-1&&(C=e.step(u+S),P=C>>3,F=C&7);let Z=d;d=g,g=Z}return d.clear(),g.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===U.EMPTY_ALL)return[];if((n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,c=this.q0,u=this.q1,l=e.step(i),B=l>>3,d=l&7,g=-1,C=0;l!==Mt.EOF()&&(l=e.step(i+d),g=l>>3,C=l&7);let p=i===0?U.emptyOpContext(-1,B):e.context(i),S=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,p);!(c.mainThreads===0&&((s&U.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&i!==0));){(i===0||n===M.UNANCHORED)&&i>=a&&this.add(c,this.prog.start,i,this.matchcap,0,p);let P=i+d;p=e.context(P);for(let K=0;K<c.size;K++){let j=c.densePcs[K],Z=this.prog.inst[j];if(Z.op!==k.MATCH&&!k.isRuneOp(Z.op))continue;let se=c.threadOf[K]*this.ncap,Q=!1;switch(Z.op){case k.MATCH:if(n===M.ANCHOR_BOTH&&i!==e.endPos())break;S.add(Z.arg);break;case k.RUNE:Q=Z.matchRune(B);break;case k.RUNE1:Q=B===Z.runes[0];break;case k.RUNE_ANY:Q=!0;break;case k.RUNE_ANY_NOT_NL:Q=B!==10;break;default:continue}Q&&this.add(u,Z.out,P,c.denseCaps,se,p)}if(c.clear(),d===0)break;i+=d,B=g,d=C,B!==-1&&(l=e.step(i+d),g=l>>3,C=l&7);let F=c;c=u,u=F}return u.clear(),Array.from(S).sort((P,F)=>P-F)}step(e,t,n,s,i,a,c,u){let l=this.re2.longest;for(let B=0;B<e.size;B++){let d=e.densePcs[B],g=this.prog.inst[d];if(g.op!==k.MATCH&&!k.isRuneOp(g.op))continue;let C=e.threadOf[B]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[C])continue;let p=!1;switch(g.op){case k.MATCH:if(c===M.ANCHOR_BOTH&&!u)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[C+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,C)),l||(e.size=0),this.matched=!0;break;case k.RUNE:p=g.matchRune(i);break;case k.RUNE1:p=i===g.runes[0];break;case k.RUNE_ANY:p=!0;break;case k.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,g.out,s,e.denseCaps,C,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&k.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>bh.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),d=this.prog.inst[t];switch(d.op){case k.FAIL:t=0;break;case k.ALT:case k.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case k.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case k.NOP:t=d.out;break;case k.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case k.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case k.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case k.MATCH:case k.RUNE:case k.RUNE1:case k.RUNE_ANY:case k.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let g=e.threads*this.ncap;e.threadOf[B]=e.threads++,g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap),this.copyCaps(e.denseCaps,g,s,i)}t=0;break;default:throw new Sc("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},UD=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},Am=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},vm=(r,e,t,n)=>r.flag===t&&Am(r.nfaStates,e)&&Am(r.matchIDs,n),_h=[],Ia=-1,Ic=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Rh.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Rh=class mt{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===k.LB_WRITE||s===k.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case k.RUNE:case k.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&M.FOLD_CASE)!==0)for(let a=Y.simpleFold(i.runes[0]);a!==i.runes[0];a=Y.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case k.RUNE_ANY_NOT_NL:t(10,10);break;case k.EMPTY_WIDTH:(i.arg&(U.EMPTY_BEGIN_LINE|U.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(U.EMPTY_WORD_BOUNDARY|U.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(Y.MAX_LATIN1+1);for(let s=0;s<=Y.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=Y.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let c=this.prog.getInst(a);switch(c.op){case k.ALT:case k.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case k.NOP:case k.CAPTURE:s.push(c.out);break;case k.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(n).sort((a,c)=>a-c),needflags:i}}getState(e,t,n){let s=UD(e,t,n),i=this.stateCache.get(s);if(i instanceof Ic){if(vm(i,e,t,n))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(vm(i[u],e,t,n))return i[u]}let a=mt.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let c=new Ic(e,t,n);return i===void 0?this.stateCache.set(s,c):i instanceof Ic?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let n=t.length===0?0:mt.ARRAY_OVERHEAD+mt.ELEMENT_SIZE*t.length;return mt.STATE_OVERHEAD+mt.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof Ic?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&mt.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=mt.FLAG_MATCH),i|=s.needflags<<mt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=mt.TABLE_OVERHEAD+mt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===M.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===M.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let K=i[t];if(K!==null)return K}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>mt.FLAG_NEED_SHIFT,c=e.flag&mt.FLAG_EMPTY_MASK,u=c,l=0;n===10&&(u|=U.EMPTY_END_LINE,l|=U.EMPTY_BEGIN_LINE),n===Ia&&(u|=U.EMPTY_END_LINE|U.EMPTY_END_TEXT);let B=(e.flag&mt.FLAG_LAST_WORD)!==0,d=n!==Ia&&U.isWordRune(n);u|=d===B?U.EMPTY_NO_WORD_BOUNDARY:U.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(u&~c&a)!==0&&(g=this.closure(g,u).pcs);let C=[],p=!1,S=_h;for(let K=0;K<g.length;K++){let j=this.prog.getInst(g[K]);j.op===k.MATCH?(p||(p=!0,S=[]),S.push(j.arg)):n!==Ia&&k.isRuneOp(j.op)&&j.matchRune(n)&&C.push(j.out)}S.length>1&&S.sort((K,j)=>K-j),s===M.UNANCHORED&&n!==Ia&&C.push(this.prog.start);let P=l;p&&(P|=mt.FLAG_MATCH),d&&(P|=mt.FLAG_LAST_WORD);let F=this.makeState(C,P,S);return F===null?null:(i[t]=F,F)}start(e,t){let n=e.context(t),s;if((n&U.EMPTY_BEGIN_TEXT)!==0)s=U.EMPTY_BEGIN_TEXT|U.EMPTY_BEGIN_LINE;else if((n&U.EMPTY_BEGIN_LINE)!==0)s=U.EMPTY_BEGIN_LINE;else{let a=e.step(t),c=a>=0&&U.isWordRune(a>>3);s=(n&U.EMPTY_WORD_BOUNDARY)!==0!==c?mt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,_h),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,_h),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let c=this.step(e,t,n,s);if(c!==null)return c;if(a.resetPos>=0&&i-a.resetPos<mt.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,n,s),c)}run(e,t,n,s,i){let a=e.endPos(),c=this.latin1Class,u=n===M.UNANCHORED,l={resetPos:-1},B=t;for(;B<a;){let d=e.step(B),g=d>>3,C=d&7;if(C===0)break;let p=g<=Y.MAX_LATIN1?c[g]:this.runeClass(g),S=u&&s.next!==null?s.next[p]:null;if(S===null&&(S=this.stepOrReset(s,p,g,n,B,l),S===null))return null;if(s=S,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;B+=C}return s=this.stepOrReset(s,this.numClasses,Ia,n,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==M.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(c,u)=>{if(n!==M.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((c,u)=>c-u)}},HD=32,qD=500,wh=256,jD=262144,KD=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(wh),this.jobArg=new Uint8Array(wh),this.jobPos=new Int32Array(wh),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+HD-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==k.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,u));){l=!1;let B=r.prog.getInst(a);switch(B.op){case k.FAIL:break;case k.ALT:if(c){c=!1,a=B.arg;continue}else{this.push(r,a,u,!0),a=B.out;continue}case k.ALT_MATCH:{let d=r.prog.getInst(B.out);if(k.isRuneOp(d.op)){this.push(r,B.arg,u,!1),a=B.arg,u=this.end;continue}this.push(r,B.out,this.end,!1),a=B.out;continue}case k.RUNE:{let d=e.step(u);if(d===Mt.EOF()||!B.matchRune(d>>3))break;u+=d&7,a=B.out;continue}case k.RUNE1:{let d=e.step(u);if(d===Mt.EOF()||d>>3!==B.runes[0])break;u+=d&7,a=B.out;continue}case k.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===Mt.EOF()||d>>3===10)break;u+=d&7,a=B.out;continue}case k.RUNE_ANY:{let d=e.step(u);if(d===Mt.EOF())break;u+=d&7,a=B.out;continue}case k.CAPTURE:if(c){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(r,a,this.cap[B.arg],!0),this.cap[B.arg]=u),a=B.out;continue}case k.EMPTY_WIDTH:{let d=e.context(u);if((B.arg&~d)!==0)break;a=B.out;continue}case k.NOP:a=B.out;continue;case k.MATCH:{if(s===M.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case k.LB_WRITE:case k.LB_CHECK:throw new Sc("Backtracker cannot evaluate Lookbehind instructions");default:throw new Sc("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Tc=[],bc=class uC{static shouldBacktrack(e){return e.numInst()<=qD}static maxBitStateLen(e){return uC.shouldBacktrack(e)?Math.floor(jD/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===U.EMPTY_ALL||(s===M.ANCHOR_START||s===M.ANCHOR_BOTH)&&n!==0||(a&U.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let c=Tc.length>0?Tc.pop():new KD,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((a&U.EMPTY_BEGIN_TEXT)!==0||s!==M.UNANCHORED)c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=u&&d!==0;n+=d){if(e.prefix.length>0){let C=t.index(e,n);if(C<0)break;n+=C}if(c.ncap>0&&(c.cap[0]=n),c.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let g=t.step(n);d=g===Mt.EOF()?0:g&7}}if(!l)return Tc.push(c),null;let B=i===0?[]:U.toArray(c.matchcap.subarray(0,i));return Tc.push(c),B}},Sm=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},zD=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,c=0,u=[],l=[],B=!0,d=-1,g=C=>{let p=C?r:e,S=C?a:c,P=C?t:n;return d>0&&p[S]<=u[d]?!1:(u.push(p[S],p[S+1]),C?a+=2:c+=2,d+=2,l.push(P),!0)};for(;a<s||c<i;)if(c>=i?B=g(!0):a>=s||e[c]<r[a]?B=g(!1):B=g(!0),!B)return null;return{merged:u,next:l}},JD=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new k(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},WD=r=>{let e=new JD(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==k.ALT&&n.op!==k.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==k.ALT&&a.op!==k.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==k.ALT&&a.op!==k.ALT_MATCH))continue;let c=e.inst[n[s]];if(c.op===k.ALT||c.op===k.ALT_MATCH)continue;let u="out",l="arg",B=!1;a.out===t?B=!0:a.arg===t&&(B=!0,u="arg",l="out"),B&&(a[u]=n[s]),n[s]===a[u]&&(n[i]=a[l])}return e},QD=r=>{let e=new Sm(r.inst.length),t=new Sm(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=Ah.MAX_TABLE_BYTES),c=l=>{let B=r.inst[l];switch(B.op){case k.ALT:case k.ALT_MATCH:{let d=s[B.out],g=s[B.arg];if(d&&g)return!1;if(g){let P=B.out;B.out=B.arg,B.arg=P;let F=d;d=g,g=F}d&&(s[l]=!0,B.op=k.ALT_MATCH);let C=n[B.out]||[],p=n[B.arg]||[];if(!a(C.length+p.length))return!1;let S=zD(C,p,B.out,B.arg);if(!S)return!1;n[l]=new Int32Array(S.merged),B.next=new Uint32Array(S.next);break}case k.CAPTURE:case k.EMPTY_WIDTH:case k.NOP:if(s[l]=s[B.out],!a(n[B.out]?n[B.out].length:0))return!1;n[l]=n[B.out]?new Int32Array(n[B.out]):new Int32Array(0),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out);break;case k.MATCH:case k.FAIL:s[l]=B.op===k.MATCH;break;case k.RUNE:{if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!B.runes||B.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),B.next=new Uint32Array([B.out]);break}let d=[];if(B.runes.length===1&&(B.arg&M.FOLD_CASE)!==0){let g=B.runes[0];d.push(g,g);for(let C=Y.simpleFold(g);C!==g;C=Y.simpleFold(C))d.push(C,C);if(d.sort((C,p)=>C-p),!a(d.length))return!1}else{if(!a(B.runes.length))return!1;for(let g=0;g<B.runes.length;g++)d.push(B.runes[g])}n[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=k.RUNE;break}case k.RUNE1:{if(s[l]=!1,B.next&&B.next.length>0)break;e.insert(B.out);let d=[];if((B.arg&M.FOLD_CASE)!==0){let g=B.runes[0];d.push(g,g);for(let C=Y.simpleFold(g);C!==g;C=Y.simpleFold(C))d.push(C,C);d.sort((C,p)=>C-p)}else d.push(B.runes[0],B.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),B.next=new Uint32Array(Math.floor(d.length/2)+1).fill(B.out),B.op=k.RUNE;break}case k.RUNE_ANY:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!a(2))return!1;n[l]=new Int32Array([0,Y.MAX_RUNE]),B.next=new Uint32Array([B.out]);break;case k.RUNE_ANY_NOT_NL:if(s[l]=!1,B.next&&B.next.length>0)break;if(e.insert(B.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,Y.MAX_RUNE]),B.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(B.out)}return!0},u=l=>{let B=[l],d=[0];for(;B.length>0;){let g=B.length-1,C=B[g],p=r.inst[C];if(d[g]===0){if(t.contains(C)){B.pop(),d.pop();continue}t.insert(C)}let S=0;switch(p.op){case k.ALT:case k.ALT_MATCH:S=2;break;case k.CAPTURE:case k.EMPTY_WIDTH:case k.NOP:S=1}if(d[g]<S){B.push(d[g]===0?p.out:p.arg),d[g]++,d.push(0);continue}if(B.pop(),d.pop(),!c(C))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!u(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},$D=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case k.ALT:case k.ALT_MATCH:case k.RUNE:break;case k.CAPTURE:case k.EMPTY_WIDTH:case k.NOP:case k.MATCH:case k.FAIL:r.inst[t].next=null;break;case k.RUNE1:case k.RUNE_ANY:case k.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Ah=class vh{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=vh.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==k.EMPTY_WIDTH||(t.arg&U.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===k.ALT||e.inst[i].op===k.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],c=e.inst[a.out].op;switch(a.op){case k.ALT:case k.ALT_MATCH:if(c===k.MATCH||e.inst[a.arg].op===k.MATCH)return null;break;case k.EMPTY_WIDTH:if(c===k.MATCH){if((a.arg&U.EMPTY_END_TEXT)===U.EMPTY_END_TEXT)continue;return null}break;default:if(c===k.MATCH&&n)return null}}let s=WD(e);return s=QD(s),s!==null&&$D(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===k.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(n),B=l>>3,d=l&7,g=Mt.EOF(),C=-1,p=0;l!==Mt.EOF()&&(g=t.step(n+d),g!==Mt.EOF()&&(C=g>>3,p=g&7));let S=t.context(n),P=a.start,F;for(;;){switch(F=a.inst[P],P=F.out,F.op){case k.MATCH:return s===M.ANCHOR_BOTH&&n!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=n),i===0?[]:U.toArray(c));case k.RUNE:if(!F.matchRune(B))return null;break;case k.RUNE1:if(B!==F.runes[0])return null;break;case k.RUNE_ANY:break;case k.RUNE_ANY_NOT_NL:if(B===10)return null;break;case k.ALT:case k.ALT_MATCH:P=vh.next(F,B);continue;case k.FAIL:return null;case k.NOP:continue;case k.EMPTY_WIDTH:if((F.arg&~S)!==0)return null;continue;case k.CAPTURE:F.arg<c.length&&(c[F.arg]=n);continue;default:throw new Sc("bad inst")}if(d===0)break;n+=d,S=C===-1?t.context(n):U.emptyOpContext(B,C),B=C,d=p,B!==-1&&(g=t.step(n+d),g!==Mt.EOF()?(C=g>>3,p=g&7):(C=-1,p=0))}return u?i===0?[]:U.toArray(c):null}},v=class re{static Op=iC(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=re.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===G.CODES["-"]?"\\":""}static fromRegexp(e){let t=new re(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case re.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case re.Op.EMPTY_MATCH:e+="(?:)";break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:case re.Op.REPEAT:{let t=this.subs[0];switch(t.op>re.Op.CAPTURE||t.op===re.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case re.Op.STAR:e+="*";break;case re.Op.PLUS:e+="+";break;case re.Op.QUEST:e+="?";break;case re.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&M.NON_GREEDY)!==0&&(e+="?");break}case re.Op.CONCAT:for(let t of this.subs)t.op===re.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case re.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case re.Op.LITERAL:(this.flags&M.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=U.escapeRune(t);(this.flags&M.FOLD_CASE)!==0&&(e+=")");break;case re.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case re.Op.ANY_CHAR:e+="(?s:.)";break;case re.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case re.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case re.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==re.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case re.Op.BEGIN_TEXT:e+="\\A";break;case re.Op.END_TEXT:(this.flags&M.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case re.Op.BEGIN_LINE:e+="^";break;case re.Op.END_LINE:e+="$";break;case re.Op.WORD_BOUNDARY:e+="\\b";break;case re.Op.NO_WORD_BOUNDARY:e+="\\B";break;case re.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===Y.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=re.quoteIfHyphen(n),e+=U.escapeRune(n),n!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=U.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=re.quoteIfHyphen(n),e+=U.escapeRune(n),n!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=U.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===re.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],c=n[i];if(s[i]<0){if(!re.sameNode(a,c))return!1;s[i]=0}let u=s[i];if(u<re.comparedSubs(a)){s[i]=u+1,t.push(a.subs[u]),n.push(c.subs[u]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case re.Op.ALTERNATE:case re.Op.CONCAT:return e.subs.length;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:case re.Op.REPEAT:case re.Op.CAPTURE:case re.Op.PLB:case re.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof re)||e.op!==t.op)return!1;switch(e.op){case re.Op.END_TEXT:if((e.flags&M.WAS_DOLLAR)!==(t.flags&M.WAS_DOLLAR))return!1;break;case re.Op.LITERAL:case re.Op.CHAR_CLASS:if((e.flags&M.FOLD_CASE)!==(t.flags&M.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case re.Op.ALTERNATE:case re.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:if((e.flags&M.NON_GREEDY)!==(t.flags&M.NON_GREEDY))return!1;break;case re.Op.REPEAT:if((e.flags&M.NON_GREEDY)!==(t.flags&M.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case re.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case re.Op.PLB:case re.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},Ph=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},Rm=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let p of r){let S=0;for(let P=0;P<p.length;P++){let F=S*e+p[P],K=t.get(F);K===void 0&&(K=n.length,t.set(F,K),n.push(S),s.push(p[P]),i.push(i[S]+1),a.push(0)),S=K}a[S]=1}let c=n.length,u=new Int32Array(c-1);for(let p=1;p<c;p++)u[p-1]=p;u.sort((p,S)=>n[p]-n[S]||s[p]-s[S]);let l=new Int32Array(c+1);for(let p=1;p<c;p++)l[n[p]+1]++;for(let p=0;p<c;p++)l[p+1]+=l[p];let B=new Int32Array(c-1);for(let p=0;p<u.length;p++)B[p]=s[u[p]];this.childStart=l,this.childUnit=B,this.childNode=u;let d=new Int32Array(c);for(let p=0;p<c;p++)d[p]=p;d.sort((p,S)=>i[p]-i[S]);let g=new Int32Array(c),C=Uint8Array.from(a);for(let p=1;p<c;p++){let S=d[p],P=n[S];if(P!==0){let F=g[P],K=this.next(F,s[S]);for(;K<0&&F!==0;)F=g[F],K=this.next(F,s[S]);g[S]=K>=0?K:0}C[S]|=C[g[S]]}this.fail=g,this.match=C,this.maxLength=i.reduce((p,S)=>Math.max(p,S),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},YD=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},fe=class li{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===li.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new Rm(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new Rm(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case li.Type.NONE:return!0;case li.Type.EXACT:return this.occursFrom(e,t,n);case li.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case li.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},XD=class hi{static build(e){if(!e)return new fe(fe.Type.NONE);let t=Ph.walk(e,hi.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===fe.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>hi.leaf(e),enter:e=>hi.enter(e),child:(e,t,n)=>hi.child(e,t,n),leave:(e,t)=>hi.leave(e,t)};static leaf(e){if(e.op!==v.Op.LITERAL)return new fe(fe.Type.NONE);if(e.runes.length===0||(e.flags&M.FOLD_CASE)!==0)return new fe(fe.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(Y.isUnsearchable(e.runes[s]))return new fe(fe.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new fe(fe.Type.EXACT);return n.str=t,n.bytes=U.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case v.Op.CAPTURE:case v.Op.PLUS:return{result:void 0,subs:null,sub:null};case v.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new fe(fe.Type.NONE)};case v.Op.CONCAT:return{result:void 0,pf:new fe(fe.Type.AND),subs:[]};case v.Op.ALTERNATE:return{result:void 0,pf:new fe(fe.Type.OR),subs:[]};default:return{result:new fe(fe.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===fe.Type.AND){if(n.type===fe.Type.NONE)return;if(n.type===fe.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===fe.Type.NONE){t.result=new fe(fe.Type.NONE);return}if(n.type===fe.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===fe.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===fe.Type.AND){let l=[],B=0;for(let d of i)B+d.cost>fe.MAX_SCANS||(l.push(d),B+=d.cost);return l.length===0?new fe(fe.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=B,n)}if(i.length===0)return new fe(fe.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,c=0,u=0;for(let l of i)l.type!==fe.Type.EXACT?a=!1:u+=l.bytes.length,c+=l.cost;return a?u>fe.MAX_AC_UNITS?new fe(fe.Type.NONE):(n.allExact=!0,n.cost=1,n):c>fe.MAX_SCANS?new fe(fe.Type.NONE):(n.cost=c,n)}},hn=class{constructor(r=0,e=0){this.head=r,this.tail=e}},ZD=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new k(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case k.ALT:case k.ALT_MATCH:e.push(n.out,n.arg);break;case k.MATCH:case k.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===k.NOP||e.op===k.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!k.isRuneOp(e.op)||e.runes.length!==1)return[e.op===k.MATCH,r];for(;k.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&M.FOLD_CASE)===0&&!Y.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===k.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case k.EMPTY_WIDTH:r|=t.arg;break;case k.FAIL:return-1;case k.CAPTURE:case k.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new hn(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},De=class{constructor(r,e){this.sign=r,this.cls=e}},Pm=[48,57],Nm=[9,10,12,13,32,32],Om=[48,57,65,90,95,95,97,122],km=new Map([["\\d",new De(1,Pm)],["\\D",new De(-1,Pm)],["\\s",new De(1,Nm)],["\\S",new De(-1,Nm)],["\\w",new De(1,Om)],["\\W",new De(-1,Om)]]),xm=[48,57,65,90,97,122],Fm=[65,90,97,122],Lm=[0,127],Vm=[9,9,32,32],Mm=[0,31,127,127],Gm=[48,57],Um=[33,126],Hm=[97,122],qm=[32,126],jm=[33,47,58,64,91,96,123,126],Km=[9,13,32,32],zm=[65,90],Jm=[48,57,65,90,95,95,97,122],Wm=[48,57,65,70,97,102],Qm=new Map([["[:alnum:]",new De(1,xm)],["[:^alnum:]",new De(-1,xm)],["[:alpha:]",new De(1,Fm)],["[:^alpha:]",new De(-1,Fm)],["[:ascii:]",new De(1,Lm)],["[:^ascii:]",new De(-1,Lm)],["[:blank:]",new De(1,Vm)],["[:^blank:]",new De(-1,Vm)],["[:cntrl:]",new De(1,Mm)],["[:^cntrl:]",new De(-1,Mm)],["[:digit:]",new De(1,Gm)],["[:^digit:]",new De(-1,Gm)],["[:graph:]",new De(1,Um)],["[:^graph:]",new De(-1,Um)],["[:lower:]",new De(1,Hm)],["[:^lower:]",new De(-1,Hm)],["[:print:]",new De(1,qm)],["[:^print:]",new De(-1,qm)],["[:punct:]",new De(1,jm)],["[:^punct:]",new De(-1,jm)],["[:space:]",new De(1,Km)],["[:^space:]",new De(-1,Km)],["[:upper:]",new De(1,zm)],["[:^upper:]",new De(-1,zm)],["[:word:]",new De(1,Jm)],["[:^word:]",new De(-1,Jm)],["[:xdigit:]",new De(1,Wm)],["[:^xdigit:]",new De(-1,Wm)]]),$m=new WeakMap,Nr=class ds{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,c)=>e[2*a]-e[2*c]||e[2*c+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=U.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=$m.get(e)??Math.max(ds.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),$m.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||ds.isClean(this.r,this.len))return this;ds.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&M.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(ds.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=Y.MIN_FOLD&&t>=Y.MAX_FOLD)return this.appendRange(e,t);if(t<Y.MIN_FOLD||e>Y.MAX_FOLD)return this.appendRange(e,t);e<Y.MIN_FOLD&&(this.appendRange(e,Y.MIN_FOLD-1),e=Y.MIN_FOLD),t>Y.MAX_FOLD&&(this.appendRange(Y.MAX_FOLD+1,t),t=Y.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=Y.foldOrbits(),a=0,c=n.length;for(;a<c;){let u=a+c>>>1;n[u]<e?a=u+1:c=u}for(;a<n.length&&n[a]<=t;a++)for(let u=s[a];u<s[a+1];u++){let l=i[u];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=Y.MAX_RUNE&&this.appendRange(t,Y.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=a)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=Y.MAX_RUNE&&this.appendRange(t,Y.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=Y.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=Y.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new ds().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return ds.charClassToString(this.r,this.len)}},eI=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=U.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Rc=class ee{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new E(new Uint32Array([0,Y.MAX_RUNE,1]));static ASCII_TABLE=new E(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new E(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:ee.ANY_TABLE,fold:ee.ANY_TABLE,sign:1}:e==="Ascii"?{tab:ee.ASCII_TABLE,fold:ee.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Vt.CATEGORIES.get("Cn"),fold:Vt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Vt.CATEGORIES.get("LC"),fold:Vt.FOLD_CATEGORIES.get("LC"),sign:1}:Vt.CATEGORIES.has(e)?{tab:Vt.CATEGORIES.get(e),fold:Vt.FOLD_CATEGORIES.get(e),sign:1}:Vt.SCRIPTS.has(e)?{tab:Vt.SCRIPTS.get(e),fold:Vt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<Y.MIN_FOLD||e>Y.MAX_FOLD)return e;let t=e,n=e;for(e=Y.simpleFold(e);e!==n;e=Y.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===v.Op.EMPTY_MATCH)return null;if(e.op===v.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===v.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new v(v.Op.LITERAL);return n.flags=t,n.runes=U.stringToRunes(e),n}static parse(e,t){return new ee(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=ee.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=ee.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Ae(ee.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&Y.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==G.CODES._&&!U.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=G.CODES[0]&&e.peek()<=G.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===G.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===v.Op.LITERAL&&e.runes.length===1||e.op===v.Op.CHAR_CLASS||e.op===v.Op.ANY_CHAR_NOT_NL||e.op===v.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case v.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case v.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case v.Op.ANY_CHAR_NOT_NL:return t!==G.CODES[`
`];case v.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case v.Op.ANY_CHAR:break;case v.Op.ANY_CHAR_NOT_NL:ee.matchRune(t,G.CODES[`
`])&&(e.op=v.Op.ANY_CHAR);break;case v.Op.CHAR_CLASS:{let n=new Nr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===v.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case v.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=v.Op.CHAR_CLASS,e.runes=new Nr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Ae(ee.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case G.CODES[1]:case G.CODES[2]:case G.CODES[3]:case G.CODES[4]:case G.CODES[5]:case G.CODES[6]:case G.CODES[7]:if(!e.more()||e.peek()<G.CODES[0]||e.peek()>G.CODES[7])break;case G.CODES[0]:{let s=n-G.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<G.CODES[0]||e.peek()>G.CODES[7]);i++)s=s*8+e.peek()-G.CODES[0],e.skip(1);return s}case G.CODES.x:{if(!e.more())break;if(n=e.pop(),n===G.CODES["{"]){let a=0,c=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===G.CODES["}"])break;let u=U.unhex(n);if(u<0||(c=c*16+u,c>Y.MAX_RUNE))break e;a++}if(a===0)break e;return c}let s=U.unhex(n);if(!e.more())break;n=e.pop();let i=U.unhex(n);if(s<0||i<0)break;return s*16+i}case G.CODES.a:return G.CODES["\x07"];case G.CODES.f:return G.CODES["\f"];case G.CODES.n:return G.CODES[`
`];case G.CODES.r:return G.CODES["\r"];case G.CODES.t:return G.CODES["	"];case G.CODES.v:return G.CODES["\v"];default:if(n<=Y.MAX_ASCII&&!U.isalnum(n))return n}throw new Ae(ee.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ae(ee.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?ee.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===v.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new v(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>ee.MAX_RUNES)throw new Ae(ee.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>ee.MAX_SIZE)throw new Ae(ee.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===v.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(ee.MAX_SIZE/this.repeats)?this.repeats=ee.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(ee.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let c=0;c<i.length;c++)t.has(i[c])||(n.push(i[c]),a=!0);a||(n.pop(),t.set(s,ee.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case v.Op.LITERAL:n=e.runes.length;break;case v.Op.PLB:case v.Op.NLB:n=4+t.get(e.subs[0]);break;case v.Op.CAPTURE:case v.Op.STAR:n=2+t.get(e.subs[0]);break;case v.Op.PLUS:case v.Op.QUEST:n=1+t.get(e.subs[0]);break;case v.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case v.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case v.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>ee.MAX_HEIGHT)throw new Ae(ee.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<ee.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,c=!1;for(let u=0;u<i.length;u++){let l=t.get(i[u]);l===void 0?(n.push(i[u]),c=!0):a<1+l&&(a=1+l)}c||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!v.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===v.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~M.FOLD_CASE))return null;e.op=v.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~M.FOLD_CASE}else if(e.op===v.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&Y.simpleFold(e.runes[0])===e.runes[2]&&Y.simpleFold(e.runes[2])===e.runes[0]||e.op===v.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&Y.simpleFold(e.runes[0])===e.runes[1]&&Y.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|M.FOLD_CASE))return null;e.op=v.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|M.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==v.Op.LITERAL||i.op!==v.Op.LITERAL||(s.flags&M.FOLD_CASE)!==(i.flags&M.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(v.Op.LITERAL);return n.flags=t,(t&M.FOLD_CASE)!==0&&(e=ee.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=ee.MAX_GROUP_DEPTH)throw new Ae(ee.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(v.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let c=this.flags;if((c&M.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=M.NON_GREEDY),a!==-1))throw new Ae(ee.ERR_INVALID_REPEAT_OP,i.from(a));let u=this.stack.length;if(u===0)throw new Ae(ee.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(v.isPseudoOp(l.op))throw new Ae(ee.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=c,B.subs=[l],this.stack[u-1]=B,this.checkLimits(B),e===v.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new Ae(ee.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===v.Op.REPEAT){let c=i.max;if(c===0)continue;if(c<0&&(c=i.min),c>a)return!1;c>0&&(a=Math.trunc(a/c))}for(let c=0;c<i.subs.length;c++)n.push(i.subs[c]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(v.Op.EMPTY_MATCH)):this.repush(this.collapse(e,v.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(v.Op.NO_MATCH)):this.repush(this.collapse(e,v.Op.ALTERNATE))}cleanAlt(e){e.op===v.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Nr.isClean(e.runes,e.runes.length))&&(e.runes=new Nr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Y.MAX_RUNE?(e.runes=new Int32Array(0),e.op=v.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===G.CODES[`
`]-1&&e.runes[2]===G.CODES[`
`]+1&&e.runes[3]===Y.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=v.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===v.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===v.Op.CONCAT&&this.size!==null,s=t===v.Op.CONCAT&&this.height!==null,i=0,a=0,c=0;for(let d of e)c+=d.op===t?d.subs.length:1;let u=new Array(c).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let g=0;g<d.subs.length;g++)u[l++]=d.subs[g];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),u[l++]=d;let B=this.newRegexp(t);return B.subs=u,n&&this.size.set(B,Math.max(1,i)),s&&this.height.set(B,1+a),B}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=ee.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=ee.MAX_HEIGHT)throw new Ae(ee.ERR_NESTING_DEPTH);let l=this.hoist(s,v.Op.ALTERNATE);n=ee.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=ee.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let c=this.alternation(n.alt,a);n=t.pop();let u=this.newRegexp(v.Op.CONCAT);u.subs=[n.prefix,c],n.prefix=null,n.array[n.lenout++]=u}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let u=t[n];if(u.op===v.Op.CONCAT&&u.subs.length>0&&(u=u.subs[0]),u.op===v.Op.LITERAL&&(s=u.runes,i=u.runes.length,a=u.flags&M.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let c=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let u=this.newRegexp(v.Op.LITERAL);u.flags=e.strflags,u.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=u,c=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,c!==null)return e.i++,c}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=ee.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(ee.isCharClass(e.first)||e.first.op===v.Op.REPEAT&&e.first.min===e.first.max&&ee.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let c=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],c),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&ee.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let u=n+1;u<i;u++){let l=e[a],B=e[u];(l.op<B.op||l.op===B.op&&(l.runes!==null?l.runes.length:0)<(B.runes!==null?B.runes.length:0))&&(a=u)}let c=e[n];e[n]=e[a],e[a]=c;for(let u=n+1;u<i;u++)ee.mergeCharClass(e[n],e[u]),this.reuse(e[u]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===v.Op.EMPTY_MATCH&&e[s+1].op===v.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===v.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===v.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=v.Op.EMPTY_MATCH,e.subs=v.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===v.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=v.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===v.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=v.Op.EMPTY_MATCH,e.subs=v.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(v.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&M.LITERAL)!==0)return ee.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new eI(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case G.CODES["("]:if((this.flags&M.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&M.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case G.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case G.CODES[")"]:this.parseRightParen(),s.skip(1);break;case G.CODES["^"]:(this.flags&M.ONE_LINE)!==0?this.op(v.Op.BEGIN_TEXT):this.op(v.Op.BEGIN_LINE),s.skip(1);break;case G.CODES.$:(this.flags&M.ONE_LINE)!==0?this.op(v.Op.END_TEXT).flags|=M.WAS_DOLLAR:this.op(v.Op.END_LINE),s.skip(1);break;case G.CODES["."]:(this.flags&M.DOT_NL)!==0?this.op(v.Op.ANY_CHAR):this.op(v.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case G.CODES["["]:this.parseClass(s);break;case G.CODES["*"]:case G.CODES["+"]:case G.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case G.CODES["*"]:a=v.Op.STAR;break;case G.CODES["+"]:a=v.Op.PLUS;break;case G.CODES["?"]:a=v.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case G.CODES["{"]:{let a=s.pos(),c=ee.parseRepeat(s);if(c<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=c>>16,n=(c&Y.MAX_BMP)<<16>>16,this.repeat(v.Op.REPEAT,t,n,i,s,e);break}case G.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&M.PERL_X)!==0&&s.more())switch(s.pop()){case G.CODES.A:this.op(v.Op.BEGIN_TEXT);break e;case G.CODES.b:this.op(v.Op.WORD_BOUNDARY);break e;case G.CODES.B:this.op(v.Op.NO_WORD_BOUNDARY);break e;case G.CODES.C:throw new Ae(ee.ERR_INVALID_ESCAPE,"\\C");case G.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let g=l.codePointAt(d);this.literal(g),d+=U.charCount(g)}break e}case G.CODES.z:this.op(v.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let c=this.newRegexp(v.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Nr;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new Nr;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(a),this.reuse(c),this.literal(ee.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ae(ee.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let c=n.charAt(2)==="P"?4:3,u=n.indexOf(">");if(u<0)throw new Ae(ee.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(c,u);if(e.skipString(l),e.skip(c+1),!ee.isValidCaptureName(l))throw new Ae(ee.ERR_INVALID_NAMED_CAPTURE,n.substring(0,u+1));let B=this.leftParen();if(B.cap=++this.numCap,this.namedGroups[l])throw new Ae(ee.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let c=e.pop();switch(c){case G.CODES.i:s|=M.FOLD_CASE,a=!0;break;case G.CODES.m:s&=~M.ONE_LINE,a=!0;break;case G.CODES.s:s|=M.DOT_NL,a=!0;break;case G.CODES.U:s|=M.NON_GREEDY,a=!0;break;case G.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case G.CODES[":"]:case G.CODES[")"]:if(i<0){if(!a)break e;s=~s}c===G.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Ae(ee.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(v.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===v.Op.VERTICAL_BAR&&ee.isCharClass(this.stack[e-1])&&ee.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return ee.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===v.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ae(ee.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==v.Op.LEFT_PAREN)throw new Ae(ee.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(ee.hasCapture(e))throw new Ae(ee.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=v.Op.PLB:t.op=v.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=v.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&M.PERL_X)===0||!e.more()||e.pop()!==G.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=km.has(s)?km.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&M.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=Qm.has(i)?Qm.get(i):null;if(a===null)throw new Ae(ee.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&M.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&M.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===G.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Ae(ee.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==G.CODES["{"])a=U.runeToString(i);else{let B=e.rest(),d=B.indexOf("}");if(d<0)throw e.rewindTo(n),new Ae(ee.ERR_INVALID_CHAR_RANGE,e.rest());a=B.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===G.CODES["^"]&&(s=0-s,a=a.substring(1));let c=ee.unicodeTable(a);if(c===null)throw new Ae(ee.ERR_INVALID_CHAR_RANGE,e.from(n));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&M.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let B=new Nr().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(v.Op.CHAR_CLASS);n.flags=this.flags;let s=new Nr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&M.CLASS_NL)===0&&s.appendRange(G.CODES[`
`],G.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==G.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&M.PERL_X)===0&&!a){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new Ae(ee.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=ee.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=ee.parseClassChar(e,t),l<u)throw new Ae(ee.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&M.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},tI=new Int32Array([0,G.CODES[`
`]-1,G.CODES[`
`]+1,Y.MAX_RUNE]),Ym=new Int32Array([0,Y.MAX_RUNE]),Ac=class{constructor(r=0,e=new hn,t=!1){this.i=r,this.out=e,this.nullable=t}},lC=class ba{static FIXED_INSTS=2;static compileRegexp(e){let t=new ba,n=t.compile(e);return t.prog.patch(n.out,t.newInst(k.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new ba;if(e.length===0)return t.prog.start=t.newInst(k.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),c=t.newInst(k.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(a.out,c.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(k.ALT),c=t.prog.getInst(a.i);c.out=s,c.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new ZD,this.maxInst=Rc.MAX_SIZE+ba.FIXED_INSTS,this.newInst(k.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Ta(`${Rc.ERR_LARGE}: the program needs more than ${this.maxInst-ba.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Ac(this.prog.numInst()-1,new hn,!0)}nop(){let e=this.newInst(k.NOP);return e.out=new hn(e.i<<1,e.i<<1),e}fail(){return new Ac}cap(e){let t=this.newInst(k.CAPTURE);return t.out=new hn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Ac(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(k.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(k.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new hn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new hn(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(k.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new hn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new hn(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Ac(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(k.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new hn(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(k.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=M.FOLD_CASE,(e.length!==1||Y.simpleFold(e[0])===e[0])&&(t&=~M.FOLD_CASE),s.arg=t,n.out=new hn(n.i<<1,n.i<<1),(t&M.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=k.RUNE1:e.length===2&&e[0]===0&&e[1]===Y.MAX_RUNE?s.op=k.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===G.CODES[`
`]-1&&e[2]===G.CODES[`
`]+1&&e[3]===Y.MAX_RUNE&&(s.op=k.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(k.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(Ym,0),a=this.star(i,!0),c=this.cat(a,e);this.prog.patch(c.out,s.i);let u=this.newInst(k.LB_CHECK);return this.prog.getInst(u.i).arg=n,this.prog.lbStarts.push(c.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),u.out=new hn(u.i<<1,u.i<<1),u}compile(e){return Ph.walk(e,this.walker)}leaf(e){switch(e.op){case v.Op.NO_MATCH:return this.fail();case v.Op.EMPTY_MATCH:return this.nop();case v.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case v.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case v.Op.ANY_CHAR_NOT_NL:return this.rune(tI,0);case v.Op.ANY_CHAR:return this.rune(Ym,0);case v.Op.BEGIN_LINE:return this.empty(U.EMPTY_BEGIN_LINE);case v.Op.END_LINE:return this.empty(U.EMPTY_END_LINE);case v.Op.BEGIN_TEXT:return this.empty(U.EMPTY_BEGIN_TEXT);case v.Op.END_TEXT:return this.empty(U.EMPTY_END_TEXT);case v.Op.WORD_BOUNDARY:return this.empty(U.EMPTY_WORD_BOUNDARY);case v.Op.NO_WORD_BOUNDARY:return this.empty(U.EMPTY_NO_WORD_BOUNDARY);case v.Op.CONCAT:case v.Op.ALTERNATE:return this.nop();default:throw new Ta("regexp: unhandled case in compile")}}enter(e){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return{result:void 0,sub:null};case v.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case v.Op.CONCAT:case v.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Ta("regexp: unhandled case in compile")}}child(e,t,n){e.op===v.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===v.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case v.Op.PLB:case v.Op.NLB:return this.lookBehind(t.sub,e.lb);case v.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case v.Op.STAR:return this.star(t.sub,(e.flags&M.NON_GREEDY)!==0);case v.Op.PLUS:return this.plus(t.sub,(e.flags&M.NON_GREEDY)!==0);case v.Op.QUEST:return this.quest(t.sub,(e.flags&M.NON_GREEDY)!==0);case v.Op.CONCAT:case v.Op.ALTERNATE:return t.f;default:throw new Ta("regexp: unhandled case in compile")}}},hC=class Rt{static simplify(e){return e===null?null:Ph.walk(e,Rt.WALKER)}static WALKER={leaf:e=>Rt.leaf(e),enter:e=>Rt.enter(e),child:(e,t,n,s)=>Rt.child(e,t,n,s),leave:(e,t)=>Rt.leave(e,t)};static leaf(e){if(e.op===v.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new v(v.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===Y.MAX_RUNE)return new v(v.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===G.CODES[`
`]-1&&e.runes[2]===G.CODES[`
`]+1&&e.runes[3]===Y.MAX_RUNE)return new v(v.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.CAPTURE:case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return{result:void 0,subs:null,sub:null};case v.Op.CONCAT:case v.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case v.Op.REPEAT:return e.min===0&&e.max===0?{result:new v(v.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===v.Op.CONCAT){if(n.op===v.Op.NO_MATCH){t.result=new v(v.Op.NO_MATCH);return}if(n.op===v.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===v.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===v.Op.NO_MATCH){t.changed=!0;return}if(n.op===v.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case v.Op.PLB:case v.Op.NLB:case v.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=v.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case v.Op.CONCAT:case v.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new v(e.op===v.Op.CONCAT?v.Op.EMPTY_MATCH:v.Op.NO_MATCH);if(n.length===1)return n[0];let s=v.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case v.Op.STAR:case v.Op.PLUS:case v.Op.QUEST:return Rt.simplify1(e.op,e.flags,t.sub,e);case v.Op.REPEAT:return Rt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Rt.simplify1(v.Op.STAR,e.flags,t,null);if(e.min===1)return Rt.simplify1(v.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Rt.simplify1(v.Op.PLUS,e.flags,t,null)),Rt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Rt.simplify1(v.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Rt.simplify1(v.Op.QUEST,e.flags,Rt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Rt.concat(n):new v(v.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===v.Op.NO_MATCH)return new v(v.Op.NO_MATCH);if(i.op!==v.Op.EMPTY_MATCH){if(i.op===v.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new v(v.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new v(v.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===v.Op.EMPTY_MATCH)return n;if(n.op===v.Op.NO_MATCH)return e===v.Op.PLUS?n:new v(v.Op.EMPTY_MATCH);if(e===n.op&&(t&M.NON_GREEDY)===(n.flags&M.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&M.NON_GREEDY)===(t&M.NON_GREEDY)&&n===s.subs[0])return s;let i=new v(e);return i.flags=t,i.subs=[n],i}},nI=class fs{static initTest(e){let t=fs.compile(e),n=new fs(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return fs.compileImpl(e,M.PERL,!1)}static compilePOSIX(e){return fs.compileImpl(e,M.POSIX,!0)}static compileImpl(e,t,n){let s=Rc.parse(e,t),i=s.maxCap(),a=s.namedGroups,c=XD.build(s);s=hC.simplify(s);let u=lC.compileRegexp(s),l=new fs(e,u,i,n);l.prefilter=c.type===fe.Type.NONE?null:c;let[B,d]=u.prefix();return l.prefixComplete=B,l.prefix=d,l.prefixUTF8=U.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return fs.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Ah.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Rh(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===M.ANCHOR_START||n===M.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,c=e.prefixLength(this);if(n===M.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,a=i+c}else if(n===M.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,a=c}else if(n===M.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=c}else if(n===M.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=a,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new GD(this.prog):null}createPrefilterState(){return this.prefilter!==null?new YD(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===M.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return Ah.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=bc.maxBitStateLen(this.prog)?bc.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let c=this.dfa.match(e,t,n);if(c!==null)return c?[]:null;if(e.endPos()<=bc.maxBitStateLen(this.prog))return bc.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=cC.fromRE2(this)),a.init(s);let c=a.match(e,t,n,i)?a.submatches():null;return this.put(a),c}match(e){return this.executeEngine(ve.fromUTF16(e),0,M.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof ms||(U.isByteArray(e)?e=gs.utf8(e):e=gs.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,c=null){let u=e.isUTF16Encoding()?ve.fromUTF16(e.asCharSequence(),0,n,s):ve.fromUTF8(e.asBytes(),0,n,s),l=i===M.ANCHOR_BOTH?i:M.ANCHOR_POS;return this.executeEngine(u,t,l,2*a,c)}matchMachineInput(e,t,n,s,i,a=null,c=null){if(t>n)return[!1,null];let u=e.isUTF16Encoding()?ve.fromUTF16(e.asCharSequence(),0,n):ve.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(u,t,s,2*i,a,c);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(ve.fromUTF8(e),0,M.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",c=ve.fromUTF16(e),u=this.createLookbehindState(),l=this.createPrefilterState(),B=0;for(;i<=e.length;){let d=this.executeEngine(c,i,M.UNANCHORED,2,u,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),B++),s=d[1];let g=c.step(i)&7;if(i+g>d[1]?i+=g:i+1>d[1]?i++:i=d[1],B>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,c=0,u=-1,l=this.createLookbehindState(),B=this.createPrefilterState();for(;c<t&&a<=i;){let d=this.executeEngine(e,a,M.UNANCHORED,this.prog.numCap,l,B);if(d===null||d.length===0)break;let g=!0;if(d[1]===a){d[0]===u&&(g=!1);let C=e.step(a);C<0?a=i+1:a+=C&7}else a=d[1];u=d[1],g&&(s.push(n(this.pad(d))),c++)}return s}findUTF8(e){let t=this.executeEngine(ve.fromUTF8(e),0,M.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(ve.fromUTF8(e),0,M.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(ve.fromUTF16(e),0,M.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(ve.fromUTF16(e),0,M.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(ve.fromUTF8(e),0,M.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(ve.fromUTF8(e),0,M.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(ve.fromUTF16(e),0,M.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(ve.fromUTF16(e),0,M.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(ve.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(ve.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(ve.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(ve.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(ve.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(ve.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(ve.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(ve.fromUTF16(e),t);return n.length===0?null:n}},HA=class ps{static UNANCHORED=M.UNANCHORED;static ANCHOR_START=M.ANCHOR_START;static ANCHOR_BOTH=M.ANCHOR_BOTH;constructor(e=ps.UNANCHORED,t=0,n=8388608){if(![ps.UNANCHORED,ps.ANCHOR_START,ps.ANCHOR_BOTH].includes(e))throw new rC("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(U.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:U.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=M.PERL;(t&It.DISABLE_UNICODE_GROUPS)!==0&&(s&=~M.UNICODE_GROUPS),(t&It.LOOKBEHINDS)!==0&&(s|=M.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Ta("Cannot add patterns after compile");U.checkPattern(e),e=U.toText(e);let t=e;(this.jsFlags&It.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&It.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&It.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Rc.parse(t,this.re2Flags);return this.regexps.push(hC.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=lC.compileSet(this.regexps),this.dfa=new Rh(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=U.isByteArray(e)?ve.fromUTF8(e):ve.fromUTF16(e),n=M.UNANCHORED;this.anchor===ps.ANCHOR_START?n=M.ANCHOR_START:this.anchor===ps.ANCHOR_BOTH&&(n=M.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=cC.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},BC=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],rI=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=Y.MAX_RUNE&&e.push([t,Y.MAX_RUNE]),e},vc=r=>`\\x{${r.toString(16).toUpperCase()}}`,dC=r=>r.map(([e,t])=>e===t?vc(e):`${vc(e)}-${vc(t)}`).join(""),Xm=dC(BC),sI=dC(rI(BC)),iI="[^\\n\\r\\x{2028}\\x{2029}]",aI="unsupported named backreference",Zm="unsupported class set syntax of the v flag",oI=class nr{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!nr.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let c=e[a];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!U.isString(e))return e;e=U.toText(e);let a="",c=!1,u=e.length;u===0&&(a="(?:)",c=!0);let l=!1,B=0,d=[],g=!1,C=null,p=0;for(;p<u;){let P=e[p];if(P==="\\"){if(p+1<u)switch(P=e[p+1],P){case"\\":a+="\\\\",p+=2;continue;case"c":if(p+2<u){let j=e[p+2].charCodeAt(0);if(j>=65&&j<=90||j>=97&&j<=122){let Z=j%32;a+="\\x",a+=(Z>>4).toString(16).toUpperCase(),a+=(Z&15).toString(16).toUpperCase(),p+=3,c=!0;continue}}a+="c",p+=2,c=!0;continue;case"u":if(p+2<u)if(e[p+2]==="{"){let j=p+3,Z=!1,se=!1;for(;j<u;){let Q=e[j];if(Q==="}"){se=!0;break}if(!nr.isHexadecimal(Q))break;Z=!0,j++}if(se&&Z){a+="\\x",p+=2,c=!0;continue}}else{let j=nr.unicodeEscapeAt(e,p);if(j>=0){let Z=j>=55296&&j<=56319?nr.unicodeEscapeAt(e,p+6):-1;Z>=56320&&Z<=57343?(a+=vc((j-55296<<10)+(Z-56320)+65536),p+=12):(a+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),c=!0;continue}}a+="u",p+=2,c=!0;continue;case"x":{let j=!1;if(p+2<u&&e[p+2]==="{"){let Z=p+3,se=!1,Q=!1;for(;Z<u;){let T=e[Z];if(T==="}"){Q=!0;break}if(!nr.isHexadecimal(T))break;se=!0,Z++}Q&&se&&(j=!0)}else p+3<u&&nr.isHexadecimal(e[p+2])&&nr.isHexadecimal(e[p+3])&&(j=!0);j?(a+="\\x",p+=2):(a+="x",p+=2,c=!0);continue}case"s":case"S":{l?(a+=P==="s"?Xm:sI,p+=2,e[p]==="-"&&!i&&(a+="\\-",p+=1)):(a+=(P==="s"?"[":"[^")+Xm+"]",p+=2),c=!0;continue}case"k":if(!l&&C===null){let j=e[p+2]==="<"?e.indexOf(">",p+3):-1;C=j<0?"\\k":e.substring(p,j+1)}a+="k",p+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+P,p+=2;continue;default:{if(P==="q"&&l&&i)throw new Ae(Zm,e.substring(B));let j=e.codePointAt(p+1);if(j>=48&&j<=57||j>=65&&j<=90||j>=97&&j<=122){let Z=U.charCount(j);a+=e.substring(p+1,p+1+Z),p+=Z+1,c=!0}else{a+="\\";let Z=U.charCount(j);a+=e.substring(p+1,p+1+Z),p+=Z+1}continue}}}else if(P==="/"){a+="\\/",p+=1,c=!0;continue}else if(P==="."&&!l&&n&&!s){a+=iI,p+=1,c=!0;continue}else{if(l&&i&&(P==="["||(P==="-"||P==="&")&&e[p+1]===P))throw new Ae(Zm,e.substring(B));if(l&&P==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){a+="\\-",p+=1,c=!0;continue}else if(P==="["){if(!l&&e[p+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",p+=2,c=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){a+="[\\x00-\\x{10FFFF}]",p+=3,c=!0;continue}l||(B=p),l=!0}else if(P==="]")l=!1;else if(!l&&P==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<u&&!"=!>)".includes(e[p+3])){g=!0,a+="(?P<",p+=3,c=!0;continue}s=nr.dotAllInGroup(e,p+2,s)}}else!l&&P===")"&&d.length>0&&(s=d.pop())}let F=e.codePointAt(p),K=U.charCount(F);a+=e.substring(p,p+K),p+=K}if(g&&C!==null)throw new Ae(aI,C);let S=c?a:e;return t.length>0?`(?${t})${S}`:S}},eC=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Pc=class kn{static CASE_INSENSITIVE=It.CASE_INSENSITIVE;static DOTALL=It.DOTALL;static MULTILINE=It.MULTILINE;static DISABLE_UNICODE_GROUPS=It.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=It.LONGEST_MATCH;static LOOKBEHINDS=It.LOOKBEHINDS;static quote(e){return U.quoteMeta(e)}static quoteReplacement(e,t=!1){return Tm.quoteReplacement(e,t)}static translateRegExp(e){return oI.translate(e)}static compile(e,t=0){U.checkPattern(e),U.checkFlags(t),e=U.toText(e);let n=e;(t&kn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&kn.DOTALL)!==0&&(n=`(?s)${n}`),(t&kn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=M.PERL;(t&kn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~M.UNICODE_GROUPS),(t&kn.LOOKBEHINDS)!==0&&(s|=M.LOOKBEHIND);let i=new kn(e,t);return i.re2Input=nI.compileImpl(n,s,(t&kn.LONGEST_MATCH)!==0),i}static matches(e,t){return kn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new kn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return U.isByteArray(e)&&(e=gs.utf8(e)),new Tm(this,e)}test(e){return U.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=U.isByteArray(e)?ve.fromUTF8(e):ve.fromUTF16(e);return this.re2Input.executeEngine(t,0,M.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?eC(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:U.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield eC(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi="13.5.0";function ZC(r){Yi=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is=new Rr("@firebase/firestore");function Bi(){return Is.logLevel}function X(r,...e){if(Is.logLevel<=Ce.DEBUG){let t=e.map(Of);Is.debug(`Firestore (${Yi}): ${r}`,...t)}}function ur(r,...e){if(Is.logLevel<=Ce.ERROR){let t=e.map(Of);Is.error(`Firestore (${Yi}): ${r}`,...t)}}function pn(r,...e){if(Is.logLevel<=Ce.WARN){let t=e.map(Of);Is.warn(`Firestore (${Yi}): ${r}`,...t)}}function Of(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ie(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,eE(r,n,t)}function eE(r,e,t){let n=`FIRESTORE (${Yi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw ur(n),new Error(n)}function te(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||eE(e,s,n)}function Be(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cI(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=cI(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function me(r,e){return r<e?-1:r>e?1:0}function Ma(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return Nh(s)===Nh(i)?me(s,i):Nh(s)?1:-1}return me(r.length,e.length)}var uI=55296,lI=57343;function Nh(r){let e=r.charCodeAt(0);return e>=uI&&e<=lI}function Di(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var je=class r{constructor(e,t){this.comparator=e,this.root=t||Vn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Vn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Vn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new mi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new mi(this.root,e,this.comparator,!1)}getReverseIterator(){return new mi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new mi(this.root,e,this.comparator,!0)}},mi=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Vn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};Vn.EMPTY=null,Vn.RED=!0,Vn.BLACK=!1;Vn.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Vn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt=class r{constructor(e){this.comparator=e,this.data=new je(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Gc(this.data.getIterator())}getIteratorFrom(e){return new Gc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Gc=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},z=class extends Ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii="__name__",Uc=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ie(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return me(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):Ma(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return er.fromString(e.substring(4,e.length-2))}},be=class r extends Uc{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new z(L.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},hI=/^[_a-zA-Z][_a-zA-Z0-9]*$/,jt=class di extends Uc{construct(e,t,n){return new di(e,t,n)}static isValidIdentifier(e){return hI.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),di.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ii}static keyField(){return new di([Ii])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new z(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new z(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new z(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(n+=c,s++):(i(),s++)}if(i(),a)throw new z(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new di(t)}static emptyPath(){return new di([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fn=class r{constructor(e){this.fields=e,e.sort(jt.comparator)}static empty(){return new r([])}unionWith(e){let t=new lt(jt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Di(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ts(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Wr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function tE(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function nE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ae=class r{constructor(e){this.path=e}static fromPath(e){return new r(be.fromString(e))}static fromName(e){return new r(be.fromString(e).popFirst(5))}static empty(){return new r(be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return be.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new be(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rE(r,e,t){if(!t)throw new z(L.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function sE(r,e,t,n){if(e===!0&&n===!0)throw new z(L.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function fC(r){if(!ae.isDocumentKey(r))throw new z(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function pC(r){if(ae.isDocumentKey(r))throw new z(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function go(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function mo(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ie(12329,{type:typeof r})}function Jt(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new z(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=mo(r);throw new z(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function iE(r,e){if(e<=0)throw new z(L.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(r,e){let t={typeString:r};return e&&(t.value=e),t}function Co(r,e){if(!go(r))throw new z(L.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let c=r[n];if(s&&typeof c!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new z(L.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gC=-62135596800,mC=1e6,qe=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*mC);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new z(L.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<gC)throw new z(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/mC}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new z(L.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Co(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-gC;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};qe._jsonSchemaVersion="firestore/timestamp/1.0",qe._jsonSchema={type:Xe("string",qe._jsonSchemaVersion),seconds:Xe("number"),nanoseconds:Xe("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Me=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Hc("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Me.EMPTY_BYTE_STRING=new Me("");var BI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function lr(r){if(te(!!r,39018),typeof r=="string"){let e=0,t=BI.exec(r);if(te(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Le(r.seconds),nanos:Le(r.nanos)}}function Le(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function wn(r){return typeof r=="string"?Me.fromBase64String(r):Me.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aE="server_timestamp",oE="__type__",cE="__previous_value__",uE="__local_write_time__";function Ou(r){return(r?.mapValue?.fields||{})[oE]?.stringValue===aE}function Eo(r){let e=r.mapValue.fields[cE];return Ou(e)?Eo(e):e}function Ti(r){let e=lr(r.mapValue.fields[uE].timestampValue);return new qe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mh=class{constructor(e,t,n,s,i,a,c,u,l,B,d,g,C){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=d,this._customHeaders=g,this.grpcFlowControlWindow=C}},qc="(default)",Ga=class r{constructor(e,t){this.projectId=e,this.database=t||qc}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===qc}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function lE(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new z(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ga(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let c=0;c<r.C;c++)a[c]=e[c+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let c=i-1;c>=0;c--){let u=e[a]*s[c];n[c+a+1]=n[c+a+1]+(u&r.te)&0xffffffffffffffffn,n[c+a]=n[c+a]+(u>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ct,Ci,Gh,Fc,Lc,Pa;$e.C=59,$e.p=646456993,$e.m=-646457032,$e.M=0xccccccccccccd00,$e.oe=0x8000000000000000n,$e.H=2147483648,$e.te=0x00000000ffffffffn,$e._e=0xffffffff00000000n,$e.N=Math.log(10)/Math.log(2),$e.B=1/Math.log(2),$e.q=2147483647,$e.S=0xffffffffn,$e.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],$e.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ne=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-$e.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ft(r,Ct,"f",Ci)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ft(r,Ct,"f",Ci)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ft(r,Ct,"m",Gh).call(r,this.u)+ft(r,Ct,"m",Gh).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=$e.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,ft(r,Ct,"m",Pa).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ft(r,Ct,"m",Fc).call(r,e,n);)t[s++]=ft(r,Ct,"m",Lc).call(r,e,n++);if(e[n]==="."){let u=++n;for(;ft(r,Ct,"m",Fc).call(r,e,n);)t[s++]=ft(r,Ct,"m",Lc).call(r,e,n++);i=u-n}if(e[n]==="e"||e[n]==="E"){let u=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let B=n;for(;ft(r,Ct,"m",Fc).call(r,e,n);)if(u=10*u+ft(r,Ct,"m",Lc).call(r,e,n++),n-B>9)throw new Error("Exponent too large "+e);if(n===B)throw new Error("Invalid number "+e);i+=u*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let c=$e.A(t.slice(0,s),i);return new r(a,c.exponent,c.u,c.l)}};Ct=Ne,Gh=function(e){return e.toString(16).padStart(16,"0")},Fc=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Lc=function(e,t){return e.codePointAt(t)-48},Pa=function(e){return e+$e.q},Ci={value:Number($e.S)},Ne.he=new Ne(!1,0,0n,0n),Ne.Te=new Ne(!0,0,0n,0n),Ne.NaN=new Ne(!1,ft(Ne,Ct,"f",Ci),1n<<63n,0n),Ne.le=new Ne(!0,ft(Ne,Ct,"f",Ci),0n,0n),Ne.Ee=new Ne(!1,ft(Ne,Ct,"f",Ci),0n,0n),new Ne(!0,ft(Ne,Ct,"m",Pa).call(Ne,63),0n,0n),new Ne(!1,ft(Ne,Ct,"m",Pa).call(Ne,0),0n,0n),new Ne(!0,ft(Ne,Ct,"m",Pa).call(Ne,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kf=-1;function yo(r){return r==null}function bi(r){return r===0&&1/r==-1/0}function dI(r){return typeof r=="number"&&Number.isInteger(r)&&!bi(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function hE(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ku="__type__",xu="__vector__",bs="value",fI="server_timestamp",xf="__min__",_o="__max__",xn="__regex__",Ai="pattern",vi="options",As="__oid__",Qr="__int__",hr="__decimal128__",rr="__request_timestamp__",Ua="seconds",Ha="increment",Si="__binary__",Ri={nullValue:"NULL_VALUE"},Nc={mapValue:{fields:{__type__:{stringValue:_o}}}},Sv={mapValue:{fields:{[ku]:{stringValue:xu},[bs]:{arrayValue:{}}}}},Rv={mapValue:{fields:{[xf]:{nullValue:"NULL_VALUE"}}}},Pv={mapValue:{fields:{[_o]:{nullValue:"NULL_VALUE"}}}},Nv={mapValue:{fields:{[As]:{stringValue:""}}}},Ov={mapValue:{fields:{[rr]:{mapValue:{fields:{[Ua]:{integerValue:0},[Ha]:{integerValue:0}}}}}}},kv={mapValue:{fields:{[xn]:{mapValue:{fields:{[Ai]:{stringValue:""},[vi]:{stringValue:""}}}}}}},ye,Bn;(Bn=ye||(ye={})).Pe="regexValue",Bn.Ie="bsonObjectIdValue",Bn.Re="int32Value",Bn.Ae="decimal128Value",Bn.Ve="bsonTimestampValue",Bn.de="bsonBinaryValue",Bn.fe="minKeyValue",Bn.me="maxKeyValue",Bn.pe="maxValue",Bn.ge="vectorValue",Bn.ye="serverTimestampValue",Bn.we="regularMapValue";var CC={[xu]:ye.ge,[_o]:ye.pe,[fI]:ye.ye},BE={[xn]:ye.Pe,[As]:ye.Ie,[Qr]:ye.Re,[hr]:ye.Ae,[rr]:ye.Ve,[Si]:ye.de,[xf]:ye.fe,[_o]:ye.me},pI=new Set(Object.values(BE)),Kt={booleanValue:!0},yt={booleanValue:!1};function rt(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ie(28295,{value:r});switch(Lf(r)){case ye.ye:return 6;case ye.pe:return 9007199254740991;case ye.ge:return 14;case ye.Pe:return 12;case ye.Ie:return 10;case ye.Re:case ye.Ae:return 3;case ye.Ve:return 5;case ye.de:return 8;case ye.fe:return 1;case ye.me:return 16;default:return 15}}function gn(r,e,t){if(r===e)return!0;let n=rt(r);if(n!==rt(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return Ti(r).isEqual(Ti(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let c=lr(i.timestampValue),u=lr(a.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return gE(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return Le(i.geoPointValue.latitude)===Le(a.geoPointValue.latitude)&&Le(i.geoPointValue.longitude)===Le(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,c){if(mn(i)&&mn(a))return fE(i,a)===0;if("integerValue"in i&&"integerValue"in a||Fr(i)&&Fr(a))return ja(i)===ja(a);let u,l;if("doubleValue"in i&&"doubleValue"in a)u=Le(i.doubleValue),l=Le(a.doubleValue);else{if(!c?.be)return!1;u=Le(i.integerValue??i.doubleValue),l=Le(a.integerValue??a.doubleValue)}return u===l?!!c?.Se||bi(u)===bi(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(r,e,t);case 13:return Di(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>gn(s,i,t));case 14:case 15:return(function(i,a,c){let u=i.mapValue.fields||{},l=a.mapValue.fields||{};if(Ts(u)!==Ts(l))return!1;for(let B in u)if(u.hasOwnProperty(B)&&(l[B]===void 0||!gn(u[B],l[B],c)))return!1;return!0})(r,e,t);case 5:return pE(r,e)===0;case 12:return mE(r,e)===0;case 10:return CE(r,e)===0;default:return ie(52216,{left:r})}}function qa(r,e){return(r.values||[]).find(t=>gn(t,e))!==void 0}function zt(r,e){if(r===e)return 0;let t=rt(r),n=rt(e);if(t!==n)return me(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return me(r.booleanValue,e.booleanValue);case 3:return Ka(r,e);case 4:return yC(r.timestampValue,e.timestampValue);case 6:return yC(Ti(r),Ti(e));case 7:return Ma(r.stringValue,e.stringValue);case 8:return gE(r,e);case 9:return(function(i,a){let c=i.split("/"),u=a.split("/");for(let l=0;l<c.length&&l<u.length;l++){let B=me(c[l],u[l]);if(B!==0)return B}return me(c.length,u.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let c=me(Le(i.latitude),Le(a.latitude));return c!==0?c:me(Le(i.longitude),Le(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return _C(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let c=i.fields||{},u=a.fields||{},l=c[bs]?.arrayValue,B=u[bs]?.arrayValue,d=me(l?.values?.length||0,B?.values?.length||0);return d!==0?d:_C(l,B)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Nc.mapValue&&a===Nc.mapValue)return 0;if(i===Nc.mapValue)return 1;if(a===Nc.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=a.fields||{},B=Object.keys(l);u.sort(),B.sort();for(let d=0;d<u.length&&d<B.length;++d){let g=Ma(u[d],B[d]);if(g!==0)return g;let C=zt(c[u[d]],l[B[d]]);if(C!==0)return C}return me(u.length,B.length)})(r.mapValue,e.mapValue);case 5:return pE(r,e);case 12:return mE(r,e);case 10:return CE(r,e);default:throw ie(23264,{ve:t})}}function ja(r){let e;return e=Fr(r)?r.mapValue.fields[Qr].integerValue:r.integerValue||r.doubleValue,Le(e)}function dE(r){return r.mapValue.fields[hr].stringValue}function Ka(r,e){if(mn(r)||mn(e))return fE(r,e);let t=ja(r),n=ja(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:me(t,n)}function fE(r,e){let t=EC(r),n=EC(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function EC(r){return mn(r)?Ne.fromString(dE(r)):Ne.fromNumber(ja(r))}function yC(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return me(r,e);let t=lr(r),n=lr(e),s=me(t.seconds,n.seconds);return s!==0?s:me(t.nanos,n.nanos)}function _C(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=zt(t[s],n[s]);if(i!==void 0&&i!==0)return i}return me(t.length,n.length)}function pE(r,e){let t=r.mapValue.fields?.[rr].mapValue?.fields?.[Ua],n=e.mapValue.fields?.[rr].mapValue?.fields?.[Ua],s=r.mapValue.fields?.[rr].mapValue?.fields?.[Ha],i=e.mapValue.fields?.[rr].mapValue?.fields?.[Ha],a=Ka(t,n);return a!==0?a:Ka(s,i)}function wC(r){if("bytesValue"in r)return{subtype:0,bytes:wn(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Si],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=wn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Me.fromUint8Array(a)}}function gE(r,e){let t=wC(r),n=wC(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function mE(r,e){let t=r.mapValue.fields,n=t?.[xn]?.mapValue?.fields?.[Ai]?.stringValue??"",s=t?.[xn]?.mapValue?.fields?.[vi]?.stringValue??"",i=e.mapValue.fields,a=i?.[xn]?.mapValue?.fields?.[Ai]?.stringValue??"",c=i?.[xn]?.mapValue?.fields?.[vi]?.stringValue??"",u=Ma(n,a);return u!==0?u:me(s,c)}function CE(r,e){return Ma(r.mapValue.fields?.[As]?.stringValue??"",e.mapValue.fields?.[As]?.stringValue??"")}function Pi(r){return Uh(r)}function Uh(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=lr(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return wn(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return ae.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=Uh(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${Uh(t.fields[a])}`;return s+"}"})(r.mapValue):ie(61005,{value:r})}function jc(r){switch(rt(r)){case 0:case 2:return 4;case 3:return mn(r)?16:8;case 4:case 11:return 16;case 6:let e=Eo(r);return e?16+jc(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?wn(r.bytesValue).approximateByteSize():DC(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+jc(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return DC(r.mapValue);default:throw ie(13486,{value:r})}}function DC(r){let e=0;return Wr(r.fields,(t,n)=>{e+=t.length+jc(n)}),e}function Ff(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Fn(r){return!!r&&"integerValue"in r}function Ln(r){return!!r&&"doubleValue"in r}function mn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Ts(e)===1&&e[hr]&&!!e[hr].stringValue}function Fr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Ts(e)===1&&e[Qr]?.integerValue!==void 0}function Br(r){return Fn(r)||Ln(r)||!!r&&Fr(r)||!!r&&mn(r)}function Ni(r){return!!r&&"arrayValue"in r}function tn(r){return!!r&&"nullValue"in r}function _t(r){return!(!Ln(r)||!isNaN(Number(r.doubleValue)))||!(!mn(r)||dE(r)!=="NaN")}function _s(r){return!!r&&"mapValue"in r}function Lf(r){if(!r.mapValue?.fields)return ye.we;let e=r.mapValue.fields,t=e[ku]?.stringValue;if(t&&CC[t])return CC[t];if(Ts(e)===1){let n=Object.keys(e);return BE[n[0]]??ye.we}return ye.we}function Hh(r){return(r?.mapValue?.fields||{})[ku]?.stringValue===xu}function qh(r){return(r?.mapValue?.fields||{})[bs]?.arrayValue}function Na(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return Wr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Na(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Na(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ot=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!_s(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Na(t)}setAll(e){let t=jt.emptyPath(),n={},s=[];e.forEach((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,s),n={},s=[],t=c.popLast()}a?n[c.lastSegment()]=Na(a):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());_s(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return gn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];_s(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Wr(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Na(this.value))}};function EE(r){let e=[];return Wr(r.fields,(t,n)=>{let s=new jt([t]);if(_s(n)&&!(function(a){return pI.has(Lf(a))})(n)){let i=EE(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new fn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vf(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:bi(e)?"-0":e}}function Ei(r){return{integerValue:""+r}}function Fu(r,e,t){return dI(e)?Ei(e):Vf(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oi=class{constructor(){this._=void 0}};function gI(r,e,t){return r instanceof vs?(function(s,i){let a={fields:{[oE]:{stringValue:aE},[uE]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Ou(i)&&(i=Eo(i)),i&&(a.fields[cE]=i),{mapValue:a}})(t,e):r instanceof Ss?_E(r,e):r instanceof Rs?wE(r,e):r instanceof Ps?(function(s,i){let a=yE(s,i),c=IC(a)+IC(s.De);return mn(a)||mn(s.De)?{mapValue:{fields:{[hr]:{stringValue:c.toString()}}}}:Fr(a)?Ln(s.De)?{doubleValue:c}:Fn(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[Qr]:Ei(c)}}}:Fn(a)&&(Fn(s.De)||Fr(s.De))?Ei(c):Vf(s.serializer,c)})(r,e):r instanceof ki?(function(s,i){return!Br(i)||_t(s.De)?s.De:_t(i)?i:Ka(s.De,i)<0?s.De:i})(r,e):r instanceof xi?(function(s,i){return!Br(i)||_t(s.De)?s.De:_t(i)?i:Ka(s.De,i)>0?s.De:i})(r,e):void 0}function mI(r,e,t){return r instanceof Ss?_E(r,e):r instanceof Rs?wE(r,e):t}function yE(r,e){return r instanceof Ps?Br(e)?e:{integerValue:0}:null}var vs=class extends Oi{},Ss=class extends Oi{constructor(e){super(),this.elements=e}};function _E(r,e){let t=DE(e);for(let n of r.elements)t.some(s=>gn(s,n))||t.push(n);return{arrayValue:{values:t}}}var Rs=class extends Oi{constructor(e){super(),this.elements=e}};function wE(r,e){let t=DE(e);for(let n of r.elements)t=t.filter(s=>!gn(s,n));return{arrayValue:{values:t}}}var za=class extends Oi{constructor(e,t){super(),this.serializer=e,this.De=t}},Ps=class extends za{},ki=class extends za{},xi=class extends za{};function IC(r){return Fn(r)?Le(r.integerValue):Ln(r)?Le(r.doubleValue):Fr(r)?Le(r.mapValue.fields[Qr].integerValue):mn(r)?parseFloat(r.mapValue.fields[hr].stringValue):0}function DE(r){return Ni(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh=class{constructor(e,t){this.field=e,this.transform=t}};function CI(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Ss&&s instanceof Ss||n instanceof Rs&&s instanceof Rs?Di(n.elements,s.elements,gn):n instanceof Ps&&s instanceof Ps||n instanceof ki&&s instanceof ki||n instanceof xi&&s instanceof xi?gn(n.De,s.De):n instanceof vs&&s instanceof vs})(r.transform,e.transform)}var Kh=class{constructor(e,t){this.version=e,this.transformResults=t}},Tt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Vc(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Fi=class{};function IE(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Lr(r.key,Tt.none()):new Ns(r.key,r.data,Tt.none());{let t=r.data,n=Ot.empty(),s=new lt(jt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new Gn(r.key,n,new fn(s.toArray()),Tt.none())}}function EI(r,e,t){r instanceof Ns?(function(s,i,a){let c=s.value.clone(),u=bC(s.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):r instanceof Gn?(function(s,i,a){if(!Vc(s.precondition,i))return void i.convertToUnknownDocument(a.version);let c=bC(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(TE(s)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Oa(r,e,t,n){return r instanceof Ns?(function(i,a,c,u){if(!Vc(i.precondition,a))return c;let l=i.value.clone(),B=AC(i.fieldTransforms,u,a);return l.setAll(B),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof Gn?(function(i,a,c,u){if(!Vc(i.precondition,a))return c;let l=AC(i.fieldTransforms,u,a),B=a.data;return B.setAll(TE(i)),B.setAll(l),a.convertToFoundDocument(a.version,B).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,c){return Vc(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(r,e,t)}function yI(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=yE(n.transform,s||null);i!=null&&(t===null&&(t=Ot.empty()),t.set(n.field,i))}return t||null}function TC(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Di(n,s,(i,a)=>CI(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Ns=class extends Fi{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},Gn=class extends Fi{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function TE(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function bC(r,e,t){let n=new Map;te(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,c=e.data.field(i.field);n.set(i.field,mI(a,c,t[s]))}return n}function AC(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,gI(i,a,e))}return n}var Lr=class extends Fi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Kc=class extends Fi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Os=class{constructor(e,t){this.position=e,this.inclusive=t}};function vC(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=ae.comparator(ae.fromName(a.referenceValue),t.key):n=zt(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function SC(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!gn(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{},Ye=class r extends zc{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Jh(e,t,n):t==="array-contains"?new $h(e,n):t==="in"?new Yh(e,n):t==="not-in"?new Xh(e,n):t==="array-contains-any"?new Zh(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Wh(e,n):new Qh(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(zt(t,this.value)):t!==null&&rt(this.value)===rt(t)&&this.matchesComparison(zt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Cn=class r extends zc{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return bE(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function bE(r){return r.op==="and"}function AE(r){return _I(r)&&bE(r)}function _I(r){for(let e of r.filters)if(e instanceof Cn)return!1;return!0}function zh(r){if(r instanceof Ye)return r.field.canonicalString()+r.op.toString()+Pi(r.value);if(AE(r))return r.filters.map(e=>zh(e)).join(",");{let e=r.filters.map(t=>zh(t)).join(",");return`${r.op}(${e})`}}function vE(r,e){return r instanceof Ye?(function(n,s){return s instanceof Ye&&n.op===s.op&&n.field.isEqual(s.field)&&gn(n.value,s.value)})(r,e):r instanceof Cn?(function(n,s){return s instanceof Cn&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,c)=>i&&vE(a,s.filters[c]),!0):!1})(r,e):void ie(19439)}function SE(r){return r instanceof Ye?(function(t){return`${t.field.canonicalString()} ${t.op} ${Pi(t.value)}`})(r):r instanceof Cn?(function(t){return t.op.toString()+" {"+t.getFilters().map(SE).join(" ,")+"}"})(r):"Filter"}var Jh=class extends Ye{constructor(e,t,n){super(e,t,n),this.key=ae.fromName(n.referenceValue)}matches(e){let t=ae.comparator(e.key,this.key);return this.matchesComparison(t)}},Wh=class extends Ye{constructor(e,t){super(e,"in",t),this.keys=RE("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Qh=class extends Ye{constructor(e,t){super(e,"not-in",t),this.keys=RE("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function RE(r,e){return(e.arrayValue?.values||[]).map(t=>ae.fromName(t.referenceValue))}var $h=class extends Ye{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ni(t)&&qa(t.arrayValue,this.value)}},Yh=class extends Ye{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&qa(this.value.arrayValue,t)}},Xh=class extends Ye{constructor(e,t){super(e,"not-in",t)}matches(e){if(qa(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!qa(this.value.arrayValue,t)}},Zh=class extends Ye{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ni(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>qa(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function wI(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var le=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new qe(0,0))}static max(){return new r(new qe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sn=class r{constructor(e,t,n,s,i,a,c){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new r(e,0,le.min(),le.min(),le.min(),Ot.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,le.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,le.min(),le.min(),Ot.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,le.min(),le.min(),Ot.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ot.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ot.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=-1,Jc=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};Jc.UNKNOWN_ID=-1;function DI(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=le.fromTimestamp(n===1e9?new qe(t+1,0):new qe(t,n));return new ks(s,ae.empty(),e)}function II(r){return new ks(r.readTime,r.key,Ja)}var ks=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(le.min(),ae.empty(),Ja)}static max(){return new r(le.max(),ae.empty(),Ja)}};function TI(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=ae.comparator(r.documentKey,e.documentKey),t!==0?t:me(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eB=class{constructor(e,t=null,n=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Me=null}};function RC(r,e=null,t=[],n=[],s=null,i=null,a=null){return new eB(r,e,t,n,s,i,a)}function PE(r){let e=Be(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>zh(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),yo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Pi(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Pi(n)).join(",")),e.Me=t}return e.Me}function NE(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!wI(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!vE(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!SC(r.startAt,e.startAt)&&SC(r.endAt,e.endAt)}function Cs(r){return!!r.isCorePipeline}function OE(r){return!!r.path&&ae.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=class{constructor(e,t=null,n=[],s=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function bI(r,e,t,n,s,i,a,c){return new Mr(r,e,t,n,s,i,a,c)}function wo(r){return new Mr(r)}function PC(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function AI(r){return ae.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Mf(r){return r.collectionGroup!==null}function yi(r){let e=Be(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new lt(jt.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Vr(i,n))}),t.has(jt.keyField().canonicalString())||e.Ne.push(new Vr(jt.keyField(),n))}return e.Ne}function Mn(r){let e=Be(r);return e.Be||(e.Be=vI(e,yi(r))),e.Be}function vI(r,e){if(r.limitType==="F")return RC(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Vr(s.field,i)});let t=r.endAt?new Os(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Os(r.startAt.position,r.startAt.inclusive):null;return RC(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Lu(r,e){let t=r.filters.concat([e]);return new Mr(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function kE(r,e){let t=r.explicitOrderBy.concat([e]);return new Mr(r.path,r.collectionGroup,t,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)}function Wa(r,e,t){return new Mr(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function SI(r,e){return NE(Mn(r),Mn(e))&&r.limitType===e.limitType}function ka(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>SE(s)).join(", ")}]`),yo(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Pi(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Pi(s)).join(",")),`Target(${n})`})(Mn(r))}; limitType=${r.limitType})`}function Vu(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):ae.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of yi(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,c,u){let l=vC(a,c,u);return a.inclusive?l<=0:l<0})(n.startAt,yi(n),s)||n.endAt&&!(function(a,c,u){let l=vC(a,c,u);return a.inclusive?l>=0:l>0})(n.endAt,yi(n),s))})(r,e)}function Gf(r){return(e,t)=>{let n=!1;for(let s of yi(r)){let i=RI(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function RI(r,e,t){let n=r.field.isKeyField()?ae.comparator(e.key,t.key):(function(i,a,c){let u=a.data.field(i),l=c.data.field(i);return u!==null&&l!==null?zt(u,l):ie(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ie(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tB=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tt,Ie;function xE(r){switch(r){case L.OK:return ie(64938);case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0;default:return ie(15467,{code:r})}}function FE(r){if(r===void 0)return ur("GRPC error has no .code"),L.UNKNOWN;switch(r){case tt.OK:return L.OK;case tt.CANCELLED:return L.CANCELLED;case tt.UNKNOWN:return L.UNKNOWN;case tt.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case tt.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case tt.INTERNAL:return L.INTERNAL;case tt.UNAVAILABLE:return L.UNAVAILABLE;case tt.UNAUTHENTICATED:return L.UNAUTHENTICATED;case tt.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case tt.NOT_FOUND:return L.NOT_FOUND;case tt.ALREADY_EXISTS:return L.ALREADY_EXISTS;case tt.PERMISSION_DENIED:return L.PERMISSION_DENIED;case tt.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case tt.ABORTED:return L.ABORTED;case tt.OUT_OF_RANGE:return L.OUT_OF_RANGE;case tt.UNIMPLEMENTED:return L.UNIMPLEMENTED;case tt.DATA_LOSS:return L.DATA_LOSS;default:return ie(39323,{code:r})}}(Ie=tt||(tt={}))[Ie.OK=0]="OK",Ie[Ie.CANCELLED=1]="CANCELLED",Ie[Ie.UNKNOWN=2]="UNKNOWN",Ie[Ie.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ie[Ie.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ie[Ie.NOT_FOUND=5]="NOT_FOUND",Ie[Ie.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ie[Ie.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ie[Ie.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ie[Ie.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ie[Ie.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ie[Ie.ABORTED=10]="ABORTED",Ie[Ie.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ie[Ie.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ie[Ie.INTERNAL=13]="INTERNAL",Ie[Ie.UNAVAILABLE=14]="UNAVAILABLE",Ie[Ie.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Wr(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return nE(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PI=new je(ae.comparator);function qt(){return PI}var LE=new je(ae.comparator);function fi(...r){let e=LE;for(let t of r)e=e.insert(t.key,t);return e}function VE(r){let e=LE;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Or(){return xa()}function ME(){return xa()}function xa(){return new dr(r=>r.toString(),(r,e)=>r.isEqual(e))}var NI=new je(ae.comparator),OI=new lt(ae.comparator);function Ee(...r){let e=OI;for(let t of r)e=e.add(t);return e}var kI=new lt(me);function xI(){return kI}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FI=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LI(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VI=new er([4294967295,4294967295],0);function NC(r){let e=LI().encode(r),t=new Bh;return t.update(e),new Uint8Array(t.digest())}function OC(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new er([t,n],0),new er([s,i],0)]}var nB=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Es(`Invalid padding: ${t}`);if(n<0)throw new Es(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Es(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Es(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=er.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(er.fromNumber(n)));return s.compare(VI)===1&&(s=new er([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=NC(e),[n,s]=OC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(c=>a.insert(c)),a}insert(e){if(this.$e===0)return;let t=NC(e),[n,s]=OC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Es=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qa=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,$a.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(le.min(),s,new je(me),qt(),qt(),Ee())}},$a=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Ee(),Ee(),Ee())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _i=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},Wc=class{constructor(e,t){this.targetId=e,this.Ge=t}},Qc=class{constructor(e,t,n=Me.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},$c=class{constructor(e){this.targetId=e,this.je=0,this.ze=kC(),this.He=Me.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=Ee(),t=Ee(),n=Ee();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ie(38017,{changeType:i})}}),new $a(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=kC()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,te(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},Sa="WatchChangeAggregator",rB=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=qt(),this.Et=Oc(),this.ht=qt(),this.Tt=Oc(),this.Pt=new je(me)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ie(56790,{state:e.state})}else X(Sa,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Cs(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:OE(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new ae(Cs(i)?be.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,sn.newNoDocument(a,le.min()))}else te(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let c=this.St(e),u=c?this.xt(c,e,a):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}FI?.o((function(B,d,g,C,p){let S={localCacheCount:B,existenceFilterCount:d.count,databaseId:g.database,projectId:g.projectId},P=d.unchangedNames;return P&&(S.bloomFilter={applied:p===0,hashCount:P?.hashCount??0,bitmapLength:P?.bits?.bitmap?.length??0,padding:P?.bits?.padding??0,mightContain:F=>C?.mightContain(F)??!1}),S})(a,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,c;try{a=wn(n).toUint8Array()}catch(u){if(u instanceof Hc)return pn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new nB(a,s,i)}catch(u){return pn(u instanceof Es?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let c=this.wt(a);if(c){if(i.current&&this.gt(c.target)){let u=Cs(c.target)?be.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ae(u);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,sn.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=Ee();this.Tt.forEach((i,a)=>{let c=!0;a.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Qa(e,t,this.Pt,this.lt,this.ht,n);return this.lt=qt(),this.Et=Oc(),this.ht=qt(),this.Tt=Oc(),this.Pt=new je(me),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void X(Sa,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Cs(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Cs(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):X(Sa,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(X(Sa,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new $c(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new lt(me),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new lt(me),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||X(Sa,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new $c(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Oc(){return new je(ae.comparator)}function kC(){return new je(ae.comparator)}var MI={asc:"ASCENDING",desc:"DESCENDING"},GI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},UI={and:"AND",or:"OR"},sB=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function iB(r,e){return r.useProto3Json||yo(e)?e:{value:e}}function Fa(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Uf(r){let e=lr(r);return new qe(e.seconds,e.nanos)}function aB(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Mc(r,e){return Fa(r,e.toTimestamp())}function nn(r){return te(!!r,49232),le.fromTimestamp(Uf(r))}function Hf(r,e){return oB(r,e).canonicalString()}function oB(r,e){let t=(function(s){return new be(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function GE(r){let e=be.fromString(r);return te(zE(e),10190,{key:e.toString()}),e}function Ya(r,e){return Hf(r.databaseId,e.path)}function La(r,e){let t=GE(e);if(t.get(1)!==r.databaseId.projectId)throw new z(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new z(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new ae(HE(t))}function UE(r,e){return Hf(r.databaseId,e)}function HI(r){let e=GE(r);return e.length===4?be.emptyPath():HE(e)}function cB(r){return new be(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function HE(r){return te(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function xC(r,e,t){return{name:Ya(r,e),fields:t.value.mapValue.fields}}function qI(r,e){return"found"in e?(function(n,s){te(!!s.found,43571),s.found.name,s.found.updateTime;let i=La(n,s.found.name),a=nn(s.found.updateTime),c=s.found.createTime?nn(s.found.createTime):le.min(),u=new Ot({mapValue:{fields:s.found.fields}});return sn.newFoundDocument(i,a,c,u)})(r,e):"missing"in e?(function(n,s){te(!!s.missing,3894),te(!!s.readTime,22933);let i=La(n,s.missing),a=nn(s.readTime);return sn.newNoDocument(i,a)})(r,e):ie(7234,{result:e})}function jI(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ie(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(te(B===void 0||typeof B=="string",58123),Me.fromBase64String(B||"")):(te(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),Me.fromUint8Array(B||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(l){let B=l.code===void 0?L.UNKNOWN:FE(l.code);return new z(B,l.message||"")})(a);t=new Qc(n,s,i,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=La(r,n.document.name),i=nn(n.document.updateTime),a=n.document.createTime?nn(n.document.createTime):le.min(),c=new Ot({mapValue:{fields:n.document.fields}}),u=sn.newFoundDocument(s,i,a,c),l=n.targetIds||[],B=n.removedTargetIds||[];t=new _i(l,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=La(r,n.document),i=n.readTime?nn(n.readTime):le.min(),a=sn.newNoDocument(s,i),c=n.removedTargetIds||[];t=new _i([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=La(r,n.document),i=n.removedTargetIds||[];t=new _i([],i,s,null)}else{if(!("filter"in e))return ie(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new tB(s,i),c=n.targetId;t=new Wc(c,a)}}return t}function qE(r,e){let t;if(e instanceof Ns)t={update:xC(r,e.key,e.value)};else if(e instanceof Lr)t={delete:Ya(r,e.key)};else if(e instanceof Gn)t={update:xC(r,e.key,e.data),updateMask:eT(e.fieldMask)};else{if(!(e instanceof Kc))return ie(16599,{Lt:e.type});t={verify:Ya(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let c=a.transform;if(c instanceof vs)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ss)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Rs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Ps)return{fieldPath:a.field.canonicalString(),increment:c.De};if(c instanceof ki)return{fieldPath:a.field.canonicalString(),minimum:c.De};if(c instanceof xi)return{fieldPath:a.field.canonicalString(),maximum:c.De};throw ie(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Mc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ie(27497)})(r,e.precondition)),t}function KI(r,e){return r&&r.length>0?(te(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?nn(s.updateTime):nn(i);return a.isEqual(le.min())&&(a=nn(i)),new Kh(a,s.transformResults||[])})(t,e))):[]}function zI(r,e){return{documents:[UE(r,e.path)]}}function JI(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=UE(r,s);let i=(function(l){if(l.length!==0)return KE(Cn.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(B=>(function(g){return{field:pi(g.field),direction:YI(g.dir)}})(B))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=iB(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function WI(r){let e=HI(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){te(n===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(d){let g=jE(d);return g instanceof Cn&&AE(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(g=>(function(p){return new Vr(gi(p.field),(function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(g))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let g;return g=typeof d=="object"?d.value:d,yo(g)?null:g})(t.limit));let u=null;t.startAt&&(u=(function(d){let g=!!d.before,C=d.values||[];return new Os(C,g)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let g=!d.before,C=d.values||[];return new Os(C,g)})(t.endAt)),bI(e,s,a,i,c,"F",u,l)}function QI(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function $I(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function jE(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=gi(t.unaryFilter.field);return Ye.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=gi(t.unaryFilter.field);return Ye.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=gi(t.unaryFilter.field);return Ye.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=gi(t.unaryFilter.field);return Ye.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Ye.create(gi(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Cn.create(t.compositeFilter.filters.map(n=>jE(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(r):ie(30097,{filter:r})}function YI(r){return MI[r]}function XI(r){return GI[r]}function ZI(r){return UI[r]}function pi(r){return{fieldPath:r.canonicalString()}}function gi(r){return jt.fromServerFormat(r.fieldPath)}function KE(r){return r instanceof Ye?(function(t){if(t.op==="=="){if(_t(t.value))return{unaryFilter:{field:pi(t.field),op:"IS_NAN"}};if(tn(t.value))return{unaryFilter:{field:pi(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(_t(t.value))return{unaryFilter:{field:pi(t.field),op:"IS_NOT_NAN"}};if(tn(t.value))return{unaryFilter:{field:pi(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:pi(t.field),op:XI(t.op),value:t.value}}})(r):r instanceof Cn?(function(t){let n=t.getFilters().map(s=>KE(s));return n.length===1?n[0]:{compositeFilter:{op:ZI(t.op),filters:n}}})(r):ie(54877,{filter:r})}function eT(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function zE(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function JE(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Xa(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function Yc(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mu(r){return new sB(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Li=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vi=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new z(L.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Me.fromBase64String(e),t)}catch(n){throw new z(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Me.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Co(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Dn._jsonSchemaVersion="firestore/bytes/1.0",Dn._jsonSchema={type:Xe("string",Dn._jsonSchemaVersion),bytes:Xe("string"),subtype:{...Xe("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mi=class{constructor(e){this.stringValue=e,this.value=Ne.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new jt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function WE(){return new Gr(Ii)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xs=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(Co(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};ir._jsonSchemaVersion="firestore/geoPoint/1.0",ir._jsonSchema={type:Xe("string",ir._jsonSchemaVersion),latitude:Xe("number"),longitude:Xe("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fs=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Fs.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ls=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};Ls.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Et.UNAUTHENTICATED=new Et(null),Et.GOOGLE_CREDENTIALS=new Et("google-credentials-uid"),Et.FIRST_PARTY=new Et("first-party-uid"),Et.MOCK_USER=new Et("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var In=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xc=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Zc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Et.UNAUTHENTICATED))}shutdown(){}},uB=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},eu=class{constructor(e){this.Qt=e,this.currentUser=Et.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.Kt===void 0,42304);let n=this.qt,s=u=>this.qt!==n?(n=this.qt,t(u)):Promise.resolve(),i=new In;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new In,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{X("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(X("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new In)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(X("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(te(typeof n.accessToken=="string",31837,{Gt:n}),new Xc(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{jt:e}),new Et(e)}},lB=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Et.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},hB=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new lB(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Et.FIRST_PARTY))}shutdown(){}invalidateToken(){}},tu=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},nu=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Zt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){te(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return X("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,X("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{X("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):X("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new tu(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new tu(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function QE(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var BB=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FC="ConnectivityMonitor",ru=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){X(FC,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){X(FC,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kc=null;function dB(){return kc===null?kc=(function(){return 268435456+Math.round(2147483648*Math.random())})():kc++,"0x"+kc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oh="RestConnection",tT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},fB=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===qc?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=dB(),c=this.An(e,t.toUriEncodedString());X(Oh,`Sending RPC '${e}' ${a}:`,c,n);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),B=ai(l);return this.dn(e,c,u,n,B).then(d=>(X(Oh,`Received RPC '${e}' ${a}: `,d),d),d=>{throw pn(Oh,`RPC '${e}' ${a} failed with error: `,d,"url: ",c,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Yi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=tT[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pB=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt="WebChannelConnection",Ra=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},su=class r extends fB{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=gh();Ra(e,ph.STAT_EVENT,t=>{t.stat===_c.PROXY?X(Pt,"STAT_EVENT: detected buffering proxy"):t.stat===_c.NOPROXY&&X(Pt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=dB();return new Promise((c,u)=>{let l=new dh;l.setWithCredentials(!0),l.listenOnce(fh.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Da.NO_ERROR:let d=l.getResponseJson();X(Pt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),c(d);break;case Da.TIMEOUT:X(Pt,`RPC '${e}' ${a} timed out`),u(new z(L.DEADLINE_EXCEEDED,"Request time out"));break;case Da.HTTP_ERROR:let g=l.getStatus();if(X(Pt,`RPC '${e}' ${a} failed with status:`,g,"response text:",l.getResponseText()),g>0){let C=l.getResponseJson();Array.isArray(C)&&(C=C[0]);let p=C?.error;if(p&&p.status&&p.message){let S=(function(F){let K=F.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(K)>=0?K:L.UNKNOWN})(p.status);u(new z(S,p.message))}else u(new z(L.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new z(L.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{X(Pt,`RPC '${e}' ${a} completed.`)}});let B=JSON.stringify(s);X(Pt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",B,n,15)})}kn(e,t,n){let s=dB(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,n),c.encodeInitMessageHeaders=!0;let l=i.join("");X(Pt,`Creating RPC '${e}' stream ${s}: ${l}`,c);let B=a.createWebChannel(l,c);this.Qn(B);let d=!1,g=!1,C=new pB({mn:p=>{g?X(Pt,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(X(Pt,`Opening RPC '${e}' stream ${s} transport.`),B.open(),d=!0),X(Pt,`RPC '${e}' stream ${s} sending:`,p),B.send(p))},pn:()=>B.close()});return Ra(B,ci.EventType.OPEN,()=>{g||(X(Pt,`RPC '${e}' stream ${s} transport opened.`),C.Dn())}),Ra(B,ci.EventType.CLOSE,()=>{g||(g=!0,X(Pt,`RPC '${e}' stream ${s} transport closed`),C.Fn(),this.qn(B))}),Ra(B,ci.EventType.ERROR,p=>{g||(g=!0,pn(Pt,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),C.Fn(new z(L.UNAVAILABLE,"The operation could not be completed")))}),Ra(B,ci.EventType.MESSAGE,p=>{if(!g){let S=p.data[0];te(!!S,16349);let P=S,F=P?.error||P[0]?.error;if(F){X(Pt,`RPC '${e}' stream ${s} received error:`,F);let K=F.status,j=(function(Q){let T=tt[Q];if(T!==void 0)return FE(T)})(K),Z=F.message;K==="NOT_FOUND"&&Z.includes("database")&&Z.includes("does not exist")&&Z.includes(this.databaseId.database)&&pn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),j===void 0&&(j=L.INTERNAL,Z="Unknown error status: "+K+" with message "+F.message),g=!0,C.Fn(new z(j,Z)),B.close()}else X(Pt,`RPC '${e}' stream ${s} received:`,S),C.On(S)}}),r.Nn(),setTimeout(()=>{C.Cn()},0),C}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return mh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nT(r){return new su(r)}su.Bn=!1;var Za=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&X("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LC="PersistentStream",iu=class{constructor(e,t,n,s,i,a,c,u){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Za(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(ur(t.toString()),ur("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new z(L.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return X(LC,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(X(LC,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},gB=class extends iu{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=jI(this.serializer,e),n=(function(i){if(!("targetChange"in i))return le.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?le.min():a.readTime?nn(a.readTime):le.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=cB(this.serializer),t.addTarget=(function(i,a){let c,u=a.target;if(c=Cs(u)?{pipelineQuery:$I(i,u)}:OE(u)?{documents:zI(i,u)}:{query:JI(i,u).$t},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=aB(i,a.resumeToken);let l=iB(i,a.expectedCount);l!==null&&(c.expectedCount=l)}else if(a.snapshotVersion.compareTo(le.min())>0){c.readTime=Fa(i,a.snapshotVersion.toTimestamp());let l=iB(i,a.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let n=QI(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=cB(this.serializer),t.removeTarget=e,this.Pr(t)}},mB=class extends iu{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=KI(e.writeResults,e.commitTime),n=nn(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=cB(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>qE(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CB=class{},EB=class extends CB{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new z(L.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,oB(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(L.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.fn(e,oB(t,n),s,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new z(L.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function rT(r,e,t,n){return new EB(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sT="ComponentProvider",VC=new Map;function iT(r,e,t,n,s){return new Mh(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,QE(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MC={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},$E=41943040,dn=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};dn.DEFAULT_COLLECTION_PERCENTILE=10,dn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,dn.DEFAULT=new dn($E,dn.DEFAULT_COLLECTION_PERCENTILE,dn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),dn.DISABLED=new dn(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ui=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Ui.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aT="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",yB=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xi(r){if(r.code!==L.FAILED_PRECONDITION||r.message!==aT)throw r;X("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(c=>{++s,c.next(()=>{++i,a&&i===s&&t()},u=>n(u))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(B=>{a[l]=B,++c,c===i&&n(a)},B=>s(B))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oT(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Zi(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GC="LruGarbageCollector",cT=1048576;function UC([r,e],[t,n]){let s=me(r,t);return s===0?me(e,n):s}var _B=class{constructor(e){this.ui=e,this.buffer=new lt(UC),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();UC(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},wB=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){X(GC,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Zi(t)?X(GC,"Ignoring IndexedDB error during garbage collection: ",t):await Xi(t)}await this.Ti(3e5)})}},DB=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return q.resolve(Ui.Lr);let n=new _B(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(X("LruGarbageCollector","Garbage collection skipped; disabled"),q.resolve(MC)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(X("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),MC):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,c,u,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(X("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,c=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),Bi()<=Ce.DEBUG&&X("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-B}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-B}ms`),q.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function uT(r,e){return new DB(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YE="firestore.googleapis.com",HC=!0,au=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new z(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=YE,this.ssl=HC}else this.host=e.host,this.ssl=e.ssl??HC;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=$E;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<cT)throw new z(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(sE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=QE(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new z(L.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new z(L.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let c of i)if(n[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},Gu=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new au({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new au(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Zc;switch(n.type){case"firstParty":return new hB(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new z(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=VC.get(t);n&&(X(sT,"Removing Datastore"),VC.delete(t),n.terminate())})(this),Promise.resolve()}};function XE(r,e,t,n={}){r=Jt(r,Gu);let s=ai(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},c=`${e}:${t}`;s&&Wl(`https://${c}`),i.host!==YE&&i.host!==c&&pn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:n};if(!Xn(u,a)&&(r._setSettings(u),n.mockUserToken)){let l,B;if(typeof n.mockUserToken=="string")l=n.mockUserToken,B=Et.MOCK_USER;else{l=Wg(n.mockUserToken,r._app?.options.projectId);let d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new z(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new Et(d)}r._authCredentials=new uB(new Xc(l,B))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fr=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},We=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ar(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Co(t,r._jsonSchema))return new r(e,n||null,new ae(be.fromString(t.referencePath)))}};We._jsonSchemaVersion="firestore/documentReference/1.0",We._jsonSchema={type:Xe("string",We._jsonSchemaVersion),referencePath:Xe("string")};var ar=class r extends fr{constructor(e,t,n){super(e,t,wo(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new We(this.firestore,null,new ae(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function $r(r,e,...t){if(r=He(r),rE("collection","path",e),r instanceof Gu){let n=be.fromString(e,...t);return pC(n),new ar(r,null,n)}{if(!(r instanceof We||r instanceof ar))throw new z(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return pC(n),new ar(r.firestore,null,n)}}function wt(r,e,...t){if(r=He(r),arguments.length===1&&(e=wi.newId()),rE("doc","path",e),r instanceof Gu){let n=be.fromString(e,...t);return fC(n),new We(r,null,new ae(n))}{if(!(r instanceof We||r instanceof ar))throw new z(L.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(be.fromString(e,...t));return fC(n),new We(r.firestore,r instanceof ar?r.converter:null,new ae(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Co(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new z(L.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};rn._jsonSchemaVersion="firestore/vectorValue/1.0",rn._jsonSchema={type:Xe("string",rn._jsonSchemaVersion),vectorValues:Xe("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lT=/^__.*__$/,IB=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ns(e,this.data,t,this.fieldTransforms)}},ou=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ZE(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{dataSource:r})}}var TB=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return uu(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(ZE(this.dataSource)&&lT.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},bB=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Mu(e)}createContext(e,t,n,s=!1){return new TB({dataSource:e,methodName:t,targetDoc:n,path:jt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Do(r){let e=r._freezeSettings(),t=Mu(r._databaseId);return new bB(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Uu(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Kf("Data must be an object, but it was:",a,n);let c=ty(n,a),u,l;if(i.merge)u=new fn(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let B=[];for(let d of i.mergeFields){let g=pr(e,d,t);if(!a.contains(g))throw new z(L.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);sy(B,g)||B.push(g)}u=new fn(B),l=a.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=a.fieldTransforms;return new IB(new Ot(c),u,l)}var cu=class r extends xs{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};var AB=class r extends xs{_toFieldTransform(e){return new jh(e.path,new vs)}isEqual(e){return e instanceof r}};function qf(r,e,t,n){let s=r.createContext(1,e,t);Kf("Data must be an object, but it was:",s,n);let i=[],a=Ot.empty();Wr(n,(u,l)=>{let B=zf(e,u,t);l=He(l);let d=s.childContextForFieldPath(B);if(l instanceof cu)i.push(B);else{let g=Ur(l,d);g!=null&&(i.push(B),a.set(B,g))}});let c=new fn(i);return new ou(a,c,s.fieldTransforms)}function jf(r,e,t,n,s,i){let a=r.createContext(1,e,t),c=[pr(e,n,t)],u=[s];if(i.length%2!=0)throw new z(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(pr(e,i[g])),u.push(i[g+1]);let l=[],B=Ot.empty();for(let g=c.length-1;g>=0;--g)if(!sy(l,c[g])){let C=c[g],p=u[g];p=He(p);let S=a.childContextForFieldPath(C);if(p instanceof cu)l.push(C);else{let P=Ur(p,S);P!=null&&(l.push(C),B.set(C,P))}}let d=new fn(l);return new ou(B,d,a.fieldTransforms)}function ey(r,e,t,n=!1){return Ur(t,r.createContext(n?4:3,e))}function Ur(r,e,t){if(ry(r=He(r)))return Kf("Unsupported field value:",e,r),ty(r,e);if(r instanceof xs)return(function(s,i){if(!ZE(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],c=0;for(let u of s){let l=Ur(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),c++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=He(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Fu(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=qe.fromDate(s);return{timestampValue:Fa(i.serializer,c)}}if(s instanceof qe){let c=new qe(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Fa(i.serializer,c)}}if(ny(s)){let c=qe.fromInstant(s),u=new qe(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:Fa(i.serializer,u)}}if(s instanceof ir)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Dn)return s.subtype===0?{bytesValue:aB(i.serializer,s._byteString)}:(function(u,l){let B=l.toUint8Array(),d=new Uint8Array(B.length+1);return d[0]=l.subtype,d.set(B,1),{mapValue:{fields:{[Si]:{bytesValue:aB(u,Me.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof We){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:Hf(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof rn)return(function(u,l){let B=u instanceof rn?u.toArray():u;return{mapValue:{fields:{[ku]:{stringValue:xu},[bs]:{arrayValue:{values:B.map(g=>{if(typeof g!="number")throw l.createError("VectorValues must only contain numeric values.");return Vf(l.serializer,g)})}}}}}})(s,i);if(s instanceof Hi)return(function(u){return{mapValue:{fields:{[xn]:{mapValue:{fields:{[Ai]:{stringValue:u.pattern},[vi]:{stringValue:u.options}}}}}}}})(s);if(s instanceof Li)return(function(u){return{mapValue:{fields:{[As]:{stringValue:u.value}}}}})(s);if(s instanceof Gi)return(function(u){return{mapValue:{fields:{[Qr]:Ei(u.value)}}}})(s);if(s instanceof Mi)return(function(u){return{mapValue:{fields:{[hr]:{stringValue:u.stringValue}}}}})(s);if(s instanceof Vi)return(function(u){return{mapValue:{fields:{[rr]:{mapValue:{fields:{[Ua]:Ei(u.seconds),[Ha]:Ei(u.increment)}}}}}}})(s);if(s instanceof Ls)return(function(){return{mapValue:{fields:{[xf]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Fs)return(function(){return{mapValue:{fields:{[_o]:{nullValue:"NULL_VALUE"}}}}})();if(JE(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${mo(s)}`)})(r,e)}function ty(r,e){let t={};return nE(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Wr(r,(n,s)=>{let i=Ur(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function ny(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function ry(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof qe||r instanceof ir||r instanceof Dn||r instanceof We||r instanceof xs||r instanceof rn||r instanceof Ls||r instanceof Fs||r instanceof Gi||r instanceof Mi||r instanceof Hi||r instanceof Li||r instanceof Vi||ny(r)||JE(r))}function Kf(r,e,t){if(!ry(t)||!go(t)){let n=mo(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function pr(r,e,t){if((e=He(e))instanceof Gr)return e._internalPath;if(typeof e=="string")return zf(r,e);throw uu("Field path arguments must be of type string or ",r,!1,void 0,t)}var hT=new RegExp("[~\\*/\\[\\]]");function zf(r,e,t){if(e.search(hT)>=0)throw uu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Gr(...e.split("."))._internalPath}catch{throw uu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function uu(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${n}`),a&&(u+=` in document ${s}`),u+=")"),new z(L.INVALID_ARGUMENT,c+r+u)}function sy(r,e){return r.some(t=>t.isEqual(e))}function BT(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Ot.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],c;i.nestedOptions&&go(a)?c={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(c=Ur(a,t)??void 0),c&&n.set(jt.fromServerFormat(i.serverName),c)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(tE(n,(a,c)=>[jt.fromServerFormat(c),a!==void 0?Ur(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dT(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!go(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function yn(){return new AB("serverTimestamp")}function iy(r){return new rn(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function W(r){let e;return r instanceof Un?r:(e=go(r)?gT(r):r instanceof Array?mT(r):ay(r,void 0),e)}function kh(r){if(r instanceof Un)return r;if(r instanceof rn)return eo(r);if(Array.isArray(r))return eo(iy(r));throw new Error("Unsupported value: "+typeof r)}function Hu(r){return hE(r)?fT(r):W(r)}var Un=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new V("add",[this,W(e)],"add")}asBoolean(){if(this instanceof Hr)return this;if(this instanceof qi)return new hu(this);if(this instanceof Vs)return new RB(this);if(this instanceof V)return new lu(this);throw new z("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new V("subtract",[this,W(e)],"subtract")}multiply(e){return new V("multiply",[this,W(e)],"multiply")}divide(e){return new V("divide",[this,W(e)],"divide")}mod(e){return new V("mod",[this,W(e)],"mod")}equal(e){return new V("equal",[this,W(e)],"equal").asBoolean()}notEqual(e){return new V("not_equal",[this,W(e)],"notEqual").asBoolean()}lessThan(e){return new V("less_than",[this,W(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new V("less_than_or_equal",[this,W(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new V("greater_than",[this,W(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new V("greater_than_or_equal",[this,W(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>W(s));return new V("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new V("array_contains",[this,W(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ys(e.map(W),"arrayContainsAll"):e;return new V("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ys(e.map(W),"arrayContainsAny"):e;return new V("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new V("array_reverse",[this])}arrayLength(){return new V("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ys(e.map(W),"equalAny"):e;return new V("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ys(e.map(W),"notEqualAny"):e;return new V("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new V("exists",[this],"exists").asBoolean()}charLength(){return new V("char_length",[this],"charLength")}like(e){return new V("like",[this,W(e)],"like").asBoolean()}regexContains(e){return new V("regex_contains",[this,W(e)],"regexContains").asBoolean()}regexFind(e){return new V("regex_find",[this,W(e)],"regexFind")}regexFindAll(e){return new V("regex_find_all",[this,W(e)],"regexFindAll")}regexMatch(e){return new V("regex_match",[this,W(e)],"regexMatch").asBoolean()}stringContains(e){return new V("string_contains",[this,W(e)],"stringContains").asBoolean()}startsWith(e){return new V("starts_with",[this,W(e)],"startsWith").asBoolean()}endsWith(e){return new V("ends_with",[this,W(e)],"endsWith").asBoolean()}toLower(){return new V("to_lower",[this],"toLower")}toUpper(){return new V("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(W(e)),new V("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(W(e)),new V("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(W(e)),new V("rtrim",t,"rtrim")}type(){return new V("type",[this])}isType(e){return new V("is_type",[this,eo(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(W);return new V("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new V("string_index_of",[this,W(e)],"stringIndexOf")}stringRepeat(e){return new V("string_repeat",[this,W(e)],"stringRepeat")}stringReplaceAll(e,t){return new V("string_replace_all",[this,W(e),W(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new V("string_replace_one",[this,W(e),W(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(W);return new V("concat",[this,...n],"concat")}reverse(){return new V("reverse",[this],"reverse")}arrayFilter(e,t){return new V("array_filter",[this,W(e),t],"arrayFilter")}arrayTransform(e,t){return new V("array_transform",[this,W(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new V("array_transform",[this,W(e),W(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,W(e)];return t!==void 0&&n.push(W(t)),new V("array_slice",n,"arraySlice")}arrayFirst(){return new V("array_first",[this],"arrayFirst")}arrayFirstN(e){return new V("array_first_n",[this,W(e)],"arrayFirstN")}arrayLast(){return new V("array_last",[this],"arrayLast")}arrayLastN(e){return new V("array_last_n",[this,W(e)],"arrayLastN")}arrayMaximum(){return new V("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new V("maximum_n",[this,W(e)],"arrayMaximumN")}arrayMinimum(){return new V("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new V("minimum_n",[this,W(e)],"arrayMinimumN")}arrayIndexOf(e){return new V("array_index_of",[this,W(e),W("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new V("array_index_of",[this,W(e),W("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new V("array_index_of_all",[this,W(e)],"arrayIndexOfAll")}byteLength(){return new V("byte_length",[this],"byteLength")}ceil(){return new V("ceil",[this])}floor(){return new V("floor",[this])}abs(){return new V("abs",[this])}exp(){return new V("exp",[this])}mapGet(e){return new V("map_get",[this,eo(e)],"mapGet")}mapSet(e,t,...n){let s=[this,W(e),W(t),...n.map(W)];return new V("map_set",s,"mapSet")}mapKeys(){return new V("map_keys",[this],"mapKeys")}mapValues(){return new V("map_values",[this],"mapValues")}mapEntries(){return new V("map_entries",[this],"mapEntries")}getField(e){return new V("get_field",[this,W(e)],"get_field")}count(){return en._create("count",[this],"count")}sum(){return en._create("sum",[this],"sum")}average(){return en._create("average",[this],"average")}minimum(){return en._create("minimum",[this],"minimum")}maximum(){return en._create("maximum",[this],"maximum")}first(){return en._create("first",[this],"first")}last(){return en._create("last",[this],"last")}arrayAgg(){return en._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return en._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return en._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new V("maximum",[this,...n.map(W)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new V("minimum",[this,...n.map(W)],"minimum")}vectorLength(){return new V("vector_length",[this],"vectorLength")}cosineDistance(e){return new V("cosine_distance",[this,kh(e)],"cosineDistance")}dotProduct(e){return new V("dot_product",[this,kh(e)],"dotProduct")}euclideanDistance(e){return new V("euclidean_distance",[this,kh(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new V("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new V("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new V("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new V("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new V("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new V("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new V("timestamp_add",[this,W(e),W(t)],"timestampAdd")}timestampSubtract(e,t){return new V("timestamp_subtract",[this,W(e),W(t)],"timestampSubtract")}timestampDiff(e,t){return new V("timestamp_diff",[this,Hu(e),W(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,W(e)];return t&&n.push(W(t)),new V("timestamp_extract",n,"timestampExtract")}documentId(){return new V("document_id",[this],"documentId")}parent(){return new V("parent",[this],"parent")}substring(e,t){let n=W(e);return new V("substring",t===void 0?[this,n]:[this,n,W(t)],"substring")}arrayGet(e){return new V("array_get",[this,W(e)],"arrayGet")}isError(){return new V("is_error",[this],"isError").asBoolean()}ifError(e){let t=new V("if_error",[this,W(e)],"ifError");return e instanceof Hr?t.asBoolean():t}isAbsent(){return new V("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new V("map_remove",[this,W(e)],"mapRemove")}mapMerge(e,...t){let n=W(e),s=t.map(W);return new V("map_merge",[this,n,...s],"mapMerge")}pow(e){return new V("pow",[this,W(e)])}trunc(e){return e===void 0?new V("trunc",[this]):new V("trunc",[this,W(e)],"trunc")}round(e){return e===void 0?new V("round",[this]):new V("round",[this,W(e)],"round")}collectionId(){return new V("collection_id",[this])}length(){return new V("length",[this])}ln(){return new V("ln",[this])}sqrt(){return new V("sqrt",[this])}stringReverse(){return new V("string_reverse",[this])}ifAbsent(e){return new V("if_absent",[this,W(e)],"ifAbsent")}ifNull(e){return new V("if_null",[this,W(e)],"ifNull")}coalesce(e,...t){return new V("coalesce",[this,W(e),...t.map(W)],"coalesce")}join(e){return new V("join",[this,W(e)],"join")}log10(){return new V("log10",[this])}arraySum(){return new V("sum",[this])}split(e){return new V("split",[this,W(e)])}timestampTruncate(e,t){let n=[this,W(e)];return t&&n.push(W(t)),new V("timestamp_trunc",n)}ascending(){return CT(this)}descending(){return ET(this)}as(e){return new SB(this,e,"as")}},en=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new vB(this,e,"as")}over(e){return new NB(this.name,this.params,new PB(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},vB=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},SB=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ys=class extends Un{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Vs=class extends Un{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new V("geo_distance",[this,W(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function fT(r){return pT(r,"field")}function pT(r,e){return new Vs(typeof r=="string"?Ii===r?WE()._internalPath:pr("field",r):r._internalPath,e)}var qi=class r extends Un{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return te(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,dT(this._protoValue)||(this._protoValue=Ur(this.value,e))}};function eo(r,e){return ay(r,"constant")}function ay(r,e){let t=new qi(r,e);return typeof r=="boolean"?new hu(t):t}var V=class extends Un{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new kt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Hr=class r extends Un{get _methodName(){return this._expr._methodName}countIf(){return en._create("count_if",[this],"countIf")}not(){return new V("not",[this],"not").asBoolean()}conditional(e,t){return new V("conditional",[this,e,t],"conditional")}ifError(e){let t=W(e),n=new V("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},lu=class extends Hr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},hu=class extends Hr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},RB=class extends Hr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function gT(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(eo(n)),t.push(W(s))}return new V("map",t,"map")}function mT(r){return(function(t,n){return new V("array",t.map(s=>W(s)),n)})(r,"array")}function CT(r){return new Bu(Hu(r),"ascending","ascending")}function ET(r){return new Bu(Hu(r),"descending","descending")}var Bu=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Yc(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function xh(r){return r instanceof Un}var PB=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Hu),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(xh(t.preceding)&&t.preceding._readUserData(e),xh(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=Yc(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Fu(e,t);if(hE(t))return Yc(t);if(xh(t))return t._toProto(e);throw new z("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},NB=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new OB(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},OB=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},du=class extends Gt{get _name(){return"add_fields"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Xa(e,this.fields)]}}_readUserData(e){super._readUserData(e),qr(this.fields,e)}};var fu=class extends Gt{get _name(){return"aggregate"}get _optionsUtil(){return new kt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Xa(e,this.accumulators),Xa(e,this.groups)]}}_readUserData(e){super._readUserData(e),qr(this.groups,e),qr(this.accumulators,e)}},pu=class extends Gt{get _name(){return"distinct"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Xa(e,this.groups)]}}_readUserData(e){super._readUserData(e),qr(this.groups,e)}},ji=class extends Gt{get _name(){return"collection"}get _optionsUtil(){return new kt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=yT(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ki=class extends Gt{get _name(){return"collection_group"}get _optionsUtil(){return new kt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var to=class extends Gt{get _name(){return"database"}get _optionsUtil(){return new kt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},no=class extends Gt{get _name(){return"documents"}get _optionsUtil(){return new kt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new z(L.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new z(L.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var ro=class extends Gt{get _name(){return"where"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),qr(this.condition,e)}};var Ms=class extends Gt{get _name(){return"limit"}get _optionsUtil(){return new kt({})}constructor(e,t){te(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Fu(e,this.limit)]}}},gu=class extends Gt{get _name(){return"offset"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Fu(e,this.offset)]}}},kB=class extends Gt{get _name(){return"select"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Xa(e,this.selections)]}}_readUserData(e){super._readUserData(e),qr(this.selections,e)}},so=class extends Gt{get _name(){return"sort"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),qr(this.orderings,e)}};var xB=class r extends Gt{get _name(){return"replace_with"}get _optionsUtil(){return new kt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Yc(r.Si)]}}_readUserData(e){super._readUserData(e),qr(this.map,e)}};xB.Si="full_replace";function yT(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function qr(r,e){return BT(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var Nt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return qu(this)}getPipelineCollectionGroup(){return Jf(this)}getPipelineCollectionId(){return _T(this)}getPipelineDocuments(){return FB(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==pu.name&&s._name!==fu.name||(n="keyless"),s._name===kB.name&&n==="exact"&&(n="augmented"),s._name===du.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return kr(this)}};function kr(r){let e=r.stages[0];return e instanceof ji||e instanceof Ki||e instanceof to||e instanceof no?e._name:"unknown"}function qu(r){if(kr(r)==="collection")return r.stages[0].gi}function Jf(r){if(kr(r)==="collection_group")return r.stages[0].collectionId}function _T(r){switch(kr(r)){case"collection":return be.fromString(qu(r)).lastSegment();case"collection_group":return Jf(r);default:return}}function FB(r){if(kr(r)==="documents")return r.stages[0].yi}var R=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Ri)}static newValue(e){return tn(e)?new r("NULL",Ri):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):Fn(e)?new r("INT",e):Ln(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Ni(e)?new r("ARRAY",e):Hh(e)?new r("VECTOR",e):_s(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Va(r){if(!r.Li())return r.value}function oy(r){return r instanceof Hr?r._expr:r}function ce(r){if((r=oy(r))instanceof Vs)return new LB(r);if(r instanceof qi)return new VB(r);if(r instanceof ys)return new MB(r);if(r instanceof V){if(r.name==="add")return new GB(r);if(r.name==="subtract")return new UB(r);if(r.name==="multiply")return new HB(r);if(r.name==="divide")return new qB(r);if(r.name==="mod")return new jB(r);if(r.name==="and")return new KB(r);if(r.name==="equal")return new sd(r);if(r.name==="not_equal")return new id(r);if(r.name==="less_than")return new ad(r);if(r.name==="less_than_or_equal")return new od(r);if(r.name==="greater_than")return new cd(r);if(r.name==="greater_than_or_equal")return new ud(r);if(r.name==="array_concat")return new ld(r);if(r.name==="array_reverse")return new hd(r);if(r.name==="array_contains")return new Bd(r);if(r.name==="array_contains_all")return new dd(r);if(r.name==="array_contains_any")return new fd(r);if(r.name==="array_length")return new pd(r);if(r.name==="array_element")return new gd(r);if(r.name==="equal_any")return new mu(r);if(r.name==="not_equal_any")return new WB(r);if(r.name==="is_nan")return new QB(r);if(r.name==="is_not_nan")return new $B(r);if(r.name==="is_null")return new YB(r);if(r.name==="is_not_null")return new XB(r);if(r.name==="is_error")return new ZB(r);if(r.name==="exists")return new ed(r);if(r.name==="not")return new zi(r);if(r.name==="or")return new zB(r);if(r.name==="xor")return new JB(r);if(r.name==="conditional")return new td(r);if(r.name==="maximum")return new nd(r);if(r.name==="minimum")return new rd(r);if(r.name==="reverse")return new md(r);if(r.name==="replace_first")return new Cd(r);if(r.name==="replace_all")return new Ed(r);if(r.name==="char_length")return new yd(r);if(r.name==="byte_length")return new _d(r);if(r.name==="like")return new wd(r);if(r.name==="regex_contains")return new Dd(r);if(r.name==="regex_match")return new Id(r);if(r.name==="string_contains")return new Td(r);if(r.name==="starts_with")return new bd(r);if(r.name==="ends_with")return new Ad(r);if(r.name==="to_lower")return new vd(r);if(r.name==="to_upper")return new Sd(r);if(r.name==="trim")return new Rd(r);if(r.name==="string_concat")return new Pd(r);if(r.name==="map_get")return new Nd(r);if(r.name==="cosine_distance")return new Od(r);if(r.name==="dot_product")return new kd(r);if(r.name==="euclidean_distance")return new xd(r);if(r.name==="vector_length")return new Fd(r);if(r.name==="unix_micros_to_timestamp")return new Ld(r);if(r.name==="timestamp_to_unix_micros")return new Gd(r);if(r.name==="unix_millis_to_timestamp")return new Vd(r);if(r.name==="timestamp_to_unix_millis")return new Ud(r);if(r.name==="unix_seconds_to_timestamp")return new Md(r);if(r.name==="timestamp_to_unix_seconds")return new Hd(r);if(r.name==="timestamp_add")return new qd(r);if(r.name==="timestamp_subtract")return new jd(r)}throw new Error(`Unknown Expr : ${r}`)}var LB=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Ii)return R.newValue({referenceValue:Ya(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return R.newValue({timestampValue:Mc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return R.newValue({timestampValue:Mc(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Ou(n)?R.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Mc(i.serializer,le.fromTimestamp(Ti(a)))};if(i.serverTimestampBehavior==="previous"){let c=Eo(a);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,n)):R.newValue(n):R.Ni()}},VB=class{constructor(e){this.expr=e}evaluate(e,t){return R.newValue(this.expr._getValue())}},MB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ce(s).evaluate(e,t));return n.some(s=>s.Li())?R.Mi():R.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function bt(r){return Ln(r)?Number(r.doubleValue):Number(r.integerValue)}function Hn(r){return BigInt(r.integerValue)}var wT=BigInt("0x7fffffffffffffff"),DT=-BigInt("0x8000000000000000"),Gs=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length>=2,24778);let n=ce(this.expr.params[0]).evaluate(e,t),s=ce(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let c=ce(a).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return R.Mi();if(e.$i()||t.$i())return R.Bi();let n=e.value,s=t.value;if(!Ln(n)&&!Fn(n)||!Ln(s)&&!Fn(s))return R.Mi();if(Ln(n)||Ln(s)){let i=this.ki(n,s);return i?R.newValue(i):R.Mi()}if(Fn(n)&&Fn(s)){let i=this.Qi(n,s);return i===void 0?R.Mi():typeof i=="number"?R.newValue({doubleValue:i}):i<DT||i>wT?R.Mi():R.newValue({integerValue:`${i}`})}return R.Mi()}};function gr(r,e){return rt(r)!==rt(e)?"TYPE_MISMATCH":_t(r)||_t(e)?"NOT_EQ":tn(r)&&tn(e)?"EQ":tn(r)||tn(e)?"NULL":Ni(r)&&Ni(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let c=n.values[a],u=s.values[a];switch(gr(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ie(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):Hh(r)&&Hh(e)||_s(r)&&_s(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(Ts(i)!==Ts(a))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(a[u]===void 0)return"NOT_EQ";switch(gr(i[u],a[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return gn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var GB=class extends Gs{Qi(e,t){return Hn(e)+Hn(t)}ki(e,t){return{doubleValue:bt(e)+bt(t)}}},UB=class extends Gs{constructor(e){super(e),this.expr=e}Qi(e,t){return Hn(e)-Hn(t)}ki(e,t){return{doubleValue:bt(e)-bt(t)}}},HB=class extends Gs{constructor(e){super(e),this.expr=e}Qi(e,t){return Hn(e)*Hn(t)}ki(e,t){return{doubleValue:bt(e)*bt(t)}}},qB=class extends Gs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Hn(t);if(n!==BigInt(0))return Hn(e)/n}ki(e,t){let n=bt(t);return n===0?{doubleValue:bi(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:bt(e)/n}}},jB=class extends Gs{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Hn(t);if(n!==BigInt(0))return Hn(e)%n}ki(e,t){let n=bt(t);if(n!==0)return{doubleValue:bt(e)%n}}},KB=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return R.newValue(yt);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(Kt)}},zi=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,9634);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return R.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return R.Bi();default:return R.Mi()}}},zB=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return R.newValue(Kt);break;case"NULL":s=!0;break;default:n=!0}}return n?R.Mi():s?R.Bi():R.newValue(yt)}},JB=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ce(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return R.Mi()}}return s?R.Bi():R.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},mu=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,55094);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();for(let a of i.value?.arrayValue?.values??[])switch(tn(s.value)&&tn(a)?"EQ":gr(s.value,a)){case"EQ":return R.newValue(Kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(44608,{value:s.value,candidate:a})}return n?R.Bi():R.newValue(yt)}},WB=class{constructor(e){this.expr=e}evaluate(e,t){return new zi(new V("not",[new V("equal_any",this.expr.params)])).evaluate(e,t)}},QB=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,23322);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return R.newValue(yt);case"DOUBLE":return R.newValue({booleanValue:isNaN(bt(n.value))});case"NULL":return R.Bi();default:return R.Mi()}}},$B=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,50406),new zi(new V("not",[new V("is_nan",this.expr.params)])).evaluate(e,t)}},YB=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,23123),ce(this.expr.params[0]).evaluate(e,t).type){case"NULL":return R.newValue(Kt);case"UNSET":case"ERROR":return R.Mi();default:return R.newValue(yt)}}},XB=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,23167),new zi(new V("not",[new V("is_null",this.expr.params)])).evaluate(e,t)}},ZB=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,5228),ce(this.expr.params[0]).evaluate(e,t).type==="ERROR"?R.newValue(Kt):R.newValue(yt)}},ed=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,6877),ce(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return R.Mi();case"UNSET":return R.newValue(yt);default:return R.newValue(Kt)}}},td=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,11706);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ce(this.expr.params[1]).evaluate(e,t):ce(this.expr.params[2]).evaluate(e,t);case"NULL":return ce(this.expr.params[2]).evaluate(e,t);default:return R.Mi()}}},nd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ce(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||zt(i.value,s.value)>0?i:s}return s===void 0?R.Bi():s}},rd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ce(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||zt(i.value,s.value)<0?i:s}return s===void 0?R.Bi():s}},jr=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return R.Mi()}let s=ce(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return R.Mi()}return this.Wi(n,s)}},sd=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return R.newValue(Kt);if(e.$i()||t.$i()||_t(e.value)||_t(t.value)||rt(e.value)!==rt(t.value))return R.newValue(yt);switch(gr(e.value,t.value)){case"EQ":return R.newValue(Kt);case"NOT_EQ":return R.newValue(yt);case"NULL":return R.Bi();default:ie(44615,{left:e,right:t})}}},id=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(gr(e.value,t.value)){case"EQ":return R.newValue(yt);case"NOT_EQ":case"TYPE_MISMATCH":return R.newValue(Kt);case"NULL":return R.Bi();default:ie(44614,{left:e,right:t})}}},ad=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||_t(e.value)||_t(t.value)?R.newValue(yt):R.newValue({booleanValue:zt(e.value,t.value)<0})}},od=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||_t(e.value)||_t(t.value)?R.newValue(yt):gr(e.value,t.value)==="EQ"?R.newValue(Kt):R.newValue({booleanValue:zt(e.value,t.value)<0})}},cd=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||_t(e.value)||_t(t.value)?R.newValue(yt):R.newValue({booleanValue:zt(e.value,t.value)>0})}},ud=class extends jr{constructor(e){super(e),this.expr=e}Wi(e,t){return rt(e.value)!==rt(t.value)||_t(e.value)||_t(t.value)?R.newValue(yt):gr(e.value,t.value)==="EQ"?R.newValue(Kt):R.newValue({booleanValue:zt(e.value,t.value)>0})}},ld=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},hd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,216);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return R.newValue({arrayValue:{values:[...s].reverse()}})}default:return R.Mi()}}},Bd=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===2,52884),new mu(new V("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},dd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,1392);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of a){let l=!1;n=!1;for(let B of c){switch(tn(u)&&tn(B)?"EQ":gr(u,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(44613,{value:B,search:u})}if(l)break}if(!l)return R.newValue(yt)}return R.newValue(Kt)}},fd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,2680);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of a)switch(tn(u)&&tn(l)?"EQ":gr(u,l)){case"EQ":return R.newValue(Kt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ie(60403,{value:u,search:l})}return n?R.Bi():R.newValue(yt)}},pd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,38605);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"ARRAY":return R.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return R.Mi()}}},gd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},md=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1508);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Me.fromBase64String(s).toUint8Array();return i.reverse(),R.newValue({bytesValue:Me.fromUint8Array(i).toBase64()})}return R.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,c=>c.segment).reverse();return R.newValue({stringValue:a.join("")})}default:return R.Mi()}}},Cd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Ed=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},yd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,19400);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return R.Bi();case"STRING":{let s=(function(a){let c=0;for(let u=0;u<a.length;u++){let l=a.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=a.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(n.value.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}default:return R.Mi()}}},_d=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,8486);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?R.newValue({integerValue:Me.fromBase64String(s).toUint8Array().length}):R.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let c=0;for(let u=0;u<a.length;u++){let l=a.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=a.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(n.value?.stringValue);return s===void 0?R.Mi():R.newValue({integerValue:s})}case"NULL":return R.Bi();default:return R.Mi()}}},Kr=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return R.Mi()}return n?R.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},wd=class extends Kr{Gi(e,t){try{let n=(function(a){let c="";for(let u=0;u<a.length;u++){let l=a.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=Pc.compile(n);return R.newValue({booleanValue:s.matches(e)})}catch(n){return pn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),R.Mi()}}},Dd=class extends Kr{Gi(e,t){try{let n=Pc.compile(t);return R.newValue({booleanValue:n.test(e)})}catch{return pn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),R.Mi()}}},Id=class extends Kr{Gi(e,t){try{return R.newValue({booleanValue:Pc.compile(t).matches(e)})}catch{return pn(`Invalid regex pattern found in regex_match: ${t}, returning error`),R.Mi()}}},Td=class extends Kr{Gi(e,t){return R.newValue({booleanValue:e.includes(t)})}},bd=class extends Kr{Gi(e,t){return R.newValue({booleanValue:e.startsWith(t)})}},Ad=class extends Kr{Gi(e,t){return R.newValue({booleanValue:e.endsWith(t)})}},vd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,29079);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return R.Bi();default:return R.Mi()}}},Sd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,60487);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return R.Bi();default:return R.Mi()}}},Rd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,28544);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return R.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return R.Bi();default:return R.Mi()}}},Pd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ce(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return R.Mi()}return i?R.Bi():R.newValue({stringValue:s})}},Nd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,4483);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return R.Ni();case"MAP":break;default:return R.Mi()}let s=ce(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return R.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?R.Ni():R.newValue(i)}},io=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let a=qh(s.value),c=qh(i.value);if(a===void 0||c===void 0||a.values?.length!==c.values?.length)return R.Mi();let u=this.ji(a,c);return u===void 0||isNaN(u)?R.Mi():R.newValue({doubleValue:u})}},Od=class extends io{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,c=0;for(let l=0;l<n.length;l++){if(!Br(n[l])||!Br(s[l]))return;let B=bt(n[l]),d=bt(s[l]);i+=B*d,a+=B*B,c+=d*d}let u=Math.sqrt(a)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},kd=class extends io{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Br(n[a])||!Br(s[a]))return;i+=bt(n[a])*bt(s[a])}return i}},xd=class extends io{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!Br(n[a])||!Br(s[a]))return;let c=bt(n[a]),u=bt(s[a]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Fd=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,39044);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=qh(n.value);return R.newValue({integerValue:s?.values?.length??0})}case"NULL":return R.Bi();default:return R.Mi()}}},ao=BigInt(-62135596800),oo=BigInt(253402300799),Cu=BigInt(1e3),xr=BigInt(1e6),IT=ao*Cu,TT=oo*Cu+BigInt(999),bT=ao*xr,AT=oo*xr+BigInt(999999);function Wf(r){return r>=bT&&r<=AT}function cy(r){return r>=ao&&r<=oo}function co(r,e){let t=BigInt(r);return!(t<ao||t>oo)&&!(e<0||e>=1e9)&&(t!==ao||e===0)&&!(t===oo&&e>999999999)}function uy(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Qf(r){return BigInt(r.seconds)*xr+BigInt(Math.trunc(r.nanoseconds/1e3))}var uo=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return R.Bi();default:return R.Mi()}}},Ld=class extends uo{toTimestamp(e){if(!Wf(e))return R.Mi();let t=Number(e/xr),n=Number(e%xr*BigInt(1e3)),s=uy(t,n);return t=s.seconds,n=s.nanos,co(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},Vd=class extends uo{toTimestamp(e){if(!(function(a){return a>=IT&&a<=TT})(e))return R.Mi();let t=Number(e/Cu),n=Number(e%Cu*BigInt(1e6)),s=uy(t,n);return t=s.seconds,n=s.nanos,co(t,n)?R.newValue({timestampValue:{seconds:t,nanos:n}}):R.Mi()}},Md=class extends uo{toTimestamp(e){if(!cy(e))return R.Mi();let t=Number(e);return R.newValue({timestampValue:{seconds:t,nanos:0}})}},lo=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ce(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return R.Bi();default:return R.Mi()}let s=Uf(n.value.timestampValue);return co(s.seconds,s.nanoseconds)?this.zi(s):R.Mi()}},Gd=class extends lo{zi(e){let t=Qf(e);return Wf(t)?R.newValue({integerValue:`${t.toString()}`}):R.Mi()}},Ud=class extends lo{zi(e){let t=Qf(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?R.newValue({integerValue:n.toString()}):R.newValue({integerValue:(n-BigInt(1)).toString()})}},Hd=class extends lo{zi(e){let t=BigInt(e.seconds);return cy(t)?R.newValue({integerValue:t.toString()}):R.Mi()}},Eu=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ce(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return R.Mi()}let i=ce(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(K){switch(K){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return R.Mi();break;case"NULL":n=!0;break;default:return R.Mi()}let c=ce(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":n=!0;break;default:return R.Mi()}if(n)return R.Bi();let u=BigInt(c.value.integerValue),l;try{switch(a){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return R.Mi()}if(a!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(a)))return R.Mi()}catch(F){return pn(`Error during timestamp arithmetic: ${F}`),R.Mi()}let B=Uf(s.value.timestampValue);if(!co(B.seconds,B.nanoseconds))return R.Mi();let d=Qf(B),g=this.Ji(d,l);if(!Wf(g))return R.Mi();let C=Number(g/xr),p=g%xr,S=Number((p<0?p+xr:p)*BigInt(1e3)),P=p<0?C-1:C;return co(P,S)?R.newValue({timestampValue:{seconds:P,nanos:S}}):R.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},qd=class extends Eu{Ji(e,t){return e+t}},jd=class extends Eu{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ho(r){if((r=oy(r))instanceof Vs)return`fld(${r.fieldName})`;if(r instanceof qi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof We?`ref(${t.path})`:t instanceof rn?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof V)return`fn(${r.name},[${r.params.map(ho).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(ho).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function vT(r){if(r instanceof du)return`${r._name}(${xc(r.fields)})`;if(r instanceof fu){let e=`${r._name}(${xc(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${xc(r.groups)})`),e}if(r instanceof pu)return`${r._name}(${xc(r.groups)})`;if(r instanceof ji)return`${r._name}(${r.gi})`;if(r instanceof Ki)return`${r._name}(${r.collectionId})`;if(r instanceof to)return`${r._name}()`;if(r instanceof no)return`${r._name}(${r.yi.sort()})`;if(r instanceof ro)return`${r._name}(${ho(r.condition)})`;if(r instanceof Ms)return`${r._name}(${r.limit})`;if(r instanceof so)return`${r._name}(${(function(t){return t.map(n=>`${ho(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function xc(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${ho(t)}`).join(",")}`}function or(r){return r.stages.map(e=>vT(e)).join("|")}function ly(r,e){return or(r)===or(e)}function ut(r){return r instanceof Nt}function qC(r){return ut(r)?or(r):ka(r)}function hy(r){return ut(r)?or(r):(function(t){return`${PE(Mn(t))}|lt:${t.limitType}`})(r)}function ju(r,e){return r instanceof Nt&&e instanceof Nt?ly(r,e):!(r instanceof Nt&&!(e instanceof Nt)||!(r instanceof Nt)&&e instanceof Nt)&&SI(r,e)}function By(r){return Cs(r)?or(r):PE(r)}function dy(r,e){return r instanceof Nt&&e instanceof Nt?ly(r,e):!(r instanceof Nt&&!(e instanceof Nt)||!(r instanceof Nt)&&e instanceof Nt)&&NE(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kd=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&EI(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=Oa(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=Oa(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=ME();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;let u=IE(a,c);u!==null&&n.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(le.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Di(this.mutations,e.mutations,(t,n)=>TC(t,n))&&Di(this.baseMutations,e.baseMutations,(t,n)=>TC(t,n))}},zd=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){te(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return NI})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fy="";function ST(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=jC(e)),e=RT(r.get(t),e);return jC(e)}function RT(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case fy:t+="";break;default:t+=i}}return t}function jC(r){return r+fy+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PT="remoteDocuments",py="owner";var gy="mutationQueues";var my="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cy="documentMutations",NT="remoteDocumentsV14";var Ey="remoteDocumentGlobal";var yy="targets";var _y="targetDocuments";var wy="targetGlobal",Dy="collectionParents";var Iy="clientMetadata";var Ty="bundles";var by="namedQueries";var OT="indexConfiguration";var kT="indexState";var xT="indexEntries";var Ay="documentOverlays";var FT="globals";var LT=[gy,my,Cy,PT,yy,py,wy,_y,Iy,Ey,Dy,Ty,by],Fv=[...LT,Ay],VT=[gy,my,Cy,NT,yy,py,wy,_y,Iy,Ey,Dy,Ty,by,Ay],MT=VT,GT=[...MT,OT,kT,xT];var Lv=[...GT,FT];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jd=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ji=class r{constructor(e,t,n,s,i=le.min(),a=le.min(),c=Me.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wd=class{constructor(e){this.es=e}};function UT(r){let e=WI({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Wa(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yu=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Le(e.integerValue));else if("doubleValue"in e){let n=Le(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(wn(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=Lf(e);if(n===ye.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===ye.ge)this.Ss(e.mapValue,t);else if(n===ye.me)this.As(t,999);else if(n===ye.fe)this.As(t,7);else if(n===ye.de){let s=e.mapValue?.fields,i=s?.[Si],a=i?.bytesValue,c=wn(a).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(Me.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===ye.Pe)this.vs(e.mapValue,t);else if(n===ye.Ve)this.Ds(e.mapValue,t);else if(n===ye.Ie)this.Cs(e.mapValue,t);else if(n===ye.Re)this.Fs(e.mapValue,t);else if(n===ye.Ae){let s=parseFloat(e.mapValue.fields[hr].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ie(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),bi(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Le(e.fields[Qr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=lr(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=bs,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Le(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);ae.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[rr].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[As]?.stringValue||"";t.ys(wn(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Si]?.bytesValue||"";t.ys(wn(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[xn]?.mapValue?.fields||{};s&&(t.Ls(s[Ai]?.stringValue||""),t.Ls(s[vi]?.stringValue||"")),this.gs(t)}};yu.$s=new yu;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qd=class{constructor(){this.f_=new $d}addToCollectionParentIndex(e,t){return this.f_.add(t),q.resolve()}getCollectionParents(e,t){return q.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return q.resolve()}deleteFieldIndex(e,t){return q.resolve()}deleteAllFieldIndexes(e){return q.resolve()}createTargetIndexes(e,t){return q.resolve()}getDocumentsMatchingTarget(e,t){return q.resolve(null)}getIndexType(e,t){return q.resolve(0)}getFieldIndexes(e,t){return q.resolve([])}getNextCollectionGroupToUpdate(e){return q.resolve(null)}getMinOffset(e,t){return q.resolve(ks.min())}getMinOffsetFromCollectionGroup(e,t){return q.resolve(ks.min())}updateCollectionGroup(e,t,n){return q.resolve()}updateIndexEntries(e,t){return q.resolve()}},$d=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new lt(be.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new lt(be.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vv=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Us=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function vy(r,e){let t=e;for(let n of r.stages)t=qT({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Ku(r,e){return vy(r,[e]).length>0}function HT(r,e){return ut(r)?Ku(r,e):Vu(r,e)}function qT(r,e,t){if(e instanceof ji)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof ro)return(function(s,i,a){return a.filter(c=>{let u=Va(ce(i.condition).evaluate(s,c));return u!==void 0&&gn(u,Kt)})})(r,e,t);if(e instanceof Ki)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof to)return(function(s,i,a){return a.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof no)return(function(s,i,a){return a.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Ms)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof so)return(function(s,i,a){let c=i.orderings.map(u=>({no:ce(u.expr),direction:u.direction}));return[...a].sort((u,l)=>{for(let{no:B,direction:d}of c){let g=Va(B.evaluate(s,u)),C=Va(B.evaluate(s,l)),p=zt(g??Ri,C??Ri);if(p!==0)return d==="ascending"?p:-p}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Yd(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof so)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=Va(ce(s.expr).evaluate({serializer:r.serializer},t)),a=Va(ce(s.expr).evaluate({serializer:r.serializer},n)),c=zt(i||Ri,a||Ri);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function Fh(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Ms)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xd=class{constructor(){this.changes=new dr(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,sn.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?q.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zd=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ef=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&Oa(n.mutation,s,fn.empty(),qe.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ee()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ee()){let s=Or();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=fi();return i.forEach((c,u)=>{a=a.insert(c,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=Or();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ee()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,c)=>{t.set(a,c)})})}computeViews(e,t,n,s){let i=qt(),a=xa(),c=(function(){return xa()})();return t.forEach((u,l)=>{let B=n.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof Gn)?i=i.insert(l.key,l):B!==void 0?(a.set(l.key,B.mutation.getFieldMask()),Oa(B.mutation,l,B.mutation.getFieldMask(),qe.now())):a.set(l.key,fn.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,B)=>a.set(l,B)),t.forEach((l,B)=>c.set(l,new Zd(B,a.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let n=xa(),s=new je((a,c)=>a-c),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let c of a)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let B=n.get(u)||fn.empty();B=c.applyToLocalView(l,B),n.set(u,B);let d=(s.get(c.batchId)||Ee()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let a=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,B=u.value,d=ME();B.forEach(g=>{if(!i.has(g)){let C=IE(t.get(g),n.get(g));C!==null&&d.set(g,C),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return q.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return ut(t)?this.getDocumentsMatchingPipeline(e,t,n,s):AI(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Mf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):q.resolve(Or()),c=Ja,u=i;return a.next(l=>q.forEach(l,(B,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(B)?q.resolve():this.remoteDocumentCache.getEntry(e,B).next(g=>{u=u.insert(B,g)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,Ee())).next(B=>({batchId:c,changes:VE(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ae(t)).next(n=>{let s=fi();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=fi();return this.indexManager.getCollectionParents(e,i).next(c=>q.forEach(c,u=>{let l=(function(d,g){return new Mr(g,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(B=>{B.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,c=>Vu(t,c)))}getDocumentsMatchingPipeline(e,t,n,s){if(kr(t)==="collection_group"){let i=Jf(t),a=fi();return this.indexManager.getCollectionParents(e,i).next(c=>q.forEach(c,u=>{let l=(function(d,g){let C=d.stages.map(p=>p instanceof Ki?new ji(g.canonicalString(),{}):p);return new Nt(d.serializer,C)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(B=>{B.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,kr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let c=Ee();for(let u of FB(t))c=c.add(ae.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new z("invalid-argument",`Invalid pipeline source to execute offline: ${or(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,c=>Ku(t,c)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let c=a.getKey();t.get(c)===null&&(t=t.insert(c,sn.newInvalidDocument(c)))});let s=fi();return t.forEach((i,a)=>{let c=e.get(i);c!==void 0&&Oa(c.mutation,a,fn.empty(),qe.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(kr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,be.fromString(qu(t)),n);case"collection_group":throw new z("invalid-argument",`Unexpected collection group pipeline: ${or(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,FB(t).map(s=>ae.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new z("invalid-argument",`Failed to get overlays for pipeline: ${or(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tf=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return q.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:nn(s.createTime)}})(t)),q.resolve()}getNamedQuery(e,t){return q.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:UT(s.bundledQuery),readTime:nn(s.readTime)}})(t)),q.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nf=class{constructor(){this.overlays=new je(ae.comparator),this.ho=new Map}getOverlay(e,t){return q.resolve(this.overlays.get(t))}getOverlays(e,t){let n=Or();return q.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=Or();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),q.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),q.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),q.resolve()}getOverlaysForCollection(e,t,n){let s=Or(),i=t.length+1,a=new ae(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>n&&s.set(u.getKey(),u)}return q.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new je((l,B)=>l-B),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let B=i.get(l.largestBatchId);B===null&&(B=Or(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let c=Or(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,B)=>c.set(l,B)),!(c.size()>=s)););return q.resolve(c)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Jd(t,n));let i=this.ho.get(t);i===void 0&&(i=Ee(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rf=class{constructor(){this.sessionToken=Me.EMPTY_BYTE_STRING}getSessionToken(e){return q.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,q.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bo=class{constructor(){this.To=new lt(nt.Po),this.Io=new lt(nt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new nt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new nt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new ae(new be([])),n=new nt(t,e),s=new nt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ae(new be([])),n=new nt(t,e),s=new nt(t,e+1),i=Ee();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new nt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},nt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ae.comparator(e.key,t.key)||me(e.wo,t.wo)}static Ro(e,t){return me(e.wo,t.wo)||ae.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sf=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new lt(nt.Po)}checkEmpty(e){return q.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Kd(i,t,n,s);this.mutationQueue.push(a);for(let c of s)this.bo=this.bo.add(new nt(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return q.resolve(a)}lookupMutationBatch(e,t){return q.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return q.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return q.resolve(this.mutationQueue.length===0?kf:this.ss-1)}getAllMutationBatches(e){return q.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new nt(t,0),s=new nt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let c=this.So(a.wo);i.push(c)}),q.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new lt(me);return t.forEach(s=>{let i=new nt(s,0),a=new nt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],c=>{n=n.add(c.wo)})}),q.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;ae.isDocumentKey(i)||(i=i.child(""));let a=new nt(new ae(i),0),c=new lt(me);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},a),q.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){te(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return q.forEach(t.mutations,s=>{let i=new nt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new nt(t,0),s=this.bo.firstAfterOrEqual(n);return q.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,q.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var af=class{constructor(e){this.Co=e,this.docs=(function(){return new je(ae.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return q.resolve(n?n.document.mutableCopy():sn.newInvalidDocument(t))}getEntries(e,t){let n=qt();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():sn.newInvalidDocument(s))}),q.resolve(n)}getAllEntries(e){let t=qt();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),q.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;ut(t)?(i=be.fromString(qu(t)),a=B=>Ku(t,B)):(i=t.path,a=B=>Vu(t,B));let c=qt(),u=new ae(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:B,value:{document:d}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||TI(II(d),n)<=0||(s.has(d.key)||a(d))&&(c=c.insert(d.key,d.mutableCopy()))}return q.resolve(c)}getAllFromCollectionGroup(e,t,n,s){ie(9500)}Fo(e,t){return q.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new of(this)}getSize(e){return q.resolve(this.size)}},of=class extends Xd{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),q.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cf=class{constructor(e){this.persistence=e,this.Oo=new dr(t=>By(t),dy),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.Mo=0,this.No=new Bo,this.targetCount=0,this.Bo=Us.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),q.resolve()}getLastRemoteSnapshotVersion(e){return q.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return q.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),q.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),q.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Us(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,q.resolve()}updateTargetData(e,t){return this.J_(t),q.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,q.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),q.waitFor(i).next(()=>s)}getTargetCount(e){return q.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return q.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),q.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),q.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),q.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return q.resolve(n)}containsKey(e,t){return q.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _u=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Ui(0),this.Uo=!1,this.Uo=!0,this.ko=new rf,this.referenceDelegate=e(this),this.Qo=new cf(this),this.indexManager=new Qd,this.remoteDocumentCache=(function(s){return new af(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new Wd(t),this.Ko=new tf(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new nf,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new sf(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){X("MemoryPersistence","Starting transaction:",e);let s=new uf(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return q.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},uf=class extends yB{constructor(e){super(),this.currentSequenceNumber=e}},lf=class r{constructor(e){this.persistence=e,this.zo=new Bo,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ie(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),q.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),q.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),q.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return q.forEach(this.Yo,n=>{let s=ae.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,le.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return q.or([()=>q.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},wu=class r{constructor(e,t){this.persistence=e,this.Xo=new dr(n=>ST(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=uT(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return q.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return q.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?q.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(c=>{c||(n++,i.removeEntry(a,le.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),q.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),q.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),q.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),q.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=jc(e.data.value)),t}eo(e,t,n){return q.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return q.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hf=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=Ee(),s=Ee();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jT(r,e){return ae.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bf=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var df=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return em()?8:oT(St())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new Bf;return this.Ja(e,t,a).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,a,c.size)})}).next(()=>i.result)}Ya(e,t,n,s){return ut(t)?q.resolve():n.documentReadCount<this.Wa?(Bi()<=Ce.DEBUG&&X("QueryEngine","SDK will not create cache indexes for query:",ka(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),q.resolve()):(Bi()<=Ce.DEBUG&&X("QueryEngine","Query:",ka(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(Bi()<=Ce.DEBUG&&X("QueryEngine","The SDK decides to create cache indexes for query:",ka(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Mn(t))):q.resolve())}za(e,t){if(ut(t))return q.resolve(null);let n=t;if(PC(n))return q.resolve(null);let s=Mn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Wa(n,null,"F"),s=Mn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let c=Ee(...a);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(n,u);return this.Xa(n,B,c,l.readTime)?this.za(e,Wa(n,null,"F")):this.eu(e,B,n,l)}))})))}Ha(e,t,n,s){return(ut(t)?(function(a){for(let c of a.stages){if(c instanceof Ms||c instanceof gu)return!1;if(c instanceof ro){if(c.condition instanceof lu&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof Vs&&c.condition._expr.params[0].fieldName===Ii)continue;return!1}}return!0})(t):PC(t))||s.isEqual(le.min())?q.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?q.resolve(null):(Bi()<=Ce.DEBUG&&X("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),qC(t)),this.eu(e,a,t,DI(s,Ja)).next(c=>c))})}Za(e,t){let n,s;return ut(e)?(n=new lt(jT),s=i=>Ku(e,i)):(n=new lt(Gf(e)),s=i=>Vu(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(ut(e))return(function(c){return c.stages.some(u=>u instanceof Ms||u instanceof gu)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return Bi()<=Ce.DEBUG&&X("QueryEngine","Using full collection scan to execute query:",qC(t)),this.ja.getDocumentsMatchingQuery(e,t,ks.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $f="LocalStore",KT=3e8,ff=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new je(me),this.ru=new dr(i=>By(i),dy),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new ef(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function zT(r,e,t,n){return new ff(r,e,t,n)}async function Sy(r,e){let t=Be(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],c=[],u=Ee();for(let l of s){a.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}for(let l of i){c.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(n,u).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:c}))})})}function JT(r,e){let t=Be(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,B){let d=l.batch,g=d.keys(),C=q.resolve();return g.forEach(p=>{C=C.next(()=>B.getEntry(u,p)).next(S=>{let P=l.docVersions.get(p);te(P!==null,48541),S.version.compareTo(P)<0&&(d.applyToRemoteDocument(S,l),S.isValidDocument()&&(S.setReadTime(l.commitVersion),B.addEntry(S)))})}),C.next(()=>c.mutationQueue.removeMutationBatch(u,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(c){let u=Ee();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function Ry(r){let e=Be(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function WT(r,e){let t=Be(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((B,d)=>{let g=s.get(d);if(!g)return;c.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,d)));let C=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?C=C.withResumeToken(Me.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):B.resumeToken.approximateByteSize()>0&&(C=C.withResumeToken(B.resumeToken,n)),s=s.insert(d,C),(function(S,P,F){return S.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=KT?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(g,C,B)&&c.push(t.Qo.updateTargetData(i,C))});let u=qt(),l=Ee();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),c.push(QT(i,a,e.documentUpdates).next(B=>{u=B.au,l=B.uu})),!n.isEqual(le.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));c.push(B)}return q.waitFor(c).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function QT(r,e,t){let n=Ee(),s=Ee();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=qt();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(le.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):X($f,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:a,uu:s}})}function $T(r,e){let t=Be(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=kf),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function YT(r,e){let t=Be(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,q.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Ji(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function pf(r,e,t){let n=Be(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Zi(a))throw a;X($f,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function KC(r,e,t){let n=Be(r),s=le.min(),i=Ee();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(u,l,B){let d=Be(u),g=d.ru.get(B);return g!==void 0?q.resolve(d.nu.get(g)):d.Qo.getTargetData(l,B)})(n,a,ut(e)?e:Mn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,c.targetId).next(u=>{i=u})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:le.min(),t?i:Ee())).next(c=>(XT(n,c),{documents:c,cu:i})))}function XT(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||le.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gf=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(ur(t),this.Au=!1):X("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qn="RemoteStore",mf=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Us(1e3),this.xu=new Us(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{qs(this)&&(X(qn,"Restarting streams for network reachability change."),await(async function(u){let l=Be(u);l.vu.add(4),await Io(l),l.Fu.set("Unknown"),l.vu.delete(4),await zu(l)})(this))})}),this.Fu=new gf(n,s)}};async function zu(r){if(qs(r))for(let e of r.Du)await e(!0)}async function Io(r){for(let e of r.Du)await e(!1)}function Cf(r,e){return r.wu.get(e)||void 0}function Py(r,e){let t=Be(r),n=Cf(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(c,u){let l=Cf(c,u);l!==void 0&&c.bu.delete(l);let B=(function(g,C){return C%2!=0?g.xu.next():g.Su.next()})(c,u);return c.wu.set(u,B),c.bu.set(B,u),B})(t,e.targetId);X(qn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Ji(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),ep(t)?Zf(t):ea(t).cr()&&Xf(t,i)}function Yf(r,e){let t=Be(r),n=ea(t),s=Cf(t,e);X(qn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&Ny(t,s),t.yu.size===0&&(n.cr()?n.hr():qs(t)&&t.Fu.set("Unknown"))}function Xf(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void X(qn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}ea(r).wr(e)}function Ny(r,e){r.Ou.st(e),ea(r).br(e)}function Zf(r){r.Ou=new rB({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):Ee()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),ea(r).start(),r.Fu.Vu()}function ep(r){return qs(r)&&!ea(r).ur()&&r.yu.size>0}function qs(r){return Be(r).vu.size===0}function Oy(r){r.Ou=void 0}async function ZT(r){r.Fu.set("Online")}async function e0(r){r.yu.forEach((e,t)=>{Xf(r,e)})}async function t0(r,e){Oy(r),ep(r)?(r.Fu.mu(e),Zf(r)):r.Fu.set("Unknown")}async function n0(r,e,t){if(r.Fu.set("Online"),e instanceof Qc&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,a),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(r,e)}catch(n){X(qn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Du(r,n)}else if(e instanceof _i?r.Ou.It(e):e instanceof Wc?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(le.min()))try{let n=await Ry(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let c=i.Ou.Ct(a);c.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(B);d&&i.yu.set(B,d.withResumeToken(l.resumeToken,a))}}),c.targetMismatches.forEach((l,B)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Me.EMPTY_BYTE_STRING,d.snapshotVersion)),Ny(i,l);let g=new Ji(d.target,l,B,d.sequenceNumber);Xf(i,g)});let u=(function(B,d){let g=new Map;d.targetChanges.forEach((p,S)=>{let P=B.bu.get(S);P!==void 0&&g.set(P,p)});let C=new je(me);return d.targetMismatches.forEach((p,S)=>{let P=B.bu.get(p);P!==void 0&&(C=C.insert(P,S))}),new Qa(d.snapshotVersion,g,C,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(r,t)}catch(n){X(qn,"Failed to raise snapshot:",n),await Du(r,n)}}async function Du(r,e,t){if(!Zi(e))throw e;r.vu.add(1),await Io(r),r.Fu.set("Offline"),t||(t=()=>Ry(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{X(qn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await zu(r)})}function ky(r,e){return e().catch(t=>Du(r,t,e))}async function Ju(r){let e=Be(r),t=zr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:kf;for(;r0(e);)try{let s=await $T(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,s0(e,s)}catch(s){await Du(e,s)}xy(e)&&Fy(e)}function r0(r){return qs(r)&&r.gu.length<10}function s0(r,e){r.gu.push(e);let t=zr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function xy(r){return qs(r)&&!zr(r).ur()&&r.gu.length>0}function Fy(r){zr(r).start()}async function i0(r){zr(r).Fr()}async function a0(r){let e=zr(r);for(let t of r.gu)e.vr(t.mutations)}async function o0(r,e,t){let n=r.gu.shift(),s=zd.from(n,e,t);await ky(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ju(r)}async function c0(r,e){e&&zr(r).Sr&&await(async function(n,s){if((function(a){return xE(a)&&a!==L.ABORTED})(s.code)){let i=n.gu.shift();zr(n).Er(),await ky(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ju(n)}})(r,e),xy(r)&&Fy(r)}async function zC(r,e){let t=Be(r);t.asyncQueue.verifyOperationInProgress(),X(qn,"RemoteStore received new credentials");let n=qs(t);t.vu.add(3),await Io(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await zu(t)}async function u0(r,e){let t=Be(r);e?(t.vu.delete(2),await zu(t)):e||(t.vu.add(2),await Io(t),t.Fu.set("Unknown"))}function ea(r){return r.Mu||(r.Mu=(function(t,n,s){let i=Be(t);return i.Mr(),new gB(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:ZT.bind(null,r),wn:e0.bind(null,r),Sn:t0.bind(null,r),yr:n0.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),ep(r)?Zf(r):r.Fu.set("Unknown")):(await r.Mu.stop(),Oy(r))})),r.Mu}function zr(r){return r.Nu||(r.Nu=(function(t,n,s){let i=Be(t);return i.Mr(),new mB(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:i0.bind(null,r),Sn:c0.bind(null,r),Dr:a0.bind(null,r),Cr:o0.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await Ju(r)):(await r.Nu.stop(),r.gu.length>0&&(X(qn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Iu=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):ur("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ef=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new In,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,c=new r(e,t,a,s,i);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function tp(r,e){if(ur("AsyncQueue",`${e}: ${r}`),Zi(r))return new z(L.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tu=class{constructor(){this.activeTargetIds=xI()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var yf=class{constructor(){this.Qc=new Tu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Tu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fo=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||ae.comparator(t.key,n.key):(t,n)=>ae.comparator(t.key,n.key),this.keyedMap=fi(),this.sortedSet=new je(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bu=class{constructor(){this.Kc=new je(ae.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ie(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Wi=class r{constructor(e,t,n,s,i,a,c,u,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(c=>{a.push({type:0,doc:c})}),new r(e,t,fo.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ju(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _f=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},wf=class{constructor(){this.queries=JC(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=Be(t),i=s.queries;s.queries=JC(),i.forEach((a,c)=>{for(let u of c.zc)u.onError(n)})})(this,new z(L.ABORTED,"Firestore shutting down"))}};function JC(){return new dr(r=>hy(r),ju)}async function Ly(r,e){let t=Be(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new _f,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let c=tp(a,`Initialization of query '${ut(e.query)?or(e.query):ka(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&np(t)}async function Vy(r,e){let t=Be(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function l0(r,e){let t=Be(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let c of a.zc)c.Xc(s)&&(n=!0);a.jc=s}}n&&np(t)}function h0(r,e,t){let n=Be(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function np(r){r.Yc.forEach(e=>{e.next()})}var Df;(function(r){r.Default="default",r.Cache="cache"})(Df||(Df={}));var Au=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Wi(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Wi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Df.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vu=class{constructor(e){this.key=e}},Su=class{constructor(e){this.key=e}},If=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=Ee(),this.mutatedKeys=Ee(),this.Rl=ut(e)?Yd(e):Gf(e),this.Al=new fo(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new bu,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,g)=>{let C=s.get(d),p=HT(this.query,g)?g:null,S=!!C&&this.mutatedKeys.has(C.key),P=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),F=!1;C&&p?C.data.isEqual(p.data)?S!==P&&(n.track({type:3,doc:p}),F=!0):this.pl(C,p)||(n.track({type:2,doc:p}),F=!0,(u&&this.Rl(p,u)>0||l&&this.Rl(p,l)<0)&&(c=!0)):!C&&p?(n.track({type:0,doc:p}),F=!0):C&&!p&&(n.track({type:1,doc:C}),F=!0,(u||l)&&(c=!0)),F&&(p?(a=a.add(p),i=P?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let B=this.gl(this.query);if(B)if(ut(this.query)){let d=[];a.forEach(p=>d.push(p));let g=vy(this.query,d),C=new fo(Yd(this.query));for(let p of g)C=C.add(p);a.forEach(p=>{C.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),a=C}else{let d=this.yl(this.query);for(;a.size>B;){let g=d==="F"?a.last():a.first();a=a.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:a,fl:n,Xa:c,mutatedKeys:i}}gl(e){return ut(e)?Fh(e)?.limit:e.limit||void 0}yl(e){if(ut(e)){let t=Fh(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(ut(e)){let n=Fh(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((B,d)=>(function(C,p){let S=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Bt:P})}};return S(C)-S(p)})(B.type,d.type)||this.Rl(B.doc,d.doc)),this.wl(n),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,a.length!==0||l?{snapshot:new Wi(this.query,e.Al,i,a,e.mutatedKeys,u===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new bu,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=Ee(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Su(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new vu(n))}),t}vl(e){this.Tl=e.cu,this.Il=Ee();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Wi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},rp="SyncEngine",Tf=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},bf=class{constructor(e){this.key=e,this.Cl=!1}},Af=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new dr(c=>hy(c),ju),this.Ml=new Map,this.Nl=new Set,this.Bl=new je(ae.comparator),this.Ll=new Map,this.$l=new Bo,this.Ul={},this.kl=new Map,this.Ql=Us.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function B0(r,e,t=!0){let n=jy(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await My(n,e,t,!0),s}async function d0(r,e){let t=jy(r);await My(t,e,!0,!1)}async function My(r,e,t,n){let s=await YT(r.localStore,ut(e)?e:Mn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),c;return n&&(c=await f0(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&Py(r.remoteStore,s),c}async function f0(r,e,t,n,s){r.Kl=(d,g,C)=>(async function(S,P,F,K){let j=P.view.dl(F);j.Xa&&(j=await KC(S.localStore,P.query,!1).then(({documents:T})=>P.view.dl(T,j)));let Z=K&&K.targetChanges.get(P.targetId),se=K&&K.targetMismatches.get(P.targetId)!=null,Q=P.view.applyChanges(j,S.isPrimaryClient,Z,se);return QC(S,P.targetId,Q.Sl),Q.snapshot})(r,d,g,C);let i=await KC(r.localStore,e,!0),a=new If(e,i.cu),c=a.dl(i.documents),u=$a.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(c,r.isPrimaryClient,u);QC(r,t,l.Sl);let B=new Tf(e,t,a);return r.Ol.set(e,B),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function p0(r,e,t){let n=Be(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!ju(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await pf(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Yf(n.remoteStore,s.targetId),vf(n,s.targetId)}).catch(Xi)):(vf(n,s.targetId),await pf(n.localStore,s.targetId,!0))}async function g0(r,e){let t=Be(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Yf(t.remoteStore,n.targetId))}async function m0(r,e,t){let n=I0(r);try{let s=await(function(a,c){let u=Be(a),l=qe.now(),B=c.reduce((C,p)=>C.add(p.key),Ee()),d,g;return u.persistence.runTransaction("Locally write mutations","readwrite",C=>{let p=qt(),S=Ee();return u.su.getEntries(C,B).next(P=>{p=P,p.forEach((F,K)=>{K.isValidDocument()||(S=S.add(F))})}).next(()=>u.localDocuments.getOverlayedDocuments(C,p)).next(P=>{d=P;let F=[];for(let K of c){let j=yI(K,d.get(K.key).overlayedDocument);j!=null&&F.push(new Gn(K.key,j,EE(j.value.mapValue),Tt.exists(!0)))}return u.mutationQueue.addMutationBatch(C,l,F,c)}).next(P=>{g=P;let F=P.applyToLocalDocumentSet(d,S);return u.documentOverlayCache.saveOverlays(C,P.batchId,F)})}).then(()=>({batchId:g.batchId,changes:VE(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,c,u){let l=a.Ul[a.currentUser.toKey()];l||(l=new je(me)),l=l.insert(c,u),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await To(n,s.changes),await Ju(n.remoteStore)}catch(s){let i=tp(s,"Failed to persist write");t.reject(i)}}async function Gy(r,e){let t=Be(r);try{let n=await WT(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?te(a.Cl,14607):s.removedDocuments.size>0&&(te(a.Cl,42227),a.Cl=!1))}),await To(t,n,e)}catch(n){await Xi(n)}}function WC(r,e,t){let n=Be(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let c=a.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(a,c){let u=Be(a);u.onlineState=c;let l=!1;u.queries.forEach((B,d)=>{for(let g of d.zc)g.Zc(c)&&(l=!0)}),l&&np(u)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function C0(r,e,t){let n=Be(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new je(ae.comparator);a=a.insert(i,sn.newNoDocument(i,le.min()));let c=Ee().add(i),u=new Qa(le.min(),new Map,new je(me),a,qt(),c);await Gy(n,u),n.Bl=n.Bl.remove(i),n.Ll.delete(e),sp(n)}else await pf(n.localStore,e,!1).then(()=>vf(n,e,t)).catch(Xi)}async function E0(r,e){let t=Be(r),n=e.batch.batchId;try{let s=await JT(t.localStore,e);Hy(t,n,null),Uy(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await To(t,s)}catch(s){await Xi(s)}}async function y0(r,e,t){let n=Be(r);try{let s=await(function(a,c){let u=Be(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let B;return u.mutationQueue.lookupMutationBatch(l,c).next(d=>(te(d!==null,37113),B=d.keys(),u.mutationQueue.removeMutationBatch(l,d))).next(()=>u.mutationQueue.performConsistencyCheck(l)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(l,B,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B)).next(()=>u.localDocuments.getDocuments(l,B))})})(n.localStore,e);Hy(n,e,t),Uy(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await To(n,s)}catch(s){await Xi(s)}}function Uy(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function Hy(r,e,t){let n=Be(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function vf(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||qy(r,n)})}function qy(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Yf(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),sp(r))}function QC(r,e,t){for(let n of t)n instanceof vu?(r.$l.addReference(n.key,e),_0(r,n)):n instanceof Su?(X(rp,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||qy(r,n.key)):ie(19791,{Gl:n})}function _0(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(X(rp,"New document in limbo: "+t),r.Nl.add(n),sp(r))}function sp(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new ae(be.fromString(e)),n=r.Ql.next();r.Ll.set(n,new bf(t)),r.Bl=r.Bl.insert(t,n),Py(r.remoteStore,new Ji(Mn(wo(t.path)),n,"TargetPurposeLimboResolution",Ui.Lr))}}async function To(r,e,t){let n=Be(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((c,u)=>{a.push(n.Kl(u,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;n.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(l){s.push(l);let B=hf.Qa(u.targetId,l);i.push(B)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(u,l){let B=Be(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>q.forEach(l,g=>q.forEach(g.Ua,C=>B.persistence.referenceDelegate.addReference(d,g.targetId,C)).next(()=>q.forEach(g.ka,C=>B.persistence.referenceDelegate.removeReference(d,g.targetId,C)))))}catch(d){if(!Zi(d))throw d;X($f,"Failed to update sequence numbers: "+d)}for(let d of l){let g=d.targetId;if(!d.fromCache){let C=B.nu.get(g),p=C.snapshotVersion,S=C.withLastLimboFreeSnapshotVersion(p);B.nu=B.nu.insert(g,S)}}})(n.localStore,i))}async function w0(r,e){let t=Be(r);if(!t.currentUser.isEqual(e)){X(rp,"User change. New user:",e.toKey());let n=await Sy(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new z(L.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await To(t,n.ou)}}function D0(r,e){let t=Be(r),n=t.Ll.get(e);if(n&&n.Cl)return Ee().add(n.key);{let s=Ee(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let c=t.Ol.get(a);s=s.unionWith(c.view.Vl)}return s}}function jy(r){let e=Be(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=Gy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=D0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=C0.bind(null,e),e.Fl.yr=l0.bind(null,e.eventManager),e.Fl.Wl=h0.bind(null,e.eventManager),e}function I0(r){let e=Be(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=E0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=y0.bind(null,e),e}var Hs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Mu(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return zT(this.persistence,new df,e.initialUser,this.serializer)}Hl(e){return new _u(lf.Jo,this.serializer)}zl(e){return new yf}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Hs.provider={build:()=>new Hs};var Ru=class extends Hs{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){te(this.persistence.referenceDelegate instanceof wu,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new wB(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?dn.withCacheSize(this.cacheSizeBytes):dn.DEFAULT;return new _u(n=>wu.Jo(n,t),this.serializer)}};var Qi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>WC(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=w0.bind(null,this.syncEngine),await u0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new wf})()}createDatastore(e){let t=Mu(e.databaseInfo.databaseId),n=nT(e.databaseInfo);return rT(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,c){return new mf(n,s,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,t=>WC(this.syncEngine,t,0),(function(){return ru.En()?new ru:new BB})())}createSyncEngine(e,t){return(function(s,i,a,c,u,l,B){let d=new Af(s,i,a,c,u,l);return B&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=Be(t);X(qn,"RemoteStore shutting down."),n.vu.add(5),await Io(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Qi.provider={build:()=>new Qi};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sf=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new z(L.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let a=Be(s),c={documents:i.map(d=>Ya(a.serializer,d))},u=await a.fn("BatchGetDocuments",a.serializer.databaseId,be.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let g=qI(a.serializer,d);l.set(g.key.toString(),g)});let B=[];return i.forEach(d=>{let g=l.get(d.toString());te(!!g,55234,{key:d}),B.push(g)}),B})(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Lr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{let s=ae.fromPath(n);this.mutations.push(new Kc(s,this.precondition(s)))}),await(async function(n,s){let i=Be(n),a={writes:s.map(c=>qE(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,be.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ie(50498,{eE:e.constructor.name});t=le.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new z(L.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(le.min())?Tt.exists(!1):Tt.updateTime(t):Tt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(le.min()))throw new z(L.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Tt.updateTime(t)}return Tt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rf=class{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.tE=n.maxAttempts,this.ar=new Za(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new Sf(this.datastore),t=this.iE(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.sE(s)}))}).catch(n=>{this.sE(n)})})}iE(e){try{let t=this.updateFunction(e);return!yo(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!xE(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jr="FirestoreClient",Pf=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Et.UNAUTHENTICATED,this.clientId=wi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{X(Jr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(X(Jr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new In;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=tp(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Vh(r,e){r.asyncQueue.verifyOperationInProgress(),X(Jr,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await Sy(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function $C(r,e){r.asyncQueue.verifyOperationInProgress();let t=await T0(r);X(Jr,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>zC(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>zC(e.remoteStore,s)),r._onlineComponents=e}async function T0(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){X(Jr,"Using user provided OfflineComponentProvider");try{await Vh(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===L.FAILED_PRECONDITION||s.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;pn("Error using user provided cache. Falling back to memory cache: "+t),await Vh(r,new Hs)}}else X(Jr,"Using default OfflineComponentProvider"),await Vh(r,new Ru(void 0));return r._offlineComponents}async function ip(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(X(Jr,"Using user provided OnlineComponentProvider"),await $C(r,r._uninitializedComponentsProvider._online)):(X(Jr,"Using default OnlineComponentProvider"),await $C(r,new Qi))),r._onlineComponents}function b0(r){return ip(r).then(e=>e.syncEngine)}function A0(r){return ip(r).then(e=>e.datastore)}async function Nf(r){let e=await ip(r),t=e.eventManager;return t.onListen=B0.bind(null,e.syncEngine),t.onUnlisten=p0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=d0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=g0.bind(null,e.syncEngine),t}function Ky(r,e,t,n){let s=new Iu(n),i=new Au(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>Ly(await Nf(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>Vy(await Nf(r),i))}}function ap(r,e,t={}){let n=new In;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,c,u,l){let B=new Iu({next:g=>{B.Lu(),a.enqueueAndForget(()=>Vy(i,d));let C=g.docs.has(c);!C&&g.fromCache?l.reject(new z(L.UNAVAILABLE,"Failed to get document because the client is offline.")):C&&g.fromCache&&u&&u.source==="server"?l.reject(new z(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(g)},error:g=>l.reject(g)}),d=new Au(wo(c.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Ly(i,d)})(await Nf(r),r.asyncQueue,e,t,n)),n.promise}function zy(r,e){let t=new In;return r.asyncQueue.enqueueAndForget(async()=>m0(await b0(r),e,t)),t.promise}function Jy(r,e,t){let n=new In;return r.asyncQueue.enqueueAndForget(async()=>{let s=await A0(r);new Rf(r.asyncQueue,s,t,e,n).nE()}),n.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new We(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new v0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(pr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},v0=class extends bo{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var po=class{convertValue(e,t="none"){switch(rt(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Fr(e))return this.convertToInt32Value(e.mapValue);if(mn(e))return this.convertToDecimal128Value(e.mapValue)}return Le(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(wn(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Fs.instance();case 1:return Ls.instance();default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Wr(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[bs].arrayValue?.values?.map(n=>Le(n.doubleValue));return new rn(t)}convertToBsonObjectId(e){let t=e.fields?.[As]?.stringValue??"";return new Li(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Si],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=wn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Dn(Me.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[rr],n=Number(t?.mapValue?.fields?.[Ua]?.integerValue),s=Number(t?.mapValue?.fields?.[Ha]?.integerValue);return new Vi(n,s)}convertToRegexValue(e){let t=e.fields?.[xn]?.mapValue?.fields?.[Ai]?.stringValue??"",n=e.fields?.[xn]?.mapValue?.fields?.[vi]?.stringValue??"";return new Hi(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[Qr]?.integerValue);return new Gi(t)}convertToDecimal128Value(e){let t=e.fields?.[hr]?.stringValue??"";return new Mi(t)}convertGeoPoint(e){return new ir(Le(e.latitude),Le(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Eo(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Ti(e));default:return null}}convertTimestamp(e){let t=lr(e);return new qe(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=be.fromString(e);te(zE(n),9688,{name:e});let s=new Ga(n.get(1),n.get(3)),i=new ae(n.popFirst(5));return s.isEqual(t)||ur(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wu(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var Pu=class extends po{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new We(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YC="AsyncQueue",Nu=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Za(this,"async_queue_retry"),this.TE=()=>{let n=Lh();n&&X(YC,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Lh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Lh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new In;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Zi(e))throw e;X(YC,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,ur("INTERNAL UNHANDLED ERROR: ",XC(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Ef.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ie(47125,{dE:XC(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function XC(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var En=class extends Gu{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new Nu,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Nu(e),this._firestoreClient=void 0,await e}}};function op(r,e){let t=typeof r=="object"?r:hh(),n=typeof r=="string"?r:e||qc,s=Ec(t,"firestore").getImmediate({identifier:n});if(!s._initialized){let i=zg("firestore");i&&XE(s,...i)}return s}function js(r){if(r._terminated)throw new z(L.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||S0(r),r._firestoreClient}function S0(r){let e=r._freezeSettings(),t=iT(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Pf(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $i=class extends po{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new We(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sr=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},cr=class r extends bo{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new ws(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(pr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(L.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};cr._jsonSchemaVersion="firestore/documentSnapshot/1.0",cr._jsonSchema={type:Xe("string",cr._jsonSchemaVersion),bundleSource:Xe("string","DocumentSnapshot"),bundleName:Xe("string"),bundle:Xe("string")};var ws=class extends cr{data(e={}){return super.data(e)}},Ds=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new sr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new ws(this._firestore,this._userDataWriter,n.key,n,new sr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(c=>{ut(s._snapshot.query)?Yd(s._snapshot.query):Gf(s.query._query);let u=new ws(s._firestore,s._userDataWriter,c.doc.key,c.doc,new sr(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new ws(s._firestore,s._userDataWriter,c.doc.key,c.doc,new sr(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return c.type!==0&&(l=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),B=a.indexOf(c.doc.key)),{type:R0(c.type),doc:u,oldIndex:l,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(L.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=wi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function R0(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ds._jsonSchemaVersion="firestore/querySnapshot/1.0",Ds._jsonSchema={type:Xe("string",Ds._jsonSchemaVersion),bundleSource:Xe("string","QuerySnapshot"),bundleName:Xe("string"),bundle:Xe("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P0(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new z(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ao=class{},vo=class extends Ao{};function Po(r,e,...t){let n=[];e instanceof Ao&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(u=>u instanceof Ro).length,c=i.filter(u=>u instanceof So).length;if(a>1||a>0&&c>0)throw new z(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var So=class r extends vo{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return e_(e._query,t),new fr(e.firestore,e.converter,Lu(e._query,t))}_parse(e){let t=Do(e.firestore);return(function(i,a,c,u,l,B,d){let g;if((function(S,P){if(typeof S=="number"&&isNaN(S)&&P!=="=="&&P!=="!="&&P!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(S===null&&P!=="=="&&P!=="!="&&P!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,B),l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new z(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){Qy(d,B);let p=[];for(let S of d)p.push(Wy(u,i,S));g={arrayValue:{values:p}}}else g=Wy(u,i,d)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||Qy(d,B),g=ey(c,a,d,B==="in"||B==="not-in");return Ye.create(l,B,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Bp(r,e,t){let n=e,s=pr("where",r);return So._create(s,n,t)}var Ro=class r extends Ao{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Cn.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,c=i.getFlattenedFilters();for(let u of c)e_(a,u),a=Lu(a,u)})(e._query,t),new fr(e.firestore,e.converter,Lu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Zy(...r){return r.forEach(e=>N0("or",e)),Ro._create("or",r)}var cp=class r extends vo{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new r(e,t)}_apply(e){let t=(function(s,i,a){if(s.startAt!==null)throw new z(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new z(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Vr(i,a)})(e._query,this._field,this._direction);return new fr(e.firestore,e.converter,kE(e._query,t))}};function dp(r,e="asc"){let t=e,n=pr("orderBy",r);return cp._create(n,t)}var up=class r extends vo{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new fr(e.firestore,e.converter,Wa(e._query,this._limit,this._limitType))}};function fp(r){return iE("limit",r),up._create("limit",r,"F")}function Wy(r,e,t){if(typeof(t=He(t))=="string"){if(t==="")throw new z(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Mf(e)&&t.indexOf("/")!==-1)throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(be.fromString(t));if(!ae.isDocumentKey(n))throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Ff(r,new ae(n))}if(t instanceof We)return Ff(r,t._key);throw new z(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${mo(t)}.`)}function Qy(r,e){if(!Array.isArray(r)||r.length===0)throw new z(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function e_(r,e){let t=(function(s,i){for(let a of s)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new z(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function N0(r,e){if(!(e instanceof So||e instanceof Ro))throw new z(L.INVALID_ARGUMENT,`Function ${r}() requires AppliableConstraints created with a call to 'where(...)', 'or(...)', or 'and(...)'.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $y(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var O0={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lp=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Do(e)}set(e,t,n){this._verifyNotCommitted();let s=Yr(e,this._firestore),i=Wu(s.converter,t,n),a=Uu(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Tt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Yr(e,this._firestore),a;return a=typeof(t=He(t))=="string"||t instanceof Gr?jf(this._dataReader,"WriteBatch.update",i._key,t,n,s):qf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Tt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Yr(e,this._firestore);return this._mutations=this._mutations.concat(new Lr(t._key,Tt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(L.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Yr(r,e){if((r=He(r)).firestore!==e)throw new z(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k0=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Do(e)}get(e){let t=Yr(e,this._firestore),n=new Pu(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return ie(24041);let i=s[0];if(i.isFoundDocument())return new bo(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new bo(this._firestore,n,t._key,null,t.converter);throw ie(18433,{doc:i})})}set(e,t,n){let s=Yr(e,this._firestore),i=Wu(s.converter,t,n),a=Uu(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,a),this}update(e,t,n,...s){let i=Yr(e,this._firestore),a;return a=typeof(t=He(t))=="string"||t instanceof Gr?jf(this._dataReader,"Transaction.update",i._key,t,n,s):qf(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){let t=Yr(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hp=class extends k0{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Yr(e,this._firestore),n=new $i(this._firestore);return super.get(e).then(s=>new cr(this._firestore,n,t._key,s._document,new sr(!1,!1),t.converter))}};function Qu(r,e,t){r=Jt(r,En);let n={...O0,...t};(function(a){if(a.maxAttempts<1)throw new z(L.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n);let s=js(r);return Jy(s,i=>e(new hp(r,i)),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function t_(r){r=Jt(r,We);let e=Jt(r.firestore,En),t=js(e);return ap(t,r._key).then(n=>gp(e,r,n))}function Ks(r){r=Jt(r,We);let e=Jt(r.firestore,En),t=js(e);return ap(t,r._key,{source:"server"}).then(n=>gp(e,r,n))}function Xr(r,e,t){r=Jt(r,We);let n=Jt(r.firestore,En),s=Wu(r.converter,e,t),i=Do(n);return pp(n,[Uu(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Tt.none())])}function ta(r){return pp(Jt(r.firestore,En),[new Lr(r._key,Tt.none())])}function jn(r,...e){r=He(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||$y(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if($y(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,c;if(r instanceof We)a=Jt(r.firestore,En),c=wo(r._key.path),i={next:l=>{e[n]&&e[n](gp(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Jt(r,fr);a=Jt(l.firestore,En),c=l._query;let B=new $i(a);i={next:d=>{e[n]&&e[n](new Ds(a,B,l,d))},error:e[n+1],complete:e[n+2]},P0(r._query)}let u=js(a);return Ky(u,c,s,i)}function pp(r,e){let t=js(r);return zy(t,e)}function gp(r,e,t){let n=t.docs.get(e._key),s=new $i(r);return new cr(r,s,e._key,n,new sr(t.hasPendingWrites,t.fromCache),e.converter)}function No(r){return r=Jt(r,En),js(r),new lp(r,e=>pp(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yy="@firebase/firestore",Xy="4.21.0";(function(e,t=!0){ZC(oi),Pr(new ln("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),c=new En(new eu(n.getProvider("auth-internal")),new nu(a,n.getProvider("app-check-internal")),lE(a,s),a);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),_n(Yy,Xy,e),_n(Yy,Xy,"esm2020")})();async function x0(r,e,t,n){if(n=n.trim(),!n||n.length>1500)throw Error("length");let s=wt($r(e,"messages")),i=wt(e,"clocks",t),a=await t_(i),c=a.exists()?a.data():null,u=!!c&&Number.isInteger(c.n)&&c.n>=1&&c.n<=15&&Array.isArray(c.bodies)&&c.bodies.length===15&&!!c.times&&typeof c.times=="object"&&Array.from({length:15},(g,C)=>"t"+C).every(g=>g in c.times),l={t0:yn()};for(let g=1;g<15;g++)l["t"+g]=u?c.times["t"+(g-1)]??null:null;let B={at:yn(),mid:s.id,n:u?Math.min(c.n+1,15):1,bodies:[n,...u?c.bodies.slice(0,14):Array(14).fill("")],times:l},d=No(r);d.set(i,B),d.set(s,{v:1,sender:t,body:n,at:yn()}),await d.commit()}function $u(r,e,t,n,s={}){return Qu(r,async i=>{if((await i.get(e)).data()?.sid!==t)throw Error("changed");i.update(e,{phase:n,...s})})}async function Oo(r,e={}){let t=document.querySelector('meta[name="riven-token"]')?.content;if(!t)throw Error("native");let n=await fetch("/api/together/"+r,{method:"POST",headers:{"Content-Type":"application/json","X-Riven-Token":t},body:JSON.stringify(e)});if(!n.ok)throw Error("native");return n.json()}async function F0(r,e){if(await r.setLocalDescription(e),r.iceGatheringState!=="complete"&&await new Promise(t=>{let n=()=>{clearTimeout(i),r.removeEventListener("icegatheringstatechange",s),t()},s=()=>{r.iceGatheringState==="complete"&&n()},i=setTimeout(n,6e3);r.addEventListener("icegatheringstatechange",s),s()}),!r.localDescription?.sdp.includes("a=candidate:"))throw Error("ice");return r.localDescription.sdp}function n_({db:r,user:e,body:t,panel:n,node:s,row:i,button:a,field:c,fail:u,iceServers:l}){let B=e.uid,d=new Map,g=s("section"),C=s("section"),p=s("section"),S=s("output"),P=s("div"),F=s("select");F.setAttribute("aria-label","Mikrofon"),F.add(new Option("Varsay\u0131lan mikrofon",""));async function K(){if(!navigator.mediaDevices)return;let I=F.value,J=await navigator.mediaDevices.enumerateDevices();F.length=1;for(let H of J)H.kind==="audioinput"&&H.deviceId&&H.deviceId!=="default"&&F.add(new Option(H.label||"Mikrofon "+F.length,H.deviceId));[...F.options].some(H=>H.value===I)&&(F.value=I)}K().catch(()=>{});let j=document.querySelector("#together-open"),Z=!1,se=()=>{j.textContent=Q?.kind==="voice"?"Together \xB7 Ses":Q?.kind==="game"?"Together \xB7 D\xFCnya":Z||[...d.values()].some(I=>I.ring||I.unread)?"Together \xB7 Yeni":"Corbel Together"},Q,T,_=!1,D=!1,A=!1,b=0;t.append(g,S,C,p,i(F,a("Cihazlar\u0131 yenile",K)),P);let N=I=>{S.textContent=I},w=jn($r(r,"blocks",B,"users"),I=>{P.replaceChildren(...I.docs.map(J=>a("Engeli kald\u0131r \xB7 "+J.id.slice(0,8),()=>ta(J.ref))))},u),Se=s("select");Se.setAttribute("aria-label","Ba\u011Flant\u0131 y\xF6ntemi"),Se.add(new Option("Otomatik \xB7 P2P \xF6ncelikli","auto")),Se.add(new Option("Yaln\u0131z P2P \xB7 kota kullanma","direct")),Se.add(new Option("Yaln\u0131z TURN \xB7 kota kullan\u0131r","relay"));let it=s("small","Do\u011Frudan ba\u011Flant\u0131 \xF6ncelikli. Misafir ayar yapmadan kat\u0131labilir."),Tn=s("details"),an=c("Xirsys ident"),At=c("Xirsys API Key","password");At.autocomplete="off",an.autocomplete="off",At.maxLength=512,an.maxLength=128;let Wt=(I,J={})=>Oo("turn",{uid:B,op:I,...J}),ge=()=>{At.value=""};n.addEventListener("close",ge),Tn.ontoggle=()=>{Tn.open||ge()};let he=a("Kayd\u0131 kald\u0131r",async()=>{confirm("Bu Together profili i\xE7in kay\u0131tl\u0131 TURN anahtar\u0131 kald\u0131r\u0131ls\u0131n m\u0131?")&&(await Wt("clear"),ge(),an.value="",Re(!1))});function Re(I){he.hidden=!I,it.textContent=I?"TURN kay\u0131tl\u0131 \xB7 Otomatik ba\u011Flant\u0131 haz\u0131r.":"Bu profilde anahtar yok. Misafir i\xE7in gerekli de\u011Fil."}he.hidden=!0;let vt=s("a","global.xirsys.net/dashboard/connect");vt.href="https://global.xirsys.net/dashboard/connect",vt.target="_blank",vt.rel="noopener";let Dt=s("details",s("summary","Xirsys kurulum e\u011Fitimi \xB7 ad\u0131m ad\u0131m a\xE7"),s("ol",s("li","Ba\u011Flant\u0131ya t\u0131klay\u0131p \xFCcretsiz Xirsys hesab\u0131 a\xE7: e-postan\u0131 yaz, parolan\u0131 belirle, gelen do\u011Frulama ba\u011Flant\u0131s\u0131na t\u0131kla. Kart ekleme, Free planda kal.",vt),s("li","\xDCye giri\u015Finden sonra Connect sekmesine gir ve kanal ad\u0131 corbel olan kanal\u0131 a\xE7. Kanal yoksa ad\u0131na corbel yazarak olu\u015Ftur."),s("li","Channel Credentials b\xF6l\xFCm\xFCnde Dynamic ba\u015Fl\u0131\u011F\u0131ndaki ident ve secret de\u011Ferlerini kopyala. Static se\xE7ene\u011Fini kullanma; bu alanlara Xirsys parolan\u0131 yazma."),s("li","Bu ekrandaki Xirsys ident alan\u0131na ident de\u011Ferini, Xirsys API Key alan\u0131na secret de\u011Ferini yap\u0131\u015Ft\u0131r ve Do\u011Frula ve kaydet d\xFC\u011Fmesine bas. TURN kay\u0131tl\u0131 yaz\u0131s\u0131n\u0131 g\xF6rmelisin."),s("li","Kontrol i\xE7in TURN kontrol\xFC d\xFC\u011Fmesine bas: Ge\xE7ici eri\u015Fim al\u0131nd\u0131 yaz\u0131s\u0131n\u0131 g\xF6rmelisin. G\xF6rmezsen ident, secret, corbel kanal\u0131 ve ba\u011Flant\u0131n\u0131 kontrol et."),s("li","Bitti. Art\u0131k arkada\u015F\u0131n\u0131 davet edebilirsin; misafir TURN ayar\u0131 yapmaz. Free kota 500 MB/ayd\u0131r, dolarsa \xFCcretli plana ge\xE7meden ayl\u0131k yenilemeyi bekle."),s("li","G\xFCvenlik: ident ve secret de\u011Ferlerini kimseyle payla\u015Fma; kopyalad\u0131ysan panoyu temizle. Anahtar bu Windows hesab\u0131nda \u015Fifrelenir, paketlere girmez.")));Tn.append(s("summary","TURN ayarlar\u0131 \xB7 yaln\u0131z ev sahibi"),s("small","Xirsys Free \xB7 geli\u015Ftirme testi \xB7 500 MB/ay. Kanal ad\u0131 corbel. Anahtar bu Windows hesab\u0131nda \u015Fifrelenir. Daveti kabul eden arkada\u015F\u0131n k\u0131sa s\xFCreli aktar\u0131m eri\u015Fimi al\u0131r."),Dt,i(an,At),i(a("Do\u011Frula ve kaydet",async()=>{let I={ident:an.value.trim(),key:At.value.trim()};if(ge(),!I.ident||!I.key){it.textContent="Ident ve API anahtar\u0131n\u0131 gir.";return}it.textContent="Xirsys do\u011Frulan\u0131yor\u2026";try{await Wt("save",I),an.value="",Re(!0),Tn.open=!1}catch{it.textContent="Kaydedilemedi. Ident, API Key, corbel kanal\u0131 ve ba\u011Flant\u0131n\u0131 kontrol et."}}),he)),t.append(i(Se,a("TURN kontrol\xFC",async()=>{try{let I=await Wt("issue");it.textContent=ya(I).length?"Ge\xE7ici eri\u015Fim al\u0131nd\u0131.":"Ge\xE7erli eri\u015Fim yok. Misafir i\xE7in ayar gerekmez."}catch{it.textContent="TURN do\u011Frulanamad\u0131. Anahtar\u0131, kotay\u0131 ve a\u011F\u0131 kontrol et."}})),it,Tn),Wt("status").then(I=>Re(!!I.configured)).catch(()=>{});async function ht(I,J,H){let ne=I.pc,ue=I.mode==="auto"?Vg(H):{sdp:H,later:[]};await ne.setRemoteDescription({type:J,sdp:ue.sdp}),!(!ue.later.length||Q!==I)&&(I.fallback=async()=>{if(!(Q!==I||!I.fallback)){I.fallback=null,ne.connectionState!=="connected"&&(I.status.textContent="TURN yolu deneniyor\u2026");try{for(let _e of ue.later)await ne.addIceCandidate(_e);await ne.addIceCandidate(null)}catch{Q===I&&ne.connectionState!=="connected"&&Bt(I)}}},I.caller&&(I.retry=setTimeout(()=>I.fallback?.(),4e3)))}function Pe(I,J=!0){let H=Q;H&&(Q=null,Se.disabled=!1,clearTimeout(H.timer),clearTimeout(H.lost),clearTimeout(H.retry),H.fallback=null,H.stream?.getTracks().forEach(ne=>ne.stop()),H.audio&&(H.audio.pause(),H.audio.srcObject=null),H.pc?.close(),H.socket?.close(),H.kind==="game"&&Oo("close").catch(()=>{}),J&&$u(r,H.p.ref,H.sid,"closed").catch(()=>{}),g.replaceChildren(),F.disabled=!1,N(I),se())}function Bt(I){Q===I&&(Pe("Ba\u011Flant\u0131 kesildi. Yeni davet gerekebilir. K\u0131s\u0131tl\u0131 a\u011Flarda yetkili TURN gerekebilir."),I.kind==="game"&&I.caller&&A&&S.append(a("Yeniden davet et",()=>{if(d.get(I.p.uid)!==I.p||b!==I.generation)throw Error("changed");return zn(I.p,"game")})))}async function bn(I){let J=await I.pc.getStats();if(Q===I)for(let H of J.values()){if(H.type!=="transport"||!H.selectedCandidatePairId)continue;let ne=J.get(H.selectedCandidatePairId),ue=[J.get(ne?.localCandidateId)?.candidateType,J.get(ne?.remoteCandidateId)?.candidateType];ue.every(Boolean)&&(I.route.textContent=ue.includes("relay")?"TURN aktarmas\u0131":"Do\u011Frudan P2P")}}function An(I,J){if(Q)throw Error("busy");let H={p:I,generation:b,sid:J.sid,kind:J.kind,caller:J.caller===B,status:s("strong","Yan\u0131t bekleniyor\u2026")};return Q=H,Se.disabled=!0,H.route=s("small"),H.timer=setTimeout(()=>{H===Q&&Pe("Davet zaman a\u015F\u0131m\u0131na u\u011Frad\u0131.")},12e4),g.replaceChildren(s("strong",I.name+" \xB7 "+(J.kind==="game"?"D\xFCnya":"Ses")),H.status,H.route,a("Sonland\u0131r",()=>Pe("Oturum kapand\u0131."))),N(""),se(),H}async function zn(I,J){if(J==="game"&&!A){N("\xD6nce Fabric 26.1.2 i\xE7inde ESC \u2192 D\xFCnyay\u0131 Payla\u015F se\xE7.");return}let H={kind:J,sid:crypto.randomUUID(),v:1,at:yn(),caller:B,phase:"ring"},ne=An(I,H);try{await Xr(I.ref,H)}catch(ue){throw Q===ne&&Pe("Davet g\xF6nderilemedi. Tekrar denemeden \xF6nce 10 saniye bekle.",!1),ue}}function Jn(I,J){J.binaryType="arraybuffer";let H=()=>{Bt(I)};J.onclose=J.onerror=H;let ne=[],ue=!1,_e=0;J.onmessage=Fe=>{if(!(Fe.data instanceof ArrayBuffer)||Fe.data.byteLength>16389||(I.socket?.bufferedAmount||0)+_e>8388608)return H();ue?I.socket.send(Fe.data):(ne.push(Fe.data),_e+=Fe.data.byteLength)},J.onopen=async()=>{try{if(Q!==I)return J.close();let Fe=await Oo("connect",{host:I.caller,generation:I.generation});if(Q!==I)return;let et=I.socket=new WebSocket("ws://127.0.0.1:"+Fe.ws);et.binaryType="arraybuffer",et.onopen=()=>et.send(Fe.token),et.onclose=et.onerror=H,et.onmessage=ot=>{if(!ue&&ot.data==="ready"){ue=!0;for(let ze of ne)et.send(ze);if(ne.length=0,_e=0,I.status.textContent=I.caller?"D\xFCnya ba\u011Flant\u0131s\u0131 haz\u0131r":"\xC7ok Oyunculu \u2192 Do\u011Frudan Ba\u011Flan",!I.caller){let ze="127.0.0.1:"+Fe.port;g.append(i(s("code",ze),a("Adresi kopyala",()=>navigator.clipboard.writeText(ze))))}}else ue&&ot.data instanceof ArrayBuffer&&J.bufferedAmount<8388608?J.send(ot.data):H()}}catch{H()}}}async function on(I,J){if(Q!==I)return;let H=I.kind==="voice";if(I.negotiating)return;I.negotiating=!0;let ne=I.caller?null:Lg(J.offer),ue=I.mode=Se.value,_e=ne?.ticket;if(ue!=="direct"&&!ya(_e).length)try{_e=await Wt("issue")}catch{it.textContent="TURN eri\u015Fimi al\u0131namad\u0131. A\u011F ve kota durumunu kontrol et."}let Fe=ue==="direct"?[]:ya(_e);if(Q!==I)return;if(ue==="relay"&&!Fe.length)return Pe("TURN eri\u015Fimi yok veya s\xFCresi doldu. TURN ayarlar\u0131n\u0131 kontrol et.");let et=l.flatMap(we=>[].concat(we.urls||[])).filter(we=>/^stuns?:/i.test(we)).map(we=>({urls:we})),ot={iceServers:[...et,...Fe],iceTransportPolicy:ue==="relay"?"relay":"all"},ze;try{ze=new RTCPeerConnection(ot)}catch(we){if(ue!=="auto"||!Fe.length)throw we;ze=new RTCPeerConnection({iceServers:et})}if(I.pc=ze,I.status.textContent="Ba\u011Flan\u0131yor\u2026",ze.onconnectionstatechange=()=>{if(Q!==I)return;let we=ze.connectionState;we==="connected"?(bn(I).catch(()=>{}),clearTimeout(I.timer),clearTimeout(I.lost),!H&&I.socket?.readyState===1&&(I.status.textContent="D\xFCnya ba\u011Fl\u0131"),H&&(I.status.textContent="Ses ba\u011Fl\u0131")):we==="failed"?I.fallback?I.fallback():Bt(I):we==="disconnected"&&(I.status.textContent="Ba\u011Flant\u0131 kesildi, yeniden deneniyor\u2026",clearTimeout(I.lost),I.lost=setTimeout(()=>{Bt(I)},12e3))},H){F.disabled=!0;let we=await navigator.mediaDevices.getUserMedia({video:!1,audio:{...F.value?{deviceId:{exact:F.value}}:{},echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});if(Q!==I){we.getTracks().forEach(wr=>wr.stop());return}I.stream=we;let Lt=we.getAudioTracks()[0];ze.addTrack(Lt,we),Lt.onended=()=>{Q===I&&Pe("Mikrofon ba\u011Flant\u0131s\u0131 kesildi.")};let _r=a("Sessize al",()=>{Lt.enabled=!Lt.enabled,_r.textContent=Lt.enabled?"Sessize al":"Mikrofonu a\xE7"});g.append(_r),ze.ontrack=wr=>{if(Q!==I||wr.track.kind!=="audio")return;let Oe=I.audio=new Audio;Oe.srcObject=new MediaStream([wr.track]),Oe.play().catch(()=>{Q===I&&g.append(a("Sesi ba\u015Flat",()=>Oe.play()))})}}else I.caller?Jn(I,ze.createDataChannel("corbel-v1",{ordered:!0})):ze.ondatachannel=we=>{if(we.channel.label!=="corbel-v1"||I.channel)return we.channel.close();I.channel=we.channel,Jn(I,we.channel)};I.caller||await ht(I,"offer",ne.sdp);let Qe=I.caller?"offer":"answer",yr=await F0(ze,I.caller?await ze.createOffer():await ze.createAnswer());if(ue==="relay"&&!yr.includes(" typ relay "))throw Error("ice");Q===I&&await $u(r,I.p.ref,I.sid,Qe,{[Qe]:I.caller?Fg(yr,_e,ue):yr}),Q===I&&!I.caller&&I.fallback&&(I.retry=setTimeout(()=>I.fallback?.(),4500))}function Ft(){C.replaceChildren();for(let I of d.values()){I.unread&&C.append(a(I.name+" \xB7 Yeni mesaj",()=>Ge(I)));let J=I.ring;J&&C.append(s("article",s("strong",I.name+(J.kind==="voice"?" ar\u0131yor":" d\xFCnyas\u0131na davet ediyor")),s("small","Kabul edersen do\u011Frudan ba\u011Flant\u0131 i\xE7in IP adresin payla\u015F\u0131labilir."),i(a("Kabul et",async()=>{let H=An(I,J);try{await $u(r,I.ref,J.sid,"accepted")}catch(ne){throw Q===H&&Pe("Davet ge\xE7ersiz.",!1),ne}}),a("Reddet",()=>$u(r,I.ref,J.sid,"closed")))))}se()}async function Qt(I,J){if(_||J.metadata.fromCache||J.metadata.hasPendingWrites)return;let H=J.data(),ne=Q;if(clearTimeout(I.timer),I.ring=null,H?.phase==="ring"&&H.caller!==B){let ue=H.at.toMillis()+12e4-Date.now();ue>0&&(I.ring=H,I.timer=setTimeout(()=>{I.ring=null,Ft()},ue))}if(Ft(),!(!ne||ne.p!==I)&&!(!H||ne.caller&&!ne.confirmed&&H.sid!==ne.sid)){if(H.sid===ne.sid&&(ne.confirmed=!0),H.sid!==ne.sid||H.phase==="closed")return Pe("Kar\u015F\u0131 taraf oturumu kapatt\u0131.",!1);try{!ne.pc&&(H.phase==="accepted"&&ne.caller||H.phase==="offer"&&!ne.caller)?await on(ne,H):H.phase==="answer"&&ne.caller&&ne.pc&&!ne.answered&&(ne.answered=!0,await ht(ne,"answer",H.answer))}catch(ue){Q===ne&&Pe(ue.message==="ice"&&Se.value==="relay"?"TURN ba\u011Flant\u0131s\u0131 kurulamad\u0131. Kota, a\u011F ve ge\xE7ici eri\u015Fimi kontrol et.":ue.name==="NotAllowedError"?"Mikrofon izni verilmedi.":"Ba\u011Flant\u0131 kurulamad\u0131. Cihaz\u0131 ve a\u011F\u0131 kontrol et.")}}}let Cr=xg();function $t(){T?.stop(),T=null,p.replaceChildren()}function cn(I){n.open&&!document.hidden&&T?.p===I&&T.canRead()&&I.last&&I.last.sender!==B&&I.unread&&(I.readAt=I.last.at.toMillis(),I.unread=!1,Ft(),Xr(wt(I.link,"reads",B),{at:yn()}).catch(u))}let Wn=()=>{T&&cn(T.p)};document.addEventListener("visibilitychange",Wn),n.addEventListener("corbel-open",Wn);function Ge(I){if(T?.p===I){T.input.focus(),p.scrollIntoView({block:"nearest"});return}$t();let J=s("div"),H=s("textarea"),ne=s("small");J.className="corbel-feed",J.setAttribute("role","log"),J.setAttribute("aria-label",I.name+" ile sohbet"),H.placeholder="Mesaj yaz",H.setAttribute("aria-label",H.placeholder),H.maxLength=1500,H.rows=1;let ue=s("button","G\xF6nder");ue.type="button",ue.disabled=!0;let _e=s("output");_e.setAttribute("role","status"),_e.hidden=!0;let Fe=!1;function et(){H.style.height="auto",H.style.height=Math.min(H.scrollHeight+2,105)+"px",ue.disabled=Fe||!H.value.trim()}H.oninput=()=>{_e.hidden=!0,et()},ue.onclick=async()=>{if(Fe||!H.value.trim())return;let Oe=H.value,Dr=Cr(I.uid,Oe);if(Dr.reason){_e.textContent=Dr.reason,_e.hidden=!1,H.focus();return}_e.hidden=!0,Fe=!0,et(),H.focus();try{await x0(r,I.link,B,Oe),H.value===Oe&&(H.value="")}catch(ss){Dr.cancel(),T?.input===H&&u(ss)}finally{Fe=!1,et()}},H.onkeydown=Oe=>{Oe.key==="Enter"&&!Oe.shiftKey&&!Oe.isComposing&&(Oe.preventDefault(),ue.click())};let ot=a("Yeni mesaj \u2193",()=>{J.scrollTop=J.scrollHeight,_r()});ot.hidden=!0;let ze=i(s("strong",I.name+" \xB7 Son 50 mesaj"),a("Sohbeti kapat",$t)),Qe=i(H,ue);Qe.className="corbel-compose",p.append(ze,J,ot,ne,_e,Qe);let yr=new Intl.DateTimeFormat("tr-TR",{hour:"2-digit",minute:"2-digit"}),we=new Map,Lt=()=>J.scrollHeight-J.scrollTop-J.clientHeight<24;function _r(){Lt()&&(ot.hidden=!0,cn(I))}J.onscroll=_r;let wr=[jn(Po($r(I.link,"messages"),dp("at","desc"),fp(50)),Oe=>{if(T?.input!==H)return;let Dr=!we.size||Lt();for(let Sn of Oe.docChanges()){let un=Sn.doc,Qn=un.data();if(Sn.type==="removed"){we.get(un.id)?.remove(),we.delete(un.id);continue}let is=Qn.sender===B,Ir=s("time",Qn.at?yr.format(Qn.at.toDate()):"G\xF6nderiliyor\u2026");Qn.at&&(Ir.title=Qn.at.toDate().toLocaleString("tr-TR"));let oa=s("p",s("strong",is?"Sen":I.name),Ir,s("span",Qn.body));oa.className=is?"outgoing":"incoming",we.get(un.id)?.replaceWith(oa),we.set(un.id,oa),!Dr&&!is&&Sn.type==="added"&&(ot.hidden=!1)}let ss=J.firstChild;for(let Sn of Oe.docs.reverse()){let un=we.get(Sn.id);un!==ss&&J.insertBefore(un,ss),ss=un.nextSibling}Dr&&(J.scrollTop=J.scrollHeight),_r()},u),jn(wt(I.link,"reads",I.uid),Oe=>{ne.textContent=Oe.data()?.at?"Son okuma \xB7 "+Oe.data().at.toDate().toLocaleString("tr-TR"):""},u)];T={p:I,input:H,canRead:()=>Lt()&&we.has(I.lastId),stop:()=>wr.forEach(Oe=>Oe())},H.focus(),p.scrollIntoView({block:"nearest"})}let Ke=wt(r,"presence",B),de=!1,xe="",Ze=0,at=a("Durumu payla\u015F",async()=>{if(de){de=!1;try{await ta(Ke)}catch(I){throw de=!0,I}at.textContent="Durumu payla\u015F"}else await Ue(),de=!0,at.textContent="Durumu gizle"});t.append(i(at,s("small","Bu oturumda arkada\u015Flar\u0131na \xE7evrimi\xE7i durumunu ve d\xFCnya payla\u015F\u0131m\u0131n\u0131 g\xF6ster.")),s("small","Ses ve d\xFCnya ba\u011Flant\u0131lar\u0131nda kar\u015F\u0131 taraf IP adresini g\xF6rebilir."));async function Ue(){let I=A?"world":"online";Ze=Date.now(),xe=I,await Xr(Ke,{status:I,at:yn()})}function Yt(I,J,H){return a("Engelle",async()=>{if(!confirm(J+" engellensin ve ba\u011Flant\u0131 silinsin mi?"))return;let ne=No(r);ne.set(wt(r,"blocks",B,"users",I),{at:yn()}),ne.delete(H),await ne.commit()})}function vn(I){I.ref=wt(I.link,"sessions","current");let J=()=>{Q?.p===I&&Pe("Arkada\u015F eri\u015Fimi sona erdi.",!1)},H=Po($r(I.link,"messages"),dp("at","desc"),fp(1));function ne(){I.unread=I.last?.sender===I.uid&&I.last.at?.toMillis()>(I.readAt||0),Ft(),cn(I)}let ue=[jn(I.ref,{includeMetadataChanges:!0},_e=>Qt(I,_e),J),jn(H,_e=>{I.lastId=_e.docs[0]?.id,I.last=_e.docs[0]?.data(),ne()},J),jn(wt(I.link,"reads",B),_e=>{_e.metadata.hasPendingWrites||(I.readAt=Math.max(I.readAt||0,_e.data()?.at?.toMillis()||0),ne())},J)];I.badge=s("small","Durum gizli veya \xE7evrimd\u0131\u015F\u0131"),ue.push(jn(wt(r,"presence",I.uid),_e=>{clearTimeout(I.expiry);let Fe=_e.data(),et=(Fe?.at?.toMillis()||0)+18e4-Date.now(),ot=()=>I.badge.textContent="Durum gizli veya \xE7evrimd\u0131\u015F\u0131";if(et<=0)return ot();I.badge.textContent=Fe.status==="world"?"D\xFCnya payla\u015F\u0131yor":"\xC7evrimi\xE7i",I.expiry=setTimeout(ot,et)},()=>I.badge.textContent="Durum al\u0131namad\u0131")),I.stop=()=>{clearTimeout(I.expiry),clearTimeout(I.timer),ue.forEach(_e=>_e()),T?.p===I&&$t(),J()}}async function Er(){if(!(_||D||!document.querySelector('meta[name="riven-token"]'))){D=!0;try{let I=await Oo("sync",{friends:[...d.values()].map(({uid:J,name:H})=>({uid:J,name:H}))});if(_)return;A=I.sharing,b=I.generation,Q?.caller&&(!A||Q.generation!==b)&&Q.kind==="game"&&Pe("Payla\u015F\u0131m durdu."),I.invite&&d.has(I.invite)&&await zn(d.get(I.invite),"game")}catch(I){I.message!=="native"&&u(I)}finally{D=!1}}}let Il=setInterval(Er,2500),Tl=setInterval(()=>{de&&(Date.now()-Ze>=12e4||xe!==(A?"world":"online"))&&Ue().catch(u)},15e3);function ei(){if(clearInterval(Tl),de&&ta(Ke).catch(()=>{}),!_){_=!0,ge(),n.removeEventListener("close",ge),clearInterval(Il),w(),Pe(""),$t();for(let I of d.values())I.stop();d.clear(),se(),document.removeEventListener("visibilitychange",Wn),n.removeEventListener("corbel-open",Wn),window.removeEventListener("pagehide",ei),Oo("logout").catch(()=>{})}}return window.addEventListener("pagehide",ei),{dispose:ei,block:Yt,update(I){Z=I.some(H=>H.data().receiver===B&&H.data().state==="pending");let J=new Set;for(let H of I){let ne=H.data();if(ne.state!=="friends")continue;let ue=ne.sender===B?ne.receiver:ne.sender;if(J.add(ue),!d.has(ue)){let _e={uid:ue,name:ne.sender===B?ne.toName:ne.fromName,link:H.ref};d.set(ue,_e),vn(_e)}}for(let[H,ne]of d)J.has(H)||(ne.stop(),d.delete(H));Ft(),Er()},placeChat(I){I.after(p)},openChat(I){let J=d.get(I);if(!J)throw Error("changed");Ge(J)},actions(I){let J=d.get(I);return i(J.badge,a("Mesaj",()=>Ge(J)),a("Sesli ara",()=>zn(J,"voice")),a("Davet et",()=>zn(J,"game")),Yt(I,J.name,J.link))}}}var L0="firebase",V0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_n(L0,V0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var y_=E_,__=new Yn("auth","Firebase",E_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=new Rr("@firebase/auth");function Fo(r,...e){el.logLevel<=Ce.WARN&&el.warn(`Auth (${oi}): ${r}`,...e)}function Xu(r,...e){el.logLevel<=Ce.ERROR&&el.error(`Auth (${oi}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ts(r,...e){throw Up(r,...e)}function Js(r,...e){return Up(r,...e)}function tl(r,e,t){let n={...y_(),[e]:t};return new Yn("auth","Firebase",n).create(e,{appName:r.name})}function es(r){return tl(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Up(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return __.create(r,...e)}function oe(r,e,...t){if(!r)throw Up(e,...t)}function Kn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Xu(e),new Error(e)}function Uo(r,e){r||Kn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M0(){return r_()==="http:"||r_()==="https:"}function r_(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(M0()||Yg()||"connection"in navigator)?navigator.onLine:!0}function U0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qs=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Uo(t>e,"Short delay should be less than long delay!"),this.isMobile=Qg()||Xg()}get(){return G0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H0(r,e){Uo(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Kn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Kn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Kn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],K0=new Qs(3e4,6e4),w_=new WeakMap;function z0(r){return r instanceof Ut?w_.get(r):void 0}function st(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function xt(r,e,t,n,s={}){return D_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let c=fc({...a,key:r.config.apiKey}).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:u,...i};return $g()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&ai(r.emulatorConfig.host)&&(l.credentials="include"),nl.fetch()(await I_(r,r.config.apiHost,t,c),l)})}async function D_(r,e,t){r._canInitEmulator=!1;let n={...q0,...e};try{let s=new Dp(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw xo(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[u,l]=c.split(" : "),B;if(u==="FEDERATED_USER_ID_ALREADY_LINKED")B=xo(r,"credential-already-in-use",a);else if(u==="EMAIL_EXISTS")B=xo(r,"email-already-in-use",a);else if(u==="USER_DISABLED")B=xo(r,"user-disabled",a);else{let d=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");B=l?tl(r,d,l):Js(r,d)}throw i.ok||w_.set(B,i.status),B}}catch(s){if(s instanceof Ut)throw s;ts(r,"network-request-failed",{message:String(s)})}}async function ns(r,e,t,n,s={}){let i=await xt(r,e,t,n,s);return"mfaPendingCredential"in i&&ts(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function I_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?H0(r.config,s):`${r.config.apiScheme}://${s}`;return j0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function J0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Dp=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Js(this.auth,"network-request-failed")),K0.get())})}};function xo(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Js(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s_(r){return r!==void 0&&r.enterprise!==void 0}var rl=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return J0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function T_(r,e){return xt(r,"GET","/v2/recaptchaConfig",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function W0(r,e){return xt(r,"POST","/v1/accounts:delete",e)}async function sl(r,e){return xt(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lo(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function b_(r,e=!1){let t=He(r),n=await t.getIdToken(e),s=Hp(n);oe(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Lo(mp(s.auth_time)),issuedAtTime:Lo(mp(s.iat)),expirationTime:Lo(mp(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function mp(r){return Number(r)*1e3}function Hp(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Xu("JWT malformed, contained fewer than 3 sections"),null;try{let s=Bc(t);return s?JSON.parse(s):(Xu("Failed to decode base64 JWT payload"),null)}catch(s){return Xu("Caught error parsing JWT payload as JSON",s?.toString()),null}}function i_(r){let e=Hp(r);return oe(e,"internal-error"),oe(typeof e.exp<"u","internal-error"),oe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ho(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw qp(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function qp(r){return r instanceof Ut?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ip=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(qp(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=z0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Lo(this.lastLoginAt),this.creationTime=Lo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function il(r){let e=r.auth,t=await r.getIdToken(),n=await Ho(r,sl(e,{idToken:t}));oe(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?A_(s.providerUserInfo):[],a=Q0(r.providerData,i),c=r.isAnonymous,u=!(r.email&&s.passwordHash)&&!a?.length,l=c?u:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new qo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,B)}async function ec(r){let e=He(r);await il(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Q0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function A_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $0(r,e){let t=await D_(r,{},async()=>{let n=fc({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await I_(r,s,"/v1/token",`key=${i}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:n};return r.emulatorConfig&&ai(r.emulatorConfig.host)&&(u.credentials="include"),nl.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Y0(r,e){return xt(r,"POST","/v2/accounts:revokeToken",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){oe(e.idToken,"internal-error"),oe(typeof e.idToken<"u","internal-error"),oe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):i_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){oe(e.length!==0,"internal-error");let t=i_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(oe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await $0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(oe(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(oe(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(oe(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Kn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zr(r,e){oe(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var mr=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Ip(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new qo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Ho(this,this.stsTokenManager.getToken(this.auth,e));if(oe(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){Fo(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return b_(this,e)}reload(){return ec(this)}_assign(e){this!==e&&(oe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){oe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await il(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Zt(this.auth.app))return Promise.reject(es(this.auth));let e=await this.getIdToken();return await Ho(this,W0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:d,emailVerified:g,isAnonymous:C,providerData:p,stsTokenManager:S}=t;oe(d&&S,e,"internal-error");let P=Vo.fromJSON(this.name,S);oe(typeof d=="string",e,"internal-error"),Zr(n,e.name),Zr(s,e.name),oe(typeof g=="boolean",e,"internal-error"),oe(typeof C=="boolean",e,"internal-error"),Zr(i,e.name),Zr(a,e.name),Zr(c,e.name),Zr(u,e.name),Zr(l,e.name),Zr(B,e.name);let F=new r({uid:d,auth:e,email:s,emailVerified:g,displayName:n,isAnonymous:C,photoURL:a,phoneNumber:i,tenantId:c,stsTokenManager:P,createdAt:l,lastLoginAt:B});return p&&Array.isArray(p)&&(F.providerData=p.map(K=>({...K}))),u&&(F._redirectEventId=u),F}static async _fromIdTokenResponse(e,t,n=!1){let s=new Vo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await il(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];oe(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?A_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,c=new Vo;c.updateFromIdToken(n);let u=new r({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new qo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var a_=new Map;function zs(r){Uo(r instanceof Function,"Expected a class definition");let e=a_.get(r);return e?(Uo(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,a_.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var al=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};al.type="NONE";var jo=al;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(r,e,t){return`firebase:${r}:${e}:${t}`}var Mo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Cp(this.userKey,i.apiKey,a),this.fullPersistenceKey=Cp("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:mr._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await sl(this.auth,{idToken:e}).catch(()=>{});return t?mr._fromGetAccountInfoResponse(this.auth,t,e):null}return mr._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(zs(jo),e,n);let s=Cp(n,e.config.apiKey,e.name),i=null,a=null,c=new Set;for(let p of t){let S=null;try{S=await p._get(s)}catch{c.add(p);continue}if(S)try{let P;if(typeof S=="string"){let F=await sl(e,{idToken:S}).catch(()=>{});if(!F)break;P=await mr._fromGetAccountInfoResponse(e,F,S)}else P=mr._fromJSON(e,S);i=P,a=p;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:S,timedOut:P}=await p._probeAvailability();if(S)return p;P&&(c.add(p),u.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),B=l[0]||zs(jo),d=null;a&&i&&(a!==B&&(d=i),B=a);let g=u.has(B)?i:null,C=l.filter(p=>p._shouldAllowMigration);return!B._shouldAllowMigration||!C.length&&!u.has(B)?new r(B,e,n,g):(u.has(B)||(B=C[0],d&&await B._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==B&&!c.has(p))try{await p._remove(s)}catch{}})),new r(B,e,n,g))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function o_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(v_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(X0(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(R_(e))return"Blackberry";if(P_(e))return"Webos";if(Z0(e))return"Safari";if((e.includes("chrome/")||eb(e))&&!e.includes("edge/"))return"Chrome";if(S_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function X0(r=St()){return/firefox\//i.test(r)}function Z0(r=St()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function eb(r=St()){return/crios\//i.test(r)}function v_(r=St()){return/iemobile/i.test(r)}function S_(r=St()){return/android/i.test(r)}function R_(r=St()){return/blackberry/i.test(r)}function P_(r=St()){return/webos/i.test(r)}function tb(r=St()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function nb(){return Zg()&&document.documentMode===10}function rb(r=St()){return tb(r)||S_(r)||P_(r)||R_(r)||/windows phone/i.test(r)||v_(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N_(r,e=[]){let t;switch(r){case"Browser":t=o_(St());break;case"Worker":t=`${o_(St())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${oi}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tp=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,c)=>{try{let u=e(i);a(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sb(r,e={}){return xt(r,"GET","/v2/passwordPolicy",st(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ib=6,bp=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??ib,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ap=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ol(this),this.idTokenSubscription=new ol(this),this.beforeStateQueue=new Tp(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=__,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=zs(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Mo.create(this,e)}catch(n){Fo(`Failed to initialize persistence: ${n}`),this.persistenceManager=await Mo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){Fo(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&oe(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await sl(this,{idToken:e}),n=await mr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Zt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return oe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await il(e)}catch(i){if(qp(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=U0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Zt(this.app))return Promise.reject(es(this));let t=e?He(e):null;return t&&oe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&oe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Zt(this.app)?Promise.reject(es(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Zt(this.app)?Promise.reject(es(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(zs(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await sb(this),t=new bp(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Yn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await Y0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&zs(e)||this._popupRedirectResolver;oe(t,this,"argument-error"),this.redirectPersistenceManager=await Mo.create(this,[zs(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=tl(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&oe(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(oe(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}).catch(u=>{if(!a)if(typeof t!="function"&&t.error)t.error(u);else if(n)n(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,n,s);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),c=tl(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw c.customData={originalError:i},c}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return oe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=N_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Zt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Fo(`Error while retrieving App Check token: ${e.error}`),e?.token}};function rs(r){return He(r)}var ol=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=nm(t=>this.observer=t)}get next(){return oe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function ab(r){jp=r}function ob(r){return jp.loadJS(r)}function cb(){return jp.recaptchaEnterpriseScript}function ub(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vp=class{constructor(){this.enterprise=new Sp}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Sp=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lb="recaptcha-enterprise",Go="NO_RECAPTCHA",c_="onFirebaseAuthREInstanceReady",Ko=class r{constructor(e){this.type=lb,this.auth=rs(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{T_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new rl(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,a,c){let u=window.grecaptcha;s_(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Go)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new vp().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async c=>{if(!t&&s_(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=cb();u.length!==0&&(u+=c+`&onload=${c_}`),r.scriptInjectionDeferred=new ri,window[c_]=()=>{r.scriptInjectionDeferred?.resolve()},ob(u).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(c,i,a)}).catch(l=>{a(l)})}}).catch(c=>{a(c)})})}};Ko.scriptInjectionDeferred=null;async function ko(r,e,t,n=!1,s=!1){let i=new Ko(r),a;if(s)a=Go;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return n?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ws(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await ko(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await ko(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await ko(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await ko(r,e,t,!1,!0);return n(r,c)}return Promise.reject(a)})}else{let i=await ko(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function hb(r){let e=rs(r),t=await T_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new rl(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Ko(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kp(r,e){let t=Ec(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Xn(i,e??{}))return s;ts(s,"already-initialized")}return t.initialize({options:e})}function Bb(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(zs);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $s=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Kn("not implemented")}_getIdTokenResponse(e){return Kn("not implemented")}_linkToIdToken(e,t){return Kn("not implemented")}_getReauthenticationResolver(e){return Kn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function db(r,e){return xt(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fb(r,e){return ns(r,"POST","/v1/accounts:signInWithPassword",st(r,e))}async function O_(r,e){return xt(r,"POST","/v1/accounts:sendOobCode",st(r,e))}async function pb(r,e){return O_(r,e)}async function gb(r,e){return O_(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mb(r,e){return ns(r,"POST","/v1/accounts:signInWithEmailLink",st(r,e))}async function Cb(r,e){return ns(r,"POST","/v1/accounts:signInWithEmailLink",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zo=class r extends $s{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ws(e,t,"signInWithPassword",fb,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return mb(e,{email:this._email,oobCode:this._password});default:ts(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ws(e,n,"signUpPassword",db,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Cb(e,{idToken:t,email:this._email,oobCode:this._password});default:ts(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function na(r,e){return ns(r,"POST","/v1/accounts:signInWithIdp",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eb="http://localhost",Ys=class r extends $s{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ts("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return na(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,na(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,na(e,t)}buildRequest(){let e={requestUri:Eb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=fc(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function u_(r,e){return xt(r,"POST","/v1/accounts:sendVerificationCode",st(r,e))}async function yb(r,e){return ns(r,"POST","/v1/accounts:signInWithPhoneNumber",st(r,e))}async function _b(r,e){let t=await ns(r,"POST","/v1/accounts:signInWithPhoneNumber",st(r,e));if(t.temporaryProof)throw xo(r,"account-exists-with-different-credential",t);return t}var wb={USER_NOT_FOUND:"user-not-found"};async function Db(r,e){let t={...e,operation:"REAUTH"};return ns(r,"POST","/v1/accounts:signInWithPhoneNumber",st(r,t),wb)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jo=class r extends $s{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return yb(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return _b(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Db(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ib(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Tb(r){let e=si(ii(r)).link,t=e?si(ii(e)).deep_link_id:null,n=si(ii(r)).deep_link_id;return(n?si(ii(n)).link:null)||n||t||e||r}var cl=class r{constructor(e){let t=si(ii(e)),n=t.apiKey??null,s=t.oobCode??null,i=Ib(t.mode??null);oe(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=Tb(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xs=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return zo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=cl.parseLink(t);return oe(n,"argument-error"),zo._fromEmailAndCode(e,n.code,n.tenantId)}};Xs.PROVIDER_ID="password";Xs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Xs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rp=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sa=class extends Rp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wo=class r extends sa{constructor(){super("facebook.com")}static credential(e){return Ys._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Wo.FACEBOOK_SIGN_IN_METHOD="facebook.com";Wo.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qo=class r extends sa{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ys._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Qo.GOOGLE_SIGN_IN_METHOD="google.com";Qo.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $o=class r extends sa{constructor(){super("github.com")}static credential(e){return Ys._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};$o.GITHUB_SIGN_IN_METHOD="github.com";$o.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=class r extends sa{constructor(){super("twitter.com")}static credential(e,t){return Ys._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};Yo.TWITTER_SIGN_IN_METHOD="twitter.com";Yo.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bb(r,e){return ns(r,"POST","/v1/accounts:signUp",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ia=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await mr._fromIdTokenResponse(e,n,s),a=l_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=l_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function l_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pp=class r extends Ut{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function k_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Pp._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ab(r,e,t=!1){let n=await Ho(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return ia._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vb(r,e,t=!1){let{auth:n}=r;if(Zt(n.app))return Promise.reject(es(n));let s="reauthenticate";try{let i=await Ho(r,k_(n,s,e,r),t);oe(i.idToken,n,"internal-error");let a=Hp(i.idToken);oe(a,n,"internal-error");let{sub:c}=a;return oe(r.uid===c,n,"user-mismatch"),ia._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&ts(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function x_(r,e,t=!1){if(Zt(r.app))return Promise.reject(es(r));let n="signIn",s=await k_(r,n,e),i=await ia._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}async function F_(r,e){return x_(rs(r),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L_(r,e,t){oe(t.url?.length>0,r,"invalid-continue-uri"),oe(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),oe(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(oe(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(oe(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function V_(r){let e=rs(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Cl(r,e,t){let n=rs(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&L_(n,s,t),await Ws(n,s,"getOobCode",gb,"EMAIL_PASSWORD_PROVIDER")}async function El(r,e,t){if(Zt(r.app))return Promise.reject(es(r));let n=rs(r),a=await Ws(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",bb,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&V_(r),u}),c=await ia._fromIdTokenResponse(n,"signIn",a);return await n._updateCurrentUser(c.user),c}function yl(r,e,t){return Zt(r.app)?Promise.reject(es(r)):F_(He(r),Xs.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&V_(r),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _l(r,e){let t=He(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&L_(t.auth,s,e);let{email:i}=await pb(t.auth,s);i!==r.email&&await r.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zp(r){return He(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h_(r,e){return xt(r,"POST","/v2/accounts/mfaEnrollment:start",st(r,e))}function Sb(r,e){return xt(r,"POST","/v2/accounts/mfaEnrollment:finalize",st(r,e))}function Rb(r,e){return xt(r,"POST","/v2/accounts/mfaEnrollment:start",st(r,e))}function Pb(r,e){return xt(r,"POST","/v2/accounts/mfaEnrollment:finalize",st(r,e))}var ul="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ll=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ul,"1"),this.storage.removeItem(ul),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nb=1e3,Ob=10,Np=class extends ll{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=rb(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);nb()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,Ob):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},Nb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Np.type="LOCAL";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kb=1e3;function Ep(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function yp(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Op=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=yp(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Ep(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=yp(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=yp(e);if(window.cookieStore){let c=(l=>{let B=l.changed.find(g=>g.name===n);B&&t(B.value),l.deleted.find(g=>g.name===n)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=Ep(n),i=setInterval(()=>{let c=Ep(n);c!==s&&(t(c),s=c)},kb),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Op.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kp=class extends ll{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};kp.type="SESSION";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xb(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hl=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let c=Array.from(a).map(async l=>l(t.origin,i)),u=await xb(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};hl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xp=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{let l=M_("",20);s.port1.start();let B=setTimeout(()=>{u(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let g=d;if(g.data.eventId===l)switch(g.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B_(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G_(){return typeof B_().WorkerGlobalScope<"u"&&typeof B_().importScripts=="function"}async function Fb(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Lb(){return navigator?.serviceWorker?.controller||null}function Vb(){return G_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U_="firebaseLocalStorageDb",Mb=1,aa="firebaseLocalStorage",Bl="fbase_key",d_="firebase:auth:idb",Gb=800,Ub=3,f_=800,tc=2500,ra="DB_TIMEOUT",Zs=class{constructor(e){this.request=e}toPromise(e=tc){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(ra))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function wl(r,e){return r.transaction([aa],e?"readwrite":"readonly").objectStore(aa)}function Hb(){let r=indexedDB.deleteDatabase(U_);return new Zs(r).toPromise()}function H_(){let r=indexedDB.open(U_,Mb);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(ra)))},tc);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(aa,{keyPath:Bl})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(aa))n=!0,e(i);else{i.close();try{await Hb();let a=await H_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function qb(r,e,t,n=tc){let s=wl(r,!0).put({[Bl]:e,value:t});return new Zs(s).toPromise(n)}async function jb(r,e){let t=wl(r,!1).get(e),n=await new Zs(t).toPromise();return n===void 0?null:n.value}function Kb(r,e,t=tc){let n=wl(r,!0).delete(e);return new Zs(n).toPromise(t)}function zb(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function p_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function _p(r,e,t,n=tc){let s=r.transaction([aa],"readwrite"),i=s.objectStore(aa);return new Promise((a,c)=>{let u=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(ra))}},n),g=p=>{u||(u=!0,clearTimeout(d),a(p))},C=p=>{u||(u=!0,clearTimeout(d),c(p))};try{s.addEventListener("complete",()=>{l&&g(B)}),s.addEventListener("error",()=>C(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>C(zb(s)));let p=i.get(e);p.addEventListener("error",()=>C(p.error)),p.addEventListener("success",()=>{if(!u)try{let S=p.result,P=S?.value??null,{request:F,changed:K}=t(i,S);if(!F){B={changed:!1,skipped:!0,existingValue:P},l=!0;return}B={changed:K,skipped:!1,existingValue:P},F.addEventListener("error",()=>C(F.error)),F.addEventListener("success",()=>{l=!0})}catch(S){try{s.abort()}catch{}C(S)}})}catch(p){C(p)}})}var Fp=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=H_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(a instanceof Error&&a.message===ra||!t()||n++>Ub)throw a}}}async initializeServiceWorkerMessaging(){return G_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hl._getInstance(Vb()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Fb(),!this.activeServiceWorker)return;this.sender=new xp(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Lb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await qb(e,ul,"1",f_),await Kb(e,ul,f_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===ra}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>_p(i,e,(a,c)=>({changed:p_(c,t),request:a.put({[Bl]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>_p(a,e,(c,u)=>{let l=u?.value??null;return n(l)?{changed:p_(u,t),request:c.put({[Bl]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>jb(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===ra&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>_p(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=wl(i,!1).getAll();return new Zs(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&Fo(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(d_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(d_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Gb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};Fp.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g_(r,e){return xt(r,"POST","/v2/accounts/mfaSignIn:start",st(r,e))}function Jb(r,e){return xt(r,"POST","/v2/accounts/mfaSignIn:finalize",st(r,e))}function Wb(r,e){return xt(r,"POST","/v2/accounts/mfaSignIn:finalize",st(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sR=ub("rcb"),iR=new Qs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zu="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qb(r,e,t){if(!r._getRecaptchaConfig())try{await hb(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){oe(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ws(r,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===Go){oe(t?.type===Zu,l,"argument-error");let d=await wp(l,B,t);return h_(l,d)}return h_(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{oe(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;oe(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ws(r,a,"mfaSmsSignIn",async(B,d)=>{if(d.phoneSignInInfo.captchaResponse===Go){oe(t?.type===Zu,B,"argument-error");let g=await wp(B,d,t);return g_(B,g)}return g_(B,d)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ws(r,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Go){oe(t?.type===Zu,u,"argument-error");let B=await wp(u,l,t);return u_(u,B)}return u_(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function wp(r,e,t){oe(t.type===Zu,r,"argument-error");let n=await t.verify();oe(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xo=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=rs(e)}verifyPhoneNumber(e,t){return Qb(this.auth,e,He(t))}static credential(e,t){return Jo._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Jo._fromTokenResponse(t,n):null}};Xo.PROVIDER_ID="phone";Xo.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zo=class extends $s{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return na(e,this._buildIdpRequest())}_linkToIdToken(e,t){return na(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return na(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function $b(r){return x_(r.auth,new Zo(r),r.bypassAuthState)}function Yb(r){let{auth:e,user:t}=r;return oe(t,e,"internal-error"),vb(t,new Zo(r),r.bypassAuthState)}async function Xb(r){let{auth:e,user:t}=r;return oe(t,e,"internal-error"),Ab(t,new Zo(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lp=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(c)(u)}catch(B){this.reject(B);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return $b;case"linkViaPopup":case"linkViaRedirect":return Xb;case"reauthViaPopup":case"reauthViaRedirect":return Yb;default:ts(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zb=new Qs(2e3,1e4);var Vp=class r extends Lp{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return oe(e,this.auth,"internal-error"),e}async onExecution(){Uo(this.filter.length===1,"Popup operations only handle one event");let e=M_();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Js(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Js(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Js(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Zb.get())}};e()}};Vp.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aR=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oR=new Qs(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cR=new Qs(5e3,15e3);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uR=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dl=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Kn("unexpected MultiFactorSessionType")}}},Mp=class r extends dl{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return Sb(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Jb(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},fl=class{constructor(){}static assertion(e){return Mp._fromCredential(e)}};fl.FACTOR_ID="phone";var pl=class{static assertionForEnrollment(e,t){return gl._fromSecret(e,t)}static assertionForSignIn(e,t){return gl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;oe(typeof t.user?.auth<"u","internal-error");let n=await Rb(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return ml._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};pl.FACTOR_ID="totp";var gl=class r extends dl{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return oe(typeof this.secret<"u",e,"argument-error"),Pb(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){oe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return Wb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},ml=class r{constructor(e,t,n,s,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Yu(e)||Yu(t))&&(n=!0),n&&(Yu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Yu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Yu(r){return typeof r>"u"||r?.length===0}var m_="@firebase/auth",C_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gp=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){oe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eA(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function tA(r){Pr(new ln("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=n.options;oe(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:a,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:N_(r)},l=new Ap(n,s,i,u);return Bb(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Pr(new ln("auth-internal",e=>{let t=rs(e.getProvider("auth").getImmediate());return(n=>new Gp(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),_n(m_,C_,eA(r)),_n(m_,C_,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nA(){return document.getElementsByTagName("head")?.[0]??document}function rA(r){return new Promise((e,t)=>{let n=document.createElement("script");try{_m(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=Js("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",nA().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sA=300,lR=Jg("authIdTokenMaxAge")||sA;ab({loadJS:rA,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});tA("Browser");var Dl=(r,e)=>wt(r,"profiles",e),iA=/^[A-Za-z0-9]{20,40}$/;async function q_(r,e,t){if(!/^[a-zA-Z0-9_]{3,20}$/.test(t))throw Error("name");await Xr(Dl(r,e),{name:t})}async function j_(r,e,t){if(!iA.test(t)||e.id===t)throw Error("code");let n=await Ks(Dl(r,t));if(!n.exists())throw Error("code");let s=No(r);s.set(wt(r,"limits",e.id),{at:yn(),target:t}),s.set(wt(r,"links",e.id+"_"+t),{sender:e.id,receiver:t,fromName:e.data().name,toName:n.data().name,state:"pending",created:yn()}),await s.commit()}function Jp(r,e,t){return Qu(r,async n=>{let s=await n.get(e.ref);if(!s.exists()||!s.data().created.isEqual(e.data().created)||s.data().state!==e.data().state)throw Error("changed");t?n.update(e.ref,{state:"friends"}):n.delete(e.ref)})}function K_(r,e,t,n){let s=Po($r(r,"links"),Zy(Bp("sender","==",e),Bp("receiver","==",e)));return jn(s,{includeMetadataChanges:!0},i=>{i.metadata.hasPendingWrites||t(i.docs,i.metadata.fromCache)},n)}function aA(r,e,t,n,s){let i=lh(r,"together"),a=Kp(i,{persistence:document.querySelector('meta[name="corbel-session"]')?kg(r):jo});a.languageCode="tr";let c,u=!1,l=op(i),B,d,g=0,C=!1,p=(ge,...he)=>{let Re=document.createElement(ge);return Re.append(...he),Re},S=(...ge)=>p("div",...ge),P=(ge,he="text")=>{let Re=p("input");return Re.type=he,Re.placeholder=ge,Re.setAttribute("aria-label",ge),Re},F=p("output");F.setAttribute("role","status");let K={"session-store":"Oturum kaydedilemedi. Windows profilini kontrol et.",busy:"\xD6nce etkin oturumu sonland\u0131r.",length:"Mesaj 1\u20131500 karakter olmal\u0131.",name:"Takma ad 3\u201320 harf, rakam veya alt \xE7izgi i\xE7ermeli (A-Z).",code:"Kendi kodun d\u0131\u015F\u0131nda ge\xE7erli bir arkada\u015F kodu gir.",changed:"\u0130stek de\u011Fi\u015Fti. Listeyi kontrol et.","auth/too-many-requests":"\xC7ok fazla deneme yap\u0131ld\u0131. Daha sonra tekrar dene.","auth/weak-password":"Daha g\xFC\xE7l\xFC bir parola se\xE7.","auth/invalid-credential":"E-posta veya parola hatal\u0131.","auth/invalid-email":"Ge\xE7erli bir e-posta gir.","auth/email-already-in-use":"Kay\u0131t tamamlanamad\u0131. Giri\u015F yapmay\u0131 veya parola s\u0131f\u0131rlamay\u0131 dene.","permission-denied":"\u0130\u015Flem reddedildi. Bekleyen istekleri kontrol et ve 30 saniye bekle."};function j(ge){F.textContent=K[ge.code||ge.message]||"\u0130\u015Flem tamamlanamad\u0131. Ba\u011Flant\u0131y\u0131 ve Firebase ayarlar\u0131n\u0131 kontrol et."}async function Z(ge){if(!C){C=!0,F.textContent="\u0130\u015Fleniyor\u2026";try{await ge(),F.textContent==="\u0130\u015Fleniyor\u2026"&&(F.textContent="")}catch(he){j(he)}finally{C=!1}}}let se=(ge,he)=>{let Re=p("button",ge);return Re.type="button",Re.onclick=()=>Z(he),Re};function Q(){c?.reset?.(),c?.dispose?.(),c=null,g++,B?.(),B=null,e.replaceChildren(),F.textContent=""}t.addEventListener("close",()=>{u=!1,c?.close?.(),d||Q()}),t.addEventListener("corbel-ai",()=>{c?c.open():u=!0});let T=0,_=!1,D=null,A=p("output");A.setAttribute("role","status");function b(ge){A.textContent=K[ge.code||ge.message]||"\u0130\u015Flem tamamlanamad\u0131. Ba\u011Flant\u0131y\u0131 ve Firebase ayarlar\u0131n\u0131 kontrol et."}async function N(ge){if(!_){_=!0,A.textContent="\u0130\u015Fleniyor\u2026";try{await ge(),A.textContent==="\u0130\u015Fleniyor\u2026"&&(A.textContent="")}catch(he){b(he)}finally{_=!1}}}let w=(ge,he)=>{let Re=p("button",ge);return Re.type="button",Re.onclick=()=>N(he),Re};function Se(){D?.reset?.(),D?.dispose?.(),D=null,T++,s&&s.body.replaceChildren(),A.textContent=""}s&&s.panel.addEventListener("close",Se);let it=!1;a.onAuthStateChanged(ge=>{let he=it&&!ge;it=!!ge,he&&(Se(),s?.panel.open&&s.panel.close())});async function Tn(){await _l(a.currentUser),A.textContent="Do\u011Frulama e-postas\u0131 g\xF6nderildi."}async function an(){if(!s||(Se(),!s.panel.open))return;let ge=T;if(await a.authStateReady(),ge!==T||!s.panel.open)return;let he=a.currentUser;if(!he){let vt=P("E-posta","email"),Dt=P("Together parolas\u0131","password");Dt.autocomplete="current-password";let ht=async Pe=>{let Bt=Dt.value;if(Dt.value="",Pe&&Bt.length<10)throw{code:"auth/weak-password"};await(Pe?El:yl)(a,vt.value.trim(),Bt),await an(),Pe&&await Tn()};Dt.onkeydown=Pe=>{Pe.key==="Enter"&&N(()=>ht(!1))},s.body.append(p("small","Corbel AI yaln\u0131zca do\u011Frulanm\u0131\u015F Together hesab\u0131yla \xE7al\u0131\u015F\u0131r. Ayr\u0131 sosyal hesap kullan; Minecraft parolan\u0131 yazma."),vt,Dt,S(w("Giri\u015F yap",()=>ht(!1)),w("Kay\u0131t ol",()=>ht(!0))),w("Parolam\u0131 unuttum",async()=>{await Cl(a,vt.value.trim()),A.textContent="Kay\u0131tl\u0131 adres i\xE7in s\u0131f\u0131rlama ba\u011Flant\u0131s\u0131n\u0131 kontrol et."}),A);return}if(!he.emailVerified){s.body.append(p("small","Corbel AI i\xE7in e-posta adresini do\u011Frula: "+he.email),p("small","Do\u011Frulama e-postas\u0131ndaki ba\u011Flant\u0131ya bas, sonra buradan denetle."),S(w("Do\u011Frulad\u0131m",async()=>{await ec(he),await he.getIdToken(!0),await an()}),w("Tekrar g\xF6nder",Tn)),A);return}let Re=p("section");Re.className="corbel-ai-only",D=Ul({user:he,node:p,inbox:Re,standalone:!0}),s.body.append(Re),D.open()}async function At(){if(Q(),!t.open)return;let ge=g;if(await a.authStateReady(),ge!==g||!t.open)return;let he=a.currentUser,Re=se("\xC7\u0131k\u0131\u015F yap",async()=>{c?.reset?.(),c?.dispose?.(),c=null,await zp(a),d?.dispose(),d=null,await At()});if(!he){let de=P("E-posta","email"),xe=P("Together parolas\u0131","password");xe.autocomplete="current-password";let Ze=async at=>{let Ue=xe.value;if(xe.value="",at&&Ue.length<10)throw{code:"auth/weak-password"};await(at?El:yl)(a,de.value.trim(),Ue),await At(),at&&await Wt()};xe.onkeydown=at=>{at.key==="Enter"&&Z(()=>Ze(!1))},e.append(p("small","Ayr\u0131 sosyal hesap \u2022 Minecraft parolan\u0131 kullanma. Yeni parola en az 10 karakter olmal\u0131. Rust s\xFCr\xFCm\xFCnde oturum bu Windows hesab\u0131nda saklan\u0131r. Ortak bilgisayarda \xC7\u0131k\u0131\u015F yap d\xFC\u011Fmesini kullan."),de,xe,S(se("Giri\u015F yap",()=>Ze(!1)),se("Kay\u0131t ol",()=>Ze(!0))),se("Parolam\u0131 unuttum",async()=>{await Cl(a,de.value.trim()),F.textContent="Kay\u0131tl\u0131 adres i\xE7in s\u0131f\u0131rlama ba\u011Flant\u0131s\u0131n\u0131 kontrol et."}),F);return}if(e.append(S(p("small",he.email),Re),F),!he.emailVerified){e.append(p("small","E-posta adresini do\u011Frulad\u0131ktan sonra buraya d\xF6n."),S(se("Do\u011Frulad\u0131m",async()=>{await ec(he),await he.getIdToken(!0),await At()}),se("Tekrar g\xF6nder",Wt)));return}let vt=await Ks(Dl(l,he.uid));if(ge!==g)return;if(!vt.exists()){let de=P("Kal\u0131c\u0131 takma ad");e.append(p("small","Kodunu bilenler takma ad\u0131n\u0131 g\xF6rebilir. Bu ad Minecraft kimli\u011Fi de\u011Fildir."),S(de,se("Profili olu\u015Ftur",async()=>{await q_(l,he.uid,de.value.trim()),await At()})));return}let Dt=P("Arkada\u015F kodun");Dt.value=he.uid,Dt.readOnly=!0;let ht=P("Arkada\u015F\u0131n\u0131n kodu"),Pe=P("\u0130sim veya kodla filtrele","search"),Bt=p("section"),bn=p("small","Liste y\xFCkleniyor\u2026");e.append(p("strong",vt.data().name+" \xB7 Arkada\u015F kodun"),S(Dt,se("Kopyala",async()=>{Dt.select(),await navigator.clipboard.writeText(he.uid),F.textContent="Kod kopyaland\u0131."})),S(ht,se("\u0130stek g\xF6nder",async()=>{await j_(l,vt,ht.value.trim()),ht.value="",F.textContent="\u0130stek g\xF6nderildi."})),Pe,bn,Bt);let An=wt(l,"names",vt.data().name.toLowerCase()),zn=P("Tam kullan\u0131c\u0131 ad\u0131"),Jn=p("small"),on=se("Adla bulunmay\u0131 a\xE7",async()=>{let de=(await Ks(An)).data()?.uid===he.uid;de?await ta(An):await Xr(An,{uid:he.uid}),on.textContent=de?"Adla bulunmay\u0131 a\xE7":"Adla bulunmay\u0131 kapat"});on.disabled=!0,Ks(An).then(de=>{if(de.exists()&&de.data().uid!==he.uid){on.textContent="Ad al\u0131nm\u0131\u015F \xB7 kod kullan";return}de.exists()&&(on.textContent="Adla bulunmay\u0131 kapat"),on.disabled=!1}).catch(()=>on.textContent="Ad dizini kullan\u0131lam\u0131yor"),e.append(S(zn,se("Ad\u0131 ara",async()=>{let de=zn.value.trim().toLowerCase();if(ht.value="",Jn.textContent="",!/^[a-z0-9_]{3,20}$/.test(de))throw Error("name");let xe=(await Ks(wt(l,"names",de))).data();if(!xe||xe.uid===he.uid){Jn.textContent="E\u015Fle\u015Fme yok.";return}ht.value=xe.uid,Jn.textContent="\u0130stek g\xF6ndermeden \xF6nce yukar\u0131daki kodu arkada\u015F\u0131nla do\u011Frula."})),Jn,p("small","Adla bulunmay\u0131 a\xE7arsan do\u011Frulanm\u0131\u015F \xFCyeler tam ad\u0131nla kodunu bulabilir."),on),d=n_({db:l,user:he,body:e,panel:t,node:p,row:S,button:se,field:P,fail:j,iceServers:n});let Ft=p("section"),Qt=p("section"),Cr=p("small","Arkada\u015Flar y\xFCkleniyor\u2026");Ft.className="corbel-inbox";let $t=se("Mesajlar",()=>{Qt.hidden=!Qt.hidden,$t.setAttribute("aria-expanded",String(!Qt.hidden)),cn.textContent=Qt.hidden?"+":"\u2212"}),cn=p("span","+");cn.className="corbel-inbox-mark",cn.setAttribute("aria-hidden","true"),$t.append(cn),$t.setAttribute("aria-expanded","false"),Qt.hidden=!0,Qt.append(Cr),Ft.append($t,Qt),c=Ul({user:he,node:p,inbox:Ft}),e.prepend(Ft),u&&(u=!1,c.open()),d.placeChat(Ft),e.append(Pe,bn,Bt);function Wn(de,xe){let Ze=[];for(let at of de){let Ue=at.data();if(Ue.state!=="friends")continue;let Yt=Ue.receiver===he.uid,vn=Yt?Ue.sender:Ue.receiver,Er=Yt?Ue.fromName:Ue.toName;Ze.push(se(Er+" \xB7 Sohbeti a\xE7",()=>d.openChat(vn)))}Ze.length||(Cr.textContent=xe?"Arkada\u015F listesi i\xE7in ba\u011Flant\u0131 bekleniyor\u2026":"Hen\xFCz onaylanm\u0131\u015F arkada\u015F\u0131n yok. \u0130ste\u011Fin kabul edilince burada sohbet ba\u015Flatabilirsin.",Ze.push(Cr,se("Arkada\u015F ekle",()=>{ht.focus(),ht.scrollIntoView({block:"center"})}))),Qt.replaceChildren(...Ze)}let Ge=[];function Ke(){Bt.replaceChildren();for(let de of Ge){let xe=de.data(),Ze=xe.receiver===he.uid,at=xe.state==="friends",Ue=Ze?xe.fromName:xe.toName,Yt=Ze?xe.sender:xe.receiver;if(!(Ue+" "+Yt).toLowerCase().includes(Pe.value.trim().toLowerCase()))continue;let vn=S();Ze&&!at&&vn.append(se("Kabul et",()=>Jp(l,de,!0)),d.block(Yt,Ue,de.ref)),vn.append(se(at?"Arkada\u015Fl\u0131ktan \xE7\u0131kar":Ze?"Reddet":"Geri \xE7ek",async()=>{(!at||confirm(Ue+" arkada\u015Fl\u0131ktan \xE7\u0131kar\u0131ls\u0131n m\u0131?"))&&await Jp(l,de,!1)})),Bt.append(p("article",p("strong",Ue+" \xB7 "+(at?"Arkada\u015F":Ze?"Gelen istek":"G\xF6nderildi")),p("small",Yt),...at?[d.actions(Yt)]:[],vn))}Bt.childElementCount||Bt.append(p("small",Pe.value?"E\u015Fle\u015Fme yok.":"Hen\xFCz arkada\u015F veya istek yok."))}Pe.oninput=Ke,B=K_(l,he.uid,(de,xe)=>{g===ge&&(d.update(de),Wn(de,xe),Ge=de,bn.textContent=xe?"Ba\u011Flant\u0131 bekleniyor\u2026":"G\xFCncel \xB7 "+de.length+" kay\u0131t",Ke())},de=>{g===ge&&(bn.textContent=Cr.textContent="Liste al\u0131namad\u0131",j(de))})}async function Wt(){await _l(a.currentUser),F.textContent="Do\u011Frulama e-postas\u0131 g\xF6nderildi."}return{openTogether(){d?t.dispatchEvent(new Event("corbel-open")):C?e.append(F):Z(At)},openAI(){return s?(_||N(an),!0):!1}}}return fw(oA);})();
