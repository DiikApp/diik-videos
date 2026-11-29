// node tools/make_long_cfg.js <name> <clips.json> <audioDir> "<scene,scene,...>"  -> render/configs/<name>.json
const fs=require('fs'),cp=require('child_process'),path=require('path');
const REPO=path.join(__dirname,'..');
const [name,clipsFile,audioDir,scenesArg]=process.argv.slice(2);
const clips=JSON.parse(fs.readFileSync(path.join(REPO,clipsFile)));
const scenes=scenesArg.split(',');
if(scenes.length!==clips.length) throw new Error('scene/clip count mismatch');
const dur=clips.map(c=>parseFloat(cp.execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path.join(REPO,'audio',audioDir,c.id+'.mp3')]).toString()));
const GAP=0.5,LEAD=0.4;const at=[];let t=LEAD;dur.forEach(d=>{at.push(+t.toFixed(2));t+=d+GAP;});
const N=clips.length,total=+(at[N-1]+dur[N-1]+1.2).toFixed(2);
const b=[0,...at.slice(1).map(x=>+(x-0.3).toFixed(2)),total];
const chunk=(sn)=>{ if(sn.length<=72) return [sn]; const parts=sn.split(/(?<=[,:]) /); const out=[]; parts.forEach(p=>{ if(out.length && (out[out.length-1].length<30 || p.length<24)) out[out.length-1]+=' '+p; else out.push(p); }); return out; };
const narr=clips.map(c=>c.text);
const caps=narr.map(n=>n.match(/[^.!?]+[.!?]+"?/g).map(s=>s.trim()).flatMap(chunk));
const cfg={name,audioDir,duration:total,clips:clips.map((c,i)=>({file:c.id+'.mp3',at:at[i]})),C:{b,at,dur,narr,caps,scenes}};
fs.mkdirSync(path.join(REPO,'render/configs'),{recursive:true});
fs.writeFileSync(path.join(REPO,'render/configs/'+name+'.json'),JSON.stringify(cfg,null,1));
console.log('duration',total,'min',(total/60).toFixed(2));
console.log('b',b.join(','));
