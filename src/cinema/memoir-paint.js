// Draw in logical units. Reuse fixed silhouettes without caching dynamic geometry.
const cache=new Map();
export function studio(g){
 const xy=(x,y,k,fn,angle=0,ky=k)=>{g.save();g.translate(x,y);if(angle)g.rotate(angle);g.scale(k,ky);fn();g.restore()};
 const alpha=(opacity,fn)=>{g.save();g.globalAlpha*=Math.min(1,Math.max(opacity,0));fn();g.restore()};
 const fill=(color,d)=>{g.fillStyle=color;if(d)g.fill(d);else g.fill()};
 const edge=(color,w,d)=>{g.lineWidth=w;g.strokeStyle=color;if(d)g.stroke(d);else g.stroke()};
 const path=(svg,c,b,w=1)=>{
  let d=cache.get(svg);
  if(!d){d=new Path2D(svg);if(cache.size<450)cache.set(svg,d)}
  if(c)fill(c,d);if(b)edge(b,w,d)
 };
 const oval=(x,y,w,h,c,b,l=1,rot=0)=>{g.beginPath();g.ellipse(x,y,w,h,rot,0,2*Math.PI);if(c)fill(c);if(b)edge(b,l)};
 const box=(x,y,w,h,c,r=0)=>{g.fillStyle=c;if(!r){g.fillRect(x,y,w,h);return}g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 const line=(x,y,X,Y,c,w=1)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);edge(c,w)};
 const curve=(x,y,a,b,u,v,c,w=1)=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);edge(c,w)};
 const tint=(d,a)=>{a.forEach((c,i)=>d.addColorStop(i/(a.length-1),c));return d};
 const shade=(y,Y,...a)=>tint(g.createLinearGradient(0,y,0,Y),a);
 const side=(x,X,...a)=>tint(g.createLinearGradient(x,0,X,0),a);
 const halo=(x,y,r,c)=>box(x-r,y-r,2*r,2*r,tint(g.createRadialGradient(x,y,0,x,y,r),[c,c.slice(0,7)+'00']));
 const book=(x,y,k,u=0,rot=0)=>xy(x,y,k,()=>{
  const dark='#66372d',paper='#ffe6ad';
  path('M-68 -14 Q-25 -21 0 -7 Q27 -20 68 -14 L76 12 Q31 10 0 22 Q-32 10 -76 13Z',dark,'#351d22',2);
  for(const sign of [1,-1])xy(0,0,sign,()=>{
   path('M0 -9 Q21 -24 62 -20 L72 8 Q31 5 0 18Z',shade(-25,16,'#c99561',paper,'#e4ad70'));
   for(let i=0;i<5;i++)curve(7,-7+4*i,24,-17+4*i,55+2*i,-15+4*i,'#8e6238',1.1);
   curve(0,17,32,5,71,8,'#bc844d',2);
  },0,1);
  if(u>0&&u<1)xy(0,0,Math.cos(Math.PI*u),()=>path('M0 -9 Q18 -43 64 -42 L72 -15 Q25 -15 0 18Z',paper,'#b88b5b'),0,1)
 },rot);
 return {g,xy,alpha,path,oval,box,line,curve,shade,side,halo,book};
}
