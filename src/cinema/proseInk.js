import {ink,light,rose,teal,gold,mix,T,P,sin,cos,max,min} from './proseAtelier.js';

// The article desk. A single example grows from scattered observations into an argument.
export function article(a){
 const {g,j,p,t,f,k,rect,dot,line,run,paper,start,end,blend,label,shade,v,h,desk,bulb,book,mote}=a;
 rect(-60,-60,880,570,v(0,435,'#162340','#315664'));
 for(let l=0;l<3;l++){
  for(let i=0;i<23;i++){
   const x=i*34,y=125*l+85,u=69+23*sin(i+l);
   rect(x,y-u,31,u,['#145257','#663b42','#334059','#562e40'][i%4],4);
   rect(x+4,y-u+11,22,3,'#dfb05a62');rect(x+4,y-17,22,4,'#dfb05a62')
  }
  rect(-20,125*l+84,800,11,'#302036')
 }
 desk('#744744',210);
 bulb(j%2?96:660,-3,1.08,.77+.1*sin(t));
 function feather(x,y,z,b){
  start(x,y,z,b);
  run([0,0,10,-35,[-1,-83,44,-170,128,-221],122,-188,111,-173,121,-179,117,-159,86,-130,113,-150,[94,-83,21,-47,18,-24]],v(-189,0,'#14abab','#123854','#30254e'));
  for(let i=0;i<11;i++){
   const r=(i+1)/12,X=70*r*r+43*r,Y=-30-173*r;
   line([X,Y,[X+19,Y-6,X+(1-r)*40+6,Y-25]],'#83c0b17a',1.6)
  }
  line([1,-3,[23,-90,117,-209]],light,2.8);
  run([0,0,5,-35,18,-30],gold);line([1,0,8,-18],ink,1.2);end()
 }
 if(j===1){
  for(let i=0;i<3;i++)book(101,383-i*31,.85,'',[rose,teal,gold][i],i*.035);
  paper(390,215,388,355,-.036);
  label('فناء المدرسة',391,79,32,'#833345');
  const a=f(.18,.55),x=514-239*a,y=197-5*sin(T*3*a);
  for(let l=0;l<3;l++){
   const text=['الظلّ وقت الظهيرة','زراعة الأشجار','سلامة الممرات'][l],y=162+78*l;
   blend(l?f(.19+l*.18,.4+l*.19):1);label(text,390,y,29,ink,300);end();
   line([260,y+29,513,y+29],'#be8a5f5c')
  }
  line([514,197,x,y],'#bb5c40',4);dot(x,y,3,ink);
  feather(x+47*(1-a)-145*f(.55,.78),y-58*(1-f(.01,.18))+66*f(.55,.79),.79,-1.3+.09*sin(t*2))
 }else if(j===2){
  const d=f(.035,.43);
  paper(380,235,324+313*d,300);
  for(const i of [-1,1]){
   const x=380+i*(79+79*d);
   start(x,228,.56+.44*d,0,1);label(i===1?'بيان مباشر':'صورة أدبية',0,-96,29,'#823747');
   if(i===1){
    const b=f(.33,.89);
    for(let j=0;j<3;j++){
     const c=85+j*21,L=(b+j*.045)*c;
     rect(-82+j*63,68-L,43,L,h(-82+j*63,-39+j*63,teal,'#146766'),5)
    }
    line([-104,69,101,69],ink,3);label('اتّساع الاستعارة',0,102,25)
   }else{
    book(0,64,.9,'',rose);
    for(let i of [-1,1]){
     const O=f(.27,.84);start(i*22,51,i*.84,-i*(.8*O+.26),.73);
     for(let j=0;j<5;j++){
      start(0,0,1,j*(.08+.19*O));run([0,0,[-11,-44,18,-85,85,-96],86,-36,[32,-25,28,-22,0,0]],'#fff2c7','#bb8654',1.5);end()
     }end()
    }
    label('الكتاب يستعيد صلته',0,102,24,ink,246)
   }end()
  }
  rect(366,87,29,294,h(366,395,'#6f374100','#652a366d','#6f374100'))
 }else if(j===3){
  const parts=[['القضية','مكان للمطالعة'],['التعليل','الضجيج يشتّت'],['النتيجة','نجرب قاعة هادئة']];
  for(let i=0;i<3;i++){
   const r=i?f(.025+i*.24,.24+i*.24):1,x=605-225*i;
   start(x,160+i*55-400*(1-r),1,(i-1)*.032+.24*(1-r));
   paper(0,0,200,194);dot(0,-54,29,[teal,gold,rose][i]);
   label('١٢٣'[i],0,-56,32);label(parts[i][0],0,1,25,'#873947');label(parts[i][1],0,45,24,ink,178);end();
   if(i){
    blend(r);line([x+146,136+i*55,x+83,136+i*55],ink,6);run([x+77,136+i*55,x+94,126+i*55,x+94,146+i*55],ink);end()
   }
  }
  label('لأنّ',500,403,27,light);label('لذلك',270,403,27,light)
 }else if(j===4){
  const r=f(.09,.56),x=597-r*260+30*sin(t),y=114+r*115+25*sin(t*.8);
  function record(){
   paper(333,223,456,358);
   label('سجلّ استعارات المكتبة',333,87,30,'#753b45');
   for(let i=0;i<5;i++){
    const Y=118+i*51;line([142,Y,525,Y],'#ad7458',1);
    for(let j=0;j<5;j++){
     const X=190+j*75;
     if(i===0)line([X-23,Y,X-23,373],'#caa16f');
     line([X-9,Y+23,X,Y+32,X+16,Y+12],(i+j)%4===0?'#953947':'#23645e',3)
    }
   }
  }
  record();start(x,y);dot(5,4,97,'#22123070');
  line([61,67,211,213],'#391c31',34);line([66,69,209,210],'#864835',25);line([85,84,179,175],'#e39560',5);
  g.save();g.beginPath();g.arc(0,0,89,0,T);g.clip();g.scale(1.35,1.35);g.translate(-x,-y);record();end();
  dot(0,0,94,'#20bfba17',94,0,gold,10);dot(-30,-50,37,'#ffffff49',12,-.52);end()
 }else{
  paper(386,220,562,363);label('نتعاون في العمل',386,353,27);
  for(let i=0;i<3;i++){
   const X=386+(i-1)*158,r=f(.04+i*.1,.42+i*.13),q=1-r;
   const Y=i===1?103:183;
   const x=386*q*q+2*386*r*q+X*r*r,y=322*q*q+2*(Y+18)*r*q+Y*r*r;
   line([386,322,[386,322*q+(Y+18)*r,x,y]],'#285651',6);
   for(let n=0;n<4;n++){
    start(x,y,f(.2+i*.12,.62+i*.12),.9*n-1.57+.13*cos(t+n));run([0,0,[-22,-19,-8,-46,0,-50],[12,-39,18,-20,0,0]],n%2?'#3d8771':'#1a6556');end()
   }
   dot(x,y,16*r,[rose,gold,'#df7049'][i]);blend(f(.33+i*.105,.57+i*.12));rect(X-60,Y+24,120,44,light,9);label(['الثمرة','المسؤولية','العمل'][i],X,Y+45,24);end()
  }
 }
 mote()
}


