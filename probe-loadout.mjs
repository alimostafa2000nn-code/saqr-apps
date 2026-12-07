import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8879, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const p=await b.newPage(); await p.setViewport({width:412,height:915});
const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const out={};
const heap=()=>p.evaluate(()=>({ js: performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):-1 }));
try{
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'load',timeout:60000});
  await p.waitForFunction('window.__LOADOUT',{timeout:120000,polling:500});
  out.before=await p.evaluate(()=>({ mem: window.__LOADOUT.mem?window.__LOADOUT.mem():null, st: window.__LOADOUT.state?window.__LOADOUT.state():null }));
  out.beforeHeap=await heap();
  out.opened=await p.evaluate(()=>{ try{ window.__LOADOUT.open(); return true; }catch(e){ return 'E:'+String(e).slice(0,80); } });
  await sleep(1500);
  await p.evaluate(()=>{ try{ window.__LOADOUT.pump(5); }catch(e){} });
  out.after=await p.evaluate(()=>({ mem: window.__LOADOUT.mem?window.__LOADOUT.mem():null, st: window.__LOADOUT.state?window.__LOADOUT.state():null }));
  out.afterHeap=await heap();
  out.alive=true;
  try{ await p.screenshot({path:'/downloads/loadout-screen-412x915.png'}); out.shot=true; }catch(e){ out.shotErr=String(e).slice(0,60); }
  out.afterShot=await p.evaluate(()=>({ mem: window.__LOADOUT.mem?window.__LOADOUT.mem():null }));
  // lobbySeconds
  await p.evaluate(()=>{ try{ window.__LOADOUT.close(); }catch(e){} });
  await p.evaluate(async()=>await Promise.race([window.__START_MATCH('map_arena_yard',{mode:'arena',bots:1,lobbySeconds:3}),new Promise(r=>setTimeout(r,40000))]));
  await sleep(3000);
  out.cfgLobby=await p.evaluate(()=>{ try{ return JSON.stringify(window.__MODES.state()).slice(0,400); }catch(e){ return 'E'; } });
  out.flow=await p.evaluate(()=>{ try{ window.__MODES.flowStart(); return JSON.stringify(window.__MODES.lobbyState()); }catch(e){ return 'E:'+String(e).slice(0,60); } });
}catch(e){ out.err=String(e).slice(0,150); }
finally{ out.errs=errs.slice(0,2); console.log(JSON.stringify(out).slice(0,1300)); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
