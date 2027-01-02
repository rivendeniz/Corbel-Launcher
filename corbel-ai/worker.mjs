import {DurableObject} from 'cloudflare:workers';
import {authenticate,reserve,chat} from './logic.mjs';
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
 async fetch(req,env){
  const path=new URL(req.url).pathname;
  if(path==='/health'&&req.method==='GET')return Response.json({service:'corbel-ai-v1',project:env.PROJECT});
  const origin=req.headers.get('Origin')||'';
  if(path!=='/chat'||!/^http:\/\/127\.0\.0\.1:[0-9]{1,5}$/.test(origin))return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'POST','Vary':'Origin','Cache-Control':'no-store'};
  const reply=(status,data)=>Response.json(data,{status,headers});
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('application/json'))return reply(400,{error:'message'});
  const size=Number(req.headers.get('Content-Length'));
  if(!size||size>12000)return reply(413,{error:'message'});
  let uid;
  try{uid=await authenticate(req.headers.get('Authorization')?.match(/^Bearer (\S+)$/)?.[1],env.PROJECT)}
  catch{return reply(401,{error:'auth'})}
  try{
   const body=await req.json();
   return reply(...await chat(env,uid,body.messages));
  }catch{return reply(503,{error:'unavailable'})}
 }
};
