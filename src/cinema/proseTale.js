import {ink,light,rose,teal,gold,mix,T,P,sin,cos,max,min,abs} from './proseAtelier.js';

function interior(a,night=0){
 const {rect,v,h,line,sky,houses,g,desk,bulb,t,mote}=a;
 sky(night?2:1,224,579,39);houses(251,.93);
 for(let i=0;i<2;i++)rect(i?712:-9,-30,i?101:465,342,h(0,735,'#1b253f','#382e4a','#4a3347'));
 rect(440,-20,18,318,'#49263b');rect(450,-20,5,315,'#843d45');rect(580,-30,14,300,ink);
 rect(449,113,272,12,ink);rect(439,239,325,20,'#562432');rect(458,258,304,62,'#3e2845');
 desk('#6a3b45',295);
 for(let n=0;n<5;n++)rect(28+n*80,0,3,283,'#eaa0551b');
 bulb(111,46,1.28,.8+.12*sin(t));mote()
}
function timepiece(a,x,y,z){
 const {t,p,line,dot,start,end,f,rect,v}=a;
 start(x,y,z,.05*cos(t));dot(0,8,99,'#110e255c');
 dot(0,0,99,v(-90,65,light,'#b65e38'));dot(0,0,87,'#1c3044');
 for(let i=0;i<12;i++){start(0,0,1,i*T/12);rect(-2,-78,4,i%3?10:16,gold);end()}
 start(0,0,1,-.2-2.5*T*f(.03,.86));line([0,8,0,-54],light,5);end();
 start(0,0,1,1.15-2.5*T*f(.03,.86)/12);line([0,7,0,-36],rose,7);end();dot(0,0,6,gold);end()
}
function shelf(a,x,y,z,o){
 const {rect,start,end,book,h,label,line}=a;
 start(x,y,z);
 const titles=['السكرية','قصر الشوق','بين القصرين','زينب'];
 for(let i=0;i<4;i++){
  const Y=-i*42;
  book((1-o[i])*(i%2?1:-1)*600,Y,1.21,o[i]>.95?titles[i]:'',[teal,rose,gold,'#d7855a'][i],(1-o[i])*(i-2)*.24)
 }
 end()
}

export function novel(a){
 const {g,j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,mote,houses,sky,waves,palm,birds,person,ribbons,hand,paper,book,boat,envelope}=a;
 if(j===1){
  sky(0,185,201);houses(231,1.06,36-76*p);waves(231,201);
  boat(70+368*p,298,.86);birds(300,69);
  run([360,366,606,328,849,354,860,520,348,520],ink);
  run([353,368,596,330,819,343,819,396,419,413],'#974942');line([351,368,417,411,791,397],gold,3);
  for(let i=0;i<4;i++){const X=434+106*i;line([X,355-i*6,X+56,409-i*4],'#391e33',2)}
  person(618-130*f(.03,.77),361,-1.09,teal,sin(t*6)*(1-f(.51,.75)),.78*f(.65,.9));
  person(703-54*p,374,.88*-1,rose,cos(t*4)*.27);
  palm(765,328,.93)
 }else if(j===2){
  interior(a,1);
  const phase=f(.25,.74);
  for(let i=0;i<3;i++)book(303,361-45*i,1.36,'',[teal,rose,gold][i],.03*i);
  envelope(308+236*phase,345-136*phase,.97,-.12*phase);
  hand(121+318*phase,327-115*phase,1.41,-.04,teal);
  rect(125,317,340,90,h(125,465,'#673243','#44243b','#773141'),3);
  rect(131,324,332,72,'#8e4743',4);
  rect(235,340,122,30,'#412138',8);line([262,353,330,353],gold,5);
  hand(818-149*phase,189+84*phase,-1.18,.19,rose)
 }else if(j===3){
  interior(a,1);
  envelope(556,333,1.34,.09);
  const r=f(.16,.87);
  g.save();g.beginPath();g.ellipse(525,241,308*r,242*r,0,0,T);g.clip();
  sky(3,246,602,37);houses(291,.82,-39*p);waves(291,602);palm(682,310,.79);boat(428-81*p,381,.79);end();
  timepiece(a,186,209,1.31);
  blend(r);rect(401,57,263,47,'#172744d6',19);label('قبل ثلاثين عامًا',531,79,27,light);end()
 }else if(j===4){
  interior(a,1);
  start(530,209,1,.08);
  rect(-130,-134,260,275,ink,6);rect(-126,-132,252,264,h(-130,130,gold,'#994336',gold),5);
  rect(-116,-123,232,245,light);rect(-101,-111,202,211,v(-90,76,'#347793','#ffcf88'));
  run([-80,100,[-73,32,-41,21,-11,22],[52,17,75,54,80,100]],'#255d7c');
  dot(1,-27,52,'#d58a59',62);
  run([-46,4,[-65,-100,-32,-101,27,-91],[65,-91,62,-51,47,-24],[26,-55,25,-48,11,-66],[-16,-38,-32,-48,-46,4]],ink);
  for(let i of [-1,1]){
   dot(i*20,-26,4,ink,6);line([i*11,-39,i*29,-42],ink,3)
  }
  line([-10,1,[2,9,13,-1]],'#833949',4);end();
  const r=f(.12,.58);
  start(277,325-185*(1-r),1,.7*(1-r)-.69);
  dot(0,0,127,'#0d163c84',50);
  for(let i=0;i<4;i++){
   const x=-38+25*i,q=i===1?156:127+16*sin(i);
   rect(x-15,-q,27,q-41,h(x-15,x+11,'#994528','#e99c57','#89402d'),12)
  }
  run([-54,-65,47,-65,43,47,-45,47],v(-65,46,'#e89754','#a04630'));
  line([-35,5,-70,-55],'#d87a42',27);run([-9,-52,5,-31,0,-21,15,-12,-2,-18,-7,-34,-20,-29],ink);
  rect(-55,16,109,55,teal,5);
  for(let i=-4;i<=4;i++)line([i*11,23,i*11,65],'#265867',2);
  end()
 }else{
  interior(a);
  const r=f(.02,.46);
  paper(532,357,300,105,.013);
  blend(r);label('محمد حسين هيكل',534,334,24);label('زينب   •   ١٩١٣',534,370,26,'#943a39');end();
  shelf(a,260,340,1.26,[f(.52,.83),f(.37,.63),f(.31,.56),r]);
  blend(f(.62,.92));label('ثلاثية نجيب محفوظ',262,396,27,light);end()
 }
}


