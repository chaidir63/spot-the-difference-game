import { SCENES,CHAPTERS,dailySceneIndex } from './scenes-data.js';
const el=id=>document.getElementById(id);
const write=(id,value)=>{if(el(id).textContent!==String(value))el(id).textContent=value;};
let lastMap='';
export function renderHud(state,date){
 const scene=SCENES[state.scene],remaining=7-state.found.length;
 write('eyebrow',(state.daily?'DAILY CONTRACT · ':'CHAPTER 0'+(scene.chapter+1)+' · ')+['EASYGOING','KEEN EYES','EAGLE EYES'][scene.chapter]+' · SCENE '+String(state.scene+1).padStart(2,'0')+' / 12');
 write('scene-title',scene.name);write('scene-description',scene.description);
 el('remaining').innerHTML=remaining+' <span>'+(state.complete?'DONE':'LEFT')+'</span>';
 write('found-count','FOUND '+state.found.length+'/7');
 el('pips').innerHTML=Array.from({length:7},(_,i)=>'<i class="'+(i<state.found.length?'on':'')+'"></i>').join('');
 const time=Math.ceil(state.time);
 write('timer',state.mode==='zen'?'∞':String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0'));
 write('time-label',state.mode==='blitz'?'BLITZ COUNTDOWN':state.mode==='zen'?'NO RUSH':'SCENE CLOCK');
 el('time-fill').style.width=(state.mode==='zen'?100:state.time/(state.mode==='blitz'?90:scene.time)*100)+'%';
 document.querySelector('.time-card').classList.toggle('pressure',state.mode!=='zen'&&state.time<15);
 document.body.classList.toggle('blitz-pressure',state.mode==='blitz'&&state.time<15);
 write('timer-caption',state.mode==='zen'?'A quiet moment. All yours.':state.mode==='blitz'?'90 seconds. Keep the hunt alive.':state.time<15?'Last seconds. Make them count!':'Take your time. Trust your eyes.');
 write('score',String(state.score).padStart(4,'0'));write('streak','✦ '+state.streak+' STREAK');
 write('misses',state.misses+' miss'+(state.misses===1?'':'es')+(state.misses?' · streak resets':' · keep it clean'));
 write('hints',state.hints+' / 3');el('hint').disabled=state.hints===0||state.complete||state.failed;
 el('hint').hidden=state.complete||state.failed;el('next').hidden=!state.complete||state.failed;el('retry').hidden=!state.failed;
 if(state.complete)write('next',state.scene===11?'Back to harbour ↻  N':'Next postcard →  N');
 let message='Seven tiny changes. One good pair of eyes.';
 if(state.event?.type==='hint')message='⌕ Both pictures · −40 points · 4.5s peek';
 if(state.event?.type==='find')message='+'+state.event.points+' '+state.event.change+' · Nice catch!';
 if(state.event?.type==='miss')message='✕ MISS · '+state.event.penalty;
 if(state.complete)message='★'.repeat(state.event?.stars||1)+'  POSTCARD COMPLETE · '+state.score+' points';
 if(state.failed)message='CLOCK’S UP · '+state.found.length+'/7 found · Try again';
 el('message').classList.toggle('miss-message',state.event?.type==='miss'||state.failed);el('message').classList.toggle('win-message',state.complete);write('message',message);
 document.querySelectorAll('[data-mode]').forEach(button=>{button.classList.toggle('active',button.dataset.mode===state.mode);button.setAttribute('aria-pressed',String(button.dataset.mode===state.mode));});
 el('daily').classList.toggle('daily-active',state.daily);
 write('chapter-note','CHAPTER 0'+(scene.chapter+1)+' / 03 · '+CHAPTERS[scene.chapter].toUpperCase());
 write('daily-name',SCENES[dailySceneIndex(date)].name);write('daily-date',date+' · 7 secrets · 3 hints');
 const mapKey=state.scene+JSON.stringify(state.records);
 if(lastMap!==mapKey){
  el('chapters').innerHTML=CHAPTERS.map((name,chapter)=>'<div class="chapter"><div class="chapter-title"><span>0'+(chapter+1)+' '+name+'</span><small>'+['●○○','●●○','●●●'][chapter]+'</small></div><div class="scene-buttons">'+SCENES.filter(s=>s.chapter===chapter).map(s=>'<button data-scene="'+s.index+'" class="'+(state.scene===s.index?'current':state.records[s.index]?'done':'')+'" aria-label="Scene '+(s.index+1)+': '+s.name+', '+(state.records[s.index]||0)+' stars" title="'+s.name+'">'+String(s.index+1).padStart(2,'0')+(state.records[s.index]?'<small>'+'★'.repeat(state.records[s.index])+'</small>':'')+'</button>').join('')+'</div></div>').join('');
  lastMap=mapKey;
 }
}
