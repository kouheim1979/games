const pw=require('playwright');
const [,,url,out,w=1240,h=900,full]=process.argv;
(async()=>{const b=await pw.chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log('CON',m.text()));await p.goto(url);await p.waitForTimeout(600);await p.screenshot({path:out,fullPage:!!full});await b.close()})()
