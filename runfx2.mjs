import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const DIR=process.env.DIR||'/tmp/wwwtest';
const T0=Date.now();const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join(DIR,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8769);
const steps=JSON.parse(fs.readFileSync(process.argv[2]));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:900,height:560});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
pg.on('pageerror',e=>log('ERR',e.message.slice(0,160)));
pg.on('error',e=>log('PAGECRASH',e.message.slice(0,160)));
pg.on('requestfailed',r=>log('REQFAIL',r.url().slice(-40)));
log('goto');
await pg.goto('http://localhost:8769/',{waitUntil:'domcontentloaded',timeout:60000});
log('loaded');
for(const s of steps){
  if(s.wait){try{await pg.waitForFunction(s.wait,{timeout:s.timeout||90000});log('wait ok')}catch(e){log('WAITFAIL',e.message.slice(0,90))}}
  if(s.sleep){await new Promise(r=>setTimeout(r,s.sleep));log('slept',s.sleep)}
  if(s.eval){try{console.log('eval=>',JSON.stringify(await pg.evaluate(s.eval)).slice(0,400))}catch(e){log('EVALFAIL',e.message.slice(0,120))}}
  if(s.shot){await pg.screenshot({path:s.shot,timeout:20000}).then(()=>log('shot',s.shot)).catch(e=>log('SHOTFAIL',s.shot,e.message.slice(0,80)))}
}
log('done');await b.close();srv.close();process.exit(0);
