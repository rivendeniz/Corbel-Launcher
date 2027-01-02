import {DurableObject} from 'cloudflare:workers';
import {reserve} from './logic.mjs';
import {handleFetch} from './http.mjs';
export class DailyLimit extends DurableObject {
 async take(id,day){
   const s=this.ctx.storage;
   if(await s.getAlarm()===null)await s.setAlarm((day+2)*86400000);
   if(Math.floor(Date.now()/86400000)!==day)return 'day';
   return s.transactionSync(()=>reserve(s.kv,id,Date.now()));
 }
 async closeDay(){await this.ctx.storage.put('closed',true)}
 async alarm(){await this.ctx.storage.deleteAll()}
}
export default {
 fetch(req,env){return handleFetch(req,env)}
};
