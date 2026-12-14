import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statSync,readdirSync} from 'node:fs';
import {films} from '../src/cinema/films.js';
import {shots} from '../src/cinema/shot-plan.js';
import {voiceEvents,dialogueAt,mouth,adjacentStory} from '../src/cinema/dialogue-voice.js';
import {cast} from '../src/cinema/cast.js';
const {scenes}=films[6],story=scenes.filter(s=>s.story),lines=voiceEvents(scenes);
test('مشهدان صوتيان لكل موقف من الأيام مع فترات تنفّس وحركة فم تتّبع الملف',()=>{
 assert.equal(lines.length,276);
 assert.equal(Object.keys(cast).length,lines.length);
 assert.equal(readdirSync(new URL('../src/cinema/sfx/cast/',import.meta.url)).length,lines.length);
 let end=-1;
 for(const e of lines){
  const s=scenes[e.scene],p=(e.start-s.start+.01)/s.d;
  assert.ok(shots[s.lesson][s.step]);assert.equal(s.dialogue.length,2);
  assert.ok(e.start>end+.14&&e.end<s.start+s.d);
  assert.ok(statSync(new URL('../src/cinema/sfx/'+e.file,import.meta.url)).size>1800);
  assert.equal(dialogueAt(s,p).line.speaker,e.label);
  const {clip}=dialogueAt(s,p);
  assert.ok(Math.abs(clip[1].length*.05-clip[0])<.052);
  assert.ok([...clip[1]].some((v,i)=>mouth(s,p+.05*i/s.d)>.35));
  assert.equal(mouth(s,(e.end+.08-s.start)/s.d),0);
  end=e.end;
 }
});
test('المشاهدة المتصلة تعبر بين فصول القصة بالترتيب في الاتجاهين',()=>{
 for(const [i,s] of story.entries()){
  assert.equal(adjacentStory(scenes,s,1),story[i+1]);assert.equal(adjacentStory(scenes,s,-1),story[i-1]);
 }
});
