import { SCENES } from './scenes-data.js';
import { differenceRegion } from './difference-engine.js';
const colours=['#eb9569','#f8d17e','#53ab94','#f6bbbe'];
function spawn(className,x,y,label=''){
 const node=document.createElement('div');node.className=className;node.textContent=label;node.style.left=x+'px';node.style.top=y+'px';document.getElementById('effects').append(node);return node;
}
function animateAndRemove(node,frames,options){const animation=node.animate(frames,options);animation.finished.then(()=>node.remove()).catch(()=>node.remove());}
function screenPoint(side,x,y){const box=document.getElementById(side).getBoundingClientRect();return {x:box.left+x/560*box.width,y:box.top+y/350*box.height};}
export function showFeedback(state){
 const event=state.event;if(!event)return;
 if(event.type==='find'||event.type==='win'){
  const scene=SCENES[state.scene],change=scene.changes.find(c=>c.id===event.id);
  for(const side of ['left','right']){
   const r=differenceRegion(scene,change,side),p=screenPoint(side,r.x,r.y);
   for(let i=0;i<12;i++){const a=i*Math.PI/6,n=spawn('particle',p.x,p.y);n.style.background=colours[i%4];animateAndRemove(n,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*55+'px,'+Math.sin(a)*55+'px) scale(.3)',opacity:0}],{duration:700,easing:'cubic-bezier(.1,.6,.3,1)'});}
  }
  const r=differenceRegion(scene,change,'right'),p=screenPoint('right',r.x,r.y);
  const n=spawn('floating-label',p.x,Math.max(250,p.y-24),'+'+event.points+' '+event.change);
  animateAndRemove(n,[{opacity:0,marginTop:'10px'},{opacity:1,marginTop:'-8px',offset:.15},{opacity:1,marginTop:'-17px',offset:.8},{opacity:0,marginTop:'-30px'}],{duration:1900,fill:'forwards'});
  const streak=document.getElementById('streak');streak.classList.remove('streak-pop');void streak.offsetWidth;streak.classList.add('streak-pop');
 }
 if(event.type==='miss'){
  const p=screenPoint(event.side||'left',event.x,event.y),n=spawn('miss-ripple',p.x,p.y,'×');
  animateAndRemove(n,[{opacity:1,scale:.6},{opacity:1,scale:1,offset:.3},{opacity:0,scale:1.35}],{duration:1100});
  const board=document.querySelector('.boards');board.classList.remove('shake');void board.offsetWidth;board.classList.add('shake');
 }
 if(event.type==='win')for(let i=0;i<60;i++){
  const n=spawn('confetti',(i*137)%innerWidth,-30);n.style.background=colours[i%4];animateAndRemove(n,[{transform:'translateY(-20px) rotate(0deg)'},{transform:'translateY(780px) rotate('+(i%2?620:-540)+'deg)'}],{duration:2200+i%7*130,delay:i%9*60,easing:'ease-in'});
 }
}
