import {films} from './films.js';
import {effect as landscape} from './poetry.js';
import {effect as theatre} from './prose.js';
import {effect as grammar} from './grammar.js';
import {pickSound,soundRole} from './palette.js';

// Desk actions use fractions of the shot, matching desk.js. The fourth field
// marks a metaphor, even if the sample itself is an unmodified recording.
const margins=[
 [['paper','مرور الورقة الأولى في فتحة الصندوق',.44],['paper','سقوط الورقة الثانية في الصندوق',.79]],
 [['clock','تكتكة الساعة قبل بداية الإرسال',.28],['clock','تحرّك العقرب أثناء الإرسال',.79]],
 [['machine','ضربة مكوك النول الأولى',.23],['cloth','امتداد النسيج بين الخيوط',.44],['machine','عودة مكوك النول',.65]],
 [['cloth','انفراج ستار المسرح',.32],['paper','تحريك ورقة الدور',.65]],
 [['leaf','حفيف ورق الشجر',.14],['wood','وضع الثمر في الصندوق الخشبي',.65,true]],
 [['paper','وصول التذكير الأول إلى الصندوق',.44],['paper','وصول التذكير الثاني',.79]],
 [['machine','دوران بكرة التسجيل',.18],['machine','التفاف الشريط على البكرة الثانية',.72]],
 [['machine','نقرة مفتاح المصباح',.466],['paper','انزلاق الورقة تحت المصباح',.65]],
 [['leaf','حفيف الشجر خلف المخبز',.15],['wood','وقوع الخبز في الصندوق',.57,true]],
 [['cloth','فتح الستارة أمام الجمهور',.31]],
 [['paper','العثور على الرسالة',.44]],
 [['paper','إرسال الطلب المكتوب',.52]],
 [['clock','دوران عقرب الساعة',.24],['clock','استمرار العدّ',.71]],
 [['paper','تحريك ورقة القياس فوق القماش',.16],['cloth','قياس القماش',.53]],
 [['steps','اقتراب الراصد من المنظار',.25],['wood','دوران حامل المنظار',.55,true]],
 [['paper','وضع الورقة النقدية الأولى',.44],['paper','وضع الورقة النقدية الثانية',.79]],
 [['paper','محاولة قراءة النشرة',.55,true]],
 [['cloth','سحب ستار المسرح',.34]],
 [['water','خروج الماء من الصخر',.32],['water','جريان الماء في المجرى',.68]],
 [['paper','جمع الورق المتروك',.30],['paper','استقرار الورق في الصندوق',.72]],
 [['quill','تتبّع مسار الأشعة',.23,true],['quill','تحديد البؤرة على الرسم',.76,true]]
];

import {shots} from './shot-plan.js';
function storyActions(s){
 const {place,act}=shots[s.lesson][s.step];
 const rooms={
  dawn:['wind','نسيم الفجر بين الأشجار'],field:['leaf','حفيف أوراق الحقل'],street:['steps','وقع أقدام في زقاق الحيّ'],
  canal:['water','جريان ماء القناة بين الضفتين'],school:['page','تقليب صفحة الكتاب'],home:['cloth','حفيف ثياب أهل الدار'],
  dark:['cloth','حفيف الفراش'],station:['metal','اقتراب عجلات القطار على القضبان'],flat:['steps','خطوات على أرض الغرفة'],
  stairs:['wood','صرير الخشب على السلم'],court:['steps','خطوات في رواق الأزهر'],shop:['cloth','تحريك قماش الثوب'],office:['paper','حركة الأوراق على المكتب']
 };
 const action={
  sail:['wind','الريح في شراع القارب'],crossing:['water','حركة الماء عند العبور'],ring:['water','تموّج الماء حول السمكة'],
  rabbit:['stone','قفز الأرنب فوق الحصى'],rababa:['string','تمثيل وتر الربابة'],drops:['water','سقوط قطرة الدواء'],
  blanket:['cloth','شدّ اللحاف'],walk:['steps',place==='street'?'وقع الخطوات في الطريق':'حركة القدمين على الأرض'],
  knock:['wood','طرق الباب بالعصا'],stick:['wood','ارتطام العصا بالأرض'],coin:['metal','رنّة عملة معدنيّة'],door:['wood','فتح باب الغرفة'],
  clock:['clock','تكتكة الساعة'],book:['page','قلب صفحة الكتاب'],pages:['page','تتابع الصفحات'],seal:['stamp','وضع الختم'],
  letter:['paper','فرد ورقة الرسالة'],telegram:['paper','خشخشة ورقة البرقية'],article:['quill','كتابة المقال'],case:place==='station'?['metal','مرور القطار']:['cloth','تحريك الثياب في الحقيبة'],
  climb:['steps','صعود درجات السلم'],tea:['glass','استقرار كوب الشاي'],embrace:['cloth','حفيف الثياب عند العناق'],
  jars:['water','حركة الماء في الجرار'],parrot:['birds','رفرفة جناح الطائر'],robe:['cloth','حفيف الرداء'],spool:['machine','دوران البكرة'],
  meal:['glass','وضع الكوب على المائدة'],pulpit:['steps','صعود درجات المنبر'],dolls:['cloth','تحريك ثوب الدمية'],
  harvest:['leaf','حفيف أوراق الزرع'],rustle:['wind','الهواء عند النافذة'],sweet:['paper','فتح ورقة الحلوى']
 };
 const events=[[...rooms[place],.07]];
 if(action[act])events.push([...action[act],act==='book'||act==='pages'?.43:.47]);
 if(place==='station'&&act!=='case')events.push(['metal','ابتعاد القطار عن الرصيف',.82]);
 if(place==='field'||place==='dawn')events.push(['birds','طيور الحقل عند النخيل',.81]);
 return events;
}

