import {escapeHtml as h} from './learning.js';
export const cohesionLines=[
  {id:'wait',text:'انتظرتُ المطرَ عند النافذة، والأرضُ متشققة.',role:'مدخل: الحاجة إلى المطر'},
  {id:'cloud',text:'تجمّعت غيمةٌ، فارتفع بصري إليها.',role:'تحول: ظهور بوادر الأمل'},
  {id:'rain',text:'وحين هطلَ، انفرجَ قلبي كالتربةِ العطشى.',role:'نتيجة: الفرج بعد الانتظار'},
  {id:'unrelated',text:'وفي الدفتر قائمةُ أثمانٍ لأدوات المكتب.',role:'تفصيل خارج حركة هذا الموقف'}
];
export function assessCohesion(order) {
  if(new Set(order).size!==order.length)return {state:'wrong',message:'كررت المقطع نفسه. اختر ثلاثة مقاطع مختلفة، ثم اختبر علاقتها.'};
  if(order.includes('unrelated'))return {state:'wrong',message:'دخل تفصيل قائمة الأسعار دون رابط بحركة انتظار المطر. في هذا المثال يقطع الانتقال بين الحاجة والأمل والفرج.'};
  if(order.join(',')==='wait,cloud,rain')return {state:'correct',message:'تدرج سببي واضح: حاجة وانتظار، ثم بوادر الأمل، ثم المطر والفرج. صورة التربة في النهاية تعود إلى تشقق الأرض في البداية، فيتصل الشعور بالمشهد.'};
  return {state:'wrong',message:'المقاطع تنتمي إلى الموقف نفسه، لكن ترتيبها الحالي يضع نتيجة قبل تمهيدها. ابحث عن الحاجة أولًا، ثم العلامة التي تبعث الأمل، ثم اكتمالها.'};
}
export function cohesionMarkup() {
  return `<section class="literary-workbench" aria-labelledby="cohesionTitle"><div class="study-heading"><span class="section-number">مختبر البناء</span><div><h3 id="cohesionTitle">هل يصمد المعنى إذا غيّرت ترتيبه؟</h3><p>رتّب ثلاث لقطات من مثال أصلي. جرّب التفصيل الرابع وشاهد أين ينقطع الرابط.</p></div></div><div class="sequence-controls">${['البداية','التحول','النهاية'].map((label,index)=>`<label for="sequence-${index}">${label}<select id="sequence-${index}" data-sequence="${index}">${cohesionLines.map(line=>`<option value="${line.id}"${line.id===['wait','cloud','rain'][index]?' selected':''}>${h(line.text)}</option>`).join('')}</select></label>`).join('')}</div><ol class="sequence-preview">${sequencePreview(['wait','cloud','rain'])}</ol><button type="button" class="button button-dark" data-check-sequence>اختبر الترابط</button><p class="sequence-feedback" aria-live="polite"></p><small>هذا تمرين في بناء مثال أصلي. ليس كل نص ملزمًا بالترتيب الزمني؛ التقديم الفني يحتاج رابطًا يؤدي وظيفته.</small></section>`;
}
export function sequencePreview(order){return order.map(id=>`<li>${h(cohesionLines.find(line=>line.id===id)?.text||'')}</li>`).join('');}

const lenses={
  idea:{label:'الفكرة',highlight:'الجملة كلها',text:'مثال أصلي: نامت المدينة، وبقي في نافذة الحارس مصباحٌ يراقب الطريق.',analysis:'المشهد يجمع سكون الجماعة ويقظة الحارس؛ هذا هو مركز المعنى الذي تنظم حوله التفاصيل.'},
  feeling:{label:'الوجدان',highlight:'بقي · يراقب',text:'نامت المدينة، وبقي في نافذة الحارس مصباحٌ يراقب الطريق.',analysis:'بقاء المصباح والمراقبة يفتحان إحساسًا بالانتباه والعناية. درجة الشعور تُفسر بالسياق، فلا نجزم بحزن أو خوف لم يقدمه المثال.'},
  image:{label:'الصورة',highlight:'مصباح يراقب',text:'نامت المدينة، وبقي في نافذة الحارس «مصباحٌ يراقب» الطريق.',analysis:'أُسند فعل إنساني إلى المصباح، فصار النور صورة لليقظة. نربط التشخيص بوظيفته في المشهد، ولا نتوقف عند اسم المصطلح.'},
  sound:{label:'الصوت والتركيب',highlight:'نامت … وبقي',text:'نامت المدينة، / وبقي في نافذة الحارس / مصباحٌ يراقب الطريق.',analysis:'المقابلة بين السكون والبقاء، والوقفات، تنظّم قراءة العبارة وتكشف ما نبرزه صوتيًا. المثال نثري أصلي، ولا يُنسب إليه وزن شعري أو قافية.'}
};
export function lensOutput(id='idea'){
  const lens=lenses[id]||lenses.idea;
  return `<span class="lens-label">ما نلاحظه: ${h(lens.highlight)}</span><blockquote>${h(lens.text)}</blockquote><p>${h(lens.analysis)}</p>`;
}
export function lensMarkup(){return `<section class="literary-workbench" aria-labelledby="lensTitle"><div class="study-heading"><span class="section-number">مختبر القراءة</span><div><h3 id="lensTitle">أربع عدسات، وتجربة واحدة</h3><p>بدّل العدسة: كل عنصر يخدم أثر العبارة، ويحتاج قرينة.</p></div></div><div class="lens-tabs" role="group" aria-label="عدسة التحليل">${Object.entries(lenses).map(([id,lens])=>`<button type="button" data-lens="${id}" aria-pressed="${id==='idea'}">${h(lens.label)}</button>`).join('')}</div><div class="lens-output" aria-live="polite">${lensOutput()}</div></section>`;}
