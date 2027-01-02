import {authenticate,chat} from './logic.mjs';

const LIMIT=12000;

// Read at most `limit` UTF-8 bytes. Content-Length is only an early hint:
// WebView2, proxies and HTTP/2 clients may omit it or send a chunked body.
export async function readLimited(req,limit=LIMIT){
  const declared=req.headers.get('Content-Length');
  if(declared!==null&&(!/^\d+$/.test(declared.trim())||Number(declared)>limit)){
    throw Object.assign(Error('message'),{status:413});
  }
  if(!req.body)throw Object.assign(Error('message'),{status:413});
  const reader=req.body.getReader(),chunks=[];
  let total=0;
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      if(!value?.byteLength)continue;
      if(total+value.byteLength>limit){
        try{await reader.cancel()}catch{}
        throw Object.assign(Error('message'),{status:413});
      }
      chunks.push(value);total+=value.byteLength;
    }
  }finally{try{reader.releaseLock()}catch{}}
  if(!total)throw Object.assign(Error('message'),{status:413});
  const out=new Uint8Array(total);
  let offset=0;
  for(const chunk of chunks){out.set(chunk,offset);offset+=chunk.byteLength}
  return new TextDecoder().decode(out);
}

export async function handleFetch(req,env,{verify=authenticate,runChat=chat,limit=LIMIT}={}){
  const path=new URL(req.url).pathname;
  if(path==='/health'&&req.method==='GET')return Response.json({service:'corbel-ai-v1',project:env.PROJECT});
  const origin=req.headers.get('Origin')||'';
  if(path!=='/chat'||!/^http:\/\/127\.0\.0\.1:[0-9]{1,5}$/.test(origin))return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'POST','Vary':'Origin','Cache-Control':'no-store'};
  const reply=(status,data)=>Response.json(data,{status,headers});
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('application/json'))return reply(400,{error:'message'});
  const declared=req.headers.get('Content-Length');
  if(declared!==null&&(!/^\d+$/.test(declared.trim())||Number(declared)>limit))return reply(413,{error:'message'});
  let uid;
  try{uid=await verify(req.headers.get('Authorization')?.match(/^Bearer (\S+)$/)?.[1],env.PROJECT)}
  catch{return reply(401,{error:'auth'})}
  let body;
  try{body=JSON.parse(await readLimited(req,limit))}
  catch(e){return reply(e?.status===413?413:400,{error:'message'})}
  if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(key=>key!=='messages'))return reply(400,{error:'message'});
  try{return reply(...await runChat(env,uid,body.messages))}
  catch{return reply(503,{error:'unavailable'})}
}
