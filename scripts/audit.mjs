import {trainings} from '../src/training.js';
import {access,readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {lessons,expansions} from '../src/content.js';
import {reviewBank,practicePapers} from '../src/review-bank.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const errors=[];
for(const file of ['index.html','styles.css','src/reading-ui.css','src/application.js','src/content.js','CURRICULUM.md','specs/source-book.md'])try{await access(path.join(root,file));}catch{errors.push('ملف مفقود: '+file);}
const html=await readFile(path.join(root,'index.html'),'utf8');
const entry=await readFile(path.join(root,'src/app.js'),'utf8');
if(!entry.includes("import './application.js'"))errors.push('التطبيق الموسع غير مربوط بنقطة التشغيل');
if(!/<html[^>]+lang="ar"[^>]+dir="rtl"/.test(html))errors.push('اتجاه الصفحة أو لغتها');
if(!html.includes('./src/app.js')||!html.includes('./src/reading-ui.css'))errors.push('ربط التطبيق والواجهة');
if(lessons.length!==29||new Set(lessons.map(lesson=>lesson.id)).size!==29||Object.keys(expansions).length!==29)errors.push('تغطية معرّفات الوحدات29');
const allIds=new Set(),prompts=new Set();
const balance=[0,0,0];
for(const lesson of lessons){
  if(!lesson.pages||!lesson.summary||!lesson.title)errors.push(lesson.id+': تعريف الدرس');
  if(lesson.sections.length<3)errors.push(lesson.id+': شرح غير مفصل');
  const sectionIds=new Set();
  for(const section of lesson.sections){
    if(sectionIds.has(section.id))errors.push(lesson.id+': محور مكرر '+section.id);sectionIds.add(section.id);
    if(!section.title||!section.sourcePages||section.explanation.length<2||!section.examples?.length||section.examples.some(example=>!example.text||!example.analysis))errors.push(lesson.id+'/'+section.id+': شرح أو مصدر أو مثال');
    if(!lesson.questions.some(question=>question.skill===section.id))errors.push(lesson.id+'/'+section.id+': بلا تدريب');
  }
  if(lesson.questions.length<5)errors.push(lesson.id+': تدريب قليل');
  for(const question of lesson.questions){
    if(allIds.has(question.id))errors.push('سؤال مكرر:'+question.id);allIds.add(question.id);prompts.add(question.prompt);
    if(!sectionIds.has(question.skill)||!question.prompt||question.choices.length<3||question.choices.filter(choice=>choice.correct).length!==1||question.choices.some(choice=>!choice.text||!choice.why))errors.push(question.id+': مفتاح أو مهارة أو تفسير');
    balance[question.choices.findIndex(choice=>choice.correct)]++;
  }
  if(!lesson.writing?.prompt||!lesson.writing?.model||lesson.writing?.rubric.length<3)errors.push(lesson.id+': كتابة بلا نموذج ومعايير');
  if(!lesson.activity?.instruction||lesson.activity?.categories.length<2||lesson.activity?.items.length<3||lesson.activity.items.some(item=>!item.text||!item.why||!lesson.activity.categories.includes(item.answer)))errors.push(lesson.id+': نشاط غير قابل للتصحيح');
}
for(const question of [...reviewBank,...practicePapers.flatMap(paper=>paper.questions)]){
  if(allIds.has(question.id)||prompts.has(question.prompt))errors.push(question.id+': المراجعة تكرر سؤال الدرس');
  allIds.add(question.id);
  if(!question.pages||question.choices.filter(choice=>choice.correct).length!==1||question.choices.some(choice=>!choice.why))errors.push(question.id+': مصدر أو مفتاح المراجعة');
}
const integratedSkills=new Set(lessons.find(l=>l.id==='integrated-practice').sections.map(s=>s.id));
if(trainings.length!==21||!html.includes('href="#training"'))errors.push('فهرس التدريبات العامة');
for(const [i,item] of trainings.entries()){
  if(item.number!==i+1||!item.pages||!item.passage||!item.title||!item.task||!item.model||item.questions.length!==2)errors.push('بيانات التدريب '+item.number);
  for(const q of item.questions){
    if(!q.prompt||prompts.has(q.prompt)||allIds.has(q.id)||!integratedSkills.has(q.skill)||q.choices.length!==3||
       q.choices.filter(c=>c.correct).length!==1||q.choices.some(c=>!c.text||!c.why))errors.push('سؤال التدريب '+q.id);
    prompts.add(q.prompt);allIds.add(q.id);
  }
}
async function inspect(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())await inspect(file);else {if(/(^qa[-.]|\.pdf$|extracted|transcript|source-book)/i.test(entry.name))errors.push('ملف خاص في src:'+entry.name);if(/\.(js|css)$/.test(entry.name)){const text=await readFile(file,'utf8');if(/https?:\/\/(?:cdn\.|unpkg|fonts\.googleapis|cdnjs)/i.test(text))errors.push('اعتماد CDN:'+entry.name);}}}}
await inspect(path.join(root,'src'));
const result={lessons:lessons.length,sections:lessons.reduce((sum,lesson)=>sum+lesson.sections.length,0),lessonQuestions:lessons.reduce((sum,lesson)=>sum+lesson.questions.length,0),reviewQuestions:reviewBank.length,papers:practicePapers.length,paperQuestions:practicePapers.reduce((sum,paper)=>sum+paper.questions.length,0),writtenTasks:practicePapers.reduce((sum,paper)=>sum+paper.written.length,0),generalTrainings:trainings.length,trainingQuestions:trainings.flatMap(t=>t.questions).length,trainingWriting:trainings.filter(t=>t.model).length,correctPositions:balance,errors};
console.log(JSON.stringify(result,null,2));if(errors.length)process.exitCode=1;
