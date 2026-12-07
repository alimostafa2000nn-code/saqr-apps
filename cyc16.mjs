import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8859, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES && window.__START_MATCH',{timeout:60000,polling:300});
await p.evaluate(()=>{window.__START_MATCH('map_arena_yard',{bots:15,botSide:'both',countdown:1,lobbySeconds:0,timeMinutes:15});});
await new Promise(r=>setTimeout(r,7000));
log('LIVE', JSON.stringify(await p.evaluate(()=>({bots:(window.__BOTS()||[]).length,sq:window.__SQ?window.__SQ.squad().length:-1,phase:window.__MODES.phase()}))));
await p.evaluate(()=>{try{window.__MODES.tickMarks();}catch(e){}});
await new Promise(r=>setTimeout(r,700));
await p.screenshot({path:'/tmp/hud-play.png'});
log('shot1');
log('names', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('#modes-names div')].filter(e=>e.style.display==='block').map(e=>({t:e.textContent,c:e.style.color})))));
log('hud', JSON.stringify(await p.evaluate(()=>{const h=document.getElementById('sq-squad');if(!h)return 'no';return [...h.querySelectorAll('div')].map(e=>({t:e.textContent.trim().slice(0,8),c:e.style.color})).filter(r=>r.t).slice(0,14);})));
log('done');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,400)); process.exit(0);}
