const cues = [
 [
  ['quill','الريشة تحدّد موضوع المقال',.21],
  ['page','تنفتح صفحتان عن القضية نفسها',.26],
  ['paper','تنضم ورقة التعليل إلى القضية',.43],
  ['glass','تقترب العدسة من سجلّ الاستعارات',.46],
  ['leaf','تنمو أغصان الصورة من أصل واحد',.49],
 ],[
  ['wind','نسمة تمر بين بيوت الحيّ',.23],
  ['wood','يثبت لوح في جسر التعاون',.48],
  ['stone','تلتقي حجارة القوس الأوسط',.61],
  ['metal','تنتقل النقود بين كفّين',.52],
  ['wood','ينفتح باب الحاجة',.5],
  ['metal','تستوي كفّتا الميزان',.68],
 ],[
  ['water','يشقّ القارب ماء البلدة الساحلية',.41],
  ['paper','تنزلق الرسالة من مخبئها',.53],
  ['metal','دوران عقرب الزمن إلى الوراء',.32],
  ['cloth','يوضع قفّاز العمل بجوار الصورة',.55],
  ['page','تظهر عناوين من تاريخ الرواية',.35],
 ],[
  ['metal','انتقال المفتاح إلى الجار',.52],
  ['wood','يفتح الحارس الباب للطفل',.48],
  ['paper','تنسحب الورقة ويبقى المشبك',.52],
  ['glass','يضيء المصباح فوق المقعد',.56],
  ['metal','تدور عجلات القطار',.39],
 ],[
  ['water','يظهر مجرى النيل من الشاطئ',.24],
  ['glass','يستقر كوب الشاي على الحصير',.55],
  ['steps','أقدام الصغار تتقارب عند الشاطئ',.23],
  ['leaf','حرَكة السعف فوق عناقيد البلح',.28],
  ['stone','يرتفع بناء أمام المشهد',.54],
  ['page','تنفتح صفحات الذكرى',.24],
 ],[
  ['cloth','تنفرج ستارة المسرح',.22],
  ['wood','تتحرك رفوف القاعة في بقعة الضوء',.61],
  ['wood','يتبدّل المنظر على الخشبة',.45],
  ['glass','تنقلب الساعة الرملية',.37],
  ['steps','تتغيّر وجهة إحدى الشخصيتين',.58],
  ['paper','ينفتح جدول المواعيد',.55],
  ['cloth','ترتفع ستائر المدارس المسرحية',.34],
  ['water','يجري الماء في قناة الحقل',.46],
 ],[
  ['metal','يدور مفتاح العائد عند الباب',.42],
  ['leaf','ورقة تترك غصن الشجرة الوحيدة',.37],
  ['page','ينغلق كتاب الصباح',.54],
  ['steps','خطوات تتقارب في سرعة الاندفاع',.25],
  ['wood','تنفتح مصاريع النوافذ',.51],
  ['string','يتردّد اهتزاز الأوتار',.37],
 ],[
  ['paper','تصل الرسالة المنتظرة',.59],
  ['wood','ينفرج المصراع ويطل العائد',.46],
  ['steps','يقترب العائد من المقعد',.32],
  ['water','قطرات قليلة على الأرض الجافّة',.62],
 ],
];

export function effect(s) {
 return cues[s.unit-14]?.[Math.max(0,s.section-1)] || ['ink','نقطة حبر',.34];
}

import {atelier,T,sin,max,min} from './proseAtelier.js';
import {article,solidarity} from './proseInk.js';
import {novel,shortStory} from './proseTale.js';
import {memory,theatre} from './proseStage.js';

import {highlight} from './proseFocus.js';
import {feeling,unity} from './proseCritique.js';
const panels=[article,solidarity,novel,shortStory,memory,theatre,feeling,unity];
export function draw(g,s,p){
 const artist=panels[s.unit-14];
 if(!artist)throw new Error('Unmapped scene '+s.unit);
 const x=max(0,min(1,p));
 g.save();
 g.beginPath();g.rect(0,0,760,444);g.clip();
 g.lineCap='round';g.lineJoin='round';
 const push=s.warning? .046*(1-x):s.intro?.021*x:.016*x;
 const q=1.006+push;
 g.translate(-380*push-2,-222*push-1);
 g.scale(q,q);
 const art=atelier(g,s,x);
 artist(art);
 highlight(art);
 g.restore();
}
