import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9012, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{});}catch(e){} });
  console.log('STARTED'); await sleep(3500);
  for (const [name, camFn] of [
    ['a', "cam.position.set(P.x+3.6,2.15,P.z-3.6); cam.lookAt(P.x,1.25,P.z);"],
    ['b', "cam.position.set(P.x-3.6,2.15,P.z+3.6); cam.lookAt(P.x,1.25,P.z);"],
    ['c', "cam.position.set(P.x-3.0,1.75,P.z-3.0); cam.lookAt(P.x,1.25,P.z);"],
    ['wide', "cam.position.set(P.x+34,30,P.z+40); cam.lookAt(P.x,0.6,P.z);"]
  ]){
    const d=await p.evaluate((camSrc)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
      const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
      try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
      cam.aspect=1280/720; cam.fov=62; cam.updateProjectionMatrix();
      eval(camSrc); cam.updateMatrixWorld(true);
      ren.render(ws,cam); res(ren.domElement.toDataURL('image/jpeg',0.86));
    }catch(e){ res('ERR:'+String(e).slice(0,80)); } }); }), camFn);
    if(typeof d==='string'&&d.startsWith('data:')){ fs.writeFileSync('/downloads/shot-'+name+'.jpg',Buffer.from(d.split(',')[1],'base64')); console.log('OK',name,d.length); }
    else console.log('NO',name,String(d).slice(0,90));
  }
}catch(e){ console.log('FATAL',String(e).slice(0,120)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
