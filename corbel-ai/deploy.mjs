import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createInterface} from 'node:readline/promises';
import {fileURLToPath} from 'node:url';

process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const root=path.resolve('..');
const stateFile='.owner.json';

function fail(text){throw Error(text)}
function cli(...args){
  const r=spawnSync(process.execPath,['node_modules/wrangler/bin/wrangler.js',...args],{
    stdio:'inherit',env:{...process.env,WRANGLER_SEND_METRICS:'false',WRANGLER_HIDE_BANNER:'true'}});
  if(r.status!==0)fail('Cloudflare adımı tamamlanmadı. Ücretli plan açma. Bağlantını ve hesap izinlerini kontrol et.');
}
async function health(url,project='corbel-together'){
  try{
    const res=await fetch(url+'/health',{redirect:'error',signal:AbortSignal.timeout(8000)});
    const b=await res.json();
    return res.ok&&b.service==='corbel-ai-v1'&&b.project===project;
  }catch{return false}
}
async function main(){
  const launchers=[path.join(root,'web','together.js'),path.join(root,'rust-portable','web','together.js')].filter(f=>fs.existsSync(f));
  if(!launchers.length)fail('Launcher kaynağı bulunamadı.');
  const wired=launchers.every(file=>fs.readFileSync(file,'utf8').includes('/api/service/query'));
  if(!wired)fail('Launcher dosyası resmi Corbel AI sunucusuna bağlı değil. Önce web/together.js dosyasını güncelle.');
  const state=fs.existsSync(stateFile)?JSON.parse(fs.readFileSync(stateFile,'utf8')):{};
  const live=state.url||process.env.CORBEL_WORKER_ORIGIN;
  if(!live)fail('Yayıncı yapılandırması gerekli.');
  if(!process.argv.includes('--redeploy')){
    if(!await health(live))fail('Corbel AI sağlık denetimi başarısız. İnternetini kontrol et veya birkaç dakika sonra tekrar dene.');
    console.log('Corbel AI hazır.');
    console.log('Launcher bu sunucuya bağlı. Oyuncuların kurulum yapması veya anahtar girmesi gerekmez.');
    return;
  }
  const name=state.name;
  const url=state.url||live;
  if(!/^corbel-ai-[a-f0-9]{12}$/.test(name||'')||!/^https:\/\/corbel-ai-[a-f0-9]{12}\.[a-z0-9-]+\.workers\.dev$/.test(url))fail('Yayıncı kaydı bulunamadı.');
  if(process.env.CLOUDFLARE_API_TOKEN||process.env.CLOUDFLARE_API_KEY||process.env.CLOUDFLARE_ACCOUNT_ID)fail('Önceden tanımlı Cloudflare hesabı bulundu. Yanlış hesaba yayın yapmamak için duruldu.');
  console.log('1. Corbel Launcher Rust pencerelerini kapat.\n2. https://dash.cloudflare.com/ adresinde Workers Free planını kontrol et.\n3. Workers Paid, kart veya ücretli yükseltme görürsen devam etme.\nBu işlem yalnızca seçtiğin ücretsiz Cloudflare hesabına Worker yükler.');
  const ui=createInterface({input:process.stdin,output:process.stdout});
  try{
    if((await ui.question('Workers Free olduğunu doğruladıysan FREE yaz ve Enter tuşuna bas: ')).trim()!=='FREE')return;
  }finally{ui.close()}
  console.log('Tarayıcıda yalnız doğru Cloudflare hesabına gir ve Allow düğmesine bas.');
  cli('login');
  cli('deploy','--name',name,'--var','PROJECT:corbel-together');
  let ok=false;
  for(let i=0;i<6&&!ok;i++){
    ok=await health(url);
    if(!ok)await new Promise(r=>setTimeout(r,3000));
  }
  if(!ok)fail('Sunucu doğrulanamadı. Birkaç dakika bekleyip tekrar dene.');
  console.log('Corbel AI sunucusu güncellendi.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
