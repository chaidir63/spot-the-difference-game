import { SCENES } from './scenes-data.js';
import { buildChangedObjects,differenceRegion } from './difference-engine.js';
import { paintScene } from './scene-art.js';
let previousScene=-1,previousMarks='';
export function renderPanels(state){
 const scene=SCENES[state.scene];
 if(previousScene!==state.scene){
  for(const side of ['left','right']){
   document.getElementById(side).innerHTML=paintScene(scene,side==='left'?scene.objects:buildChangedObjects(scene))+'<div class="marks"></div><div class="reticle"></div>';
  }
  previousScene=state.scene;previousMarks='';
 }
 const key=state.scene+':'+state.found.join(',')+':'+(state.hint?.id||'');
 if(key===previousMarks)return;
 const oldFound=previousMarks.split(':')[1]?.split(',')||[];
 for(const side of ['left','right']){
  const layer=document.querySelector('#'+side+' .marks');
  layer.innerHTML=state.found.map((id,index)=>{
   const change=scene.changes.find(c=>c.id===id),p=differenceRegion(scene,change,side);
   return '<div class="mark '+(!oldFound.includes(id)?'new':'')+'" style="left:'+p.x/560*100+'%;top:'+p.y/350*100+'%"><span>'+(index+1)+'</span><b>✓</b></div>';
  }).join('');
  if(state.hint){
   const p=differenceRegion(scene,scene.changes.find(c=>c.id===state.hint.id),side);
   layer.innerHTML+='<div class="hint-ring '+(p.y>265?'above ':'')+(p.x<80?'near-left ':p.x>480?'near-right ':'')+'" style="left:'+p.x/560*100+'%;top:'+p.y/350*100+'%"><span>HINT · LOOK HERE</span></div>';
  }
 }
 previousMarks=key;
}