// Neighbours, the responsibility shared between both banks, and a balanced prose cadence.
export function solidarity(a){
 const {g,j,p,t,f,rect,dot,run,line,start,end,blend,label,shade,v,h,desk,bulb,book,mote,houses,sky,waves,palm,birds,person,ribbons,hand,door}=a;
 sky(j%2?3:1,200,243,41);birds(400,67,4);houses(218,.77,-64*p);waves(217,230);
 if(j===1){
  ribbons(54);desk('#854638',313);
  for(let i=0;i<4;i++){
   const s=i%2?-1:1;
   person(s>0?65+i*25+136*p:640-i*35-116*p,368+19*sin(i),s*(.75+i*.11),[rose,teal,'#c66246',gold][i],sin(t*7+i),.2+.3*cos(t+i))
  }
  for(let i=0;i<7;i++){
   start(72+((i*91+232*p)%731),70+(i*58%210)+45*sin(t+i),1,i+t*2);dot(0,0,14,i%2?'#e67454':gold,5);end()
  }
 }else if(j===2){
  for(let s of [-1,1]){
   rect(s<0?-20:612,265,167,184,ink);rect(s<0?-20:600,255,180,19,rose,5)
  }
  line([92,280,[377,312,657,280]],'#e29b64',5);
  for(let i=0;i<9;i++){
   const r=f(.07+.059*i,.24+.059*i),x=172+52*i,y=253+20*sin(i*P/8);
   blend(.2+.8*r);start(x,y-320*(1-r),1,.86*(1-r));
   rect(-25,-5,50,28,'#793947',4);rect(-25,-5,50,17,v(-5,12,'#ffeb98','#c76e43'),3);
   line([-19,-1,13,4],'#7f4238');end();end()
  }
  for(let i of [-1,1]){
   const r=f(.53,.98);person(380+i*(288-235*r),250+20*r,-i*.94,i<0?teal:rose,sin(t*6)*sin(P*r),r)
  }
 }else if(j===3){
  for(let i of [-1,1])rect(i<0?-10:554,329,220,141,ink);
  for(let i=-5;i<=5;i++){
   const r=f(.03+(5-Math.abs(i))*.086,.202+(5-Math.abs(i))*.086);
   start(380,338-292*(1-r),1,i*.277+(1-r)*.21);
   run([-23,-164,-31,-226,31,-226,23,-164],v(-226,-164,i?light:gold,i?'#c47d55':'#bf583a'),ink,2);end()
  }
  for(let i=-1;i<=1;i++){
   const x=380+209*i;
   blend(f(i?.12:.55,i?.48:.9));
   rect(x-83,46,166,47,'#122940e8',18);
   label(['مقارنة','شاهد ديني','تفسير اجتماعي'][i+1],x,69,22,light,146);end()
  }
 }else if(j===4){
  const r=f(.155,.821);
  hand(177+69*sin(P*r),282,1.63,.08,teal);hand(581-82*sin(P*r),280,-1.63,-.035,rose);
  for(let i=0;i<3;i++){
   let rr=f(.06+.118*i,.59+.122*i);
   start(220+328*rr,217-70*sin(P*rr)-12*i,1,.16*sin(T*rr));
   dot(0,4,35,'#914336',26);dot(0,0,35,v(-30,22,light,'#eda74f'),25);
   dot(0,-1,27,null,20,0,'#b56b3e',2);line([-9,8,3,-11,12,7],'#9b4f2c',4);end()
  }
 }else if(j===5){
  desk('#994c42',313);rect(215,-10,330,345,v(0,320,'#3f3448','#754043'));
  const r=f(.27,.78);door(380,334,1.28,r);person(112+251*f(.03,.7),377,1.07,teal,sin(6*t)*(1-r),r*.69);
  blend(r);label('الكرامة',399,161,31);end()
 }else{
  desk('#793944',334);
  const b=.284*(1-f(.1,.74))*cos(t*2),Y=125;
  run([356,361,373,84,387,84,404,361],h(356,404,'#ad5936',gold,'#964536'));
  rect(281,352,198,27,'#362537',7);rect(297,337,166,27,gold,9);
  start(380,Y,1,b);line([-220,0,220,0],ink,15);line([-220,0,220,0],gold,7);dot(0,0,19,ink);dot(0,0,12,gold);
  for(let i of [-1,1]){
   start(i*213,0,1,-b);dot(0,0,12,gold);
   line([-91,143,0,0,91,143],light,3);
   run([-95,141,95,141,[12,221,-95,141]],v(141,177,gold,'#ae5342'));
   rect(-71,83,142,54,i===1?teal:rose,6);
   label(i===1?'يواسي':'يحفظ',0,109,26);end()
  }
  end()
 }
 mote(12)
}
