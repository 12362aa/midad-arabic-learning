import {smooth} from './ink.js';
import {actor} from './memoir-actors.js';
import {studio} from './memoir-paint.js';
import {dialogueAt,mouth} from './dialogue-voice.js';
import {setting,objectAction} from './memoir-stage.js';

const {sin,cos,PI}=Math;
// One shot plan per memory, following the two parts of the text. Each entry
// specifies the setting, characters from screen left to right, and business.
import {shots} from './shot-plan.js';
const grief=new Set(['3.4','4.2','4.3','4.4','6.2','6.3','7.0','8.3','10.1','11.1','14.0','14.1','14.3','14.4','14.5','16.6','17.2','17.3','17.5','18.0','18.2','18.3','21.0','21.1','22.6','22.7']);
const glad=new Set(['1.2','1.5','2.1','2.4','4.0','5.0','6.0','6.1','7.3','7.4','9.0','10.4','11.5','13.1','13.2','14.2','14.6','15.3','16.3','17.1','18.4','18.5','19.0','19.2','19.5','20.0','20.1','20.2','20.6','21.3','21.5','22.3','22.9']);
const seated=new Set(['home','school','flat','office','dark','shop']);
export function draw(g,s,p){
 const lesson=s.lesson,step=s.step??0,id=lesson+'.'+step,t=p*s.d;
 const plan=shots[lesson]?.[step]||shots[1][0],{place,left,right,act}=plan;
 const a=studio(g),{oval,box,xy,halo}=a;
 const current=dialogueAt(s,p),speaking=current?.line.role,lips=mouth(s,p);
 const progress=(lo,hi)=>smooth(p,lo,hi);
 const sad=grief.has(id)||lesson===9&&step!==0&&step!==4,joy=glad.has(id);
 const small=lesson<=3||id==='19.0'||id==='14.2',teen=(lesson>=10&&!small&&lesson!==22);
 const full=act==='walk'||act==='climb',alone=!right;
 const seatedHere=seated.has(place)&&!['door','knock','robe','invite','case','medical','comfort','scold','tears'].includes(act)||id==='10.1'||act==='pulpit'&&id==='10.2';
 const crossing=act==='crossing',meeting=act==='embrace',oath=act==='oath';
 const passing=act==='walk'?p*380:act==='climb'?p*252:0;
 let l=alone?(act==='walk'?150:step%2===0?268:213):220,r=535;
 if(full){l=right?91:141;r=l+158;l+=passing;r+=passing}
 if(meeting){l=170+158*progress(.2,.68);r=653-227*progress(.05,.68)}
 if(oath){l=267+64*progress(.16,.52);r=494}
 if(crossing){l=121+462*p;r=l+65}
 if(id==='18.2')r+=254*progress(.12,.9);
 if(id==='14.5'||id==='18.1')r+=314*progress(.46,.9);
 if(id==='15.0')r=681-237*p;
 if(id==='7.4')r=398+165*p;
 if(id==='12.3'){l=142+273*p;r=l+146}
 const y=seatedHere?380:394;
 const k=seatedHere?1.57:1.32;
 const frame={a,s,id,p,t,place,act,l,r,y,k,progress};
 // Lens travels across the set when the speaker changes. Narration takes
 // place off camera except in the father's conversation with his daughter.
 const first=s.dialogue?.[0],second=s.dialogue?.[1];
 const focus=role=>role===left?l:role===right?r:380;
 const dolly=progress(.015,.37)*(1-progress(.8,1));
 const pan=progress((second?.at??.57)-.09,(second?.at??.57)+.08);
 const cx=focus(first?.role)*(1-pan)+focus(second?.role)*pan;
 const zoom=1+((full||meeting||crossing||act==='procession')?.07:alone?.14:seatedHere?.21:.14)*dolly;
 g.save();g.beginPath();g.rect(0,0,760,444);g.clip();g.lineCap='round';g.lineJoin='round';
 g.translate(cx*(1-zoom),190*(1-zoom));g.scale(zoom,zoom);
 setting(frame);
 objectAction(frame,'back');
 function perform(role,x,j){
  const talking=speaking===role,answer=second?.role===role;
  const phase=role.charCodeAt(0)+role.length;
  let beat=.19+.09*cos(2.1*t+phase);
  if(talking)beat+=.38+.24*sin(t*4+phase);
  if(answer)beat+=.2*pan;
  const other=role!==left;
  const kid=role==='boy',tiny=role==='little',visitor=role==='cousin';
  let z=k*(tiny?.65:role==='daughter'?.83:kid||visitor?small?.74:teen?.89:.81:1);
  let pose='',seat=seatedHere,walk=full,prop=null,yy=y;
  let dir=full||crossing?1:j;
  if(place==='court'&&['book','pages','debate','crowd'].includes(act))seat=true;
  if(act==='walk')yy+=other?-12:3;
  if(act==='climb'){yy=415-(x-120)*.35;z*=.66}
  if(act==='read'||['book','verse','pages','pair'].includes(act)&&(!kid&&!talking||alone||act==='pair'))pose='read';
  if(['article','letter','telegram','invite'].includes(act)&&(other||alone))pose='note';
  if(['breeze','rabbit','rustle','parrot','wait','minaret','noise','tea','ring','alone'].includes(act)&&!other)pose='listen';
  if(act==='tears'&&!other)pose='cry';
  if(act==='oath'&&kid){pose='oath';beat=progress(.2,.53)*(1-progress(.87,.98))}
  if(act==='embrace'){pose='embrace';beat=progress(.42,.74);walk=p<.65}
  if(act==='blanket'&&!other)pose='sleep';
  if(id==='9.6'&&!other)pose='sleep';
  if(act==='rest'||act==='sick'&&!other)pose='sleep';
  if(['rababa','dolls','coin','spool','medical','sweet','buy','drops','seal'].includes(act))pose='hold';
  if(act==='knock'&&other||act==='stick'&&other)pose='stick';
  if(['argue','scold','debate','silence'].includes(act)&&talking)beat=.73+.25*sin(4*t);
  if(id==='18.2'&&other||other&&['14.5','18.1'].includes(id)){dir=1;walk=true}
  if(act==='stick'&&other){walk=true;yy=362;z=1.08;seat=false}
  if(id==='1.5'&&!other)pose='listen';
  if(crossing){
   if(kid){seat=true;z=.8;yy=252-4*Math.abs(sin(t*6.25))}
   else{walk=true;z=1.05;yy=414}
  }
  if(act==='procession'&&other){seat=true;yy=252+4*sin(5*t);z=.98;dir=1}
  if(id==='10.1'&&other){seat=false;yy=386;z=1.25}
  if(id==='22.5'&&other){pose='hold';beat=.3+progress(.35,.67)}
  if(id==='9.1'&&other)pose='sleep';
  if(['1.2','9.0','15.0','15.1','8.5','18.4','17.5','1.3','8.3','17.6','20.2','16.1','16.2'].includes(id)){
   prop=(painter,life,beat)=>objectAction({...frame,role,life,beat},'hand');
  }
  if(!crossing&&!(act==='procession'&&other))oval(x,yy,seat?83*z:62*z,11*z,'#2a182d55');
  actor(a,role,x,yy,z,dir,{t,step:walk,joy:joy?.67:0,worry:sad?.95:0,seat,beat,pose,prop,teen,
   lean:sad?.1:other?-.035:.022,talk:talking?lips:0,page:progress(.34,.53)});
 }
 if(right)perform(right,r,-1);
 perform(left,l,1);
 objectAction(frame,'front');
 if(place==='dark')box(0,0,760,444,'#1a25412f');
 if(['home','office','school','flat','shop'].includes(place))halo(690,47,350,'#fff4a53b');
 g.restore();
}
