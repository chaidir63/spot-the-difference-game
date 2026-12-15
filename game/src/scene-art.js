// Small, hand-drawn vector painters. Every panel uses these exact same functions.
const ink='#294e54', cream='#fff0c9';
function e(tag,attrs={},body=''){return '<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+body+'</'+tag+'>';}
const rect=(x,y,w,h,fill,rx=0)=>e('rect',{x,y,width:w,height:h,rx,fill});
const circle=(cx,cy,r,fill)=>e('circle',{cx,cy,r,fill});
const path=(d,fill='none')=>e('path',{d,fill});
const line=(x1,y1,x2,y2)=>e('line',{x1,y1,x2,y2});
const text=(x,y,label,size=13,fill=ink)=>e('text',{x,y,fill,'font-size':size,'font-weight':800,'text-anchor':'middle',stroke:'none','font-family':'Trebuchet MS, sans-serif'},label);
const group=(x,y,s,body)=>e('g',{transform:'translate('+x+' '+y+') scale('+s+')'},body);
function windows(x,y,cols,rows,colour='#6badae'){
 let out='';for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){const a=x+col*28,b=y+row*33;out+=rect(a,b,18,23,colour,3)+line(a+9,b,a+9,b+23)+line(a,b+11,a+18,b+11);}
 return out;
}
function awning(x,y,width,colour){let out='';for(let i=0;i<8;i++)out+=rect(x+i*width/8,y,width/8,24,i%2?cream:colour,3);return out+line(x,y+24,x+width,y+24);}
function house(x,y,width,height,colour,roof,label){
 return group(x,y,1,rect(0,0,width,height,colour,5)+path('M-8 2 L'+width/2+' -39 L'+(width+8)+' 2Z',roof)+rect(width-32,-32,16,23,colour,2)+windows(17,18,Math.max(2,Math.floor((width-20)/28)),2)+rect(width*.4,height-51,29,51,'#547e7c',4)+circle(width*.4+21,height-25,2,cream)+(label?rect(10,height-64,width-20,23,cream,4)+text(width/2,height-48,label,12):''));
}
function stall(x,y,colour,label){return group(x,y,1,rect(0,0,142,95,'#ebc98c',4)+rect(11,29,120,51,'#456f6a',3)+awning(-9,-9,160,colour)+rect(-5,78,152,23,'#d79c68',3)+text(71,95,label,12)+line(9,14,9,101)+line(133,14,133,101));}
function boat(x,y,colour,scale=1){return group(x,y,scale,path('M-72 2 L76 2 L56 27 Q-3 44 -57 23Z',colour)+line(-56,10,59,10)+line(4,1,4,-113)+path('M-3 -109 L-62 -9 L-3 -9Z',cream)+path('M12 -98 L57 -13 L12 -13Z','#ef9b71')+circle(34,15,5,cream)+circle(-25,15,5,cream)+path('M-81 38 Q-58 31 -34 38 M-1 43 Q28 35 73 41'));}
function tree(x,y,s=1){return group(x,y,s,rect(-6,-8,12,64,'#b58558',4)+circle(-20,-18,28,'#5f9f79')+circle(17,-23,32,'#73b288')+circle(-2,-49,28,'#8ac28c')+path('M0 40V-14M0 13L-19 -3M0 4L19 -15'));}
function clock(x,y,r){return circle(x,y,r,cream)+circle(x,y,r-5,'#f4d28c')+line(x,y,x,y-r*.6)+line(x,y,x+r*.5,y)+circle(x,y,2,ink);}
function skyDetails(scene){
 let s=circle(492,42,25,scene.chapter===2?'#f9deaa':'#fff1b2');
 for(const [x,y,k] of [[106,43,1],[264,37,.7],[435,89,.6]])s+=group(x,y,k,path('M-38 10 Q-48 -7 -28 -11 Q-23 -32 -2 -22 Q17 -31 26 -10 Q51 -7 37 11Z',scene.chapter===2?'#dbccce':'#eaf5e0'));
 s+=path('M0 172 Q60 120 117 161 Q193 107 257 166 Q326 125 395 168 Q463 126 560 165 L560 240H0Z',scene.palette.water);
 return s;
}
function quay(scene){let out=rect(0,274,560,76,scene.palette.ground)+rect(0,268,560,12,'#e6b87e');
 for(let x=0;x<580;x+=49)out+=line(x,282,x-18,350);
 for(let y=297;y<350;y+=25)out+=line(0,y,560,y);
 for(let x=10;x<560;x+=43)out+=circle(x,277,1.5,'#ad895f');return out;
}
function backdrop(scene){
 const {sky,water,ground,accent}=scene.palette, t=scene.theme;
 let out=rect(0,0,560,350,sky)+skyDetails(scene)+rect(0,199,560,76,water);
 for(let i=0;i<18;i++){let x=(i*83)%550,y=213+(i%4)*15;out+=path('M'+x+' '+y+'h'+(12+i%3*6));}
 if(t==='harbour')out+=house(47,119,157,149,'#f4ca86',accent,'FISH & FIN')+awning(39,183,174,accent)+boat(329,233,'#e97558')+group(462,112,1,path('M-20 125L-11 0H16L26 125Z',cream)+rect(-17,40,37,19,accent)+rect(-18,-6,37,19,'#5b9eaa',3)+path('M-24 -7L1 -27L25 -7Z',accent)+rect(-5,99,13,26,'#719d9b',4))+text(128,174,'HARBOUR',15);
 if(t==='bakery')out+=house(43,118,167,151,'#f6d194',accent,'BUTTERCUP')+awning(34,185,184,accent)+house(386,160,130,109,'#f2c1a4','#89b5b0','TEA ROOM')+tree(295,191,.7)+group(313,247,1,rect(-33,-13,65,10,cream,5)+line(-22,-3,-26,23)+line(22,-3,26,23)+circle(0,-22,9,'#e89d68'));
 if(t==='observatory')out+=house(43,161,165,108,'#dbc4ab',accent,'STAR POST')+group(366,165,1,rect(-70,0,140,100,'#c1b6ce',5)+path('M-79 0A79 76 0 0 1 79 0Z','#719bad')+path('M-6 -76Q21 -37 18 0')+windows(-51,23,4,2)+rect(-14,65,29,35,cream,4))+tree(517,225,.65)+group(280,225,.8,path('M-29 2L23 -29L34 -11L-18 21Z',cream)+line(0,7,-16,53)+line(0,7,21,53));
 if(t==='garden')out+=tree(76,184,1.25)+tree(481,182,1.1)+group(169,158,1,rect(-32,0,146,109,'#a4d2bb',5)+path('M-46 0L41 -57L128 0Z',cream)+line(42,-56,42,109)+line(-14,-20,-14,109)+line(97,-20,97,109)+line(-32,39,114,39)+rect(31,60,23,49,'#6ea99a',3))+stall(325,173,accent,'GARDEN FAIR');
 if(t==='train')out+=house(42,134,173,133,'#e5c994','#9ca995','TWIN HARBOUR')+clock(130,165,20)+group(377,211,1,rect(-120,-38,244,90,'#529e96',12)+rect(-115,-48,230,18,'#3f6a68',6)+windows(-98,-19,7,1,cream)+rect(-114,19,226,8,accent)+circle(-70,52,19,'#36535a')+circle(65,52,19,'#36535a')+circle(-70,52,8,cream)+circle(65,52,8,cream))+rect(241,266,319,5,'#4b6461');
 if(t==='pier')out+=stall(45,168,accent,'SCOOPS & SMILES')+group(313,180,1,rect(-10,0,20,91,'#a88763',3)+rect(-58,-23,116,22,cream,5)+text(0,-7,'THE PIER',13)+line(3,-1,3,-65)+path('M7 -65L59 -36H7Z',accent))+boat(443,234,'#f7c46c',.72)+group(420,158,.9,path('M-60 0Q0 -75 60 0Z',accent)+path('M-30 0Q0 -75 30 0Z',cream)+line(0,0,0,100));
 if(t==='library'){
 out=rect(0,0,560,350,sky)+rect(0,246,560,104,ground);
 for(const x of [40,221,402]){out+=rect(x,56,126,205,'#b78d6d',5)+path('M'+(x-7)+' 57L'+(x+63)+' 21L'+(x+133)+' 57Z',accent);for(let row=0;row<4;row++){out+=rect(x+8,74+row*45,110,34,'#776e60',2);for(let b=0;b<7;b++)out+=rect(x+11+b*15,81+row*45-(b%3)*3,11,26+(b%3)*3,[accent,'#d6bb82','#7caa9d'][b%3],1);}}
 out+=rect(197,216,167,15,cream,5)+line(218,230,213,276)+line(342,230,347,276)+text(280,39,'THE READING ROOM',17);
 }
 if(t==='farm')out+=house(51,137,157,131,'#d47862','#aa6959','APPLEWOOD')+rect(87,209,85,59,'#a86354',3)+path('M90 213L169 264M169 213L90 264')+tree(465,187,1.25)+tree(298,216,.8)+group(364,253,1,circle(0,0,24,cream)+circle(24,-11,14,cream)+path('M28 -25L34 -38L40 -22Z',cream)+line(-14,17,-14,30)+line(10,20,10,30)+circle(28,-13,2,ink));
 if(t==='carnival'){
 out+=group(395,161,1,circle(0,0,87,'none')+circle(0,0,13,cream)+path('M0 -86V86M-86 0H86M-61 -61L61 61M61 -61L-61 61')+path('M0 0L-45 109H45Z','#a6a7bd'));
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=395+Math.cos(a)*87,y=161+Math.sin(a)*87;out+=rect(x-13,y-6,26,24,i%2?accent:'#efc5ad',6);}
 out+=group(107,179,1,path('M-83 11L0 -73L83 11Z',accent)+path('M-31 11L0 -73L31 11Z',cream)+rect(-75,11,150,78,'#dcb1b6',3)+path('M-26 89V35Q0 0 26 35V89Z','#736486')+text(0,8,'MOON FAIR',12));
 }
 if(t==='canal')out+=house(38,112,114,156,'#d8a17e','#9e7e86','POST')+house(158,143,99,125,'#cfb7a4','#8b9d9a','TEA')+house(421,142,103,126,'#e7c99e','#ab8d96','INN')+boat(341,236,'#c47771',.85)+path('M260 270Q328 184 412 270L411 280Q333 216 265 283Z','#e7c7ac');
 if(t==='lodge')out+=path('M157 175L275 29L404 175Z','#94abae')+path('M222 93L275 29L330 96L289 79L271 97L253 76Z',cream)+house(44,153,173,116,'#b68e72','#846f68','MOUNTAIN POST')+house(343,156,158,113,'#c79f7e','#7c8781','LODGE')+tree(296,215,.87)+tree(532,190,1.1);
 if(t==='clocktower')out+=house(43,146,158,122,'#d4b997','#a99b91','OLD TOWN')+house(213,183,107,85,'#c0b39d','#9c8e82','ATELIER')+group(421,102,1,rect(-33,0,66,166,'#cfb99b',4)+path('M-43 0L0 -56L43 0Z','#8e8c86')+clock(0,39,26)+windows(-24,88,2,2)+rect(-12,136,24,30,'#81918a',7))+tree(517,223,.6);
 out+=quay(scene);
 // Ropes, lights, paving, painted trim, and other identical details reward studying.
 out+=path('M9 82Q249 156 552 81');
 for(let i=0;i<15;i++){const x=22+i*37,y=87+Math.sin(i/14*Math.PI)*32;out+=line(x,y,x,y+10)+circle(x,y+13,4,i%2?cream:'#f9ce7d');}
 for(let i=0;i<10;i++)out+=path('M'+(17+i*57)+' 333l10 -3m-2 7l14 -2');
 return out;
}
function symbol(name,c=ink){
 const shapes={star:path('M0 -12L4 -4L13 -3L6 3L8 12L0 7L-8 12L-6 3L-13 -3L-4 -4Z',c),moon:path('M5 -12A13 13 0 1 0 11 9A12 12 0 0 1 5 -12Z',c),fish:path('M-14 0Q0 -18 12 0Q0 16 -14 0ZM12 0L21 -9V9Z',c)+circle(-4,-2,2,cream),heart:path('M0 12Q-23 -4 -10 -12Q-2 -16 0 -7Q9 -20 16 -9Q22 1 0 12Z',c),flower:circle(-7,-5,6,c)+circle(7,-5,6,c)+circle(-6,7,6,c)+circle(7,7,6,c)+circle(0,0,5,cream),clock:clock(0,0,12),book:rect(-12,-10,24,21,c,2)+line(0,-10,0,11),apple:circle(-5,2,9,c)+circle(5,2,9,c)+path('M0 -7L4 -15'),pine:path('M0 -14L-11 1H-6L-14 12H14L6 1H11Z',c),shell:path('M-14 5Q-20 -16 0 -13Q20 -16 14 5L4 13H-4Z',c)+line(0,-11,0,10)};
 return shapes[name]||shapes.star;
}
function propArt(o){const c=o.colour;
 switch(o.kind){
 case 'flag':return line(0,-24,0,29)+path('M2 -23L34 -15L2 -4Z',c)+circle(0,-27,3,cream);
 case 'sign':return line(0,-31,0,-20)+rect(-25,-20,50,40,c,6)+symbol(o.symbol);
 case 'lantern':return path('M0 -26V-18M-13 -13L0 -20L13 -13Z',ink)+rect(-12,-12,24,30,c,6)+line(0,-10,0,16)+rect(-14,17,28,5,ink,2)+line(-15,-14,15,-14);
 case 'bird':return path('M-22 1Q-7 -17 0 0Q13 -17 24 -2Q12 -3 1 9Q-10 -1 -22 1Z',c)+path('M-3 4L6 4L4 9Z','#e3a358');
 case 'bucket':return path('M-15 -9Q-18 -29 0 -28Q18 -29 15 -9')+path('M-19 -10H19L14 19H-14Z',c)+path('M-17 -3H17');
 case 'plant':{let out=path('M0 6V-25M0 -4Q-30 -29 -22 -8Q-11 5 0 -4M0 -9Q27 -40 23 -15Q13 -1 0 -9','#69a783')+path('M-15 3H15L10 24H-10Z','#cf8c67');for(const [x,y]of [[0,-26],[-22,-9],[23,-15]])out+=circle(x-4,y,6,c)+circle(x+4,y,6,c)+circle(x,y-5,6,c)+circle(x,y+4,6,c)+circle(x,y,3,'#ffe39e');return out;}
 case 'crate':return rect(-25,-21,50,42,c,3)+path('M-23 -18L23 18M23 -18L-23 18')+line(-25,-7,25,-7)+line(-25,8,25,8);
 case 'basket':return path('M-20 -5Q-22 -30 0 -31Q22 -30 20 -5')+circle(-13,-6,10,'#e79556')+circle(1,-11,11,'#e9b354')+circle(15,-4,9,'#db7d53')+path('M-27 -4H27L20 22H-20Z',c)+path('M-23 5H23M-20 14H20M-10 -3V21M2 -3V21M14 -3V21');
 case 'bread':return path('M-28 12Q-35 -16 -15 -19Q-8 -31 5 -20Q25 -29 31 -6L27 16Z',c)+path('M-17 -10L-11 3M-2 -12L4 1M14 -10L19 1');
 case 'telescope':return path('M-27 -9L19 -28L27 -8L-18 9Z',c)+line(0,1,-20,25)+line(0,1,16,25)+rect(17,-30,10,25,cream,2);
 case 'watering':return rect(-19,-12,33,31,c,6)+path('M-19 -6Q-37 -16 -33 4Q-29 13 -19 8M14 -4L32 -20L37 -15L14 14',c)+line(-3,-12,-3,-19);
 case 'suitcase':return rect(-24,-16,48,37,c,5)+path('M-9 -17V-25H9V-17')+line(-12,-16,-12,21)+line(12,-16,12,21)+rect(-5,-5,10,7,cream,1);
 case 'icecream':return path('M-17 -1L0 29L17 -1Z',c)+circle(-10,-7,11,'#f3b2b6')+circle(10,-7,11,'#f3b2b6')+circle(0,-19,12,cream)+path('M-9 7L5 17M8 6L-4 19');
 case 'books':return rect(-26,10,52,12,c,2)+rect(-20,-3,45,12,'#88b3a4',2)+rect(-25,-16,47,12,c,2)+line(-16,-13,-16,-6)+line(17,12,17,19);
 case 'balloons':return line(-12,-1,0,28)+line(12,0,0,28)+line(0,-21,0,28)+e('ellipse',{cx:-14,cy:-13,rx:12,ry:16,fill:c})+e('ellipse',{cx:13,cy:-15,rx:12,ry:16,fill:'#edd28c'})+e('ellipse',{cx:0,cy:-30,rx:12,ry:16,fill:c});
 case 'wood':return rect(-24,-9,48,27,c,7)+circle(-14,5,11,'#e6c392')+circle(-14,5,5,c)+line(-2,-2,20,-2)+line(-2,9,20,9);
 case 'rope':return e('ellipse',{cx:0,cy:0,rx:24,ry:9,fill:'none'})+e('ellipse',{cx:0,cy:-4,rx:19,ry:7,fill:'none'})+path('M20 0Q35 4 32 16');
 case 'bollard':return rect(-10,-14,20,29,c,4)+rect(-18,-17,36,9,c,4)+path('M-11 -3Q2 -9 12 -2',cream);
 default:return '';
 }
}
export function paintScene(scene,objects){
 return '<svg preserveAspectRatio="none" viewBox="0 0 560 350" role="img" aria-label="'+scene.name+' illustrated puzzle" fill="none" stroke="'+ink+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+objects.filter(o=>o.visible).map(o=>o.kind==='backdrop'?backdrop(scene):group(o.x,o.y,o.scale,propArt(o))).join('')+'</svg>';
}
