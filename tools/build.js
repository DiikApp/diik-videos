#!/usr/bin/env node
// usage: node tools/build.js scripts/<name>.json
// Reads a script (narration text per scene + on-screen config with narration-synced text), measures the
// narration clips in audio/<name>/{hook,mech,stat,action,cta}.mp3 and writes render/configs/<name>.json
// with clip start times, scene boundaries, duration, and text delays resolved.
// In any line/delay field, a STRING is a "say phrase": a snippet of that scene's narration. The text appears
// when the narrator reaches that phrase (position in the narration, punctuation-weighted).
const fs=require('fs'),path=require('path'),cp=require('child_process');
const REPO=path.join(__dirname,'..');
const sp=process.argv[2]; if(!sp){console.error('usage: node tools/build.js scripts/<name>.json');process.exit(1);}
const S=JSON.parse(fs.readFileSync(sp));
const name=S.name, SC=['hook','mech','stat','action','cta'];
const dir=path.join(REPO,'audio',name);
const dur=SC.map(k=>parseFloat(cp.execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path.join(dir,k+'.mp3')]).toString()));
const GAP=0.41, LEAD=0.2;
const at=[],b=[];let t=LEAD;
SC.forEach((k,i)=>{at.push(+t.toFixed(2));b.push(i===0?0:+(t-LEAD).toFixed(2));t+=dur[i]+GAP;});
const total=+(at[4]+dur[4]+0.15).toFixed(2);b.push(total);
const W=s=>{let w=0;for(const ch of s)w+= /[.?!]/.test(ch)?9:/[,:;—-]/.test(ch)?4:1;return w;};
function delay(scene,phrase){
  const n=S.narration[SC[scene]];const lo=n.toLowerCase(),ph=phrase.toLowerCase();
  const idx=lo.indexOf(ph);
  if(idx<0){throw new Error('say phrase not found in '+SC[scene]+' narration: "'+phrase+'"');}
  const frac=W(n.slice(0,idx))/W(n);
  const d=LEAD+frac*dur[scene]-0.12;   // relative to scene boundary b[scene]
  const len=b[scene+1]-b[scene];
  return +Math.max(0.1,Math.min(d,len-0.9)).toFixed(2);
}
const r=(scene,v)=>typeof v==='string'?delay(scene,v):v;
const C=JSON.parse(JSON.stringify(S.C));C.b=b;
if(S.stageLabel)C.stage=S.stageLabel;
const lines=(scene,arr)=>(arr||[]).map(a=>{a=a.slice();a[3]=r(scene,a[3]);return a;});
C.h=lines(0,C.h);C.m=lines(1,C.m);C.s=lines(2,C.s);C.sa=lines(2,C.sa);C.a=lines(3,C.a);C.c=lines(4,C.c);
if(C.vd!==undefined)C.vd=r(1,C.vd);
if(C.brk!==undefined&&C.brk<90)C.brk=r(1,C.brk);
C.nd=r(2,C.nd);C.bd=r(2,C.bd);C.fd=r(2,C.fd);
C.p=(C.p||[]).map(p=>[p[0],r(3,p[1])]);
C.bd2=r(4,C.bd2);C.fd2=r(4,C.fd2);
const cfg={name,duration:total,audioDir:name,clips:SC.map((k,i)=>({file:k+'.mp3',at:at[i]})),C};
const out=path.join(REPO,'render','configs',name+'.json');
fs.writeFileSync(out,JSON.stringify(cfg,null,1));
console.log('wrote',out,'duration',total,'clips',at.join(','),'scene lens',b.slice(1).map((x,i)=>+(x-b[i]).toFixed(2)).join(','));
if(total>59)console.log('WARNING: video longer than 59s');
if(total<20||total>38)console.log('NOTE: target length is 25-33s; consider tightening narration');
