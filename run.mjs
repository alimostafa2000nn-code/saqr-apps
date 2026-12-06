import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8766);
const steps=JSON.parse(fs.readFileSync(process.argv[2]));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:+(process.env.W||1280),height:+(process.env.H||640)});
pg.on('console',m=>{const k=m.type();if(k==='error'||k==='warning')console.log('CONSOLE',k,m.text().slice(0,220))});pg.on('pageerror',e=>console.log('ERR',e.message));await pg.goto('http://localhost:8766/'+(process.env.Q||''));
for(const s of steps){if(s.sleep)await new Promise(r=>setTimeout(r,s.sleep));if(s.eval)console.log('eval=>',JSON.stringify(await pg.evaluate(s.eval)));if(s.shot){await pg.screenshot({path:s.shot});console.log('shot',s.shot)}}
await b.close();srv.close();
