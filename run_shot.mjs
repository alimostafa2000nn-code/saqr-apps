import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=process.env.ROOT||'www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){console.log('404',u);r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8771);
const steps=JSON.parse(fs.readFileSync(process.argv[2]));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:+(process.env.W||740),height:+(process.env.H||360)});
pg.on('console',m=>{const k=m.type();if(k==='error'||k==='warning')console.log('CONSOLE',k,m.text().slice(0,300))});pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
pg.on('requestfailed',r=>console.log('REQFAIL',r.url().slice(0,120),r.failure()&&r.failure().errorText));
await pg.goto('http://localhost:8771/'+(process.env.Q||''),{waitUntil:'domcontentloaded',timeout:120000});
for(const s of steps){if(s.sleep)await new Promise(r=>setTimeout(r,s.sleep));if(s.eval)console.log('eval=>',JSON.stringify(await pg.evaluate(s.eval)));if(s.shot){await pg.screenshot({path:s.shot});console.log('shot',s.shot)}}
await b.close();srv.close();
