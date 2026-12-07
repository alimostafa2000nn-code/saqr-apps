import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8921, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=640,420']});
const p=await b.newPage(); await p.setViewport({width:640,height:420});
p.on('pageerror',e=>log('PAGEERR',String(e).slice(0,120)));
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES',{timeout:60000,polling:300});
log('lobby', JSON.stringify(await p.evaluate(()=>{window.__MODES.lobby();return window.__MODES.lobby3dState();})));
await new Promise(r=>setTimeout(r,9000));
log('state', JSON.stringify(await p.evaluate(()=>window.__MODES.lobby3dState())));
log('real', JSON.stringify(await p.evaluate(()=>{const f=window.__MODES.__lobbyFigs?window.__MODES.__lobbyFigs():null;return f;})));
log('scene', JSON.stringify(await p.evaluate(()=>{const s=window.__T&&window.__T.scene?1:0;return s;})));
log('names-dom', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#modes-lobby3d div')].map(e=>({t:e.textContent.trim().slice(0,12),l:e.style.left,tp:e.style.top,c:e.style.color})).filter(x=>x.t).slice(0,8))));
await p.screenshot({path:'/tmp/lobby-v6.jpg',type:'jpeg',quality:75});
log('shot');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
