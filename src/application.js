import {trainings,cleanTraining,trainingIndex,trainingView,scoreLine} from './training.js';
import {countLabel} from './text.js';
import {lessons} from './content.js';
import {normalizeArabicSearch} from './text.js';
import {escapeHtml as h,orderChoices,sanitizeState,sampleQuestions,checkClassification,sanitizePaperNotes} from './learning.js';
import {lessonMarkup} from './lesson-view.js';
import {paperMarkup} from './papers-view.js';
import {reviewBank,practicePapers} from './review-bank.js';
import {workbenchMarkup,grammarOutput} from './grammar-workbench.js';
import {cohesionMarkup,assessCohesion,sequencePreview,lensMarkup,lensOutput} from './literary-workbench.js';

const sourceUrl='https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Sec3.pdf';
const categories=['الكل',...new Set(lessons.map(lesson=>lesson.category))];
const number=new Intl.NumberFormat('ar-EG');
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
let stored=null;try{stored=JSON.parse(localStorage.getItem('midad:v1')||'null');}catch{}
let state=sanitizeState(stored,lessons.map(lesson=>lesson.id));
let paperNotes={};try{paperNotes=sanitizePaperNotes(JSON.parse(localStorage.getItem('midad:papers:v1')||'{}'),practicePapers);}catch{}
let activeFilter='الكل',review=null,currentLesson=null,currentPaper=null,currentQuestions=[],paperAnswers={};
let focusBeforeDialog=null,focusReturnSelector=null;
function saveState(){try{localStorage.setItem('midad:v1',JSON.stringify(state));return true;}catch{return false;}}
function savePaperNotes(){try{localStorage.setItem('midad:papers:v1',JSON.stringify(paperNotes));return true;}catch{return false;}}
let currentTraining=null;
const trainingProgress=Object.fromEntries(trainings.map(item=>{
  let saved;
  try{saved=JSON.parse(localStorage.getItem('midad:training:v1:'+item.number));}catch{}
  return [item.number,cleanTraining(item,saved)];
}));
function saveTraining(){
  const entry=trainingProgress[currentTraining.number];
  $('#trainingScore').textContent=scoreLine(currentTraining,entry);
  try{
    localStorage.setItem('midad:training:v1:'+currentTraining.number,JSON.stringify(entry));
    $('.note-status').textContent='حُفظ تقدمك على هذا الجهاز.';
  }catch{$('.note-status').textContent='تعذّر الحفظ على الجهاز. انسخ مسودتك قبل المغادرة.';}
}
function openTraining(n){
  currentLesson=currentPaper=null;
  currentTraining=trainings.find(t=>t.number===n);
  currentQuestions=currentTraining?.questions||[];
  const progress=trainingProgress[n];
  $('#dialogContent').innerHTML=currentTraining?trainingView(currentTraining,progress,sourceUrl):trainingIndex(trainingProgress);
  currentQuestions.forEach((q,i)=>{
    const chosen=q.choices.findIndex(c=>c.text===progress.answers[i]);
    if(chosen>=0)answerQuestion($('[data-question="'+i+'"] [data-choice="'+chosen+'"]'),true);
  });
  if(currentTraining)addFilmLink(6,n);
  showDialog();
}
function renderFilters(){
  $('#filterRow').innerHTML=categories.map(category=>`<button class="filter-chip" type="button" data-filter="${h(category)}" aria-pressed="${category===activeFilter}">${h(category)}</button>`).join('');
}
function renderLessons(){
  const query=normalizeArabicSearch($('#searchInput').value.trim());
  const shown=lessons.filter(lesson=>(activeFilter==='الكل'||lesson.category===activeFilter)&&(!query||normalizeArabicSearch([lesson.title,lesson.subtitle,lesson.summary,...lesson.outcomes,...lesson.sections.map(section=>section.title)].join(' ')).includes(query)));
  $('#lessonGrid').innerHTML=shown.map(lesson=>`<button class="lesson-card${state.completed.includes(lesson.id)?' is-done':''}" type="button" data-open="${h(lesson.id)}" aria-haspopup="dialog"><span class="card-top"><span>${h(lesson.category)}</span><span class="card-symbol" aria-hidden="true">${number.format(lessons.indexOf(lesson)+1)}</span></span><span class="card-title">${h(lesson.title)}</span><span class="card-summary">${h(lesson.summary)}</span><span class="card-bottom"><span>${state.completed.includes(lesson.id)?'أُنجز ✓':`${countLabel(lesson.sections.length,'محاور','محورًا')} · ${countLabel(lesson.questions.length,'أسئلة','سؤالًا')}`}</span><span class="card-page">ص ${h(lesson.pages)} ←</span></span></button>`).join('');
  $('#emptyState').hidden=shown.length>0;
  $('#searchResultCount').textContent=`${countLabel(shown.length,'موضوعات','موضوعًا','موضوع واحد','موضوعان')}`;
  updateProgress();
}
function updateProgress(){
  const done=state.completed.length,percent=Math.round(done/lessons.length*100);
  for(const [id,value] of Object.entries({lessonCount:lessons.length,doneCount:done,progressPercent:percent,railDone:done,railTotal:lessons.length,questionCount:lessons.reduce((sum,lesson)=>sum+lesson.questions.length,0)}))$('#'+id).textContent=number.format(value);
  $('#progressBar').style.width=percent+'%';
  $('#progressBar').parentElement.setAttribute('aria-label',`أُنجز ${percent} بالمئة من الدروس`);
  $('#progressBar').parentElement.setAttribute('aria-valuenow',String(percent));
}
function showDialog(){
  const dialog=$('#lessonDialog');
  if(!dialog.open){focusBeforeDialog=document.activeElement;focusReturnSelector=focusBeforeDialog?.dataset.open?`[data-open="${focusBeforeDialog.dataset.open}"]`:focusBeforeDialog?.dataset.openPaper?`[data-open-paper="${focusBeforeDialog.dataset.openPaper}"]`:null;dialog.showModal();}
  dialog.scrollTop=0;$('.dialog-frame',dialog).scrollTop=0;$('#dialogClose').focus({preventScroll:true});
}
function openLesson(id,updateUrl=true){
  const lesson=lessons.find(item=>item.id===id);if(!lesson)return;
  currentTraining=null;currentLesson=lesson;currentPaper=null;currentQuestions=lesson.questions;
  $('#dialogContent').innerHTML=lessonMarkup(lesson,state,sourceUrl);
  const no=lessons.indexOf(lesson)+1,first=[1,6,14,20,22];
  const slot=first.findLastIndex(x=>x<=no);
  addFilmLink(slot+1,no-first[slot]+1);
  if(lesson.id==='abrogators')$('#lesson-activity').insertAdjacentHTML('afterend',workbenchMarkup());
  if(lesson.id==='artistic-unity')$('#lesson-activity').insertAdjacentHTML('afterend',cohesionMarkup());
  if(lesson.id==='poetic-experience')$('#lesson-activity').insertAdjacentHTML('afterend',lensMarkup());
  if(updateUrl)history.replaceState(null,'',`#lesson-${encodeURIComponent(id)}`);
  showDialog();
}
function openPaper(id,updateUrl=true){
  const source=practicePapers.find(item=>item.id===id);if(!source)return;
  currentTraining=null;currentPaper={...source,questions:source.questions.map(orderChoices)};currentLesson=null;currentQuestions=currentPaper.questions;paperAnswers={};
  $('#dialogContent').innerHTML=paperMarkup(currentPaper,paperNotes[id]);
  if(updateUrl)history.replaceState(null,'',`#paper-${encodeURIComponent(id)}`);
  showDialog();
}
function closeLesson(){
  if($('#lessonDialog').open)$('#lessonDialog').close();
}
function applyTheme(){
  document.documentElement.dataset.theme=state.theme;
  $('#themeToggle').setAttribute('aria-pressed',String(state.theme==='dark'));
  $('#themeToggle').textContent=state.theme==='dark'?'☼ الوضع الفاتح':'◐ الوضع الداكن';
}
function answerQuestion(button,restore=false){
  const card=button.closest('[data-question]'),questionIndex=Number(card.dataset.question),question=currentQuestions[questionIndex];
  const selected=Number(button.dataset.choice),answer=question?.choices[selected];if(!answer)return;
  $$('[data-choice]',card).forEach(option=>{option.setAttribute('aria-pressed',String(option===button));option.classList.toggle('is-correct',question.choices[Number(option.dataset.choice)].correct);option.classList.toggle('is-wrong',option===button&&!answer.correct);});
  const feedback=$('.quiz-feedback',card);feedback.dataset.state=answer.correct?'correct':'wrong';feedback.textContent=`${answer.correct?'صحيح. ':'راجع السبب. '}${answer.why}`;
  if(currentTraining){
    if(!restore){trainingProgress[currentTraining.number].answers[questionIndex]=answer.text;saveTraining();}
  }else if(currentPaper)paperAnswers[questionIndex]=selected;
  else {state.attempts[question.id]={selected,correct:answer.correct,at:Date.now()};saveState();}
}
function checkActivity(){
  if(!currentLesson?.activity)return;
  const selects=$$('[data-classify]');
  const results=checkClassification(currentLesson.activity,selects.map(select=>select.value));
  results.forEach((result,index)=>{const item=selects[index].closest('.classify-item');item.dataset.state=result.correct?'correct':'wrong';$('.classify-feedback',item).textContent=result.answered?`${result.correct?'صحيح. ':`التصنيف الصحيح: ${result.answer}. `}${result.why}`:'اختر تصنيفًا أولًا، ثم افحصه.';});
  $('.activity-result').textContent=`${number.format(results.filter(result=>result.correct).length)} من ${number.format(results.length)} روابط صحيحة`;
}
function startReview(){
  const selected=$('#reviewCategory').value;
  const bank=reviewBank.filter(question=>selected==='الكل'||question.category===selected);
  review={pool:sampleQuestions(bank,10),index:0,score:0,answered:false,missed:[]};renderReview();
  $('[data-review-choice]')?.focus({preventScroll:true});$('#reviewPanel').scrollIntoView({block:'nearest'});
}
function renderReview(){
  const panel=$('#reviewPanel');if(!review)return;
  if(review.index===review.pool.length){
    panel.innerHTML=`<div class="review-result"><span>نتيجة الجولة</span><strong>${number.format(review.score)} / ${number.format(review.pool.length)}</strong><p>${review.missed.length?'مهارات تحتاج تثبيتًا: '+[...new Set(review.missed)].map(h).join('، '):'أحسنت؛ ربطت الحكم بسببه في هذه الجولة.'}</p><button type="button" class="review-next" data-review-restart>جولة جديدة</button></div>`;return;
  }
  const question=review.pool[review.index];
  panel.innerHTML=`<span class="review-kicker">سؤال ${number.format(review.index+1)} من ${number.format(review.pool.length)} · ${h(question.category)} · ${h(question.skill)}</span><h3>${h(question.prompt)}</h3><div class="review-options">${question.choices.map((choice,index)=>`<button type="button" class="review-option" data-review-choice="${index}">${h(choice.text)}</button>`).join('')}</div><p class="review-feedback" aria-live="polite"></p><button class="review-next" type="button" data-review-next hidden>السؤال التالي ←</button>`;
  review.answered=false;
}
function answerReview(event){
  if(event.target.closest('[data-review-restart]')){startReview();return;}
  if(event.target.closest('[data-review-next]')){if(review?.answered){review.index++;renderReview();$('#reviewPanel').scrollIntoView({block:'nearest'});const next=$('[data-review-choice]')||$('[data-review-restart]');next?.focus({preventScroll:true});}return;}
  const button=event.target.closest('[data-review-choice]');if(!button||!review||review.answered)return;
  review.answered=true;const question=review.pool[review.index],answer=question.choices[Number(button.dataset.reviewChoice)];
  if(answer.correct)review.score++;else review.missed.push(question.skill);
  const feedback=$('.review-feedback');feedback.dataset.state=answer.correct?'correct':'wrong';feedback.textContent=`${answer.correct?'صحيح. ':'راجع الفكرة. '}${answer.why}`;
  $$('[data-review-choice]').forEach(option=>{option.disabled=true;option.classList.toggle('is-correct',question.choices[Number(option.dataset.reviewChoice)].correct);});
  $('[data-review-next]').hidden=false;
}
function scorePaper(){
  const answered=Object.keys(paperAnswers).length;
  const score=currentQuestions.filter((question,index)=>question.choices[paperAnswers[index]]?.correct).length;
  $('.paper-result').textContent=`اختيار الإجابة: ${number.format(score)} من ${number.format(currentQuestions.length)}. عدد إجاباتك ${number.format(answered)}. راجع الكتابة بنفسك وفق النموذج والمعايير؛ درجتها منفصلة.`;
}
function bindEvents(){
  $('#filterRow').addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(button){activeFilter=button.dataset.filter;renderFilters();renderLessons();$(`[data-filter="${activeFilter}"]`).focus();}});
  $('#searchInput').addEventListener('input',renderLessons);
  $('#lessonGrid').addEventListener('click',event=>{const button=event.target.closest('[data-open]');if(button)openLesson(button.dataset.open);});
  $('#paperGrid').addEventListener('click',event=>{const button=event.target.closest('[data-open-paper]');if(button)openPaper(button.dataset.openPaper);});
  $('#themeToggle').addEventListener('click',()=>{state.theme=state.theme==='dark'?'light':'dark';applyTheme();saveState();});
  $('#dialogClose').addEventListener('click',closeLesson);
  $('#lessonDialog').addEventListener('click',event=>{if(event.target===$('#lessonDialog')){const rect=$('#lessonDialog').getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeLesson();}});
  $('#lessonDialog').addEventListener('close',()=>{if(/^#training(?:-|$)/.test(location.hash))history.replaceState(null,'','#practice');else if(/^#(lesson|paper)-/.test(location.hash))history.replaceState(null,'','#library');currentTraining=null;currentLesson=null;currentPaper=null;currentQuestions=[];const target=focusBeforeDialog?.isConnected?focusBeforeDialog:focusReturnSelector?$(focusReturnSelector):$('#continueButton');target?.focus({preventScroll:true});});
  $('#dialogContent').addEventListener('click',event=>{
    const choice=event.target.closest('[data-choice]');if(choice){answerQuestion(choice);return;}
    const jump=event.target.closest('.lesson-toc a,[data-section-jump]');if(jump){event.preventDefault();$(jump.getAttribute('href'))?.scrollIntoView({block:'start',behavior:'instant'});return;}
    if(event.target.closest('[data-check-activity]')){checkActivity();return;}
    if(event.target.closest('[data-check-sequence]')){const result=assessCohesion($$('[data-sequence]').map(select=>select.value));$('.sequence-feedback').textContent=result.message;$('.sequence-feedback').dataset.state=result.state;return;}
    const lens=event.target.closest('[data-lens]');if(lens){$$('[data-lens]').forEach(button=>button.setAttribute('aria-pressed',String(button===lens)));$('.lens-output').innerHTML=lensOutput(lens.dataset.lens);return;}
    if(event.target.closest('[data-reset-activity]')){$$('[data-classify]').forEach(select=>{select.value='';delete select.closest('.classify-item').dataset.state;$('.classify-feedback',select.closest('.classify-item')).textContent='';});$('.activity-result').textContent='';return;}
    if(event.target.closest('[data-paper-score]')){scorePaper();return;}
    if(event.target.closest('[data-paper-reset]')){openPaper(currentPaper.id,false);return;}
    const complete=event.target.closest('[data-complete]');if(complete){const id=complete.dataset.complete;state.completed=state.completed.includes(id)?state.completed.filter(item=>item!==id):[...state.completed,id];saveState();complete.textContent=state.completed.includes(id)?'أُنجز الدرس ✓':'أنهيت هذا الدرس';complete.setAttribute('aria-pressed',String(state.completed.includes(id)));renderLessons();}
  });
  $('#dialogContent').addEventListener('input',event=>{
    if(currentTraining&&event.target.id==='trainingDraft'){
      const entry=trainingProgress[currentTraining.number];
      entry.draft=event.target.value;
      entry.checks.fill(false);
      $$('[data-criterion]').forEach(box=>{box.disabled=!entry.draft.trim();box.checked=false;});
      saveTraining();return;
    }
    const note=event.target.closest('[data-note]');if(note){state.notes[note.dataset.note]=note.value;$('.note-status').textContent=saveState()?'حُفظت كتابتك على هذا الجهاز.':'كتابتك موجودة الآن؛ تعذر حفظها على الجهاز.';}
    const paperNote=event.target.closest('[data-paper-note]');if(paperNote&&currentPaper){paperNotes[currentPaper.id]??={};paperNotes[currentPaper.id][paperNote.dataset.paperNote]=paperNote.value;$('.note-status').textContent=savePaperNotes()?'حُفظت مسودتك على هذا الجهاز.':'المسودة موجودة الآن؛ تعذر حفظها على الجهاز.';}
  });
  $('#dialogContent').addEventListener('change',event=>{
    if(currentTraining&&event.target.matches('[data-criterion]')){
      trainingProgress[currentTraining.number].checks[Number(event.target.dataset.criterion)]=event.target.checked;
      saveTraining();return;
    }
    if(event.target.matches('[data-grammar-operator],[data-grammar-number]'))$('.grammar-output').innerHTML=grammarOutput($('[data-grammar-operator]').value,$('[data-grammar-number]').value);
    if(event.target.matches('[data-sequence]')){$('.sequence-preview').innerHTML=sequencePreview($$('[data-sequence]').map(select=>select.value));$('.sequence-feedback').textContent='تغير ترتيب المقاطع؛ اختبر الترابط بعد التعديل.';delete $('.sequence-feedback').dataset.state;}
    if(event.target.matches('[data-classify]')){const row=event.target.closest('.classify-item');delete row.dataset.state;$('.classify-feedback',row).textContent='';$('.activity-result').textContent='غيّرت إحدى الروابط؛ افحصها مجددًا.';}
  });
  $('#continueButton').addEventListener('click',()=>openLesson((lessons.find(lesson=>!state.completed.includes(lesson.id))||lessons[0]).id));
  $('#surpriseLesson').addEventListener('click',()=>openLesson(lessons[Math.floor(Math.random()*lessons.length)].id));
  $('#reviewStart').addEventListener('click',startReview);$('#reviewPanel').addEventListener('click',answerReview);
  document.addEventListener('keydown',event=>{if(!$('#main').hidden&&event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable&&!$('#lessonDialog').open){event.preventDefault();$('#searchInput').focus();}});
  $('.skip-link').addEventListener('click',e=>{if(!$('#film-view').hidden){e.preventDefault();$('#film-view').focus();}});
  window.addEventListener('hashchange',routeFromHash);
}
function addFilmLink(n,l){
  const link=document.createElement('a');
  link.href='#film-'+n+'-'+l;
  link.className='film-entry in-chapter';
  link.textContent='▶ شاهد هذا الجزء في الفيلم';
  ($('#dialogTitle')||$('#dialogContent')).after(link);
}
let disposeFilm,revision=0;
const screenStorage={
  read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}},
  write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
};
function routeFromHash(){
  const screen=$('#film-view'),id=++revision;
  const daysLocation=location.hash.match(/^#days-(\d+)$/);
  const movie=daysLocation||location.hash.match(/^#film(?:s|-(\d+)(?:-(\d+))?)$/);
  disposeFilm?.();disposeFilm=null;
  screen.replaceChildren();screen.hidden=!movie;
  $('#main').hidden=!!movie;
  $('.site-footer').hidden=!!movie;
  $('.skip-link').href=movie?'#film-view':'#main';
  if(movie){
    closeLesson();
    screen.textContent='تجهيز قاعة مِداد…';
    if(daysLocation){
      import('./cinema/story-reader.js').then(({readChapter})=>{
        if(revision!==id)return;
        disposeFilm=readChapter(screen,Number(daysLocation[1]));
        screen.focus({preventScroll:true});window.scrollTo(0,0);
      }).catch(()=>{if(id===revision)screen.textContent='تعذّر فتح الفصل. حاول بعد التحقق من الاتصال.'});
      return;
    }
    import('./cinema/player.js').then(({openCinema})=>{
      if(id!==revision)return;
      disposeFilm=openCinema(screen,Number(movie[1]),Number(movie[2]),screenStorage);
      screen.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
    }).catch(()=>{if(id===revision)screen.textContent='تعذّر تحميل الأفلام. تحقّق من الاتصال وأعد فتح الصفحة.';});
    return;
  }
  if(/^#(?:library|top|method|practice|about|main)$/.test(location.hash))$(location.hash)?.scrollIntoView({block:'start',behavior:'instant'});
  const training=location.hash.match(/^#training(?:-([0-9]+))?$/);
  if(training){openTraining(Number(training[1]));return;}
  const match=location.hash.match(/^#(lesson|paper)-(.+)$/);
  if(!match){if($('#lessonDialog').open)closeLesson();return;}
  try{const id=decodeURIComponent(match[2]);if(match[1]==='lesson'&&currentLesson?.id!==id)openLesson(id,false);else if(match[1]==='paper'&&currentPaper?.id!==id)openPaper(id,false);}catch{}
}
function init(){
  $('#reviewCategory').innerHTML=categories.map(category=>`<option>${h(category)}</option>`).join('');
  $('#paperGrid').innerHTML=practicePapers.map((paper,index)=>`<button type="button" class="paper-card" data-open-paper="${h(paper.id)}"><span>ورقة ${number.format(index+1)}</span><h3>${h(paper.title)}</h3><p>${h(paper.description)}</p><b>افتح الورقة ←</b></button>`).join('');
  renderFilters();renderLessons();applyTheme();bindEvents();
  routeFromHash();
}
init();
