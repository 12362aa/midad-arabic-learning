// Logical coordinates, identical in the interactive player and the films.
export const clip=t=>Math.min(1,Math.max(0,t));
export const smooth=(t,a=0,b=1)=>{const x=clip((t-a)/(b-a));return x*x*(3-2*x)};
export const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
export function line(g,x,y,u,v,c,w=1){
 g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
export function rect(g,x,y,w,h,c,r=0){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();
}
export function label(g,t,x,y,size,color,w=1000,align='center',weight=700){
 g.font=weight+' '+size+'px Tajawal';g.fillStyle=color;g.direction='rtl';g.textAlign=align;g.textBaseline='middle';
 g.fillText(t,x,y,w);
}
export function pen(g,x,y,r=.85,angle=0){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(r,r);
 const steel=g.createLinearGradient(-18,-19,8,-4);
 for(const [n,c] of [[0,'#805022'],[.38,'#ffefa4'],[.55,'#c88a3e'],[.8,'#614019'],[1,'#f1cf86']])steel.addColorStop(n,c);
 g.fillStyle='#38261724';g.fill(new Path2D('M0 1L-124 -76Q-150 -101 -110 -91L-31 -35Z'));
 g.rotate(-.65);
 let body=g.createLinearGradient(-11,0,11,0);
 ['#1c1822','#8b5231','#c58656','#693123','#462419','#1b1b1a'].forEach((c,i)=>body.addColorStop(i/5,c));
 g.fillStyle=body;g.fill(new Path2D('M-10 -33Q-16 -94 -5 -192Q0 -211 5 -192Q16 -94 10 -33Z'));
 for(const y of [-76,-71,-42,-39,-35])rect(g,-11,y,22,2,steel);
 g.fillStyle=steel;g.fill(new Path2D('M-9 -34Q-10 -25 -12 -21L0 0L12 -21Q10 -25 9 -34Z'));
 line(g,0,-15,0,0,'#292429',1.4);rect(g,-2.4,-19,4.8,5,'#36302d',3);
 g.restore();
}
const layout=new Map();
function fit(g,t,w,h,max,weight){
 const k=[t,w,h,max,weight].join('/');
 if(layout.has(k))return layout.get(k);
 const words=t.split(/\s+/);let lines,size;
 for(size=max;size>=15;size--){
  g.font=weight+' '+size+'px Tajawal';lines=[''];
  for(const a of words){
   const trial=lines.at(-1)?lines.at(-1)+' '+a:a;
   if(lines.at(-1)&&g.measureText(trial).width>w)lines.push(a);
   else lines[lines.length-1]=trial;
  }
  if(lines.length*size*1.52<=h)break;
 }
 const l={lines,size};if(layout.size>1600)layout.clear();layout.set(k,l);return l;
}
export function block(g,t,x,y,w,h,max,color,p,align='right',weight=700,mark='#e7ba6959',nib=false){
 const {lines,size}=fit(g,t,w,h,max,weight);
 const dy=size*1.52,top=y+(h-dy*lines.length)*.5,phase=clip(p??0)*lines.length;
 let tip;
 for(const [i,txt] of lines.entries()){
  g.font=weight+' '+size+'px Tajawal';
  const wide=Math.min(w,g.measureText(txt).width),right=align==='right'?x+w:x+(w+wide)/2,cy=top+(i+.56)*dy;
  if(p!=null&&phase>=i){
   const amt=clip(phase-i),xx=right-wide*amt;
   rect(g,xx,cy+.13*size,wide*amt,size*.39,mark,4);
   if(phase<i+1)tip=[xx,cy+size*.46];
  }
  label(g,txt,align==='right'?x+w:x+w/2,cy,size,color,w,align,weight);
 }
 if(tip&&nib)pen(g,...tip,.47,-1.68);
 return size;
}
