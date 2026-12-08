import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8941, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[spawn] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  // المسار الحقيقي: دوس زرار «ابدأ» في المنيو
  const clicked=await p.evaluate(()=>{
    const els=[...document.querySelectorAll('button,[role=button],.btn,div,span')];
    const t=els.find(e=>{const s=(e.textContent||'').trim(); return (s==='العب'||s==='ابدأ'||s==='ابدأ اللعب') && e.offsetParent!==null;});
    if(t){t.click(); return (t.textContent||'').trim();} return null;
  });
  log('clicked='+clicked);
  await sleep(4000);
  const st=await p.evaluate(()=>({started:!!(window.__MAPINFO&&window.__MAPINFO()),map:window.__MAPINFO&&window.__MAPINFO(),cam:window.__CAM&&window.__CAM()}));
  log('after-click '+JSON.stringify(st));
  if(!st.started){ await p.evaluate(async()=>{try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{bots:0});}); log('fallback __START_MATCH'); }
  await sleep(6000);
  const info=await p.evaluate(()=>({map:window.__MAPINFO&&window.__MAPINFO(),cam:window.__CAM&&window.__CAM(),url:location.search}));
  log('INFO '+JSON.stringify(info));
  fs.writeFileSync(process.argv[2]||'/downloads/spawn-default.jpg',Buffer.from(await p.screenshot({type:'jpeg',quality:75,encoding:'base64'}),'base64'));
  log('shot ok');
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
