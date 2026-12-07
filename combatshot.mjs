import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='/tmp/md';
const MIME={'.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.html':'text/html; charset=utf-8','.glb':'model/gltf-binary','.png':'image/png'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p;
  if(u.includes('/assets/'))p=path.join(ROOT,'www',u.slice(u.indexOf('/assets/')));
  else p=path.join(ROOT,u);
  if(u.endsWith('/src/data.js')||u.endsWith('/src/strings.js'))p='/tmp/md/data-stub.js';
  fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return}
    r.writeHead(200,{'content-type':MIME[path.extname(p)]||'text/plain'});r.end(d)})}).listen(8815);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:412,height:915,deviceScaleFactor:3});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
await pg.goto('http://localhost:8815/harness/combat.html',{waitUntil:'load'});
await new Promise(r=>setTimeout(r,2200));
console.log('LOG',JSON.stringify(await pg.evaluate(()=>window.__LOG)));
console.log('DMGNODES',await pg.evaluate(()=>window.__HIT()));
await new Promise(r=>setTimeout(r,120));
await pg.screenshot({path:'/downloads/combat_paths.png'});
await b.close();srv.close();
