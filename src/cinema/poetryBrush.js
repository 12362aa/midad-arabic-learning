// A small pen kit for the ink landscapes. Geometry is drawn at 760 × 444.
// No time or random source other than the position in the film.
export const {PI,sin,cos,abs,pow}=Math, tau=PI*2;
export const clamp=x=>Math.min(1,Math.max(0,x));
export function ease(t,start=0,end=1){const v=clamp((t-start)/(end-start));return v*v*(3-2*v)}
export const gold='#fdcf7c',ivory='#fff3cf',ink='#172135',blue='#24566a',seaGreen='#59c4ba',clay='#bb5c47';
const forms = new Map();
export function brush(g,s,p) {
  const a=p*tau, level=s.step||0, n=Math.max(1,s.section||1);
  function fill(d,tint,outline,w=1.7){
    let shape=typeof d==='string'?forms.get(d):d;
    if(!shape){shape=new Path2D(d);if(forms.size<220)forms.set(d,shape)}
    if(tint){g.fillStyle=tint;g.fill(shape)}
    if(outline){g.strokeStyle=outline;g.lineWidth=w;g.stroke(shape)}
  }
  function oval(x,y,rx,ry,c,stroke,w=1.4,r=0){
    g.beginPath();g.ellipse(x,y,Math.abs(rx),Math.abs(ry),r,0,tau);
    if(c){g.fillStyle=c;g.fill()}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  function box(x,y,w,h,c,rad=0,stroke,size){
    if(!rad&&!stroke){g.fillStyle=c;g.fillRect(x,y,w,h);return}
    const d=new Path2D();d.roundRect(x,y,w,h,rad);fill(d,c,stroke,size);
  }
  function line(tint,w,...pts){
    g.beginPath();g.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
    g.lineWidth=w;g.strokeStyle=tint;g.stroke()
  }
  function area(tint,...pts){
    g.beginPath();g.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.fillStyle=tint;g.fill()
  }
  function gradient(x,y,u,v,...tones){
    const l=g.createLinearGradient(x,y,u,v);
    tones.forEach((c,i)=>l.addColorStop(i/(tones.length-1),c));return l
  }
  function wash(top,bottom,...c){return gradient(0,top,0,bottom,...c)}
  function glow(x,y,r,c='#ffda7799'){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,h)
  }
  function move(x,y,k,r,fn,h=k){
    g.save();g.translate(x,y);g.rotate(r);g.scale(k,h);fn();g.restore()
  }
  function alpha(t,fn){if(t<=0)return;g.save();g.globalAlpha*=clamp(t);fn();g.restore()}
  function text(t,x,y,size=23,c=ivory,max=700){
    g.fillStyle=c;g.font='700 '+size+'px Tajawal, sans-serif';g.textAlign='center';g.direction='rtl';g.textBaseline='middle';g.fillText(t,x,y+2,max)
  }
  function title(t,x,y,w,selected=true){
    box(x-w/2,y-22,w,44,selected?'#142237f0':'#293347df',15,selected?gold:'#9a9889',1.4);
    text(t,x,y,23,selected?ivory:'#ddd5c6',w-16)
  }
  function float(x,y,scale,fn){move(x,y+sin(a)*4,scale,.03*cos(a),fn)}
  function sky(style=0,sx=490,sy=128,sun=true){
    const pair=[
      ['#253d54','#59a59f','#ffd897'],['#130f2c','#4d4168','#d59676'],
      ['#352443','#bd5e5e','#ffd896'],['#2c3956','#688387','#c1cab7'],
      ['#152338','#394866','#966370'],['#253650','#887593','#f4bd84']
    ][style];
    box(-24,-24,820,510,wash(0,250,...pair));
    if(style===1||style===4)for(let i=0;i<38;i++){
      const x=i*413%751,y=i*277%147;
      oval(x,y,1.2+.55*sin(i*2+a),1.2+.55*sin(i*2+a),'#ffefcbaa')
    }
    if(sun){glow(sx,sy,148+4*cos(a),style===1?'#dac4ff6a':'#ffd575ab');oval(sx,sy,40,40,style===1?'#fff9ee':'#ffe2a2');}
    for(let i=0;i<7;i++){
      const x=(i*253+70*p+level*9)%985-160,y=38+i*38%148;
      move(x,y,1+i%3*.48,0,()=>fill('M-25 4Q-6 1 2 0 Q22 -25 48 -10Q81 -16 84 -5L152 5Z',style===3?'#28324170':'#fff0ce27'))
    }
  }
  function hills(y=210,c='#344557',d=0){
    move(-32*d*p,y,1,0,()=>fill('M-90 0 L45 -47 L90 -31 L117 -49 L191 -16 L232 -32 L340 3 L478 -17 L530 -4 L594 -20 L671 -52 L707 -49 L829 -96 V330 H-90Z',c))
  }
  function water(y=220,fx=500,tint='#287782',rough=1){
    box(-25,y,820,490-y,wash(y,438,tint,'#183c55','#161f36'));
    for(let i=0;i<30;i++){
      const t=i/30, iy=y+2+t*t*(435-y),x=fx+sin(i*3.4+a*2)*(10+58*t);
      oval(x,iy,9+28*t+7*cos(a+i),.7+1.8*t,'#ffcb85a8')
    }
    for(let row=0;row<6;row++){
      const wave=new Path2D(),h=y+10+(row/5)**1.5*(430-y),amp=(2+row*1.6)*rough;
      for(let i=-1;i<=22;i++){
        const x=i*38,dy=h+amp*(sin(i*1.3-a*2+row)+.35*cos(a+row+i*2.5));
        if(i===-1)wave.moveTo(x,dy);else wave.lineTo(x,dy)
      }
      fill(wave,null,row%2?'#cfece950':'#0f324a66',1.2+row*.8)
    }
    for(let i=0;i<28;i++){
      const x=(i*421+115*p)%875-40,z=y+6+i*59%(410-y);
      line(i%3?'#a7e3d280':'#ffe3a478',1+i%3,x,z,x+11+i%6*7,z+sin(a*2+i)*4)
    }
  }
  function birds(x,y,k=1,count=3){
    for(let i=0;i<count;i++){
      const X=x-(i===0?0:38*i),Y=y+(i%2?-1:1)*i*13+8*sin(a+i),t=8*sin(a*4+i*2);
      move(X,Y,k,0,()=>{
        const d=new Path2D();d.moveTo(-17,t-1);d.quadraticCurveTo(-4,t-6,0,2);d.quadraticCurveTo(6,t-7,16,t-3);fill(d,null,ink,2.8)
      })
    }
  }
  function sprout(x,y,k=1,u=.8,count=6){
    const h=130*u;
    move(x,y,k,.045*sin(a*2+x),()=>{
      for(let i=0;i<count;i++){
        let v=ease(u,i*.11,i*.11+.32),d=i%2?-1:1;
        if(v<=0)continue;
        move(d*3,-h*(.2+i*.13),d*v,-.17*d*i+.055*sin(a*3+i),()=>{
          fill('M-3 0Q10 -45 59 -32Q45 4 -3 0',gradient(0,4,28,-35,'#1f6761','#66aa75','#afd175'), '#1e4b4a',1.2);
          line('#c6e5a3',1,0,0,24,-17,48,-27)
        },v)
      }
      line('#31554b',5,0,0,4,-h*.5,-1,-h);
      line('#b2d77a',1.5,1,0,5,-h*.5,0,-h)
    })
  }
  function palm(x,y,k=1){
    move(x,y,k,0,()=>{
      fill('M-7 0Q-19 -86 -2 -165Q-10 -82 9 0Z','#48323a');
      line('#a67548',2,-1,-149,-8,-85,4,-6);
      for(let i=0;i<9;i++)move(0,-158,1,(i-4)*.49+.10*sin(a*2+i*.7),()=>{
        fill('M0 3Q-22 -39 6 -77L3 -55L13 -70L6 -43L15 -52L6 -21L10 -28Z',i%2?'#1d4c48':'#20565a');
        line('#83a56a',1,0,0,-3,-40,5,-72)
      })
    })
  }
  function table(variant=0){
    const t=[['#16253e','#854634'],['#19182f','#4a3758'],['#0b2030','#1b534d']][variant];
    box(-30,-30,820,510,wash(0,420,t[0],t[1]));glow(405,177,430,'#e6904f65');
    for(let i=0;i<13;i++){
      let x=i*72-32;
      box(x,0,53,276,i%2?'#07162865':'#1618365e');
      box(x+4,0,4,274,'#e6a26715');box(x+10,0,12,274,'#e6a26710')
    }
    box(-30,274,820,196,wash(270,440,'#a47449','#694334','#2e2531'));
    for(let i=-6;i<=6;i++)line('#351f236e',2,380+i*59,275,380+i*117,474);
    for(let i=0;i<15;i++)line(i%2?'#dda46536':'#321d2a59',1,(i*223)%750-100,283+i*10,(i*223)%750+65,282+i*10)
  }
  function strokes(x,y,w,rows=5,advance=1,c='#5845429c',dy=14){
    for(let i=0;i<rows;i++){
      const d=clamp(advance*rows-i);if(!d)continue;
      const L=w*(.64+.32*abs(cos(i*4+w)))*d;
      line(c,2,x+w,y+i*dy,x+w-L*.29,y+i*dy,x+w-L*.32,y+i*dy-2,x+w-L*.48,y+i*dy,x+w-L,y+i*dy)
    }
  }
  function book(x,y,k=1,open=.9,left='',right='',write=.9){
    move(x,y,k,0,()=>{
      oval(0,87,215,26,'#201a2790');
      for(let d of [-1,1])move(0,0,d,0,()=>{
        fill('M0 93L190 74L156 -59L0 -28Z',clay,ink,3);
        fill('M0 89Q93 58 179 68V55L153 -72L0 -45Z','#ce8e54',ink,1.5);
        fill('M0 74Q65 47 179 56L155 -78Q70 -94 0 -52Z',gradient(0,0,167,-28,'#b67f4c','#f4d59d','#fff2cf','#dfab6c'),'#c09358',2);
        line('#fff6d3',2,3,-45,4,69);
        line('#ffd594',1,20,77,71,65,175,61)
      },1);
      strokes(-148,left?-1:-43,115,left?4:6,write);
      strokes(27,right?-1:-43,115,right?4:6,write);
      if(left)text(left,-86,-32,23,ink,126);
      if(right)text(right,86,-32,23,ink,126);
      if(open<.97&&open>.02){
        let bend=sin(open*PI);
        move(0,0,cos(open*PI),0,()=>{
          fill('M0 74Q88 10 179 49L155 -78Q68 -131 0 -52Z',gradient(0,0,171,0,'#d8a269','#fff2ce'),'#ad744e');
          strokes(23,-54,110,6)
        },1+bend*.22)
      }
      fill('M-5 70L-2 115L9 104L21 110L13 68Z',clay)
    })
  }
  function quill(x,y,k=1,r=.42){
    move(x,y,k,r,()=>{
      fill('M0 0Q-18 -70 -32 -86L-10 -82L-36 -100Q-56 -151 4 -221Q25 -155 22 -138L11 -117L26 -130Q23 -64 6 -45Z',
        gradient(-28,-90,19,-112,'#a46444','#f4d790','#fff7c5','#ad6f4d'),ink,1.5);
      line('#744235',2,0,0,-3,-112,3,-206);
      for(let i=0;i<4;i++)line('#f2c881',1,-4,-80-22*i,-21,-97-22*i);
      fill('M-6 -32H7L0 2Z',ink)
    })
  }
  function scroll(x,y,k=1,w=1,name='',writing=1){
    move(x,y,k,0,()=>{
      let h=18+91*w;
      box(-161,-h,322,2*h,gradient(-160,0,160,0,'#c9894f','#ffdfa3','#fff0c7','#edc386','#c78050'),1,'#8d5336');
      if(h>36)text(name,0,-h+37,28,ink,262);
      if(h>55)strokes(-118,-h+64,236,Math.floor((2*h-80)/16),writing,'#625047ae',16);
      for(let i of [-1,1]){
        box(-190,i*h-5,380,12,'#623629',6,ink);
        box(-170,i*h-12,340,25,wash(i*h-12,i*h+13,'#b06c43','#f7d49b','#bd7f48','#804528'),8,'#7d4a30')
      }
    })
  }
  function letter(x,y,k,open,t=''){
    move(x,y,k,-.09,()=>{
      fill('M-104 62V-56H104V62Z','#bf7845',ink);
      area('#f5cf8a',-105,-55,0,-54-81*open,105,-55);
      box(-88,-50-open*87,176,112,ivory,3,'#b5754d');
      if(t)text(t,0,-25-open*85,21,ink,165);
      strokes(-66,-2-open*87,125,4);
      fill('M-104 -56L0 12L104 -56V62H-104Z','#f6d29a','#a86f41');
      fill('M-104 62L0 -2L104 62Z','#f4bb76','#b5733f');
      if(open<.3)area('#ffd991',-104,-56,0,18-200*open,104,-56);
      oval(0,13,16,16,'#923b32','#d8874b',3);oval(0,13,9,9,null,gold)
    })
  }
  return {g,s,p,a,n,level,fill,oval,box,line,area,gradient,wash,glow,move,alpha,text,title,float,sky,hills,water,birds,sprout,palm,table,strokes,book,quill,scroll,letter}
}
