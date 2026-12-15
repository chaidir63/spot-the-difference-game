// Scene composition only: each postcard has its own silhouette, floor and landmarks.
import { INK,CREAM,svgElement,rect,circle,ellipse,path,line,text,group,landmark,windows,awning,clock,tree,pine,boat,streetHouse } from './svg-primitives.js';
import { paintProp } from './prop-art.js';

function sky(scene,{stars=false}={}) {
 let artwork=rect(0,0,560,350,scene.palette.sky)+circle(494,43,24,stars?'#f4dcaf':'#fff1b2');
 if(stars){
  for(let index=0;index<37;index++){
   const x=17+index*73%526,y=16+index*31%125;
   artwork+=path('M'+(x-3)+' '+y+'h6M'+x+' '+(y-3)+'v6');
  }
 }else for(const [x,y,scale] of [[90,42,.8],[270,34,.6],[436,86,.5]])artwork+=group(x,y,scale,path('M-38 10Q-48 -7 -28 -11Q-23 -32 -2 -22Q17 -31 26 -10Q51 -7 37 11Z','#edf4df'));
 return artwork;
}
function water(scene,y=200) {
 let artwork=rect(0,y,560,350-y,scene.palette.water);
 for(let index=0;index<38;index++){
  const x=index*83%550,top=y+9+index*19%Math.max(10,340-y);
  artwork+=path('M'+x+' '+top+'q9 -3 19 0m7 0h8');
 }
 return artwork;
}
function paving(scene,top=274) {
 let artwork=rect(0,top,560,350-top,scene.palette.ground)+rect(0,top-6,560,9,'#e6b87e');
 for(let x=0;x<590;x+=44)artwork+=line(x,top+6,x-25,350);
 for(let y=top+20;y<350;y+=23)artwork+=line(0,y,560,y);
 for(let index=0;index<22;index++)artwork+=path('M'+(13+index*67%532)+' '+(top+12+index*17%(345-top))+'l7 -2');
 return artwork;
}
function stringLights(left,top,width,count=14) {
 let artwork=path('M'+left+' '+top+'q'+width/2+' 57 '+width+' 0');
 for(let index=0;index<=count;index++){
  const progress=index/count,x=left+width*progress,y=top+114*progress*(1-progress);
  artwork+=line(x,y,x,y+8)+circle(x,y+11,3.5,index%2?CREAM:'#f5cc7b');
 }
 return artwork;
}
function planter(x,y,scale=1) {
 return group(x,y,scale,rect(-18,0,36,19,'#cc9976',3)+path('M0 1V-26M0 -7Q-31 -30 -25 -11Q-15 2 0 -7M0 -10Q27 -32 25 -14Q17 -1 0 -10','#76a681')+circle(0,-27,5,'#e7a8a2')+circle(-24,-12,5,'#f4d38c')+circle(24,-15,5,'#e7a8a2'));
}
function bunting(left,top,count,colour) {
 let artwork=line(left,top,left+count*25,top+12);
 for(let index=0;index<count;index++){
  const x=left+index*25,y=top+index*12/count;
  artwork+=path('M'+x+' '+y+'l18 1 -9 18Z',index%2?CREAM:colour);
 }
 return artwork;
}
function harbour(scene) {
 let artwork=sky(scene)+water(scene,194)+paving(scene);
 artwork+=landmark('fish-market',streetHouse(47,119,157,149,'#f4ca86',scene.palette.accent,'FISH &amp; FIN')+awning(39,183,174,scene.palette.accent)+text(125,173,'HARBOUR',14));
 artwork+=landmark('lighthouse',group(462,112,1,path('M-20 125L-11 0H16L26 125Z',CREAM)+rect(-17,40,37,19,scene.palette.accent)+rect(-18,-6,37,19,'#5b9eaa',3)+path('M-24 -7L1 -27L25 -7Z',scene.palette.accent)+rect(-5,99,13,26,'#719d9b',4)));
 artwork+=landmark('sailboat',boat(329,233,'#e97558'))+stringLights(9,82,543);
 for(let index=0;index<8;index++){
  const x=57+index*18;
  artwork+=ellipse(x,225,7,4,index%2?'#a6c7b1':'#e6b882')+path('M'+x+' 222l4 -4m-4 9l4 4');
 }
 artwork+=rect(56,235,137,10,'#a77454',2)+rect(61,245,125,17,'#d29c67',2);
 for(let x=68;x<190;x+=23)artwork+=line(x,246,x,262);
 artwork+=planter(214,260,.5)+path('M13 248q13 -8 26 0m-23 6h16')+text(384,290,'QUAY 01',9);
 return artwork;
}
function bakery(scene) {
 let artwork=sky(scene)+rect(0,238,560,112,scene.palette.ground);
 artwork+=landmark('bakery-front',rect(25,86,214,191,'#f5d39a',5)+path('M17 86H248L231 65H34Z','#b58370')+rect(43,99,179,34,CREAM,3)+text(132,121,'BUTTERCUP',21)+rect(42,160,179,100,'#547f7a',7)+awning(34,151,195,scene.palette.accent)+line(130,178,130,260)+rect(50,234,163,9,'#c49261'));
 // A pastry window with individual loaves, icing and tray slats.
 for(let row=0;row<2;row++)for(let column=0;column<6;column++){
  const x=59+column*27,y=199+row*25;
  artwork+=ellipse(x,y,10,6,row?'#dfac6c':'#f4dab0')+path('M'+(x-4)+' '+(y-3)+'l2 5m4 -5l2 5');
 }
 artwork+=landmark('tea-terrace',rect(365,123,174,154,'#e9baa3',4)+rect(383,146,138,45,'#719c95',4)+awning(356,128,191,'#92b6aa')+text(451,182,'THE TEA ROOM',14)+windows(382,204,5,1,CREAM));
 artwork+=tree(293,158,.65)+group(303,248,1,ellipse(0,0,37,10,CREAM)+line(-26,6,-31,36)+line(26,6,31,36)+rect(-6,-18,12,16,'#e49c77',3));
 for(const x of [254,350])artwork+=rect(x-12,249,25,8,'#a5876b',2)+line(x-11,257,x-14,280)+line(x+10,257,x+13,280)+line(x-12,249,x-12,228)+line(x-12,228,x+12,228);
 artwork+=landmark('bread-sign',group(284,299,.8,rect(-29,-26,58,59,'#557e74',3)+text(0,-7,'FRESH',11,CREAM)+text(0,9,'AT 7',10,CREAM)+path('M-29 33L-34 38M29 33L34 38')))+bunting(253,76,11,'#e8a4ae');
 for(let index=0;index<22;index++)artwork+=path('M'+(index*73%546)+' '+(285+index%4*17)+'h22m-11 0v9');
 return artwork+planter(538,268,.7)+planter(16,264,.7);
}
function observatory(scene) {
 let artwork=sky(scene,{stars:true})+path('M0 234Q96 171 194 202Q346 161 560 231V350H0Z',scene.palette.ground);
 artwork+=landmark('observatory-dome',rect(216,157,213,110,'#d5c9c7',5)+path('M202 157A120 116 0 0 1 442 157Z','#7f9eae')+path('M315 42Q361 93 346 157M315 42Q277 90 288 157')+rect(197,154,250,14,CREAM,4)+windows(238,185,6,1,'#eddbab')+rect(296,219,50,48,'#65898e',16));
 artwork+=landmark('telescope-deck',group(116,217,1.1,path('M-40 -14L30 -52L43 -28L-26 10Z',CREAM)+rect(29,-54,16,29,'#a9bcb1',3)+line(-4,4,-34,55)+line(-4,4,29,55)+line(-4,4,-3,56)+circle(-4,4,8,'#d99878')));
 artwork+=path('M212 270H433L454 284H197Z','#c6b6a0')+rect(187,284,275,10,'#e5d1b0')+rect(175,294,299,10,'#dbc3a3');
 artwork+=landmark('star-chart',rect(32,117,120,73,'#637c8d',5)+text(91,133,'NIGHT ATLAS',9,CREAM));
 for(const [x,y] of [[51,159],[70,145],[90,171],[111,150],[133,160]])artwork+=circle(x,y,3,CREAM);
 artwork+=path('M51 159L70 145L90 171L111 150L133 160')+pine(501,225,.58)+stringLights(19,311,520,20);
 for(let index=0;index<27;index++)artwork+=ellipse(10+index*79%540,244+index*17%92,3+index%3,1.5,'#9ca690');
 return artwork;
}
function garden(scene) {
 let artwork=sky(scene)+rect(0,225,560,125,scene.palette.ground);
 artwork+=landmark('greenhouse',rect(38,128,181,134,'#9dcab4',3)+path('M25 128L127 62L233 128Z',CREAM)+path('M49 128L128 74L211 128M128 63V262M38 167H219M38 207H219M77 99V262M179 97V262')+rect(114,210,28,52,'#6ca493',3));
 artwork+=landmark('rose-arch',path('M316 256V151A81 81 0 0 1 478 151V256H463V151A66 66 0 0 0 331 151V256Z','#8da88c')+path('M316 171H331M316 198H331M316 224H331M463 171H478M463 198H478M463 224H478'));
 for(let index=0;index<15;index++){
  const angle=Math.PI+index*Math.PI/14,x=397+Math.cos(angle)*75,y=150+Math.sin(angle)*76;
  artwork+=circle(x,y,7,index%2?'#e5b4ad':'#f4d594')+circle(x,y,2,CREAM);
 }
 artwork+=landmark('garden-beds',ellipse(277,303,62,23,'#ac9571')+ellipse(461,300,70,25,'#ac9571'));
 for(let index=0;index<24;index++)artwork+=planter(236+index%6*17,289+Math.floor(index/6)*9,.3);
 for(let index=0;index<18;index++)artwork+=group(418+index%6*18,287+Math.floor(index/6)*12,.35,paintProp({kind:'plant',colour:index%2?'#eab5a5':'#f5d78f'}));
 artwork+=tree(18,189,.6)+rect(241,170,51,57,CREAM,3)+text(266,187,'SEEDS',11)+text(266,205,'&amp; STEMS',9)+bunting(228,76,12,scene.palette.accent);
 for(let index=0;index<14;index++)artwork+=ellipse(16+index*39,328+index%2*10,6,2,'#b8ab84');
 return artwork;
}
function train(scene) {
 let artwork=sky(scene)+rect(0,129,560,130,'#c1c6ad');
 artwork+=landmark('station-canopy',path('M18 37H541L554 62H6Z','#668d85')+rect(14,63,534,12,CREAM,3)+path('M28 75V264M530 75V264M28 115L73 75M530 115L484 75')+rect(243,79,74,23,CREAM,3)+text(280,96,'PLATFORM 7',11)+line(279,102,279,111)+clock(279,133,23));
 for(let x=59;x<525;x+=38)artwork+=path('M'+x+' 63l19 -23 19 23');
 artwork+=landmark('train-carriage',rect(49,165,462,97,'#549a91',11)+rect(41,155,477,15,'#3f6a68',6)+rect(49,227,462,12,scene.palette.accent)+rect(200,174,44,86,'#477e77',4)+windows(65,181,5,1,CREAM)+windows(267,181,8,1,CREAM)+rect(215,184,14,32,'#bed8c6',3)+circle(234,226,2,CREAM)+text(379,252,'TWIN HARBOUR RAIL',10,CREAM));
 for(const x of [103,166,386,450])artwork+=circle(x,264,17,'#436264')+circle(x,264,8,CREAM);
 artwork+=landmark('platform-edge',rect(0,274,560,76,scene.palette.ground)+rect(0,274,560,11,CREAM));
 for(let x=8;x<555;x+=19)artwork+=rect(x,278,9,2,'#c29e70');
 for(let x=0;x<570;x+=56)artwork+=line(x,292,x-18,350);
 artwork+=rect(401,79,102,47,'#527b74',4)+text(452,94,'DEPARTURES',9,CREAM)+text(452,108,'09:15 · COAST',8,CREAM)+text(452,119,'10:40 · HILL',8,CREAM);
 for(const [x,y,scale] of [[170,308,.65],[211,314,.5],[75,314,.55]])artwork+=group(x,y,scale,paintProp({kind:'suitcase',colour:'#c4936b'}));
 artwork+=rect(330,303,108,8,'#ac8564',3)+path('M335 311L330 332M431 311L437 332M337 303V289H431V303')+text(283,344,'MIND THE GAP',10);
 return artwork;
}
function pier(scene) {
 let artwork=sky(scene)+water(scene,158)+path('M0 227Q91 191 181 238L234 350H0Z',scene.palette.ground)+path('M438 284Q490 260 560 273V350H417Z',scene.palette.ground);
 artwork+=landmark('receding-pier',path('M263 129H306L413 350H156Z','#c79c70'));
 for(let index=0;index<16;index++){
  const y=140+index*13,spread=(y-129)*.48;
  artwork+=line(263-spread,y,306+spread,y);
 }
 artwork+=path('M271 130L232 350M296 130L339 350');
 for(const side of [-1,1])for(let index=0;index<6;index++){
  const y=154+index*35,x=284+side*(28+index*17);
  artwork+=rect(x-3,y-37,6,43,'#e6c293',2)+circle(x,y-39,4,CREAM);
  if(index<5)artwork+=line(x,y-30,x+side*17,y+5);
 }
 artwork+=landmark('beach-umbrella',group(79,218,1,path('M-61 0Q0 -78 61 0Z',scene.palette.accent)+path('M-31 0Q0 -78 31 0Z',CREAM)+line(0,0,0,76)));
 artwork+=group(458,264,.65,path('M-60 0Q0 -75 60 0Z','#e7c67d')+path('M-30 0Q0 -75 30 0Z',CREAM)+line(0,0,0,86));
 artwork+=landmark('lifebuoy',circle(376,245,22,CREAM)+circle(376,245,11,scene.palette.water)+path('M360 229L368 237M384 253L392 261M360 261L368 253M384 237L392 229'));
 artwork+=boat(483,200,'#e9b989',.39)+text(286,158,'PIER',11)+group(40,315,.7,path('M-24 -11L12 -3L27 23L-10 15Z',CREAM)+path('M-24 -11L-31 23M27 23L32 35M12 -3L10 -24M-17 19L-21 30'));
 for(let index=0;index<26;index++)artwork+=ellipse(12+index*43%166,245+index*17%95,2+index%3,1.5,'#c4ad7c');
 return artwork;
}
function library(scene) {
 let artwork=rect(0,0,560,350,scene.palette.sky)+rect(0,253,560,97,scene.palette.ground)+rect(0,12,560,16,'#c59975')+rect(9,28,542,8,CREAM);
 artwork+=landmark('reading-window',path('M220 161V89A60 60 0 0 1 340 89V161Z','#a0c4bc')+path('M280 31V161M220 94H340M237 48L323 143M323 48L237 143')+rect(212,160,136,9,CREAM,3));
 let shelves='';
 for(const left of [24,127,354,457]){
  shelves+=rect(left,46,80,216,'#a17d61',3);
  for(let row=0;row<5;row++){
   shelves+=rect(left+6,57+row*39,68,32,'#6d7565',2)+rect(left+2,89+row*39,76,5,'#d1ad7d');
   for(let spine=0;spine<7;spine++){
    const x=left+9+spine*9,y=64+row*39-spine%3*3,height=25+spine%3*3;
    shelves+=rect(x,y,7,height,['#c99075','#8eae9f','#d7bd7d','#a4acbc'][(spine+row)%4],1)+line(x+2,y+4,x+5,y+4)+line(x+2,y+height-5,x+5,y+height-5);
   }
  }
  shelves+=text(left+40,255,['A—F','G—L','M—R','S—Z'][[24,127,354,457].indexOf(left)],8,CREAM);
 }
 artwork+=landmark('tall-bookshelves',shelves);
 artwork+=landmark('library-ladder',path('M164 259L194 93M185 259L215 93'));
 for(let rung=0;rung<10;rung++)artwork+=line(169+rung*2.8,241-rung*15,189+rung*2.8,241-rung*15);
 artwork+=landmark('reading-desk',ellipse(315,241,126,18,'#e7c794')+path('M210 248L202 288M388 248L397 288')+rect(243,232,42,5,CREAM,2)+path('M264 233V219M244 231Q253 218 264 222Q277 214 285 230',CREAM));
 artwork+=landmark('globe',circle(242,194,21,'#8bb7af')+path('M230 180Q248 180 241 191L254 198L247 212M225 198L236 196M237 174Q265 191 239 215')+path('M217 180Q207 216 245 221M239 218V229M224 231H254'));
 artwork+=landmark('reading-lamps',group(347,218,.72,paintProp({kind:'lamp',colour:'#719f87'})));
 artwork+=landmark('woven-rug',path('M156 296H413L453 342H119Z','#b78375')+path('M167 302H404L431 334H137Z',CREAM));
 for(let index=0;index<16;index++)artwork+=path('M'+(148+index*18)+' 329l8 -11 8 11');
 artwork+=text(280,19,'THE READING ROOM',13)+planter(36,293,.7)+planter(518,294,.7)+rect(42,281,74,7,'#b58d67',3);
 return artwork;
}
function farm(scene) {
 let artwork=sky(scene)+path('M0 167Q139 99 284 176Q434 124 560 177V350H0Z',scene.palette.water)+rect(0,265,560,85,scene.palette.ground);
 artwork+=landmark('red-barn',path('M29 146L62 92L139 64L215 94L246 146Z','#896f61')+path('M43 146V264H231V146L205 101L140 77L74 105Z','#ce8268')+rect(81,175,116,89,'#986d5b',2)+path('M85 180L194 261M194 180L85 261M139 177V264')+rect(112,116,55,36,CREAM,3)+path('M139 117V152M113 134H165'));
 for(let x=52;x<230;x+=15)artwork+=line(x,156,x,169);
 artwork+=landmark('orchard',tree(479,155,.9)+tree(378,167,.75));
 for(const [x,y] of [[462,114],[488,145],[505,128],[376,139],[355,151],[392,151]])artwork+=circle(x,y,5,'#d18b67');
 artwork+=landmark('split-rail-fence',path('M249 232H557V243H249Z','#d7bc8c'));
 for(let x=256;x<560;x+=41)artwork+=rect(x,212,8,62,'#e2c995',2)+path('M'+x+' 214l4 -6 4 6');
 artwork+=landmark('hay-bales',rect(250,250,64,36,'#dcba71',9)+ellipse(268,268,17,18,'#efcc7c')+ellipse(268,268,10,12,'none')+line(293,253,293,283)+rect(276,225,49,26,'#e4c580',6));
 artwork+=landmark('farm-animals',group(413,280,1,ellipse(0,0,24,16,CREAM)+circle(25,-9,12,'#cfb99a')+path('M26 -19L32 -28L36 -14Z',CREAM)+path('M-14 11V28M9 14V28')+circle(29,-11,2,INK))+group(354,310,.7,ellipse(0,0,13,10,CREAM)+circle(10,-9,7,CREAM)+path('M16 -9L24 -5L16 -3Z','#dfad6a')+path('M-5 8V16M5 8V16')));
 for(let index=0;index<35;index++)artwork+=path('M'+(12+index*59%537)+' '+(289+index*19%54)+'l-3 -7m3 7l4 -5');
 return artwork+text(139,162,'APPLEWOOD',11,CREAM);
}
function carnival(scene) {
 let artwork=sky(scene,{stars:true})+rect(0,256,560,94,scene.palette.ground);
 let wheel=circle(383,151,104,'none')+circle(383,151,93,'none')+circle(383,151,11,CREAM);
 for(let index=0;index<12;index++){
  const angle=index*Math.PI/6,x=383+Math.cos(angle)*104,y=151+Math.sin(angle)*104;
  wheel+=line(383,151,x,y)+line(x,y,x,y+7)+rect(x-11,y+7,22,19,index%2?'#d6b3c0':'#efc98c',5)+rect(x-6,y+10,12,6,'#6e82a0',2)+circle(x,y,3,CREAM);
 }
 artwork+=landmark('ferris-wheel',wheel+path('M383 151L329 284H344L383 173L423 284H438Z','#8b96a9'));
 artwork+=landmark('striped-tent',path('M18 206L118 106L219 206Z',scene.palette.accent)+path('M53 206L118 106L84 206ZM118 106L153 206H183Z',CREAM)+rect(30,206,177,74,'#d5acb4')+path('M81 280V237Q118 201 155 237V280Z','#796f91')+awning(25,201,187,scene.palette.accent)+text(118,198,'MOON FAIR',12));
 artwork+=landmark('ticket-booth',rect(233,245,67,58,'#a8b4ad',4)+path('M225 245L266 223L307 245Z',CREAM)+rect(242,255,49,25,'#5f7589',3)+text(267,271,'TICKETS',9,CREAM)+rect(230,282,73,8,'#e4bb8e'));
 artwork+=stringLights(6,37,544,21)+stringLights(16,88,250,12)+bunting(340,309,8,'#dba99b');
 for(let index=0;index<27;index++)artwork+=circle(18+index*59%530,300+index*17%40,2,index%2?CREAM:'#e5c19f');
 return artwork+planter(24,308,.6)+planter(517,315,.6);
}
function canal(scene) {
 let artwork=sky(scene)+water(scene,143);
 artwork+=landmark('diagonal-banks',path('M0 136L176 165L253 350H0Z',scene.palette.ground)+path('M390 143H560V350H522L344 193Z','#d2ae99'));
 artwork+=landmark('canal-houses',streetHouse(16,77,86,142,'#d8ab8a','#9f8392','POST')+streetHouse(107,106,81,128,'#d4b7a2','#8b9d9a','TEA')+streetHouse(398,82,74,131,'#e7c99e','#ab8d96','INN')+streetHouse(478,113,77,139,'#bdafa5','#8b7e88','INK'));
 artwork+=landmark('arched-bridge',path('M168 242Q263 124 365 232L355 251Q270 161 181 260Z','#e8c9ac')+path('M168 241Q266 144 365 232M179 235L184 249M207 212L213 226M240 194L245 209M278 191L279 207M315 204L312 218M346 224L340 236'));
 artwork+=landmark('canal-boat',group(338,277,.85,path('M-63 -10H70L55 17Q-2 35 -52 14Z','#bd827d')+rect(-29,-33,65,24,'#e4caa7',4)+windows(-24,-28,2,1,'#91b9b5')+path('M-35 -34H40M-18 -34V-47M-18 -47H15')+circle(-39,4,5,CREAM)+circle(42,4,5,CREAM)));
 for(let index=0;index<13;index++){
  const x=16+index*14,y=251+index*6;
  artwork+=line(x,y,x,y-21)+circle(x,y-23,3,CREAM);
  if(index<12)artwork+=line(x,y-16,x+14,y-10);
 }
 artwork+=planter(44,243,.6)+planter(464,230,.6)+planter(493,251,.5)+text(80,330,'CANAL WALK',9)+stringLights(367,59,181,8);
 for(let index=0;index<25;index++)artwork+=path('M'+(8+index*59%184)+' '+(277+index*17%64)+'h11m-5 0v6');
 return artwork;
}
function lodge(scene) {
 let artwork=sky(scene)+landmark('mountain-range',path('M0 219L126 41L212 163L319 13L485 208L560 129V350H0Z','#8eacb2')+path('M83 101L126 41L169 102L136 88L123 104L112 83Z',CREAM)+path('M257 94L319 13L381 92L341 73L319 89L295 64Z',CREAM))+path('M0 268Q155 210 290 263Q441 229 560 266V350H0Z',scene.palette.ground);
 artwork+=landmark('alpine-chalet',rect(141,169,298,112,'#c49b76',4)+path('M113 175L285 68L460 175Z','#85796d')+path('M127 168L285 78L446 168L285 94Z',CREAM)+rect(247,167,77,114,'#a67e61')+path('M247 169L285 130L324 169Z',CREAM)+rect(268,217,35,64,'#587c73',4)+windows(160,191,3,2,CREAM)+windows(346,191,3,2,CREAM));
 for(let y=180;y<280;y+=12)artwork+=path('M145 '+y+'H240M329 '+y+'H435');
 artwork+=landmark('chalet-balcony',rect(143,245,294,7,'#dfbd8f')+rect(137,272,306,9,'#dfbd8f'));
 for(let x=149;x<440;x+=16)artwork+=line(x,250,x,272);
 artwork+=pine(62,218,1.1)+pine(501,223,1)+pine(535,187,.6)+pine(27,272,.5)+rect(250,290,73,10,'#dfc3a2')+rect(239,300,94,10,'#ead4b6');
 artwork+=landmark('wood-store',rect(78,278,66,47,'#9b8167',3));
 for(let row=0;row<3;row++)for(let column=0;column<4;column++)artwork+=circle(88+column*15,287+row*14,6,'#e1c29a')+circle(88+column*15,287+row*14,2,'#b88f69');
 artwork+=text(286,204,'MOUNTAIN POST',9,CREAM)+path('M357 312l50 -5m-40 13l50 -5M382 300L391 326M400 299L408 324');
 for(let index=0;index<25;index++)artwork+=ellipse(11+index*71%540,287+index*17%53,3,1.5,CREAM);
 return artwork;
}
function clocktower(scene) {
 let artwork=sky(scene)+rect(0,231,560,119,scene.palette.ground);
 artwork+=landmark('town-arcades',rect(14,166,163,96,'#b7b2a0',3)+rect(377,153,167,109,'#d1b498',3)+rect(5,158,180,13,CREAM,3)+rect(370,145,180,13,CREAM,3));
 for(const x of [30,75,120,393,438,483])artwork+=path('M'+x+' 253v-42a17 17 0 0 1 34 0v42Z','#7d9c94')+path('M'+(x+17)+' 200v53')+rect(x,177,34,9,CREAM,2);
 artwork+=landmark('central-clocktower',rect(218,91,123,192,'#cfb99b',4)+path('M207 93L242 55H318L352 93Z','#8e8c86')+rect(244,26,72,36,'#c3b297',3)+path('M233 26L280 2L327 26Z','#858980')+rect(210,95,139,11,CREAM,3)+clock(280,145,33)+rect(209,186,142,10,CREAM,2)+windows(234,208,4,1,'#718f88')+path('M263 282V257A17 17 0 0 1 297 257V282Z','#6d8a81')+rect(209,281,141,12,CREAM,3));
 artwork+=landmark('square-fountain',ellipse(124,307,61,20,'#b29f87')+ellipse(124,298,51,16,'#91b7af')+rect(118,258,12,41,'#dbcaac',4)+ellipse(124,257,32,8,CREAM)+path('M99 287Q90 258 114 259M134 259Q156 255 151 288'));
 artwork+=landmark('bicycle-rack',group(439,298,1,circle(-27,8,20,'none')+circle(29,8,20,'none')+path('M-27 8L-7 -18L8 8H-27L-14 -8H23L29 8M8 8L23 -24H32M-14 -19H-1')));
 for(let row=0;row<4;row++)for(let column=0;column<15;column++)artwork+=path('M'+(column*39-row*7)+' '+(283+row*19)+'h27m-13 0v9');
 artwork+=text(94,188,'ATELIER',10,CREAM)+text(464,174,'OLD TOWN',10,CREAM)+planter(361,286,.7)+planter(31,280,.6)+stringLights(5,110,189,8)+stringLights(364,95,190,8);
 return artwork;
}
const compositions={harbour,bakery,observatory,garden,train,pier,library,farm,carnival,canal,lodge,clocktower};
export function paintScene(scene,objects) {
 const body=objects.filter(object=>object.visible).map(object=>object.kind==='backdrop'?compositions[scene.theme](scene):group(object.x,object.y,object.scale,paintProp(object))).join('');
 return svgElement('svg',{preserveAspectRatio:'none',viewBox:'0 0 560 350',role:'img','aria-label':scene.name+' illustrated puzzle',fill:'none',stroke:INK,'stroke-width':2.2,'stroke-linejoin':'round','stroke-linecap':'round'},body);
}
