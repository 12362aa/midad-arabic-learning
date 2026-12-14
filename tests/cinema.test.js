import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../src/content.js';
import {trainings} from '../src/training.js';
import {days,printed} from '../src/cinema/days.js';
import {films} from '../src/cinema/films.js';
import {renderer,pageRows} from '../src/cinema/frame.js';

const categories = ['القراءة', 'الأدب الشعري', 'الأدب النثري', 'البلاغة والنقد', 'التدريبات اللغوية'];
const all = films.flatMap(f => f.scenes);
const pages = p => 'ص ' + String(p).replace(/[0-9]/g, digit => '٠١٢٣٤٥٦٧٨٩'[digit]);
const sameText = (a, b) => a.text.localeCompare(b.text, 'ar');
const chapters = films.flatMap(f => {
  const training = f.number === 6;
  const source = training ? trainings : lessons.filter(l => l.category === categories[f.number - 1]);
  return source.map((entry, index) => ({
    f, entry, training, index,
    scenes: f.scenes.filter(s => s.lesson === index + 1)
  }));
});

test('تأخذ بدايات الأفلام الطالب إلى الدرس أو التدريب الصحيح بالترتيب الكامل', () => {
  assert.deepEqual(films.map(f => f.number), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(lessons.length, 29);
  assert.equal(trainings.length, 21);
  assert.deepEqual(all.filter(s => s.intro).map(s => s.key), [
    ...lessons.map(l => l.id),
    ...trainings.map(t => 'training-' + t.number), ...days.map((_,i) => 'days-'+(i+1))
  ]);
  for (const {f, entry, training, index, scenes} of chapters) {
    const key = training ? 'training-' + entry.number : entry.id;
    const unit = training ? entry.number : lessons.indexOf(entry) + 1;
    assert.equal(f.link(index + 1), training ? '#' + key : '#lesson-' + key);
    assert.ok(scenes[0]?.intro, key);
    assert.equal(scenes[0].pages, pages(entry.pages));
    assert.equal(scenes[0].text, training ? entry.passage : entry.summary);
    assert.equal(Boolean(scenes[0].passage), training);
    assert.ok(scenes.every(s => s.key === key && s.heading === entry.title && s.unit === unit), key);
  }
});

test('الفهرس متصل والتوقيت متتابع من أول ثانية إلى نهاية كل فيلم', () => {
  for (const film of films) {
    let time = 0, lesson = 0;
    for (const [id, s] of film.scenes.entries()) {
      if (s.intro) lesson++;
      assert.equal(s.lesson, lesson);
      assert.equal(s.id, id);
      assert.equal(s.start, time);
      assert.ok(Number.isSafeInteger(s.d) && s.d >= 6);
      assert.ok(s.text.trim() && s.topic.trim() && s.tag.trim());
      if (s.quiz) {
        assert.equal(s.d % 2, 0);
        assert.ok(s.d / 2 >= (s.sorting ? 6 : 9));
      }
      time += s.d;
    }
    assert.equal(time, film.duration);
  }
});

test('كل محور له شرح متدرج وشواهد بتفسيرها وتنبيه ثم أسئلته في موضع المصدر', () => {
  for (const {entry, training, scenes} of chapters) {
    if (training) continue;
    assert.deepEqual(scenes.filter(s => s.live).map(s => s.skill), entry.sections.map(part => part.id));
    for (const [i, part] of entry.sections.entries()) {
      const seq = scenes.filter(s => s.skill === part.id);
      assert.ok(seq.every(s => s.section === i + 1 && s.pages === pages(part.sourcePages) && s.topic === part.title));
      const questions = entry.questions.filter(q => q.skill === part.id);
      assert.deepEqual(seq.map(s => s.text), [
        ...part.explanation, ...part.examples.map(ex => ex.analysis), part.pitfall,
        ...questions.map(q => q.prompt)
      ], part.title);
      assert.deepEqual(seq.filter(s => s.discussion).map(s => [s.step, s.live]),
        part.explanation.map((_, step) => [step, step === 0]));
      assert.deepEqual(seq.filter(s => s.example).map(s => s.context), part.examples.map(ex => ex.text));
      assert.deepEqual(seq.filter(s => s.warning).map(s => s.text), [part.pitfall]);
      assert.deepEqual(seq.filter(s => s.quiz).map(s => s.question), questions.map(q => q.id));
    }
  }
  assert.equal(all.filter(s => s.live && !s.story).length, lessons.flatMap(l => l.sections).length);
  assert.equal(all.filter(s => s.example).length, lessons.flatMap(l => l.sections.flatMap(p => p.examples)).length);
});

test('تثبت إجابة كل سؤال وأسباب البدائل بعد إعادة الترتيب مع بقاء نص التدريب متاحًا', async () => {
  const reloaded = (await import('../src/cinema/films.js?repeat')).films;
  const positions = list => list.flatMap(f => f.scenes.filter(s => s.choices).map(s => [s.question, s.choices, s.correct]));
  assert.deepEqual(positions(reloaded), positions(films));
  const ids = all.filter(s => s.question).map(s => s.question);
  assert.equal(new Set(ids).size, ids.length);
  for (const {entry, training, scenes} of chapters) {
    const questions = scenes.filter(s => s.question);
    assert.deepEqual(questions.map(s => s.question).sort(), entry.questions.map(q => q.id).sort());
    for (const s of questions) {
      const q = entry.questions.find(q => q.id === s.question);
      assert.ok(s.quiz && !s.sorting);
      assert.equal(s.text, q.prompt);
      assert.deepEqual([...s.choices].sort(sameText), [...q.choices].sort(sameText));
      assert.equal(s.choices.filter(c => c.correct).length, 1);
      assert.equal(s.correct, s.choices.findIndex(c => c.correct));
      assert.equal(s.answer, q.choices.find(c => c.correct).text);
      assert.deepEqual(s.points, s.choices.map(c => c.why));
      if (training) assert.equal(s.passageText, entry.passage);
    }
  }
});

test('تطابق وقفات التصنيف الشواهد والفئات والتعليل وتسبق مهمة الكتابة', () => {
  for (const {entry, training, scenes} of chapters) {
    const sorting = scenes.filter(s => s.sorting);
    if (training) {
      assert.equal(sorting.length, 0);
      continue;
    }
    const {items, categories, instruction} = entry.activity;
    assert.equal(sorting.length, items.length);
    const writing = scenes.find(s => s.writing);
    for (const [i, s] of sorting.entries()) {
      assert.equal(s.step, i);
      assert.ok(s.quiz && !s.choices && s.id < writing.id);
      assert.equal(s.topic, instruction);
      assert.ok(categories.includes(s.answer));
      assert.deepEqual([s.text, s.answer, s.points], [items[i].text, items[i].answer, [items[i].why]]);
    }
  }
});

test('لكل وحدة وتدريب مهمة مستقلة قبل نموذج الإجابة وتُعرض معايير مراجعة الدرس بعده', () => {
  for (const {entry, training, scenes} of chapters) {
    const prompt = training ? entry.task : entry.writing.prompt;
    const answer = training ? entry.model : entry.writing.model;
    assert.deepEqual(scenes.filter(s => s.writing).map(s => s.text), [prompt]);
    assert.deepEqual(scenes.filter(s => s.model).map(s => [s.context, s.text]), [[prompt, answer]]);
    const tail = scenes.slice(training ? -2 : -3);
    assert.ok(tail[0].writing && tail[1].model);
    if (!training) assert.deepEqual(tail[2].rubric, entry.writing.rubric);
  }
});

// Capture the real renderer's text calls. This checks disclosure timing independently of browser layout.
test('يبقى التعليل مخفيًا حتى منتصف الوقفة في كل سؤال وتصنيف ثم يظهر كاملًا', async t => {
  const lines = [];
  const noop = () => {};
  const g = {
    fillText: text => lines.push(text),
    measureText: text => ({width: text.length}),
    createLinearGradient: () => ({addColorStop: noop}),
    beginPath: noop, roundRect: noop, moveTo: noop, lineTo: noop, arc: noop, fillRect: noop,
    resetTransform: noop,
    save: noop, restore: noop, drawImage: noop, fill: noop, stroke: noop, rotate: noop, translate: noop, scale: noop
  };
  const canvas = {getContext: () => g};
  const originalDocument = globalThis.document, originalPath = globalThis.Path2D;
  t.after(() => {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
    if (originalPath === undefined) delete globalThis.Path2D;
    else globalThis.Path2D = originalPath;
  });
  globalThis.document = {createElement: () => canvas, fonts: {load: noop}};
  globalThis.Path2D = class {};
  for (const film of films) {
    const draw = await renderer(canvas, film);
    for (const s of film.scenes.filter(s => s.quiz)) {
      const reveal = 'الإجابة والتفسير';
      for (const p of [0, .5 - .05 / s.d, .5, .99]) {
        lines.length = 0;
        draw(s, p);
        assert.equal(lines.includes(reveal), p >= .5);
        for (const reason of s.points) {
          assert.equal(lines.includes(reason.trim().replace(/\s+/g, ' ')), p >= .5, s.text);
        }
        if (s.sorting) assert.equal(lines.includes(s.answer), p >= .5, s.text);
        else for (const c of s.choices) assert.ok(lines.includes(c.text.trim().replace(/\s+/g, ' ')), c.text);
      }
    }
  }
});

test('سيرة الأيام بجزأيها تتصل بالفيلم وأرقام النسخة الرسمية والمراجعة',()=>{
 const f=films.at(-1);
 assert.equal(days.length,22);
 assert.equal(new Set(days.map(d=>d.title)).size,22);
 days.forEach((d,i)=>{
  const reel=f.scenes.filter(s=>s.lesson===i+1);
  assert.equal(d.part,1+Math.floor(i/11));
  assert.equal(d.number,i%11+1);
  assert.equal(d.pdf,printed[i]+7);
  assert.equal(f.link(i+1),'#days-'+(i+1));
  assert.ok(reel[0].intro && reel[0].heading===d.title);
  assert.ok(d.scenes.length>=5);
  assert.deepEqual(reel.filter(s=>s.story).map(s=>s.text),d.scenes.map(s=>s.text));
  for(const s of d.scenes)assert.ok(['canal','field','alley','night','house','azhar','book','study','train','letter'].includes(s.motif));
  assert.equal(reel.at(-3).answer,d.quiz.options[d.quiz.correct]);
  assert.equal(reel.at(-3).choices.filter(c=>c.correct).length,1);
  assert.ok(reel.at(-2).writing&&reel.at(-1).model);
 });
});

test('long references keep whole page ranges and their order on two rows', () => {
  const split = [];
  for (const film of films) for (const scene of film.scenes) {
    if (scene.story) continue;
    const rows = pageRows(scene.pages);
    assert.equal('ص ' + rows.join('، '), scene.pages);
    if (rows.length > 1) {
      assert.equal(rows.length, 2);
      for (const row of rows) assert.ok(row.length <= 18);
      split.push([film.number,scene.id]);
    }
  }
  assert.equal(split.length, 20);
  assert.ok(split.every(([film]) => film === 5));
  assert.deepEqual(pageRows('ص ٢٠٥، ٢١٠–٢١١، ٢١٤–٢١٥، ٢١٩–٢٢٢'), ['٢٠٥، ٢١٠–٢١١','٢١٤–٢١٥، ٢١٩–٢٢٢']);
});
