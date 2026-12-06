import { readingPoetryLessons } from "./content-reading-literature.js";
import { proseLanguageLessons } from "./content-prose-language.js";
import { normalizeArabicSearch } from "./text.js";

const lessons = [...readingPoetryLessons, ...proseLanguageLessons];
const categories = ["الكل", ...new Set(lessons.map((lesson) => lesson.category))];
const sourceUrl = "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Sec3.pdf";
const number = new Intl.NumberFormat("ar-EG");
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadState() {
  const empty = { completed: [], notes: {}, attempts: {}, theme: "light" };
  try {
    const parsed = JSON.parse(localStorage.getItem("midad:v1") || "null");
    return parsed && typeof parsed === "object" ? { ...empty, ...parsed } : empty;
  } catch {
    return empty;
  }
}

let state = loadState();
let activeFilter = "الكل";
let review = null;

function saveState() {
  try { localStorage.setItem("midad:v1", JSON.stringify(state)); } catch { /* تبقى الجلسة قابلة للاستخدام إن كان التخزين محجوبًا. */ }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function renderFilters() {
  $("#filterRow").innerHTML = categories.map((category) =>
    `<button class="filter-chip" type="button" data-filter="${escapeHtml(category)}" aria-pressed="${category === activeFilter}">${escapeHtml(category)}</button>`
  ).join("");
}

function filteredLessons() {
  const query = normalizeArabicSearch($("#searchInput").value);
  return lessons.filter((lesson) => {
    const matchesCategory = activeFilter === "الكل" || lesson.category === activeFilter;
    const searchable = normalizeArabicSearch([lesson.title, lesson.subtitle, lesson.summary, lesson.category, ...lesson.outcomes, ...lesson.concepts].join(" "));
    return matchesCategory && (!query || searchable.includes(query));
  });
}

function renderLessons() {
  const shown = filteredLessons();
  $("#lessonGrid").innerHTML = shown.map((lesson, index) => {
    const done = state.completed.includes(lesson.id);
    return `<button class="lesson-card${done ? " is-done" : ""}" type="button" data-open="${escapeHtml(lesson.id)}" aria-haspopup="dialog">
      <span class="card-top"><span>${escapeHtml(lesson.category)}</span><span class="card-symbol" aria-hidden="true">${number.format(index + 1)}</span></span>
      <span class="card-title">${escapeHtml(lesson.title)}</span><span class="card-summary">${escapeHtml(lesson.summary)}</span>
      <span class="card-bottom"><span>${done ? "أُنجز" : "شرح · تطبيق · تدريب"}</span><span class="card-page">ص ${escapeHtml(lesson.pages)} ←</span></span>
    </button>`;
  }).join("");
  $("#emptyState").hidden = shown.length > 0;
  updateProgress();
}

function updateProgress() {
  const validCompleted = state.completed.filter((id) => lessons.some((lesson) => lesson.id === id));
  state.completed = [...new Set(validCompleted)];
  const done = state.completed.length;
  const percent = Math.round((done / lessons.length) * 100);
  $("#lessonCount").textContent = number.format(lessons.length);
  $("#doneCount").textContent = number.format(done);
  $("#progressPercent").textContent = number.format(percent);
  $("#railDone").textContent = number.format(done);
  $("#railTotal").textContent = number.format(lessons.length);
  $("#progressBar").style.width = `${percent}%`;
  $("#progressBar").parentElement.setAttribute("aria-label", `أُنجز ${percent} بالمئة من الدروس`);
  $("#progressBar").parentElement.setAttribute("aria-valuenow", String(percent));
  saveState();
}

function lessonMarkup(lesson) {
  const isDone = state.completed.includes(lesson.id);
  const note = state.notes[lesson.id] || "";
  return `<div class="lesson-kicker"><span>${escapeHtml(lesson.category)}</span><span>الكتاب: ص ${escapeHtml(lesson.pages)}</span></div>
    <h2 id="dialogTitle">${escapeHtml(lesson.title)}</h2>
    <p class="dialog-subtitle">${escapeHtml(lesson.subtitle)}</p>
    <p class="dialog-intro">${escapeHtml(lesson.summary)}</p>
    <div class="lesson-source"><span>مرجع المنهج</span><a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">كتاب اللغة العربية ٢٠٢٦–٢٠٢٧ · الصفحة ${escapeHtml(lesson.pages)} ↗</a><small>إحالة إلى موضع الموضوع في الكتاب؛ الشرح والمثال والتدريب أدناه من إعداد مِداد.</small></div>
    <div class="dialog-columns">
      <section class="dialog-block"><h3>ما ستتعلمه</h3><ul>${lesson.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
      <section class="dialog-block"><h3>مفاتيح الفهم</h3><ul>${lesson.concepts.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
    </div>
    <section class="example-panel"><span class="example-label">${escapeHtml(lesson.example.label)}</span><blockquote>${escapeHtml(lesson.example.text)}</blockquote><p>${escapeHtml(lesson.example.analysis)}</p></section>
    <section class="activity-card"><small>تطبيق من إعداد مِداد</small><h3>${escapeHtml(lesson.practice.title)}</h3><p>${escapeHtml(lesson.practice.instruction)}</p><div class="starter-line"><span>بداية مقترحة</span><b>${escapeHtml(lesson.practice.starter)}</b></div></section>
    <section class="quiz-card" data-lesson-quiz="${escapeHtml(lesson.id)}"><small>تحقق من فهمك</small><p>${escapeHtml(lesson.quiz.prompt)}</p><div class="quiz-options">${lesson.quiz.choices.map((choice, index) => `<button class="quiz-option" type="button" data-choice="${index}" aria-pressed="false">${escapeHtml(choice.text)}</button>`).join("")}</div><p class="quiz-feedback" aria-live="polite"></p></section>
    <div class="write-task"><label for="lessonNote">دفتر ملاحظاتك</label><p>${escapeHtml(lesson.practice.instruction)}</p><textarea id="lessonNote" data-note="${escapeHtml(lesson.id)}" placeholder="اكتب إجابتك أو ملحوظتك هنا…">${escapeHtml(note)}</textarea><div class="note-actions"><span class="note-status" aria-live="polite">تُحفظ الملاحظة على هذا الجهاز.</span></div></div>
    <div class="complete-row"><small>أنجزت الشرح والتطبيق؟ سجّل تقدمك على هذا الجهاز.</small><button class="complete-button" type="button" data-complete="${escapeHtml(lesson.id)}" aria-pressed="${isDone}">${isDone ? "أُنجز الدرس ✓" : "أنهيت هذا الدرس"}</button></div>`;
}

function openLesson(id, updateUrl = true) {
  const lesson = lessons.find((entry) => entry.id === id);
  if (!lesson) return;
  $("#dialogContent").innerHTML = lessonMarkup(lesson);
  const dialog = $("#lessonDialog");
  if (!dialog.open) dialog.showModal();
  if (updateUrl) history.replaceState(null, "", `#lesson-${encodeURIComponent(id)}`);
  $("#dialogClose").focus();
}

function closeLesson() {
  const dialog = $("#lessonDialog");
  if (dialog.open) dialog.close();
  if (location.hash.startsWith("#lesson-")) history.replaceState(null, "", "#library");
}

function bindEvents() {
  $("#filterRow").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    renderFilters();
    renderLessons();
  });
  $("#searchInput").addEventListener("input", renderLessons);
  $("#lessonGrid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-open]");
    if (card) openLesson(card.dataset.open);
  });
  $("#themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(); saveState();
  });
  $("#dialogClose").addEventListener("click", closeLesson);
  $("#lessonDialog").addEventListener("click", (event) => {
    if (event.target === $("#lessonDialog")) closeLesson();
  });
  $("#lessonDialog").addEventListener("close", () => {
    if (location.hash.startsWith("#lesson-")) history.replaceState(null, "", "#library");
  });
  $("#dialogContent").addEventListener("click", (event) => {
    const choice = event.target.closest("[data-choice]");
    if (choice) {
      const card = choice.closest("[data-lesson-quiz]");
      const lesson = lessons.find((entry) => entry.id === card.dataset.lessonQuiz);
      const index = Number(choice.dataset.choice);
      const answer = lesson.quiz.choices[index];
      $$("[data-choice]", card).forEach((button) => {
        button.setAttribute("aria-pressed", String(button === choice));
        button.classList.toggle("is-correct", Number(button.dataset.choice) === lesson.quiz.choices.findIndex((item) => item.correct));
      });
      const feedback = $(".quiz-feedback", card);
      feedback.dataset.state = answer.correct ? "correct" : "wrong";
      feedback.textContent = `${answer.correct ? "إجابة صحيحة. " : "ليست الإجابة الأدق. "}${answer.why}`;
      state.attempts[lesson.id] = { selected: index, correct: answer.correct, at: Date.now() };
      saveState();
      return;
    }
    const complete = event.target.closest("[data-complete]");
    if (complete) {
      const id = complete.dataset.complete;
      state.completed = state.completed.includes(id) ? state.completed.filter((item) => item !== id) : [...state.completed, id];
      saveState();
      openLesson(id, false); renderLessons();
      $("[data-complete]", $("#dialogContent"))?.focus();
    }
  });
  $("#dialogContent").addEventListener("input", (event) => {
    const textarea = event.target.closest("[data-note]");
    if (!textarea) return;
    state.notes[textarea.dataset.note] = textarea.value;
    saveState();
    $(".note-status", textarea.parentElement).textContent = "حُفظت ملاحظتك على هذا الجهاز.";
  });
  $("#continueButton").addEventListener("click", () => {
    const next = lessons.find((lesson) => !state.completed.includes(lesson.id)) || lessons[0];
    openLesson(next.id);
  });
  $("#surpriseLesson").addEventListener("click", () => openLesson(lessons[Math.floor(Math.random() * lessons.length)].id));
  $("#reviewStart").addEventListener("click", startReview);
  $("#reviewPanel").addEventListener("click", answerReview);
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !$("#lessonDialog").open) {
      event.preventDefault(); $("#searchInput").focus();
    }
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
  $("#themeToggle").setAttribute("aria-pressed", String(state.theme === "dark"));
  $("#themeToggle").innerHTML = state.theme === "dark" ? "☼ <span>الوضع الفاتح</span>" : "◐ <span>الوضع الداكن</span>";
}

