const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/video.html');await p.waitForSelector('body[data-done]',{timeout:120000});
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
fs.mkdirSync('frames',{recursive:true});const t0=Date.now();
const N=await p.evaluate(()=>window.N);
for(let f=0;f<N;f++){ if(only&&!only.includes(f))continue;
  const d=await p.evaluate(f=>{renderFrame(f);return document.getElementById('v').toDataURL('image/png');},f);
  fs.writeFileSync(`frames/f${String(f).padStart(4,'0')}.png`,Buffer.from(d.split(',')[1],'base64'));}
console.log('ms',Date.now()-t0);await b.close();})();
