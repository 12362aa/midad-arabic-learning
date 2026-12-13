import {ink,light,rose,teal,gold,mix,T,P,sin,cos,max,min,abs} from './proseAtelier.js';

// Nile silhouettes are invented for the narration. The far shore is a motif, not a street map.
export function memory(a){
 const {g,j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,mote,houses,sky,waves,palm,birds,person,ribbons,hand,paper,book,boat}=a;
 sky(j===1?0:2,189,576,29);houses(190,.65,-20*p,.4);
 const glow=[3,4,6].includes(j)?f(.43,.52):1;
 function church(x,y,z){
  start(x,y,z);rect(-66,-68,126,70,ink);
  dot(0,-70,46,ink);rect(-11,-127,22,36,ink);
  line([0,-150,0,-127,-8,-138,8,-138],ink,4);
  for(let i=-1;i<=1;i+=2){
   rect(i*66-10,-117,22,116,ink);
   dot(i*66+1,-117,12,ink);
   for(let n=0;n<3;n++){
    let X=i*66-3,Y=-111+n*34;
    rect(X,Y,8,17,'#543a51',4);blend(glow);rect(X,Y,8,17,'#ff7959',4);shade(X+4,Y+9,29,'#ff774594');end()
   }
  }
  for(let n=-2;n<=2;n++){
   rect(n*18-5,-57,10,24,'#453451',4);blend(glow);rect(n*18-5,-57,10,24,light,4);shade(n*18,-48,32,'#ff4937b3');end()
  }end()
 }
 church(488,188,j===3?1.04:.78);
 waves(190,578,'#274464');
 if(j===3||j===4||j===6){
  blend(glow);
  for(let i=0;i<19;i++){
   const x=489+32*sin(t*2+i*.35)+10*cos(i),y=193+i*6;
   line([x-i,y,x+19,y],i%2?'#ff9b70a6':'#ff625b70',3)
  }
  end();
  const q=f(.58,.9);blend(q*.81);shade(363,191,69,'#ff5a4f99');
  for(let i=0;i<24;i++){
   const x=370-i*14*q,y=196-13*q*cos(i+t)-i*.56;
   dot(x,y,19+i*.76,'#fff7ee53',10+5*sin(i*2),.15*sin(i))
  }
  end()
 }
 if(j===1||j===5)boat(70+240*p,274,.69);
 run([-55,284,[102,293,145,353,327,334],[591,300,629,352,813,286],825,518,-60,507],v(282,445,'#814251','#322d49'));
 line([-54,282,[105,296,146,351,325,333],[590,299,629,350,806,286]],gold,2);
 if(j===1){
  palm(25,364,.93);palm(729,338,.74);birds(180,80);
  person(45+205*p,400,.85,teal,sin(t*5),.5);
  person(383-106*p,405,-.76,rose,sin(t*4.7),.47)
 }else if(j===2){
  ribbons(24);palm(53,320,.69);
  run([132,311,626,311,741,431,23,431],v(312,439,'#c2854c','#ffcf88'));
  for(let i=0;i<24;i++)line([145+i*20,316,40+i*29,430],i%3?'#81493458':'#7633384a',4);
  for(let i of [-1,1])person(375+i*207,380,-i*1.17,i===1?rose:teal,0,.64+.39*cos(t*2+i),1);
  function tea(x,y,z){start(x,y,z);dot(0,10,52,'#63263b59',11);dot(0,0,44,light,9);
   run([-29,-64,29,-64,20,-3,[-1,4,-20,-3]],'#ffdbbe47','#fff4d0',3);
   run([-25,-47,25,-47,18,-6,[-2,2,-18,-6]],v(-45,-4,'#b23819','#642632'));
   dot(0,-47,25,'#d06828',5);line([-21,-48,-15,-14],'#ffe2be',2);
   for(let i=0;i<3;i++){let a=6*sin(t*2+i*2);line([-9+8*i,-66,[-8+8*i+a,-89,-13+8*i-a,-95,8*i-9,-116-3*a]],'#fff4cf6b',2)}
   end()
  }
  tea(448,387,.85);tea(299+42*f(.09,.53),385-105*(1-f(.074,.545)),.95)
 }else if(j===3||j===4){
  palm(j===4?145:75,330,j===4?1.06:.72);
  for(let i=0;i<3;i++){
   const r=f(.04+i*.07,.42+i*.065);
   person(128+106*i+r*134,380+8*i,.73+i*.022,[rose,teal,gold][i],sin(5*t+i)*(1-r),.74*glow)
  }
  if(j===4){
   palm(756,401,.99);
   const look=f(.26,.51);
   start(234,463-127*f(.15,.5),1,-.055);
   dot(0,31,96,'#d38659',89);
   run([-89,29,[-151,-96,-43,-92,45,-58],[85,-56,91,-41,103,-24],[40,-14,5,-16,-27,-7],[-40,11,-74,-3,-79,43]],ink);
   for(let i of [-12,59]){
    start(i,19);line([-15,-12,15,-15],ink,5);
    dot(0,0,19,light,14);dot(9*look,-4*look,10,ink,11);
    dot(9*look+3,-4*look-4,2.9,glow?gold:light);end()
   }
   end()
  }
 }else if(j===5){
  for(let n=0;n<4;n++){
   const r=f(.1+n*.095,.55+n*.084),h=275+67*sin(n),x=119+n*132,y=371-r*h;
   rect(x,y,130,h,v(y,355,'#684356','#241e35'));
   rect(x-4,y-8,137,11,'#bb7155');
   for(let i=0;i<5;i++)for(let m=0;m<4;m++)rect(x+9+24*i,y+20+51*m,15,29,(i+m+n)%4===0?'#d3a760':ink,2)
  }
  person(69,414,.92,rose,0,.56+.35*sin(t));person(692,418,-1,teal,0,.56+.35*cos(t))
 }else{
  palm(729,324,.64);
  const w=f(.01,.38);
  start(375,375,.23+w*.77);
  for(let i of [-1,1]){
   start(0,0,i,0,1);run([0,31,[-11,-38,104,-84,224,-61],241,22,[111,3,15,12,0,31]],'#d37a49');
   for(let j=0;j<5;j++){
    start(0,-5*j,1,-.016*j);run([0,25,[27,-50,121,-77,222,-51],239,20,[120,-1,15,12,0,25]],j===4?light:'#ecd094','#b17b4a',1.2);end()
   }end()
  }
  blend(f(.31,.57));label('جيرة',498-375,-31,27);label('فرحة واحدة',242-375,-31,27);end();end()
 }
 if(j===1){
  const r=1-f(0,.38);
  rect(0,0,320*r,444,'#392542');rect(760-320*r,0,321*r,444,'#392542')
 }
}

