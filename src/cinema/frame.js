import {dialogueAt} from './dialogue-voice.js';
import {desk} from './desk.js';
import {clip,smooth,ar,line,rect,label,pen,block} from './ink.js';
import * as poetry from './poetry.js';
import * as prose from './prose.js';
import * as memoir from './memoir.js';
import * as grammar from './grammar.js';

const cream='#fff4d8',brass='#e8bb72',ink='#212e31',rust='#81361e',green='#145947';
const decks=['#243639','#282639','#412627','#213947','#19372f','#463827','#25324a'];
function seal(g,x,y,t,r=31,color=rust){
 g.save();g.translate(x,y);g.rotate(-.12);
 for(const z of [r,r-4]){g.lineWidth=z===r?2:1;g.strokeStyle=color;g.beginPath();g.arc(0,0,z,0,Math.PI*2);g.stroke()}
 label(g,t,0,3,25,color,1.65*r);g.restore();
}
// Keep each range together. The next column starts at x=288.
export function pageRows(pages) {
 const groups = ar(pages).replace(/^ص\s+/, '').split(/،\s*/);
 if (groups.length < 3 || pages.length <= 20) return [groups.join('، ')];
 const mid = Math.floor(groups.length / 2);
 return [groups.slice(0, mid).join('، '), groups.slice(mid).join('، ')];
}
function reference(g,s){
 if(s.story) return label(g,s.pages,53,669,26,cream,220,'left');
 const rows=pageRows(s.pages);
 if(rows.length===1) return label(g,ar(s.pages).replace('ص ','ص \u2066')+'\u2069',53,669,26,cream,220,'left');
 for(const [i,row] of rows.entries()){
  const numbers=row.split('، ').map(range=>'\u2066'+range+'\u2069').join('، ');
  label(g,'ص '+numbers,269,654+i*28,23,cream,224,'right');
 }
}
function cover(g,f){
 const bg=decks[f.number-1],fade=g.createLinearGradient(0,0,1280,720);
 fade.addColorStop(0,bg);fade.addColorStop(1,'#10191e');
 g.fillStyle=fade;g.fillRect(0,0,1280,720);
 rect(g,36,115,1208,521,'#0000004c',22);
 for(const yy of [106,100,94])rect(g,29,yy,1222,526,yy===94?'#fbefd2':yy===100?'#dbc79b':'#b5a377',15);
 const wash=g.createLinearGradient(0,0,0,526);
 wash.addColorStop(0,'#e8cc932d');wash.addColorStop(.5,'#fffdf69c');wash.addColorStop(1,'#e0ae5722');
 rect(g,29,94,1222,526,wash,15);
 seal(g,62,47,ar(f.number),27,brass);label(g,'مِداد   /   '+f.title,111,52,30,cream,429,'left');
}
function strip(g,p,c,x,y,w){
 rect(g,x,y,w,6,c+'25',4);rect(g,x+w*(1-p),y,w*p,6,c,4);
}
function choices(g,s,p,deck){
 const solved=p>=.5,u=p*2%1;
 block(g,s.text,74,107,1132,137,39,ink,u,'center');
 if(s.sorting){
  const opened=smooth(p,.5,.65);
  line(g,230,278,1050,278,'#b89157');
  if(solved){
   rect(g,222,297,836,110,green,20);
   label(g,s.answer,640,360,42,cream,762);
   block(g,s.points[0],135,414,1010,158,36,ink,u,'center');
   seal(g,153,345+(1-opened)*86,'دليل',42,green);
  }else{
   block(g,s.topic,151,286,978,106,36,rust,null,'center');
   const x=988-698*u;
   line(g,x,475,991,475,deck,3);pen(g,x,475,1.03);
   label(g,'اختر التصنيف واذكر السبب',640,531,28,deck,700);
  }
 }else{
  for(const [i,c] of s.choices.entries()){
   const selected=solved&&i===s.correct,y=253+i*113;
   rect(g,70,y,1143,101,selected?green:i%2?'#f2e2be':'#fffaf0',10);
   seal(g,1154,y+50,'أبج'[i],28,selected?cream:rust);
   if(!solved)block(g,c.text,112,y+4,986,93,34,ink,clip(u*3-i),'right');
   else{
    block(g,c.text,628,y+2,469,98,27,selected?cream:ink,null);
    line(g,604,y+19,604,y+83,'#ba945a');
    block(g,c.why,91,y+2,486,98,27,selected?cream:rust,clip(u*3-i),'right',700,selected?'#e9cf7f55':'#d995423b');
   }
  }
 }
 strip(g,u,solved?green:rust,91,597,1095);
}
function study(g,s,p,deck){
 const t=s.example?'تأمّل الشاهد':s.model?'المطلوب':s.writing?'خطّة الإجابة':s.rubric?'مقياس المراجعة':'النصّ';
 rect(g,60,131,674,455,'#ad89545c',10);rect(g,55,123,674,455,'#fffaf0',10);
 line(g,87,197,690,197,'#b79153');
 label(g,t,391,165,32,rust,570);
 if(s.rubric){
  s.rubric.forEach((a,i)=>{
   const v=s.rubric.length,dy=350/v,u=clip(p*v-i);
   block(g,a,86,209+i*dy,550,dy-2,26,ink,u);
   if(u>.42)seal(g,671,209+(i+.5)*dy,ar(i+1),21,green);
  });
 }else if(s.writing){
  ['حدّد غرض الكتابة','رتّب أفكارك','اختر شاهدًا مناسبًا','راجع الصياغة والضبط'].forEach((a,i)=>{
   const f=clip(4*p-i);
   label(g,a,403,255+82*i,33,f>.5?green:ink,480);
   strip(g,f,green,201,282+i*82,406);
   if(f>0&&f<1)pen(g,605-f*403,283+i*82,.63);
  });
 }else block(g,s.context,89,209,600,347,41,ink,smooth(p,.04,.67),'center',700,'#bc792849',true);
 const right=s.example?'ما الذي يكشفه الشاهد؟':s.rubric?'قبل أن تنتهي':s.writing?'مهمّة قصيرة':'اقرأ صياغة مقترحة';
 label(g,right,1200,166,30,rust,443,'right');
 const msg=s.rubric?'عد إلى إجابتك. حدّد العبارة التي تحقّق كل بند، ثمّ أصلح ما غاب عنها.':s.text;
 block(g,msg,771,205,426,367,35,ink,smooth(p,.35,.95));
}
export async function renderer(canvas,f){
 await Promise.all([400,700].map(w=>document.fonts.load(w+' 34px Tajawal','مِداد')));
 canvas.width=1280;canvas.height=720;
 const g=canvas.getContext('2d',{alpha:false}),deck=decks[f.number-1];
 let lost=false,last;
 const draw=(s,p,wide=false,externalCaption=false)=>{
  last=[s,p,wide,externalCaption];
  if(lost)return;
  g.resetTransform?.();g.beginPath();g.save();
  try{
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  // Paint an opaque base even after a lost context or an interrupted scene.
  g.fillStyle='#10191e';g.fillRect(0,0,1280,720);
  if(wide&&s.story){
   g.save();g.translate(0,-14);g.scale(1280/760,1280/760);
   memoir.draw(g,s,p);g.restore();
   const opening=Math.max(0,1-p*s.d/1.7);
   if(opening>0){
    g.globalAlpha=opening;
    rect(g,680,24,570,68,'#10191ee0',12);
    label(g,s.intro?s.heading:s.topic,1226,60,34,cream,516,'right');
   }
   return;
  }
  cover(g,f);g.direction='rtl';
  label(g,s.heading,1235,52,36,cream,675,'right');
  let tag=s.quiz&&p>=.5?'الإجابة والتفسير':s.tag;
  if(s.quiz)choices(g,s,p,deck);
  else if(s.passage){
   g.save();g.translate(54,134);g.beginPath();g.roundRect(0,0,380,444,12);g.clip();
   desk(g,s,p);g.restore();
   block(g,s.text,466,124,736,459,38,ink,smooth(p,.01,.96),'right',700,'#e9bb695a',true);
  }else if(s.example||s.model||s.writing||s.rubric)study(g,s,p,deck);
  else {
   rect(g,56,141,760,444,'#5b3e2b4f',12);
   g.save();g.translate(51,135);g.beginPath();g.roundRect(0,0,760,444,11);g.clip();
   const atelier=s.story?memoir:s.unit<14?poetry:s.unit<22?prose:grammar;
   atelier.draw(g,s,p);g.restore();
   const tint=s.warning?rust:deck;
   block(g,s.topic,844,109,366,115,33,tint,null);
   strip(g,smooth(p,.01,.98),tint,844,232,360);
   block(g,s.text,844,248,366,354,32,ink,clip((p-.02)*1.08),'right',s.warning?700:400);
  }
  reference(g,s);
  label(g,tag,1228,668,29,brass,276,'right');
  const marker=s.intro?'بداية  '+s.heading:s.quiz&&s.sorting?'استدلّ من الشاهد':s.quiz?s.topic:s.example?s.topic:s.heading;
  const spoken=s.story&&!externalCaption&&dialogueAt(s,p)?.line;
  if(spoken){
   rect(g,31,633,1218,65,deck,8);
   label(g,spoken.speaker,1221,668,30,brass,209,'right');
   label(g,spoken.text,975,668,33,cream,907,'right');
  }else label(g,marker,618,669,26,cream,660);
  strip(g,p,brass,44,703,1192);
  }finally{g.restore()}
 };
 if(canvas.addEventListener){
  canvas.addEventListener('contextlost',event=>{event.preventDefault();lost=true});
  canvas.addEventListener('contextrestored',()=>{lost=false;if(last)draw(...last)});
 }
 return draw;
}
