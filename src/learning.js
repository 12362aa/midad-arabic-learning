export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

// ترتيب ثابت لكل سؤال؛ يظل المفتاح متعلقًا بالبديل بعد تغيير موضعه.
export function orderChoices(question) {
  const choices = question.choices.map(choice => ({...choice}));
  let seed = [...String(question.id || question.prompt)].reduce((n,char) => (Math.imul(n,31)+char.codePointAt(0))>>>0,2166136261);
  for (let index=choices.length-1;index>0;index--) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const target=seed%(index+1);
    [choices[index],choices[target]]=[choices[target],choices[index]];
  }
  return {...question,choices};
}

export function sanitizeState(value, lessonIds) {
  const fallback={completed:[],notes:{},attempts:{},theme:'light'};
  if (!value || typeof value!=='object' || Array.isArray(value)) return fallback;
  const allowed=new Set(lessonIds);
  return {
    completed:[...new Set(Array.isArray(value.completed)?value.completed.filter(id=>allowed.has(id)):[])],
    notes:Object.fromEntries(Object.entries(value.notes&&typeof value.notes==='object'&&!Array.isArray(value.notes)?value.notes:{}).filter(([id,note])=>allowed.has(id)&&typeof note==='string')),
    attempts:value.attempts&&typeof value.attempts==='object'&&!Array.isArray(value.attempts)?value.attempts:{},
    theme:value.theme==='dark'?'dark':'light'
  };
}

export function sampleQuestions(bank, count=10, random=Math.random) {
  const pool=[...bank];
  for(let index=pool.length-1;index>0;index--){const target=Math.floor(random()*(index+1));[pool[index],pool[target]]=[pool[target],pool[index]];}
  return pool.slice(0,count).map(orderChoices);
}

export function checkClassification(activity, selected) {
  return activity.items.map((item,index)=>({answered:Boolean(selected[index]),correct:selected[index]===item.answer,answer:item.answer,why:item.why}));
}

export function sanitizePaperNotes(value, papers) {
  if(!value||typeof value!=='object'||Array.isArray(value))return {};
  return Object.fromEntries(papers.flatMap(paper=>{
    const saved=value[paper.id];
    if(!saved||typeof saved!=='object'||Array.isArray(saved))return [];
    const notes=Object.fromEntries(paper.written.flatMap((_,index)=>typeof saved[index]==='string'?[[index,saved[index]]]:[]));
    return [[paper.id,notes]];
  }));
}