export function theatre(a){
 const {g,j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,mote,houses,sky,waves,palm,birds,person,ribbons,hand,paper,book,key,door,chair}=a;
 rect(-30,-30,850,540,v(0,380,'#101839','#613b57'));
 if(j===8){
  sky(3,200,402,34);houses(197,.69,0,.4);
  rect(-20,196,800,204,v(195,355,'#80a97b','#2f615c'));
  const w=f(.22,.75);
  for(let i=0;i<5;i++){
   run([46*i+233,200,216*i-92,371,216*i-130,371],i%2?'#224d51':'#70874a')
  }
  run([363,198,393,198,489,365,276,365],v(199,340,'#69433e','#bb7253'));
  run([363,198,393,198,393+96*w,198+167*w,363-87*w,198+167*w],v(196,368,'#a8e6d7','#216680'));
  for(let i=0;i<15;i++){
   let q=(i*.161+p*2)%1;
   if(q<w)line([377-52*q,198+167*q,392+43*q,198+167*q],'#eee7ba98',2)
  }
  palm(155,260,.68);palm(590,266,.59)
 }
 desk('#974a49',331);
 rect(-10,401,805,57,'#311934');
 for(let n=0;n<18;n++){dot(n*45,402,8,gold);shade(n*45,402,29,'#f9b5587a')}
 function shelves(x,y,z){
  start(x,y,z);
  rect(-100,-219,200,221,h(-100,100,'#6f3534','#3a2232'),5);
  for(let i=0;i<4;i++){
   const H=-50*i-9;
   for(let n=0;n<11;n++){
    const X=-84+n*16,L=26+9*sin(n+i);
    rect(X,H-L,12,L,[teal,rose,gold,'#346678'][((n+3*i)*7)%4],2);rect(X,H-L+6,12,3,light)
   }
   rect(-94,H,188,6,'#b17650')
  }end()
 }
 function speak(x,y,text,color=light){
  const w=min(219,max(120,text.length*13+36));start(x,y);
  rect(-w/2,-23,w,50,color,12);run([-7,23,12,23,3,41],color);label(text,0,2,23,ink,w-15);end()
 }
 function curtain(o){
  for(let i of [-1,1]){
   start(380+i*380,0,-i,0,1);
   const width=391-318*o;
   for(let j=0;j<9;j++){
    const a=j*width/9,l=width/9+3;
    start(a,0);
    run([0,-20,l,-20,[l+12,155,l-16,242,l,372],[l-8,387,7,376,-4,365],[-22,167,5,122,0,-20]],h(-1,l,'#461535','#a52f44','#781f3a','#5c1432'));end()
   }
   line([width,0,[width+8,97,width-26,274,width,372]],'#ffc662',3);end()
  }
  for(let i=0;i<8;i++)dot(22+i*103,-26+5*sin(t+i),91,'#771734',68,.06*sin(t+i),gold,3)
 }
 function pair(b=0){
  person(209,371,1.14,teal,0,.44+.4*sin(t*2+b));person(554,369,-1.1,gold,0,.55+.38*cos(t*2+b))
 }
 if(j===1){
  bulb(383,58,1.08);shelves(579,323,.97);pair();
  rect(283,298,192,12,'#d69459',4);rect(309,310,22,67,ink);rect(439,310,22,67,ink);
  const r=f(.4,.79);key(254+107*r,255+31*r,.7,-.23*(1-r));
  blend(f(.21,.36)*(1-f(.5,.64)));speak(208,129,'سأغلق القاعة');end();
  blend(f(.53,.75));speak(539,129,'انتظر قليلًا');end()
 }else if(j===2){
  const r=f(.4,.74),q=f(.15,.28)-f(.45,.65);
  shelves(500-r*139,318,1.18);pair();
  blend(.82*q);rect(0,0,760,380,ink);end();bulb(363,38,1.29,1-q);
  blend(r);book(442,255,.72,'',teal);end();
  speak(200,126,p<.26?'قبل الإغلاق':p<.58?'انقطع الضوء':'الرف المحدد')
 }else if(j===3){
  const r=f(.23,.72);
  shelves(410+643*r,332,1.14);door(362-614*(1-r),326,1.21,.64);chair(509-672*(1-r),358,1.33);
  person(208+48*p,374,1.19,rose,.22,.51+.41*cos(t*2));bulb(367,41,1.04);
  if(p<.32||p>.58)speak(210,113,p<.32?'القاعة':'البيت')
 }else if(j===4){
  pair();
  const r=f(.17,.49),w=f(.48,.95);
  start(380,215,1,P*r);
  for(let i of [-1,1]){
   start(0,0,i,0,i);
   line([-72,-118,72,-118],gold,13);
   run([-60,-102,60,-102,[56,-28,10,-26,4,0],-4,0,[-9,-29,-58,-27,-60,-102]],'#95acba3d',light,3);
   const l=i>0?1-w:w;
   run([-51,-96,51,-96,44*l,-96+72*l,-44*l,-96+72*l],v(-96,-25,'#f6a64a','#ffe9a1'));end()
  }
  end();
  blend(sin(P*w));line([380,173,380,294],gold,2);end();
  speak(198,127,'موعد الفريق');speak(557,127,'موعد الصغار')
 }else if(j===5){
  door(366,327,1.02,.15+.65*f(.57,.83));
  const r=f(.42,.84);
  person(191,362,1.16,teal,0,.6+.34*sin(t));
  person(614-155*r,372,-1.2,rose,sin(t*5)*sin(r*P),.78-.67*r);
  speak(179,130,'الإغلاق');speak(605-121*r,122,r>.5?'نقسم الوقت':'أرفض القسمة')
 }else if(j===6){
  pair();
  const r=f(.32,.69);
  start(376,206-344*(1-r),1,-.13*(1-r));paper(0,0,196,227);
  label('المواعيد',0,-71,25);rect(-74,-35,148,45,teal,8);rect(-74,20,148,45,gold,8);
  label('الفريق',0,-14,23);label('الصغار',0,42,23);end();
  blend(1-r);speak(196,127,'وعدتُ الفريق');speak(554,125,'وعدتُ الصغار');end()
 }else if(j===7){
  const q=f(.09,.68);
  for(let i=0;i<2;i++){
   const x=245+269*i;
   start(x,211+253*(1-q));paper(0,0,234,230,i?.014:-.014);
   label(i?'أحمد شوقي':'توفيق الحكيم',0,-67,29,'#803743');
   label(i?'المسرح الشعري':'المسرح النثري',0,-6,25);
   label(i?'مجنون ليلى':'أهل الكهف',0,58,22,'#216254');end();
   bulb(x,35,1.14,.81+.16*sin(t+i))
  }
 }else pair();
 mote(17);curtain((j===1||j===7)?f(.01,.4):.97+.021*sin(t));
}
