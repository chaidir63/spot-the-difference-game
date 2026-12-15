import { SCENES } from './scenes-data.js';
import { differenceRegion } from './difference-engine.js';
const colours=['#eb9569','#f8d17e','#53ab94','#f6bbbe'];
function spawn(className,x,y,label='') {
 const node=document.createElement('div');node.className=className;node.textContent=label;node.style.left=x+'px';node.style.top=y+'px';document.getElementById('effects').append(node);return node;
}
function animateEffect(node,frames,options,frozen=false) {
 const animation=node.animate(frames,options);
 if(frozen){
  // The same live animation, paused during its readable middle frame.
  animation.pause();animation.currentTime=options.duration*.4;node.classList.add('is-frozen');
 }else animation.finished.then(()=>node.remove()).catch(()=>node.remove());
}
function screenPoint(side,x,y) {
 const box=document.getElementById(side).getBoundingClientRect();
 return {x:box.left+x/560*box.width,y:box.top+y/350*box.height};
}
export function showFeedback(state,{frozen=false,event=state.event}={}) {
 if(!event)return;
 if(event.type==='find'||event.type==='win'){
  const scene=SCENES[state.scene],change=scene.changes.find(change=>change.id===event.id);
  for(const side of ['left','right']){
   const region=differenceRegion(scene,change,side),point=screenPoint(side,region.x,region.y);
   const ring=spawn('find-burst-ring',point.x,point.y);
   animateEffect(ring,[{scale:.45,opacity:1},{scale:1.2,opacity:.85,offset:.6},{scale:1.6,opacity:0}],{duration:850,easing:'ease-out'},frozen);
   for(let index=0;index<12;index++){
    const angle=index*Math.PI/6,particle=spawn('particle',point.x,point.y);
    particle.style.background=colours[index%4];particle.style.rotate=index*37+'deg';
    animateEffect(particle,[{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate('+Math.cos(angle)*53+'px,'+Math.sin(angle)*48+'px) scale(.35)',opacity:0}],{duration:900,easing:'cubic-bezier(.1,.6,.3,1)'},frozen);
   }
  }
  const region=differenceRegion(scene,change,'right'),point=screenPoint('right',region.x,region.y);
  // Clamp the wider label so edge finds remain legible inside the viewport.
  const label=spawn('floating-label',Math.max(185,Math.min(innerWidth-185,point.x)),Math.max(253,point.y-33),'+'+event.points+' · '+event.change);
  animateEffect(label,[{opacity:0,marginTop:'10px'},{opacity:1,marginTop:'-8px',offset:.15},{opacity:1,marginTop:'-17px',offset:.8},{opacity:0,marginTop:'-30px'}],{duration:1900,fill:'forwards'},frozen);
  const streak=document.getElementById('streak');streak.classList.remove('streak-pop');void streak.offsetWidth;streak.classList.add('streak-pop');
 }
 if(event.type==='miss'){
  const point=screenPoint(event.side||'left',event.x,event.y),ripple=spawn('miss-ripple',point.x,point.y,'×');
  animateEffect(ripple,[{opacity:1,scale:.6},{opacity:1,scale:1,offset:.3},{opacity:0,scale:1.35}],{duration:1100});
  const boards=document.querySelector('.boards');boards.classList.remove('shake');void boards.offsetWidth;boards.classList.add('shake');
 }
 if(event.type==='win')for(let index=0;index<60;index++){
  const confetti=spawn('confetti',index*137%innerWidth,-30);confetti.style.background=colours[index%4];
  animateEffect(confetti,[{transform:'translateY(-20px) rotate(0deg)'},{transform:'translateY(780px) rotate('+(index%2?620:-540)+'deg)'}],{duration:2200+index%7*130,delay:index%9*60,easing:'ease-in'},frozen);
 }
}
