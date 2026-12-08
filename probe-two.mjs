import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8997, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1300,780']});
try{
  const p=await b.newPage(); await p.setViewport({width:1280,height:720,hasTouch:true,isMobile:true});
  p.on('response',r=>{ if(r.status()===404) console.log('404:',r.url()); });
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:85000,polling:300});
  await p.evaluate(async()=>{try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{});});
  await sleep(5000);
  const MODE=process.argv[2]||'near';
  const out=await p.evaluate((MODE)=>{
    const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ, P=window.__PLAYER.P;
    if(!ws||!ren||!cam) return {err:'no gl'};
    for (const el of [...document.body.children]) if (el.tagName!=='CANVAS') el.style.display='none';
    try{ window.__PAUSED=true; }catch(e){}
    try{ window.__LIGHT.setTimeOfDay(13.5); }catch(e){}
    cam.aspect=1280/720; cam.near=0.1; cam.far=900;
    cam.fov=MODE==='near'?60:55; cam.updateProjectionMatrix();
    if(MODE==='near'){ cam.position.set(P.x+6.5,1.7,P.z+6.5); cam.lookAt(P.x-4,1.4,P.z-6); }
    else { cam.position.set(P.x+26,26,P.z+34); cam.lookAt(P.x-2,2,P.z-8); }
    cam.updateMatrixWorld(true); ren.render(ws,cam);
    const d=ren.domElement.toDataURL('image/jpeg',0.86);
    return {len:d.length, d:d};
  });
  if(out.d){ fs.writeFileSync('/downloads/shot-'+MODE+'.jpg', Buffer.from(out.d.split(',')[1],'base64')); console.log('OK',MODE,out.len); }
  else console.log('ERR', JSON.stringify(out).slice(0,200));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
