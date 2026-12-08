import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8931, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[shot] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  p.on('console',m=>{const t=m.text(); if(t.indexOf('[world]')>=0||t.indexOf('pbr')>=0) log('CONSOLE '+t.slice(0,200));});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_arena_yard',{bots:0}); });
  log('match'); await sleep(9000);
  const info=await p.evaluate(()=>({map:window.__MAPINFO&&window.__MAPINFO(),cam:window.__CAM&&window.__CAM()}));
  log(JSON.stringify(info));
  const camFound=await p.evaluate(()=>{
    const sc=window.__DBG&&window.__DBG.scene; if(!sc) return 'no-scene';
    let cam=null; sc.traverse(o=>{ if(o.isCamera) cam=o; });
    if(!cam) return 'no-camera-in-scene';
    cam.position.set(0,42,0.01); cam.lookAt(0,0,0); cam.updateMatrixWorld(true);
    const Q=cam.quaternion.clone();
    const orig=cam.updateMatrixWorld.bind(cam);
    cam.updateMatrixWorld=(f)=>{ cam.position.set(0,42,0.01); cam.quaternion.copy(Q); return orig(f); };
    window.__LOCKCAM=cam;
    return 'moved';
  });
  log('cam: '+camFound);
  await sleep(1500);
  try{ fs.writeFileSync('/downloads/arena55-overhead.jpg',Buffer.from(await p.screenshot({type:'jpeg',quality:75,encoding:'base64'}),'base64')); log('shot ok'); }
  catch(e){ log('shot fail '+String(e).slice(0,100)); }
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
