import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8951, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[flow] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  for(let step=1; step<=5; step++){
    const texts=await p.evaluate(()=>[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent!==null).map(e=>(e.textContent||'').trim()).filter(t=>t&&t.length<24));
    log('step'+step+' buttons='+JSON.stringify(texts.slice(0,18)));
    const inMatch=await p.evaluate(()=>!!(window.__CAM&&window.__CAM()));
    log('step'+step+' cam='+JSON.stringify(await p.evaluate(()=>window.__CAM?window.__CAM():null)));
    if(step===1){ await p.evaluate(()=>{const e=[...document.querySelectorAll('button,[role=button]')].find(x=>(x.textContent||'').trim()==='العب'&&x.offsetParent!==null); if(e)e.click();}); await sleep(2500); continue; }
    // جرّب أي زرار يبدأ الماتش
    const hit=await p.evaluate(()=>{
      const want=['ابدأ','ابدأ المعركة','جاهز','دخول','ابدأ اللعب','تأكيد','موافق'];
      const els=[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent!==null);
      for(const w of want){ const e=els.find(x=>(x.textContent||'').trim()===w); if(e){e.click(); return w;} }
      return null;
    });
    log('step'+step+' clicked='+hit);
    await sleep(3500);
    const cam=await p.evaluate(()=>window.__CAM?window.__CAM():null);
    if(cam){ log('IN MATCH cam='+JSON.stringify(cam)); break; }
  }
  await sleep(4000);
  const info=await p.evaluate(()=>({map:window.__MAPINFO&&window.__MAPINFO(),cam:window.__CAM&&window.__CAM()}));
  log('INFO '+JSON.stringify(info));
  fs.writeFileSync(process.argv[2]||'/downloads/spawn-default.jpg',Buffer.from(await p.screenshot({type:'jpeg',quality:75,encoding:'base64'}),'base64'));
  log('shot ok');
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
