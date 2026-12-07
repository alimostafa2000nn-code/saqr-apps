import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8955, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,560']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
p.on('pageerror',e=>log('PAGEERR',String(e).slice(0,120)));
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES && window.__START_MATCH',{timeout:60000,polling:300});
await p.evaluate(()=>{window.__START_MATCH('map_arena_yard',{mode:'training',playerCount:2,botCount:1,countdown:3});});
const g=()=>p.evaluate(()=>{const gg=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};};
  return {phase:window.__MODES.phase(), fab:gg(document.getElementById('sq-fab')), fire:gg(document.querySelector('[data-id="fire"]')), jump:gg(document.querySelector('[data-id="jump"]')), mm:gg(document.getElementById('ph-map'))};});
await new Promise(r=>setTimeout(r,4000));
log('right', JSON.stringify(await g()));
log('ping0', JSON.stringify(await p.evaluate(()=>{try{return (window.__SQ.state().pings||[]).length;}catch(e){return 'e:'+e.message;}})));
const tap = await p.evaluate(()=>{
  const mm=document.getElementById('ph-map'); if(!mm) return 'no-mm';
  const r=mm.getBoundingClientRect();
  mm.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:r.left+r.width*0.35,clientY:r.top+r.height*0.65}));
  try{ const ps=window.__SQ.state().pings||[]; return {n:ps.length, last:ps.length?{x:Math.round(ps[ps.length-1].x),z:Math.round(ps[ps.length-1].z)}:null, cfg:window.__SQ.cfg()}; }catch(e){ return 'e2:'+e.message; }
});
log('tap', JSON.stringify(tap));
await new Promise(r=>setTimeout(r,600));
await p.screenshot({path:'/tmp/hud-live2.jpg',type:'jpeg',quality:80});
log('shot1');
await p.evaluate(()=>{try{document.documentElement.classList.add('lefty');}catch(e){}});
await new Promise(r=>setTimeout(r,1600));
log('lefty', JSON.stringify(await g()));
await p.screenshot({path:'/tmp/hud-lefty2.jpg',type:'jpeg',quality:80});
log('shot2');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
