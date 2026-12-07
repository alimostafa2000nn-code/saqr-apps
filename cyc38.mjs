import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8951, root=process.env.DIR||path.resolve('www');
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
await p.evaluate(()=>{window.__START_MATCH('map_arena_yard',{mode:'training',playerCount:4,botCount:1,countdown:0});});
await new Promise(r=>setTimeout(r,7000));
const before = await p.evaluate(()=>{try{return (window.__SQ.state().pings||[]).length;}catch(e){return 'err:'+e.message;}});
const res = await p.evaluate(()=>{
  const mm=document.getElementById('ph-map'); if(!mm) return 'no-mm';
  const r=mm.getBoundingClientRect();
  const out={};
  const cv=mm.querySelector('canvas');
  out.canvas = cv?{w:cv.width,h:cv.height}:null;
  out.rect = {x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};
  mm.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:r.left+r.width*0.35,clientY:r.top+r.height*0.65}));
  try{ const ps=window.__SQ.state().pings||[]; out.pings=ps.length; out.last=ps.length?{x:Math.round(ps[ps.length-1].x),z:Math.round(ps[ps.length-1].z),color:ps[ps.length-1].color}:null; }catch(e){ out.err=String(e.message); }
  return out;
});
log('before', JSON.stringify(before));
log('tap', JSON.stringify(res));
log('fabPos', JSON.stringify(await p.evaluate(()=>{const f=document.getElementById('sq-fab');const fr=document.querySelector('[data-id="fire"]');const g=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};};return {fab:g(f),fire:g(fr)};})));
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
