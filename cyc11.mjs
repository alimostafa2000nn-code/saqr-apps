import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8849, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES && window.__START_MATCH',{timeout:120000,polling:500});
const click=(txt)=>p.evaluate((t)=>{
  const all=[...document.querySelectorAll('div')];
  const el=all.find(e=>e.textContent.trim()===t) || all.find(e=>e.textContent.trim().startsWith(t));
  if(!el) return 'no:'+t;
  el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
  return 'ok:'+t;
},txt);
log(await p.evaluate(()=>{window.__MODES.flow(true);return 'opened';}));
await new Promise(r=>setTimeout(r,800));
log(await click('التالي: اختيار الوضع'));
await new Promise(r=>setTimeout(r,500));
log(await click('كلاسيك'));
await new Promise(r=>setTimeout(r,400));
log('FLOW after classic', JSON.stringify(await p.evaluate(()=>{const f=window.__MODES.flow();return {mode:f.mode,bots:f.bots,step:f.step};})));
log(await click('التالي: البدء'));
await new Promise(r=>setTimeout(r,600));
log(await click('ابدأ الماتش'));
await new Promise(r=>setTimeout(r,12000));
log('LIVE', JSON.stringify(await p.evaluate(()=>({cfg:window.__MODES.config(), bots:(window.__BOTS()||[]).length, ft:window.__FT&&window.__FT(), calls:window.__CALLS&&window.__CALLS()}))));
await p.evaluate(()=>{try{window.__MODES.buildMarks();window.__MODES.tickMarks();}catch(e){}});
await new Promise(r=>setTimeout(r,1200));
await p.screenshot({path:'/tmp/colors-live.png'});
log('marks', JSON.stringify(await p.evaluate(()=>({m:window.__MODES.marksState(),n:window.__MODES.namesState()}))));
await p.evaluate(()=>{try{window.__MODES.tickMarks();}catch(e){}});
await new Promise(r=>setTimeout(r,800));
await p.screenshot({path:'/tmp/colors-live2.png'});
log('colors', JSON.stringify(await p.evaluate(()=>{
  const els=[...document.querySelectorAll('#modes-names div')].filter(e=>e.style.display==='block');
  return {names:els.map(e=>({t:e.textContent,c:e.style.color}))};
})));
log('hud', JSON.stringify(await p.evaluate(()=>{
  const rows=[...document.querySelectorAll('#squad-hud div,#squad-hud span')].slice(0,20).map(e=>({t:e.textContent.trim().slice(0,14),c:e.style.color}));
  return rows.filter(r=>r.t);
})));
}catch(e){log('FAIL',String(e).slice(0,200));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,600)); log('closed'); process.exit(0);}
