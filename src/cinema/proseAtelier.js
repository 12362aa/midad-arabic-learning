// Small drawing atelier for the cut-paper episodes. Geometry is expressed in camera coordinates.
export const {sin,cos,PI:P,abs,min,max}=Math;
export const T=P*2, ink='#172744',gold='#ffcd73',light='#fff1c5',teal='#53cabe',rose='#ec7c63';
export const mix=(x,y,t)=>x+(y-x)*t;
export function ease(t,a=0,b=1){t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t)}
export function atelier(g,s,p){
 const j=max(1,s.section),u=s.unit,k=s.step||0,t=T*(p+k*.317),f=(a,b)=>ease(p,a,b);
 function shade(x,y,r,color){let d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,color);d.addColorStop(1,color.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,d)}
 function gradient(x,y,X,Y,...stops){let d=g.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>d.addColorStop(i/(stops.length-1),v));return d}
 const v=(y,Y,...c)=>gradient(0,y,0,Y,...c),h=(x,X,...c)=>gradient(x,0,X,0,...c);
 function rect(x,y,w,l,c,r=0){g.fillStyle=c;if(!r){g.fillRect(x,y,w,l);return}g.beginPath();g.roundRect(x,y,w,l,r);g.fill()}
 function finish(c,a,w){if(c){g.fillStyle=c;g.fill()}if(a){g.lineWidth=w;g.strokeStyle=a;g.stroke()}}
 function dot(x,y,r,c,l=r,b=0,a=null,w=1){g.beginPath();g.ellipse(x,y,r,l,b,0,T);finish(c,a,w)}
 function run(z,c,a,w=2){
  g.beginPath();g.moveTo(z[0],z[1]);
  for(let i=2;i<z.length;){
   if(Array.isArray(z[i])){
    const r=z[i++];if(r.length===4)g.quadraticCurveTo(...r);else g.bezierCurveTo(...r);
   }else {g.lineTo(z[i],z[i+1]);i+=2}
  }
  if(c)g.closePath();finish(c,a,w)
 }
 function line(z,a,w=2){run(z,null,a,w)}
 function start(x=0,y=0,q=1,b=0,qy=q){g.save();g.translate(x,y);if(b)g.rotate(b);g.scale(q,qy)}
 function end(){g.restore()}
 function blend(a){g.save();g.globalAlpha*=min(1,max(0,a))}
 function label(str,x,y,r,c=ink,w=280){
  g.direction='rtl';g.textBaseline='middle';g.textAlign='center';g.fillStyle=c;g.font='700 '+r+'px Tajawal, sans-serif';g.fillText(str,x,y+3,w)
 }
 function mote(n=23){for(let i=0;i<n;i++){
  const x=(i*177.3+28*cos(t+i))%790,y=(i*79.5+612-70*p)%475;
  dot(x,y,i%4*.45+.75,i%4?'#ffecd24d':'#fff4c584')
 }}
 function sun(x,y,r,col=gold){
  shade(x,y,r*3,col+'94');dot(x,y,r,col);
  dot(x,y,r+7,null,r+7,0,col+'76',1.5);dot(x,y,r+14,null,r+14,0,col+'54',1);
 }
 function birds(x,y,count=4,z=1){
  for(let n=0;n<count;n++){
   let X=x+35*n+50*p,Y=y+9*sin(n*2)+5*cos(n+t),q=(1-n*.09)*z,l=(11*sin(n+t*3)+5)*q;
   line([X-14*q,Y-l,[X-5*q,Y-l*.78,X,Y+3*q],[X+4*q,Y-4*q-l,X+15*q,Y-l]],ink,max(1.4,3*q))
  }
 }
 function sky(pal,ys=205,x=568,r=48){
  const colors=[['#15345c','#3d89a4','#ffd097'],['#372f63','#9e6180','#ffc484'],['#182448','#30376e','#df7b61'],['#0d2541','#27615f','#ffda91']][pal];
  rect(-64,-60,890,570,v(-25,ys,...colors));
  sun(x+9*cos(t/2),ys-90+17*sin(t*.65),r,pal===2?'#ffeabe':'#ffde8b');
  for(let i=0;i<7;i++){
   start((i*129+80*p)%940-125,ys-35-((i*63)%156),.6+i%3*.26);
   run([-100,0,-44,-5,[-20,-8,-2,-25,26,-10],[52,-11,76,1,133,2]],'#fff2d738');end()
  }
  for(let l=0;l<2;l++){
   const z=[-70,ys+4];for(let i=0;i<17;i++)z.push(i*59-41+i*l+12*p,ys+(l?-12:-43)+13*cos(i*3.35+l)-5*sin(i));
   z.push(884,ys+40,-70,ys+40);run(z,l?'#202f4a69':'#3a40666d');
  }
 }
 function houses(y=246,size=1,shift=0,lamps=1,tone='#24365a',dim='#172745'){
  start(-48+shift,y,size);
  for(let i=0;i<18;i++){
   const x=i*74,r=45+((i*313)%67),w=70,d=11+8*sin(i);
   if(i%5===1){dot(x+48,-r+5,23,tone);line([x+48,-r-27,x+48,-r+1],tone,2)}
   rect(x,-r,w,4+r,tone);rect(x-3,-r-4,w+6,4,tone);
   run([x+w,-r,x+w+d,-r+8,x+w+d,5,x+w,5],dim);
   rect(x,-r+8,w,2,'#e9bb9122');
   for(let c=0;c<3;c++)for(let m=0;m<2;m++){
    if(m&&r<65)continue;
    const X=x+10+18*c,Y=-r+18+25*m;
    rect(X,Y,8,13,(i*7+m*15+c*3)%11 < 4*lamps?gold:dim,2);
   }
  }end()
 }
 function waves(y,xsun=570,col='#1f3654'){
  rect(-50,y,900,478-y,v(y,446,'#508ba4',col,'#101f3c'));
  for(let i=0;i<98;i++){
   const Y=y+((i*41.7+29*p)%(478-y)),X=(i*155.43+34*cos(i+t))%870-34;
   line([X,Y,X+10+i%33*1.5,Y],i%3?'#a3f2ea4f':'#1c234575',1+i%3)
  }
  for(let m=0;m<23;m++){
   const x=xsun+34*sin(t*2+m*.7)+14*sin(3*m),l=(m+16)*(1+.35*cos(t*3+m));
   line([x-l,y+7*m+8,x+l,y+7*m+8],m%3?'#ffcd819a':'#ffe09478',2+m%3)
  }
 }
 function palm(x,y,r){
  start(x,y,r);
  run([-12,5,[9,-116,-31,-174,-21,-265],-11,-265,[1,-147,15,-73,12,2]],ink);
  for(let i=0;i<14;i++){const yy=-15-i*16,xx=2-i*1.3;line([xx-7,yy,xx+5,yy-6],'#b5e8ba40',2)}
  for(let i=0;i<10;i++){
   start(-15,-254,1,-.55+i*.43+.04*sin(i+t));
   run([0,0,[31,-68,102,-83,146,-32],112,-44,119,-39,77,-43,86,-38,42,-25,56,-27],i%3?'#183950':'#20595e');
   line([0,0,[70,-61,145,-32]],'#bfe5ad4c',1.4);end()
  }
  for(let i=0;i<18;i++)dot(-10+i%3*5+(i%2?11:-15)+cos(i)*6,-249+i*2.6,4,i%2?'#cd6d47':gold,7,-.2);
  end()
 }
 function boat(x,y,z=1){
  start(x,y+3*sin(t*2),z,.034*cos(t*2));
  line([-112,11,[13,20,111,8]],'#bcf3e690',3);
  run([-108,-10,[-38,-2,31,-8,99,-16],69,5,[-32,17,-90,6]],ink);
  line([-105,-10,[10,-2,98,-16]],gold,4);
  line([-44,-8,46,-154],ink,3);
  run([41,-144,[10,-27,-50,-28],-72,-28],v(-139,-19,'#fff3c2','#edae77'));
  run([47,-138,[47+24*sin(t),-63,30,-27],-49,-22,[11,-42,47,-138]],'#fff3ce');
  line([-74,-26,42,-144,93,-17],'#fff1c6',1);
  end()
 }
 function desk(col='#663b42',y=286){
  rect(-60,y,880,490-y,v(y,445,col,'#2b2638'));
  rect(-60,y,880,4,'#ffb56985');
  for(let i=-5;i<=5;i++)line([370+98*i,y,390+171*i,496],'#321f336b',2);
  for(let i=0;i<17;i++){
   let x=i*149%746,Y=y+(i*77%(456-y));
   line([x-65,Y,[x-6,Y-5,x+51,Y]],'#ffc17122',1.6)
  }
 }
 function paper(x,y,w,r,a=0){
  start(x,y,1,a);
  rect(-w/2+8,-r/2+13,w,r,'#100d2748',4);
  rect(-w/2,-r/2+6,w,r,'#b47b52',3);
  rect(-w/2,-r/2,w,r,gradient(-w/2,-r/2,w/2,r/2,'#fae5b4','#fff4d0','#e6c18c'),3);
  for(let i of [-1,1]){
   rect(-w/2+11,i*(r/2-10),w-22,1,'#ae774e8a');
   for(let j of [-1,1])dot(j*(w/2-13),i*(r/2-11),3,'#b86749');
  }
  end()
 }
 function book(x,y,z,word,color=teal,turn=0){
  start(x,y,z,turn);
  rect(-90,-16,180,35,'#241c38',6);rect(-84,-12,170,23,light,2);
  for(let n=0;n<4;n++)rect(-80,-10+6*n,163,1,'#b5946a');
  rect(-95,-20,182,7,color,2);rect(-95,11,182,6,color,3);rect(-95,-19,32,35,color,6);
  rect(-88,-19,2,35,light);rect(-74,-19,3,35,gold);
  if(word){rect(-56,-13,141,24,light,3);label(word,12,-1,21,ink,132)}
  end()
 }
 function envelope(x,y,z,b=0){
  start(x,y,z,b);rect(-102,-57,204,114,'#39213944',4);
  rect(-106,-65,206,114,light,3);
  run([-106,-65,-3,-2,-106,48],'#f0cc91');run([100,-65,-3,-2,100,48],'#ebc282');
  run([-106,49,-3,-19,100,49],'#f1d49f');
  run([-106,-65,-3,3,100,-65],light,'#c79064',1.2);
  dot(-3,-5,14,'#9f3738');dot(-3,-8,14,'#c94649');dot(-3,-8,10,null,10,0,'#ec885b',2);
  end()
 }

 function person(x,y,z,color=teal,walk=0,gesture=0,sit=0){
  start(x,y,z,0,abs(z));dot(0,0,41,'#0d122959',6);
  const skin='#d98a5a',H=-72+sit*33+sin(t*2)*1.7,lean=gesture*4;
  for(let i of [-1,1]){
   const F=i*walk*29+sit*43,M=F*.47+sit*18+11*abs(walk),ankle=-8-max(0,i*walk*10);
   line([i*6,H,M,-43+sit*7,F,ankle],i<0?'#182338':'#39435c',15);
   line([F,ankle,F+14,ankle+1],ink,11);
  }
  start(0,H);
  run([-14,-53,[-24,-19,-15,-15,-21,-2],20,2,[17,-24,22,-41,9,-53]],v(-55,2,color,'#243448'));
  line([-16,-50,9,-52,13,-39],'#ffe9a790',3);
  line([0,-52,lean,-68],skin,13);
  start(lean,-69,1,-.13+.12*gesture+.04*sin(t));dot(2,0,16,skin,20);
  run([14,-5,22,4,15,6],skin);
  run([-12,11,[-34,-20,5,-32,18,-14],[13,-7,7,-8,-2,-7],-4,6],ink);
  dot(11,-1,1.7,ink);dot(-4,2,3,'#e69e67');end();
  const d=gesture*52-walk*23;
  line([-5,-38,-13+d*.46,-15,d-3,-4-gesture*34],color,12);dot(d,-4-gesture*34,6,skin);
  end();end()
 }
 function door(x,y,z,o=0){
  start(x,y,z);
  rect(-83,-227,166,227,ink,4);rect(-76,-218,152,218,'#a05a45');rect(-67,-209,134,209,v(-209,0,gold,light));
  run([-68,0,68,0,212,82,-223,82],v(0,82,'#ffe19cc9','#ffae5800'));
  shade(0,-72,150,'#ffd67989');
  start(-67,-209,1,0,1);
  const b=max(.04,1-o),c=o*19;
  run([0,0,134*b,c,134*b,209-c,0,209],h(0,134*b,'#4a3139','#935040','#602d33'));
  for(let i of [0,1]){rect(17*b,19+i*91+c,99*b,76-c*1.5,'#482833');rect(21*b,22+i*91+c,93*b,68-c*1.5,'#783d39')}
  dot(114*b,106,6,gold);end();end()
 }
 function chair(x,y,z){
  start(x,y,z);dot(0,3,72,'#130f284d',10);
  for(let i of [-1,1]){
   line([35*i,-6,42*i,1],ink,8);line([41*i,-1,35*i,-89],'#653444',10);
   line([31*i,-1,32*i,-62],'#ce8451',8);
  }
  rect(-43,-109,86,74,'#d29055',13);rect(-38,-104,76,61,'#652c42',13);
  for(let i=0;i<3;i++)dot(-19+i*19,-80,3,gold);
  rect(-48,-47,96,20,'#79394a',6);rect(-48,-52,96,16,'#df6654',6);line([-42,-48,42,-48],gold,1.5);end()
 }
 function bulb(x,y,z=1,a=1){
  start(x,y,z,.044*sin(t));line([0,-285,0,0],ink,4);
  run([-16,0,16,0,38,41,-38,41],v(0,41,'#e1a15c','#7d4740'),ink,2);
  dot(0,42,38,'#f2a85e',6);
  blend(a);dot(0,43,11,light);shade(0,56,135,'#ffe095bc');
  run([-36,42,36,42,186,405,-186,405],v(42,405,'#ffd78b66','#ffef9411'));end();end()
 }
 function hand(x,y,z=1,b=0,c=teal){
  start(x,y,z,b,abs(z));run([-253,-24,-116,-24,-52,-15,14,-23,[31,-23,19,-12],-6,-5,54,-10,[69,-9,55,-1],18,12,-33,23,-120,14,-253,28],h(-100,27,'#915142','#efa570','#ffd18c'));
  line([-12,1,31,-3],'#ae644d',2);line([7,9,44,0],'#b0674e',1.6);
  run([-289,-47,-82,-36,-86,31,-289,52],c);
  run([-106,-37,-74,-32,-79,31,-110,32],light);dot(-91,18,4,gold);end()
 }
 function key(x,y,z=1,b=0){
  start(x,y,z,b);
  for(let i=1;i>=0;i--){
   start(0,i*4);const c=i?'#874b3a':gold;
   dot(-46,0,16,null,16,0,c,10);line([-29,0,60,0],c,10);
   for(let w of [21,39,56])line([w,-1,w,w===39?12:18],c,8);end()
  }
  line([-23,-3,59,-3],light,1);end()
 }
 function ribbons(y){
  const r=[teal,rose,gold,'#f4dcaa','#e98098'];line([-20,y,[355,y+91,786,y-30]],ink,3);
  for(let i=0;i<19;i++){
   let a=i/19;start(-20+760*a,y+182*a-212*a*a,1,.15*sin(t*2+i*.77));run([0,0,30,0,18,32+2*sin(t+i)],r[i%5]);end()
  }
 }
 return {g,s,p,j,u,k,t,f,shade,gradient,v,h,rect,dot,run,line,start,end,blend,label,mote,sun,birds,sky,houses,waves,palm,boat,desk,paper,book,envelope,person,door,chair,bulb,hand,key,ribbons}
}
