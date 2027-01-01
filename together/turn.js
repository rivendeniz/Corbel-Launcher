export function activeTurn(ticket,now=Date.now()){
  if(!Number.isSafeInteger(ticket?.expiresAt)||ticket.expiresAt-now<30000||
     ticket.expiresAt-now>180000||!Array.isArray(ticket.servers))return [];
  const result=[];
  for(const s of ticket.servers.slice(0,16)){
    if(typeof s?.username!=='string'||!s.username||typeof s.credential!=='string'||!s.credential)continue;
    const urls=[].concat(s.urls||[]).filter(u=>typeof u==='string'&&
      /^turns?:(?:[a-z0-9-]+\.)+xirsys\.(net|com)(?::[0-9]{1,5})?(?:\?transport=(tcp|udp))?$/i.test(u));
    if(urls.length)result.push({urls,username:s.username,credential:s.credential});
  }
  return result;
}

// Only an accepted session receives this short-lived allocation credential.
// Never serialize provider settings or arbitrary fields from the local API.
export function packOffer(sdp,ticket,mode){
  const servers=activeTurn(ticket);
  if(!servers.length||mode==='direct')return sdp;
  const value=JSON.stringify({v:2,sdp,relayOnly:mode==='relay',ticket:{expiresAt:ticket.expiresAt,servers}});
  return value.length<=32768?value:sdp;
}
export function unpackOffer(value){
  if(!value.startsWith('{'))return {sdp:value};
  const o=JSON.parse(value);
  if(o.v!==2||typeof o.sdp!=='string'||!o.sdp.startsWith('v=0'))throw Error('offer');
  return {sdp:o.sdp,relayOnly:o.relayOnly===true,ticket:o.ticket};
}

// Withhold remote relay candidates during the direct connectivity checks.
// Delay end-of-candidates as well so ICE can still accept the deferred route.
export function splitCandidates(sdp){
  const lines=sdp.split(/\r?\n/);
  let index=-1;
  const later=[],initial=[];
  for(const line of lines){
    if(line.startsWith('m='))index++;
    if(line.startsWith('a=candidate:')&&line.includes(' typ relay ')){
      later.push({candidate:line.slice(2),sdpMLineIndex:index});
    }else if(line!=='a=end-of-candidates')initial.push(line);
  }
  if(!later.length||!initial.some(l=>l.startsWith('a=candidate:')))return {sdp,later:[]};
  return {sdp:initial.join('\r\n'),later};
}
