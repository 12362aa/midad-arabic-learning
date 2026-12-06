import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { readingPoetryLessons } from "../src/content-reading-literature.js";
import { proseLanguageLessons } from "../src/content-prose-language.js";
import { normalizeArabicSearch } from "../src/text.js";

const lessons = [...readingPoetryLessons, ...proseLanguageLessons];

test("تغطي البيانات جميع أقسام الفهرس المؤكد دون تكرار", () => {
  assert.equal(lessons.length, 29);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, 29);
  for (const category of ["القراءة", "الأدب الشعري", "الأدب النثري", "البلاغة والنقد", "التدريبات اللغوية"]) {
    assert.ok(lessons.some((lesson) => lesson.category === category), `القسم ${category} موجود`);
  }
});

test("كل درس يربط الشرح والتطبيق والسؤال بموضع المصدر", () => {
  for (const lesson of lessons) {
    assert.ok(lesson.pages, `${lesson.id}: صفحة المصدر`);
    assert.ok(lesson.outcomes.length >= 3, `${lesson.id}: أهداف قابلة للفعل`);
    assert.ok(lesson.concepts.length >= 3, `${lesson.id}: مفاهيم مشروحة`);
    assert.ok(lesson.example.text && lesson.example.analysis, `${lesson.id}: مثال وتحليل`);
    assert.ok(lesson.practice.title && lesson.practice.instruction, `${lesson.id}: تطبيق`);
    assert.equal(lesson.quiz.choices.length, 3, `${lesson.id}: ثلاثة بدائل`);
    assert.equal(lesson.quiz.choices.filter((choice) => choice.correct).length, 1, `${lesson.id}: إجابة صحيحة واحدة`);
    assert.ok(lesson.quiz.choices.every((choice) => choice.why), `${lesson.id}: تعليل كل بديل`);
  }
});

test("توحيد البحث العربي يزيل التشكيل ويعالج اختلافات الألف والياء", () => {
  assert.equal(normalizeArabicSearch("إِرَادَةُ التَّغْيِيرِ"), normalizeArabicSearch("ارادة التغيير"));
  assert.equal(normalizeArabicSearch("الفتى"), normalizeArabicSearch("الفتي"));
  assert.equal(normalizeArabicSearch("مدرسة"), normalizeArabicSearch("مدرسه"));
});

test("الصفحة تستخدم ملفات محلية وتعرض القراءة والمراجعة ومؤشر التقدم", async () => {
  const [html, css] = await Promise.all([readFile(new URL("../index.html", import.meta.url), "utf8"), readFile(new URL("../styles.css", import.meta.url), "utf8")]);
  assert.match(html, /lang="ar" dir="rtl"/);
  assert.match(html, /src\/app\.js/);
  assert.match(html, /id="reviewStart"/);
  assert.match(html, /role="progressbar"/);
  assert.doesNotMatch(css, /vendor\/empty\.css|@import\s+url\([^)]*https?:/i);
});
