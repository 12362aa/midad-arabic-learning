import {actor} from './memoir-actors.js';
const {sin,cos,PI}=Math;
const ink='#19283a',nut='#62372c',light='#ffe5b0',gold='#f4b65c',wood='#915036',green='#325646';
function village({a,t,p,place,id}){
 const {xy,box,halo,oval,path,curve,line,shade}=a;
 const dawn=place==='dawn'||id==='10.1'||id==='13.1',night=place==='dark'||id==='21.0'||id==='20.5';
 const sx=place==='canal'?525:392,sy=night?87:dawn?143-39*p:95+10*cos(PI*p);
 box(0,0,760,444,night?shade(0,240,'#172039','#495475','#b78075'):dawn?shade(0,222,'#354b73','#c77c67','#ffdb99'):shade(0,258,'#347187','#a4cec2','#ffe3a4'));
 halo(sx,sy,134,'#fff3a88f');oval(sx,sy,34,34,'#ffedc0');
 if(night)for(let i=0;i<45;i++)oval(i*127%750,i*93%139,1,.7+.6*sin(i+t),light);
 else for(let i=0;i<5;i++){
  const x=(t*15+i*24+215)%835-40,y=64+i*12+10*cos(t+i),z=6*sin(t*4+i);
  curve(x-10,y+z,x-2,y-4,x,y+2,ink,1.5);curve(x,y+2,x+3,y-4,x+10,y+z,ink,1.5)
 }
 path('M0 166 Q91 148 171 187 Q280 151 409 191 Q552 158 760 150 V279 H0Z','#6f7d704c');
 for(let i=0;i<15;i++){
  const x=i*57-12,y=183+30*sin(i*11);
  box(x,y,53,277-y,i%2?'#cb8f59':'#ab7555');
  box(x,y,54,5,'#805749');for(let j=0;j<3;j++)box(x+8+j*15,y+14,7,17,night?gold:'#513532',2)
 }
 box(0,237,760,207,shade(237,440,'#bf9160','#a26642','#674538'));
}
function palm({xy,path,g},x,y,k,t){
 xy(x,y,k,()=>{
  path('M-10 0 Q17 -83 -4 -144 Q32 -62 9 0Z','#6b4130');
  for(let j=-3;j<=3;j++){
   g.save();g.translate(0,-133);g.rotate(j*.57+.06*sin(t*1.6+j));
   path('M0 0 Q15 -70 86 -37 L71 -35 L69 -40 L65 -35 Q23 -49 0 0',j%2?'#38583c':'#254843');g.restore()
  }
 });
}
function city({xy,box,line,path,oval,curve,shade},x,y,k){
 xy(x,y,k,()=>{
  oval(84,-42,50,56,'#396867');box(28,-43,110,60,'#d09b69');
  path('M-28 9 L-19 -109 L-13 -146 L-10 -183 H11 L14 -140 L20 -98 L24 12Z','#b17d52');
  oval(0,-185,10,14,'#4e615c');line(0,-196,0,-210,ink,2);
  for(const j of [-175,-136,-99]){
   box(-24,j,46,7,'#69433b');box(-25,j,48,2,light);
   for(let i=-1;i<=1;i++)box(i*10-2,j+14,5,19,nut,3)
  }
  curve(61,-52,84,-114,109,-51,'#a9be8c',1.4)
 });
}
function steam(a,p,t){
 const {xy,box,oval,shade,line,alpha}=a;
 for(let j=0;j<24;j++)box(j*34,305,21,15,nut);
 box(0,299,760,10,ink);box(0,298,760,2,light);
 xy(-49+1190*p,0,1,()=>{
  for(let i=0;i<5;i++){
   const x=-522-i*269;
   box(x,144,263,135,wood,7);box(x-3,142,269,14,ink,7);
   box(x,236,263,6,gold);
   for(let j=0;j<6;j++){
    const u=x+12+j*42;
    box(u,163,33,54,shade(164,220,'#bacbc8','#ffe6b5'),4);
    if(j%2===0){oval(u+16,185,8,9,ink);box(u+5,194,22,24,ink,9)}
   }
   for(const q of [x+47,x+213])oval(q,278,21,21,ink)
  }
  for(let i=0;i<15;i++){
   const q=(i*.068+t*.37)%1;
   alpha(.78*(1-q),()=>oval(-49-312*q,132-177*q+sin(18*q)*8,15+56*q,18+36*q,'#f9efd8'))
  }
  box(-258,153,93,122,ink,4);box(-243,163,61,57,gold,3);box(-266,140,109,13,ink,4);
  box(-199,193,177,79,shade(194,268,ink,'#556872',ink),12);
  box(-65,133,31,62,ink);box(-75,130,49,12,ink,4);box(-268,254,252,12,'#cb7342');
  for(const x of [-208,-138,-68]){
   oval(x,269,30,30,ink);oval(x,269,22,22,nut);
   for(let k=0;k<6;k++)line(x,269,x+21*cos(k*PI/3+40*p),269+21*sin(k*PI/3+40*p),gold,3)
  }
  box(-209+14*cos(40*p),266+14*sin(40*p),143,7,light,4)
 })
}
function lamp(a,x,y,t,k=1){
 const {xy,line,oval,box,halo,shade,path}=a;
 xy(x,y,k,()=>{
  halo(0,-50,147+sin(7*t)*8,'#ffb442a5');
  path('M-28 -12 Q-19 -54 -16 -82 H16 L26 -12Z',shade(-82,-9,'#a37951','#ffde80','#e99832'),nut,2);
  oval(0,-39,8,18+3*sin(t*8),'#fffed2');
  for(const j of [-1,1])line(j*21,-10,j*16,-82,nut,3);
  box(-28,-14,56,9,ink,3);box(-25,-86,50,9,ink,4);
  path('M-18 -82 Q0 -115 18 -82Z',nut);oval(0,-102,4,7,null,nut,2)
 })
}
function shelf({xy,box,side,line},x,y,k){
 xy(x,y,k,()=>{
  box(0,0,191,233,side(0,192,'#604039','#813d2e','#412a2e'));
  for(let j=0;j<3;j++){
   const b=74+j*73;
   box(6,b-66,178,66,'#311f27');box(-3,b,197,6,'#ac704b');
   for(let n=0;n<11;n++){
    const u=11+15*n,h=45+17*cos(n*j*13+n+1);
    box(u,b-h,13,h,['#537271','#a75534','#816249','#823d32','#49615a'][(n+j)%5],2);
    for(const l of [b-h+5,b-h+12,b-8])line(u+2,l,u+11,l,'#deba78',1.8)
   }
  }
 })
}
function room(f){
 const {a,place,t,id,progress}=f,{g,box,oval,path,xy,halo,line,shade,side,alpha,curve}=a;
 const night=place==='dark',school=place==='school',flat=place==='flat',office=place==='office';
 const wall=night?['#201f34','#473647','#22243e']:flat?['#523939','#92715c','#503839']:school?['#444345','#b49363','#754936']:office?['#243743','#667462','#4a3733']:['#603732','#c88152','#7b453c'];
 box(0,0,760,444,shade(0,340,...wall));
 for(let i=0;i<7;i++)box(0,i*46,760,1,night?'#aeb3c40d':'#ebca8032');
 const win=office?386:flat?533:night?443:378;
 xy(win,0,1,()=>{
  path('M-92 238 V93 Q-90 48 0 17 Q84 44 92 93 V238Z',night?'#151a2a':'#61362b','#c89958',3);
  g.save();const opening=new Path2D('M-80 224 V95 Q-78 53 0 29 Q72 50 80 96 V224Z');
  g.clip(opening);g.translate(-380,-9);
  village(f);if(id==='14.3'||flat||office)city(a,424,233,.64);
  else palm(a,431,229,.9,t);
  g.restore();box(-83,129,166,9,nut);box(-4,27,8,200,nut);
  for(let j=0;j<8;j++)for(const d of [-1,1])line(-79+20*j,143,-79+20*j+d*14,223,'#482834bc',2);
  box(-97,231,194,12,nut,3);
  path('M-92 30 Q-32 119 -82 227 L-111 240 L-106 35Z','#802f35');
  path('M92 30 Q42 123 86 227 L111 240 L106 35Z','#993d36');
  line(-98,164,-76,162,gold,6);line(81,162,99,164,gold,6)
 });
 if(!night)path('M296 110 L110 332 H423 L460 104Z','#ffe6a51b');
 if(office||school||f.act==='pages'||id==='22.5'){
  shelf(a,12,58,1.03);shelf(a,570,80,.97)
 }
 if(flat||(!office&&!school&&!night)){
  const x=flat?39:583;
  box(x,48,156,303,ink,5);
  box(x+6,55,145,290,'#412a29',5);
  const w=145*(1-.81*progress(.23,.48));
  box(x+5,55,w,292,side(x+5,x+5+w,'#663525','#945137','#663525'));
  for(let i=0;i<5;i++)box(x+6+w*i/5,56,2,287,'#442632');
  oval(x+w-9,204,5,6,gold)
 }
 box(0,319,760,125,shade(319,444,night?'#594339':'#936143','#3a2632'));
 for(let i=0;i<10;i++)line(76*i,319,112*i-146,444,'#39233272',1.8);
 path('M115 344 H643 L736 432 H26Z',night?'#632f36':'#a44839','#d8a15f',3);
 path('M129 352 H630 L706 424 H54Z',null,'#e1a461',2);
 for(let i=0;i<13;i++)xy(i*42+129,387,1,()=>path('M0 -19 L12 0 L0 19 L-12 0Z','#7541406f','#bd815d'));
 if(night||id==='17.2'||flat)lamp(a,night?103:670,337,t,.93);
 if(!night)for(let i=0;i<12;i++)oval(277+(67*i+t*4)%164,130+(i*29+t*7)%153,1.3,.94,'#ffe8918a')
}
export function setting(f){
 const {a,t,p,place,act,id,progress}=f,{box,xy,path,line,oval,shade,curve,side,alpha}=a;
 if(['dark','home','flat','school','office','shop'].includes(place)){room(f);return}
 village(f);
 if(place==='dawn'||place==='canal'||place==='field'){
  for(const [x,k] of [[55,1.56],[144,.83],[585,1.17],[677,1.52]])palm(a,x,265,k,t);
  box(0,236,760,63,shade(236,281,'#45683b','#92a54b','#55462d'));
  if(place==='canal'||place==='dawn'){
   const crossing=act==='crossing';
   box(0,266,760,crossing?178:100,shade(266,387,'#488889','#1b5267',ink));
   for(let i=0;i<47;i++)box((221*i+t*21)%829-70,273+i*41%(crossing?162:83),21+13*sin(i+t),2,'#ffe8ac77');
   if(!crossing)path('M0 297 Q204 314 408 353 Q536 363 760 324 V444 H0Z',shade(315,444,'#d89756','#76422e'));
   if(act!=='ring'&&act!=='jars'&&!crossing)xy(422+p*258,294+2*sin(t*2),.61,()=>{
    path('M-85 -11Q0 4 98 -10L62 11H-56Z','#492b2a');line(0,-3,0,-126,ink,4);
    path('M-4 -128 L-14 -14 L-81 -20Z',light);path('M5 -115 L61 -22 L6 -14Z','#e5b373')
   })
  }else{
   for(let i=0;i<19;i++)xy(378+i*22,334,.86,()=>{
    const h=147+(i*31)%51;
    line(0,0,8,-h,'#62402e',16);line(0,0,8,-h,'#bc8b4c',11);line(-3,0,6,-h,gold,2)
   });
   line(367,273,760,273,nut,6);line(377,191,760,191,nut,6)
  }
  if(act==='change')alpha(progress(.33,.68),()=>village(f))
 }else if(place==='court'){
  city(a,367,245,1.05);
  for(let i=0;i<6;i++)xy(i*159-17,0,1,()=>{
   path('M0 0 H161 V131 Q140 70 80 45 Q12 73 0 131Z',shade(0,140,'#724234','#ddab70'));
   box(-13,124,26,158,side(-13,13,'#795444','#fbe7bd','#c79668','#744134'));
   for(const y of [124,268]){box(-19,y,38,13,nut);box(-20,y+3,40,3,gold)}
  });
  for(let i=0;i<9;i++)line(i*108-52,444,218+i*43,245,'#7741348c',2);
  for(const y of [271,310,370,443])line(0,y,760,y,'#7741348c',2)
 }else if(place==='station'){
  steam(a,p,t);box(0,314,760,12,ink);box(0,320,760,4,gold);
  for(let x=15;x<760;x+=693){
   box(x,0,26,328,nut);box(x+4,0,5,328,gold)
  }box(0,0,760,27,nut);box(0,15,760,5,'#c48a56')
 }else{
  city(a,380,244,.99);
  for(const x of [0,546]){
   box(x,0,214,304,shade(0,304,'#85533f','#d7a464','#7c4933'));
   box(x+13,33,187,104,'#3d292f',5);
   for(let i=0;i<12;i++)box(x+14+15*i,34,7,104,'#a46a43');
   for(let i=0;i<6;i++)box(x+13,33+20*i,187,5,'#79442c');
   box(x+50,166,126,138,ink,12);for(let i=0;i<6;i++)box(x+54+i*20,169,18,135,nut,6)
  }
  if(place==='stairs'&&act==='climb'){
   for(let j=0;j<19;j++){
    const y=417-j*14;
    box(j*40,y,40,445-y,'#774637');box(j*40,y,40,6,'#deac77')
   }
  }
 }
}
export function objectAction(f,layer){
 const {a,act,t,p,progress,l,r}=f,{xy,oval,line,box,curve,path}=a;
 if(layer==='back'){
  background(f);
  if(act==='case'||act==='farewell')xy(378,395,1,()=>{
   path('M-21 -60 V-73 Q0 -82 21 -73 V-60Z',null,nut,5);
   box(-66,-63,132,69,nut,6);box(-64,-61,128,64,wood,6);line(-65,-46,64,-46,nut,4);
   for(const x of [-43,39]){box(x,-63,9,70,nut);box(x-2,-46,13,10,gold,2)}
  });
  if(act==='procession'||act==='noise')horse(f);
 }else if(layer==='hand')hands(f);
 else if(layer==='front'){front(f);detail(f)}
}
function horse({a,t,p,r,act}){
 const {xy,path,oval,line,curve}=a;
 xy(act==='procession'?r:296+424*p,392,.89,()=>{
  const bounce=5*sin(5*t);
  for(let i=0;i<4;i++){
   const u=(i<2?-74:78)+i*7-14,v=20*sin(t*5+i*PI*.89);
   line(u,-131+bounce,u+v,-70,nut,16);line(u+v,-70,u+v*2,-10,nut,11);
   oval(u+v*2,-7,12,6,ink);
  }
  xy(0,bounce,1,()=>{
   path('M-117 -142 Q-154 -103 -156 -28 Q-125 -63 -101 -89Z',ink);
   path('M-110 -92 Q-163 -196 -33 -171 Q56 -151 85 -226 Q111 -290 163 -243 L190 -173 Q178 -149 144 -180 L126 -172 Q146 -121 93 -96 Q42 -67 -22 -89Z','#9d5432',nut,3);
   path('M37 -166 Q80 -295 149 -250 Q112 -255 88 -164Z',ink);
   path('M139 -244 L140 -273 L153 -243Z',nut);
   oval(150,-219,5,5,ink);line(130,-239,174,-170,ink,5);line(169,-203,150,-185,gold,4);
   path('M-76 -166 Q-28 -154 38 -176 L54 -114 Q0 -94 -78 -112Z','#923437',gold,5)
  })
 })
}
function hands(f){
 const {act,role,life,t,beat,a}=f,{xy,oval,path,line,box}=a;
 if(act==='drops'&&role==='sister'){
  xy(35,47,1,()=>{
   box(-7,-15,15,21,'#4a785a',3);box(-4,-23,8,10,light);box(-6,-26,12,4,nut)
  },life*.35);
 }else if(act==='seal'&&role==='boy'){
  oval(45,54,7,12,null,nut,2);line(44,62,45,77,ink,1);oval(46,81,6,7,'#767980','#404a58')
 }else if(act==='spool'&&role==='tailor'){
  box(-20,43,62,40,'#c18b6c',5);line(-21,53,39,53,gold,3);
  for(let i=0;i<7;i++)box(31-8*i,59,5,2,light)
 }else if(act==='sweet'&&role==='azhari'||act==='coin'&&role!=='boy'||act==='buy'&&role==='student'){
  const sweet=act==='sweet';
  xy(56+6*life,43,.87,()=>{
   if(sweet)path('M-4 0 L-28 -13 L-30 13 L-4 5 M4 0 L26 -13 L26 13 L4 5',light);
   oval(0,0,13,12,sweet?'#c83841':gold,nut,2);
   oval(0,0,8,7,null,light,1.4)
  })
 }else if(act==='medical'&&role==='doctor'){
  path('M-12 0 C-39 69 40 83 21 1 M6 58 V74 Q21 80 26 65',null,ink,3);
  oval(26,63,6,6,'#c5b289',ink,1.5)
 }else if(act==='stick'||act==='knock'){
  if(role==='ali'){
   const h=65-12*beat;
   line(58,h,68,172-life*8,nut,8);oval(59,h,7,8,gold)
  }
 }else if(act==='rababa'&&role==='poet'){
  xy(23,48,1,()=>{
   box(-5,-83,10,123,nut,4);box(-21,5,42,40,light,7);line(0,-71,0,45,nut,2);
   const u=17*sin(t*4);line(-37+u,-5,34+u,26,gold,4)
  })
 }else if(act==='dolls'){
  for(const j of [-1,1])xy(15+j*29,53+j*7*life,1,()=>{
   oval(0,-12,11,11,light);path('M-5 -3 L-18 22 H16 L5 -3Z',j>0?'#b03338':green);
   for(const k of [-3,3])oval(k,-11,1.3,1.3,nut);
  },j*life*.3)
 }
}
function front(f){
 const {a,act,p,t,l,progress}=f,{xy,oval,line,box,path,curve,halo}=a;
 if(act==='rabbit')xy(313+369*p,374-28*Math.abs(sin(p*PI*5)),1,()=>{
  oval(0,-21,32,22,light);oval(-31,-17,10,10,light);oval(22,-38,17,18,light);
  oval(8,-61,6,24,light,null,1,-.5);oval(23,-64,7,25,light);oval(29,-39,3,3,ink)
 });
 if(act==='ring')xy(466+139*p,285-93*Math.abs(sin(PI*p*2)),1,()=>{
  halo(34,-7,48,'#ffd151a0');oval(0,0,31,19,'#d58649');path('M-20 0 L-55 19 L-55 -18Z',gold);
  oval(18,-5,3,4,ink);oval(41,1,11,11,null,gold,5)
 });
 if(act==='crossing'){
  box(0,389,760,55,'#185163eb');for(let i=0;i<6;i++)oval(l+i*12-10,391+8*i,30+14*sin(t*3+i),2,null,'#fbe5a79c',2)
 }
}
function background(f){
 const {a,act,t,p,id}=f,{xy,box,oval,line,path,curve,shade,alpha}=a;
 const extra=(role,x,y,k,sign,pose='')=>actor(a,role,x,y,k,sign,{t,seat:true,beat:.23+.18*sin(t*3+x),pose});
 if(act==='crowd'||act==='pulpit'||act==='witness'||act==='guests'||act==='family'||act==='argue'||act==='laugh'||id==='22.6'){
  const pupils=act==='crowd'||act==='pulpit'||act==='witness',family=act==='family';
  for(let i=0;i<(family?5:3);i++){
   const x=[76,391,670,247,478][i];
   const role=family?['sister','mother','father','brother','little'][i]:pupils?['neighbor','student','cousin'][i]:['guest','father','student'][i];
   extra(role,x,282+10*sin(i),family?.79:.62,x<365?1:-1,pupils?'read':'')
  }
 }
 if(act==='pulpit'){
  for(let i=0;i<5;i++)box(225+i*35,304-26*i,209-35*i,25+26*i,wood);
  box(344,138,111,190,nut);for(let i=0;i<7;i++)box(353+14*i,153,6,167,'#ad774e');
  box(332,123,138,29,wood);line(337,136,466,136,gold,5)
 }
 if(act==='jars')for(let i=0;i<3;i++){
  const x=582+74*i-228*p,y=266+2*sin(t*6+i);
  actor(a,i%2?'sister':'mother',x,y,.53,-1,{t:i+t,step:true});
  xy(x,y-143,.74,()=>{
   path('M-13 13 Q-38 -18 -11 -34 L-12 -42 H12 L11 -34 Q38 -18 13 13Z','#93502d',nut);
   line(-20,-14,20,-14,gold,6)
  })
 }
 if(act==='dogs')for(let i=0;i<2;i++)xy(530+94*i-27*sin(t*1.4+i),350+24*i,.86,()=>{
  const c=i?nut:'#7d4a2b';
  for(let j=0;j<4;j++)line(-18+(j%2?47:0),-42,-25+(j%2?48:0)+11*sin(t*4+j*PI/2),0,c,9);
  oval(0,-47,43,22,c);curve(30,-49,72,-67+12*sin(t*6),48,-87,c,6);
  oval(-33,-71,20,19,c);oval(-48,-68,18,9,c);oval(-41,-74,3,3,ink);oval(-63,-68,4,4,ink);
  path('M-43 -85 L-51 -103 L-31 -91 L-14 -103 L-18 -75Z',c)
 });
 if(act==='parrot')xy(530,162,1,()=>{
  line(0,-200,0,-120,nut,5);oval(0,-118,7,9,null,nut,3);
  xy(0,-107,1,()=>{
   path('M-83 206 V70 C-83 -16 83 -16 83 70 V206Z','#c7926347',nut,6);
   line(-83,138,83,138,nut,8);box(-92,204,184,17,nut,5);
   xy(0,132,1,()=>{
    path('M-15 -39 L32 52 L43 38 L17 -39Z','#214648');
    oval(0,-40,27,42,'#76a150');oval(-22,-74,25,24,'#b1bd55');
    xy(0,-52,1,()=>oval(8,11,17,35,'#2b6450'),-.51+.29*sin(t*5));
    oval(-29,-78,6,6,light);oval(-30,-78,3,3,ink);
    path('M-41 -84 Q-63 -80 -54 -62 L-34 -71Z','#c63f25')
   },.09*sin(t*3));
   for(let i=-3;i<=3;i++)curve(i*18,7,i*24,61,i*22,206,'#67392aaf',3)
  },.075*sin(1.4*t))
 });
 if(act==='cafe'){
  for(const x of [477,664])extra('villager',x,327,.73,-1);
  xy(560,343,1,()=>{
   oval(0,-19,23,25,'#507475',gold,2);line(0,-26,0,-103,nut,8);
   box(-19,-109,38,11,nut,3);oval(0,-118,10,11,wood);
   curve(2,-66,74,-16,84,-101,nut,6);
   for(let i=0;i<8;i++){
    const u=(t*.24+i*.125)%1;
    alpha(.55*(1-u),()=>oval(24*sin(u*8),-132-143*u,10+u*19,9+u*20,'#faead4'))
   }
  })
 }
 if(act==='clock'||act==='telegram')xy(380,137,1,()=>{
  oval(0,0,56,56,light,nut,8);
  for(let i=0;i<12;i++){
   const u=i*PI/6;line(41*cos(u),41*sin(u),48*cos(u),48*sin(u),ink,3)
  }
  line(0,0,30,0,ink,5);line(0,0,0,-36,ink,4);
  line(0,0,41*sin(t*.5),-41*cos(t*.5),wood,2);oval(0,0,5,5,nut)
 });
 if(act==='count'){
  for(let i=0;i<5;i++){
   const covered=p>(.18+i*.12);
   line(326,86+28*i,439,86+28*i,nut,4);
   for(let j=0;j<6;j++)oval(337+14*j+(covered?15:0),86+28*i,6,10,covered?gold:green,nut)
  }
 }
 if(act==='rustle')for(let i=0;i<4;i++){
  const x=370+70*i+14*sin(t*2+i),y=339+i*17;
  oval(x,y,8,5,ink);line(x-8,y-3,x-11,y-7,ink,2);line(x+6,y-3,x+12,y-8,ink,2)
 }
}
function detail(f){
 const {a,t,p,l,r,id,act,progress,place}=f,{xy,oval,box,line,path,curve,shade,halo,alpha,book}=a;
 if(act==='blanket'||act==='sick'||id==='9.1'||act==='rest'||act==='telegram'){
  const x=id==='9.1'?r:l;
  xy(x,396,1,()=>{
   const reach=id==='1.4'?progress(.19,.61):0;
   xy(0,-99-53*reach,1,()=>{
    path('M-99 53 Q-82 -58 -9 -35 Q88 -47 117 89 L148 190 H-155Z',shade(-33,143,'#b34033','#622836','#401f31'),nut,2);
    for(let i=0;i<2;i++)curve(-95,51+i*8,-33,-33+i*8,106,70+i*9,gold,3)
   })
  })
 }
 if(['meal','bread','tea','prayer','incense','article','pair','pages','spool','medical','verse','coin','sweet'].includes(act))xy(381,394,1,()=>{
  box(-119,-18,238,75,nut,16);oval(0,-17,132,28,wood,nut,4);
  if(act==='meal'||act==='bread'||act==='prayer'||act==='sweet'||act==='coin'){
   oval(-13,-20,93,22,'#c68f52',nut,3);
   for(let i=0;i<4;i++){
    const x=-63+31*i;
    oval(x,-25-4*cos(i),23,13,'#f2c06a',wood,1.7);
    for(let j=0;j<4;j++)oval(x-14+j*8,-26+5*sin(j),2,1.5,'#aa653a')
   }
   path('M42 -39 H98 Q97 -7 70 -7 Q45 -7 42 -39Z',light,nut,2);
   oval(70,-39,28,8,'#4c211d',gold,2)
  }else if(act==='article'||act==='pages'||act==='pair'||act==='verse'){
   for(let i=0;i<2;i++){
    box(-101+i*4,-44-17*i,98,19,i?'#214846':'#692334',3);
    box(-97+i*4,-40-17*i,92,10,light)
   }
   book(37,-35,.86,progress(.36,.55));
   if(act==='article'){
    const u=(p*3)%1;
    line(76-64*u,-38,119-64*u,-121,ink,5);line(76-64*u,-38,85-64*u,-56,gold,4)
   }
  }else if(act==='tea'||act==='incense'){
   path('M-31 -69 H31 L21 -17 H-21Z','#cd8153',gold,3);
   oval(0,-68,31,7,nut);
   for(let i=0;i<6;i++){
    const u=(t*.32+i*.16)%1;
    alpha(.57*(1-u),()=>oval(28*sin(7*u),-76-u*116,7+19*u,7+13*u,light))
   }
  }else if(act==='spool'){
   for(let i=0;i<4;i++){
    box(-89+49*i,-69,30,46,[green,ink,'#a73435',gold][i],4);
    for(const y of [-72,-26])box(-95+49*i,y,42,6,light,3)
   }
  }else{
   box(-48,-76,96,56,nut,5);box(-9,-67,18,40,light,3);box(-22,-55,44,16,light,3)
  }
 });
 if(['canal','field','dawn'].includes(place)){
  for(const x of [15,39,68,707,742,756])xy(x,446,.67+.28*sin(x),()=>{
   path('M0 0 Q-44 -44 -38 -121 Q-3 -74 0 0 Q0 -86 37 -135 Q41 -67 0 0',x%3?'#355d43':'#7d8134')
  },.11*sin(t*1.8+x))
 }
}
