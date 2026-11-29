// usage: node render.js configs/<name>.json  (needs CHROME env, audio in ./audio/<name>/)
const React=require('/opt/npm-tools/node_modules/react');
const {renderToStaticMarkup}=require('/opt/npm-tools/node_modules/react-dom/server');
const fs=require('fs'),path=require('path'),cp=require('child_process');
require('/opt/npm-tools/node_modules/esbuild').buildSync({entryPoints:[path.join(__dirname,'Generic.jsx')],bundle:true,format:'cjs',outfile:'/tmp/g.cjs',jsx:'transform',external:['react'],banner:{js:"const React=require('/opt/npm-tools/node_modules/react');"}});
const G=require('/tmp/g.cjs').default;
const cfg=JSON.parse(fs.readFileSync(process.argv[2]));
const name=cfg.name,C=cfg.C,DUR=cfg.duration,FPS=30;
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const fd='/tmp/frames_'+name;fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd,{recursive:true});
(async()=>{
const CH=process.env.CHROME||require('child_process').execSync('ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome | head -1').toString().trim();
const br=await chromium.launch({executablePath:CH});
const pg=await br.newPage({viewport:{width:1080,height:1920}});
if(process.env.PREVIEW){ // PREVIEW="2,8,14" -> /tmp/preview_<name>_<t>.jpg then exit (cheap layout check)
 for(const tt of process.env.PREVIEW.split(',').map(Number)){
  const html=renderToStaticMarkup(React.createElement(G,{time:tt,width:1080,height:1920,C}));
  await pg.setContent('<html><body style="margin:0">'+html+'</body></html>');
  await pg.screenshot({path:'/tmp/preview_'+name+'_'+tt+'.jpg',type:'jpeg',quality:80,clip:{x:0,y:0,width:1080,height:1920}});
 }
 await br.close();console.log('previews written to /tmp/preview_'+name+'_*.jpg');return;
}
for(let i=0;i<FPS*DUR;i++){
 const html=renderToStaticMarkup(React.createElement(G,{time:i/FPS,width:1080,height:1920,C}));
 await pg.setContent('<html><body style="margin:0">'+html+'</body></html>');
 await pg.screenshot({path:fd+'/f'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92});
}
await br.close();
const REPO=path.join(__dirname,'..');
const A=process.env.AUDIO||path.join(REPO,'audio',cfg.audioDir||name);
const MUSIC=[path.join(A,'music.mp3'),path.join(REPO,'audio','music.mp3')].find(p=>fs.existsSync(p));
const out=path.join(__dirname,'..','videos',name+'.mp4');
fs.mkdirSync(path.dirname(out),{recursive:true});
const ins=cfg.clips.map(c=>['-i',path.join(A,c.file)]).flat();
const m=cfg.clips.length+1;
const f=cfg.clips.map((c,i)=>'['+(i+1)+']adelay='+Math.round(c.at*1000)+'|'+Math.round(c.at*1000)+'[a'+i+']').join(';');
const labels=cfg.clips.map((c,i)=>'[a'+i+']').join('');
let fc,inputs=['-framerate',String(FPS),'-i',fd+'/f%04d.jpg',...ins];
if(MUSIC){inputs.push('-i',MUSIC);fc=f+';'+labels+'amix=inputs='+cfg.clips.length+':normalize=0[v];['+m+']atrim=0:'+DUR+',volume=0.09,afade=t=out:st='+(DUR-1.2)+':d=1.2[m];[v][m]amix=inputs=2:normalize=0,atrim=0:'+DUR+'[aout]';}
else{console.log('WARNING: no music file, rendering voice only');fc=f+';'+labels+'amix=inputs='+cfg.clips.length+':normalize=0,atrim=0:'+DUR+'[aout]';}
cp.execFileSync('ffmpeg',['-loglevel','error','-y',...inputs,'-filter_complex',fc,'-map','0:v','-map','[aout]','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-preset','veryfast','-c:a','aac','-b:a','160k','-t',String(DUR),out]);
console.log('wrote',out);
})();
