// usage: node render/render_long.js render/configs/<name>.json   (1920x1080, 30fps)
// PREVIEW="2,10,25" writes /tmp/preview_<name>_<t>.jpg and exits.
const React=require('/opt/npm-tools/node_modules/react');
const {renderToStaticMarkup}=require('/opt/npm-tools/node_modules/react-dom/server');
const fs=require('fs'),path=require('path'),cp=require('child_process');
require('/opt/npm-tools/node_modules/esbuild').buildSync({entryPoints:[path.join(__dirname,'Long.jsx')],bundle:true,format:'cjs',outfile:'/tmp/long.cjs',jsx:'transform',external:['react'],banner:{js:"const React=require('/opt/npm-tools/node_modules/react');"}});
const G=require('/tmp/long.cjs').default;
const cfg=JSON.parse(fs.readFileSync(process.argv[2]));
const name=cfg.name,C=cfg.C,DUR=cfg.duration,FPS=30,Wd=1920,Ht=1080;
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
const fd='/tmp/frames_'+name;fs.rmSync(fd,{recursive:true,force:true});fs.mkdirSync(fd,{recursive:true});
(async()=>{
const CH=process.env.CHROME||cp.execSync('ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome | head -1').toString().trim();
const br=await chromium.launch({executablePath:CH});
const pg=await br.newPage({viewport:{width:Wd,height:Ht}});
const shot=async(tt,p,q)=>{const html=renderToStaticMarkup(React.createElement(G,{time:tt,width:Wd,height:Ht,C}));await pg.setContent('<html><body style="margin:0">'+html+'</body></html>');await pg.screenshot({path:p,type:'jpeg',quality:q});};
if(process.env.PREVIEW){for(const tt of process.env.PREVIEW.split(',').map(Number))await shot(tt,'/tmp/preview_'+name+'_'+tt+'.jpg',82);await br.close();console.log('previews written');return;}
for(let i=0;i<FPS*DUR;i++)await shot(i/FPS,fd+'/f'+String(i).padStart(5,'0')+'.jpg',90);
await br.close();
const REPO=path.join(__dirname,'..');
const A=path.join(REPO,'audio',cfg.audioDir||name);
const MUSIC=path.join(REPO,'audio','music.mp3');
const out=path.join(REPO,'videos',name+'.mp4');
fs.mkdirSync(path.dirname(out),{recursive:true});
const ins=cfg.clips.map(c=>['-i',path.join(A,c.file)]).flat();
const m=cfg.clips.length+1;
const f=cfg.clips.map((c,i)=>'['+(i+1)+']adelay='+Math.round(c.at*1000)+'|'+Math.round(c.at*1000)+'[a'+i+']').join(';');
const labels=cfg.clips.map((c,i)=>'[a'+i+']').join('');
const inputs=['-framerate',String(FPS),'-i',fd+'/f%05d.jpg',...ins,'-stream_loop','-1','-i',MUSIC];
const fc=f+';'+labels+'amix=inputs='+cfg.clips.length+':normalize=0[v];['+m+']atrim=0:'+DUR+',volume=0.09,afade=t=out:st='+(DUR-1.2)+':d=1.2[m];[v][m]amix=inputs=2:normalize=0,atrim=0:'+DUR+'[aout]';
cp.execFileSync('ffmpeg',['-loglevel','error','-y',...inputs,'-filter_complex',fc,'-map','0:v','-map','[aout]','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-preset','veryfast','-c:a','aac','-b:a','160k','-t',String(DUR),out]);
console.log('wrote',out);
})();
