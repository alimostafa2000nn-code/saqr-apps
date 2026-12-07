import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8865, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=640,420']});
const p=await b.newPage(); await p.setViewport({width:640,height:420});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES && window.__START_MATCH',{timeout:60000,polling:300});
await p.evaluate(()=>{window.__MODES.flow(true);});
await new Promise(r=>setTimeout(r,300));
const click=(txt)=>p.evaluate((t)=>{const all=[...document.querySelectorAll('#modes-flow div')];const el=all.find(e=>e.textContent.trim()===t);if(!el)return 'no:'+t;el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return 'ok';},txt);
await click('التالي: اختيار الوضع'); await new Promise(r=>setTimeout(r,200));
await click('كلاسيك'); await new Promise(r=>setTimeout(r,200));
log('minus-btn', await p.evaluate(()=>{const all=[...document.querySelectorAll('#modes-flow div')];const el=all.find(e=>e.textContent.trim()==='−');return el?'found':'missing';}));
for(let i=0;i<15;i++) await click('−');
log('after-minus', JSON.stringify(await p.evaluate(()=>window.__MODES.flowState().bots)));
for(let i=0;i<3;i++) await click('+');
log('after-plus', JSON.stringify(await p.evaluate(()=>window.__MODES.flowState().bots)));
await p.evaluate(()=>{window.__MODES.flow(false); window.__START_MATCH('map_arena_yard',{bots:15,botSide:'both',countdown:1,lobbySeconds:0});});
await new Promise(r=>setTimeout(r,9000));
log('pre', JSON.stringify(await p.evaluate(()=>({phase:window.__MODES.phase(),bots:(window.__BOTS()||[]).length,sq:window.__SQ.squad().length}))));
await p.screenshot({path:'/tmp/hud-live2.jpg',type:'jpeg',quality:70});
log('shot', JSON.stringify(await p.evaluate(()=>({phase:window.__MODES.phase()}))));
log('hud', JSON.stringify(await p.evaluate(()=>{const h=document.getElementById('sq-squad');if(!h)return 'no';return [...h.querySelectorAll('div')].map(e=>({t:e.textContent.trim().slice(0,8),c:e.style.color})).filter(r=>r.t).slice(0,12);})));
log('names', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#modes-names div')].filter(e=>e.style.display==='block').map(e=>({t:e.textContent,c:e.style.color})))));
log('done');
}catch(e){log('FAIL',String(e).slice(0,140));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
