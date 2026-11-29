// usage: node render/thumb.js A,B,C  -> /home/claude/diik-videos/thumbs/long-demo-<v>.jpg (1280x720, <2 MB)
const React=require('/opt/npm-tools/node_modules/react');
const {renderToStaticMarkup}=require('/opt/npm-tools/node_modules/react-dom/server');
const path=require('path'),fs=require('fs'),cp=require('child_process');
require('/opt/npm-tools/node_modules/esbuild').buildSync({entryPoints:[path.join(__dirname,'Thumb.jsx')],bundle:true,format:'cjs',outfile:'/tmp/thumb.cjs',jsx:'transform',external:['react'],banner:{js:"const React=require('/opt/npm-tools/node_modules/react');"}});
const T=require('/tmp/thumb.cjs').default;
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{const CH=cp.execSync('ls /opt/pw-browsers/chromium-*/chrome-linux64/chrome | head -1').toString().trim();
const br=await chromium.launch({executablePath:CH});const pg=await br.newPage({viewport:{width:1280,height:720}});
const out=path.join(__dirname,'..','thumbs');fs.mkdirSync(out,{recursive:true});
for(const v of (process.argv[2]||'A').split(',')){await pg.setContent('<html><body style="margin:0">'+renderToStaticMarkup(React.createElement(T,{v}))+'</body></html>');await pg.screenshot({path:path.join(out,'long-demo-'+v+'.jpg'),type:'jpeg',quality:90});}
await br.close();console.log('done');})();
