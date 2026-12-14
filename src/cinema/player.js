import {reader} from './reader.js';
import {films} from './films.js';
import {renderer} from './frame.js';
import {soundtrack} from './sound.js';
import {cues} from './cues.js';
import {dialogueAt,voiceEvents,adjacentStory} from './dialogue-voice.js';

const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const pad=n=>String(n).padStart(2,'0');
const clock=t=>(t>=3600?Math.floor(t/3600)+':':'')+pad(Math.floor(t/60)%60)+':'+pad(Math.floor(t%60));
const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prose=t=>safe(t);
const fold=t=>t.normalize('NFKC').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[−–]/g,'-').replace(/[\s^]/g,'').replace(/·/g,'.').replace(/[\u064b-\u065fـ\[\]]/g,'').replace(/[إآأ]/g,'ا').replace(/ى/g,'ي').toLowerCase();
const intros=f=>f.scenes.filter(s=>s.intro);
const lessonCount=f=>f.number===4?'درسان':ar(intros(f).length)+(f.number===7?' فصلًا':f.number===6?' تدريبًا':' دروس');
const position=n=>'midad-cinema-time-'+n;
const ids=films.map(f=>f.title);
const anchor=(f,lesson)=>'#film-'+f.number+(lesson?'-'+lesson:'');
const asset=n=>new URL('./covers/'+n+'.webp',import.meta.url).href;
function hall(root,storage){
  const last=films[storage.read('midad-cinema-last',0)-1];
  const time=f=>Math.max(0,Math.min(f.duration,+storage.read(position(f.number),0)||0));
  const continueFilm=last&&time(last)>1&&time(last)<last.duration;
  root.innerHTML=`<header class="reel-hero">
    <div><a href="#top">مِداد</a> / قاعة العرض
    <h1>حين تتحرّك الكلمات</h1>
    <p>اقرأ المشهد، ودوّن شاهدًا، ثم جرّب الإجابة قبل أن ينكشف الحل.</p>
    ${continueFilm?`<a class="reel-resume" href="${anchor(last)}">▶ أكمل فيلم ${ids[last.number-1]} من <bdi>${clock(time(last))}</bdi></a>`:''}</div>
    <svg viewBox="0 0 290 170" aria-hidden="true">
     <path d="M12 124Q87 104 146 139Q198 105 281 125L278 131Q198 118 146 146Q88 115 12 132" fill="#d4a363"/>
     <path d="M14 35Q78 16 141 45V133Q91 103 14 117Z" fill="#f8e7bf"/>
     <path d="M276 35Q216 13 147 45V133Q222 99 276 117Z" fill="#e8d7a8"/>
     <g stroke="#7e4735" stroke-width="2" fill="none"><path d="M36 55Q80 45 116 63M36 68Q77 60 116 75M36 81Q98 77 116 88M243 51Q204 46 165 61M243 65Q193 59 165 74M243 78Q199 72 165 87"/></g>
     <path class="pen-stroke" d="M88 102Q138 26 11 5Q40 65 89 71L107 100L50 40Z" fill="#bd6b42"/></svg></header>
    <div class="reel-band"><b>أفلام مِداد</b><span>٢٩ وحدة و٢١ تدريبًا وقصة الأيام · ${ar(films.flatMap(f=>f.scenes).filter(s=>s.quiz).length)} وقفة سؤال</span></div>
    <div class="reel-grid">${films.map(f=>{
      const n=f.number,t=time(f);
      return `<a href="${anchor(f)}" class="reel-card" style="--tint:${f.accent}">
        <div class="reel-image"><img width="760" height="444" alt="" src="${asset(n)}"><i style="width:${100*t/f.duration}%"></i></div>
        <div class="reel-info"><small>الفيلم ${ar(n)} · ${lessonCount(f)}</small><bdi>${clock(f.duration)}</bdi></div>
        <strong>${safe(f.title)}</strong><p>${safe(f.description)}</p>
        <span class="reel-go"><span aria-hidden="true">▶</span> ${t>=f.duration?'أعد المشاهدة':t>1?'كمّل من <bdi>'+clock(t)+'</bdi>':'شاهد الفيلم'}</span>
      </a>`;
    }).join('')}</div>`;
}
const button=(id,t,label=t)=>`<button type="button" data-do="${id}" aria-label="${label}" title="${label}">${t}</button>`;
const option=(value,label)=>`<option value="${value}">${label}</option>`;
export function openCinema(root,n,lesson,storage){
  const film=films[n-1];
  if(!film){hall(root,storage);return null}
  const {duration,scenes}=film,chapters=intros(film);
  const start=chapters[lesson-1],stored=Number(storage.read(position(n),0));
  let t=start?.start??(stored>0&&stored<duration?stored:0);
  const events=cues.filter(e=>e.film===n);
  const recorded=events.some(e=>e.real),lines=n===7?voiceEvents(scenes):[];
  const key='midad-cinema-favs-'+n,settings='midad-cinema-prefs';
  const prefs=storage.read(settings,{})||{};
  const rates=[.5,.75,1,1.25,1.5,2];
  let rate=rates.includes(prefs.rate)?prefs.rate:1;
  let mode=['real','off','all'].includes(prefs.mode)?prefs.mode:'all';
  let hold=!!prefs.hold, repeat=false, continuous=n===7&&!!prefs.continuous;
  const marks=storage.read(key,[]);
  const saved=new Set(Array.isArray(marks)?marks.filter(i=>scenes[i]):[]);
  const $=s=>root.querySelector(s),get=id=>$('[data-do="'+id+'"]');
  const ctrl=new AbortController(),listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:ctrl.signal});
  root.innerHTML=`<div class="reel-bar"><a href="#films">→ قاعة الأفلام</a><span>الفيلم ${ar(n)}</span>
    <select aria-label="تغيير الفيلم" id="reel-change">${films.map(f=>option(f.number,ar(f.number)+' · '+ids[f.number-1])).join('')}</select></div>
    <h1 class="reel-title">${safe(film.title)}</h1>
    <div class="reel-stage" style="--tint:${film.accent}">
      <div class="reel-picture" role="group"><div class="reel-crop"><canvas width="1280" height="720" role="img" aria-label="رسم متحرك" aria-describedby="reel-caption"></canvas></div>
        <p class="reel-loading" role="status">تجهيز الحبر والرسوم…</p></div>
      <div class="reel-panel">
      ${n===7?'<div id="reel-dialogue" class="reel-dialogue" dir="rtl" role="status" aria-live="polite" hidden><b></b><span></span></div>':''}
      <div class="reel-seek" dir="ltr"><bdi id="reel-elapsed"></bdi><div><div class="reel-notches">${chapters.slice(1).map(s=>`<i style="left:${s.start/duration*100}%"></i>`).join('')}</div>
        <input id="reel-time" aria-label="موضع العرض بالثواني" type="range" min="0" max="${duration}" step=".1" value="${t}"></div><bdi>${clock(duration)}</bdi></div>
      <div class="reel-buttons">
        ${button('play','▶ تشغيل','تشغيل')}${button('prev','⟶','المشهد السابق')}${button('again','↻','أعد المشهد')}${button('next','⟵','المشهد التالي')}
        <select id="reel-rate" dir="ltr" aria-label="سرعة العرض">${rates.map(v=>option(v,v+'×')).join('')}</select>
        <select id="reel-audio" aria-label="نوع المؤثرات">${option('all','كل المؤثرات')+option('real','التسجيلات فقط')+option('off','كتم الصوت')}</select>
        ${n===7?button('dialogue','صوت الشخصيات')+button('continuous','مشاهدة متصلة'):''}
        ${button('voice','اسمع النص')}${button('zoom','تكبير الرسم')}${button('full','⛶','ملء الشاشة')}
      </div>
      <div class="reel-inline">${button('answer','اكشف الإجابة')}<span id="voice-status" role="status"></span>${n===7?'<span id="dialogue-status" role="status">حوار تمثيلي بأصوات مولّدة</span>':''}<span id="reel-event"></span></div>
      <div id="reel-caption" dir="rtl"></div>
    <section class="reel-exercise"><div id="reel-ask" hidden></div><p id="reel-feedback" role="status"></p></section>
      <div class="reel-quiet" hidden>يحتوي هذا الفيلم على تمثيل تعليمي فقط. اختَر «كل المؤثرات» لسماعه.</div>
      <div class="reel-warning" hidden role="status">تعذّر تحميل بعض الأصوات. العرض المرئي مستمر.</div>
      </div>
    </div>
    <div class="reel-strip">
      <label><input id="reel-hold" type="checkbox"> توقّف قبل الحل ونموذج الكتابة</label>
      ${button('repeat','تكرار المشهد')}${button('save','☆ احفظ المشهد')}${button('read','تكبير الشرح')}
      <a id="reel-lesson">${n===7?'اقرأ الفصل':'افتح في مِداد'} ←</a>
    </div>
    <section class="reel-draft" hidden>
      <label for="reel-writing">مسوّدتي · <span></span></label>
      <p id="reel-task"></p>
      <textarea id="reel-writing" maxlength="6000" rows="4" placeholder="جرّب صياغتك هنا وقارنها بالنموذج بعد إكمال العرض." aria-describedby="reel-task"></textarea>
      <div><small id="reel-count" role="status"></small>
        ${button('export','نزّل مسوّدات الفيلم')}
        ${button('model','قارن بالنموذج')}</div>
    </section>
    <div class="reel-current"><strong></strong> <span></span></div>
    <div class="reel-shelf">
      <div class="reel-tools"><label>ابحث في الفيلم<input type="search" id="reel-find" placeholder="اكتب كلمة من الشرح"></label>
        <label>عرض<select id="reel-kind">${[['chapters',n===7?'فهرس الفصول':'فهرس الدروس'],['all','كل المشاهد'],['discussion','شرح المحاور'],['warning','تنبيهات'],['writing','مهام الكتابة'],['model','نماذج كتابة'],['example','أمثلة محلولة'],['quiz','أسئلة'],['saved','محفوظاتي']].filter(([v])=>n!==7||!['warning','example'].includes(v)).map(a=>option(...a)).join('')}</select></label></div>
      <div id="reel-list" aria-label="انتقل إلى المشهد"></div>
    </div>
    <details class="reel-help"><summary>عن الرسم والصوت ومفاتيح المشغّل</summary>
    <p>${n===7?'الأيام حسب كتاب السيرة للثالث الثانوي ٢٠٢٦–٢٠٢٧. تشير الأرقام إلى الصفحات المطبوعة، والرسوم تتخيّل بيئة السيرة.':'نظّمت الأفلام شروح مِداد وأمثلتها بحسب ترتيب الكتاب. تشير الصفحات إلى موضع الموضوع في الكتاب، والرسوم والشواهد التدريبية من إعداد مِداد.'}</p>
    <p>يوقف «اسمع النص» الفيلم ويقرأ الجزء الظاهر بصوت آلي يقدّمه المتصفّح. يعتمد توفر الصوت العربي على الجهاز، وقد يحتاج إلى الإنترنت.</p>
    ${n===7?'<p>الحوار في «الأيام» تمثيل تعليمي يعيد صياغة معنى المواقف ولا ينقل عبارات الكتاب حرفيًا. تأتي أصوات الشخصيات المولّدة مع الفيلم وتبقى الترجمة عند الكتم. اختر «مشاهدة متصلة» لعرض اللوحة كاملة وتجاوز وقفات المذاكرة. يمكنك فتح أي سؤال من الفهرس للعودة إلى المذاكرة. يكتم «كتم الصوت» الحوار والمؤثرات معًا.</p>':''}
    <p>اختَر «التسجيلات فقط» لسماع المؤثرات المسجلة. يشمل خيار «كل المؤثرات» أيضًا تمثيلات صوتية تعليمية. يحفظ المتصفّح موضعك وتفضيلاتك على هذا الجهاز عند إتاحة التخزين.</p>
    <p>المسافة للتشغيل والإيقاف. السهمان للتنقّل خمس ثوانٍ، وعند تحديد شريط الزمن ينتقل السهم عُشر ثانية. اضغط <bdi>M</bdi> للكتم و<bdi>F</bdi> لملء الشاشة.</p></details>`;
  const stage=$('.reel-stage'),canvas=$('canvas'),seek=$('#reel-time'),elapsed=$('#reel-elapsed');
  const kind=$('#reel-kind'),find=$('#reel-find'),list=$('#reel-list'),caption=$('#reel-caption');
  const select=$('#reel-audio'),audio=soundtrack([...events,...lines],()=>{if(!ctrl.signal.aborted)$('.reel-warning').hidden=false});
  const stopVoice=reader(get('voice'),$('#voice-status'),caption,'ar-EG',()=>{if(playing)pause()},ctrl.signal);
  const dialogueOn=n===7&&prefs.dialogue!==false;
  let playDialogue=dialogueOn;
  const dialogueButton=n===7?get('dialogue'):null,dialogueStatus=n===7?$('#dialogue-status'):null;
  const subtitle=$('#reel-dialogue');
  let lastLine;
  const taskBox=$('.reel-draft'),draft=$('#reel-writing'),draftState=$('#reel-count');
  const tasks=scenes.filter(s=>s.writing),draftId=l=>'midad-draft-'+n+'-'+l;
  const memory=new Map();
  function restore(l){
    const text=memory.get(l)??storage.read(draftId(l),'');
    return typeof text==='string'?text.slice(0,6000):'';
  }
  function countDraft(){
    const words=draft.value.trim().match(/\S+/gu)?.length||0;
    const stored=storage.read(draftId(current.lesson),'');
    draftState.textContent='عدد الكلمات '+ar(words)+(draft.value!==stored?' · تعذّر الحفظ الدائم، نزّل نسخة قبل المغادرة.':words?' · حُفظت على هذا الجهاز':'');
    get('export').disabled=!tasks.some(s=>restore(s.lesson).trim());
  }
  function writing(s){
    taskBox.hidden=!(s.writing||s.model||s.rubric);
    if(taskBox.hidden)return;
    const task=tasks[s.lesson-1];
    $('.reel-draft span').textContent=s.heading;
    $('#reel-task').textContent=task.text;
    draft.value=restore(s.lesson);countDraft();
    get('model').hidden=!!s.model;
  }
  const on=(btn,fn)=>listen(get(btn),'click',fn);
  function reading(v){
    stage.classList.toggle('reading',v);flag('read',v);
    get('read').textContent=v?'إخفاء الشرح المكبّر':'تكبير الشرح';
    get('read').title=get('read').textContent;
    get('read').setAttribute('aria-label',get('read').textContent);
  }
  function transcript(s,answer){
    const ref=s.context||s.passageText||(s.sorting?s.topic:'');
    caption.scrollTop=0;
    caption.innerHTML=(ref?'<small>'+prose(ref)+'</small>':'')+prose(s.text);
    if(answer)caption.innerHTML+='<br><b>الإجابة الصحيحة · '+prose(s.answer)+'</b>';
    if(s.choices)caption.innerHTML+='<ol>'+s.choices.map((c,i)=>'<li>'+prose(c.text)+(answer?' — '+prose(c.why):'')+'</li>').join('')+'</ol>';
    else if(answer)caption.innerHTML+='<br>'+prose(s.points[0]);
    const ask=$('#reel-ask');
    ask.hidden=!s.choices||answer;
    ask.innerHTML=!ask.hidden?s.choices.map((c,i)=>'<button type="button" data-choice-film="'+i+'"'+(answer?' disabled':'')+'>'+('أبج'[i])+' · '+prose(c.text)+'</button>').join(''):'';
    $('#reel-feedback').textContent='';
  }
  function renderDialogue(s,p){
    if(n!==7)return;
    const line=dialogueAt(s,p)?.line;
    if(line!==lastLine||subtitle.hidden===!!s.story){
      subtitle.hidden=!s.story;
      subtitle.querySelector('b').textContent=line?.speaker||'';
      subtitle.querySelector('span').textContent=line?.text||(s.story?s.topic:'');
      lastLine=line;
    }
  }
  let paint,lost=false,playing=false,frameId=0,origin=performance.now(),from=t,prev=-1,stamp='',lastSaved=-1,lastTick=-100;
  let current,pausedAt=-1,lastMode=mode==='off'?'all':mode;
  const where=time=>scenes.findLast(s=>s.start<=time)||scenes[0];
  const now=()=>playing?Math.min(duration,from+(performance.now()-origin)*rate/1000):t;
  const persist=()=>{storage.write(position(n),t);storage.write('midad-cinema-last',n)};
  const preferences=()=>storage.write(settings,{...prefs,mode,rate,hold,...(n===7?{dialogue:playDialogue,continuous}:{})});
  function flag(b,v){get(b).setAttribute('aria-pressed',String(v))}
  function mark(){
    const marked=saved.has(current.id);
    get('save').textContent=marked?'★ محفوظ':'☆ احفظ المشهد';
    get('save').setAttribute('aria-label',marked?'أزِل من محفوظاتي':'احفظ المشهد');
    flag('save',marked);
  }
  function highlight(){
    const id=kind.value==='chapters'&&!find.value?chapters[current.lesson-1].id:current.id;
    list.querySelector('[aria-current]')?.removeAttribute('aria-current');
    list.querySelector('[data-id="'+id+'"]')?.setAttribute('aria-current','true');
  }
  function fill(){
    const term=fold(find.value.trim());
    const source=kind.value==='chapters'&&!term?chapters:scenes;
    list.innerHTML=source.filter(s=>(['chapters','all'].includes(kind.value)||(kind.value==='saved'?saved.has(s.id):s[kind.value]))&&
      (!term||fold([s.heading,s.tag,s.topic,s.text,s.context,s.passageText,...(s.dialogue||[]).map(l=>l.speaker+" "+l.text)].join(' ')).includes(term))).map(s=>`<button type="button" data-id="${s.id}"><bdi>${clock(s.start)}</bdi>
      <span><b>${safe(s.heading)}</b>${s.intro?'':' · '+safe(s.tag)+'<small>'+prose(s.text)+'</small>'}</span></button>`).join('')||'<p>لا توجد مشاهد مطابقة.</p>';
    highlight();
  }
  function render(){
    current=continuous&&t>=duration?scenes.findLast(s=>s.story):where(t);
    const s=current,p=Math.min(1,(t-s.start)/s.d),answer=s.quiz&&p>=.5;
    paint?.(s,p,continuous,true);
    renderDialogue(s,p);
    const id=s.id+(answer?'a':'q');
    if(id!==stamp){
      stamp=id;
      stage.classList.toggle('full-sheet',!!(s.quiz||s.passage||s.example||s.writing||s.model||s.rubric));
      get('answer').hidden=!s.quiz||!!answer;
      $('#reel-lesson').href=film.link(s.lesson).replace('./index.html','');
      $('.reel-current strong').textContent=s.heading;
      $('.reel-current span').textContent=' · '+(answer?'الإجابة':s.tag)+' · '+s.pages;
      transcript(s,answer);writing(s);
      canvas.setAttribute('aria-label',s.heading+'، '+(answer?'الإجابة':s.tag));
      mark();highlight();
    }
    const cued=events.find(e=>t>=e.start&&t<e.end+.45&&mode!=='off'&&(e.real||mode==='all'));
    const message=cued?(cued.real?'تسجيل · ':'تمثيل تعليمي · ')+cued.label:'';
    if($('#reel-event').textContent!==message)$('#reel-event').textContent=message;
    if(prev!==Math.floor(t*10)){
      prev=Math.floor(t*10);seek.value=String(t);elapsed.textContent=clock(t);
      seek.setAttribute('aria-valuetext',clock(t)+' من '+clock(duration));
      seek.style.setProperty('--played',100*t/duration+'%');
    }
    if(playing){
      audio.update(t,rate,mode,now,playDialogue);
      if(Math.abs(lastSaved-t)>3){persist();lastSaved=t}
    }
  }
  function showState(){
    const text=playing?'إيقاف':t===duration?'من البداية':pausedAt===current.id?(current.writing?'أظهر النموذج':'أظهر الحل'):'تشغيل';
    get('play').textContent=(playing?'Ⅱ ':'▶ ')+text;
    get('play').setAttribute('aria-label',text);get('play').title=text;
    stage.dataset.playing=String(playing);
  }
  function sync(){
    stopVoice();
    from=t;origin=performance.now();lastTick=-100;audio.reset();
    render();showState();persist();
  }
  function pause(){
    playing=false;cancelAnimationFrame(frameId);audio.reset();persist();showState();
  }
  function seekTo(pos){
    t=Math.max(0,Math.min(duration,pos));pausedAt=-1;
    if(continuous&&t<duration&&!where(t).story)changeMode(false);
    if(t===duration&&continuous){finishStory();return}
    if(t===duration)pause();
    sync();
  }
  function finishStory(){
    const last=scenes.findLast(s=>s.story);
    t=last.start+last.d-.01;pause();render();
    t=duration;seek.value=String(t);elapsed.textContent=clock(t);
    seek.style.setProperty('--played','100%');persist();showState();
  }
  function tick(ms){
    if(!playing)return;
    const frame=1000/24,delta=ms-lastTick;
    if(delta>=frame-.2){
      lastTick=delta>=2*frame?ms:lastTick+frame;
      const next=now(),s=current,end=s.start+s.d,middle=s.writing?end:s.start+s.d/2;
      if(hold&&(s.quiz||s.writing)&&t<middle&&next>=middle){
        t=middle-.05;pausedAt=s.id;pause();render();return;
      }
      if(repeat&&next>=end){seekTo(s.start)}
      else if(continuous&&next>=end&&!where(next).story){
        const following=adjacentStory(scenes,s,1);
        if(following)seekTo(following.start);
        else{finishStory();return}
      }else{
        t=next;render();
        if(t>=duration){pause();return}
      }
    }
    frameId=requestAnimationFrame(tick);
  }
  function play(){
    if(!paint||lost)return;
    if(playing){pause();return}
    if(mode!=='off')audio.enable();
    if(t>=duration)t=0;
    if(pausedAt===current.id)t=current.start+current.d/(current.writing?1:2);
    pausedAt=-1;playing=true;sync();frameId=requestAnimationFrame(tick);
  }
  function sound(next){
    mode=next;select.value=mode;updateDialogueButton();
    $('.reel-quiet').hidden=recorded||mode!=='real';
    if(mode!=='off'){lastMode=mode;if(playing)audio.enable()}
    preferences();sync();
  }
  async function full(){
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(stage.requestFullscreen)await stage.requestFullscreen();
      else stage.classList.toggle('expanded');
    }catch{stage.classList.toggle('expanded')}
    resize();
  }
  function resize(){
    const v=document.fullscreenElement===stage||stage.classList.contains('expanded');
    get('full').setAttribute('aria-label',v?'الخروج من ملء الشاشة':'ملء الشاشة');
    get('full').title=get('full').getAttribute('aria-label');
    stage.style.setProperty('--panel',Math.ceil($('.reel-panel').getBoundingClientRect().height)+'px');
  }
  $('#reel-change').value=n;
  $('#reel-rate').value=rate;select.value=mode;$('#reel-hold').checked=hold;
  get('play').disabled=true;flag('repeat',repeat);reading(false);
  $('.reel-quiet').hidden=recorded||mode!=='real';
  function updateDialogueButton(){
    if(!dialogueButton)return;
    const muted=mode==='off';
    dialogueButton.textContent=muted?'الصوت مكتوم':playDialogue?'الحوار مسموع':'الحوار مكتوم';
    dialogueButton.disabled=muted;
    flag('dialogue',playDialogue&&!muted);
    dialogueButton.title=muted?'غيّر إعداد الصوت أولًا':playDialogue?'اكتم صوت الشخصيات':'شغّل صوت الشخصيات';
    dialogueButton.setAttribute('aria-label',dialogueButton.title);
  }
  function changeMode(v){
    continuous=v;
    stage.classList.toggle('cinematic',v);
    const btn=get('continuous');
    flag('continuous',v);
    btn.textContent=v?'العودة للمذاكرة':'مشاهدة متصلة';
    btn.title=v?'إظهار الشرح والأسئلة':'شاهد القصة دون فواصل الأسئلة';
    btn.setAttribute('aria-label',btn.textContent);
    if(v&&stage.classList.contains('zoomed'))zoom(false);
    get('zoom').disabled=v;
    $('#reel-hold').disabled=v;
    preferences();
  }
  if(dialogueButton){
    updateDialogueButton();
    on('dialogue',()=>{
      playDialogue=!playDialogue;updateDialogueButton();preferences();sync();
    });
    changeMode(continuous&&!!where(t).story);
    on('continuous',()=>{
      changeMode(!continuous);
      if(continuous&&(!current.story||t>=duration))seekTo(adjacentStory(scenes,current,1)?.start??0);
      else render();
    });
  }
  render();fill();showState();
  listen($('#reel-change'),'change',e=>{location.hash='film-'+e.target.value});
  listen($('#reel-rate'),'change',e=>{rate=Number(e.target.value);preferences();sync()});
  listen(select,'change',()=>sound(select.value));
  listen($('#reel-hold'),'change',e=>{hold=e.target.checked;preferences()});
  listen(seek,'input',()=>seekTo(Number(seek.value)));
  let searchDelay;
  listen(find,'input',()=>{clearTimeout(searchDelay);searchDelay=setTimeout(fill,130)});
  ctrl.signal.addEventListener('abort',()=>clearTimeout(searchDelay));listen(kind,'change',fill);
  listen(list,'click',e=>{
    const entry=e.target.closest('[data-id]');
    if(!entry)return;
    seekTo(scenes[Number(entry.dataset.id)].start);
    stage.scrollIntoView({block:'nearest',behavior:'instant'});
    get('play').focus({preventScroll:true});
  });
  on('play',play);listen(canvas,'click',play);
  on('read',()=>reading(!stage.classList.contains('reading')));
  on('again',()=>seekTo(current.start));
  on('prev',()=>seekTo((continuous?adjacentStory(scenes,current,-1):scenes[current.id-1])?.start??0));
  on('next',()=>seekTo((continuous?adjacentStory(scenes,current,1):scenes[current.id+1])?.start??duration));
  listen($('#reel-ask'),'click',event=>{
    const btn=event.target.closest('[data-choice-film]');
    if(!btn||!current.choices)return;
    if(playing)pause();
    const choice=current.choices[+btn.dataset.choiceFilm],solution=current.answer;
    seekTo(current.start+current.d/2);
    $('#reel-feedback').textContent=(choice.correct?'إجابة موفّقة. ':'راجع اختيارك. ')+choice.why+' الإجابة الصحيحة «'+solution+'».';
  });
  on('answer',()=>seekTo(current.start+current.d/2));
  on('repeat',()=>{repeat=!repeat;flag('repeat',repeat)});
  on('save',()=>{
    if(saved.has(current.id))saved.delete(current.id);else saved.add(current.id);
    storage.write(key,[...saved]);mark();if(kind.value==='saved')fill();
  });
  listen(draft,'focus',()=>{if(playing)pause()});
  listen(draft,'input',()=>{
    memory.set(current.lesson,draft.value);
    storage.write(draftId(current.lesson),draft.value);countDraft();
  });
  on('model',()=>{
    if(playing)pause();
    seekTo(scenes[tasks[current.lesson-1].id+1].start);
    reading(true);stage.scrollIntoView({block:'nearest'});
  });
  on('export',()=>{
    const lines=tasks.filter(s=>restore(s.lesson).trim()).map(s=>[s.heading,s.text,'مسوّدتي',restore(s.lesson)].join('\r\n'));
    if(!lines.length)return;
    const file=new Blob(['\uFEFFمِداد · '+film.title+'\r\n\r\n'+lines.join('\r\n\r\n')],{type:'text/plain;charset=utf-8'});
    const a=document.createElement('a');
    a.download='مِداد - '+film.title+'.txt';a.href=URL.createObjectURL(file);
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  });
  on('full',full);
  const picture=$('.reel-picture');
  function zoom(v){
    if(continuous&&v)return;
    stage.classList.toggle('zoomed',v);
    picture.tabIndex=v?0:-1;
    picture.setAttribute('aria-label',v?'الرسم المكبّر، حرّكه باللمس أو بأسهم الاتجاهات':'إطار الفيلم');
    flag('zoom',v);
    const btn=get('zoom');
    btn.textContent=v?'الإطار كاملًا':'تكبير الرسم';
    btn.setAttribute('aria-label',btn.textContent);btn.title=btn.textContent;
    if(v){
      picture.scrollLeft=(picture.scrollWidth-picture.clientWidth)/2;
      picture.scrollTop=0;
    }
    resize()
  }
  zoom(false);
  on('zoom',()=>zoom(!stage.classList.contains('zoomed')));
  const observer=new ResizeObserver(resize);observer.observe($('.reel-panel'));
  listen(document,'fullscreenchange',resize);
  listen(document,'keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return;
    if(e.key==='Escape'&&stage.classList.contains('expanded')){stage.classList.remove('expanded');resize();return}
    if(e.target.closest('select,input,textarea,summary,[contenteditable]'))return;
    if(e.target===picture&&e.key.startsWith('Arrow'))return;
    if(e.code==='KeyZ')zoom(!stage.classList.contains('zoomed'));
    else if(e.code==='Space'&&!e.target.closest('button,a'))play();
    else if(e.code==='ArrowRight')seekTo(t+5);
    else if(e.code==='ArrowLeft')seekTo(t-5);
    else if(e.code==='KeyM')sound(mode==='off'?lastMode:'off');
    else if(e.code==='KeyF')full();
    else return;
    e.preventDefault();
  });
  listen(canvas,'contextlost',()=>{
    if(playing)pause();
    lost=true;reading(true);get('play').disabled=true;
    $('#voice-status').textContent='توقف الرسم مؤقتًا. الشرح متاح بالأسفل.';
  });
  listen(canvas,'contextrestored',()=>{
    $('#voice-status').textContent='';lost=false;get('play').disabled=!paint;
    render();
  });
  listen(document,'visibilitychange',()=>{if(document.hidden&&playing)pause()});
  listen(window,'pagehide',()=>{if(playing)pause()});
  renderer(canvas,film).then(p=>{
    if(ctrl.signal.aborted)return;
    paint=p;render();$('.reel-loading').remove();get('play').disabled=lost;
  }).catch(()=>{
    if(!ctrl.signal.aborted)$('.reel-loading').innerHTML='تعذّر تجهيز الرسم. <a href="#films">ارجع للقاعة وحاول مجددًا</a>';
  });
  return ()=>{
    if(playing)pause();
    ctrl.abort();observer.disconnect();audio.dispose();cancelAnimationFrame(frameId);
    if(document.fullscreenElement===stage)document.exitFullscreen().catch(()=>{});
  };
}
