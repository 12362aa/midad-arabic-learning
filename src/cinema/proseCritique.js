import {ink,light,rose,teal,gold,mix,T,P,sin,cos,max,min,abs} from './proseAtelier.js';

// A connected sequence about return and waiting. Each expressive choice changes the action.
function foyer(a,o=0,dark=true){
 const {rect,line,h,v,door,chair,bulb,desk,run,mote,shade,blend,end,t}=a;
 rect(-40,-40,845,550,v(0,380,dark?'#122143':'#33516a','#7c4354'));
 for(let i=0;i<12;i++){
  const x=i*67;rect(x,-40,3,398,'#f5c37a25');
  for(let j=0;j<6;j++){
   const y=j*57;
   run([x+31,y-24,x+52,y,x+31,y+24,x+12,y],'#fcb37a0f')
  }
 }
 rect(-10,314,810,17,h(0,760,'#431b34','#6e3543'));desk('#753c4a',330);
 blend(.7+.1*sin(t));shade(475,212,226,'#d9725c61');end();
 door(490,342,1.22,o);
 bulb(162,46,1.32,.61+.35*o);
 mote()
}
function openWindow(a,x,y,z,o){
 const {rect,line,h,v,start,end,shade,run,blend,dot}=a;
 start(x,y,z);
 rect(-69,-104,138,218,ink,3);rect(-57,-94,114,195,v(-95,98,'#e59552',light));
 blend(o);shade(0,3,174,'#ffac6178');end();
 rect(-4,-94,8,192,'#6d3942');rect(-58,-21,116,7,'#6d3942');
 for(let i of [-1,1]){
  start(i*58,0,-i,0,1);
  const w=58-104*o;
  run([0,-94,w,-94+19*o,w,99-21*o,0,99],h(0,w||1,'#283852','#0f263e'));
  for(let j=0;j<12;j++)line([w*.12,-77+13*j,w*.87,-77+13*j+(5-.89*j)*o],'#49566b',6);
  dot(.9*w,2,3,gold);end()
 }
 rect(-79,104,158,13,'#9a5142',4);
 end()
}

