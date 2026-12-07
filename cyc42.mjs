import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8961, root=process.env.DIR||path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(PORT,r));
const T0=Date.now(); const log=(...a)=>console.log('['+((Date.now()-T0)/1000).toFixed(1)+'s]',...a);
let b;
try{
b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,560']});
const p=await b.newPage(); await p.setViewport({width:900,height:560});
p.on('pageerror',e=>log('PAGEERR',String(e).slice(0,140)));
p.on('console',m=>{const t=m.text(); if(/error|Error|fail/i.test(t)) log('CONS',t.slice(0,120));});
await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:'ص',color:'#d8b45a'}));}catch(e){}});
await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForFunction('window.__MODES && window.__START_MATCH',{timeout:60000,polling:300});
log('sm', JSON.stringify(await p.evaluate(()=>window.__START_MATCH('map_arena_yard',{mode:'training',players:2,bots:1,countdown:0}))));
await new Promise(r=>setTimeout(r,400));
await p.evaluate(()=>{try{window.__MODES.start({mode:'training',playerCount:2,botCount:1,botSide:'vs',countdown:0,host:true});}catch(e){}});
await new Promise(r=>setTimeout(r,3500));
log('live', JSON.stringify(await p.evaluate(()=>{const gg=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};};
  return {phase:window.__MODES.phase(), fab:gg(document.getElementById('sq-fab')), fire:gg(document.querySelector('.ph-a-fire')), fabv:document.getElementById('sq-fab')?document.getElementById('sq-fab').style.bottom:null, tc:!!document.getElementById('tc')};})));
await p.screenshot({path:'/tmp/hud-live5.jpg',type:'jpeg',quality:80});
log('shot');
}catch(e){log('FAIL',String(e).slice(0,160));}
finally{try{await b.close()}catch(e){} srv.close(); await new Promise(r=>setTimeout(r,300)); process.exit(0);}
