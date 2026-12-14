// Original three-quarter character designs. The age of the lead is set by the
// memory being told, not by the order in which we cut back to it.
const {sin,cos,PI,abs}=Math;
const wardrobe={
 boy:['#e8d6ad','#84654b','#277274'],young:['#ece1ca','#908472','#326465'],
 sister:['#ebac6e','#9e3e33','#7f2d38'],little:['#edb568','#956049','#972e52'],
 daughter:['#e78968','#7e3845','#e3b567'],mother:['#536774','#202c44','#334957'],
 brother:['#aec6b7','#516571','#305567'],azhari:['#76a698','#274b51','#da9b52'],
 father:['#b2774a','#543239','#4d2932'],narrator:['#50626b','#172432','#ae5c47'],
 guest:['#aa7164','#4a3842','#ede6d1'],poet:['#b98864','#633c3c','#5a3840'],
 master:['#597672','#263645','#efe5ce'],monitor:['#b38f5e','#7e4834','#344352'],
 clerk:['#b57554','#633834','#714236'],tailor:['#628498','#334457','#d89c53'],
 cousin:['#e7b679','#955835','#8f3c38'],ali:['#d1ac7e','#6b543e','#31514f'],
 neighbor:['#b77f90','#523146','#873b44'],student:['#87a5a7','#475266','#3e6071'],
 sheikh:['#858663','#414530','#f1eed2'],marsafi:['#a68860','#5f4437','#43463e'],
 doctor:['#e8e8d5','#6d7e83','#324459'],villager:['#be9871','#754039','#555f3a'],
 director:['#746468','#35253a','#b74f32'],examiner:['#a26750','#64393c','#d5aa6d'],
 faqih:['#6a8685','#314354','#c68f47']
};
const women=new Set(['mother','little','sister','daughter']);
const bearded=new Set(['master','examiner','faqih','ali','father','guest','marsafi','sheikh','poet','villager']);
const turban=new Set(['guest','master','faqih','examiner','ali','father','azhari','villager','poet','student','neighbor','sheikh','marsafi','young']);
const grey=new Set(['guest','ali','marsafi','father','villager']);
const cream='#fdf2d8',ink='#251e2a',gold='#efbd75';
export function actor(a,r,x,y,z,dir,o={}){
 const {g,xy,oval,box,path,line,curve,shade,side,book}=a;
 const {t,beat=0,joy=0,worry=0,step=0,talk=0,pose='',seat=false,lean=0,teen=false}=o;
 const child=['boy','cousin','little','daughter'].includes(r),female=women.has(r);
 const little=r==='little',lead=['boy','young','narrator'].includes(r);
 const age=teen&&r==='boy';
 const [light,dark,accent]=wardrobe[age?'young':r]||wardrobe.student;
 const beard=bearded.has(r),hair=grey.has(r)?'#a09889':ink;
 const [skin,shadow,glint]=['master','brother','ali','director','cousin','sheikh','doctor'].includes(r)?
  ['#b76444','#74362b','#df9566']:['#d88956','#874334','#ffc987'];
 const phase=(r.charCodeAt(0)+r.length)*.82;
 const life=sin(t*2.6+phase),lift=sin(t*5.1+phase);
 const tiny=little||r==='daughter',headScale=tiny?1.49:age?1.17:child?1.32:1;
 const base=seat?-118:(tiny?-146:child&&!teen?-156:-174);
 const yaw=step?sin(6.25*t+phase):0,bob=step?-abs(yaw)*5:0;
 const mood=joy-worry,tilt=lean+.045*beat-.028*joy+.019*life;
 const voiceLift=talk+.15*beat;
 xy(x,y,z*dir,()=>{
  // Weight passes from heel to toe on alternating sides of the gait.
  if(!seat)for(const j of [-1,1]){
   const dx=11*j+22*yaw*j,dy=step?-10*Math.max(0,j*cos(6.25*t+phase)):0;
   line(j*9,-53,dx,dy-6,shadow,10);
   xy(dx,dy,.87,()=>{
    path('M-8 -11 Q-2 -9 6 -13 L10 -10 Q25 -9 25 -4 Q24 1 15 0 H-8Z','#352631',ink);
    line(-6,-2,21,-2,'#a76542',1.4);curve(7,-9,14,-10,19,-7,'#cb8653',1);
   },step?.24*j*yaw:0)
  }
  xy(0,base+bob+life*1.3,1,()=>{
   if(female&&!tiny)path('M-33 -23 Q-63 25 -41 103 L27 100 Q39 19 21 -12Z',accent);
   const height=seat?86:-base-24;
   xy(0,0,1,()=>{
    path('M-14 -1 Q-37 2 -34 35 Q-29 74 -46 147 Q-18 155 44 149 Q30 95 32 52 Q42 8 13 -1Z',side(-40,37,dark,dark,light,light,dark),dark);
    path('M-33 146 Q-12 95 -20 22 Q-26 135 -13 149 L-4 146 Q-15 117 -5 65 Q-19 95 -3 147Z','#201d323d');
    path('M28 145 Q17 99 21 54 Q10 86 17 148Z','#281d3338');
    curve(-44,143,-5,152,42,145,gold,1.3);
    path('M-11 0 L10 46 L29 4 L19 1 L11 20 L-2 1Z',accent);
    line(10,38,14,83,accent,1.8);for(const k of [46,56,66])oval(11+(k-46)/10,k,1.7,1.9,gold);
    if(!female){
     path('M-34 68 Q-5 79 32 69 V82 Q-12 92 -34 80Z',accent);
     curve(-34,72,1,81,31,73,gold,1.4);
     path('M-25 79 L-10 79 L-16 116 L-30 111Z',accent);
     line(-28,107,-16,111,gold,2)
    }
   },0,height/150);
   if(seat){
    path('M-33 64 Q-93 74 -74 108 Q-56 123 54 113 Q87 109 76 82 Q67 62 29 71 L9 92Z',shade(69,114,light,dark),dark);
    curve(-63,79,-31,89,-22,110,dark,2);
    curve(66,82,34,95,16,110,dark,2);
   }
   // Head rotates around neck. Mouth and cheeks follow the voice envelope.
   xy(2,-5,headScale,()=>{
    box(-10,-23,21,29,shadow,5);
    path('M-24 -40 Q-22 -68 6 -65 Q36 -65 28 -36 L29 -22 C27 -8 19 -3 6 -4 Q-20 -8 -24 -40Z',side(-20,30,shadow,skin,skin,glint),shadow,1.2);
    path('M-17 -31 Q-6 -58 27 -46 L28 -56 L-15 -60Z','#672f3538');
    if(female&&!tiny){
     path('M-15 -34 Q-17 -8 8 -6 Q23 -6 28 -18 Q43 -3 38 25 Q-9 43 -40 1 Q-30 -19 -34 -44 Q-31 -83 2 -77 Q36 -77 34 -45 Q9 -53 -15 -34Z',side(-36,31,dark,accent,light));
     path('M-16 -33 Q-29 -65 4 -69 Q23 -67 26 -52 Q-1 -55 -16 -33Z',ink);
     path('M-26 -21 Q-1 4 33 -7 L37 11 Q-2 16 -29 -4Z',accent);
     curve(-33,-9,-8,26,36,15,gold,1.5);
    }else{
     path('M-24 -23 Q-38 -52 -10 -66 Q8 -77 28 -61 L29 -48 Q4 -57 -6 -46 Q-16 -38 -11 -28Z',hair);
     if(tiny){
      for(let i=0;i<6;i++)oval(-19+i*8,-54-7*sin(i*.62),10,10,hair);
      oval(-23,-5,10,22,hair);
      path('M-21 -21 L-38 -32 L-35 -13 L-19 -21 L-9 -27 L-12 -10Z',accent);
     }
     oval(-18,-28,7,9,skin,shadow,1.2);
     curve(-21,-26,-19,-35,-15,-30,shadow,1.3);
     if(beard){
      path('M-15 -30 Q-10 -14 7 -12 Q22 -10 29 -20 Q34 -2 18 9 Q8 19 -9 2 Q-18 -10 -15 -30Z',hair);
      for(let j=-1;j<=1;j++)curve(-4+9*j,-9,-4+10*j,0,6+7*j,4,'#f0d39542',1.2)
     }
    }
    if(!female){
     const wrap=age||turban.has(r),cap=child||r==='monitor'||r==='tailor';
     if(wrap){
      path('M-21 -49 Q-21 -76 1 -77 Q26 -78 27 -53Z','#8e3636');
      path('M-30 -47 C-42 -69 -21 -76 4 -71 Q31 -77 35 -54 Q36 -49 31 -43 Q-1 -51 -25 -41Z',shade(-73,-39,cream,'#e8d1aa','#ae8a6b'),dark);
      curve(-31,-60,-14,-73,29,-64,'#c9a47c',1.5);
      curve(-31,-56,3,-65,31,-49,cream,3);
      curve(-24,-44,1,-57,33,-53,'#eddcb7',3)
     }else if(cap){
      path('M-27 -43 Q-28 -72 1 -71 Q27 -71 31 -50 Q1 -56 -27 -43Z',side(-27,32,dark,accent,light),dark);
      curve(-24,-48,1,-56,29,-54,gold,1.5);
      curve(-20,-55,1,-65,24,-59,gold,1.5);
      for(let i=0;i<5;i++)oval(-17+9*i,-54-2*i+.33*i*i,1.5,1.5,cream);
     }else{
      path('M-27 -45 L-23 -79 Q-1 -85 21 -80 L29 -48 Q0 -54 -27 -45Z',side(-26,32,'#5a1727','#9b2e2f','#c54c33'),'#431324');
      curve(-3,-82,-34,-87,-31,-52,ink,2.2);
      line(-31,-58,-33+lift*1.4,-46,ink,5)
     }
    }
    const blink=Math.pow(Math.max(0,cos(t*1.68+phase)),105);
    for(const j of [0,1]){
     const ex=j?22:3,w=j?4.25:6.8;
     xy(ex,-32,j?.73:1,()=>{
      if(lead||blink>.76||pose==='sleep'){
       curve(-6,0,-1,3,6,0,ink,1.95);
       curve(-4,3,1,5,4,2,shadow,.85)
      }else{
       xy(0,0,1,()=>{
        path('M-7 -1 Q0 -8 7 -1 Q2 6 -7 -1Z','#fff2d5');
        oval(2,0,3.5,3.7,ink);oval(3,-1,1.3,1.3,cream);
        curve(-7,-1,0,-7,7,-1,ink,1.7)
       },0,1-blink);
      }
      curve(-w,-6+(j?-2:2)*worry,-1,-11-beat,w,-7+(j?2:-2)*worry,hair,2.5)
     });
    }
    path('M14 -34 Q15 -30 19 -25 L13 -24',glint,shadow,1);
    oval(-1,-22,7,3.8,'#b3403b43');
    if(pose==='cry')oval(2,-28-(t%1.65)*-9,1.75,3.4,'#b8e1e8bf');
    if(!child&&!female&&r!=='young'&&r!=='azhari'){
     path('M1 -16 Q5 -23 13 -21 Q20 -23 25 -17 L20 -18 L13 -19 L6 -17Z',hair);
    }
    if(talk>.05){
     oval(14,-16+talk,5+talk,1+talk*3.6,'#441c28');
     curve(10,-17,14,-16,18,-17,cream,.55+talk);
     if(talk>.4)oval(14,-16+3.3*talk,3.6,talk,'#d2665a');
    }else curve(7,-16-mood,14,-15+3*mood,21,-17-mood,'#5d2625',1.6);
    if(female&&!tiny)oval(-20,-20,2.6,6.7,gold);
   },tilt+.075*worry-.08*joy+.03*voiceLift);
   // The elbows follow the wrists, allowing each character a different
   // reach. Pose offsets are in the facing direction before mirroring.
   for(const j of [1,-1]){
    let wx=32*j-17*yaw*j,wy=seat?77:89;
    const b=beat+.12*life+.14*voiceLift;
    if(pose==='read'||pose==='note'){wx=10+39*j;wy=68+3*life}
    else if(pose==='hold'){wx=17+28*j;wy=56+2*life}
    else if(pose==='listen'&&j<0){wx=-15;wy=23-40*b}
    else if(pose==='cry'&&j<0){wx=-2;wy=4-28*b}
    else if(pose==='stick'&&j>0){wx=57;wy=65-12*b}
    else if(pose==='oath'&&j<0){wx=51+48*beat;wy=66-101*beat}
    else if(pose==='embrace'){wx=47+24*beat;wy=j>0?16:50}
    else if(pose==='sleep'){wx=22*j;wy=35}
    else if(!step){
     if(j>0){wx=34+41*b;wy=79-58*b}
     else{wx=-28+18*b;wy=79-13*b}
    }
    const sx=j*23,sy=15,mx=(sx+wx)/2+j*(j===1?6:14),my=(sy+wy)/2+Math.min(33,Math.max(5,(86-Math.hypot(sx-wx,wy-sy))*.64));
    const c=j>0?dark:light;
    line(sx,sy,mx,my,dark,25);line(mx,my,wx,wy,dark,20);
    line(sx-2,sy,mx-2,my,c,21);line(mx-1,my,wx,wy,c,17);
    line(sx-6,sy+2,mx-6,my-1,'#fff4ce55',2.1);
    const ang=Math.atan2(wy-my,wx-mx);
    xy(wx,wy,1,()=>{
     box(-10,-10,8,20,accent,2);line(-5,-9,-5,9,gold,1.9);
     path('M-1 -6 Q3 -8 8 -7 L15 -4 Q19 1 13 5 L0 6Z',skin,shadow,1.2);
     curve(0,-4,4,-13,10,-10,skin,4);
     line(10,-4,18,-3,skin,3);line(10,0,17,1,glint,1.6)
    },ang)
   }
   if(pose==='read')book(11,66+life*3,.63,o.page??0,.06*life);
   if(pose==='note')xy(12,59+life*3,.71,()=>{
    box(-44,-36,88,60,cream,2);for(let i=0;i<4;i++)line(-35,i*9-24,32,i*9-24,'#9a7953',2);
   },-.13+.05*life);
   if(o.prop)o.prop(a,life,beat);
  },lean*.4);
 },0,z)
}