export function shortStory(a){
 const {g,j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,mote,houses,sky,waves,palm,birds,person,ribbons,hand,paper,book,key,door,chair}=a;
 if(j===1){
  sky(2,193,164);houses(291,1.18,26-44*p);
  rect(-10,287,820,205,v(285,463,'#374361','#26223e'));
  const r=f(.102,.91),w=sin(P*r);
  hand(161+129*w,290,1.78,-.05,teal);
  hand(600-128*w,274,-1.66,.1,rose);
  shade(223+305*r,224,140,'#f6b95e7a');
  key(223+305*r,223-21*w,1.55,-.06+sin(T*r)*.21)
 }else if(j===2){
  rect(-20,-40,828,545,v(0,475,'#1d2648','#87445a'));
  for(let i=0;i<10;i++)line([12+i*82,0,12+i*82,332],'#f7857c2e',2);
  desk('#794145',312);
  const r=f(.32,.72),w=f(.02,.38);
  door(493,342,1.35,r);
  person(314+51*r,370,1.44,teal,.17*cos(t*2),r*.86);
  person(54+204*w,383,.87,rose,sin(t*5)*(1-w),.9*(1-r)+.33);
  blend(r);book(493,315,.65,'',teal);end()
 }else if(j===3){
  interior(a,1);
  const r=f(.23,.76);
  hand(232,315,1.82,-.13,rose);
  start(320+492*r,213-96*r,1,-.12+.19*r);
  paper(0,0,294,324);
  for(let i=0;i<8;i++)line([98,-106+29*i,-102+28*cos(i),-106+29*i],'#875b53',3);
  end();
  start(240,213+43*r,1.33+.24*r,.56-.98*r);
  line([-29,51,-29,-32,[-32,-103,35,-91,34,-36],34,29,[31,80,-4,61,-4,39],-5,-2],'#682d42',11);
  line([-31,48,-31,-35,[-34,-106,33,-94,32,-39],32,26,[29,77,-6,58,-6,36],-7,-5],light,6);
  line([-9,-22,-11,-42,[-13,-54,4,-56,5,-32],7,2],light,6);end()
 }else if(j===4){
  rect(-50,-40,850,550,v(0,431,'#202241','#563047'));
  desk('#493143',305);
  const r=f(.06,.23),q=f(.52,.61);
  for(let i=-1;i<=1;i++){
   const x=380+i*253;
   if(i)chair(x,350,1.18);
   else chair(x,385,1.72);
   bulb(x,31+i*i*34,i?1:1.44,1-r+(i?0:q));
  }
  blend(.7*r);rect(-20,-20,820,495,'#0e1736');end();
  blend(q);shade(380,282,228,'#f5bf736e');chair(380,385,1.72);bulb(380,31,1.44,1);end();
  mote(18)
 }else{
  sky(0,251,589);houses(295,.84,52-223*p);
  for(let i=0;i<3;i++)palm(244+i*390-373*p,302,.68);
  desk('#503145',322);
  for(let i=0;i<13;i++)rect((i*79-640*p+790)%1010-110,346,28,89,'#312436');
  for(let y of [366,398])rect(-10,y,800,8,'#e49d74');
  start(37*sin(2*p)-24,3*sin(t*4));
  for(let i=0;i<2;i++){
   const x=169+i*372;
   start(x,299);rect(-179,-179,354,179,v(-175,5,'#b75f47','#844242','#39263b'),6);
   rect(-181,-189,359,19,ink,9);rect(-174,-163,344,110,ink,8);
   for(let z=0;z<3;z++)rect(-161+106*z,-152,96,80,h(-80,78,'#4f849a','#e5bc8b'),3);
   rect(-142,-145,284,71,'#102444de',6);
   label(i?'سنتها الجديدة':'في القطار',0,-130,24,light);
   label(i?'ميخائيل نعيمة   •   ١٩١٤':'محمد تيمور   •   ١٩١٧',0,-94,22,gold);
   rect(-170,-37,338,5,gold);
   for(let w of [-1,1]){
    start(w*108,23,1,t*5);
    dot(0,0,45,ink,45,0,'#cd7c5b',5);
    for(let s=0;s<8;s++){start(0,0,1,s*P/4);line([0,0,0,37],'#976758',6);end()}
    dot(0,0,10,gold);end()
   }
   end()
  }end()
 }
}
