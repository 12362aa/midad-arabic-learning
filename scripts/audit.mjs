import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readingPoetryLessons } from "../src/content-reading-literature.js";
import { proseLanguageLessons } from "../src/content-prose-language.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lessons = [...readingPoetryLessons, ...proseLanguageLessons];
const problems = [];
for (const file of ["index.html", "styles.css", "favicon.svg", "src/app.js", "src/text.js", "CURRICULUM.md", "specs/source-book.md"]) {
  try { await access(path.join(root, file)); } catch { problems.push(`ملف مطلوب غير موجود: ${file}`); }
}
const html = await readFile(path.join(root, "index.html"), "utf8");
const css = await readFile(path.join(root, "styles.css"), "utf8");
if (!/<html\b[^>]*lang="ar"[^>]*dir="rtl"/i.test(html)) problems.push("الوثيقة لا تعلن العربية واتجاه RTL.");
if (!html.includes('./src/app.js')) problems.push("التطبيق الرئيسي غير مربوط بصفحة الموقع.");
if (/vendor\/empty\.css|@import\s+url\([^)]*https?:/i.test(css)) problems.push("استيراد CSS مفقود أو خارجي.");
if (/https?:\/\/(?!elearnningcontent\.blob\.core\.windows\.net|moe\.gov\.eg)/i.test(html)) problems.push("رابط خارجي يحتاج مراجعة المصدر.");
if (!html.includes("#practice") || !html.includes("#library")) problems.push("مسار المراجعة أو المكتبة غير ظاهر في الصفحة.");
if (lessons.length !== 29) problems.push(`عدد الدروس المتوقع 29؛ الموجود ${lessons.length}.`);
const ids = lessons.map((lesson) => lesson.id);
if (new Set(ids).size !== ids.length) problems.push("معرّفات الدروس غير فريدة.");
const expected = new Set(["القراءة", "الأدب الشعري", "الأدب النثري", "البلاغة والنقد", "التدريبات اللغوية"]);
for (const category of expected) if (!lessons.some((lesson) => lesson.category === category)) problems.push(`لا توجد دروس في مسار ${category}.`);
for (const lesson of lessons) {
  if (!lesson.title || !lesson.summary || !lesson.pages) problems.push(`${lesson.id}: عنوان أو ملخص أو مرجع صفحة ناقص.`);
  if (lesson.outcomes?.length < 3 || lesson.concepts?.length < 3) problems.push(`${lesson.id}: الأهداف أو المفاهيم أقل من ثلاثة.`);
  if (!lesson.example?.text || !lesson.example?.analysis || !lesson.practice?.instruction) problems.push(`${lesson.id}: التطبيق أو التحليل غير مكتمل.`);
  if (lesson.quiz?.choices?.length !== 3 || lesson.quiz.choices.filter((choice) => choice.correct).length !== 1 || lesson.quiz.choices.some((choice) => !choice.why)) problems.push(`${lesson.id}: صيغة السؤال أو مفتاحه غير مكتمل.`);
}
if (problems.length) {
  process.stderr.write(`فشل تدقيق مِداد (${problems.length}):\n- ${problems.join("\n- ")}\n`);
  process.exitCode = 1;
} else process.stdout.write(`نجح تدقيق مِداد: ${lessons.length} درسًا، 5 مسارات، مرجع ومثال وتدريب ومفتاح إجابة لكل درس.\n`);
