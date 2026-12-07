import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8881, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:180000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915','--js-flags=--max-old-space-size=512']});
const p=await b.newPage(); await p.setViewport({width:412,height:915,deviceScaleFactor:1});
const logs=[]; p.on('console',m=>{ const t=m.text(); if(logs.length<40) logs.push(t.slice(0,90)); });
p.on('pageerror',e=>logs.push('ERR:'+String(e).slice(0,90)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const say=o=>process.stdout.write(JSON.stringify(o)+"\n");
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  say({step:'boot'});
  await p.evaluate(async()=>{ await Promise.race([window.__START_MATCH('map_arena_yard',{mode:'arena',bots:2,lobbySeconds:3,countdown:2}),new Promise(r=>setTimeout(r,40000))]);
    try{ window.__MODES.flowStart(); }catch(e){} });
  say({step:'started'});
  let last='';
  for(let i=0;i<50;i++){
    await sleep(600);
    const s=await p.evaluate(()=>{ const st=window.__MODES.state(); const L=window.__MODES.lobbyState?window.__MODES.lobbyState():null;
      const lo=(window.__LOADOUT&&window.__LOADOUT.state)?window.__LOADOUT.state():null; const dz=(window.__DESC&&window.__DESC.state)?window.__DESC.state():null;
      return { ph:st.phase, left:L?Math.round(L.left):-1, lo:lo?!!lo.open:false, sel:lo?lo.sel:'', dph:dz?dz.phase:'?' }; });
    const k=s.ph+'/'+s.lo+'/'+s.dph;
    if(k!==last){ say({t:i,...s}); last=k; }
    if(s.lo){ try{ await p.screenshot({path:'/downloads/journey-loadout.png'}); say({shot:'loadout'}); }catch(e){} }
    if(s.dph==='plane'||s.ph==='live'){ if(s.dph==='plane'){ try{ await p.screenshot({path:'/downloads/journey-plane.png'}); }catch(e){} say({final:s}); break; } }
  }
}catch(e){ say({err:String(e).slice(0,160)}); }
finally{ say({logs:logs.slice(0,12)}); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
