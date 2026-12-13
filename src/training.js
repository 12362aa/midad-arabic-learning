import {practice01to07} from './practice-01-07.js';
import {practice08to14} from './practice-08-14.js';
import {practice15to21} from './practice-15-21.js';
import {escapeHtml as h,orderChoices} from './learning.js';
import {quizMarkup} from './lesson-view.js';

const format=new Intl.NumberFormat('ar-EG').format;
const criteria=['استوفيت المطلوب في المهمة.','استندت إلى الفقرة وصغت فكرتي بأسلوبي.','راجعت الإملاء والربط بين الجمل.'];
export const trainings=[...practice01to07,...practice08to14,...practice15to21].map(item=>({
  ...item,
  questions:item.questions.map(({skill,prompt,right,why,wrong},i)=>orderChoices({
    id:`training-${item.number}-${i+1}`,skill,prompt,label:i?'اللغة في سياقها':'فهم المقروء',
    choices:[{text:right,why,correct:true},...wrong.map(([text,why])=>({text,why,correct:false}))]
  }))
}));

export function cleanTraining(item,saved){
  const draft=typeof saved?.draft==='string'?saved.draft:'';
  return {
    draft,
    checks:criteria.map((_,i)=>!!draft.trim()&&saved?.checks?.[i]===true),
    answers:item.questions.map((q,i)=>q.choices.find(c=>c.text===saved?.answers?.[i])?.text??null)
  };
}
export function resultFor(item,progress){
  const correct=item.questions.filter((q,i)=>q.choices.some(c=>c.correct&&c.text===progress.answers[i])).length;
  const reviewed=!!progress.draft.trim()&&progress.checks.every(Boolean);
  const done=correct===item.questions.length&&reviewed;
  const started=progress.answers.some(Boolean)||!!progress.draft.trim();
  return {correct,reviewed,done,started};
}
export function scoreLine(item,progress){
  const {correct,reviewed}=resultFor(item,progress);
  return `الاختيار الصحيح ${format(correct)} من ٢ · ${reviewed?'راجعت كتابتك ✓':'الكتابة للمراجعة الذاتية'}`;
}
export function trainingIndex(progress){
  const results=trainings.map(item=>resultFor(item,progress[item.number]));
  const count=results.filter(r=>r.done).length;
  const next=trainings.find((_,i)=>!results[i].done);
  return `<header class="lesson-opening"><div class="lesson-kicker">دفتر التطبيق · ص <bdi dir="ltr">٢٠٢–٢٢٦</bdi></div>
    <h2 id="dialogTitle">التدريبات العامة</h2>
    <p>اختر نصًّا، وأجب عن سؤالي الفهم واللغة، ثم راجع كتابتك بنفسك. الفقرات والأسئلة من إعداد مِداد، والأرقام تشير إلى التدريبات المناظرة في الكتاب.</p>
    <div class="training-links"><strong>أتممت ${format(count)} من ${format(trainings.length)}</strong>
    ${next?`<a class="button button-dark" href="#training-${next.number}">${count||results.some(r=>r.started)?'تابع':'ابدأ'} التدريب ${format(next.number)} ←</a>`:''}
    <a href="#lesson-integrated-practice">راجع شرح المهارات</a></div></header>
    <nav class="training-grid" aria-label="اختر رقم التدريب">${trainings.map((item,i)=>`<a href="#training-${item.number}" class="training-tile${results[i].done?' is-done':''}">
    <span>${format(item.number)}</span><b>${h(item.title)}</b><small>ص <bdi dir="ltr">${h(item.pages)}</bdi> · ${results[i].done?'اكتمل ✓':results[i].started?'قيد الحل':'لم تبدأ'}</small></a>`).join('')}</nav>`;
}
export function trainingView(item,progress,sourceUrl){
  const n=item.number;
  return `<header class="lesson-opening"><div class="training-links"><a href="#training">كل التدريبات</a>
    <span>تدريب ${format(n)} من ${format(trainings.length)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${h(sourceUrl)}#page=${parseInt(item.pages,10)+5}">الكتاب ص <bdi dir="ltr">${h(item.pages)}</bdi> ↗</a></div>
    <h2 id="dialogTitle">${h(item.title)}</h2>
    <p class="training-passage">${h(item.passage)}</p><small>نص وتدريب من إعداد مِداد. اختر إجابة لتقرأ تعليلها.</small></header>
    ${item.questions.map((q,i)=>quizMarkup(q,`training-${n}`,i)).join('')}
    <section class="write-task"><h3><label for="trainingDraft">${h(item.task)}</label></h3>
    <textarea id="trainingDraft" placeholder="اكتب هنا بأسلوبك…">${h(progress.draft)}</textarea>
    <p class="note-status" role="status">يُحفظ تقدمك على هذا الجهاز عند إتاحة التخزين.</p>
    <details class="model-answer" ${progress.checks.some(Boolean)?'open':''}><summary>قارن إجابتك بالنموذج وراجعها</summary>
    <p>${h(item.model)}</p><small>هذا نموذج ممكن. بعد الكتابة علّم ما حققته بنفسك.</small>
    <div class="rubric-list">${criteria.map((criterion,i)=>`<label><input type="checkbox" data-criterion="${i}" ${progress.checks[i]?'checked':''} ${progress.draft.trim()?'':'disabled'}> <span>${criterion}</span></label>`).join('')}</div></details></section>
    <p id="trainingScore" role="status">${scoreLine(item,progress)}</p>
    <nav class="training-links" aria-label="التنقل بين التدريبات">
    ${n>1?`<a href="#training-${n-1}">→ السابق</a>`:''}
    <a href="#training">الفهرس</a>
    ${n<trainings.length?`<a class="button button-dark" href="#training-${n+1}">التالي ←</a>`:'<a href="#lesson-integrated-practice">شرح المهارات ←</a>'}</nav>`;
}
