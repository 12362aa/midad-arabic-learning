import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {films} from '../src/cinema/films.js';
import {cues} from '../src/cinema/cues.js';
import {palette,pickSound,soundRole} from '../src/cinema/palette.js';
import {effect as poetry} from '../src/cinema/poetry.js';
import {effect as prose} from '../src/cinema/prose.js';
import {effect as grammar} from '../src/cinema/grammar.js';

const dir=new URL('../src/cinema/sfx/',import.meta.url);
const manifest=JSON.parse(readFileSync(new URL('manifest.json',dir),'utf8'));
const byFile=new Map(manifest.clips.map(c=>[c.file,c]));

// These mono MPEG-1 Layer III assets carry an Info frame and a gapless
// LAME extension. Exact playback length excludes encoder delay and padding.
function sampleCount(bytes,file){
  const info=bytes.indexOf('Info');
  assert.ok(info>=21,file);
  const header=info-21; // 4-byte header and 17 bytes of mono side information
  assert.equal(bytes.readUInt32BE(info+4),15,file);
  const frames=bytes.readUInt32BE(info+8);
  const frameBytes=144*112000/48000;
  assert.equal(bytes.length-header,(frames+1)*frameBytes,file);
  for(let i=0;i<=frames;i++){
    const start=header+i*frameBytes;
    assert.equal(bytes.readUInt16BE(start),0xfffb,file);
    assert.equal(bytes[start+2]>>2,0x84>>2,file); // 112 kbps at 48 kHz
    assert.equal(bytes[start+3]>>6,3,file); // mono
  }
  const skip=bytes.readUIntBE(info+120+21,3);
  return frames*1152-(skip>>12)-(skip&4095);
}

test('كل مقطع في بنك الصوت له ملف محلي وبصمة ومدة فعلية ومصدر واضح',()=>{
  assert.equal(manifest.sampleRate,48000);
  assert.equal(manifest.channels,1);
  const files=readdirSync(dir).filter(f=>f.endsWith('.mp3')).sort();
  assert.deepEqual(files,[...byFile.keys()].sort());
  assert.deepEqual(files,Object.values(palette).flat().map(c=>c.file).sort());
  assert.equal(new Set(manifest.clips.map(c=>c.sha256)).size,files.length);
  assert.equal(manifest.clips.length,files.length);
  const credits=readFileSync(new URL('CREDITS.md',dir),'utf8');
  for(const [key,clips] of Object.entries(palette)){
    assert.ok(clips.length>1,key);
    for(const {file,d,real} of clips){
      const clip=byFile.get(file);
      const bytes=readFileSync(new URL(file,dir));
      assert.equal(clip.sha256,createHash('sha256').update(bytes).digest('hex'),file);
      assert.equal(clip.key,key,file);
      assert.equal(clip.real,real,file);
      assert.equal(clip.d,d,file);
      assert.equal(sampleCount(bytes,file),clip.samples,file);
      assert.ok(d>0 && d<=1.3 && Math.round(d*48000)===clip.samples,file);
      if(clip.sourceId){
        const source=manifest.sources[clip.sourceId];
        assert.equal(source.license,'CC0-1.0',file);
        assert.ok(credits.includes(source.page),file);
        assert.ok(clip.window[0]>=0 && clip.window[1]>0,file);
      }else{
        assert.ok(!real && clip.pitchHz>0,file);
      }
    }
  }
});

test('المؤثرات مرتبة بلا تداخل ومحصورة في مشاهدها وتراعي وقت ظهور الإجابة',()=>{
  const last=new Map();
  let previous;
  for(const cue of cues){
    const film=films.find(f=>f.number===cue.film);
    const scene=film?.scenes[cue.scene];
    const clip=byFile.get(cue.file);
    const ref=[cue.film,cue.scene,cue.file].join('/');
    assert.ok(scene && scene.id===cue.scene && clip,ref);
    assert.match(cue.label,/\p{Script=Arabic}/u,ref);
    assert.equal(typeof cue.real,'boolean',ref);
    assert.ok(!cue.real || clip.real,ref);
    assert.ok(cue.start>=scene.start && cue.end<=scene.start+scene.d && cue.end<=film.duration,ref);
    assert.equal(Math.round(48000*(cue.end-cue.start)),clip.samples,ref);
    if(scene.quiz) assert.ok(cue.start>=scene.start+scene.d/2,ref);
    if(previous){
      assert.ok(previous.film<cue.film ||
        (previous.film===cue.film && previous.scene<=cue.scene && previous.end+.45<=cue.start),ref);
    }
    assert.notEqual(last.get(clip.key),cue.file,ref);
    last.set(clip.key,cue.file);
    previous=cue;
  }
  assert.deepEqual([...last.keys()].sort(),Object.keys(palette).sort());
});

const inScene=(number,s)=>cues.filter(e=>e.film===number&&e.scene===s.id);

test('كل مؤثر يطابق تسجيلًا من بنك الفعل ويدور الاختيار على التسجيلات المتاحة له',()=>{
 const counts=new Map();
 for(const cue of cues){
  const clip=byFile.get(cue.file);
  const role=soundRole(clip.key,cue.label);
  const i=counts.get(role)??0;
  const selected=pickSound(clip.key,cue.label,i);
  assert.equal(selected.file,cue.file,cue.label);
  assert.ok(!cue.real||selected.real,cue.label);
  counts.set(role,i+1);
 }
 assert.deepEqual([...new Set(cues.map(c=>c.file))].sort(),[...byFile.keys()].sort());
});

