import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8937, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,560']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
p.on('pageerror',e=>log('PAGEERR',String(e).slice(0,150)));
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES',{timeout:60000,polling:300});
await p.evaluate(()=>{window.__MODES.lobby();});
await new Promise(r=>setTimeout(r,3000));
log('lobbyBtns', JSON.stringify(await p.evaluate(()=>{
  const box=document.getElementById('modes-lobby3d');
  const acts=[...box.querySelectorAll('div')].filter(d=>['إضافة صديق','دعوة للفريق','أحمر','أخضر'].includes(d.textContent.trim()));
  return acts.map(d=>({t:d.textContent.trim(),h:Math.round(d.getBoundingClientRect().height)}));
})));
await p.screenshot({path:'/tmp/lobby-real.jpg',type:'jpeg',quality:82});
log('rects', JSON.stringify(await p.evaluate(()=>{
  const box=document.getElementById('modes-lobby3d');
  const find=(t)=>[...box.querySelectorAll('div')].find(d=>d.textContent.trim()===t);
  const r=(e)=>{if(!e)return null;const b=e.getBoundingClientRect();return {t:e.textContent.trim().slice(0,12),top:Math.round(b.top),bottom:Math.round(b.bottom),h:Math.round(b.height)};};
  return {chips:[r(find('أحمر')),r(find('أخضر'))],acts:[r(find('إضافة صديق')),r(find('دعوة للفريق'))],start:r(find('START')),panelTop:Math.round(box.querySelector('[data-team-rows]').getBoundingClientRect().top)};
})));
log('shots');
}catch(e){log('FAIL',String(e).slice(0,200));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
