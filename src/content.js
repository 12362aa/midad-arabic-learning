import {readingPoetryLessons} from './content-reading-literature.js';
import {proseLanguageLessons} from './content-prose-language.js';
import {languageExpanded} from './content-language-expanded.js';
import {readingPoetryExpanded} from './content-reading-poetry-expanded.js';
import {proseCriticismExpanded} from './content-prose-criticism-expanded.js';
import {orderChoices} from './learning.js';
export const expansions={...readingPoetryExpanded,...proseCriticismExpanded,...languageExpanded};
const corrections={article:{pages:'111'},'short-story':{pages:'121–123'},'integrated-practice':{pages:'202–226',summary:'تطبيقات أصلية تجمع الفهم والتحليل والتحويل اللغوي والكتابة، وتستند إلى مهارات التدريبات العامة الإحدى والعشرين في الكتاب.'}};
export const lessons=[...readingPoetryLessons,...proseLanguageLessons].map(lesson=>{
  const extra=expansions[lesson.id];
  if(!extra)throw new Error(`شرح الدرس غير موجود: ${lesson.id}`);
  return {...lesson,...extra,...corrections[lesson.id],questions:extra.questions.map(question=>orderChoices({...question,label:extra.sections.find(section=>section.id===question.skill)?.title||question.skill}))};
});
