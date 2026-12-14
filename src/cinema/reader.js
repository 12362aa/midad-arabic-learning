// Read only the visible caption. No stored drafts or answers before reveal.
export function reader(button,status,caption,lang,halt,signal){
 const ar=lang.startsWith('ar'),api=window.speechSynthesis;
 const msg=(a,e)=>ar?a:e;
 const idle=msg('اسمع النص','Read aloud'),stopText=msg('أوقف القراءة','Stop reading');
 let utterance,watch;
 function show(active){
  button.textContent=active?stopText:idle;
  button.title=button.textContent;
  button.setAttribute('aria-label',button.textContent);
  button.setAttribute('aria-pressed',String(active));
 }
 function stop(){
  clearTimeout(watch);
  if(utterance){utterance=null;api.cancel()}
  show(false);status.textContent='';
 }
 const unavailable=msg('تعذّرت القراءة. اختَر صوتًا عربيًا من إعدادات الجهاز.','No English voice available. Check your device’s speech settings.');
 function read(){
  if(utterance){stop();return}
  halt();stop();
  const voices=api?.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)));
  if(!voices?.length||!window.SpeechSynthesisUtterance){status.textContent=unavailable;return}
  const voice=voices.find(v=>v.lang===lang&&v.localService)||voices.find(v=>v.localService)||voices.find(v=>v.lang===lang)||voices[0];
  const copy=caption.cloneNode(true);
  copy.querySelectorAll('br,li,small').forEach(n=>n.after('. '));
  const parts=copy.textContent.trim().match(/.{1,138}(?:\s+|$)|\S+/gu)||[];
  if(!parts.length)return;
  show(true);
  status.textContent=msg('قراءة آلية · ','Device voice · ')+voice.name;
  function next(){
   if(!parts.length){stop();return}
   const u=utterance=new SpeechSynthesisUtterance(parts.shift());
   u.voice=voice;u.lang=voice.lang;u.rate=.94;
   u.onend=()=>{if(utterance===u){clearTimeout(watch);next()}};
   u.onerror=()=>{if(utterance===u){stop();status.textContent=unavailable}};
   watch=setTimeout(u.onerror,32000);
   try{api.speak(u)}catch{u.onerror()}
  }
  next();
 }
 show(false);
 button.addEventListener('click',read,{signal});
 signal.addEventListener('abort',stop,{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},{signal});
 window.addEventListener('pagehide',stop,{signal});
 return stop;
}
