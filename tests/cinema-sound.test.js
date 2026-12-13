import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {films} from '../src/cinema/films.js';
import {cues} from '../src/cinema/cues.js';
import {palette,pickSound} from '../src/cinema/palette.js';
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
        (previous.film===cue.film && previous.scene<cue.scene && previous.end<=cue.start),ref);
    }
    assert.notEqual(last.get(clip.key),cue.file,ref);
    last.set(clip.key,cue.file);
    previous=cue;
  }
  assert.deepEqual([...last.keys()].sort(),Object.keys(palette).sort());
});

// The exercise book illustrates each passage individually rather than using
// the page turn of the other five films.
const passageKeys='paper metal wood cloth wood paper metal glass wood cloth paper paper metal cloth wood paper paper cloth water paper quill'.split(' ');
const passageTimes=[.46,.35,.49,.32,.67,.36,.48,.47,.34,.51,.44,.52,.24,.53,.45,.37,.55,.58,.56,.62,.82];
const symbolicPassages=new Set([2,7,8,13,15,17,21]);
function expected(scene,film){
  if(scene.passage) return [passageKeys[scene.unit-1],null,passageTimes[scene.unit-1]];
  if(scene.live) return (scene.unit<=13?poetry:scene.unit<=21?prose:grammar)(scene);
  if(scene.intro) return ['page',null,.07];
  if(scene.writing) return ['quill',null,.15];
  if(scene.rubric) return ['stamp',null,.42/scene.rubric.length];
  if(scene.example && scene.section%3===1) return ['quill',null,.28];
  if(scene.sorting && scene.step===0) return ['stamp',null,.55];
  if(scene.model && film.number===6) return ['quill',null,.18];
}

test('توافق المشاهد مع الحركات المعلنة واختيار الصوت والتمييز بين التسجيل والتمثيل',()=>{
  let index=0;
  for(const film of films){
    for(const scene of film.scenes){
      const effect=expected(scene,film);
      if(!effect)continue;
      const [key,label,at]=effect;
      const cue=cues[index++];
      const ref=[film.title,scene.heading,scene.id].join('/');
      assert.ok(cue && cue.film===film.number && cue.scene===scene.id,ref);
      if(label)assert.equal(cue.label,label,ref);
      const clip=byFile.get(cue.file);
      assert.equal(clip.key,key,ref);
      const samples=palette[key].map((_,i)=>pickSound(key,cue.label,i));
      const selected=samples.find(s=>s.file===cue.file);
      assert.ok(selected,ref);
      assert.equal(cue.real,scene.passage && symbolicPassages.has(scene.unit)?false:selected.real,ref);
      const start=scene.start+Math.min(scene.d-clip.d-.03,scene.d*at);
      assert.ok(Math.abs(cue.start-start)<.000051,ref);
    }
  }
  assert.equal(index,cues.length);
});
