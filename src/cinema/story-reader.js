import {days,partTitle,source} from './days.js';
import {reader} from './reader.js';
const ar=n=>n.toLocaleString('ar-EG');
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;');
export function readChapter(screen,n){
 const ctrl=new AbortController();
 if(!days[n-1])n=1;
 const c=days[n-1],{quiz:q}=c;
 screen.innerHTML=`<article class="memoir">
 <nav><a href="#library">مكتبة مِداد</a><a href="#films">قاعة الأفلام</a></nav>
 <header><div><span>الأيام · طه حسين</span><h1>${esc(c.title)}</h1>
 <p>${partTitle(c.part)} · الفصل ${ar(c.number)} · ${c.ref}</p>
 <a href="#film-7-${n}">▶ شاهد هذا الفصل</a> <a href="${source}#page=${c.pdf}" target="_blank" rel="noopener">اقرأ الأصل في كتاب الوزارة ↗</a></div></header>
 <div class="memoir-grid"><aside><label for="days-index">فهرس السيرة</label>
 <select id="days-index">${[1,2].map(part=>`<optgroup label="${partTitle(part)}">${days.map((d,i)=>d.part===part?`<option value="${i+1}" ${i+1===n?'selected':''}>${ar(d.number)} · ${esc(d.title)}</option>`:'').join('')}</optgroup>`).join('')}</select>
 <p>اقرأ الفصل في الكتاب، ثم تتبّع المواقف هنا. الشرح بصياغة مِداد، والرسوم تتخيّل بيئة الأحداث.</p>
 <button type="button" id="days-read"></button><small role="status"></small>
 </aside><div class="memoir-body">
 <section>${c.scenes.map(s=>`<h2>${esc(s.topic)}</h2><p>${esc(s.text)}</p>`).join('')}</section>
 <form><h2>اختبر فهمك</h2><p>${esc(q.q)}</p>
 ${q.options.map((o,i)=>`<button type="button" data-choice="${i}">${esc(o)}</button>`).join('')}<p role="status"></p></form>
 <h2>بقلمك</h2><p>${esc(c.prompt)}</p><details><summary>قارن إجابتك بنموذج مقترح</summary><p>${esc(c.model)}</p></details>
 <nav>${n>1?`<a href="#days-${n-1}">→ ${esc(days[n-2].title)}</a>`:''}<a href="#film-7-${n}">شاهد الفصل</a>${n<days.length?`<a href="#days-${n+1}">${esc(days[n].title)} ←</a>`:'<a href="#films">العودة للأفلام</a>'}</nav>
 </div></div></article>`;
 const el=s=>screen.querySelector(s);
 el('select').onchange=e=>{location.hash='days-'+e.target.value};
 const stop=reader(el('#days-read'),el('small'),el('section'),'ar-EG',()=>{},ctrl.signal);
 el('form').onclick=e=>{
  if(!e.target.hasAttribute('data-choice'))return;
  stop();
  const ok=Number(e.target.dataset.choice)===q.correct;
  el('form [role=status]').textContent=(ok?'أحسنت. ':'الإجابة الأدق «'+q.options[q.correct]+'». ')+q.reason;
  for(const b of screen.querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',String(b===e.target));
 };
 return ()=>ctrl.abort();
}
