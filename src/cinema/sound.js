// Use the film clock for scheduling. Cache decoded clips by file, not by cue.
export function soundtrack(events,warn){
 let audio,generation=0,closed=false;
 const cache=new Map(),active=new Set(),sent=new Set(),controller=new AbortController();
 const byStart=events.slice().sort((a,b)=>a.start-b.start);
 const speech=events.filter(e=>e.voice);
 const underVoice=new Set(events.filter(e=>!e.voice&&speech.some(v=>v.start<e.end&&e.start<v.end)));
 const tail=Math.max(0,...events.map(e=>e.end-e.start));
 function reset(){
  generation++;
  for(const node of active){node.stop();node.disconnect()}
  active.clear();sent.clear();
 }
 function enable(){
  if(closed)return;
  try{
   audio??=new (window.AudioContext||window.webkitAudioContext)();
   if(audio.state!=='running')audio.resume().catch(warn);
  }catch{warn()}
 }
 function get(e){
  const key=e.file;
  let entry=cache.get(key);
  if(!entry){
   const url=new URL('./sfx/'+key,import.meta.url);
   entry=fetch(url,{signal:controller.signal}).then(res=>{
    if(!res.ok)throw Error(res.status);
    return res.arrayBuffer();
   }).then(bytes=>audio.decodeAudioData(bytes)).catch(()=>{
    if(!closed){cache.delete(key);warn()}
   });
  }
  cache.delete(key);cache.set(key,entry);
  while(cache.size>24)cache.delete(cache.keys().next().value);
  return entry;
 }
 function update(t,speed,mode,clock,dialogue=true){
  if(closed||!audio||mode==='off')return;
  let lo=0,hi=byStart.length;
  while(lo<hi){const j=(lo+hi)>>1;if(byStart[j].start<t-tail)lo=j+1;else hi=j}
  for(let i=lo;i<byStart.length;i++){
   const e=byStart[i];
   if(e.start>t+16*speed)break;
   if(e.end<=t||sent.has(e)||(e.voice?!dialogue:(!e.real&&mode==='real')))continue;
   if(e.start>t+.28*speed){if(!cache.has(e.file))get(e);continue}
   sent.add(e);
   const id=generation;
   get(e).then(b=>{
    if(!b||id!==generation||closed)return;
    const now=clock(),delay=Math.max(0,e.start-now)/speed,offset=Math.max(0,now-e.start);
    if(now>=e.end||offset>=b.duration)return;
    const source=audio.createBufferSource();
    source.buffer=b;source.playbackRate.value=speed;
    if(dialogue&&underVoice.has(e)){
     const duck=audio.createGain();
     duck.gain.value=.32;source.connect(duck).connect(audio.destination);
    }else source.connect(audio.destination);
    source.onended=()=>{active.delete(source);source.disconnect()};
    source.start(audio.currentTime+delay,offset,Math.min(b.duration-offset,e.end-Math.max(e.start,now)));
    active.add(source);
   });
  }
 }
 function dispose(){closed=true;reset();controller.abort();cache.clear();audio?.close()}
 return {enable,reset,update,dispose};
}
