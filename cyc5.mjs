import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8837, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try {
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100))); p.on('error',e=>errs.push('CRASH '+String(e).slice(0,100)));
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
log('hook ready');
await p.evaluate(m=>window.__START_MATCH(m,{bots:4,botSide:'vs'}),'map_arena_yard');
await new Promise(r=>setTimeout(r,6000));
log('SHOOT', JSON.stringify(await p.evaluate(()=>{let n=0;for(let i=0;i<6;i++){try{window.__T.shoot();n++}catch(e){}}return n})));
await new Promise(r=>setTimeout(r,1000));
log('KILL', JSON.stringify(await p.evaluate(()=>{const rows=(window.__MODES.scoreboard()||[]).filter(r=>!r.human);let n=0;for(const r of rows){try{window.__MODES.reportKill('player',r.id,{head:true});n++}catch(e){}}return {foes:rows.length,killed:n}})));
await new Promise(r=>setTimeout(r,1800));
log('RESULT', JSON.stringify(await p.evaluate(()=>({txt:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,700)}))));
await p.screenshot({path:'/downloads/result-real.png'});
log('errs', JSON.stringify(errs.slice(0,3)));
} catch(e){ log('FAIL', String(e).slice(0,120)); }
finally { try{ await b.close(); }catch(e){} srv.close(); await new Promise(r=>setTimeout(r,800)); log('closed'); process.exit(0); }