function startReview() {
  const pool = [...lessons].sort(() => Math.random() - 0.5).slice(0, Math.min(5, lessons.length));
  review = { pool, index: 0, score: 0, answered: false };
  renderReviewQuestion();
}

function renderReviewQuestion() {
  const panel = $("#reviewPanel");
  if (!review) return;
  if (review.index >= review.pool.length) {
    panel.innerHTML = `<div class="review-result"><span>نتيجة الجولة</span><strong>${number.format(review.score)} / ${number.format(review.pool.length)}</strong><p>${review.score === review.pool.length ? "أحسنت؛ راجعت الفكرة والدليل معًا." : "راجع الدروس التي احتجت فيها إلى تثبيت السبب، ثم أعد الجولة."}</p><button class="review-next" type="button" data-review-restart>جولة جديدة</button></div>`;
    return;
  }
  const lesson = review.pool[review.index];
  panel.innerHTML = `<span class="review-kicker">سؤال ${number.format(review.index + 1)} من ${number.format(review.pool.length)} · ${escapeHtml(lesson.category)}</span><h3>${escapeHtml(lesson.quiz.prompt)}</h3><div class="review-options">${lesson.quiz.choices.map((choice, index) => `<button class="review-option" type="button" data-review-choice="${index}">${escapeHtml(choice.text)}</button>`).join("")}</div><p class="review-feedback" aria-live="polite"></p><button class="review-next" data-review-next type="button" hidden>السؤال التالي ←</button>`;
  review.answered = false;
}

