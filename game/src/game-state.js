import { SCENES, dailySceneIndex } from './scenes-data.js';
import { findDifferenceAt } from './difference-engine.js';
export const MODES=['campaign','blitz','zen'];
export function createState(mode='campaign',scene=0,records={}) {
 return {mode,scene,found:[],score:0,streak:0,misses:0,hints:3,time:mode==='blitz'?90:SCENES[scene].time,elapsed:0,complete:false,failed:false,hint:null,records:{...records},event:null,lastFind:null,serial:0,daily:false};
}
function announce(state,event){
 const announcement={...event,serial:state.serial+1};
 return {...state,serial:announcement.serial,event:announcement,lastFind:['find','win'].includes(event.type)?announcement:state.lastFind};
}
export function apply(state,move) {
 const scene=SCENES[state.scene];
 if(move.type==='mode'&&MODES.includes(move.mode))return createState(move.mode,0,state.records);
 if(move.type==='daily')return {...createState('campaign',dailySceneIndex(move.date),state.records),daily:true};
 if(move.type==='select'&&Number.isInteger(move.scene)&&move.scene>=0&&move.scene<12)return createState(state.mode,move.scene,state.records);
 if(move.type==='retry')return createState(state.mode,state.scene,state.records);
 if(move.type==='next'&&state.complete&&!state.failed){
  const next=createState(state.mode,(state.scene+1)%12,state.records);
  return state.mode==='blitz'?{...next,time:state.time,score:state.score,streak:state.streak}:next;
 }
 if(move.type==='tick') {
  if(state.failed)return state;
  const dt=Math.max(0,Math.min(move.dt||0,300)), elapsed=state.elapsed+dt;
  const time=state.mode==='zen'||(state.complete&&state.mode!=='blitz')?state.time:Math.max(0,state.time-dt);
  const next={...state,elapsed,time,hint:state.hint&&state.hint.until>elapsed?state.hint:null};
  return time===0&&state.mode!=='zen'?announce({...next,failed:true,hint:null},{type:'timeout'}):next;
 }
 if(state.complete||state.failed)return state;
 if(move.type==='hint'){
  if(state.hints===0)return state;
  const id=scene.changes.find(c=>!state.found.includes(c.id))?.id;
  return announce({...state,hints:state.hints-1,score:Math.max(0,state.score-40),hint:{id,until:state.elapsed+4.5}}, {type:'hint',id});
 }
 if(move.type==='mark'){
  if(findDifferenceAt(scene,[],move.x,move.y,move.side)&&!findDifferenceAt(scene,state.found,move.x,move.y,move.side))return state;
  const id=findDifferenceAt(scene,state.found,move.x,move.y,move.side);
  if(!id)return announce({...state,misses:state.misses+1,streak:0,time:state.mode==='zen'?state.time:Math.max(0,state.time-5),failed:state.mode!=='zen'&&state.time<=5}, {type:'miss',x:move.x,y:move.y,side:move.side,penalty:state.mode==='zen'?'STREAK RESET':'−5 SECONDS'});
  const found=[...state.found,id], streak=state.streak+1, points=100+20*streak;
  const next={...state,found,streak,score:state.score+points,hint:state.hint?.id===id?null:state.hint,complete:found.length===7};
  const stars=state.misses===0&&state.hints===3?3:state.misses<=2&&state.hints>=1?2:1;
  if(next.complete&&state.mode==='campaign')next.records={...state.records,[state.scene]:Math.max(state.records[state.scene]||0,stars)};
  return announce(next,{type:next.complete?'win':'find',id,points,change:scene.changes.find(c=>c.id===id).type,stars});
 }
 return state;
}