// Match the motion in poetryRead, poetryVerse, poetrySchools and proseTale.
// Examples include the landing (not departure) of the piece at p=.65,
// the two halves of a chain parting, and the boat under the propeller plane.
const actions={
 '1.1':[['stone','إزاحة الحصى من التربة',.12],['stone','سقوط الحصى على جانبي التربة',.34],['leaf','اخضرار الغرس في الحديقة',.57],['birds','زقزقة طيور الحديقة',.80]],
 '1.2':[['wood','رفع القطعة عن الرقعة',.29],['wood','استقرار القطعة على الرقعة',.65]],
 '1.4':[['metal','استقرار كفّتي الميزان',.72,true]],
 '2.2':[['birds','رفرفة الطيور فوق النخيل',.16],['page','مقابلة صفحات الروايتين',.49]],
 '2.3':[['stone','استقرار عيّنة المعدن',.34],['page','تقليب سجلّ المعادن',.65]],
 '3.2':[['paper','انبساط وثيقة العهد',.24],['quill','تحرّك القلم على الوثيقة',.55]],
 '3.5':[['paper','نشر الوثيقة',.19],['stamp','تثبيت شاهد على الوثيقة',.62]],
 '4.1':[['water','وصول الماء إلى الزرع',.41],['birds','طيور الحقل فوق الماء',.73]],
 '4.3':[['paper','وصول المقترحات إلى الطاولة',.34],['quill','كتابة الرأي بعد المناقشة',.68]],
 '4.4':[['wood','صرير محور الساقية',.24,true],['water','الماء المتساقط من الساقية',.59]],
 '5.2':[['metal','انفراج حلقات القيد',.42],['metal','سقوط طرفي السلسلة',.72]],
 '5.3':[['wood','انفتاح البابين',.32],['birds','رفرفة أجنحة الطير خلف البابين',.72]],
 '5.4':[['wind','حركة الريح فوق الماء',.16],['birds','رفرفة جناح الحمامة',.52]],
 '6.2':[['water','مرور السفينة على الموج',.21],['birds','رفرفة أجنحة النسور',.55,true]],
 '7.3':[['steps','الخطوات في الطريق',.16],['steps','اقتراب المسافر من بابه',.63]],
 '7.4':[['machine','دوران مروحة الطائرة فوق السفينة',.33],['water','شقّ السفينة للماء',.69]],
 '8.1':[['paper','انفتاح رسالة المنفى',.35],['water','الموج خلف الرسالة',.7]],
 '8.4':[['water','حركة السفينة مع الموج',.13],['metal','نبض محرّك السفينة في الخيال',.46,true]],
 '9.2':[['steps','خطوات على الشاطئ',.35],['water','صوت الموج قرب المقعد',.73]],
 '9.4':[['water','الموج عند الصخرة',.26],['wind','اختفاء الشمس خلف الأفق',.68,true]],
 '11.6':[['birds','تغريد الطائر عند الزهر',.25],['string','امتزاج النغم بالعطر في الخيال',.58,true]],
 '12.6':[['leaf','حركة الغصن تحت البلبل',.21],['birds','تغريد طائر الفجر',.56,true]],
 '13.2':[['wood','طرْق الباب وانتظار الجواب',.28],['wood','فتح الباب الخشبي',.62]],
 '13.4':[['birds','ارتقاء النسر فوق السفح',.37,true],['wind','مرور الريح فوق السفح',.71]],
 '13.6':[['wind','اندفاع الهواء فوق المرتفع',.24],['birds','استئناف النسر صعوده',.64,true]],
 '16.3':[['clock','دوران عقرب الزمن إلى الوراء',.32,true],['water','موج الساحل في مشهد الذكرى',.7]],
 '17.4':[['machine','نقرة مفتاح المصباح فوق المقعد',.56]],
 '19.2':[['machine','انطفاء المصباح',.23],['wood','تتحرّك رفوف القاعة',.56]],
 '20.3':[['page','ينغلق كتاب الصباح',.54],['wood','انفتاح باب البيت',.71]]
};