export function feeling(a){
 const {j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,mote,houses,sky,waves,palm,birds,person,ribbons,hand,paper,book,key,door,chair}=a;
 if(j===1){
  foyer(a,.17);
  rect(250,26,307,367,h(250,557,'#4c263a','#9e5441','#622e35'),6);
  rect(277,42,252,328,'#462039',5);
  for(let i=0;i<2;i++){
   rect(290,53+i*164,225,145,v(43+i*164,198+i*164,'#7c3f36','#63304a'),4);
   rect(310,70+i*164,185,106,'#7a3934',6)
  }
  const r=f(.07,.42),q=f(.39,.67),x=220+r*154;
  rect(425,167,51,107,h(425,476,'#a05534',gold,'#b65d3a'),10);
  dot(448,193,17,'#613137');dot(444,188,15,gold);
  dot(441,236,9,ink);run([441,232,434,256,450,256],ink);
  hand(x-52,268,1.48,.07,teal);
  start(x,232,1,.047);start(0,0,1,-.09+.09*r,1-.89*sin(P*q));key(0,0,1.07,0);end();end();
  for(let i=0;i<3;i++){
   const z=f(.39+.08*i,.71+.085*i);
   blend(sin(z*P)*.9);dot(440,229,19+103*z,null,19+103*z,0,light,3);end()
  }
  blend(f(.6,.81));shade(440,231,167,'#ffdd9188');label('أوّل السلام',365,346,31,light);end()
 }else if(j===2){
  sky(1,241,145,54);houses(298,.82,-15*p,0,'#533749','#362952');
  run([-22,299,[181,256,536,251,792,314],777,482,-25,471],v(252,436,'#7f4c57','#242641'));
  for(let i=0;i<22;i++){
   const X=i*36+11*sin(i),Y=317+45*sin(i*17);
   line([X,Y,X-9+4*sin(t),Y-8],i%2?'#c4754e':'#efa15c',2)
  }
  start(359,333,1,.012*sin(t));
  run([-53,0,[-12,-8,-12,-50,-17,-116],[-20,-151,-62,-205,-86,-217],[-32,-196,-19,-165,-7,-153],[6,-235,-54,-257,-36,-302],[2,-241,-12,-235,8,-195],[38,-213,40,-248,70,-270],[34,-218,61,-212,14,-173],[5,-146,25,-138,38,-142],[97,-160,80,-174,148,-201],[97,-165,115,-145,24,-124],[3,-115,14,-85,12,-38],[19,-9,27,-8,69,-1],[11,5,-28,5,-53,0]],ink);
  line([-9,-136,[-93,-144,-153,-171],-187,-189],ink,10);
  line([-102,-152,[-138,-179,-131,-223]],ink,5);
  line([-26,-205,-88,-257,-138,-274],ink,7);
  line([55,-145,[129,-170,168,-145]],ink,6);
  for(let i=0;i<7;i++){
   const X=-60+20*i;
   run([0,-19,X,-1,X+18,1],ink)
  }
  const r=f(.33,.98),x=146+r*101+35*sin(T*r*1.8),y=-198+209*r;
  start(x,y,.89,.16*sin(t*2.4)+r*5);
  run([0,0,[31,-36,43,-13,47,-26],[39,7,18,16,0,0]],gold);
  line([-10,5,34,-13],'#9c4637',2);end();end();
  birds(510,86,3,.7);mote(12)
 }else if(j===3){
  const r=f(.17,.74),w=f(.33,.72);
  sky(0,225,148,52);houses(304,.7,0,.1);
  blend(r);sky(2,226,596,33);houses(304,.7,0,1);end();
  door(552,340,1.19,w);desk('#723747',320);
  start(254,308,1);
  run([-21,-67,183,-57,210,49,-7,59],ink);
  for(let i=0;i<6;i++){
   const y=-i*4;
   run([-19,-73+y,178,-60+y,203,42+y,-7,52+y],light,'#ad7451',1.5)
  }
  const theta=P*f(.24,.71),X=-184*cos(theta),Y=-185*sin(theta);
  run([-19,-93,X-17,-84+Y,X-8,40+Y,-8,32],theta>P/2?'#204a59':light,'#c3935f',3);
  if(p<.38||p>.64){
   blend(1-sin(theta));label('كتاب الصباح',X*.5-6,-24+Y*.46,28,theta>P/2?gold:ink,161);end()
  }
  end();
  blend(f(.54,.72));label('المساء',571,189,26);end();mote(12)
 }else if(j===4){
  for(let i=0;i<2;i++){
   const y=i*224,r=i?f(.025,.95):f(.03,.41);
   start(0,y);
   rect(-10,-3,784,232,v(0,224,i?'#204762':'#512d4d',i?'#6f6c82':'#db7961'));
   for(let k=0;k<14;k++)rect(k*61,0,4,220,'#f8cc732e');
   rect(-10,176,794,51,ink);line([0,180,760,180],gold,2);
   door(635,179,.73,f(i?.85:.33,i?.99:.57));
   const x=141+409*r;
   for(let n=0;n<9;n++)if(n/9<r)dot(139+n*45,182+5*(n%2),8,i?teal:rose,2.6);
   person(x,177,.87,i?teal:rose,sin((i?4:9)*t)*sin(P*r),.4*r);
   label(i?'تهادى':'اندفع',79,44,26,light);
   end()
  }
 }else if(j===5){
  sky(2,198,391,39);houses(233,.58,-21*p,.3);
  for(let n=0;n<2;n++){
   const i=n?1:-1;
   rect(380+i*219-124,29,248,299,v(29,330,n?'#b9574b':'#244866',ink));
   rect(380+i*219-129,29,258,18,ink);openWindow(a,380+i*219,161,.96,f(.31+n*.13,.71+n*.13))
  }
  run([-12,327,261,238,499,238,777,327,777,480,-12,480],v(241,427,'#4e3956','#19223f'));
  for(let i of [-1,1])line([380+42*i,243,380+333*i,441],'#ed926b74',3);
  const r=f(.02,.84);person(369+6*sin(t),261+115*r,.34+.66*r,teal,sin(t*6),.51);
  for(let i=0;i<7;i++){
   if(r<i*.123)break;
   dot(365+i%2*18,267+i*17,3+i*.5,light,1+i*.34)
  }
 }else{
  rect(-10,-10,792,477,v(0,424,'#162641','#54364c','#23233f'));
  shade(383,238,295,'#c7685f9a');
  start(375,228,1,-.064);
  dot(0,0,211,'#191f36',153,0,gold,6);dot(0,0,193,null,135,0,'#e5a764',2);
  for(let n=0;n<6;n++){
   const r=f(.28+.034*n,.94),A=33*sin(P*r)*sin(T*5*r),y=-74+28*n;
   line([-262,y,[0,y+A,261,y]],n%2?gold:teal,3);
   for(let i of [-1,1]){dot(i*259,y,8,rose);dot(i*259,y,3,gold)}
  }
  const x=f(.22,.57);
  start(47+164*f(.46,.67),109-218*x,1,.16*sin(t));run([0,21,[-21,-9,-18,-14,0,-19],[19,-16,21,-9,0,21]],light);end();
  end();
  blend(f(.56,.82));label('جرس وإيقاع',380,124,25,light);label('تناسق الصورة والشعور',380,333,23,light);end();mote()
 }
}

