// Twin Harbour boot: state transitions, render scheduling and local star persistence.
import { createState,apply } from './game-state.js';
import { renderPanels } from './panel-renderer.js';
import { renderHud } from './hud-renderer.js';
import { showFeedback } from './feedback-effects.js';
import { playSound } from './sound-synth.js';
import { installControls } from './input-controls.js';
import { stageScreenshot } from './shot-staging.js';
let records={};try{const data=JSON.parse(localStorage.getItem('twin-harbour-stars')||'{}');for(let i=0;i<12;i++)if([1,2,3].includes(data[i]))records[i]=data[i];}catch{}
const shot=new URLSearchParams(location.search).get('shot');
const date=shot?'2026-12-15':new Date().toISOString().slice(0,10);
let state=shot?stageScreenshot(shot):createState('campaign',0,records);
function render(){renderPanels(state);renderHud(state,date);}
function dispatch(move){
 const before=state;state=apply(state,move.type==='daily'?{...move,date}:move);
 if(state.scene!==before.scene||state.mode!==before.mode)document.getElementById('effects').replaceChildren();
 render();
 if(state.event&&state.serial!==before.serial){showFeedback(state);playSound(state.event.type);}
 if(state.complete&&JSON.stringify(state.records)!==JSON.stringify(before.records))try{localStorage.setItem('twin-harbour-stars',JSON.stringify(state.records));}catch{}
}
render();installControls(dispatch);
if(shot&&state.lastFind)requestAnimationFrame(()=>showFeedback(state,{frozen:true,event:state.lastFind}));
let previous=performance.now();
if(!shot)setInterval(()=>{const now=performance.now();dispatch({type:'tick',dt:Math.min(1,(now-previous)/1000)});previous=now;},100);
// Read-only snapshot used by browser assertions; staged states still use apply().
window.twinHarbour={getState:()=>structuredClone(state)};
