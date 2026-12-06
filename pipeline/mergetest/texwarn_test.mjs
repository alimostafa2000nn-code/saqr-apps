import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='/tmp/harness', PORT=8792;
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{const ext=path.extname(p);const mt={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.glb':'model/gltf-binary','.png':'image/png','.json':'application/json'}[ext]||'application/octet-stream';if(e){r.writeHead(404);r.end('nf')}else{r.writeHead(200,{'Content-Type':mt});r.end(d)}})}).listen(PORT);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const pg=await b.newPage();
const bad=[];
pg.on('response',r=>{ if(r.status()>=400) bad.push('HTTP'+r.status()+' '+r.url()); });
pg.on('requestfailed',r=>bad.push('REQFAIL '+r.url()));
pg.on('pageerror',e=>bad.push('PAGEERR '+e.message));
pg.on('console',m=>{ if(m.type()!=='log') bad.push('CONSOLE-'+m.type()+' '+m.text()); });
let info={}, logs=[];
try{
  await pg.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'load'});
  await pg.waitForFunction('window.__done===true',{timeout:15000});
  info=await pg.evaluate(()=>window.__info);
  logs=await pg.evaluate(()=>window.__logs||[]);
}catch(e){ info={error:String(e.message).slice(0,200)}; }
await b.close(); srv.close();
const tex=bad.filter(l=>/texture|Couldn't load|GLTFLoader|\.png/i.test(l));
console.log('--- '+(process.argv[2]||''));
console.log('info:', JSON.stringify(info));
console.log('bad events:', bad.length, '| texture-related:', tex.length);
for (const l of bad.slice(0,30)) console.log('   ', l.slice(0,160));
for (const l of logs.slice(0,5)) console.log('  LOG', l.slice(0,160));
process.exit(0);
