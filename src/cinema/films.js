import {days,partTitle} from './days.js';
import {lessons} from '../content.js';
import {trainings} from '../training.js';
import {daysDialogue} from './days-dialogue.js';

const reels=[
 ['القراءة','من قرار صغير في حديقة إلى رحلة البيروني. تتبّع القرائن التي يبني بها الكاتب حجّته.',1,5,'#b16439'],
 ['الشعر ومدارسه','راقب تغيّر الصورة والإيقاع وصوت الشاعر من الإحياء إلى الشعر الجديد.',6,13,'#7672b1'],
 ['الأدب النثري','ادخل ورشة المقال والرواية والقصة وخشبة المسرح. كيف يصنع السرد وجهة نظرك؟',14,19,'#bc5c48'],
 ['البلاغة والنقد','فكّك التجربة الشعرية وأعِد تركيب الصورة والعاطفة في بناء واحد.',20,21,'#367c8a'],
 ['التدريبات اللغوية','حرّك كلمات الجملة وتتبّع الضبط من الهمزة إلى الإعراب والتحويلات المتكاملة.',22,29,'#27806d'],
 ['دفتر التطبيق','اقرأ واحدًا وعشرين نصًّا جديدًا واختبر فهمك ولغتك ثم جرّب صياغتك الخاصة.',1,21,'#a2742e']
];
const reading=(text,min=6)=>Math.max(min,2+Math.ceil(text.trim().split(/\s+/).length/2.45));
const arabic=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function make([title,description,first,last,accent],index) {
 const number=index+1,training=number===6,scenes=[],keys=[];
 let duration=0;
 for(let unit=first;unit<=last;unit++){
  const l=(training?trainings:lessons)[unit-1], key=training?'training-'+unit:l.id;
  const lesson=unit-first+1;
  keys.push(key);
  const base={unit,lesson,key,heading:l.title,section:1,step:0,topic:l.title,pages:'ص '+arabic(l.pages)};
  function add(tag,text,extra={},d=reading(text)){
   scenes.push({...base,tag,text,...extra,id:scenes.length,start:duration,d});
   duration+=d;
  }
  function quiz(q,more={}){
   const choices=q.choices.map(c=>({...c}));
   let seed=Array.from(q.id).reduce((acc,c)=>(acc*31+c.codePointAt(0))>>>0,11);
   for(let i=choices.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [choices[i],choices[j]]=[choices[j],choices[i]];
   }
   const correct=choices.findIndex(c=>c.correct),solution=choices[correct];
   const answer=solution.text,points=choices.map(c=>c.why);
   const half=Math.max(reading([q.prompt,...choices.map(c=>c.text)].join(' '),9),reading([answer,...points].join(' '),8));
   add('اختبر فهمك',q.prompt,{quiz:true,question:q.id,topic:q.label,choices,answer,points,correct,...more},half*2);
  }
  if(training){
   add('نصّ التدريب',l.passage,{intro:true,passage:true},reading(l.passage,12)+3);
   for(const q of l.questions)quiz(q,{passageText:l.passage});
  }else{
   add('مدخل الدرس',l.summary,{intro:true},reading(l.summary,9));
   l.sections.forEach((part,i)=>{
    const ref={section:i+1,topic:part.title,pages:'ص '+arabic(part.sourcePages),skill:part.id};
    part.explanation.forEach((t,step)=>add(step?'تتبّع الفكرة':'داخل المشهد',t,{...ref,step,live:step===0,discussion:true},reading(t,10)));
    for(const ex of part.examples)add('شاهد وتفسير',ex.analysis,{...ref,example:true,context:ex.text},reading(ex.text+' '+ex.analysis,10));
    add('دقّق هنا',part.pitfall,{...ref,step:part.explanation.length,warning:true},reading(part.pitfall,7));
    l.questions.filter(q=>q.skill===part.id).forEach(q=>quiz(q,ref));
   });
   for(const q of l.questions)if(!l.sections.some(p=>p.id===q.skill))quiz(q);
   const {instruction,items}=l.activity;
   items.forEach((row,i)=>add('صنّف الشاهد',row.text,{sorting:true,quiz:true,topic:instruction,answer:row.answer,points:[row.why],step:i},2*Math.max(reading(row.text),reading(row.answer+' '+row.why))));
  }
  const prompt=training?l.task:l.writing.prompt, model=training?l.model:l.writing.model;
  add('جرّب الكتابة',prompt,{writing:true,topic:'اكتب إجابتك أولًا'},reading(prompt,10));
  add('نموذج كتابة',model,{model:true,context:prompt,topic:'صياغة ممكنة'},reading(model,10)+4);
  if(!training)add('مراجعة الصياغة',l.writing.rubric.join(' '),{rubric:l.writing.rubric,topic:'راجع ما كتبت'},reading(l.writing.rubric.join(' '),9));
 }
 return {number,title,description,accent,scenes,duration,link:lesson=>training?'#'+keys[lesson-1]:'#lesson-'+keys[lesson-1]};
}
function memoir(){
 const scenes=[];
 let duration=0;
 days.forEach((c,i)=>{
  const lesson=i+1,key='days-'+lesson;
  const base={lesson,key,unit:lesson,heading:c.title,pages:c.ref,section:c.part,step:0,topic:partTitle(c.part)+' · الفصل '+arabic(c.number)};
  function add(tag,text,extra,d=reading(text,11)){
   scenes.push({...base,tag,text,...extra,id:scenes.length,start:duration,d});duration+=d;
  }
  c.scenes.forEach(({topic,text,motif},step)=>add(step?topic:base.topic,text,{topic,step,motif,story:true,discussion:true,intro:step===0,live:true,dialogue:daysDialogue[lesson]?.[step]??[]},reading(text,11)+1));
  const {q,correct,options,reason}=c.quiz;
  const choices=options.map((text,k)=>({text,correct:k===correct,why:k===correct?reason:'قارن هذا الاختيار بالدليل المبيّن مع الإجابة الصحيحة.'}));
  const points=choices.map(x=>x.why),answer=options[correct];
  add('اختبر فهمك',q,{quiz:true,question:key+'-q',choices,points,correct,answer},2*Math.max(reading(q+' '+options.join(' '),10),reading(reason+' '+answer,10)));
  add('جرّب الكتابة',c.prompt,{writing:true,topic:'اكتب إجابتك أولًا'});
  add('نموذج كتابة',c.model,{model:true,context:c.prompt,topic:'صياغة ممكنة'},reading(c.model,12)+2);
 });
 return {number:7,title:'الأيام',description:'من ذاكرة القرية إلى حلقات الأزهر. اقرأ سيرة طه حسين في جزأيها، وتتبع أثر كل موقف في الصبي.',accent:'#537797',scenes,duration,link:lesson=>'#days-'+lesson};
}
export const films=[...reels.map(make),memoir()];
