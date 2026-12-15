export const CHANGE_TYPES = ['MISSING', 'RECOLOURED', 'MOVED', 'RESIZED', 'SYMBOL SWAPPED'];
export const CHAPTERS = ['The sunny shore', 'Across the town', 'After the last ferry'];
const definitions = [
 ['Harbour Market','Salt air, striped sails & a very busy quay.','harbour','#82d9df','#3cabb8','#f6ce92','#ef765d','fish','basket'],
 ['Buttercup Bakery','Follow the crumbs along the morning street.','bakery','#a9dfef','#98cdb1','#efcda9','#f292ac','heart','bread'],
 ['Observatory Hill','A little closer to the stars.','observatory','#aebbe9','#8795bd','#b4ceb0','#df9974','star','telescope'],
 ['Garden Fair','Every leaf has a story. Look a little closer.','garden','#b9e4d2','#71b6a3','#ebd59e','#e69abb','flower','watering'],
 ['Platform Seven','All aboard the slow train to everywhere.','train','#b8d9df','#8dbaa1','#d9c4a5','#e5a957','clock','suitcase'],
 ['The Beach Pier','Suncream, sea spray & one last ice cream.','pier','#83d5ec','#419eb7','#f4d69d','#ef9e99','shell','icecream'],
 ['The Reading Room','Quiet shelves. Curious little details.','library','#d8c4a1','#aab8a0','#cfa781','#88b8ae','book','books'],
 ['Applewood Farm','An afternoon among apples and old friends.','farm','#b5ddd0','#8db87c','#e3cb8a','#cf7664','apple','basket'],
 ['Moonlight Carnival','A thousand lights. Seven little secrets.','carnival','#555c95','#7688a9','#cfa9ac','#eda66b','star','balloons'],
 ['Canal at Dusk','The city slows. Your eyes do the travelling.','canal','#c5a4c1','#7d9ba9','#d7b69d','#df997e','moon','suitcase'],
 ['Mountain Post','Warm windows, cool air, sharp eyes.','lodge','#b2cfda','#92b2a0','#d3c5b0','#c6866a','pine','wood'],
 ['Clocktower Square','The last seven secrets of Twin Harbour.','clocktower','#d5b8c2','#a8b5ad','#dac7a6','#b99d83','clock','books'],
];
const blendColour=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const prop = (id,kind,x,y,colour,extra={}) => ({id,kind,x,y,colour,scale:1,visible:true,symbol:'star',...extra});
// Chapters 1 retain v1 target sizes, positions, colour contrast and mutation amounts.
// Later scenes place small, theme-specific objects among matching neighbours.
const targetIds=['pennant','shop-sign','quay-light','cargo','pail','flowers','gull'];
const layouts=[
 [[68,54],[239,119],[488,115],[106,259],[327,302],[446,277],[372,59]],
 [[74,68],[250,125],[483,117],[94,283],[344,309],[461,278],[347,61]],
 [[95,123],[242,145],[487,117],[111,286],[350,309],[445,279],[328,60]],
 [[155,92],[251,149],[490,118],[94,286],[321,309],[467,281],[376,55]],
 [[63,139],[455,91],[128,96],[105,283],[300,306],[502,270],[380,55]],
 [[280,112],[287,195],[340,205],[102,279],[125,313],[470,312],[418,67]],
 [[71,105],[342,107],[423,231],[129,237],[302,249],[490,285],[219,227]],
 [[121,67],[218,176],[72,206],[299,292],[401,304],[484,225],[378,63]],
 [[106,78],[219,239],[214,106],[78,245],[505,307],[338,296],[336,51]],
 [[53,58],[424,112],[159,200],[102,290],[175,308],[463,272],[365,55]],
 [[285,104],[190,195],[414,163],[373,314],[189,317],[475,280],[407,60]],
 [[370,121],[280,212],[178,204],[391,325],[222,317],[504,281],[164,65]],
];
const contextualKinds={
 library:['ribbon','sign','lamp','books','cup','plant','quill'],
 lodge:['flag','sign','lantern','wood','bucket','plant','bird'],
};
const neighbourOffsets=[[-34,17],[37,2],[33,22],[-37,5],[35,0],[-37,1],[36,16]];
export const SCENES = definitions.map((definition,index) => {
 const [name,description,theme,sky,water,ground,accent,symbol,cargo] = definition;
 const chapter=Math.floor(index/4),difficulty=chapter+1;
 const size=chapter===0?1-index*.018:chapter===1?.68-(index-4)*.02:.48-(index-8)*.015;
 const kinds=contextualKinds[theme]||['flag','sign','lantern',cargo,'bucket','plant','bird'];
 const colours=[accent,'#fff0bd','#ffdf7c','#e6aa65','#61b8b0','#eb8c9f','#fff4d5'];
 const objects=[prop('environment','backdrop',0,0,accent),...targetIds.map((id,target)=>prop(id,kinds[target],...layouts[index][target],colours[target],{symbol,scale:size}))];
 // Ground dressing follows the actual setting, rather than repeating a quay in every scene.
 const dressing={
  harbour:[[28,278,'plant'],[158,296,'crate'],[233,310,'bollard'],[390,317,'rope'],[503,304,cargo]],
  bakery:[[29,280,'plant'],[175,304,'bread'],[231,319,'basket'],[397,309,'cup'],[520,306,'books']],
  observatory:[[31,298,'plant'],[151,320,'books'],[232,320,'crate'],[511,305,'telescope'],[476,324,'rope']],
  garden:[[29,280,'plant'],[157,299,'watering'],[199,321,'basket'],[363,267,'plant'],[527,303,'crate']],
  train:[[26,307,'plant'],[149,313,'suitcase'],[467,315,'suitcase'],[367,299,'books'],[524,322,'cup']],
  pier:[[26,277,'rope'],[69,329,'bucket'],[215,301,'rope'],[397,324,'bollard'],[514,293,'icecream']],
  library:[[63,276,'books'],[161,281,'books'],[260,260,'cup'],[359,237,'books'],[431,288,'plant']],
  farm:[[29,300,'crate'],[224,307,'basket'],[339,332,'wood'],[514,313,'watering'],[454,322,'bucket']],
  carnival:[[29,271,'balloons'],[175,299,'icecream'],[277,310,'basket'],[458,285,'balloons'],[530,328,'cup']],
  canal:[[28,274,'plant'],[63,318,'books'],[139,333,'crate'],[445,225,'plant'],[520,280,'rope']],
  lodge:[[45,322,'wood'],[137,326,'suitcase'],[233,278,'plant'],[339,283,'plant'],[516,323,'wood']],
  clocktower:[[31,316,'plant'],[73,271,'books'],[351,324,'basket'],[486,324,'cup'],[531,306,'plant']],
 }[theme];
 for(const [decoration,[x,y,kind]] of dressing.entries())objects.push(prop('detail-'+decoration,kind,x,y,['#d5aa7d','#b9b7a2','#d4aa9b'][decoration%3],{symbol,scale:.55}));
 // Similar neighbours conceal late changes without shrinking their generous hit regions.
 if(chapter>0)targetIds.forEach((id,target)=>{
  const original=objects.find(object=>object.id===id);
  const [dx,dy]=theme==='library'&&target===2?[-50,-1]:theme==='canal'&&target===5?[35,0]:neighbourOffsets[target];
  objects.push({...original,id:'neighbour-'+id,x:Math.max(25,Math.min(531,original.x+dx)),y:Math.min(323,original.y+dy),scale:size*.91,colour:blendColour(original.colour,ground,.14)});
 });
 const changes=[
  {id:'pennant',type:'MISSING',patch:{visible:false}},
  {id:'shop-sign',type:'SYMBOL SWAPPED',patch:{symbol:symbol==='star'?'moon':'star'}},
  {id:'quay-light',type:'RECOLOURED',patch:{colour:'#ed7774'}},
  {id:'cargo',type:'RESIZED',patch:{scale:size*1.48}},
  {id:'pail',type:'MOVED',patch:{x:327+29}},
  {id:'flowers',type:'RECOLOURED',patch:{colour:'#f5ca57'}},
  {id:'gull',type:'MISSING',patch:{visible:false}},
 ];
 if(index>0){
  const types=['MISSING','RECOLOURED','RESIZED','MOVED','RECOLOURED','MISSING'];let targetNumber=0;
  for(const change of changes){
   if(change.id==='shop-sign')continue;
   const original=objects.find(object=>object.id===change.id),type=types[(targetNumber++ + index)%6];change.type=type;
   const colour=chapter===0?['#e57b83','#9b9fc7','#f0c94e'][index%3]:chapter===1?'#b69f86':'#aa909e';
   change.patch=type==='MISSING'?{visible:false}:type==='RECOLOURED'?{colour:chapter===0?colour:blendColour(original.colour,colour,chapter===1?.62:.45)}:type==='MOVED'?{x:original.x+(chapter===0?29:chapter===1?14:9)}:{scale:original.scale*(chapter===0?1.42:chapter===1?1.23:1.16)};
  }
 }
 return {index,name,description,theme,palette:{sky,water,ground,accent},chapter,difficulty,objects,changes,time:150-chapter*15};
});
export function dailySceneIndex(date = new Date().toISOString().slice(0,10)) {
 return [...date].reduce((hash,character)=>(hash*31+character.charCodeAt(0))>>>0,17)%SCENES.length;
}
