import {PI,sin,cos,abs,tau,gold,ivory,ink,blue,seaGreen,clay,clamp,ease} from './poetryBrush.js';

export function read(b){
 const {g,s,p,a,n,level,fill,oval,box,line,area,gradient,wash,glow,move,alpha,text,title,float,sky,hills,water,birds,sprout,palm,table,strokes,book,quill,scroll,letter}=b;
 const u=s.unit, q=ease(p,.11,.79);
 const saffron=gradient(267,0,520,0,'#a75729',gold,ivory,'#c87b34',gold);
 function village(y,d=0){
   for(let i=-1;i<14;i++){
     let x=i*61,h=46+33*abs(cos(i*17));
     move(x,y-d,1,0,()=>{
       box(0,-h,65,h,(i%3)?'#b97852':'#e7a863');
       box(50,-h,14,h,'#6f4039');
       box(4,-h-7,52,8,'#f1bc74');
       for(let j=0;j<3;j++)box(7+j*14,-h+9,8,17,i%3?ink:'#66453f',4);
       fill('M16 0V-22Q26 -44 37 -22V0Z','#493640')
     })
   }
 }
 function landscape(){
   sky(0,602,87+28*p);hills(213,'#446876',.5);village(243);
   box(-24,241,830,233,wash(241,440,'#b4bf6d','#387d5a','#295057'));
   fill('M-31 245Q277 290 331 250T808 267V283Q463 252 339 288T-22 261Z','#ecc577');
   palm(76,281,.95);palm(660,266,.74);palm(717,289,1.21);
   for(let i=0;i<15;i++){
     let z=292+i*9,r=ease(i/15);
     line('#f3d38233',3,-40,z,222+r*144,z+8,780,z-11)
   }
   birds(121+219*p,71,.8)
 }
 function ribbon(x,y,X,Y,k=0,t=q,c=gold){
   const d=new Path2D(), h=Math.min(1,t)*24;
   for(let i=0;i<25;i++){
     let f=Math.min(i,h)/24,xx=x+(X-x)*f,yy=y+(Y-y)*f+4*f*(1-f)*k;
     if(i===0)d.moveTo(xx,yy);else d.lineTo(xx,yy);
     if(i>=h){glow(xx,yy,19,'#ffe387b7');oval(xx,yy,5,5,ivory);break}
   }
   fill(d,null,c,3.8)
 }
 function garden(){
   landscape();
   if(u===1){
     for(let i=0;i<8;i++){
       let j=ease(p,.05*i,.05*i+.46);
       let x=207+i*49+(i%2?110:-110)*j;
       move(x,313-34*sin(j*PI),1,(i%2?1:-1)*j*.6,()=>fill('M-15 4L-20 -11L2 -21L22 -13L15 5Z','#76594b','#493e3b'))
     }
     for(let i=0;i<6;i++)sprout(110+i*111,365+12*cos(i),1.1,.07+.93*ease(p,i*.025+.19,.75+i*.035));
     title('إزالة العائق',380,102,166,p<.46);
     alpha(ease(p,.37,.56),()=>title('تحقّق الأثر',381,184,166))
   }else if(n===2){
     for(let d of [-1,1]){
       const x=380+172*d;
       if(d===-1)fill('M73 115H334L341 135H68Z',ink,gold);
       else for(let j=-1;j<2;j++)area('#fff39d4a',612,88,x+j*70,310,x+j*70+48,310);
       box(x-100,305,200,51,wash(305,356,'#d49758','#904534'),8,ink);
       box(x-109,298,218,12,'#fabe71',4,ink);
       let phase=ease(p,.04,.94);
       sprout(x,298,1.1,.23+(d===1?.77:.25)*phase);
       title(d===1?'ضوء مباشر':'ظلّ',x,86,145,d===1)
     }
     let z=98*ease(p,.2,.87);line(ivory,2,380,321,380,298-z,386,303-z,380,298-z,374,303-z)
   }else{
     water(266,600,blue,.47);
     for(let i=0;i<4;i++)sprout(435+i*64,357,.85,.14+.82*ease(p,.21+i*.055,.76+i*.054));
     if(n===4){
       move(225,208,1,a*.55,()=>{
         oval(0,0,106,106,null,ink,21);oval(0,0,106,106,null,'#c17b43',13);
         for(let i=0;i<14;i++)move(0,0,1,tau*i/14,()=>{
           line(ink,11,0,0,0,108);line('#e7a565',6,0,0,0,109);
           fill('M-19 103L22 100L21 129L-11 130Z',clay,ink);
           line(gold,3,-19,106,16,103)
         });
         oval(0,0,23,23,'#b35c36',ink,3);oval(0,0,10,10,gold,ink)
       });
       line('#5b3c2e',12,181,341,223,213,267,341);
       line('#f9b960',5,181,341,223,213,267,341);
       for(let i=0;i<14;i++){
         const t=(p*3+i/14)%1;
         oval(315+57*t,152+123*t*t,2.5,5,ivory)
       }
       title('الهندسة والزراعة',533,129,220)
     }else{
       fill('M-30 209L151 216L355 286L326 325L114 252L-30 243Z','#875335',ink,2);
       line('#ffc676',9,-24,209,154,216,351,287);
       for(let i=0;i<26;i++){
         let t=(p*2.1+i/26)%1;
         oval(-20+410*t,222+sin(i)*7+Math.max(0,t-.36)*111+4100*Math.max(0,t-.86)**2,11,4,i%2?ivory:seaGreen,null,0,t>.85?.8:.32)
       }
       title('معرفة تنفع الناس',253,113,216)
     }
   }
 }
 function board(){
   table(2);
   function at(j,i){let w=59+6*i;return [380+(j-3)*w,87+i*33+i*i*2]}
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
     area((i+j)%2?'#256268':'#e7bb81',...at(j,i),...at(j+1,i),...at(j+1,i+1),...at(j,i+1))
   }
   line(ivory,3,...at(0,0),...at(6,0),...at(6,6),...at(0,6),...at(0,0));
   function token(x,y,k,c,h=0){
     oval(x,y+3,37*k,9*k,'#161f349e');
     move(x,y-h,k,0,()=>{
       oval(0,-6,30,15,c,ink,2);
       oval(0,-17,30,15,c,ink,2);oval(0,-17,20,10,null,'#fffce5a8',2);
       oval(0,-17,8,4,ink)
     })
   }
   const pos=at(2.5,4.5),fin=at(level%2?1.5:3.5,3.5);
   for(let d of [-1,1]){let loc=at(2.5+d,3.5);oval(...loc,29+cos(a*2)*3,16,null,ivory,2);ribbon(...pos,...loc,-16,ease(p,0,.25),ivory)}
   token(...at(1.5,1.5),.73,clay);token(...at(4.5,2.5),.82,clay);
   let t=ease(p,.29,.65);
   token(pos[0]+(fin[0]-pos[0])*t,pos[1]+(fin[1]-pos[1])*t,.96,gold,77*sin(t*PI));
   token(...at(4.5,4.5),1.08,ivory)
 }
 function proofs(tags){
   table(u===4?2:0);
   const join=u===1&&n===3;
   if(join){
     const k=ease(p,.16,.74);
     for(let i=0;i<3;i++){
       let x=380+(1-i)*(251-64*k),y=110+sin(i+a)*8+k*39;
       ribbon(x,y,380,289,0,k);
       move(x,y,1,(i-1)*(.16-.13*k),()=>{
         scroll(0,0,.52,.79,'',q);
         box(-74,-33,148,66,'#eed195',3);text(tags[i],0,0,24,ink,135)
       })
     }
     glow(380,295,159,'#ffda7794');
     alpha(.18+.82*k,()=>title('القيمة الجامعة',380,290,193))
   }else{
     for(let i=0;i<3;i++){
       let t=ease(p,.06+i*.24,.31+i*.24),x=588-i*208,y=161+42*cos(i*2.7);
       if(i){let Y=161+42*cos((i-1)*2.7);ribbon(x+208,Y,x,y,66,t)}
       glow(x,y,86+t*19,'#fff0c860');move(x,y,1+.06*sin(t*PI),0,()=>{
         oval(0,0,77,77,ink,t>.3?gold:blue,4);oval(0,0,68,68,null,t>.3?ivory:blue,1.2);
         text(tags[i],0,0,24,t>.3?ivory:'#968879',125)
       })
     }
     book(375,322,.68,q);
     quill(450-q*130,294+sin(a*8)*3,.56,.61)
   }
 }
 function balance(){
   table();
   const r=.25*cos(2.1*a)*(1-ease(p,.26,.73));
   fill('M299 355L339 330L366 117L380 90L394 117L421 330L461 355Z',saffron,ink,3);
   move(380,118,1,r,()=>{
     fill('M-215 -12L0 0L215 -12L217 2L0 19L-217 2Z',saffron,ink,3);
     for(let d of [-1,1])move(d*200,0,1,-r,()=>{
       line(gold,3,-85,147,0,0,85,147);
       line('#ce823e',2,0,0,0,149);
       fill('M-89 141H89Q60 208 -1 193Q-60 208 -89 141Z',saffron,ink,3);
       oval(0,142,90,10,'#975b33',ivory,1.5);
       box(-57,90-59*(d===1?1-ease(p,.1,.47):0),114,54,ink,6,gold,2);
       text(d===1?'الفرد':'الجماعة',0,117-59*(d===1?1-ease(p,.1,.47):0),23,ivory)
     })
   });
   oval(380,120,26,26,clay,ivory,4);oval(380,120,10,10,gold);
   title('القانون',380,61,132)
 }
 function armillary(x,y,k){
   move(x,y,k,0,()=>{
     oval(0,149,135,18,'#12172391');
     fill('M-100 146Q-99 128 -42 129L-9 80H9L42 129Q99 128 100 146Z',gradient(-74,0,74,0,'#935127',gold,'#ad683b'),ink,3);
     oval(0,0,120,120,'#172a40bd',gold,7);oval(0,0,107,107,null,ivory);
     for(let i=0;i<40;i++)move(0,0,1,i*tau/40,()=>line(gold,2,0,-115,0,i%5?-110:-101));
     move(0,0,1,-.48,()=>{
       for(let i=0;i<3;i++)oval(0,0,abs(94*sin(a*.55+i*PI/3)),96,null,i===0?ivory:'#cc8740',4);
       oval(0,0,96,27,null,gold,3);
       oval(94*cos(a*.63),27*sin(a*.63),11,11,ivory);
       line(gold,4,0,-136,0,136);oval(0,-136,9,9,clay,gold)
     });oval(0,0,21,21,'#e9a042',ivory,3);glow(0,0,61)
   })
 }
 function science(){
   table(1);
   if(n===1){
     for(let i=0;i<32;i++)oval(i*277%750,31+i*181%207,1.45+sin(a+i),1.45+sin(a+i),ivory);
     armillary(486,184,1.13);
     book(193,268,.75,ease(p,.38,.93));
     quill(157+44*cos(a),253+7*sin(6*a),.96,.49+.06*sin(a))
   }else if(n===2){
     sky(2,492,88);hills(187,'#764b54');hills(236,ink,1);
     for(let i=0;i<4;i++)palm(120+i*177,231,.6);
     birds(200+p*240,81);
     book(380,270,1.28,ease(p,.21,.72),'المقارنة','اللغة',q);
     alpha(ease(p,.37,.57),()=>title('قبل إصدار الحكم',382,104,216))
   }else if(n===3){
     armillary(541,169,.82);book(252,264,.82,q);
     for(let i=0;i<3;i++)move(145+i*58,255+(i%2)*20-133*(1-ease(p,.05*i,.31+.05*i)),.8+i*.24,(i-1)*.28,()=>{
       fill('M-24 -45L0 -93L24 -48L23 -4L0 5L-24 -4Z',i===0?clay:seaGreen,ink,2);
       area('#ffffff85',0,-93,-23,-45,-3,-34,22,-48);
       area('#05274280',-3,-34,22,-48,22,-4,0,5)
     });
     title('الجماهر',214,323,164);title('القانون المسعودي',538,323,225)
   }else if(n===4){
     armillary(335+62*q,176,1.08);
     for(let i=0;i<8;i++){
       const t=ease(p,.02*i,.45+.036*i);
       move(556+i%2*57+t*263,327-14*Math.floor(i/2)-sin(PI*t)*36,1,PI*t,()=>{
         oval(0,0,33,13,'#c57c32',ink,2);oval(0,-7,33,11,'#ffd079','#cb7831',2)
       })
     }
     title('القياس',141,204,128);book(163,312,.52,q)
   }else{
     scroll(549,197,.94,.92,'الخبر',1);
     scroll(211,197,.94,.52+.4*q,'التقويم',ease(p,.4,.92));
     ribbon(512,312,263,312,34,q);
     quill(309-147*((p*4)%1),194+21*Math.floor(p*4),.57,1.18)
   }
 }


 function city(){
   sky(n===4?1:2,592,90+31*p);hills(212,'#895364',1);hills(238,'#523d54',.4);
   birds(591-335*p,84,.9);
   village(278);
   function dome(){
     move(382,229,1.06,0,()=>{
       box(-138,-36,276,69,blue,1,ink,3);
       for(let i=-4;i<=4;i++){
         move(i*29,-4,1,0,()=>{
           fill('M-11 25V-3Q-11 -17 0 -24Q11 -17 11 -3V25Z',i?i%2?'#0f3343':'#103a50':ink,gold,1);
           if(i)line('#76b9ba',1,0,22,0,-19)
         })
       }
       box(-105,-58,210,26,'#256476',3,gold,3);
       for(let i=-5;i<=5;i++)box(18*i-4,-53,8,15,ink,4);
       fill('M-95 -57C-95 -123 -15 -142 0 -155C15 -142 95 -123 95 -57Z',
         gradient(-90,0,90,0,'#ad5d24','#efb74a','#ffe4a1','#cd8b34','#964527'),ink,2);
       for(let i=-3;i<=3;i++)fill('M0 -153Q'+i*23+' -116 '+i*22+' -60',null,'#91491e82',1);
       line(gold,3,0,-179,0,-148);oval(0,-156,5,5,gold);
       box(-109,-65,218,9,gold,2,ink,1.5);
       box(-148,28,296,9,'#f8c686',2,ink)
     })
   }
   dome();
   box(-20,268,810,212,wash(270,443,'#ca8351','#873934','#3b2c3c'));
   if(n===1||n===3){
     for(let j=0;j<4;j++){
       let y=267+29*j;
       for(let i=-1;i<=10;i++){
         const z=ease(p,(n===1?j:3-j)*.115+(i+1)*.027,.36+(n===1?j:3-j)*.115+(i+1)*.027);
         let x=i*80+(j%2)*40;
         move(x,y+(n===1?1:-1)*(1-z)*(n===1?140:37),1,(1-z)*.23,()=>{
           alpha(n===1?1:z,()=>{
             box(0,0,79,28,wash(0,29,i%2?'#ecb16f':'#d68c5d','#b16c4d'),3,'#542f33',1.8);
             line('#ffe29f',2,3,3,74,3);line('#663e3c9c',1,21,8,48,11,61,8)
           })
         })
       }
     }
     if(n===1){
       ['الكنعانيون','اليبوسيون','القدس'].forEach((t,i)=>alpha(ease(p,.06+i*.21,.24+i*.21),()=>title(t,592-i*211,319,146)))
     }else{
       for(let i=0;i<5;i++)move(94+143*i,267,1,0,()=>{
         box(-34,-28,68,29,'#e8a563',1,ink);box(-18,-13,36,13,'#704440')
       })
     }
   }else if(n===4){
     for(let i=-2;i<=2;i++){
       ribbon(380+168*i,379,380,258,19+i*7,ease(p,.03*abs(i),.60+abs(i)*.035))
     }
     alpha(ease(p,.55,.78),()=>{glow(380,245,130);title('القدس',380,260,138)})
   }else{
     scroll(263,219,.99,ease(p,.05,.58),n===2?'العهدة العمرية':'الواقعة',q);
     if(n===2){
       alpha(ease(p,.35,.69),()=>title('الأمان',579,313,135));
       quill(371-q*182,225+21*q+4*sin(6*a),.72,1.17)
     }else{
       let z=ease(p,.36,.62),h=120*(1-z+ease(p,.68,.88));
       alpha(z,()=>{oval(334,274,28,25,'#96312d',gold,3);oval(334,274,20,18,null,ivory);line(gold,3,321,271,333,281,345,263)});
       move(334,272-h,1,.07*cos(a),()=>{
         fill('M-32 0V-17H-18L-9 -37Q-44 -85 0 -88Q44 -85 9 -37L18 -17H32V0Z','#743c2f',ink,2);
         box(-32,-13,64,15,gold,3,ink)
       });
       ribbon(443,295,594,295,28,ease(p,.55,.84));
       title('الدلالة',594,290,119,p>.7)
     }
   }
 }
 function council(){
   table(2);
   if(n===3){
     oval(380,248,310,110,'#2d2028');
     oval(380,236,310,115,wash(147,340,'#774c3d','#d38a4e'),gold,4);
     oval(380,236,295,104,null,'#69393b',3);
     for(let i=-1;i<2;i++){
       let t=ease(p,.06+.045*(i+1),.55+i*.08);
       move(380+i*(390-203*t),235+58*abs(i)-105*(1-t),.44,.26*i,()=>scroll(0,0,1,.95,'',1));
       alpha(ease(p,.43,.67),()=>ribbon(380+i*177,222,380,95,-21,ease(p,.42,.73)))
     }
     alpha(ease(p,.38,.58),()=>title('الرأي بعد المناقشة',380,95,240));
     quill(488+38*cos(a),284+7*sin(a*4),.69,.81)
   }else{
     book(380,251,1.44,ease(p,.16,.78),'التعليل','الدليل',ease(p,.24,.75));
     for(let i=-1;i<2;i++){
       let t=ease(p,.09*(i+1),.57+.16*i);
       alpha(t,()=>{glow(380+i*195,97,100);title(['الزراعة','الهندسة','الطبّ'][i+1],380+i*195,97,160) })
     }
   }
 }
 function dignity(){
   if(n===1){
     table(2);scroll(367,209,1.25,.93,'الحجّة',1);
     const x=491-236*q,y=220+28*sin(a*1.5);
     line(ink,23,x+60,y+55,x+132,y+116);line('#ab5930',13,x+60,y+55,x+132,y+116);
     oval(x,y,87,87,'#135b5ce8',ink,11);oval(x,y,87,87,null,gold,6);
     text(p<.46?'لماذا؟':'الدليل',x,y,32,ivory,126);
     fill('M'+(x-56)+' '+(y-42)+'q33 -32 77 -25',null,'#fffae492',6);
     quill(163,332,.88,-.3)
   }else if(n===2){
     sky(0,380,172);hills(304,blue,.62);
     for(let d of [-1,1]){
       let z=ease(p,.33,.73);
       move(380+d*(33+174*z),223+97*z*z,d,-d*z*.46,()=>{
         for(let j=5;j>0;j--){
           let x=42+j*64,w=j%2?14:40;
           oval(x,0,51,w,null,ink,24);oval(x,0,51,w,null,'#a8bbb8',15);
           oval(x,0,51,w,null,'#657582',6)
         }
         fill('M85 -17Q79 -46 38 -41Q-21 -37 -22 -6 M-22 8Q-19 43 34 41Q89 40 92 7',null,ink,25);
         fill('M85 -17Q79 -46 38 -41Q-21 -37 -22 -6 M-22 8Q-19 43 34 41Q89 40 92 7',null,'#b6c6bf',17)
       },1)
     }
     birds(288+155*p,116-30*q,1.1,4);
     for(let i=0;i<9;i++){
       const t=ease(p,.39,.68);
       alpha(1-t,()=>line(gold,4,380+15*cos(i*.7),224+15*sin(i*.7),380+t*111*cos(i*.7),224+t*111*sin(i*.7)))
     }
   }else if(n===3){
     sky(2,419,124);hills(194);village(287);birds(280+230*p,109,.61);
     box(0,284,760,171,wash(284,444,'#f7bc71','#b26147'));
     palm(298,296,.68);palm(481,302,.79);
     for(let d of [-1,1])move(380,0,d,0,()=>{
       fill('M0 0H380V444H214V206Q199 97 0 32Z',wash(0,440,'#261c30','#452b30'),gold,4);
       move(215,0,-(1-.91*ease(p,.07,.76)),0,()=>{
         fill('M0 424V207Q16 101 216 32V371Z',gradient(0,0,215,0,'#532927','#a15734','#42222a'),ink,4);
         for(let i=0;i<=6;i++)line('#d68e48',2,23+i*29,162-18*i,23+i*29,410-7*i);
         for(let i=0;i<3;i++)line(ink,14,4,199+86*i,214,174+83*i);
         oval(159,232,16,21,null,gold,5)
       },1)
     },1)
   }else if(n===4){
     sky(0,560,114);hills(284,'#535668',1);water(287,560,blue,.43);
     let t=ease(p,.25,.86);
     move(135+410*t,274-123*t+10*sin(a*2),1.08,-.11,()=>{
       move(0,0,1,.16,()=>fill('M-24 18Q-95 -82 -60 -136Q-42 -99 16 -59Q36 -40 30 -14Z','#bacfca'),.4+.57*cos(a*3));
       fill('M-108 25L-64 -6Q-5 9 34 -43Q65 -71 80 -40L104 -35L80 -30Q71 31 18 32L-49 21L-105 48Z',ivory,'#86746e',1.8);
       oval(65,-42,4,4,ink);area(gold,80,-40,101,-35,80,-31);
       move(-15,7,1,-.29,()=>fill('M-22 -9Q-51 -36 -72 -110L-51 -101L-58 -123L-32 -107L-38 -136Q52 -101 56 -40Q56 15 -22 -9Z',wash(-138,3,'#fff6d7','#c7ddd9'),'#806a69'),.29+.84*sin(a*3));
       line('#254842',2,93,-36,124,-46);oval(119,-49,13,4,'#669555',null,1,-.69)
     })
   }else{
     sky(1,508,88);hills(162,ink);water(167,508,'#305565',.24);
     for(let i=0;i<5;i++){
       const t=ease(p,i*.095,.55+i*.11);
       alpha(sin(PI*t),()=>oval(350,253,317*t,103*t,null,i%2?gold:seaGreen,4-2*t))
     }
     glow(350,252,78);oval(350,253,12,7,ivory);
     alpha(ease(p,.36,.69),()=>title('أثر الكرامة',346,100,178))
   }
 }
 if(u===1){
   if(n===1)garden();
   if(n===2)board();
   if(n===3)proofs(['الصحة','التعليم','الإنتاج']);
   if(n===4)balance();
   if(n===5)proofs(['تعريف','مثال','نتيجة'])
 }else if(u===2)science();
 else if(u===3)city();
 else if(u===4){if(n===3||n===5)council();else garden()}
 else dignity()
}