export function unity(a){
 const {j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,mote,houses,sky,waves,palm,birds,person,ribbons,envelope,hand,paper,book,key,door,chair}=a;
 if(j===1){
  const r=f(.36,.65),o=f(.25,.51);
  foyer(a,o);
  chair(155,366,1.32);person(154,369,1.22,teal,0,.19+.75*r,1);
  blend(o);person(511,332,-.98,rose,.25*sin(t),.79*r);end();
  blend(r);envelope(486-216*r,233+12*r,.62,.18*(1-r));end();
  dot(625,165,31,'#7e4a4a',31,0,gold,2);dot(625,165,12,gold);
  for(let i=0;i<3;i++){
   const q=f(.21+i*.04,.38+.06*i);
   blend(sin(P*q));dot(625,165,35+48*q,null,35+48*q,0,light,2);end()
  }
 }else if(j===2){
  const r=f(.24,.7);
  foyer(a,r);
  blend(.45*(1-r));rect(-30,-20,830,519,ink);end();
  blend(r);person(510,337,-1.12,rose,0,.35+.39*r);shade(420,218,228,'#ffd06978');end();
  person(166+158*r,375,1.22,teal,sin(4*t)*sin(P*r),r);
  blend(1-f(.3,.47));label('قلق',329,131,29,light);end();
  blend(f(.55,.86));label('ارتياح',316,126,29,light);end()
 }else if(j===3){
  const walk=f(.07,.61),sit=f(.62,.82);
  sky(1,213,570,48);houses(243,.74,-30*p);waves(243,575);desk('#63374a',320);
  palm(72,356,1.03);chair(493,389,1.47);
  person(39+443*walk,387,1.37,teal,sin(6*t)*sin(P*walk),.25,sit);
  blend(1-walk);label('انتظار',473,128,27,light);end();
  blend(sit);label('عودة',474,117,27,light);end()
 }else{
  sky(0,302,561,52);
  const r=f(.22,.54),water=f(.49,.79),growth=f(.63,.94);
  blend(.51*r);rect(-30,-30,823,521,ink);end();
  for(let i=0;i<3;i++){
   start(-150+i*138+r*412,152-18*sin(i*4)+7*cos(t+i));
   for(let n=0;n<5;n++)dot(-48+n*29,12*cos(n*3.5),54,'#c5dae0',33+16*sin(n*.72),.12);
   dot(9,19,88,'#93b5c6',26);end()
  }
  rect(-10,289,790,164,v(290,433,'#d28b57','#7c413f'));
  for(let i=0;i<8;i++){
   const x=i*103;line([x,290,x+32,316,x+9,329,x+24,369,x-10,419,x,450],'#582e3e',3)
  }
  blend(water*.64);rect(-10,289,795,164,v(289,444,'#306661','#2a454a'));end();
  for(let i=0;i<32;i++){
   const x=162+(i*61)%461,q=(i*.073+p*2.85)%1;
   if(water<=0||p>.94)break;
   blend(sin(P*water*.86+.001));line([x,191+109*q,x-5,212+109*q],light,2.8);end()
  }
  for(let i=0;i<10;i++){
   const x=116+(i*113)%532,y=335+33*sin(i*3.7);
   start(x,y,.002+growth*.78,.15*cos(i+t));
   line([0,-43,0,12],teal,5);
   for(let z of [-1,1]){
    start(0,-14,z,0,1);run([0,0,[3,-24,22,-34,34,-30],[26,-14,21,3,0,0]],z===1?'#7fc582':'#b1d584');end()
   }
   end()
  }
 }
}
