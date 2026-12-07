import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8919, root='/tmp/wwwtest';
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.glb':'model/gltf-binary','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:60000,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--window-size=440,440']});
const p=await b.newPage(); await p.setViewport({width:400,height:400});
p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,140)));
await p.goto(`http://127.0.0.1:${PORT}/mm104.html`,{waitUntil:'domcontentloaded',timeout:30000});
await p.waitForFunction('window.__draw104',{timeout:20000,polling:200});
console.log('stats', JSON.stringify(await p.evaluate(()=>window.__draw104(360))));
await new Promise(r=>setTimeout(r,300));
await p.screenshot({path:'/tmp/minimap104b.png'});
console.log('shot');
}catch(e){console.log('FAIL',String(e).slice(0,140));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,200)); process.exit(0);}
