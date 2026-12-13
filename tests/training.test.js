import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {trainings,cleanTraining,trainingIndex,trainingView,resultFor} from '../src/training.js';
import {countLabel} from '../src/text.js';
import {lessons} from '../src/content.js';

const pages='202 203 204 205 205–206 206–207 207–208 208–209 209–210 210–211 211–212 212–213 213–215 215–216 216–217 218–219 219–220 221–222 222–223 223–224 225–226'.split(' ');
const progress=Object.fromEntries(trainings.map(item=>[item.number,cleanTraining(item)]));
test('صفحات التدريبات وفهرس الروابط ومصدر كل تدريب',()=>{
  const chart=readFileSync(new URL('../specs/general-training-coverage.md',import.meta.url),'utf8');
  assert.deepEqual(trainings.map(item=>item.pages),pages);
  const markup=trainingIndex(progress);
  trainings.forEach((item,i)=>{
    assert.equal(item.number,i+1);
    assert.ok(markup.includes(`href="#training-${i+1}"`));
    assert.ok(chart.includes(`/#training-${i+1}) | ${item.pages} |`));
    const view=trainingView(item,progress[item.number],'book.pdf');
    assert.ok(view.includes('book.pdf#page='+(parseInt(item.pages,10)+5)));
    assert.equal(view.includes('>التالي ←'),i<20);
    assert.equal(view.includes('>→ السابق'),i>0);
  });
});
test('الأسئلة أصلية ومتنوعة ولكل بديل تفسير',()=>{
  const skills=lessons.find(l=>l.id==='integrated-practice').sections.map(s=>s.id);
  const qs=trainings.flatMap(item=>item.questions);
  for(const key of ['title','passage','task','model'])assert.equal(new Set(trainings.map(item=>item[key])).size,21);
  for(const key of ['id','prompt'])assert.equal(new Set(qs.map(q=>q[key])).size,42);
  for(const q of qs){
    assert.ok(skills.includes(q.skill));
    assert.equal(q.choices.filter(c=>c.correct).length,1);
    assert.equal(new Set(q.choices.map(c=>c.text.trim())).size,3);
    assert.equal(new Set(q.choices.map(c=>c.why.trim())).size,3);
  }
  assert.equal(new Set(qs.map(q=>q.choices.findIndex(c=>c.correct))).size,3);
});
test('الإنجاز يشترط الإجابتين والمراجعة الذاتية ويستبعد اختيارًا قديمًا ومسودة فارغة',()=>{
  const t=trainings[0],answers=t.questions.map(q=>q.choices.find(c=>c.correct).text);
  const saved={answers,checks:[true,true,true],draft:'</textarea><b>تعليق</b>'};
  assert.ok(resultFor(t,cleanTraining(t,saved)).done);
  assert.ok(!resultFor(t,cleanTraining(t,{...saved,draft:' '})).done);
  assert.ok(!resultFor(t,cleanTraining(t,{...saved,checks:[true]})).done);
  assert.equal(resultFor(t,cleanTraining(t,{...saved,answers:['قديم',answers[1]]})).correct,1);
  assert.ok(!trainingView(t,cleanTraining(t,saved),'book').includes(saved.draft));
  assert.deepEqual(cleanTraining(t,null),progress[1]);
});
test('صيغ العدد في واجهة الدرس',()=>{
  assert.equal(countLabel(25,'أسئلة','سؤالًا'),'٢٥ سؤالًا');
  assert.equal(countLabel(13,'محاور','محورًا'),'١٣ محورًا');
  assert.equal(countLabel(7,'أسئلة','سؤالًا'),'٧ أسئلة');
});