test('توقيت الحركة في الحديقة وعلى الرقعة وفي النول والساعة وجهاز التسجيل',()=>{
 const cases=[
  [1,1,1,[['stone-gravel',.12],['stone-gravel',.34],['leaf-branch',.57],['birds-call',.8]]],
  [1,1,2,[['wood-piece',.29],['wood-piece',.65]]],
  [1,4,4,[['wood-creak',.24],['water-river',.59]]],
  [1,5,2,[['metal-chain',.42],['metal-chain',.72]]],
  [2,7,4,[['machine-propeller',.33],['water-wave',.69]]],
  [3,16,3,[['clock-tick',.32],['water-wave',.70]]],
  [6,2,1,[['clock-tick',.28],['clock-tick',.79]]],
  [6,3,1,[['machine-loom',.23],['cloth-fabric',.44],['machine-loom',.65]]],
  [6,7,1,[['machine-reel',.18],['machine-reel',.72]]],
  [6,8,1,[['machine-switch',.466],['paper-rustle',.65]]]
 ];
 for(const [n,unit,section,acts] of cases){
  const s=films[n-1].scenes.find(s=>s.unit===unit&&s.section===section&&(n===6?s.passage:s.live));
  const events=inScene(n,s);
  assert.equal(events.length,acts.length,s.heading);
  for(const [i,[type,at]] of acts.entries()){
   const e=events[i];
   assert.ok(e.file.startsWith(type),type+' '+e.file);
   assert.ok(Math.abs(e.start-s.start-s.d*at)<.000051,e.label);
  }
 }
});

test('تقع المؤثرات على الحركات في أفلام القراءة والأدب واللغة والكتابة والتدريب',()=>{
 for(const film of films){
  const es=cues.filter(e=>e.film===film.number);
  const times=[0,...es.flatMap(e=>[e.start,e.end]),film.duration];
  for(let i=1;i<times.length;i+=2)assert.ok(times[i]-times[i-1]<55,film.title+' '+times[i]);
  assert.ok(new Set(es.map(e=>e.file)).size>=45,film.title);
  for(const s of film.scenes){
   const sounds=inScene(film.number,s);
   const ref=film.title+' '+s.heading+' '+s.id;
   if(s.discussion||s.intro||s.model||s.writing||s.quiz||s.passage)assert.ok(sounds.length,ref);
   if(s.rubric)assert.equal(s.rubric.length,sounds.length,ref);
   if(s.quiz&&!s.sorting)assert.ok(sounds.every(e=>!e.real),ref);
   if(s.sorting)assert.ok(sounds.some(e=>e.real&&e.file.startsWith('stamp-')),ref);
   if(s.writing){
    assert.ok(sounds.length>=2&&sounds.every(e=>e.real&&e.file.startsWith('quill-')),ref);
    assert.ok(sounds[0].start-s.start<s.d*.25&&sounds[1].start-s.start>=s.d*.5,ref);
   }
   if(s.live&&!s.story){
    const primary=(s.unit<14?poetry:s.unit<22?prose:grammar)(s);
    // Protect the original connection to the renderer's first pass, except
    // for the explicitly rescored shots whose actions now use other props.
    const rescored=new Set(['1.1','1.2','1.4','2.2','2.3','3.2','3.5','4.1','4.3','4.4','5.2','5.3','5.4','6.2','7.3','7.4','8.1','8.4','9.2','9.4','11.6','12.6','13.2','13.4','13.6','16.3','17.4','19.2','20.3']);
    if(!rescored.has(s.unit+'.'+s.section)){
     const [key,label,at]=primary;
     const cue=sounds.find(e=>e.label===label);
     assert.ok(cue,ref);
     assert.equal(byFile.get(cue.file).key,key,ref);
     assert.ok(Math.abs(cue.start-s.start-s.d*at)<.000051,ref);
    }
   }
  }
 }
});

test('تتوافق أصوات الأيام مع الفعل داخل كل فصل من الجزأين',()=>{
 const f=films[6],scenes=f.scenes.filter(s=>s.story);
 assert.equal(new Set(scenes.map(s=>s.lesson)).size,22);
 for(const s of scenes){
  const events=inScene(7,s);
  assert.ok(events[0].real,s.heading);
  assert.ok(events.every(c=>c.real||c.file.startsWith('string-')),s.heading);
 }
 for(const [n,k,prefix] of [[1,1,'stone-gravel'],[1,2,'string-pluck'],[1,3,'water-drop'],[1,4,'cloth-fabric'],[2,4,'water-wave'],[10,1,'metal-train'],[12,3,'wood-creak'],[15,1,'wood-knock'],[16,2,'metal-coin'],[17,5,'stamp-'],[22,8,'quill-writing']]){
  const s=scenes.find(s=>s.lesson===n&&s.step===k);
  assert.ok(inScene(7,s).some(c=>c.file.startsWith(prefix)),s.heading+' '+prefix);
 }
});
