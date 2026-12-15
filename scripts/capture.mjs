import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { readFile,writeFile,readdir,unlink,stat } from 'node:fs/promises';
import { extname,resolve,sep } from 'node:path';
import { SCENES } from '../game/src/scenes-data.js';
import { differenceRegion } from '../game/src/difference-engine.js';
import { gameFingerprint } from './verification-utils.mjs';
let chromium;try{({chromium}=await import('playwright-core'));}catch{({chromium}=await import('/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright-core/index.mjs'));}
const root=resolve('game');
const server=createServer(async(req,res)=>{
 try{
  const path=resolve(root,'.'+new URL(req.url,'http://local').pathname.replace(/\/$/,'/index.html'));
  if(!path.startsWith(root+sep))throw new Error('outside game');
  const data=await readFile(path);res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css'}[extname(path)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end();}
});
const fileMode=process.argv.includes('--file');
if(!fileMode)await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
const origin=fileMode?pathToFileURL(root).href:'http://127.0.0.1:'+server.address().port;
const entry=fileMode?origin+'/index.html':origin+'/';
const args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'];
if(fileMode)args.push('--allow-file-access-from-files');
// Preserve the immutable domain policy required by this image's Chromium build.
const policyPath='/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt';
try{const policy=await readFile(policyPath);args.push('--hatch-webgl-allowed-domains-file='+policyPath,'--hatch-webgl-allowed-domains-sha256='+createHash('sha256').update(policy).digest('hex'));}catch(error){if(error.code!=='ENOENT')throw error;}
let browser;
const captures=[],gameHash=await gameFingerprint();
try{
 browser=await chromium.launch({executablePath:'/opt/meta-chromium/chrome',headless:true,args});
 const context=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1});
 const page=await context.newPage();
 const errors=[],external=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>{if(!route.request().url().startsWith(origin)){external.push(route.request().url());return route.abort();}return route.continue();});
 const state=()=>page.evaluate(()=>window.twinHarbour.getState());
 const ready=async(query='')=>{await page.goto(entry+query);await page.waitForFunction(()=>window.twinHarbour);};
 const click=async(x,y,side='left')=>{const box=await page.locator('#'+side).boundingBox();await page.mouse.click(box.x+x/560*box.width,box.y+y/350*box.height);};
 await ready();let before=await state();assert.equal(before.found.length,0);assert.equal(before.mode,'campaign');
 await page.waitForTimeout(200);assert((await state()).time<before.time);console.log('PASS first frame: Scene 1 active, both pictures visible, clock running');
 await click(106,259);assert.equal((await state()).found.length,1);assert.equal(await page.locator('.mark').count(),2);console.log('PASS real mouse find: FOUND 1/7, 6 LEFT, 2 paired markers');
 before=await state();await click(10,180);let after=await state();assert.equal(after.misses,1);assert(after.time<=before.time-5);assert.equal(after.streak,0);assert.equal(await page.locator('.miss-ripple').count(),1);console.log('PASS real empty-space click: 1 miss, −5 seconds, streak reset, red X');
 // Mouse sets the reticle. Move it with real arrows before marking the pennant.
 await page.locator('#left').focus();const box=await page.locator('#left').boundingBox();await page.mouse.move(box.x+60/560*box.width,box.y+54/350*box.height);await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');
 assert.equal((await state()).found.length,2);console.log('PASS keyboard aim + Enter: FOUND 2/7, 4 paired markers');
 await page.keyboard.press('h');assert.equal((await state()).hints,2);assert.equal(await page.locator('.hint-ring').count(),2);assert.equal((await state()).score,200);console.log('PASS H hint: 2/3 hints, 2 dashed rings, score cost 40');
 await page.keyboard.press('b');assert.equal((await state()).mode,'blitz');assert((await state()).time>89);assert.equal((await state()).found.length,0);
 await page.keyboard.press('z');before=await state();await page.waitForTimeout(200);assert.equal((await state()).time,before.time);console.log('PASS B / Z mode keys: Blitz 90s reset; Zen clock stays still');
 await page.keyboard.press('c');for(const change of SCENES[0].changes){const p=SCENES[0].objects.find(o=>o.id===change.id);await click(p.x,p.y,'right');}
 assert((await state()).complete);assert.equal((await state()).records[0],3);assert.equal(await page.locator('.mark').count(),14);assert(await page.locator('#next').isVisible());
 await page.keyboard.press('n');assert.equal((await state()).scene,1);console.log('PASS 7 real finds: 3 stars, 14 markers, inline completion, N advances');
 await page.locator('[data-scene="11"]').click();assert.equal((await state()).scene,11);await page.locator('#daily').click();assert((await state()).daily);console.log('PASS chapter-map selection and date-seeded Daily Contract');
 let browserFinds=0;
 for(let i=0;i<12;i++){
  await page.locator('[data-scene="'+i+'"]').click();assert.equal(await page.locator('.board>svg').count(),2);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),1280);
  for(const [number,change] of SCENES[i].changes.entries()){
   const side=number%2?'right':'left',region=differenceRegion(SCENES[i],change,side);
   await click(region.x,region.y,side);browserFinds++;
   assert.equal((await state()).found.at(-1),change.id);
  }
  assert((await state()).complete);assert.equal((await state()).records[i],3);
  assert.equal(await page.locator('.mark').count(),14);
 }
 console.log('PASS all 12 scenes: 84 real mouse finds across both panels, 36 stars, no horizontal overflow');
 const shots=JSON.parse(await readFile('shots.json','utf8'));
 for(const name of await readdir('screenshots'))if(/\.(jpg|jpeg|png)$/i.test(name)&&!shots.some(shot=>shot.name===name))await unlink('screenshots/'+name);
 for(const shot of shots){
  await ready(shot.query);await page.mouse.move(0,0);await page.waitForTimeout(480);
  const s=await state(),expectations={cover:[0,3],deep:[9,5],map:[6,3],blitz:[0,2]},key=new URLSearchParams(shot.query).get('shot');
  assert.deepEqual([s.scene,s.found.length],expectations[key]);
  assert.equal(await page.locator('.mark').count(),s.found.length*2);
  if(key==='deep'){assert(s.hint);assert.equal(s.misses,1);assert.equal(await page.locator('.hint-ring').count(),2);}
  if(key==='blitz'){assert.equal(s.time,12);assert(await page.locator('.time-card').evaluate(el=>el.classList.contains('pressure')));assert(await page.locator('body').evaluate(el=>el.classList.contains('blitz-pressure')));}
  assert.equal(await page.locator('.find-burst-ring.is-frozen').count(),2);
  assert.equal(await page.locator('.particle.is-frozen').count(),24);
  assert.equal(await page.locator('.floating-label.is-frozen').count(),1);
  assert((await page.locator('.floating-label').innerText()).includes(s.lastFind.change));
  const paused=await page.locator('#effects').evaluate(el=>el.getAnimations({subtree:true}).every(animation=>animation.playState==='paused'));
  assert(paused,'staged find animations must stay frozen');
  const frozenTime=s.time;await page.waitForTimeout(100);assert.equal((await state()).time,frozenTime);
  if(key==='cover'){assert.equal(await page.locator('#remaining').innerText(),'4 LEFT');assert.equal(await page.locator('.mark').count(),6);}
  const boxes=await Promise.all(['left','right'].map(side=>page.locator('#'+side).boundingBox()));
  assert(boxes.every(box=>box.width>580&&box.height>320));assert.equal(boxes[0].height,boxes[1].height);
  if(key==='deep'){
   for(const ring of await page.locator('.hint-ring').all()){
    assert.equal(await ring.evaluate(el=>getComputedStyle(el).borderStyle),'dashed');
    assert(await ring.evaluate(el=>parseFloat(getComputedStyle(el).borderWidth)>=6));
    assert((await ring.innerText()).includes('HINT'));
   }
  }
  assert(await page.locator('footer').evaluate(el=>el.getBoundingClientRect().bottom<=720));
  let bytes,quality=88;
  do{bytes=await page.screenshot({type:'jpeg',quality,animations:'allow'});quality-=6;}while(bytes.length>262144&&quality>35);
  assert(bytes.length<=262144);await writeFile('screenshots/'+shot.name,bytes);
  // Decode the actual saved JPEG, rather than inferring dimensions from the viewport.
  const dimensions=await page.evaluate(async data=>{const bitmap=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/jpeg'}));return [bitmap.width,bitmap.height];},bytes.toString('base64'));
  assert.deepEqual(dimensions,[1280,720]);captures.push({name:shot.name,bytes:bytes.length,width:dimensions[0],height:dimensions[1],sha256:createHash('sha256').update(bytes).digest('hex')});
  console.log('PASS capture '+shot.name+': '+bytes.length+' bytes, '+dimensions.join('×')+', '+s.found.length+'/7 found');
 }
 assert.equal(external.length,0);assert.deepEqual(errors,[]);assert.equal((await readdir('screenshots')).length,4);
 console.log('PASS 0 external requests, 0 browser errors, exactly 4 JPEGs within every cap');
 await writeFile('scripts/capture-result.json',JSON.stringify({passed:true,gameHash,browserFinds,captures,externalRequests:external.length,browserErrors:errors.length,mode:fileMode?'file':'http'},null,2)+'\n');
}catch(error){
 await writeFile('scripts/capture-result.json',JSON.stringify({passed:false,gameHash,captures,error:String(error.message).includes('setsockopt')?'Chromium crashpad setsockopt EPERM':String(error.message).split('\n')[0]},null,2)+'\n');
 throw error;
}finally{await browser?.close();if(server.listening)await new Promise(resolve=>server.close(resolve));}
