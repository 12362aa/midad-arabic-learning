import {PI,sin,cos,abs,tau,gold,ivory,ink,blue,seaGreen,clay,clamp,ease} from './poetryBrush.js';
import {actors} from './poetryActors.js';
import {schools} from './poetrySchools.js';

export function verse(b){
 const {g,s,p,a,n,level,fill,oval,box,line,area,gradient,wash,glow,move,alpha,text,title,float,sky,hills,water,birds,sprout,palm,table,strokes,book,quill,scroll,letter}=b;
 const cast=actors(b);
 const {run,pier,traveler,ship,rock,ridge,eagle,songbird,tree,sounds}=cast;
 const q=ease(p,.08,.91),u=s.unit;
 function paths(){
   if(n===1){
     table(2);
     for(let i=0;i<3;i++){
       const x=162+218*i,t=ease(p,.03*(3-i),.55-.05*i);
       run(380,268,x,104,t,-72,i===1?seaGreen:gold);
       alpha(ease(t,.42,.84),()=>title(['الشعر الجديد','الرومانتيكية','الإحياء والبعث'][i],x,90,192))
     }
     book(380,305,.84,ease(p,.14,.63));quill(438-96*q,312+7*sin(a*4),.64,.39+.26*q);
     if(p>.52)for(let i=0;i<3;i++){
       const t=ease(p,.52+.046*(2-i),.85+.045*(2-i));
       alpha(t,()=>title(['الحياة العامة','الوجدان','التراث'][i],162+i*218,188,167))
     }
   }else if(n===2){
     sky(2,556,95);hills(215,'#7d4854');water(214,556,blue,1.4);rock(102,274);rock(688,244,.87);
     ship(175+195*q,267,.54);eagle(61+487*q,179-99*q,.79,-.21);
     title('غربة وحنين',163,333,166,p<.49);title('النسور',588,333,166,p>.49)
   }else{
     box(-10,-10,800,510,ink);
     for(let d of [-1,1]){
       g.save();g.beginPath();g.rect(380+Math.min(0,d)*380,0,380,444);g.clip();
       const x=380+d*190;
       sky(d===1?0:3,380+238*d,77,false);hills(211,d===1?'#2d6561':'#4f5264',.51);
       if(d===1){
         box(369,205,401,228,wash(205,360,'#4c855e','#173746'));
         for(let j=-1;j<=1;j++)sprout(x+109*j,290+14*abs(j),.99,.21+.78*q);
       }else{
         water(214,138,blue,1.3);rock(93,240,.83);
         for(let i=0;i<5;i++)oval(64+62*i,271+19*sin(i),48*((p*3+i*.48)%1),9*((p*3+i*.48)%1),null,ivory,1.7)
       }
       for(let i=0;i<43;i++){
         const t=(p*5+i*.48)%1,X=x-198+387*((i*.624)%1);
         line('#ffefd9a0',i%2?1.3:2,X-22*t,t*274,X-22*t-3,t*274+12)
       }
       title(d===1?'رجاء':'وحشة',x,335,133);g.restore()
     }
     line(ivory,3,380,0,380,369)
   }
 }
 function revival(){
   if(n===1){
     table();scroll(379,121,.69,.93,'البارودي');
     for(let i=0;i<3;i++){
       const x=167+218*i;
       const t=ease(p,.1*(2-i),.50+.075*(2-i));
       run(380,167,x,261,t);
       if(i===1)letter(x,288,.69,ease(p,.31,.75),'مراسلة');
       else {book(x,279,.54,ease(p,.02+.11*i,.58+.12*i));title(i?'مشافهة':'قراءة',x,343,133)}
     }
     quill(597-418*q,306+16*sin(a*3),.52,1.04)
   }else if(n===2){
     sky(5,191,96);hills(187,blue);birds(174+270*q,76);
     for(let i=0;i<11;i++){
       const x=i*86-55,h=58+i*37%77;
       box(x,276-h,88,h,i%2?blue:ink);
       for(let j=0;j<3;j++)box(x+11+24*j,286-h,12,24,gold,2)
     }
     pier(267);
     move(380,216,1,.062*sin(a),()=>{
       for(let d of [1,-1]){
         move(0,0,d*(d===1?1:.04+.96*ease(p,.08,.72)),0,()=>{
           fill('M0 -111Q106 -139 214 -125L211 112Q141 84 0 111Z',gradient(0,0,212,0,'#a67750','#f6d6a5','#f2dba9'),ink,3);
           for(let j=0;j<2;j++)strokes(18+j*92,-39,79,10,q,'#59403d',12)
         },1)
       }
       text('الحياة العامة',101,-77,28,ink,171);
       alpha(ease(p,.38,.77),()=>text('قضايا الوطن',-104,-77,27,ink,172))
     })
   }else if(n===3){
     sky(0,223,99);hills(237,blue);palm(104,297,1.1);birds(183+172*q,115);
     box(411,-21,375,365,wash(0,335,'#daa169','#9f6248'));
     fill('M500 346V154Q510 87 579 76Q648 89 660 154V346Z','#392838',ink,4);
     move(499,329,1-.83*ease(p,.52,.91),0,()=>{
       box(0,-157,163,159,'#9c4c35',5,ink);
       for(let i=0;i<7;i++)line('#602d28',2,7+22*i,-155,7+22*i,0);
       oval(141,-84,10,10,gold,ink)
     },1);
     pier(321);traveler(164+332*ease(p,.04,.79),343,1.13,1,a*4,.82*ease(p,.58,.88),blue,1-ease(p,.69,.84))
   }else if(n===4){
     sky(0,471,74);hills(191,blue);water(196,471);palm(764,263,.87);
     move(93+480*q,112-52*sin(PI*q),.58,-.1,()=>{
       fill('M-113 -1L-96 -36H-86L-65 -14L102 -8Q140 -2 106 6L-73 12Z',ivory,ink,3);
       fill('M2 -5L-52 -53L-28 -55L52 -7L51 3L-36 51L-69 49Z',clay,ink,2);
       line('#fff6d2b0',4,110,-23*cos(6*a),110,23*cos(6*a))
     });
     ship(142+335*q,296,.83);
     alpha(ease(p,.44,.77),()=>title('أثر المشاهدة',566,336,218))
   }else{
     table(1);pier(310);
     const opening=ease(p,0,.48);
     for(let d of [-1,1]){
       const x=378+d*239;
       area('#ffdd8b35',x,0,x+28,0,408+144*d,315,252+155*d,315);
       oval(381+98*d,329,122,25,'#ffca753b');
       traveler(387+130*d-35*d*q,328,1,-d,0,d===1?ease(p,.12,.48):ease(p,.5,.87),d===1?blue:clay,0)
     }
     for(let d of [-1,1])move(380+d*310*opening,0,d,0,()=>{
       for(let i=0;i<11;i++){
         let x=i*42-3;
         fill('M'+x+' -3h50l10 372q-33 12 -60 -2Z',gradient(x,0,x+50,0,'#541c32','#b83340','#651d29','#3e172a'));
         line('#d49b52',4,x,352,x+28,359,x+50,351)
       }
     },1);
     box(-10,-8,788,36,'#521528');line(gold,4,0,26,760,26)
   }
 }
 function home(){
   if(n===1){
     sky(5,160,102);hills(201,blue);water(210,164);birds(269+p*184,69);
     for(let d of [-1,1])move(380,0,d,0,()=>{
       fill('M0 0H392V348H274L274 177Q259 85 0 48Z','#804634',ink,4);
       box(239,171,83,174,'#bb7952',4,ink);
       box(230,153,101,27,gold,4,'#935b39');
       line('#bd8f5d',4,0,28,153,71,248,111,280,156)
     },1);
     pier(282);letter(382,252,1.27,ease(p,.1,.63),'الأندلس')
   }else if(n===2){
     sky(0,131+242*q,74+203*q);
     alpha(q,()=>sky(1,548,212-141*q));
     hills(224,'#37485b');water(229,137+411*q);palm(664,223,1.1);palm(124,223,.72);
     pier(327);traveler(380,337,.77+q*.25,1,0,.6,ink,0);
     title('الصبا',211,149,114)
   }else if(n===3||n===4){
     sky(n===4?1:2,553,112);hills(201,'#5b3b57',.66);water(203,553,n===4?'#564675':'#2e606b',1.3);
     ship(n===4?380+62*sin(a*.4):161+417*q,277,n===4?1.31:.98,0,n===4);
     if(n===3){rock(35,336,1.03);traveler(92,294,.66,1,0,.81+.16*sin(a*2),ink,0)}
     else for(let j=0;j<7;j++){
       const t=(j*.12+p*2)%1;
       alpha(sin(t*PI),()=>oval(254+422*t,299+27*sin(t*PI),5,11,seaGreen))
     }
   }else{
     sky(0,541,117);hills(207,blue);
     const offset=(1-q)*81;
     for(let i=0;i<16;i++){
       let x=i*63-offset,h=22+i*19%61;
       box(x,236-h,65,h,i%2?'#bc6f47':'#e9ac73');
       for(let j=0;j<4;j++)box(x+7+14*j,242-h,8,13,ink,3);
       if(i%3===0)palm(x,247,.56)
     }
     birds(178+413*q,82,.77);water(237,532,blue,.65);palm(62,288,1.12);palm(702,312,1.21);
     if(n===5){ship(223+197*q,302,.58);alpha(ease(p,.19,.61),()=>title('مصر',381,105,138))}
     else{
       sounds(688,176,78,223,1);
       for(let i=0;i<3;i++){
         const r=ease(p,.03+i*.21,.22+i*.21);
         alpha(r,()=>title(['الصبا','السفينة','الوطن'][i],588-i*207,309-14*sin(a+i),164))
       }
     }
   }
 }
 function evening(){
   const sunset=n===4||n===6,sy=sunset?91+165*ease(p,.09,.92):151+32*q;
   sky(n===1?5:2,525,sy);
   if(sunset){
     const t=ease(p,.5,.94);
     alpha(t,()=>box(0,0,761,254,wash(0,248,'#1f1839','#6d4559','#e25b55')));
     glow(525,sy,113,'#f5985182');oval(525,sy,40,40,'#ffcf83')
   }
   hills(224,'#573851',.7);
   water(216,525,n===5?'#435679':'#6a4c72',n===3?1.68:1);
   if(n===1){
     for(let i=-1;i<=1;i++)box(379+i*259-11,-3,22,330,'#39202c');
     box(98,101,560,11,'#512c36');
     for(let d of [-1,1])move(380,0,d,0,()=>{
       box(259,0,135,360,'#34273b');
       move(282,0,1+.17*sin(a*2),0,()=>fill('M-132 0Q-22 154 -139 353L12 340V0Z',gradient(-88,0,8,0,'#7c4051','#511a3a','#8c4450'),ink,2))
     },1);
     pier(315);book(392,323,.62,q)
   }else if(n===2||n===6){
     pier(305);
     move(265,294,1,0,()=>{
       for(let i=-1;i<=1;i+=2)line(ink,11,77*i,-54,85*i,48);
       for(let i=0;i<4;i++)box(-100,i*17-78,200,15,clay,4,ink,2);
       box(-112,0,224,22,'#ae6740',4,ink,3)
     });
     traveler(605-186*ease(p,.05,.52),339,.83,-1,a*3,.18+.38*q,ink,1-ease(p,.37,.54));
     if(n===6){
       rock(72,297,.87);
       run(397,142,113,189,ease(p,.11,.37),-65);
       if(p>.4)run(112,188,526,sy,ease(p,.4,.77),-106)
     }
   }else if(n===3){
     const t=ease(p,.07,.43),k=ease(p,.42,.92),x=607-318*t;
     rock(177,297,1.48);
     alpha(1-k,()=>move(x,301,1.12,0,()=>{
       fill('M-44 0Q-36 -84 54 -85Q11 -102 -60 -35Q-42 -76 -68 -83Q-12 -165 81 -58L218 13Z',wash(-104,0,'#a9e4d8','#488c93','#1b4b63'));
       fill('M-54 -23Q-23 -96 68 -61Q-12 -135 -52 -64L-77 -56Q-7 -142 80 -57',null,ivory,5)
     }));
     for(let i=0;i<26;i++){
       const r=clamp((p-.36-.003*i)*2.2);
       alpha(sin(PI*r),()=>oval(283+r*(88+155*sin(i)),259-(99+59*cos(i))*sin(PI*r)+82*r*r,3+i%4,7+i%4,ivory))
     }
   }else if(n===4){
     birds(247+262*q,118,.78,4);rock(86,354,1);palm(738,302,.71)
   }else{
     rock(21,285,.84);
     for(let i=0;i<3;i++){
       let x=574-176*i;let t=ease(p,i*.21,.22+i*.21);
       alpha(t,()=>{title(['لون','صوت','حركة'][i],x,86,128);run(x,114,x,236+41*sin(i+a),t,0,i===1?seaGreen:gold)})
     }
   }
 }
 if(u===6)paths();else if(u===7)revival();else if(u===8)home();else if(u===9)evening();else schools(b,cast)
}
