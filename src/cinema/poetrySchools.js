import {PI,sin,cos,abs,tau,gold,ivory,ink,blue,seaGreen,clay,clamp,ease} from './poetryBrush.js';

export function schools(b,cast){
 const {g,s,p,a,n,level,fill,oval,box,line,area,gradient,wash,glow,move,alpha,text,title,float,sky,hills,water,birds,sprout,palm,table,strokes,book,quill,scroll,letter}=b;
 const {run,pier,traveler,ship,rock,ridge,eagle,songbird,tree,sounds}=cast;
 const q=ease(p,.08,.91),u=s.unit;
 function lamp(x,y,k=.97){
   move(x,y,k,0,()=>{
     glow(0,-89,104+62*q+6*sin(a*3),'#ffa944bd');
     oval(0,4,47,11,ink,gold,2);
     line('#bd7744',12,0,-4,0,-36);
     fill('M-29 -40Q-41 -84 -21 -132H21Q41 -84 29 -40Z','#eab6635f',gold,3);
     move(0,-44,.9,.14*sin(a*5),()=>fill('M0 0Q-30 -25 5 -71Q4 -48 16 -36Q35 -12 0 0Z',wash(-57,0,ivory,'#ffc662')), .55+.46*q);
     fill('M-41 -38H41L28 -22H-28Z','#8b5038',ink,2);
     fill('M-42 -128Q0 -141 -9 -159H9Q0 -141 42 -128Z',clay,ink,2)
   })
 }
 function diwan(){
   if(n===1){
     sky(1,486,123);hills(236,blue);
     for(let j=0;j<5;j++)box(29+j*184,0,19,262,'#2f2634');
     box(0,145,760,12,'#452636');
     pier(260);
     for(let i=0;i<3;i++){
       const t=ease(p,.11*i,.53+.13*i);
       move(402+(1-t)*175*(1-i),331-92*t+47*i,.84,(1-t)*.18*sin(a+i),()=>{
         fill('M-216 -57L122 -68Q164 -31 132 -9L-210 -1Z',i===1?blue:clay,ink,4);
         line(gold,4,-211,-49,116,-61);line(gold,4,-198,-8,110,-16);
         for(let j of [-207,96])line(gold,5,j,-47,j,-14);
         text(['شكري','العقّاد','المازني'][i],-51,-31,29,ivory,162)
       })
     }
     lamp(609,323,.84)
   }else if(n===2){
     table(2);
     letter(379,273,1.12,ease(p,.27,.72),'وحدة القصيدة');
     for(let d of [-1,1]){
       const x=380+d*242,j=ease(p,.12,.88);
       sprout(x,308,1.26,.15+.84*j);
       run(x,280,380+d*111,237,j,-86,seaGreen)
     }
     alpha(q,()=>title('كل جزء يؤدي وظيفة',380,82,245))
   }else if(n===3){
     sky(1,223,105);hills(229,'#5f5370');hills(266,ink,.92);
     box(-8,254,779,211,wash(254,425,'#6e655f','#323244'));
     fill('M69 252H108Q321 266 388 290Q554 270 613 252H663Q499 289 439 305L514 447H237L341 300Z','#bc9276');
     tree(33,292,1.27);tree(734,303,1.33,-1);
     traveler(228+161*ease(p,.01,.51),344,.96,1,a*2.3,.22*q,ink,1-ease(p,.35,.51));
     alpha(ease(p,.34,.56),()=>{title('الفكر',201,158,130);title('الوجدان',557,158,144)})
   }else{
     table(1);
     const x=n===5?191:379;
     move(x,225,.97,0,()=>{
       fill('M-100 100Q-77 34 -105 -67T0 -138Q129 -168 101 -43L102 106Z',wash(-137,126,'#9b4245','#642636'),ink,4);
       fill('M-81 83Q-62 -22 -84 -76Q-63 -137 0 -108Q69 -137 84 -76Q62 -15 81 83Z',wash(-121,101,'#642635','#b45148'),gold,2);
       for(let i=-1;i<2;i++)for(let j=0;j<3;j++)oval(i*52,-74+j*37,4,5,gold)
     });
     pier(266);
     if(n===4){
       book(414,301,.82,ease(p,.09,.47),'الأثر','الغياب',q);
       quill(501-78*q,326+4*sin(a*5),.67,1.36);
       alpha(ease(p,.47,.74),()=>title('بقاء السيرة',389,158,156))
     }else if(n===5){
       const t=ease(p,.22,.64);
       text('أين ميّ؟',192,185,28,ivory,146);
       book(486,258,1.11,t,'السيرة','استحضار',q);
       run(270,152,481,115,ease(p,.3,.69),-37);
       alpha(t,()=>title('الأمر',513,106,125))
     }else{
       lamp(384,319,1.07);
       run(541,192,220,192,q,-99);
       title('حضورها',580,189,145,p<.56);title('أخلاقها',182,189,145,p>.49)
     }
   }
 }
 function flower(x,y,k,t){
   move(x,y,k,.11*sin(a*1.6),()=>{
     sprout(0,0,1,.95,4);
     move(1,-125,.61+.42*t,.18*sin(a),()=>{
       for(let i=0;i<9;i++)move(0,0,1,i*tau/9,()=>oval(0,-21,12,23,i%2?'#f49c69':'#d85253',ink,1));
       oval(0,0,16,16,gold,ink,1.4)
     })
   })
 }
 function pulse(variable=false){
   table(variable?2:1);
   const bars=variable?[3,5,2]:[4,4,4,4];
   let before=0;
   const total=bars.reduce((v,w)=>v+w,0);
   const beat=(.08+.92*p)*total;
   for(let row=0;row<bars.length;row++){
     const y=(variable?105:74)+(variable?89:69)*row,z=bars[row];
     const name=variable?'تفعيلة':row%2?'ب':'أ';
     line('#e5c99176',2,95,y+13,650,y+13);
     for(let j=0;j<z;j++){
       const step=j+before,t=ease(beat-step,-.36,.44),x=603-j*(variable?112:134);
       const c=variable?gold:(row%2===0?seaGreen:'#ff9277');
       move(x,y-10*sin(t*PI),1,0,()=>{
         if(variable){
           box(-48,-19,96,48,t>0?blue:ink,12,c,1.4);
           text(name,0,6,23,t>.4?ivory:'#b7c2c9',78)
         }else {
           for(let i=-2;i<=2;i++)box(i*13-4,6-abs(sin(i*.84+step*.72))*16*t,8,10+abs(sin(i*.84+step*.72))*35*t,t>.2?c:'#847581',4);
           if(j===z-1){oval(-69,6,21,21,ink,c,2);text(name,-69,5,22,ivory)}
         }
         if(beat>=step&&beat<step+1)glow(0,6,59,'#ffcd7b6e')
       })
     }
     before+=bars[row]
   }
   title(variable?'يتفاوت عدد التفعيلات':'نموذج لتنوّع القوافي',380,341,286)
 }
 function apollo(){
   if(n===1){
     table();
     for(let i=0;i<8;i++){
       let t=ease(p,.04*i,.39+.05*i);
       move(380+cos(i*2.9)*360*(1-t),203+sin(i*3.3)*135*(1-t),1,(1-t)*cos(i*7)*.6-.07,()=>{
         box(-111-i*.9,-145,218,286,ivory,5,ink,2);strokes(-89,-119,174,14);
         if(i===7)alpha(ease(p,.31,.62),()=>{
           box(-117,-147,224,290,blue,3,ink,3);box(-103,-133,196,262,null,3,gold,2);
           text('أبولو',-5,-78,52,ivory);text('مجلّة الشعر',-5,89,22,ivory);
           for(let j=0;j<9;j++)move(-6,4,1,tau*j/9,()=>line(gold,3,0,-44,0,-58));
           oval(-6,4,33,33,gold,ink,2)
         })
       })
     }
   }else if(n===3)pulse();
   else{
     sky(0,489,155-71*q);hills(226,'#426868',1);
     box(-14,221,800,240,wash(221,435,'#bdc762','#407450','#1d3542'));
     fill('M167 229Q801 259 423 298T366 462H-25Q20 331 323 293T142 236Z',wash(229,366,'#75b9b1','#245676'));
     for(let j=0;j<18;j++){
       const t=(p+j/18)%1;
       let x=197+312*sin(t*PI*1.47)+27*sin(j),y=235+111*t;
       line('#ceeac579',2,x,y,x+21,y+1)
     }
     if(n===4){
       for(let i=0;i<6;i++)palm(105+i*116,261+i%2*39,.62+.36*abs(sin(i)));
       birds(121+393*q,76,1.05,4);
       for(let j=0;j<9;j++)sprout(413+j*46,349,.77,.61+.32*ease(p,.1,.85))
     }else if(n===5){
       alpha(1-ease(p,.08,.72),()=>box(-15,-10,800,480,'#171b3db0'));
       sprout(376,341,1.52,.11+.86*q,6);
       for(let d of [-1,1])run(380+d*234,141,380+d*22,298,q,115);
       move(162,137,1,0,()=>{
         fill('M38 -40A58 58 0 1 0 38 40A51 51 0 0 1 38 -40',gold)
       });
       line(gold,16,604,86,604,193);line(gold,16,572,124,637,124)
     }else if(n===6){
       tree(731,341,1.19,-1);move(551,179,-1,0,()=>songbird(0,0,.99),1);
       sounds(523,126,229,211,.91);
       for(let i=0;i<4;i++)flower(71+i*78,327+19*sin(i),i===2?.98:.72,q);
       for(let j=0;j<17;j++){
         const v=(p*1.2+j*.161)%1;
         alpha(q*sin(PI*v),()=>oval(229+41*sin(j+v*7)-102*v,198-138*v,5,8,j%2?ivory:gold,null,1,v*PI))
       }
       palm(35,278,.74);title('عطر النغم',468,291,168)
     }else{
       tree(62,327,1.05);songbird(197,179,.91);
       const t=ease(p,.23,.86);
       sounds(236,128,542,192,.85);
       for(let i=0;i<3;i++)flower(550+i*72,318+29*(i%2),i===0?1.02:.75,t);
       for(let j=0;j<17;j++){
         const v=(p*1.2+j*.161)%1;
         alpha(t*sin(PI*v),()=>oval(550+32*sin(j+v*7)+114*v,191-123*v,5,8,j%2?ivory:gold,null,1,v*PI))
       }
       title('السمع',170,339,127);title('الشمّ',574,339,127,p>.39)
     }
   }
 }
 function emigrants(){
   if(n===1){
     sky(5,543,82);hills(189,blue);water(190,543);
     rock(17,311,1.28);palm(91,254,.98);
     ship(273+356*q,303-75*q,.88-.45*q);
     birds(217+178*q,77,.86,4)
   }else if(n===2){
     table(2);
     for(let i=0;i<2;i++){
       const x=565-i*375,y=178+i*39;
       scroll(x,y,.89,.83,['الرابطة القلمية','العصبة الأندلسية'][i],0);
       text(i?'البرازيل  ١٩٣٣':'نيويورك  ١٩٢٠',x,y+7,23,ink,202);
       strokes(x-101,y+36,198,2,q)
     }
     run(542,297,176,335,q,18);quill(542-366*q,297+37*q+18*sin(PI*q),.79,.97)
   }else if(n===3){
     sky(0,412,95);hills(239,blue);water(255,417);
     pier(302);tree(77,349,1.25);tree(686,352,1.23,-1);
     for(let j=0;j<7;j++){
       const x=126+520*((j/7+p*1.8)%1);
       move(x,136+32*sin(x*.02+a)+26*cos(j),.79,.47*sin(a+j),()=>fill('M-27 0Q-13 -16 28 0Q-6 23 -27 0Z',j%2?gold:seaGreen,ink,1))
     }
     traveler(379,313,.72,-1,0,.56+.23*sin(a*1.3),ink,0)
   }else if(n===4||n===7){
     table(1);
     const words=['البحر','الرعد والبرق','الريح','الفجر','الشمس','البلبل'];
     for(let j=0;j<6;j++){
       const angle=(j-1)*PI/3-PI/6, x=380+238*cos(angle), y=193+122*sin(angle);
       const t=ease(p,j*.106,.28+j*.105);
       if(n===4)run(380,197,x,y,t,21);
       else run(x,y,380,197,t,-21,j%2?gold:seaGreen);
       title(words[j],x,y,j===1?156:121,t>.48);
     }
     glow(380,195,102+16*sin(a*2));
     oval(380,195,66,66,ink,gold,3);
     text(n===4?'مَن أنتِ؟':'صلة النفس',380,195,22,ivory,118)
   }else if(n===5){
     sky(3,261,98,false);hills(215,ink);water(202,348,'#315367',1.53);
     const flash=1-ease(abs(p-.47),.01,.085);
     alpha(flash,()=>{
       box(0,0,760,438,'#fff9ed52');
       fill('M421 11L292 130L362 121L261 226L417 103L359 107Z',ivory,gold,2)
     });
     for(let i=0;i<7;i++){
       let x=-171+((p*2+i*.167)%1)*955;
       line('#c4e7de8b',2,x,95+i*19,x+77,86+i*19,x+131,91+i*19)
     }
     rock(731,315,1.31);traveler(651,270,.6,-1,0,.72,ink,0)
   }else{
     sky(2,517,227-163*q);hills(219,blue);water(224,517,blue,.36);
     tree(29,339,1.34);
     songbird(218-8*sin(a*1.3),155+8*sin(a*1.3),1.22);
     sounds(263,98,625,202);
     alpha(ease(p,.46,.68),()=>title('الحنين',480,311,148))
   }
 }
 function newVerse(){
   if(n===1){
     sky(2,512,112);hills(173,'#58435c');
     for(let j=0;j<6;j++){
       const x=j*153-42;
       box(x,163,132,143,ink);box(x+6,91+(j%2)*25,25,135,ink);
       for(let i=0;i<3;i++)box(x+i*39+9,180,28,23,j%2?gold:clay);
       for(let i=0;i<4;i++){
         const t=(p*1.9+i*.25)%1;
         alpha((1-t)*.44,()=>oval(x+15+33*t,83-59*t+(j%2)*25,7+21*t,8+12*t,'#c2b69b'))
       }
     }
     pier(281);traveler(88+108*q,302,.84,1,a*3.5,.14,clay,.89);
     book(481,291,.91,ease(p,.26,.84),'الناس','العمل',q)
   }else if(n===2){
     table();const t=ease(p,.5,.91);
     box(417,27,216,325,ink,9,gold,3);
     box(421,35,206,312,wash(36,336,'#bb7552','#f5c787'));
     move(632,355,-1+.91*t,0,()=>{
       box(0,-318,213,318,wash(-308,0,'#8d4a38','#794130'),2,ink,2);
       for(let j=0;j<3;j++)box(14,-304+j*97,184,80,'#5f3234',4,gold,2);
       oval(181,-139,12,12,gold,ink,3)
     },1);
     traveler(331,344,1.31,1,0,.75+.25*cos((p-.28)*tau*4)*(1-t),blue,0);
     alpha(1-t,()=>{for(let i=0;i<3;i++)oval(423,145,14+i*11,14+i*11,null,'#ffdb8e6c',1.8+1.2*sin(a*5))})
   }else if(n===3)pulse(true);
   else{
     ridge();
     if(n===5){
       rock(647,353,1.21);
       fill('M576 363Q581 208 672 252Q691 282 699 366Z',ink);
       const t=ease(p,.17,.74);
       move(349+283*t,345+4*sin(a*5),-(1-.42*t),0,()=>{
         oval(-54,-21,15,15,ivory,ink,2);
         oval(-15,-33,50,33,'#c88a58',ink,2);
         oval(-31,-16,28,19,'#996047',ink,2);
         oval(29,-57,25,25,'#d39966',ink,2);
         for(let i=0;i<2;i++)oval(17+i*14,-94,8,31,'#d5996c',ink,2,-.5+.14*sin(a*4+i));
         oval(37,-62,4,4,ink);oval(54,-51,4,4,ink);
         for(let d of [-1,1])oval(21*d,-4,22,6,'#cfab7e',ink,2,.25*sin(a*4))
       },1-.42*t);
       eagle(147+290*q,109-58*q,.37,-.12)
     }else if(n===4){
       eagle(159+399*q,236-146*q,.81+.12*sin(a),-.43+.29*q);
       alpha(ease(p,.39,.66),()=>title('تجاوز الدعة',384,320,184))
     }else{
       const t=ease(p,.25,.72);
       eagle(126+447*q,124+108*sin(PI*p)-67*t,.71,.24*cos(PI*p)-.28*t);
       for(let i=0;i<2;i++)eagle(62+325*q-i*107,165+70*sin(PI*p)-51*t+i*57,.31,-.32*t);
       run(206,306,513,195,t,31)
     }
   }
 }
 if(u===10)diwan();else if(u===11)apollo();else if(u===12)emigrants();else newVerse()
}
