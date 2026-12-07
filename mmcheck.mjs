import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8917, root='/tmp/wwwtest';
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:60000,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--window-size=440,440']});
const p=await b.newPage(); await p.setViewport({width:400,height:400});
p.on('pageerror',e=>log('PAGEERR',String(e).slice(0,160)));
await p.goto(`http://127.0.0.1:${PORT}/mm.html`,{waitUntil:'domcontentloaded',timeout:30000});
await p.waitForFunction('window.__draw',{timeout:20000,polling:200});
log('stats', JSON.stringify(await p.evaluate(()=>window.__draw(360))));
await new Promise(r=>setTimeout(r,300));
await p.screenshot({path:'/tmp/minimap3.png'});
log('shot');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,200)); process.exit(0);}
