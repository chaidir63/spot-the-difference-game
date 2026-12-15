import assert from 'node:assert/strict';
import { readFile,readdir,stat,writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { resolve,dirname } from 'node:path';
const sha=data=>createHash('sha256').update(data).digest('hex');
const messages=[];const report=line=>{messages.push(line);console.log(line);};
async function walk(dir){const out=[];for(const item of await readdir(dir,{withFileTypes:true})){const path=dir+'/'+item.name;if(item.isDirectory())out.push(...await walk(path));else out.push(path);}return out.sort();}
const files=await walk('game');let bytes=0,references=0;
for(const path of files){
 const contents=await readFile(path,'utf8');bytes+=Buffer.byteLength(contents);
 const matches=contents.match(/https?:|(?:src|href)\s*=\s*["']\s*\/\/|\b(?:fetch|WebSocket|XMLHttpRequest)\s*\(/g)||[];references+=matches.length;
 for(const match of contents.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g))assert((await stat(resolve(dirname(path),match[1]))).isFile());
 if(path.endsWith('.js'))assert.equal(spawnSync(process.execPath,['--check',path]).status,0,path+' parses');
}
assert.equal(references,0);report('PASS offline scan: '+files.length+' static files, '+bytes+' bytes, 0 network references; all local JS imports resolve and all modules parse');
const vendorHash=sha(await readFile('vendor/makefun-game.ts'));
assert.equal(vendorHash,'dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129');report('PASS vendor byte integrity: '+vendorHash);
const images=(await readdir('screenshots')).filter(name=>/\.(png|jpe?g)$/i.test(name));
if(images.length!==4){report('BLOCKED screenshots: '+images.length+'/4 real captures; Chromium and loopback denied by sandbox');process.exitCode=1;}
for(const name of images){
 const image=await readFile('screenshots/'+name);assert(image.length<=262144);
 let width,height;
 if(image.readUInt32BE(0)===0x89504e47){width=image.readUInt32BE(16);height=image.readUInt32BE(20);}else{
  let i=2;while(i<image.length){assert.equal(image[i],255);const marker=image[i+1],length=image.readUInt16BE(i+2);if([192,193,194].includes(marker)){height=image.readUInt16BE(i+5);width=image.readUInt16BE(i+7);break;}i+=2+length;}
 }
 assert(Math.max(width,height)<=1280);assert(Math.min(width,height)>=480);report('PASS screenshot '+name+': '+image.length+' bytes, '+width+'×'+height);
}
const dossierRuns=[];
for(const dir of ['out','out-verify']){
 const result=spawnSync(process.execPath,['main.ts'],{env:{...process.env,MAKEFUN_OUTPUT_DIR:dir},encoding:'utf8'});
 report((result.status===0?'PASS':'BLOCKED')+' MAKEFUN_OUTPUT_DIR='+dir+' node main.ts: exit '+result.status);
 if(result.status!==0)report(result.stderr.trim()||result.stdout.trim()||'buildDossier refused: screenshots/ holds no image; direct runs confirmed this refusal');dossierRuns.push(result.status);
}
if(dossierRuns.every(status=>status===0)){
 const a=await readFile('out/dossier.json'),b=await readFile('out-verify/dossier.json');assert(a.equals(b));report('PASS dossier byte equality: '+a.length+' bytes; SHA-256 '+sha(a)+(images.length===4?'':' (incomplete: no screenshot captures)'));
}else{report('BLOCKED final dossier hash: capture prerequisites absent');process.exitCode=1;}
const status=spawnSync('git',['status','--short'],{encoding:'utf8'}).stdout.trim();
report(status?'BLOCKED clean Git status: source changes remain uncommitted; .git is read-only and escalation was rejected':'PASS clean Git status');
await writeFile('VERIFICATION.md','# Verification record\n\n'+messages.map(message=>'- '+message.replaceAll('\n','\n  ')).join('\n')+'\n\nBrowser input assertions and screenshots were not executed successfully. No browser PASS or image sizes are fabricated.\n');
const inventory=[...files,'main.ts','serve.ts','shots.json','README.md','package.json','.makefun/owner.json',...await walk('scripts')];
await writeFile('FILE-SIZES.md','# Authored file sizes\n\n| Path | Bytes |\n| --- | ---: |\n'+(await Promise.all(inventory.map(async path=>'| '+path+' | '+(await stat(path)).size+' |'))).join('\n')+'\n\nReal screenshot files: '+images.length+'. Vendor preserved separately, SHA-256 '+vendorHash+'.\n');
