import { CHANGE_TYPES } from './scenes-data.js';
export function buildChangedObjects(scene) {
 const changes=new Map(scene.changes.map(change=>[change.id,change.patch]));
 return scene.objects.map(object=>({...object,...changes.get(object.id)}));
}
export function differenceRegion(scene,change,side='left') {
 const objects=side==='right'?buildChangedObjects(scene):scene.objects;
 const object=objects.find(object=>object.id===change.id);
 const original=scene.objects.find(object=>object.id===change.id);
 return {x:object.x,y:object.y,r:Math.max(17,23*original.scale)};
}
export function findDifferenceAt(scene,found,x,y,side='left') {
 return scene.changes.find(change=>!found.includes(change.id) && ['left','right'].some(panel=>{
  const region=differenceRegion(scene,change,panel);
  return Math.hypot(x-region.x,y-region.y)<=region.r;
 }))?.id ?? null;
}
export function validateScene(scene) {
 const fail=message=>{throw new Error(scene.name+': '+message);};
 if(scene.changes.length!==7)fail('exactly seven declared differences required');
 if(new Set(scene.objects.map(o=>o.id)).size!==scene.objects.length)fail('duplicate object id');
 if(new Set(scene.changes.map(c=>c.id)).size!==7)fail('differences must use seven unique objects');
 if(new Set(scene.changes.map(change=>change.type)).size!==5)fail('all five change types required');
 const right=buildChangedObjects(scene);
 const changed=scene.objects.filter((o,i)=>JSON.stringify(o)!==JSON.stringify(right[i]));
 if(changed.length!==7)fail('render model must differ on exactly seven objects');
 const expected={MISSING:['visible'],RECOLOURED:['colour'],MOVED:['x','y'],RESIZED:['scale'],'SYMBOL SWAPPED':['symbol']};
 for(const change of scene.changes){
  if(!CHANGE_TYPES.includes(change.type))fail('unknown type');
  const original=scene.objects.find(o=>o.id===change.id);
  if(!original)fail('missing target');
  if(!Object.keys(change.patch).length)fail('empty mutation');
  if(!Object.entries(change.patch).some(([field,value])=>original[field]!==value))fail('mutation has no effect');
  if(change.type==='MISSING'&&change.patch.visible!==false)fail('missing object must be hidden');
  if(!Object.keys(change.patch).every(key=>expected[change.type].includes(key)))fail('mutation does not match type');
  for(const side of ['left','right']){
   const r=differenceRegion(scene,change,side);
   if(![r.x,r.y,r.r].every(Number.isFinite))fail('non-finite target region');
   if(r.x<25||r.x>535||r.y<24||r.y>325)fail('target too close to edge');
   for(const other of scene.changes){
    if(other.id===change.id)continue;
    for(const otherSide of ['left','right']){
     const neighbour=differenceRegion(scene,other,otherSide);
     if(Math.hypot(r.x-neighbour.x,r.y-neighbour.y)<=r.r+neighbour.r)fail('ambiguous overlapping hit regions');
    }
   }
  }
 }
 scene.objects.forEach((object,i)=>{if(!scene.changes.some(c=>c.id===object.id)&&JSON.stringify(object)!==JSON.stringify(right[i]))fail('accidental difference');});
 return {name:scene.name,differences:changed.length,types:new Set(scene.changes.map(c=>c.type)).size};
}