function language(s){
 // The ruler and paper settle before the pen begins to underline a word.
 // On the second pass the camera starts part-way through the change.
 if(s.warning)return (s.section+s.unit)%2
  ?[['quill','تتبّع الخطّ عند مراجعة الضبط',.25]]
  :[['ink','عودة نقطة الحبر إلى موضع الخلاف',.52]];
 if(s.step>0)return (s.section+s.unit)%3===0
  ?[['ink','انسياب الحبر بين الصياغتين',.28]]
  :[['quill','مرور سنّ القلم تحت الصياغة الجديدة',.45]];
 const [key,label,t]=grammar(s);
 if(key==='quill')return [['paper','انزلاق شريط الورق',.13],[key,label,t]];
 return [[key,label,t],['quill','خطّ العلامة تحت الكلمة',.60]];
}

function sceneSounds(s,examples){
 if(s.story)return storyActions(s);
 if(s.passage)return margins[s.unit-1];
 if(s.writing)return [['quill','بدء خطّة الإجابة بالقلم',.04],['quill','تحديد الشاهد المناسب',.53]];
 if(s.rubric)return s.rubric.map((_,i)=>['stamp','ختم بند المراجعة '+(i+1).toLocaleString('ar-EG'),(i+.42)/s.rubric.length]);
 if(s.quiz){
  // The prompt and every option appear in silence. One short mark at the
  // reveal keeps timing and volume independent of which answer is correct.
  if(s.sorting)return [['stamp','استقرار ختم الدليل',.63]];
  const marks=[
   ['stamp','تمييز الإجابة عند ظهور التعليل',.5,true],
   ['quill','مرور المؤشّر على تعليل الاختيار الأول',.53,true],
   ['paper','عرض صفحة الشرح بعد ورقة السؤال',.50,true]
  ];
  return [marks[(s.unit+s.id)%marks.length]];
 }
 if(s.example||s.model){
  if(s.model)return [['paper','عرض ورقة النموذج',.06,true]];
  // Leave alternate examples silent. Vary the marker across long sections.
  if(examples%2===1)return [];
  return examples%4===0?[['quill','تتبّع الشاهد في الهامش',.27,true]]
   :[['paper','الانتقال إلى ورقة شاهد جديد',.08,true]];
 }
 if(s.unit>=22)return language(s);
 const base=actions[s.unit+'.'+s.section]??[(s.unit<14?landscape:theatre)(s)];
 if(s.live)return base;
 if(s.intro)return [['page','افتتاح درس «'+s.heading+'»',.07,true]];
 if(s.warning)return [];
 // The later pass shows the same scene from a different angle. Where
 // possible, give the secondary motion its own moment in this shot.
 if(s.discussion){
  const closer={'4.4':0,'7.4':0};
  const [key,label,at,symbolic]=base.at(closer[s.unit+'.'+s.section]??-1);
  // poetry.draw remaps progress to .06 + .94*p for a second pass.
  const phase=s.unit<14?(at-.06)/.94:at;
  return [[key,label,phase,symbolic]];
 }
 return [];
}

export const cues=[];
const counters=new Map();
for(const film of films){
 let examples=0;
 for(const s of film.scenes){
  const effects=sceneSounds(s,examples);
  examples=s.example?examples+1:0;
  for(const [key,label,phase,symbolic] of effects){
   // Cycle each *action* separately. A passing train, an opening door
   // and a moving board piece have different pools, even for the same material.
   const role=soundRole(key,label),i=counters.get(role)??0;
   counters.set(role,i+1);
   const {file,d,real}=pickSound(key,label,i);
   const start=+(s.start+Math.min(s.d-d-.03,s.d*phase)).toFixed(4);
   cues.push({film:film.number,scene:s.id,start,end:+(start+d).toFixed(6),file,real:real&&!symbolic,label});
  }
 }
}
