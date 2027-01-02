export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname;
  if(path==='/health'&&req.method==='GET')return new Response('ok');
  if(req.method!=='POST'||path!=='/v1/query')return new Response(null,{status:404});
  const auth=req.headers.get('authorization')||'';
  if(!auth.startsWith('Bearer ')||auth.length>8200)return Response.json({error:'auth'},{status:401});
  // Only a fixed service binding can receive requests. No caller-controlled destinations.
  return env.SERVICE.fetch('https://internal/chat',{
   method:'POST',redirect:'manual',body:req.body,
   headers:{'content-type':'application/json',authorization:auth,origin:'http://127.0.0.1:1'}
  });
 }
};
