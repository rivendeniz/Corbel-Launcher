export function chatGuard(now=()=>performance.now()){
  const recent=[];
  return (recipient,body)=>{
    const time=now();
    while(recent.length&&time-recent[0].time>=30000)recent.shift();
    const key=body.normalize('NFKC').toLocaleLowerCase('tr-TR')
      .replace(/[\p{Cf}\u0307\ufe0f]/gu,'').replace(/\s+/gu,' ').trim();
    if(!key)return {reason:'Mesaj boş olamaz.'};
    const peer=recent.filter(x=>x.recipient===recipient);
    const duplicate=peer.find(x=>x.key===key);
    const burst=peer.filter(x=>time-x.time<15000);
    const wait=(entry,ms,reason)=>({reason:reason+' '+Math.ceil((entry.time+ms-time)/1000)+' sn bekle.'});
    if(duplicate)return wait(duplicate,30000,'Aynı mesajı az önce gönderdin.');
    if(burst.length>=5)return wait(burst[0],15000,'Çok hızlı yazıyorsun.');
    if(recent.length>=15)return wait(recent[0],30000,'Mesaj sınırına ulaştın.');
    const last=peer.at(-1);
    if(last&&time-last.time<1200)return wait(last,1200,'Biraz yavaşla.');
    const entry={recipient,key,time};
    recent.push(entry);
    return {cancel(){const i=recent.indexOf(entry);if(i>=0)recent.splice(i,1)}};
  };
}
