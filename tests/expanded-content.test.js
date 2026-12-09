import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons,expansions} from '../src/content.js';
import {reviewBank,practicePapers} from '../src/review-bank.js';
import {lessonMarkup} from '../src/lesson-view.js';

test('كل وحدة حاضرة فعليًا بشرح متعدد ومثال مصحح وتدريب لكل محور',()=>{
  assert.equal(lessons.length,29);assert.equal(Object.keys(expansions).length,29);
  for(const lesson of lessons){
    assert.ok(lesson.sections.length>=3,lesson.id+': محاور مفصلة');
    const ids=new Set();
    for(const section of lesson.sections){
      assert.ok(!ids.has(section.id),lesson.id+': محور فريد');ids.add(section.id);
      assert.ok(section.title&&section.sourcePages,lesson.id+': عنوان وصفحة');
      assert.ok(section.explanation.length>=2,lesson.id+'/'+section.id+': شرح متدرج');
      assert.ok(section.examples?.length&&section.examples.every(example=>example.text&&example.analysis),lesson.id+'/'+section.id+': تطبيق محلل');
      assert.ok(lesson.questions.some(question=>question.skill===section.id),lesson.id+'/'+section.id+': تدريب مرتبط');
    }
    assert.ok(lesson.questions.length>=5,lesson.id+': تدريب متعدد');
    assert.equal(new Set(lesson.questions.map(question=>question.id)).size,lesson.questions.length,lesson.id+': سؤال فريد');
    for(const question of lesson.questions){
      assert.ok(ids.has(question.skill),lesson.id+': السؤال مرتبط بمحور موجود');
      assert.equal(question.choices.filter(choice=>choice.correct).length,1,question.id);
      assert.ok(question.prompt&&question.choices.length>=3&&question.choices.every(choice=>choice.text&&choice.why),question.id);
      assert.equal(new Set(question.choices.map(choice=>choice.text)).size,question.choices.length,question.id+': بدائل متميزة');
    }
    assert.ok(lesson.writing.prompt&&lesson.writing.model&&lesson.writing.rubric.length>=3,lesson.id+': نموذج ومعايير');
    assert.ok(lesson.activity.categories.length>=2&&lesson.activity.items.length>=3,lesson.id+': تطبيق');
    for(const item of lesson.activity.items)assert.ok(lesson.activity.categories.includes(item.answer)&&item.text&&item.why,lesson.id+': مفتاح النشاط وتعليله');
  }
});
test('مراجعة مستقلة ومفاتيح موزعة عبر الدروس',()=>{
  const lessonQuestions=lessons.flatMap(lesson=>lesson.questions);
  const lessonPrompts=new Set(lessonQuestions.map(question=>question.prompt));
  const others=[...reviewBank,...practicePapers.flatMap(paper=>paper.questions)];
  assert.ok(others.every(question=>!lessonPrompts.has(question.prompt)));
  const counts=[0,0,0];lessonQuestions.forEach(question=>counts[question.choices.findIndex(choice=>choice.correct)]++);
  assert.ok(counts.every(count=>count>=lessonQuestions.length*.15),JSON.stringify(counts));
});
test('كل الدروس قابلة للرسم ولا تسرب قيمًا ناقصة أو عنوان مهارة برمجيًا',()=>{
  for(const lesson of lessons){
    const html=lessonMarkup(lesson,{completed:[],notes:{}},'https://moe.gov.eg');
    assert.doesNotMatch(html,/>undefined<|>null<|\[object Object\]/,lesson.id);
    assert.ok(html.includes('lesson-explanation')&&html.includes('lesson-training')&&html.includes('lesson-writing'),lesson.id);
    assert.equal((html.match(/data-question=/g)||[]).length,lesson.questions.length,lesson.id);
    assert.ok(lesson.questions.every(question=>question.label),lesson.id);
  }
});
