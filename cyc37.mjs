import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8949, root=process.env.DIR||path.resolve('www');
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
await p.waitForFunction('window.__MODES',{timeout:60000,polling:300});
const click=(t)=>p.evaluate((txt)=>{const all=[...document.querySelectorAll('div')];const el=all.find(e=>e.textContent.trim()===txt);if(!el)return 'no';el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return 'ok';},t);
await p.evaluate(()=>{window.__START_MATCH ? window.__START_MATCH("map_arena_yard",{mode:"training",playerCount:4,botCount:1,countdown:0}) : window.__MODES.flow(true);});
await new Promise(r=>setTimeout(r,4000));
log("started","direct");
await new Promise(r=>setTimeout(r,800));
log("phase1", await p.evaluate(()=>window.__MODES.phase()));
await new Promise(r=>setTimeout(r,9000));
log('state', JSON.stringify(await p.evaluate(()=>({phase:window.__MODES.phase(), fab:!!document.getElementById('sq-fab'), mm:!!document.getElementById('ph-map')}))));
log('rects', JSON.stringify(await p.evaluate(()=>{
  const g=(id)=>{const e=document.getElementById(id);if(!e)return null;const r=e.getBoundingClientRect();return {t:e.textContent.trim().slice(0,8),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};};
  const f=document.querySelector('[data-id="fire"]'); const fr=f?f.getBoundingClientRect():null;
  return {fab:g('sq-fab'), mm:g('ph-map'), fire:fr?{x:Math.round(fr.left),y:Math.round(fr.top),w:Math.round(fr.width),h:Math.round(fr.height)}:null};
})));
log('hideover', await p.evaluate(()=>{
  let n=0;
  for(const e of [...document.querySelectorAll('div')]){
    if(e.textContent.trim()==='تعادل'){ let q=e; for(let i=0;i<8&&q;i++){ const st=getComputedStyle(q); if(st.position==='fixed'){ q.style.display='none'; n++; break; } q=q.parentElement; } }
  }
  return n;
}));
await new Promise(r=>setTimeout(r,500));
await p.screenshot({path:'/tmp/hud-fab6.jpg',type:'jpeg',quality:80});
await p.evaluate(()=>{const e=document.getElementById('sq-fab'); if(e) e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));});
await new Promise(r=>setTimeout(r,600));
log('menu', JSON.stringify(await p.evaluate(()=>{const m=document.getElementById('sq-fab-menu');if(!m)return null;const r=m.getBoundingClientRect();return {shown:getComputedStyle(m).display, kids:[...m.children].map(c=>({t:c.textContent.trim(),w:Math.round(c.getBoundingClientRect().width),h:Math.round(c.getBoundingClientRect().height)})), x:Math.round(r.left), y:Math.round(r.top)};})));
await p.screenshot({path:'/tmp/hud-fab-open4.jpg',type:'jpeg',quality:80});
log('shots');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
