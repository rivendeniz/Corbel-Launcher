const {chromium}=require(process.env.PLAY || 'playwright-core');
const http=require('node:http'),fs=require('node:fs'),assert=require('node:assert/strict');
// Bundle only for this isolated demo project. Never serve this script from the launcher.
const input=fs.readFileSync('panel.js','utf8');
const marker='  const node=';
assert.ok(input.includes(marker));
const testBundle=Buffer.from(require('esbuild').buildSync({
 stdin:{resolveDir:process.cwd(),contents:
 `import {connectAuthEmulator} from 'firebase/auth';
 import {connectFirestoreEmulator} from 'firebase/firestore';`+
 input.replace(marker,`connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 connectFirestoreEmulator(db,'127.0.0.1',8087);`+marker)},
 bundle:true,globalName:'CorbelSocial',write:false
}).outputFiles[0].contents);
assert.ok(process.env.WORLD_TEST,'Set WORLD_TEST to the Rust test executable');
const net=require('node:net');
const rust=require('node:child_process').spawn(process.env.WORLD_TEST,['world::browser_fixture','--ignored','--nocapture'],{stdio:['pipe','pipe','inherit']});
const queue=[];
require('node:readline').createInterface({input:rust.stdout}).on('line',line=>{
 const pos=line.indexOf('FIXTURE ');
 if(pos>=0)queue.shift()(JSON.parse(line.slice(pos+8)));
});
function api(peer,path,body={}){
 return new Promise(resolve=>{
 queue.push(resolve);
 rust.stdin.write(JSON.stringify({peer,path,body,port:server.address().port})+'\n');
 });
}
const echo=net.createServer(socket=>socket.pipe(socket));
echo.listen(0,'127.0.0.1');
const stored=new Map();
const server=http.createServer(async(req,res)=>{
 if(req.url==='/api/together/session'){
   const peer=req.headers['x-riven-token'];
   let data='';for await(const part of req)data+=part;
   const {op,user}=JSON.parse(data);
   if(op==='save'){assert(!('password' in user));stored.set(peer,user)}
   if(op==='clear')stored.delete(peer);
   return res.end(JSON.stringify(op==='load'?stored.get(peer)??null:null));
 }
 if(req.url==='/api/together/turn'){
   assert.ok(req.headers['x-riven-token']);
   let body='';for await(const part of req)body+=part;
   const msg=JSON.parse(body);assert.ok(msg.uid);
   if(msg.op==='save'){
     assert.equal(msg.ident,'demo');assert.equal(msg.key,'synthetic-only');
     return res.end('{"configured":true}');
   }
   return res.end('{}');
 }
 if(req.url.startsWith('/api/')){
   let data='';for await(const part of req)data+=part;
   const out=await api(Number(req.headers['x-riven-token']),req.url.slice(5),JSON.parse(data));
   res.writeHead(out.error?400:200,{'Content-Type':'application/json'});
   return res.end(JSON.stringify(out));
 }
 assert.ok(testBundle.toString().includes('https://corbel-ai-8a2e019aa5fd.corbel-launcher.workers.dev'),'production AI origin missing from bundle');
 const files={'/':'<html><head><meta charset="utf-8"><meta name="corbel-session" content="1"><link rel="stylesheet" href="/coop.css"><link rel="stylesheet" href="/together.css"></head><body><button class="corbel-coop-fab" type="button"><span class="corbel-coop-dot"></span>Dünya paylaşımı</button><script src="/together-loader.js"></script></body></html>','/together.local.json':JSON.stringify({apiKey:'demo-only',appId:'demo',projectId:'demo-corbel',iceServers:[]}),'/together.js':testBundle.toString().replace('https://corbel-ai-8a2e019aa5fd.corbel-launcher.workers.dev','https://corbel-ai-test.example.workers.dev'),'/coop.css':fs.readFileSync('../rust-portable/web/coop.css'),'/together.css':fs.readFileSync('../rust-portable/web/together.css'),'/together-loader.js':fs.readFileSync('../web/together-loader.js')};
 res.setHeader('Content-Type',(req.url.endsWith('.css')?'text/css':req.url.endsWith('js')?'application/javascript':'text/html')+'; charset=utf-8');
 res.end(files[req.url]||'');
});
server.listen(0,'127.0.0.1',async()=>{
 let browser;
 try {
 browser=await chromium.launch({channel:'msedge',headless:true,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']});
 const open=async name=>{
 const page=await browser.newPage();page.setDefaultTimeout(16000);
page.on('pageerror',err=>console.error(err.message.slice(0,100)));
 await page.addInitScript(()=>{
    window.captures=0;
    const real=navigator.mediaDevices?.getUserMedia.bind(navigator.mediaDevices);
    if(real)navigator.mediaDevices.getUserMedia=(...args)=>{window.captures++;return real(...args)};
 });
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.evaluate(peer=>{const meta=document.createElement('meta');meta.name='riven-token';meta.content=peer;document.head.append(meta)},name==='Alice'?'0':'1');
 const btn=label=>page.getByRole('button',{name:label,exact:true}).click();
 await btn('Corbel Together');
 const email=crypto.randomUUID()+'@example.test';
 await page.getByPlaceholder('E-posta').fill(email);
 await page.getByPlaceholder('Together parolası').fill(crypto.randomUUID());
 await btn('Kayıt ol');
 await page.getByText('Doğrulama e-postası gönderildi.').waitFor();
 const codes=await(await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-corbel/oobCodes')).json();
 const code=codes.oobCodes.find(c=>c.email===email).oobCode;
 const result=await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:update?key=demo-only',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({oobCode:code})});
 assert.ok(result.ok);
 await btn('Doğruladım');
 await page.getByPlaceholder('Kalıcı takma ad').fill(name);
 await btn('Profili oluştur');
 const id=await page.getByPlaceholder('Arkadaş kodun',{exact:true}).inputValue();
 await page.reload();
 await page.evaluate(peer=>{const meta=document.createElement('meta');meta.name='riven-token';meta.content=peer;document.head.append(meta)},name==='Alice'?'0':'1');
 await btn('Corbel Together');
 assert.equal(await page.getByPlaceholder('Arkadaş kodun',{exact:true}).inputValue(),id);
 console.log('Session restore OK');
 if(name==='Alice'){
   const mascot=page.locator('#corbel-ai-mascot');
   await mascot.waitFor();
   const [mb,fb]=await Promise.all([mascot.boundingBox(),page.locator('.corbel-coop-fab').boundingBox()]);
   assert.ok(mb&&fb&&mb.y+mb.height<=fb.y,'mascot must sit above world sharing');
   assert.ok(Math.abs(mb.x+mb.width-fb.x-fb.width)<2,'mascot aligned with world sharing');
   assert.equal(await mascot.getAttribute('aria-label'),'Corbel AI sohbetini aç');
   await btn('Kapat');
   let hits=0,aborted=0,hit4,lateAborted=false,lateFulfilled=false;
   const hit4Seen=new Promise(resolve=>{hit4=resolve});
   page.on('requestfailed',req=>{if(req.url().endsWith('/chat'))aborted++});
   await page.route('https://corbel-ai-test.example.workers.dev/chat',async route=>{
     const req=route.request();
     assert.ok(req.headers().authorization?.startsWith('Bearer '));
     const data=req.postDataJSON();
     assert.deepEqual(Object.keys(data),['messages']);
     hits++;
     if(hits===1){assert.equal(data.messages.length,1);return route.fulfill({status:200,json:{reply:'<b>deneme</b>'}})}
     if(hits===2){assert.equal(data.messages.length,1);return route.fulfill({status:429,json:{error:'day'}})}
     if(hits===3){assert.equal(data.messages.length,1);return route.fulfill({status:200,json:{reply:'inline yanıt'}})}
     if(hits===4){
       hit4();
       await new Promise(resolve=>setTimeout(resolve,2500));
       try{await route.fulfill({status:200,json:{reply:'geç yanıt'}});lateFulfilled=true}catch{lateAborted=true}
       return;
     }
     assert.equal(data.messages.length,1);
     return route.fulfill({status:200,json:{reply:'inline tamam'}});
   });
   await mascot.click();
   const aiPage=page.locator('#corbel-ai-page');
   await aiPage.waitFor({state:'visible'});
   assert.equal(await page.locator('#together').evaluate(d=>d.open),false,'Together panel must stay closed for mascot');
   await aiPage.locator('.ai-box').waitFor({state:'visible'});
   const aiPageText=await aiPage.innerText();
   for(const only of ['Mesajlar','TURN ayarları','Arkadaş ekle','Arkadaş kodun','Profili oluştur','Çıkış yap']){
     assert.ok(!aiPageText.includes(only),'AI page must not contain '+only);
   }
   const prompt=aiPage.getByPlaceholder('Corbel AI’a sor');
   assert.ok(await prompt.evaluate(el=>el===document.activeElement),'AI prompt focused from mascot');
   console.log('Mascot layout and AI-only page open OK');
   await prompt.fill('Merhaba');await prompt.press('Enter');
   await aiPage.getByText('<b>deneme</b>',{exact:true}).waitFor();
   assert.equal(await aiPage.locator('.ai-box b').count(),0);
   await page.keyboard.press('Escape');
   await aiPage.waitFor({state:'hidden'});
   assert.equal(await aiPage.locator('.ai-box p').count(),0,'closing AI page via ESC clears history');
   await mascot.click();
   await aiPage.locator('.ai-box').waitFor({state:'visible'});
   assert.equal(await aiPage.locator('.ai-box p').count(),0,'reopened AI page starts empty');
   assert.ok(await prompt.evaluate(el=>el===document.activeElement),'AI prompt focused after reopen');
   await prompt.fill('İkinci soru');await prompt.press('Enter');
   await aiPage.getByText(/Günlük ücretsiz kota doldu/).waitFor();
   assert.equal(await prompt.inputValue(),'İkinci soru');
   await btn('Sohbeti temizle');
   assert.equal(await aiPage.locator('.ai-box p').count(),0);
   await btn('Kapat');
   await aiPage.waitFor({state:'hidden'});
   await btn('Corbel Together');
   await page.locator('#together').waitFor({state:'visible'});
   await page.getByPlaceholder('Arkadaş kodun',{exact:true}).waitFor();
   await btn('✦ Corbel AI');
   const inlineBox=page.locator('#together .ai-box');
   await inlineBox.waitFor({state:'visible'});
   const inlinePrompt=inlineBox.getByPlaceholder('Corbel AI’a sor');
   await inlinePrompt.fill('inline bir');await inlinePrompt.press('Enter');
   await inlineBox.getByText('inline yanıt',{exact:true}).waitFor();
   await btn('✦ Corbel AI');
   await inlineBox.waitFor({state:'hidden'});
   assert.equal(await inlineBox.locator('.corbel-feed p').count(),0,'closing inline AI clears history');
   await btn('✦ Corbel AI');
   await inlineBox.waitFor({state:'visible'});
   assert.equal(await inlineBox.locator('.corbel-feed p').count(),0);
   await inlinePrompt.fill('inline iki');await inlinePrompt.press('Enter');
   await hit4Seen;
   await btn('Kapat');
   await page.locator('#together').waitFor({state:'hidden'});
   await page.waitForTimeout(2800);
   console.log('abort check aborted='+aborted+' lateAborted='+lateAborted+' lateFulfilled='+lateFulfilled);
   assert.equal(await inlineBox.locator('.corbel-feed p').count(),0,'closing Together clears inline AI history');
   assert.equal(await inlineBox.getByText('geç yanıt').count(),0,'aborted reply must not render after close');
   await btn('Corbel Together');
   await page.locator('#together').waitFor({state:'visible'});
   await page.getByPlaceholder('Arkadaş kodun',{exact:true}).waitFor();
   await btn('✦ Corbel AI');
   await inlineBox.waitFor({state:'visible'});
   assert.equal(await inlineBox.locator('.corbel-feed p').count(),0);
   await inlinePrompt.fill('inline son');await inlinePrompt.press('Enter');
   await inlineBox.locator('.incoming span').filter({hasText:'inline tamam'}).waitFor();
   await btn('✦ Corbel AI');
   await inlineBox.waitFor({state:'hidden'});
   console.log('AI isolated page and inline privacy chat, quota, reset, ESC/abort OK');
 }
 await btn('Mesajlar');
 await page.getByText(/Henüz onaylanmış arkadaşın yok/).waitFor();
 await btn('Arkadaş ekle');
 assert(await page.getByPlaceholder('Arkadaşının kodu').evaluate(el=>el===document.activeElement));
 console.log('Empty inbox OK');
 return {page,btn,id};
 };
 const a=await open('Alice'),b=await open('Bob');
 await b.btn('Adla bulunmayı aç');
 await b.page.getByText('Adla bulunmayı kapat').waitFor();
 await a.page.getByPlaceholder('Tam kullanıcı adı').fill('BOB');
 await a.btn('Adı ara');
 await a.page.getByText(/kodu arkadaşınla/).waitFor();
 assert.equal(await a.page.getByPlaceholder('Arkadaşının kodu').inputValue(),b.id);
 await a.btn('İstek gönder');await b.btn('Kabul et');
 await a.btn('Kapat');await a.btn('Corbel Together');
 await a.page.getByText('Bob · Arkadaş',{exact:true}).waitFor();
 await a.page.getByText('TURN ayarları · yalnız ev sahibi').click();
 await a.page.getByPlaceholder('Xirsys ident').fill('demo');
 await a.page.getByPlaceholder('Xirsys API Key').fill('synthetic-only');
 await a.btn('Doğrula ve kaydet');
 await a.page.getByText('TURN kayıtlı · Otomatik bağlantı hazır.',{exact:true}).waitFor();
 assert.equal(await a.page.getByPlaceholder('Xirsys API Key').inputValue(),'');
 await a.page.getByText('TURN ayarları · yalnız ev sahibi').click();
 a.page.once('dialog',d=>d.accept());await a.btn('Kaydı kaldır');
 await a.page.getByText(/Bu profilde anahtar yok/).waitFor();
 await a.page.getByText('TURN ayarları · yalnız ev sahibi').click();
 console.log('Settings save, input cleared and remove UI OK');
 await b.page.getByText('Alice · Arkadaş',{exact:true}).waitFor(); await a.btn('Durumu paylaş');
 await b.page.getByText('Çevrimiçi',{exact:true}).waitFor();
 await a.btn('Durumu gizle');
 await b.page.getByText('Durum gizli veya çevrimdışı').waitFor();
 await a.page.waitForTimeout(2700);
 assert.ok((await api(0,'/together/share',{lan_port:echo.address().port})).ok);
 assert.ok((await api(0,'/together/invite',{to_uid:b.id})).ok);
 await b.page.getByText('Alice dünyasına davet ediyor').waitFor();
 await b.btn('Reddet');
 await a.page.getByText('Karşı taraf oturumu kapattı.').waitFor();
 console.log('name lookup, presence, reject OK');
 await a.page.waitForTimeout(10500);
 await a.btn('Davet et');await b.btn('Kabul et');
 const addr=await b.page.locator('code').innerText({timeout:20000});
 await a.page.getByText('Dünya bağlantısı hazır').waitFor();
 await a.page.getByText('Doğrudan P2P').waitFor();
 for(const n of [64,262144]){
   const buf=require('node:crypto').randomBytes(n);
   await new Promise((resolve,reject)=>{
    const tcp=net.connect(+addr.split(':')[1],'127.0.0.1',()=>tcp.write(buf));
    let data=Buffer.alloc(0);
    tcp.setTimeout(6000,()=>{tcp.destroy();reject(Error('echo timeout'))});
    tcp.on('data',chunk=>{
      data=Buffer.concat([data,chunk]);
      if(data.length===n){
        if(!data.equals(buf))reject(Error('bad data'));
        tcp.end();resolve();
      }
    });
    tcp.on('error',reject);
   });
 }
 console.log('ESC IPC handler -> Firestore -> Edge WebRTC -> two Rust bridges -> TCP echo OK');
 await api(0,'/together/stop');
 await b.page.getByText(/kapandı|kesildi/).first().waitFor();
 console.log('host stop OK');
 await a.page.waitForTimeout(10500);
 await a.btn('Bob · Sohbeti aç');await a.page.getByPlaceholder('Mesaj yaz').fill('<b>hello</b>');
 const composer=a.page.getByPlaceholder('Mesaj yaz');
 await composer.press('End');await composer.press('Shift+Enter');await composer.pressSequentially('ikinci');
 assert.equal(await composer.inputValue(),'<b>hello</b>\nikinci');
 await composer.press('Enter');await b.btn('Mesaj');
 await b.page.getByText('<b>hello</b>',{exact:false}).first().waitFor();
 await a.page.getByText(/Son okuma/).waitFor();
 assert.equal(await b.page.locator('.corbel-feed .incoming span').first().textContent(),'<b>hello</b>\nikinci');
 assert.equal(await b.page.locator('.corbel-feed b').count(),0);
 assert.equal(await a.page.locator('.corbel-feed .outgoing').count(),1);
 await composer.fill('<b>hello</b>  ikinci');
 await composer.press('Enter');
 await a.page.getByText(/Aynı mesajı az önce/).waitFor();
 assert.equal(await composer.inputValue(),'<b>hello</b>  ikinci');
 assert.equal(await a.page.locator('.corbel-feed .outgoing').count(),1);
 console.log('Spam blocked, draft retained, chat + read OK');
 await b.btn('Sohbeti kapat');
 await b.page.context().setOffline(true);
 try{
   await a.page.waitForTimeout(2200);
   const draft=a.page.getByPlaceholder('Mesaj yaz');
   await draft.fill('offline-delivery-check');
   await a.btn('Gönder');
   await a.page.waitForFunction(()=>document.querySelector('[placeholder="Mesaj yaz"]')?.value==='');
 }finally{await b.page.context().setOffline(false)}
 await b.btn('Mesaj');
 const delivered=b.page.getByText('offline-delivery-check',{exact:false});
 await delivered.first().waitFor({timeout:25000});
 await b.btn('Sohbeti kapat');await b.btn('Mesaj');
 await delivered.first().waitFor();
 await b.page.getByText('<b>hello</b>',{exact:false}).first().waitFor();
 console.log('Offline delivery and history after reopen OK');
 await a.btn('Sesli ara');
 await a.page.waitForTimeout(800);await b.page.getByText('Alice arıyor').waitFor();
 for(const x of [a,b])assert.equal(await x.page.evaluate(()=>window.captures),0);
 await b.btn('Kabul et');
 for(const x of [a,b]){
 await x.page.getByText('Ses bağlı',{exact:true}).waitFor({timeout:18000});
 assert.equal(await x.page.evaluate(()=>window.captures),1);
 }
 await a.btn('Sessize al');await a.btn('Mikrofonu aç');await b.btn('Sonlandır');
 await a.page.getByText('Karşı taraf oturumu kapattı.').waitFor();
 console.log('voice OK');
 await a.page.waitForTimeout(10500);
 await a.page.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('denied','NotAllowedError')}});
 await a.btn('Sesli ara');await b.btn('Kabul et');
 await a.page.getByText('Mikrofon izni verilmedi.').waitFor();
 assert.equal(await b.page.evaluate(()=>window.captures),1);
 console.log('permission denied cleanup OK');
 await a.btn('TURN kontrolü');
 await a.page.getByText(/Geçerli erişim yok/).waitFor();
 await a.page.getByLabel('Bağlantı yöntemi').selectOption('relay');
 await a.page.waitForTimeout(10500);
 await a.btn('Sesli ara');await b.btn('Kabul et');
 await a.page.getByText(/TURN erişimi yok veya süresi doldu/).waitFor();
 await b.page.getByText('Karşı taraf oturumu kapattı.').waitFor();
 console.log('Forced relay fails closed without a fresh ticket OK');
 let bobHits=0,bobAborted=0;let bobHit;const bobHitSeen=new Promise(resolve=>{bobHit=resolve});
 b.page.on('requestfailed',req=>{if(req.url().endsWith('/chat'))bobAborted++});
 await b.page.route('https://corbel-ai-test.example.workers.dev/chat',async route=>{
   bobHits++;bobHit();
   await new Promise(resolve=>setTimeout(resolve,2500));
   try{await route.fulfill({status:200,json:{reply:'geç yanıt'}})}catch{}
 });
 await b.btn('✦ Corbel AI');
 const bobInline=b.page.locator('#together .ai-box');
 await bobInline.waitFor({state:'visible'});
 const bobPrompt=bobInline.getByPlaceholder('Corbel AI’a sor');
 await bobPrompt.fill('çıkış öncesi');await bobPrompt.press('Enter');
 await bobHitSeen;
 await b.btn('Çıkış yap');
 await b.page.getByPlaceholder('E-posta').waitFor();
 await b.page.waitForTimeout(700);
 assert.equal(bobHits,1);
 assert.ok(bobAborted>=1,'sign-out must abort in-flight AI request');
 assert.equal(await b.page.locator('#together .corbel-feed p').count(),0,'sign-out clears inline AI history');
 assert.equal(await b.page.locator('#together .ai-box').count(),0,'inline AI removed after sign-out');
 assert(!stored.has('1'));assert(stored.has('0'));
 console.log('Edge: registration, verification, request, accept, reopen, logout, sign-out AI abort OK');
 await b.btn('Kapat');
 await b.page.locator('#corbel-ai-mascot').click();
 const signedOutAI=b.page.locator('#corbel-ai-page');
 await signedOutAI.waitFor({state:'visible'});
 await signedOutAI.getByPlaceholder('E-posta').waitFor();
 assert.equal(await b.page.locator('#together').evaluate(d=>d.open),false);
 const signedOutText=await signedOutAI.innerText();
 for(const only of ['Mesajlar','TURN ayarları','Arkadaş ekle','Arkadaş kodun']){
   assert.ok(!signedOutText.includes(only),'signed-out AI page must not contain '+only);
 }
 console.log('Signed-out mascot opens AI-only login gate OK');
 }catch(e){console.error(e.message.slice(0,300));process.exitCode=1}finally{await browser?.close();server.close();rust.stdin.end();echo.close()}
});
