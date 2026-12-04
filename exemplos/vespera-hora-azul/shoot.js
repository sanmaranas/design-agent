const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1440}});
p.on('console',m=>console.log('console',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/slides.html');await p.waitForSelector('body[data-done]',{timeout:120000});
for(let i=1;i<=5;i++){await p.locator('#s'+i).screenshot({path:`out/Carrossel_Previa_0${i}.png`});}
await b.close();})();
