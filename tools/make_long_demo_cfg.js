// Builds render/configs/long-demo-ed-treatments.json from the narration clips in audio/long-demo/s1..s4.mp3
const fs=require('fs'),cp=require('child_process'),path=require('path');
const REPO=path.join(__dirname,'..');
const narr=[
"It's two in the morning, and you've just typed \"erectile dysfunction\" into a search bar. You're not alone.",
"The American Urological Association estimates that as many as 150 million men worldwide live with it. And most of what you'll find online is either a sales pitch or a scare story.",
"So here's the clear version: every treatment, in the order doctors usually work through them. And the first step isn't a pill. It's the step almost everyone skips.",
"Step one is not a treatment. It's a check-up. A doctor will usually check your blood pressure, ask about your medicines, and may order blood tests for things like cholesterol, blood sugar and testosterone."
];
const dur=[1,2,3,4].map(i=>parseFloat(cp.execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path.join(REPO,'audio/long-demo/s'+i+'.mp3')]).toString()));
const GAP=0.5,LEAD=0.4;
const at=[];let t=LEAD;dur.forEach(d=>{at.push(+t.toFixed(2));t+=d+GAP;});
const total=+(at[3]+dur[3]+0.9).toFixed(2);
const b=[0,at[1]-0.3,at[2]-0.3,at[3]-0.3,total].map(x=>+x.toFixed(2));
const chunk=(sn)=>{ if(sn.length<=72) return [sn]; const parts=sn.split(/(?<=[,:]) /); const out=[]; parts.forEach(p=>{ if(out.length && (out[out.length-1].length<30 || p.length<24)) out[out.length-1]+=' '+p; else out.push(p); }); return out; };
const caps=narr.map(n=>n.match(/[^.!?]+[.!?]+"?/g).map(s=>s.trim()).flatMap(chunk));
const cfg={name:'long-demo-ed-treatments',audioDir:'long-demo',duration:total,clips:['s1','s2','s3','s4'].map((k,i)=>({file:k+'.mp3',at:at[i]})),C:{b,at,dur,narr,caps}};
fs.mkdirSync(path.join(REPO,'render/configs'),{recursive:true});
fs.writeFileSync(path.join(REPO,'render/configs/long-demo-ed-treatments.json'),JSON.stringify(cfg,null,1));
console.log('duration',total,'at',at.join(','),'b',b.join(','));
