import assert from 'node:assert/strict';
import { paintScene } from '../game/src/scene-art.js';
import { stageScreenshot } from '../game/src/shot-staging.js';
import { SCENES, dailySceneIndex } from '../game/src/scenes-data.js';
import { buildChangedObjects,validateScene,differenceRegion } from '../game/src/difference-engine.js';
import { createState,apply } from '../game/src/game-state.js';
assert.equal(SCENES.length,12);
let finds=0;
for(const scene of SCENES){
 const snapshot=JSON.stringify(scene), result=validateScene(scene);
 assert.equal(result.differences,7);assert.equal(result.types,5);
 for(const side of ['left','right']){
  let s=createState('campaign',scene.index);
  for(const c of scene.changes){s=apply(s,{type:'mark',...differenceRegion(scene,c,side),side});finds++;}
  assert.equal(s.found.length,7);assert(s.complete);assert.equal(s.records[scene.index],3);
  assert.equal(s.score,1260);assert.equal(s.streak,7);assert.equal(apply(s,{type:'next'}).scene,(scene.index+1)%12);
 }
 assert.equal(JSON.stringify(scene),snapshot);assert.equal(buildChangedObjects(scene).length,scene.objects.length);
 console.log('PASS scene '+(scene.index+1)+': '+scene.name+' — 7 unique mutations / 5 types / both panels solvable');
}
let s=createState();const initial=JSON.stringify(s);
let a=apply(s,{type:'mark',x:10,y:180,side:'left'});assert.equal(a.misses,1);assert.equal(a.time,145);assert.equal(a.streak,0);assert.equal(JSON.stringify(s),initial);
for(let i=0;i<4;i++)a=apply(a,{type:'hint'});assert.equal(a.hints,0);assert(a.hint);a=apply(a,{type:'tick',dt:5});assert.equal(a.hint,null);
a=apply(createState(),{type:'mark',x:68,y:54,side:'left'});assert.equal(a.score,120);assert.equal(apply(a,{type:'hint'}).score,80);assert.deepEqual(apply(a,{type:'mark',x:68,y:54,side:'left'}),a);
a=apply(a,{type:'mode',mode:'blitz'});assert.equal(a.time,90);assert.equal(a.found.length,0);
for(const c of SCENES[0].changes)a=apply(a,{type:'mark',...differenceRegion(SCENES[0],c)});
a=apply(a,{type:'tick',dt:10});const next=apply(a,{type:'next'});assert.equal(next.time,80);assert.equal(next.score,a.score);
a=apply(next,{type:'tick',dt:90});assert(a.failed);assert.equal(a.time,0);assert.equal(apply(a,{type:'mark',x:68,y:54}).found.length,0);
a=apply(a,{type:'mode',mode:'zen'});a=apply(a,{type:'tick',dt:300});a=apply(a,{type:'mark',x:5,y:150});assert.equal(a.time,150);assert(!a.failed);assert.equal(a.misses,1);
assert.equal(dailySceneIndex('2026-12-15'),dailySceneIndex('2026-12-15'));assert.equal(apply(a,{type:'daily',date:'2026-12-15'}).scene,dailySceneIndex('2026-12-15'));
assert.throws(()=>validateScene({...SCENES[0],changes:SCENES[0].changes.slice(1)}));
assert.throws(()=>validateScene({...SCENES[0],changes:SCENES[0].changes.map((c,i)=>i===1?{...c,id:'pennant'}:c)}));
console.log('PASS '+finds+' finds, immutability, duplicate marks, miss penalty, hint cost/expiry/limit, stars, next scene, modes, Blitz carry, timeout, Zen and daily seed');

let artMutations=0;
for(const scene of SCENES){
 const right=buildChangedObjects(scene);
 assert.equal(paintScene(scene,scene.objects),paintScene(scene,scene.objects));
 for(const change of scene.changes){
  const original=scene.objects.find(o=>o.id===change.id),changed=right.find(o=>o.id===change.id);
  assert.notEqual(paintScene(scene,[original]),paintScene(scene,[changed]),scene.name+' '+change.id+' must change actual SVG');artMutations++;
 }
}
for(const [name,scene,found] of [['cover',0,3],['deep',9,5],['map',6,3],['blitz',0,2]]){
 const state=stageScreenshot(name);assert.equal(state.scene,scene);assert.equal(state.found.length,found);
 if(name==='deep'){assert(state.hint);assert.equal(state.misses,1);assert.equal(state.hints,2);}
 if(name==='map')for(let i=0;i<4;i++)assert.equal(state.records[i],3);
 if(name==='blitz'){assert.equal(state.time,12);assert.equal(state.mode,'blitz');}
}
const layouts=SCENES.map(s=>JSON.stringify(s.objects.filter(o=>s.changes.some(c=>c.id===o.id)).map(o=>[o.x,o.y])));
assert.equal(new Set(layouts).size,12);
console.log('PASS '+artMutations+' mutations change actual SVG; 12 unique layouts; all 4 screenshot stages use real moves');

let campaign=createState();
for(let i=0;i<12;i++){
 assert.equal(campaign.scene,i);
 for(const change of SCENES[i].changes)campaign=apply(campaign,{type:'mark',...differenceRegion(SCENES[i],change)});
 assert(campaign.complete);assert.equal(campaign.score,1260);assert.equal(apply(campaign,{type:'hint'}).hints,3);
 campaign=apply(campaign,{type:'next'});
}
assert.equal(campaign.scene,0);assert.equal(Object.keys(campaign.records).length,12);
assert.equal(Object.values(campaign.records).reduce((a,b)=>a+b,0),36);
for(const [hints,misses,expected] of [[1,0,2],[3,0,1],[0,3,1]]){
 let state=createState();for(let i=0;i<hints;i++)state=apply(state,{type:'hint'});
 for(let i=0;i<misses;i++)state=apply(state,{type:'mark',x:10,y:180});
 for(const change of SCENES[0].changes)state=apply(state,{type:'mark',...differenceRegion(SCENES[0],change)});
 assert.equal(state.records[0],expected);
}
let expired=createState('blitz');for(const c of SCENES[0].changes)expired=apply(expired,{type:'mark',...differenceRegion(SCENES[0],c)});
expired=apply(expired,{type:'tick',dt:91});assert(expired.failed);assert.deepEqual(apply(expired,{type:'next'}),expired);
console.log('PASS full 12-scene campaign: 84 more finds / 36 stars / 1-, 2-, 3-star ranks / no advancing expired Blitz');