function answerReview(event) {
  const panel = $("#reviewPanel");
  if (event.target.closest("[data-review-restart]")) { startReview(); return; }
  if (event.target.closest("[data-review-next]")) { review.index += 1; renderReviewQuestion(); return; }
  const button = event.target.closest("[data-review-choice]");
  if (!button || review.answered) return;
  review.answered = true;
  const lesson = review.pool[review.index];
  const answer = lesson.quiz.choices[Number(button.dataset.reviewChoice)];
  if (answer.correct) review.score += 1;
  const feedback = $(".review-feedback", panel);
  feedback.dataset.state = answer.correct ? "correct" : "wrong";
  feedback.textContent = `${answer.correct ? "صحيح. " : "راجع الفكرة. "}${answer.why}`;
  $$("[data-review-choice]", panel).forEach((option) => { option.disabled = true; if (Number(option.dataset.reviewChoice) === lesson.quiz.choices.findIndex((item) => item.correct)) option.classList.add("is-correct"); });
  $("[data-review-next]", panel).hidden = false;
}

function init() {
  state.theme = state.theme === "dark" ? "dark" : "light";
  renderFilters(); renderLessons(); applyTheme(); bindEvents();
  if (location.hash.startsWith("#lesson-")) {
    const id = decodeURIComponent(location.hash.slice("#lesson-".length));
    if (lessons.some((lesson) => lesson.id === id)) openLesson(id, false);
  }
}

init();
