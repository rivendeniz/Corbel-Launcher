import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir=path.dirname(fileURLToPath(import.meta.url));
const targets=[path.resolve(dir,'../web/together.js'),path.resolve(dir,'../rust-portable/web/together.js')]
  .filter(file=>fs.existsSync(path.dirname(file)));
if(!targets.length)throw Error('web klasörü bulunamadı.');
const result=await build({entryPoints:[path.join(dir,'panel.js')],bundle:true,globalName:'CorbelSocial',minify:true,legalComments:'inline',write:false,logLevel:'warning'});
const code=Buffer.from(result.outputFiles[0].contents);
const digest=createHash('sha256').update(code).digest('hex');
const check=process.argv.includes('--check');
if(check){
  let ok=true;
  for(const file of targets){
    const current=fs.existsSync(file)?fs.readFileSync(file):null;
    const same=!!current&&current.equals(code);
    console.log((same?'OK   ':'DIFF ')+file);
    if(!same)ok=false;
  }
  console.log('kaynak paketi sha256='+digest+' boyut='+code.length);
  if(!ok)process.exitCode=1;
}else{
  for(const file of targets)fs.writeFileSync(file,code);
  console.log('paket yazıldı: '+targets.join(', '));
  console.log('sha256='+digest+' boyut='+code.length);
}
