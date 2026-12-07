import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const DIR=process.env.DIR||'/tmp/wwwtest';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join(DIR,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8769);
const steps=JSON.parse(fs.readFileSync(process.argv[2]));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:900,height:560});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://localhost:8769/',{waitUntil:'domcontentloaded',timeout:60000});
for(const s of steps){if(s.sleep)await new Promise(r=>setTimeout(r,s.sleep));if(s.eval)console.log('eval=>',JSON.stringify(await pg.evaluate(s.eval)).slice(0,300));if(s.shot){await pg.screenshot({path:s.shot,timeout:20000}).then(()=>console.log('shot',s.shot)).catch(e=>console.log('SHOTFAIL',s.shot,e.message.slice(0,80)))}}
await b.close();srv.close();
