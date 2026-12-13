import {PI,sin,cos,abs,tau,gold,ivory,ink,blue,seaGreen,clay,clamp,ease} from './poetryBrush.js';

// An articulated cast. The camera, joints, moving paper, light and water
// all depend on local film time, including during reverse seeking.
export function actors(b){
 const {g,s,p,a,n,level,fill,oval,box,line,area,gradient,wash,glow,move,alpha,text,title,float,sky,hills,water,birds,sprout,palm,table,strokes,book,quill,scroll,letter}=b;
 const q=ease(p,.07,.92);
 function run(x,y,X,Y,t=q,bend=0,c=gold,w=3.3){
   const d=new Path2D();let xx,yy;
   for(let j=0;j<=20;j++){
     const v=t*j/20;xx=x+(X-x)*v;yy=y+(Y-y)*v+4*v*(1-v)*bend;
     if(j===0)d.moveTo(xx,yy);else d.lineTo(xx,yy)
   }
   fill(d,null,c,w);glow(xx,yy,24,'#ffe58c84');oval(xx,yy,w+2,w+2,ivory)
 }
 function pier(y=294){
   box(-32,y,825,168,wash(y,y+132,'#b36e43','#664135','#2a2632'));
   for(let i=-1;i<=12;i++){
     let x=i*75-80;
     line('#2e2730',4,x,y,x+(x-380)*.6,y+181)
   }
   line('#ffc88a',4,-32,y,800,y)
 }
 function traveler(x,y,k=1,dir=1,f=0,gesture=0,color=blue,walk=1){
   const r=sin(f),lift=4*Math.abs(cos(f))*walk;
   oval(x,y,54*k,10*k,'#1315288a');
   move(x,y-lift*k,k*dir,0,()=>{
     for(let d of [-1,1]){
       const v=d*r*walk;
       const endX=38*v, endY=lift-(1+cos(f+(d<0?PI:0)))*7*walk;
       line(ink,18,d*8,-84,endX*.5+8,-39+endY*.3,endX,endY-8);
       line('#432532',13,endX-2,endY-4,endX+12,endY-4)
     }
     move(0,-138,1,gesture*.12,()=>{
       line('#ca8552',15,0,5,2,-24);
       fill('M-13 -12Q-25 -62 3 -72Q24 -74 23 -47L30 -37L23 -35Q24 -14 10 -13Z','#d28e59',ink,2);
       fill('M-18 -10Q-41 -44 -21 -68Q-2 -88 20 -70L27 -55L7 -57L-3 -27L-6 -12Z',ink);
       oval(14,-45,2.3,2.3,ink);oval(-5,-37,5,8,'#e5a673');
       fill('M-22 -55L-19 -79L14 -80L22 -61Z',clay,ink,2);
       line(gold,2,-18,-74,-24,-37);
       fill('M-17 -6Q0 9 14 0L31 74L-31 80Z',color,ink,2.8);
       line('#dbb77b',3,12,4,23,67);
       const elbowX=8+12*(gesture-r*walk),elbowY=50-22*gesture;
       const handX=16+54*gesture-28*walk*r,handY=72-94*gesture;
       line(ink,21,-10,14,elbowX,elbowY,handX,handY);
       line('#44667b',14,-10,14,elbowX,elbowY,handX,handY);
       oval(handX,handY,7.9,9.4,'#d49267',ink,1.7)
     })
   },k)
 }
 function ship(x,y,k=1,r=0,pulse=false){
   const h=cos(a*2+x*.003)*5;
   move(x,y+h,k,.035*sin(2*a)+r,()=>{
     for(let j=0;j<12;j++){
       const t=(p*2.3+j/12)%1;
       alpha(.69*(1-t),()=>oval(-29-208*t,-167-65*t+15*sin(t*6),8+t*26,9+16*t,'#b5b6b6'))
     }
     const steel=gradient(-119,0,131,0,'#101833','#31576a','#102137');
     line(ink,4,-110,-52,-115,-159,115,-70,85,-178,85,-55);
     fill('M-137 -58L-113 -98H81L111 -59Z',wash(-99,-53,'#f6cf91','#c4874c'),ink,2);
     box(-93,-117,133,21,ivory,2,ink,2);
     box(-108,-121,158,6,ink);box(-49,-163,36,43,clay,2,ink,2);box(-52,-170,41,12,ink);
     for(let j=0;j<8;j++)box(-89+j*22,-89,14,18,ink,3);
     for(let j=0;j<5;j++)box(-83+j*24,-115,16,12,blue,2);
     fill('M-181 -69Q-21 -43 179 -85L127 -1H-120Z',steel,ink,3);
     fill('M-154 -36Q-24 -10 150 -35L122 5H-124Z','#8b3a37',ink,2);
     for(let i=-5;i<6;i++)oval(i*23,-44-.045*i*i*i,5,5,gold,ink,1.4);
     line(ivory,3,-180,-70,-65,-58,82,-67,179,-86);
     if(pulse){
       const beat=.97+.14*powBeat();
       glow(0,-52,102*beat,'#ffb46a8d');
       move(0,-52,beat,0,()=>fill('M0 50Q-64 6 -47 -25Q-30 -54 0 -31Q27 -56 47 -25Q61 12 0 50Z','#b73539',gold,4));
       for(let j=0;j<7;j++)move(89,-19,1,a*2+j*tau/7,()=>line(gold,4,0,0,0,21));
       oval(89,-19,22,22,null,gold,3)
     }
     for(let i=0;i<24;i++){
       const t=(p*3+i*.13)%1;
       oval(i%2?128-46*t:-116-131*t,5-22*sin(t*PI)+i%4*3,7+6*t,3+4*t,i%4?'#abede8b9':ivory)
     }
   })
 }
 function powBeat(){return (1+cos(a*7))**3/8}
 function rock(x,y,k=1){
   move(x,y,k,0,()=>{
     fill('M-143 23L-93 -19L-70 -82L-38 -115L4 -101L29 -77L55 -85L103 -53L140 26Z',wash(-103,22,'#736374','#37354b','#171e34'),ink,2);
     area('#da8964',-93,-19,-70,-82,-38,-115,4,-101,-34,-99);
     area('#987075',-69,-29,-29,-88,4,-101,-34,-32,-31,7);
     area('#564556',58,-84,102,-50,135,15,79,-25);
     line('#e8a57a',2,25,-76,59,-83,102,-52)
   })
 }
 function ridge(){
   sky(0,562,81+38*p);hills(208,'#5b7981',1);hills(278,'#284b62',2);
   rock(81,286,1.13);rock(653,244,.82);
   fill('M-20 235L56 184L163 220L226 285L337 344L552 284L626 172L680 131L820 213V480H-20Z',
     wash(180,389,'#654451','#1c2136'),ink,3);
   area('#965b51',-12,232,56,185,159,220,63,208,46,245);
   area('#cc8563',548,286,626,172,680,131,654,198);
   for(let i=0;i<6;i++)line('#93535c',3,690+i*23,165+i*17,650+i*19,214+i*18,634+i*24,283+i*19)
 }
 function eagle(x,y,k=1,r=-.22){
   move(x,y,k,r,()=>{
     const f=.52+.43*sin(a*3),hinge=-.21+.18*cos(a*3);
     function wing(c){
       fill('M-17 1Q-53 -33 -63 -69L-97 -158L-83 -151L-77 -170L-59 -155L-52 -174L-39 -147L-22 -157L-14 -127L-3 -130L5 -73L43 -17Z',c,ink,3);
       for(let i=0;i<5;i++)line('#c18b59',2,-78+i*16,-141+i*4,-36+i*9,-62,0,-16);
     }
     move(3,-6,1.1,hinge+.82,()=>wing('#4b2e37'),f);
     fill('M-9 -4L-105 -37L-100 -15L-111 -4L-101 13L-87 29L-19 12Z','#d6c8a2',ink,2);
     fill('M-84 -8Q-43 -4 11 -33Q52 -44 76 -12L71 5Q18 36 -41 8Z','#613b36',ink,3);
     fill('M35 -34Q72 -58 91 -24L82 2L66 -2L49 7L46 -10L31 -9Z',ivory,ink,2);
     fill('M83 -30Q113 -27 103 -5L96 -14L79 -11Z',gold,ink,2);
     oval(71,-27,5,4,ink);line('#5d4335',3,61,-34,80,-28);
     move(-18,-2,1,hinge-.54,()=>wing(wash(-170,0,'#302438','#755044','#34212d')),.07+.87*cos(a*3));
   })
 }
 function songbird(x,y,k=1){
   move(x,y,k,.07*sin(a*2),()=>{
     line(ink,3,4,0,-1,-19,17,-1);
     fill('M-34 -30L-84 31L-33 0Q22 1 33 -33L29 -48Q59 -74 23 -85L1 -91L6 -70Q-12 -42 -34 -30Z','#292035',ink,2);
     fill('M-28 -15Q19 0 30 -44Q16 -44 6 -60L-9 -32Z','#eab476');
     move(-6,-49,1,.14*sin(a*3),()=>fill('M2 -1Q-28 -13 -50 39Q9 33 2 -1Z','#674055',ink,2));
     oval(25,-68,4,4,gold);
     area(gold,34,-67,55,-61,35,-56+5*sin(a*7))
   })
 }
 function tree(x,y,k=1,mir=1){
   move(x,y,k*mir,.051*sin(a*1.3),()=>{
     fill('M-7 6Q5 -142 -6 -190Q8 -146 62 -157L90 -178L68 -147Q104 -130 169 -172Q151 -140 118 -139Q168 -131 211 -154Q168 -120 78 -132Q33 -129 22 -104L10 0Z','#4a2e39');
     for(let j=0;j<13;j++)move(24+15*j,-146-9*cos(j),.65,.64*sin(a*2+j)+(j%2?.65:-.63),()=>fill('M0 8Q-29 -8 -13 -66Q23 -41 0 8Z',j%2?'#408468':'#235d5a',ink,1))
   },k)
 }
 function sounds(x,y,X,Y,r=1){
   for(let i=0;i<7;i++){
     let t=(p*1.6+i/7)%1;
     alpha(.92*sin(t*PI),()=>move(x+(X-x)*t,y+(Y-y)*t-56*sin(PI*t),r,-.25+.26*cos(a+i),()=>{
       oval(0,0,9,6,gold,ink,1.2,-.4);
       line(gold,4,8,-2,8,-33,23,-29)
     }))
   }
 }
 return {run,pier,traveler,ship,rock,ridge,eagle,songbird,tree,sounds}
}
