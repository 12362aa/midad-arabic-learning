import {smooth as E,rect,line,label} from './ink.js';
// Miniature theatre in the margin of each reading passage.
export function desk(g,s,p){
 const n=s.unit,t=p*Math.PI*2,q=E(p,.15,.8),u=Math.sin(t),gold='#e1b262',dark='#142735',green='#5da998',red='#bc5439',white='#ffefd0',wood='#8c5636';
 const box=(...args)=>rect(g,...args),ln=(...args)=>line(g,...args);
 function o(x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
 function paper(x,y,w=86,h=112){
  box(x+4,y+5,w,h,'#0c142753',5);box(x,y,w,h,white,5);
  for(let i=y+14;i<y+h-9;i+=12)ln(x+10,i,x+w-10,i,wood,2);
 }
 function face(x,y,c){
  o(x,y+28,24,24,c);o(x,y,18,21,'#cd8660');o(x-3,y-13,17,9,dark);o(x+9,y-2,2,3,dark);
 }
 const colors=['#337a79','#3f486c','#7f4f45','#405664'];
 let sky=g.createLinearGradient(0,0,0,394);
 sky.addColorStop(0,dark);sky.addColorStop(1,colors[n%4]);box(0,0,380,444,sky);
 for(let i=0;i<160;i++)o((i*77)%380,(i*31)%358,.9,.9,'#ffe6ae4a');
 box(0,346,380,98,'#865336');for(let i=0;i<6;i++)ln(0,357+i*16,380,357+i*16,'#573721',2);
 const y=178+u*10;
 if(n===1||n===6||n===16){
  const w=n===16?gold:white;
  if(n===6)for(let i=0;i<8;i++)box(38+i*38,75-i%3*15,33,148+i%3*15,[red,gold,green][i%3],4);
  box(49,249,282,110,wood,7);box(49,232,282,25,gold,6);box(102,238,176,11,dark,6);
  for(let i=0;i<2;i++){const r=E(p,.14+i*.37,.59+i*.32),xx=63+92*i+Math.sin(r*2.8)*25,yy=45+180*r;
   if(n===16){box(xx,yy,82,46,w,5);label(g,'٥٠',xx+41,yy+27,24,dark)}
   else paper(xx,yy,84,69)}
  box(54,248,272,106,wood);label(g,n===16?'المعرض':n===6?'المكتبة':'الأسئلة',190,308,30,white);
 }else if([2,7,13,17].includes(n)){
  for(let i=1;i<33;i++){const h=7+Math.abs(Math.sin(i*12+t*5))*((n===2&&p<.45)?1:29);box(19+i*10,87-h,6,h*2,gold,4)}
  ln(190,234,190,340,gold,11);o(190,343,67,11,dark);box(149,138,82,130,green,44);
  for(let i=0;i<7;i++)ln(163,165+i*12,217,165+i*12,dark,4);
  if(n===2||n===13){o(86,222,47,47,white);ln(86,222,86+32*Math.cos(t-1.57),222+32*Math.sin(t-1.57),red,4)}
  if(n===17)for(let i=0;i<4;i++)face(56+i*88,401-12*Math.sin(t+i),[green,red][i%2]);
  if(n===7){o(69,y,40,40,gold);o(69,y,27,27,wood);o(292,y,40,40,gold);o(292,y,27,27,wood);for(let j=0;j<2;j++)for(let i=0;i<3;i++)o(69+223*j+18*Math.cos(t*3+i*2.1),y+18*Math.sin(t*3+i*2.1),6,6,dark)}
 }else if(n===3||n===14){
  for(let i=0;i<6;i++)for(let j=0;j<5;j++)box(3+j*77-i%2*21,33+i*51,73,47,n===14?'#ad8460':'#493129',3);
  for(let i=0;i<30;i++)ln(46+10*i,48,46+10*i,n===3?342:71+i%5*7,n===3?white:dark,2);
  const v=n===14?1:q;
  box(51,307-169*v,288,169*v+14,red);for(let i=0;i<10;i++)if(v>.07)for(let j=0;j<5;j++)o(77+j*55,315-16*v*i,14,6*v,i%2?gold:green);
  if(n===3)box(145+90*Math.sin(t*5),281-169*q,87,21,wood,10);
  else paper(170+u*55,123,125,151);
 }else if([4,10,18].includes(n)){
  o(200,310,130,26,'#d6aa71');for(let i=0;i<3;i++)face(119+i*69,257-7*Math.sin(t+i),[gold,red,green][i]);
  for(const side of [0,1]){
   const w=170-126*q,x=side?380-w:0;
   box(x,0,w,343,red);for(let i=0;i<7;i++)box(x+i*w/7,0,w/14,338,'#702331',9);
  }
  box(0,0,380,43,'#85292f');for(let i=0;i<7;i++)o(22+i*56,40,34,19,red);
  if(n!==4)for(let i=0;i<6;i++)face(i*61+34,450-62*q+i%2*11,green);
  else paper(111+u*21,326,134,83);
 }else if(n===5||n===9||n===20){
  o(297,75,34,34,gold);for(let i=0;i<6;i++){const x=15+i*58;box(x,160,13,166,wood);o(x,153+8*Math.sin(t+i),37,61,green)}
  box(26,239,213,120,wood,9);box(268,279,94,113,'#c69552',8);
  for(let i=0;i<9;i++){
   const v=E(p,i*.07,i*.07+.31),x=(66+i%3*56)*(1-v)+310*v,yy=(271+26*Math.floor(i/3))*(1-v)+299*v-130*Math.sin(v*Math.PI);
   if(n===20)box(x-17,yy,34,21,white,5);else if(n===9){o(x,yy,26,14,gold);o(x,yy-3,17,5,white)}
   else{o(x,yy,17,17,'#63335c');o(x+5,yy-11,6,6,green)}
  }
  box(268,304,94,82,'#95663d',3);
 }else if(n===8){
  box(168,166,17,183,dark);box(116,147,126,38,wood,7);
  const h=E(p,.4,.55);o(177,215,125*h,126*h,'#ffbf4966');o(177,208,33,51,h>.4?'#fff6b7':'#48463f');
  paper(201,278+61*q,120,94);
 }else if(n===11||n===12){
  if(n===11)for(let i=0;i<9;i++)o(144+18*Math.sin(i+t),45*i,53,50,'#418293');
  for(let i=0;i<2;i++)paper(35+i*151,126,151,202);
  box(71+q*61,181-88*q,172,99,'#e8c88d',5);
  ln(71+q*61,181-88*q,157+q*61,237-88*q,wood,3);ln(243+q*61,181-88*q,157+q*61,237-88*q,wood,3);
  o(157+q*61,237-88*q,11,11,red);
 }else if(n===15){
  o(254,103,49,48,gold);g.save();g.translate(254,103);g.rotate(-.33);o(0,0,86,14,'#f9e3a2a8');o(0,0,66,6,wood);g.restore();
  ln(148,260,80,376,gold,6);ln(148,260,204,376,gold,6);
  g.save();g.translate(148,260);g.rotate(-.25-q*.69);box(-88,-16,184,32,white,4);box(86,-23,13,46,green);g.restore();
  face(53+53*q,319-6*u,red);
 }else if(n===19){
  g.fillStyle='#876850';g.fill(new Path2D('M0 320L142 62L220 160L265 97L380 305V359H0Z'));
  g.strokeStyle='#50cee4';g.lineWidth=19;g.beginPath();g.moveTo(213,205);g.bezierCurveTo(65,220,336,240,162,228+163*q);g.stroke();
  o(92,114,60,33,white);o(90+17*q,114,29,29,green);o(90+17*q,114,17,17,dark);
 }else{
  ln(14,212,365,212,white,1.4);
  g.fillStyle='#91dbebb0';g.fill(new Path2D('M156 44Q72 211 156 380Q240 211 156 44Z'));
  for(const d of [-96,-49,0,49,96]){
   ln(19,212+d,19+137*E(p,.05,.41),212+d,gold,3);
   const k=E(p,.41,.86);ln(156,212+d,156+k*176,212+d*(1-k*176/137),gold,3);
  }
  if(q>.8){o(293,212,7,7,white);label(g,'البؤرة',292,153,26,white)}
 }
}
