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
// One SQLite-backed object per UTC day. Reserve before inference, including failures.
export function reserve(s,id,now){
 const total=s.get('total')||0, user=s.get(id)||{count:0,last:0};
 if(s.get('closed')||total>=80)return 'day';
 if(user.count>=15)return 'personal';
 if(user.count&&now-user.last<8000)return 'slow';
 s.put('total',total+1);
 s.put(id,{count:user.count+1,last:now});
 return 'ok';
}
export async function chat(env,uid,messages){
 if(!validate(messages))return [400,{error:'message'}];
 const day=Math.floor(Date.now()/86400000);
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(day+':'+uid));
 const key='u'+Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
 const counter=env.LIMIT.get(env.LIMIT.idFromName('day-'+day));
 const result=await counter.take(key,day);
 if(result!=='ok')return [429,{error:result}];
 try{
   const answer=await env.AI.run('@cf/mistralai/mistral-small-3.1-24b-instruct',{
    messages:[{role:'system',content:'Sen Corbel AI, Corbel Launcher sohbet yardımcısısın. Türkçe, kısa ve anlaşılır yanıt ver. Genel sohbet ve Minecraft konusunda yardım et. Bilgisayara, hesaplara veya özel mesajlara erişimin yok. Şifre, anahtar veya kişisel bilgi isteme. Bilmediğini söyle.'},...messages],
    max_tokens:256,stream:false
   });
   if(typeof answer?.response!=='string'||!answer.response.trim())throw Error();
   return [200,{reply:answer.response.trim()}];
 }catch(e){
   if([402,429].includes(e.status)||/quota|neurons|daily limit|allocation exceeded/i.test(e.message)){
    await counter.closeDay();
    return [429,{error:'day'}];
   }
   return [503,{error:'unavailable'}];
 }
}
