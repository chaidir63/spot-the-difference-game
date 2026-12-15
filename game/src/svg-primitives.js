// SVG shapes and architectural motifs. No scene data, mutations or DOM access.
export const INK='#294e54', CREAM='#fff0c9';
export function svgElement(tag,attributes={},body='') {
 return '<'+tag+' '+Object.entries(attributes).map(([name,value])=>name+'="'+value+'"').join(' ')+'>'+body+'</'+tag+'>';
}
export const rect=(x,y,width,height,fill,rx=0)=>svgElement('rect',{x,y,width,height,rx,fill});
export const circle=(cx,cy,r,fill)=>svgElement('circle',{cx,cy,r,fill});
export const ellipse=(cx,cy,rx,ry,fill)=>svgElement('ellipse',{cx,cy,rx,ry,fill});
export const path=(shape,fill='none')=>svgElement('path',{d:shape,fill});
export const line=(x1,y1,x2,y2)=>svgElement('line',{x1,y1,x2,y2});
export const text=(x,y,label,size=13,fill=INK)=>svgElement('text',{x,y,fill,'font-size':size,'font-weight':800,'text-anchor':'middle',stroke:'none','font-family':'Trebuchet MS, sans-serif'},label);
export const group=(x,y,scale,body)=>svgElement('g',{transform:'translate('+x+' '+y+') scale('+scale+')'},body);
export const landmark=(name,body)=>svgElement('g',{'data-landmark':name},body);
export function windows(x,y,columns,rows,colour='#6badae') {
 let artwork='';
 for(let row=0;row<rows;row++)for(let column=0;column<columns;column++) {
  const left=x+column*28,top=y+row*33;
  artwork+=rect(left,top,18,23,colour,3)+line(left+9,top,left+9,top+23)+line(left,top+11,left+18,top+11);
 }
 return artwork;
}
export function awning(x,y,width,colour) {
 let artwork='';
 for(let stripe=0;stripe<8;stripe++)artwork+=rect(x+stripe*width/8,y,width/8,24,stripe%2?CREAM:colour,3);
 return artwork+line(x,y+24,x+width,y+24);
}
export function clock(x,y,radius) {
 let artwork=circle(x,y,radius,CREAM)+circle(x,y,radius-4,'#f4d28c');
 for(let hour=0;hour<12;hour++){
  const angle=hour*Math.PI/6;
  artwork+=line(x+Math.sin(angle)*(radius-6),y+Math.cos(angle)*(radius-6),x+Math.sin(angle)*(radius-9),y+Math.cos(angle)*(radius-9));
 }
 return artwork+line(x,y,x,y-radius*.6)+line(x,y,x+radius*.5,y)+circle(x,y,2,INK);
}
export function tree(x,y,scale=1) {
 return group(x,y,scale,rect(-6,-8,12,64,'#b58558',4)+circle(-20,-18,28,'#5f9f79')+circle(17,-23,32,'#73b288')+circle(-2,-49,28,'#8ac28c')+path('M0 40V-14M0 13L-19 -3M0 4L19 -15'));
}
export function pine(x,y,scale=1) {
 return group(x,y,scale,rect(-5,-2,10,54,'#a78669')+path('M0 -80L-29 -29H-18L-43 9H-28L-50 42H50L28 9H43L18 -29H29Z','#6c9b8d')+path('M-21 -42L0 -80L23 -39L7 -46L0 -40L-7 -47',CREAM)+path('M-33 2L-19 -20M22 -20L35 3'));
}
export function boat(x,y,colour,scale=1) {
 return group(x,y,scale,path('M-72 2L76 2L56 27Q-3 44 -57 23Z',colour)+line(-56,10,59,10)+line(4,1,4,-113)+path('M-3 -109L-62 -9H-3Z',CREAM)+path('M12 -98L57 -13H12Z','#ef9b71')+circle(34,15,5,CREAM)+circle(-25,15,5,CREAM)+path('M-81 38Q-58 31 -34 38M-1 43Q28 35 73 41'));
}
export function streetHouse(x,y,width,height,colour,roof,label) {
 return group(x,y,1,rect(0,0,width,height,colour,4)+path('M-7 0L'+width/2+' -34L'+(width+7)+' 0Z',roof)+windows(12,15,Math.floor((width-16)/28),2)+rect(width*.4,height-45,24,45,'#547e7c',4)+(label?rect(8,height-65,width-16,22,CREAM,3)+text(width/2,height-50,label,11):''));
}
