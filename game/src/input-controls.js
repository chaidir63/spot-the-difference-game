import { unlockSound,toggleSound } from './sound-synth.js';
export function installControls(dispatch){
 const reticle={x:68,y:54,side:'left'};
 function paintReticle(show=true){
  document.querySelectorAll('.reticle').forEach(node=>node.style.display='none');
  const node=document.querySelector('#'+reticle.side+' .reticle');if(node&&show){node.style.left=reticle.x/560*100+'%';node.style.top=reticle.y/350*100+'%';node.style.display='block';}
 }
 for(const side of ['left','right']){
  const board=document.getElementById(side);
  const position=event=>{const r=board.getBoundingClientRect();reticle.x=(event.clientX-r.left)/r.width*560;reticle.y=(event.clientY-r.top)/r.height*350;reticle.side=side;};
  board.addEventListener('pointermove',event=>{position(event);paintReticle();});
  board.addEventListener('pointerleave',()=>paintReticle(false));
  board.addEventListener('focus',()=>{reticle.side=side;paintReticle();});
  board.addEventListener('pointerdown',event=>{event.preventDefault();unlockSound();position(event);dispatch({type:'mark',...reticle});paintReticle();});
 }
 document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  const key=event.key.toLowerCase();
  if(['arrowleft','arrowright','arrowup','arrowdown'].includes(key)){
   event.preventDefault();unlockSound();const step=event.shiftKey?20:8;
   reticle.x=Math.max(10,Math.min(550,reticle.x+(key==='arrowleft'?-step:key==='arrowright'?step:0)));
   reticle.y=Math.max(10,Math.min(340,reticle.y+(key==='arrowup'?-step:key==='arrowdown'?step:0)));paintReticle();return;
  }
  if((key==='enter'||key===' ')&&event.target.tagName!=='BUTTON'){event.preventDefault();unlockSound();dispatch({type:'mark',...reticle});paintReticle();return;}
  const action={h:{type:'hint'},b:{type:'mode',mode:'blitz'},z:{type:'mode',mode:'zen'},c:{type:'mode',mode:'campaign'},n:{type:'next'}}[key];
  if(action){event.preventDefault();unlockSound();dispatch(action);}
  if(key==='m'){unlockSound();toggleSound();}
 });
 document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;unlockSound();
  if(button.dataset.mode)dispatch({type:'mode',mode:button.dataset.mode});
  if(button.dataset.scene)dispatch({type:'select',scene:Number(button.dataset.scene)});
  if(button.id==='hint')dispatch({type:'hint'});if(button.id==='next')dispatch({type:'next'});if(button.id==='retry')dispatch({type:'retry'});if(button.id==='daily')dispatch({type:'daily'});if(button.id==='sound')toggleSound();
 });
}
