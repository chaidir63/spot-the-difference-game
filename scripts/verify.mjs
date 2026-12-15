import assert from 'node:assert/strict';
import { readFile,readdir,stat,writeFile,unlink } from 'node:fs/promises';
import { resolve,dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { sha,walk,gameFingerprint } from './verification-utils.mjs';
const messages=[];
const report=line=>{messages.push(line);console.log(line);};
const files=await walk('game');let bytes=0,references=0;
for(const path of files){
 const contents=await readFile(path,'utf8');bytes+=Buffer.byteLength(contents);
 references+=(contents.match(/https?:|(?:src|href)\s*=\s*["']\s*\/\/|\b(?:fetch|WebSocket|XMLHttpRequest)\s*\(/g)||[]).length;
 for(const match of contents.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g))assert((await stat(resolve(dirname(path),match[1]))).isFile());
}
assert.equal(references,0);report('PASS offline scan: '+files.length+' static files, '+bytes+' bytes, 0 network references; all local JS imports resolve');
const vendorHash=sha(await readFile('vendor/makefun-game.ts')),mainHash=sha(await readFile('main.ts'));
assert.equal(vendorHash,'dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129');
assert.equal(mainHash,'5e78308a83617c62d610ceb928560af96cc270c686eea0b333a154dfe819dec0');
report('PASS vendor and complete main.ts byte integrity: '+vendorHash+' / '+mainHash);
// Execute the real pure test suite in this process: no child-process prerequisite.
await import('./test.mjs');
report('PASS logic/art/staging tests: 12 scenes × 7 changes × 5 types; 168 solver finds + 84 campaign finds + 168 off-centre finds; 36 campaign stars; chapter-1 v1 equality; distinct landmarks, density, subtlety, last-find staging; 4-stage paused-effect harness');
const images=(await readdir('screenshots')).filter(name=>/\.(png|jpe?g)$/i.test(name)).sort();
assert.equal(images.length,4);
const measured=[];
for(const name of images){
 const image=await readFile('screenshots/'+name);assert(image.length<=262144);
 let width,height;
 if(image.readUInt32BE(0)===0x89504e47){width=image.readUInt32BE(16);height=image.readUInt32BE(20);}else{
  let offset=2;
  while(offset<image.length){assert.equal(image[offset],255);const marker=image[offset+1],length=image.readUInt16BE(offset+2);if([192,193,194].includes(marker)){height=image.readUInt16BE(offset+5);width=image.readUInt16BE(offset+7);break;}offset+=2+length;}
 }
 assert.deepEqual([width,height],[1280,720]);measured.push({name,bytes:image.length,width,height,sha256:sha(image)});
 report('PASS existing image cap '+name+': '+image.length+' bytes, '+width+'×'+height+' (freshness checked separately)');
}
let capture;
try{capture=JSON.parse(await readFile('scripts/capture-result.json','utf8'));}catch{}
const fresh=capture?.passed===true&&capture.gameHash===await gameFingerprint()&&JSON.stringify(capture.captures)===JSON.stringify(measured)&&capture.browserFinds===84&&capture.externalRequests===0&&capture.browserErrors===0;
if(fresh)report('PASS fresh browser playtest and 4 v2 captures: 84 real finds, paired markers, frozen particles/rings/type label, paired dashed HINT labels, Blitz pressure, cover 3/7 and 4 LEFT, modes, keyboard, hints, miss, next, map, Daily Contract; 0 external requests/errors');
else{report('BLOCKED fresh v2 browser playtest/screenshots: '+(capture?.error||'no passing capture report for current sources')+'; existing images are not verified fresh v2 captures');process.exitCode=1;}
// Import the unchanged entry twice with distinct URLs, exercising actual buildDossier.
const oldOutput=process.env.MAKEFUN_OUTPUT_DIR;
try{
 for(const directory of ['out','out-verify']){
  process.env.MAKEFUN_OUTPUT_DIR=directory;
  await unlink(directory+'/dossier.json').catch(error=>{if(error.code!=='ENOENT')throw error;});
  await import(pathToFileURL(resolve('main.ts')).href+'?verification='+directory);
  assert((await stat(directory+'/dossier.json')).size>0);
  const copied=await walk(directory+'/game');assert.deepEqual(copied.map(path=>path.slice(directory.length+1)),files);
  for(const path of files)assert((await readFile(path)).equals(await readFile(directory+'/'+path)));
  report('PASS MAKEFUN_OUTPUT_DIR='+directory+' main.ts executed in process; copied game bytes match source');
 }
}finally{if(oldOutput===undefined)delete process.env.MAKEFUN_OUTPUT_DIR;else process.env.MAKEFUN_OUTPUT_DIR=oldOutput;}
const first=await readFile('out/dossier.json'),second=await readFile('out-verify/dossier.json');assert(first.equals(second));
report('PASS dossier byte equality: '+first.length+' bytes; SHA-256 '+sha(first)+(fresh?'':' (uses existing v1 screenshots; not a completed v2 dossier)'));
await writeFile('VERIFICATION.md','# Verification record\n\n'+messages.map(message=>'- '+message).join('\n')+'\n\n'+(fresh?'Browser evidence is bound to the game source fingerprint and saved image hashes.':'No current browser PASS is claimed. The capture error above and the source/image fingerprint determine this failure. Existing images were preserved; a passing capture run is required before this verification can pass.')+'\n');
const inventory=[...files,'main.ts','serve.ts','shots.json','README.md','package.json',...await walk('scripts')];
await writeFile('FILE-SIZES.md','# Authored file sizes\n\n| Path | Bytes |\n| --- | ---: |\n'+(await Promise.all(inventory.map(async path=>'| '+path+' | '+(await stat(path)).size+' |'))).join('\n')+'\n');
