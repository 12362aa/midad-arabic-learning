import test from 'node:test';
import assert from 'node:assert/strict';
import {orderChoices,sampleQuestions,sanitizeState,checkClassification,escapeHtml,sanitizePaperNotes} from '../src/learning.js';
import {transformNominal} from '../src/grammar-workbench.js';
import {reviewBank,practicePapers} from '../src/review-bank.js';
import {lessonMarkup} from '../src/lesson-view.js';
import {assessCohesion} from '../src/literary-workbench.js';

test('تبديل مواضع الإجابات يحفظ المفتاح والتعليل دون تعديل الأصل',()=>{
  const prompt={id:'same',choices:[{text:'أ',correct:true,why:'صحيح'},{text:'ب',correct:false,why:'خطأ'},{text:'ج',correct:false,why:'خطأ آخر'}]};
  const result=orderChoices(prompt);
  assert.deepEqual(result,orderChoices(prompt));
  assert.equal(result.choices.find(choice=>choice.correct).text,'أ');
  assert.equal(result.choices.find(choice=>choice.correct).why,'صحيح');
  assert.equal(prompt.choices[0].text,'أ');
  const positions=new Set(reviewBank.map(question=>orderChoices(question).choices.findIndex(choice=>choice.correct)));
  assert.equal(positions.size,3);
});
test('جولة المراجعة لا تكرر السؤال ولا تختار خارج البنك',()=>{
  const sample=sampleQuestions(reviewBank,10,()=>.3);
  assert.equal(sample.length,10);assert.equal(new Set(sample.map(question=>question.id)).size,10);
  assert.ok(sample.every(question=>reviewBank.some(original=>original.id===question.id)));
  assert.deepEqual(sampleQuestions([],10),[]);
  assert.equal(sampleQuestions(reviewBank,100).length,reviewBank.length);
});
test('البيانات المحلية التالفة لا تمحو الملاحظات الصحيحة أو تدخل إنجازا غريبا',()=>{
  assert.deepEqual(sanitizeState(null,['valid']),{completed:[],notes:{},attempts:{},theme:'light'});
  const recovered=sanitizeState({completed:['valid','valid','bad'],notes:{valid:'ملاحظتي',bad:'أخرى'},theme:'other',attempts:[]},['valid']);
  assert.deepEqual(recovered.completed,['valid']);assert.deepEqual(recovered.notes,{valid:'ملاحظتي'});assert.equal(recovered.theme,'light');assert.deepEqual(recovered.attempts,{});
  assert.deepEqual(sanitizeState({completed:{},notes:null},['valid']).completed,[]);
});
test('التصنيف يميز غير المجاب عن الصحيح والخطأ مع حفظ التفسير',()=>{
  const activity={items:[{answer:'فاعل',why:'قام بالفعل'},{answer:'مفعول',why:'وقع عليه الفعل'}]};
  assert.deepEqual(checkClassification(activity,['فاعل','']),[{answered:true,correct:true,answer:'فاعل',why:'قام بالفعل'},{answered:false,correct:false,answer:'مفعول',why:'وقع عليه الفعل'}]);
});
test('مختبر النواسخ يربط العلامات بالعمل والعدد',()=>{
  const dual=transformNominal('inna','dual');assert.equal(dual.noun,'الباحثَين');assert.equal(dual.predicate,'دقيقان');assert.match(dual.nounMark,/الياء/);assert.match(dual.predicateMark,/الألف/);
  const plural=transformNominal('kana','plural');assert.equal(plural.noun,'الباحثون');assert.equal(plural.predicate,'دقيقِين');assert.match(plural.nounMark,/الواو/);assert.match(plural.predicateRole,/منصوب/);
  assert.equal(transformNominal('none','single').noun,'الباحثُ');
  assert.equal(transformNominal('laalla','single').prefix,'لعلَّ');
});
test('أوراق المراجعة لها نص وأسئلة مستقلة ودرجات مكتوبة مفسرة',()=>{
  const ids=[];
  for(const paper of practicePapers){assert.ok(paper.passage.length>100);for(const item of paper.written){assert.equal(item.rubric.length,item.points);assert.ok(item.model&&item.prompt);}for(const question of paper.questions){ids.push(question.id);assert.equal(question.choices.filter(choice=>choice.correct).length,1);assert.ok(question.choices.every(choice=>choice.why));}}
  assert.equal(new Set(ids).size,ids.length);assert.ok(ids.every(id=>!reviewBank.some(question=>question.id===id)));
});
test('نص الطالب والمثال والأسئلة تمر عبر تهريب HTML',()=>{
  assert.equal(escapeHtml('<img src=x onerror="boom">'),'&lt;img src=x onerror=&quot;boom&quot;&gt;');
  const lesson={id:'x',category:'x',pages:'1',title:'title',subtitle:'',summary:'',outcomes:[],sections:[],questions:[],practice:{instruction:'',starter:'',title:''}};
  const result=lessonMarkup(lesson,{completed:[],notes:{x:'</textarea><script>alert(1)</script>'}},'https://moe.gov.eg');
  assert.doesNotMatch(result,/<script>/);assert.match(result,/&lt;\/textarea&gt;/);
});
test('اختبار البناء يفرق الرابط السببي والتكرار والتفصيل الخارج عن السياق',()=>{
  assert.equal(assessCohesion(['wait','cloud','rain']).state,'correct');
  assert.match(assessCohesion(['rain','wait','cloud']).message,/نتيجة قبل تمهيدها/);
  assert.match(assessCohesion(['wait','cloud','unrelated']).message,/دون رابط/);
  assert.match(assessCohesion(['wait','wait','rain']).message,/كررت/);
});
test('مسودات الأوراق تستعيد النصوص فقط وتستبعد البنى التالفة',()=>{
  const papers=[{id:'paper',written:[{},{}]}];
  assert.deepEqual(sanitizePaperNotes({paper:'corrupt'},papers),{});
  assert.deepEqual(sanitizePaperNotes({paper:{0:'نص',1:null,9:'غير معروف'},other:{0:'غريب'}},papers),{paper:{0:'نص'}});
});
