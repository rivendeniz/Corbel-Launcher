import {createRemoteJWKSet,jwtVerify} from 'jose';
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
export async function authenticate(token,project,verifyKeys=keys){
 if(!project||!token||token.length>8192)throw Error();
 const {payload:p}=await jwtVerify(token,verifyKeys,{issuer:'https://securetoken.google.com/'+project,audience:project,algorithms:['RS256'],requiredClaims:['sub','exp','iat','auth_time']});
 const now=Math.floor(Date.now()/1000);
 if(!p.email_verified||p.email_verified!==true||!p.sub||p.sub.length>128||p.iat>now||p.auth_time>now||p.firebase?.sign_in_provider!=='password')throw Error();
 return p.sub;
}
export function validate(messages){
 if(!Array.isArray(messages)||!messages.length||messages.length>5||messages.length%2!==1)return false;
 let bytes=0;
 for(const [i,m] of messages.entries()){
  if(!m||m.role!==(i%2?'assistant':'user')||typeof m.content!=='string'||!m.content.trim()||Object.keys(m).length!==2)return false;
  bytes+=new TextEncoder().encode(m.content).length;
 }
 return bytes<=2400;
}

// Gemma 4 on Workers Free. Rollback: use @cf/mistralai/mistral-small-3.1-24b-instruct
// and the previous Worker version ace2dbf9-f5f1-4074-8293-1abfebfe4fab if needed.
export const MODEL='@cf/google/gemma-4-26b-a4b-it';
// Prices from Cloudflare Workers AI pricing (neurons per million tokens).
export const RATES={input:9091,output:27273};
// Leave at least 2,000 of the account-wide 10,000 free daily neurons for other usage.
export const DAILY_NEURONS=8000;
// Byte fallback estimate includes system bytes and 256 template tokens.
// Gross limit independent of refunds: 220 x 34 = 7480.
export const REQUEST_NEURONS=34;
export const USER_DAILY=20;
export const GLOBAL_DAILY=220;
export const COOLDOWN_MS=8000;
export const MAX_TOKENS=256;
export const TIMEOUT_MS=30000;
const SYSTEM='Corbel AI. Kısa Türkçe yanıtla. Hesaplara, cihaza veya özel iletilere erişemezsin. Şifre veya kişisel bilgi isteme. Minecraft: Gerekirse sürüm/mod sor. Tariflerde adet ve konumları kontrol et. Emin değilsen uydurma, tarif kitabına yönlendir.';
const BASE='Corbel AI. Kısa Türkçe yanıtla. Özel verilere erişemezsin. Şifre veya kişisel bilgi isteme. Emin değilsen uydurma. Yalnızca şu metni harfiyen kopyala: ';
// Vanilla Java recipes. Recognize explicit versions checked against local game data.
const supportedJava=/^(?:minecraft\s+)?(?:java\s+)?(?:1\.20\.1|1\.21(?:\.1|\.11)?|26\.(?:1\.2|2|3|4))(?:['’]?(?:da|de|ta|te))?\s+/u;
export const recipes=new Map([
 ['meşale','1 kömür veya odun kömürü, hemen altına 1 çubuk → 4 meşale.'],
 ['kova','3 demir külçesi: üst sol ve üst sağ, orta sıranın ortası.'],
 ['kitaplık','Üst ve alt sırada üçer kalas, orta sırada 3 kitap.'],
 ['sandık','Merkez boş, çevresindeki 8 kareye birer kalas.'],
 ['fırın','Merkez boş, çevresindeki 8 kareye birer kırık taş.'],
 ['çalışma masası','2×2 kareyi 4 kalasla doldur.'],
 ['merdiven','7 çubuk: iki yan sütun dolu, ortada sadece merkez → 3 merdiven.'],
 ['çubuk','2 kalas aynı sütunda bitişik → 4 çubuk.'],
 ['yay','Sol orta ve orta sütunun üst ve altına çubuk, sağ sütuna 3 ip.'],
 ['kalkan','Üst orta demir külçesi, üst köşeler, orta sıra ve alt orta kalas.'],
 ['huni','Merkeze sandık, üst ve orta sıra kenarları ile alt ortaya demir külçesi.'],
 ['örs','Üst sıraya 3 demir bloğu, merkeze ve alt sıraya toplam 4 demir külçesi.'],
 ['kağıt','3 şeker kamışı yan yana → 3 kâğıt.'],
 ['ekmek','3 buğday yatay bitişik.'],
 ['cam panel','İki bitişik sıraya üçer cam → 16 cam panel.']
]);
for(const [name,material] of [['demir','demir külçesi'],['elmas','elmas'],['taş','kırık taş'],['altın','altın külçesi'],['tahta','kalas']]){
 recipes.set(name+' kazma','Üst sıra 3 '+material+', orta kareye 1 çubuk, alt ortaya 1 çubuk.');
 recipes.set(name+' kılıç','Tek sütunda üstten alta: 2 '+material+', sonra 1 çubuk.');
 recipes.set(name+' kürek','Tek sütunda üstten alta: 1 '+material+', sonra 2 çubuk.');
 recipes.set(name+' balta','Sol üst, üst orta ve sol orta: '+material+'. Merkez ve alt orta: çubuk.');
 recipes.set(name+' çapa','Sol üst ve üst orta: '+material+'. Merkez ve alt orta: çubuk.');
}
for(const [name,m] of [['demir','demir külçesi'],['altın','altın külçesi'],['elmas','elmas'],['deri','deri']]){
 recipes.set(name+' kask','5 '+m+': üst sıra dolu, orta sıranın sol ve sağ uçları dolu.');
 recipes.set(name+' göğüslük','8 '+m+': sadece üst orta boş, diğer tüm kareler dolu.');
 recipes.set(name+' pantolon','7 '+m+': üst sıra ve iki yan sütun dolu.');
 recipes.set(name+' bot','4 '+m+': iki bitişik sıranın sadece sol ve sağ uçları dolu.');
}
for(const wood of ['meşe','ladin','huş','orman ağacı','akasya','koyu meşe','mangrov','kiraz']){
 const p=wood+' kalası';
 recipes.set(wood+' kapı','2 sütun × 3 sıra, 6 '+p+' → 3 kapı.');
 recipes.set(wood+' tuzak kapısı','2 tam sıra, 6 '+p+' → 2 tuzak kapısı.');
 recipes.set(wood+' basamak','3 '+p+' yatay yan yana → 6 basamak.');
 recipes.set(wood+' merdiven','6 '+p+': soldan başlayıp üstten alta 1, 2, 3 kalas → 4 merdiven.');
 recipes.set(wood+' tekne','5 '+p+': üst sırada iki uç, alt sırada üç kare dolu.');
 recipes.set(wood+' tabela','Üst iki sıra 6 '+p+', alt ortaya 1 çubuk → 3 tabela.');
 recipes.set(wood+' çit','İki sıranın her biri: '+p+', çubuk, '+p+' → 3 çit.');
 recipes.set(wood+' çit kapısı','İki sıranın her biri: çubuk, '+p+', çubuk → 1 çit kapısı.');
}
for(const [item,recipe] of [
 ['makas','2 demir külçesini çapraz komşu karelere koy.'],
 ['çakmak','1 demir külçesi ve 1 çakmak taşı, konum fark etmez.'],
 ['kazan','7 demir külçesi: iki yan sütun ve alt orta dolu.'],
 ['vagon','5 demir külçesi: ilk sırada iki uç, ikinci sırada üç kare dolu.'],
 ['demir kapı','2 sütun × 3 sıra, 6 demir külçesi → 3 kapı.'],
 ['demir tuzak kapısı','2×2 kareye 4 demir külçesi.'],
 ['kase','3 kalas: üst sırada iki uç, sonraki sırada orta → 4 kase.'],
 ['bal kabağı turtası','1 bal kabağı, 1 şeker ve 1 yumurta, konum fark etmez.'],
 ['kum taşı','2×2 kareye 4 kum → 1 kum taşı.'],
 ['saman balyası','3×3 kareyi 9 buğdayla doldur.']
])recipes.set(item,recipe);
export function systemFor(text){
 const question=text.trim().toLocaleLowerCase('tr').replace(supportedJava,'').replaceAll('â','a').replace(/[^a-zçğıöşü0-9]+/gu,' ').trim();
 const match=/^(?:(?:merhaba|selam|minecraft|ta|te|bir|bana|peki) )*(.+?) (?:nasıl yapılır|nasıl yaparım|nasıl üretilir|nasıl yapılır acaba|yapımı|nasıl yapılabilir|nasıl yapılır anlat|tarifi|tarifi nedir)(?: tek cümleyle yanıtla)?$/.exec(question);
 const hint=match&&recipes.get(match[1]);
 return hint?BASE+hint:SYSTEM;
}

// One SQLite-backed object per UTC day. Reserve worst-case neurons and request
// slots atomically before inference; reconcile to actual usage after success.
// Failed, timed-out or aborted attempts keep their reservation (no refund).
export function reserve(s,id,now){
 const legacy=s.get('total')||0;
 const requests=s.get('requests')??legacy;
 const charged=s.get('neurons')??(legacy*REQUEST_NEURONS);
 const user=s.get(id)||{count:0,last:0};
 if(s.get('closed')||requests>=GLOBAL_DAILY||charged+REQUEST_NEURONS>DAILY_NEURONS)return 'day';
 if(user.count>=USER_DAILY)return 'personal';
 if(user.count&&now-user.last<COOLDOWN_MS)return 'slow';
 s.put('requests',requests+1);
 s.put('neurons',charged+REQUEST_NEURONS);
 s.put(id,{count:user.count+1,last:now});
 return 'ok';
}
export function reconcile(s,actual){
 if(!Number.isFinite(actual)||actual<=0)return;
 const cost=Math.max(1,Math.ceil(actual));
 const legacy=s.get('total')||0;
 const charged=s.get('neurons')??(legacy*REQUEST_NEURONS);
 if(cost>REQUEST_NEURONS){
  s.put('closed',true);
  s.put('overrun',(s.get('overrun')||0)+cost-REQUEST_NEURONS);
  s.put('neurons',DAILY_NEURONS);
  return;
 }
 if(!s.get('closed')&&charged>=REQUEST_NEURONS)s.put('neurons',charged-REQUEST_NEURONS+cost);
}
export function neuronCost(u){
 if(!u||typeof u!=='object'||Array.isArray(u))return null;
 const valid=n=>Number.isSafeInteger(n)&&n>0;
 const {prompt_tokens:i,completion_tokens:o,total_tokens:t,neurons:n}=u;
 const tokens='prompt_tokens' in u||'completion_tokens' in u||'total_tokens' in u;
 const direct='neurons' in u;
 const measured=Number.isFinite(n)&&n>0?n:0;
 const calculated=valid(i)&&valid(o)?(i*RATES.input+o*RATES.output)/1e6:0;
 const cost=Math.ceil(Math.max(measured,calculated));
 if(cost>REQUEST_NEURONS)return cost;
 if(direct&&!measured||tokens&&(!calculated||('total_tokens' in u&&t!==i+o)))return null;
 if(calculated&&o>MAX_TOKENS||direct&&tokens&&Math.abs(measured-calculated)>0.01)return null;
 return cost||null;
}
export function replyText(answer){
 if(typeof answer?.response==='string')return answer.response.trim();
 const content=answer?.choices?.[0]?.message?.content;
 return typeof content==='string'?content.trim():'';
}
function quotaError(e){
 return e?.status===402||e?.status===429||/quota|neurons|daily limit|allocation exceeded/i.test(String(e?.message||''));
}
export async function chat(env,uid,messages){
 if(!validate(messages))return [400,{error:'message'}];
 const day=Math.floor(Date.now()/86400000);
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(day+':'+uid));
 const key='u'+Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
 const counter=env.LIMIT.get(env.LIMIT.idFromName('day-'+day));
 const result=await counter.take(key,day);
 if(result!=='ok')return [429,{error:result}];
 const timeout=Number.isFinite(env.AI_TIMEOUT_MS)&&env.AI_TIMEOUT_MS>0?env.AI_TIMEOUT_MS:TIMEOUT_MS;
 let timer;
 try{
  // Ignore our own version labels when checking prior user constraints.
  const scoped=messages.slice(0,-1).some(m=>m.role==='user'&&/mod|bedrock|fabric|forge|skyblock|sürüm|paket|\d+\.\d+/iu.test(m.content));
  const system=scoped?SYSTEM:systemFor(messages.at(-1).content);
  const answer=await Promise.race([
   env.AI.run(MODEL,{
    messages:[{role:'system',content:system},...(system===SYSTEM?messages:messages.slice(-1))],
    max_tokens:MAX_TOKENS,
    chat_template_kwargs:{enable_thinking:false},
    stream:false
   }),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(Object.assign(Error('timeout'),{timeout:true})),timeout)})
  ]);
  clearTimeout(timer);timer=null;
  const reply=replyText(answer);

  const cost=neuronCost(answer?.usage);
  if(cost>REQUEST_NEURONS||reply&&cost!==null){
   try{await counter.reconcile(cost)}catch{if(cost>REQUEST_NEURONS)await counter.closeDay()}
  }
  if(!reply)throw Error('empty');
  return [200,{reply}];
 }catch(e){
  if(quotaError(e)){
   try{await counter.closeDay()}catch{}
   return [429,{error:'day'}];
  }
  return [503,{error:'unavailable'}];
 }finally{
  if(timer)clearTimeout(timer);
 }
}
