import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8912, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('['+new Date().toISOString().slice(11,19)+'] '+m+'\n');
const ARGS={map:process.argv[2]||'map_classic_falcon',opt:process.argv[3]?JSON.parse(process.argv[3]):{variant:3,bots:0},out:process.argv[4]||'/downloads/shot.jpg'};
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:+(process.env.VW||915),height:+(process.env.VH||412),hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument((A)=>{try{window.__ARGS=A;}catch(e){} try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}},ARGS);
  p.on('console',m=>{const t=m.text(); if(t.indexOf('[world]')>=0) process.stdout.write('[console] '+t.slice(0,240)+'\n');});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH((window.__ARGS&&window.__ARGS.map)||'map_classic_falcon',(window.__ARGS&&window.__ARGS.opt)||{variant:3,bots:0}); });
  log('match');
  await sleep(6000);
  const st=await p.evaluate(()=>({bots:(window.__BOTS?window.__BOTS():[]).length,cam:window.__CAM?window.__CAM():null,map:window.__MAPINFO?window.__MAPINFO():null,vw:innerWidth,vh:innerHeight}));
  log(JSON.stringify(st));
  fs.writeFileSync(ARGS.out,Buffer.from(await p.screenshot({type:'jpeg',quality:72,encoding:'base64'}),'base64'));
  log('shot ok');
}catch(e){ log('FATAL '+String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
