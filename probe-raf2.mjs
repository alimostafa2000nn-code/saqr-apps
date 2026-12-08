import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9011, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
const shot=(p)=>p.evaluate(()=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
  const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
  const out={};
  const grab=(mode)=>{ const W=ren.domElement.width,H=ren.domElement.height;
    cam.aspect=W/H; cam.fov=mode==='near'?62:58; cam.updateProjectionMatrix();
    if(mode==='near'){ cam.position.set(P.x+4.2,2.55,P.z+4.2); cam.lookAt(P.x,1.30,P.z); }
    else { cam.position.set(P.x+30,26,P.z+34); cam.lookAt(P.x,0.8,P.z); }
    cam.updateMatrixWorld(true); ren.render(ws,cam);
    const T=window.THREE||window.__THREE; let ndc=null;
    try{ const v=new T.Vector3(P.x,P.y+1.0,P.z).project(cam); ndc={x:+v.x.toFixed(2),y:+v.y.toFixed(2),z:+v.z.toFixed(2)}; }catch(e){}
    return {d:ren.domElement.toDataURL('image/jpeg',0.86), ndc, W, H};
  };
  out.near=grab('near'); out.wide=grab('wide');
  out.p={x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2)};
  res(out); }catch(e){ res({err:String(e).slice(0,120)}); } }); }));
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{});}catch(e){} });
  console.log('STARTED'); await sleep(3500);
  const o=await shot(p);
  if(o.err){ console.log('ERR',o.err); }
  else {
    for(const k of ['near','wide']) fs.writeFileSync('/downloads/shot-'+k+'.jpg', Buffer.from(o[k].d.split(',')[1],'base64'));
    console.log('OK', o.near.W+'x'+o.near.H, 'player', JSON.stringify(o.p), 'ndcNear', JSON.stringify(o.near.ndc), 'ndcWide', JSON.stringify(o.wide.ndc));
  }
  // attempt 1280x720
  const big=await p.evaluate(()=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
    const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
    try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false); cam.aspect=1280/720; cam.fov=62; cam.updateProjectionMatrix();
    cam.position.set(P.x+4.2,2.55,P.z+4.2); cam.lookAt(P.x,1.30,P.z); cam.updateMatrixWorld(true);
    ren.render(ws,cam); res(ren.domElement.toDataURL('image/jpeg',0.86));
  }catch(e){ res('ERR:'+String(e).slice(0,80)); } }); }));
  if(typeof big==='string'&&big.startsWith('data:')){ fs.writeFileSync('/downloads/shot-near-1280.jpg',Buffer.from(big.split(',')[1],'base64')); console.log('BIG OK',big.length); }
  else console.log('BIG NO',String(big).slice(0,100));
}catch(e){ console.log('FATAL',String(e).slice(0,120)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
