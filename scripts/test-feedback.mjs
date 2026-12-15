// Exercise the actual effect producer with a small animation/DOM harness.
// This proves staging data and paused animations, not browser rendering.
import assert from 'node:assert/strict';
import { stageScreenshot } from '../game/src/shot-staging.js';
import { showFeedback } from '../game/src/feedback-effects.js';
const oldDocument=globalThis.document,oldWidth=globalThis.innerWidth;
const nodes=[];
const classes={add(){},remove(){}};
const elements={effects:{append(node){nodes.push(node);}},streak:{classList:classes,offsetWidth:0}};
for(const [side,left] of [['left',30],['right',652]])elements[side]={getBoundingClientRect:()=>({left,top:196,width:598,height:331})};
globalThis.innerWidth=1280;
globalThis.document={
 getElementById:id=>elements[id],querySelector:()=>({classList:classes,offsetWidth:0}),
 createElement:()=>{
  const node={className:'',style:{},textContent:'',animations:[],remove(){nodes.splice(nodes.indexOf(node),1);}};
  node.classList={add(name){node.className+=' '+name;}};
  node.animate=(frames,options)=>{
   const animation={frames,options,paused:false,currentTime:0,pause(){this.paused=true;},finished:new Promise(()=>{})};
   node.animations.push(animation);return animation;
  };
  return node;
 },
};
try{
 for(const name of ['cover','deep','map','blitz']){
  nodes.length=0;
  const state=stageScreenshot(name);showFeedback(state,{frozen:true,event:state.lastFind});
  const byClass=name=>nodes.filter(node=>node.className.split(' ').includes(name));
  assert.equal(byClass('particle').length,24);assert.equal(byClass('find-burst-ring').length,2);
  const labels=byClass('floating-label');assert.equal(labels.length,1);
  assert(labels[0].textContent.includes(state.lastFind.change));
  for(const node of nodes){
   assert(node.className.includes('is-frozen'));assert(Number.isFinite(parseFloat(node.style.left)));assert(Number.isFinite(parseFloat(node.style.top)));
   assert(node.animations[0].paused);assert(node.animations[0].currentTime>0);
  }
 }
 const state=stageScreenshot('deep');nodes.length=0;showFeedback(state);
 assert.equal(nodes[0].className,'miss-ripple');assert.equal(nodes[0].textContent,'×');
 console.log('PASS effect harness: all 4 stages freeze 24 particles, 2 expanding rings and 1 actual type label; live miss remains distinct (browser rendering unverified)');
}finally{
 if(oldDocument===undefined)delete globalThis.document;else globalThis.document=oldDocument;
 if(oldWidth===undefined)delete globalThis.innerWidth;else globalThis.innerWidth=oldWidth;
}
