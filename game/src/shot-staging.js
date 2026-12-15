import { createState,apply } from './game-state.js';
import { SCENES } from './scenes-data.js';
import { differenceRegion } from './difference-engine.js';
const mark=(state,index)=>apply(state,{type:'mark',...differenceRegion(SCENES[state.scene],SCENES[state.scene].changes[index]),side:'left'});
export function stageScreenshot(name){
 let state=createState();
 if(name==='cover'){
  state=apply(state,{type:'tick',dt:38});for(const i of [0,1,3])state=mark(state,i);
 }else if(name==='deep'){
  state=apply(state,{type:'select',scene:9});state=apply(state,{type:'tick',dt:67});
  for(const i of [0,1,3,4,6])state=mark(state,i);
  state=apply(state,{type:'hint'});state=apply(state,{type:'mark',x:286,y:324,side:'right'});
 }else if(name==='map'){
  // Chapter stars are earned with the same seven actual finds as normal play.
  for(let chapterScene=0;chapterScene<4;chapterScene++){
   for(let i=0;i<7;i++)state=mark(state,i);state=apply(state,{type:'next'});
  }
  state=apply(state,{type:'select',scene:6});state=apply(state,{type:'tick',dt:24});for(const i of [0,3,6])state=mark(state,i);
 }else if(name==='blitz'){
  state=apply(state,{type:'mode',mode:'blitz'});state=apply(state,{type:'tick',dt:78});for(const i of [0,1])state=mark(state,i);
 }
 return state;
}
