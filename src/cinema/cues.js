import {films} from './films.js';
import {effect as landscape} from './poetry.js';
import {effect as theatre} from './prose.js';
import {effect as grammar} from './grammar.js';
import {pickSound} from './palette.js';
const margins=[
 ['paper','سقوط الورقة في صندوق الأسئلة',.46],['metal','حركة عقرب الساعة',.35],['wood','ضرب خشبة النول',.49],
 ['cloth','انفراج ستار المسرح',.32],['wood','وضع الثمر في الصندوق',.67],['paper','وصول التذكير إلى القارئ',.36],
 ['metal','دوران بكرة التسجيل',.48],['glass','إضاءة المصباح',.47],['wood','تحريك صندوق الخبز',.34],
 ['cloth','فتح الستارة',.51],['paper','العثور على الرسالة',.44],['paper','إرسال الطلب المكتوب',.52],
 ['metal','دوران عقرب الساعة',.24],['cloth','قياس القماش',.53],['wood','دوران حامل المنظار',.45],
 ['paper','وضع الورقة النقدية',.37],['paper','محاولة قراءة النشرة',.55],['cloth','تحريك ستار المسرح',.58],
 ['water','خروج الماء من الصخر',.56],['paper','جمع الورق المتروك',.62],['quill','تحديد البؤرة على الرسم',.82]
];
const at={},recent={};
export const cues=[];
for(const film of films){
 for(const scene of film.scenes){
  const s=scene;
  let effect;
  if(s.live)effect=(s.unit<14?landscape:s.unit<22?theatre:grammar)(s);
  else if(s.intro)effect=['page','تقليب صفحة في مطلع '+s.heading,.07];
  else if(s.writing)effect=['quill','رسم خطّ تحت خطوة الكتابة',.15];
  else if(s.rubric)effect=['stamp','ختم البند الأول من المراجعة',.42/s.rubric.length];
  else if(s.example&&s.section%3===1)effect=['quill','تحديد العبارة بالقلم',.28];
  else if(s.sorting&&s.step===0)effect=['stamp','ظهور ختم الدليل',.55];
  else if(s.model&&film.number===6)effect=['quill','تحديد المطلوب في النصّ',.18];
  if(s.passage)effect=margins[s.unit-1];
  if(!effect)continue;
  const [key,label,offset]=effect;
  let sample;
  for(let i=0;i<4;i++){
   const index=at[key]??0;at[key]=index+1;
   sample=pickSound(key,label,index);
   if(sample.file!==recent[key])break;
  }
  const {file,d,real}=sample;recent[key]=file;
  const start=+(s.start+Math.min(s.d-d-.03,s.d*offset)).toFixed(4);
  cues.push({film:film.number,scene:s.id,start,end:+(start+d).toFixed(6),file,real:s.passage&&[2,7,8,13,15,17,21].includes(s.unit)?false:real,label});
 }
}
