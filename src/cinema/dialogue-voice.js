import {cast} from './cast.js';

const clipId=(s,i)=>[s.lesson,s.step,i].join('-');
export function voiceEvents(scenes){
 return scenes.flatMap(s=>(s.dialogue||[]).flatMap((line,i)=>{
  const key=clipId(s,i),clip=cast[key];
  if(!clip)return [];
  const start=+(s.start+line.at*s.d).toFixed(4);
  return [{file:'cast/'+key+'.mp3',scene:s.id,film:7,voice:true,real:false,
    start,end:+(start+clip[0]).toFixed(4),label:line.speaker}];
 }));
}
export function dialogueAt(s,p){
 const list=s?.dialogue;
 if(!list?.length)return null;
 const index=list.findLastIndex(l=>l.at<=p);
 if(index<0)return null;
 const line=list[index],elapsed=(p-line.at)*s.d;
 const clip=cast[clipId(s,index)];
 if(clip&&elapsed>Math.max(3,clip[0]+.85))return null;
 return {line,index,elapsed,clip};
}
export function mouth(s,p){
 const active=dialogueAt(s,p);
 if(!active?.clip)return 0;
 const env=active.clip[1],t=active.elapsed*20,i=Math.floor(t);
 const sample=n=>parseInt(env[n]||'0',16)/15;
 return sample(i)+(sample(i+1)-sample(i))*(t-i);
}
export function adjacentStory(scenes,scene,step){
 for(let i=scene.id+step;scenes[i];i+=step)if(scenes[i].story)return scenes[i];
}
