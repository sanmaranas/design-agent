const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('C',m.text()));
await p.goto('file://'+__dirname+'/'+(process.env.PG||'v2.html'));await p.waitForSelector('body[data-done]',{timeout:180000});
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;const dir=process.argv[3]||'frames2';
fs.mkdirSync(dir,{recursive:true});const t0=Date.now();const N=await p.evaluate(()=>window.N);
for(let f=0;f<N;f++){if(only&&!only.includes(f))continue;
 const d=await p.evaluate(f=>{renderFrame(f);return document.getElementById('out').toDataURL('image/jpeg',.96);},f);
 fs.writeFileSync(`${dir}/f${String(f).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
console.log('ms',Date.now()-t0);await b.close();})();
