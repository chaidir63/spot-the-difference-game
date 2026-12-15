// Reusable objects, painted identically in both panels before declared mutations.
import { INK,CREAM,svgElement,rect,circle,path,line,clock } from './svg-primitives.js';
function paintSymbol(name,colour=INK){
 const shapes={star:path('M0 -12L4 -4L13 -3L6 3L8 12L0 7L-8 12L-6 3L-13 -3L-4 -4Z',colour),moon:path('M5 -12A13 13 0 1 0 11 9A12 12 0 0 1 5 -12Z',colour),fish:path('M-14 0Q0 -18 12 0Q0 16 -14 0ZM12 0L21 -9V9Z',colour)+circle(-4,-2,2,CREAM),heart:path('M0 12Q-23 -4 -10 -12Q-2 -16 0 -7Q9 -20 16 -9Q22 1 0 12Z',colour),flower:circle(-7,-5,6,colour)+circle(7,-5,6,colour)+circle(-6,7,6,colour)+circle(7,7,6,colour)+circle(0,0,5,CREAM),clock:clock(0,0,12),book:rect(-12,-10,24,21,colour,2)+line(0,-10,0,11),apple:circle(-5,2,9,colour)+circle(5,2,9,colour)+path('M0 -7L4 -15'),pine:path('M0 -14L-11 1H-6L-14 12H14L6 1H11Z',colour),shell:path('M-14 5Q-20 -16 0 -13Q20 -16 14 5L4 13H-4Z',colour)+line(0,-11,0,10)};
 return shapes[name]||shapes.star;
}
export function paintProp(object){const colour=object.colour;
 switch(object.kind){
 case 'ribbon':return rect(-8,-23,16,43,colour,1)+path('M-8 20L0 13L8 20',colour);
 case 'cup':return rect(-12,-10,24,26,colour,4)+path('M12 -5Q31 -8 25 8Q20 14 12 8')+path('M-7 -16Q-13 -24 -5 -29M5 -16Q-1 -24 7 -29');
 case 'quill':return path('M-13 22L14 -23Q36 -25 17 1Z',colour)+path('M-13 22L17 -13M-3 11L-3 -9M7 0L25 -1');
 case 'lamp':return path('M-23 -5L-13 -23H13L23 -5Z',colour)+rect(-3,-4,6,24,CREAM,2)+rect(-16,20,32,5,colour,3)+line(16,-3,16,10)+circle(16,12,2,CREAM);
 case 'flag':return line(0,-24,0,29)+path('M2 -23L34 -15L2 -4Z',colour)+circle(0,-27,3,CREAM);
 case 'sign':return line(0,-31,0,-20)+rect(-25,-20,50,40,colour,6)+paintSymbol(object.symbol);
 case 'lantern':return path('M0 -26V-18M-13 -13L0 -20L13 -13Z',INK)+rect(-12,-12,24,30,colour,6)+line(0,-10,0,16)+rect(-14,17,28,5,INK,2)+line(-15,-14,15,-14);
 case 'bird':return path('M-22 1Q-7 -17 0 0Q13 -17 24 -2Q12 -3 1 9Q-10 -1 -22 1Z',colour)+path('M-3 4L6 4L4 9Z','#e3a358');
 case 'bucket':return path('M-15 -9Q-18 -29 0 -28Q18 -29 15 -9')+path('M-19 -10H19L14 19H-14Z',colour)+path('M-17 -3H17');
 case 'plant':{let out=path('M0 6V-25M0 -4Q-30 -29 -22 -8Q-11 5 0 -4M0 -9Q27 -40 23 -15Q13 -1 0 -9','#69a783')+path('M-15 3H15L10 24H-10Z','#cf8c67');for(const [x,y]of [[0,-26],[-22,-9],[23,-15]])out+=circle(x-4,y,6,colour)+circle(x+4,y,6,colour)+circle(x,y-5,6,colour)+circle(x,y+4,6,colour)+circle(x,y,3,'#ffe39e');return out;}
 case 'crate':return rect(-25,-21,50,42,colour,3)+path('M-23 -18L23 18M23 -18L-23 18')+line(-25,-7,25,-7)+line(-25,8,25,8);
 case 'basket':return path('M-20 -5Q-22 -30 0 -31Q22 -30 20 -5')+circle(-13,-6,10,'#e79556')+circle(1,-11,11,'#e9b354')+circle(15,-4,9,'#db7d53')+path('M-27 -4H27L20 22H-20Z',colour)+path('M-23 5H23M-20 14H20M-10 -3V21M2 -3V21M14 -3V21');
 case 'bread':return path('M-28 12Q-35 -16 -15 -19Q-8 -31 5 -20Q25 -29 31 -6L27 16Z',colour)+path('M-17 -10L-11 3M-2 -12L4 1M14 -10L19 1');
 case 'telescope':return path('M-27 -9L19 -28L27 -8L-18 9Z',colour)+line(0,1,-20,25)+line(0,1,16,25)+rect(17,-30,10,25,CREAM,2);
 case 'watering':return rect(-19,-12,33,31,colour,6)+path('M-19 -6Q-37 -16 -33 4Q-29 13 -19 8M14 -4L32 -20L37 -15L14 14',colour)+line(-3,-12,-3,-19);
 case 'suitcase':return rect(-24,-16,48,37,colour,5)+path('M-9 -17V-25H9V-17')+line(-12,-16,-12,21)+line(12,-16,12,21)+rect(-5,-5,10,7,CREAM,1);
 case 'icecream':return path('M-17 -1L0 29L17 -1Z',colour)+circle(-10,-7,11,'#f3b2b6')+circle(10,-7,11,'#f3b2b6')+circle(0,-19,12,CREAM)+path('M-9 7L5 17M8 6L-4 19');
 case 'books':return rect(-26,10,52,12,colour,2)+rect(-20,-3,45,12,'#88b3a4',2)+rect(-25,-16,47,12,colour,2)+line(-16,-13,-16,-6)+line(17,12,17,19);
 case 'balloons':return line(-12,-1,0,28)+line(12,0,0,28)+line(0,-21,0,28)+svgElement('ellipse',{cx:-14,cy:-13,rx:12,ry:16,fill:colour})+svgElement('ellipse',{cx:13,cy:-15,rx:12,ry:16,fill:'#edd28c'})+svgElement('ellipse',{cx:0,cy:-30,rx:12,ry:16,fill:colour});
 case 'wood':return rect(-24,-9,48,27,colour,7)+circle(-14,5,11,'#e6c392')+circle(-14,5,5,colour)+line(-2,-2,20,-2)+line(-2,9,20,9);
 case 'rope':return svgElement('ellipse',{cx:0,cy:0,rx:24,ry:9,fill:'none'})+svgElement('ellipse',{cx:0,cy:-4,rx:19,ry:7,fill:'none'})+path('M20 0Q35 4 32 16');
 case 'bollard':return rect(-10,-14,20,29,colour,4)+rect(-18,-17,36,9,colour,4)+path('M-11 -3Q2 -9 12 -2',CREAM);
 default:return '';
 }
}
