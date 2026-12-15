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
export const SCENES = definitions.map((d,index) => {
 const [name,description,theme,sky,water,ground,accent,symbol,cargo] = d;
 const chapter=Math.floor(index/4), difficulty=chapter+1, size=1-index*.018;
 const objects = [prop('environment','backdrop',0,0,accent),
  prop('pennant','flag',68,54,accent,{scale:size}),
  prop('shop-sign','sign',239,119,'#fff0bd',{symbol,scale:size}),
  prop('quay-light','lantern',488,115,'#ffdf7c',{scale:size}),
  prop('cargo',cargo,106,259,'#e6aa65',{scale:size}),
  prop('pail','bucket',327,302,'#61b8b0',{scale:size}),
  prop('flowers','plant',446,277,'#eb8c9f',{scale:size}),
  prop('gull','bird',372,59,'#fff4d5',{scale:size}),
  prop('left-pot','plant',28,278,'#e97c60'),
  prop('crates','crate',158,296,'#b88052'),
  prop('bollard','bollard',233,310,'#35535a'),
  prop('second-bird','bird',412,73,'#fff4d5',{scale:.7}),
  prop('second-light','lantern',462,145,'#ffdf7c',{scale:.65}),
  prop('rope','rope',390,317,'#b68c62'),
  prop('tiny-cargo',cargo,503,304,'#cfaa7e',{scale:.65}),
 ];
 if(chapter>0) objects.push(prop('neighbour-pot','plant',407,278,'#e7a49b',{scale:.7}),prop('neighbour-cargo',cargo,66,279,'#d6a876',{scale:.65}),prop('neighbour-pail','bucket',357,304,'#8fb5a6',{scale:.65}));
 if(chapter>1) objects.push(prop('third-light','lantern',518,130,'#f4d594',{scale:.65}),prop('third-bird','bird',343,75,'#eee6cd',{scale:.65}),prop('neighbour-sign','sign',280,126,'#eddfbd',{symbol,scale:.48}));
 const changes = [
  {id:'pennant',type:'MISSING',patch:{visible:false}},
  {id:'shop-sign',type:'SYMBOL SWAPPED',patch:{symbol:symbol==='star'?'moon':'star'}},
  {id:'quay-light',type:'RECOLOURED',patch:{colour:chapter===0?'#ed7774':chapter===1?'#e7ae83':'#d4bb86'}},
  {id:'cargo',type:'RESIZED',patch:{scale:size*(chapter===0?1.48:chapter===1?1.33:1.23)}},
  {id:'pail',type:'MOVED',patch:{x:327+(chapter===0?29:chapter===1?23:18)}},
  {id:'flowers',type:'RECOLOURED',patch:{colour:chapter===0?'#f5ca57':chapter===1?'#d3b88a':'#d4a2b4'}},
  {id:'gull',type:'MISSING',patch:{visible:false}},
 ];
 // Distinct target layouts and rotating mutations prevent memorising a seven-point template.
 const layouts=[null,
 [[74,68],[250,125],[483,117],[94,283],[344,309],[461,278],[347,61]],
 [[95,123],[242,145],[487,117],[111,286],[350,309],[445,279],[328,60]],
 [[155,92],[251,149],[490,118],[94,286],[321,309],[467,281],[376,55]],
 [[80,71],[244,128],[503,119],[114,282],[348,311],[451,281],[331,59]],
 [[96,71],[242,140],[489,124],[102,279],[314,309],[443,283],[372,61]],
 [[65,70],[242,126],[488,119],[112,279],[333,307],[450,282],[371,62]],
 [[77,94],[244,137],[498,120],[106,283],[336,309],[450,279],[341,57]],
 [[106,78],[239,128],[493,116],[103,284],[332,310],[450,281],[336,51]],
 [[68,76],[237,132],[495,117],[107,285],[339,310],[453,279],[366,56]],
 [[74,104],[244,142],[484,117],[108,284],[334,311],[456,279],[371,58]],
 [[77,101],[242,133],[492,117],[106,281],[331,308],[456,279],[364,55]]];
 if(index>0){
  const ids=['pennant','shop-sign','quay-light','cargo','pail','flowers','gull'];
  ids.forEach((id,i)=>{const o=objects.find(o=>o.id===id);[o.x,o.y]=layouts[index][i];});
  const types=['MISSING','RECOLOURED','RESIZED','MOVED','RECOLOURED','MISSING'];let n=0;
  for(const change of changes){
   if(change.id==='shop-sign')continue;
   const o=objects.find(o=>o.id===change.id),type=types[(n++ + index)%6];change.type=type;
   const colour=chapter===0?['#e57b83','#9b9fc7','#f0c94e'][index%3]:chapter===1?'#bdac88':'#b6a1a0';
   change.patch=type==='MISSING'?{visible:false}:type==='RECOLOURED'?{colour:chapter===0?colour:blendColour(o.colour,colour,chapter===1?.62:.35)}:type==='MOVED'?{x:o.x+(chapter===0?29:chapter===1?23:18)}:{scale:o.scale*(chapter===0?1.42:chapter===1?1.3:1.23)};
  }
 }
 return {index,name,description,theme,palette:{sky,water,ground,accent},chapter,difficulty,objects,changes,time:150-chapter*15};
});
export function dailySceneIndex(date = new Date().toISOString().slice(0,10)) {
 return [...date].reduce((hash,c)=>(hash*31+c.charCodeAt(0))>>>0,17)%SCENES.length;
}
