import {escapeHtml as h} from './learning.js';

// أمثلة تعليمية مقيدة؛ كل صيغة مضبوطة ومعللة، ولا تدّعي تحليل أي جملة حرة.
export function transformNominal(operator='none',quantity='single') {
  const forms={single:{base:'الباحثُ',acc:'الباحثَ',pred:'دقيقٌ',predAcc:'دقيقًا',raised:'الضمة',lowered:'الفتحة'},dual:{base:'الباحثان',acc:'الباحثَين',pred:'دقيقان',predAcc:'دقيقَين',raised:'الألف لأنه مثنى',lowered:'الياء لأنه مثنى'},plural:{base:'الباحثون',acc:'الباحثِين',pred:'دقيقون',predAcc:'دقيقِين',raised:'الواو لأنه جمع مذكر سالم',lowered:'الياء لأنه جمع مذكر سالم'}};
  const form=forms[quantity]||forms.single;
  if(operator==='kana')return {prefix:'كان',noun:form.base,predicate:form.predAcc,nounRole:'اسم كان مرفوع',predicateRole:'خبر كان منصوب',nounMark:form.raised,predicateMark:form.lowered,explanation:'دخلت كان على الجملة الاسمية، فرفعت الاسم ونصبت الخبر.'};
  if(operator==='inna'||operator==='laalla')return {prefix:operator==='inna'?'إنَّ':'لعلَّ',noun:form.acc,predicate:form.pred,nounRole:operator==='inna'?'اسم إن منصوب':'اسم لعل منصوب',predicateRole:operator==='inna'?'خبر إن مرفوع':'خبر لعل مرفوع',nounMark:form.lowered,predicateMark:form.raised,explanation:'الحرف الناسخ ينصب الاسم ويرفع الخبر. تغير العدد يغير علامة الإعراب، ويبقى العمل نفسه.'};
  return {prefix:'',noun:form.base,predicate:form.pred,nounRole:'مبتدأ مرفوع',predicateRole:'خبر مرفوع',nounMark:form.raised,predicateMark:form.raised,explanation:'هذه جملة اسمية دون ناسخ؛ المبتدأ والخبر مرفوعان.'};
}

export function workbenchMarkup() {
  return `<section class="grammar-workbench" aria-labelledby="grammarLabTitle"><div class="study-heading"><span class="section-number">مِداد الحي</span><div><h3 id="grammarLabTitle">غيّر العامل، وشاهد أثره</h3><p>تجربة على جملة محددة: اختر الناسخ والعدد، ثم تتبّع الوظيفة والعلامة.</p></div></div><div class="grammar-controls"><label>العامل<select data-grammar-operator><option value="none">دون ناسخ</option><option value="kana">كان</option><option value="inna">إنَّ</option><option value="laalla">لعلَّ</option></select></label><label>العدد<select data-grammar-number><option value="single">مفرد</option><option value="dual">مثنى</option><option value="plural">جمع مذكر سالم</option></select></label></div><div class="grammar-output" aria-live="polite">${grammarOutput()}</div></section>`;
}
export function grammarOutput(operator,quantity) {
  const result=transformNominal(operator,quantity);
  return `<div class="sentence-tokens"><span class="operator-token">${h(result.prefix||'الجملة الاسمية')}</span><div class="word-token"><b>${h(result.noun)}</b><span>${h(result.nounRole)}</span><small>علامته: ${h(result.nounMark)}</small></div><div class="word-token predicate-token"><b>${h(result.predicate)}</b><span>${h(result.predicateRole)}</span><small>علامته: ${h(result.predicateMark)}</small></div></div><p>${h(result.explanation)}</p>`;
}
