import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=9002, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const bad=[]; const errs=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:90000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  p.on('response',r=>{ if(r.status()>=400) bad.push(r.status()+' '+r.url()); });
  p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:45000});
  await p.waitForFunction('window.__START_MATCH',{timeout:45000,polling:300});
  await p.evaluate(async()=>{try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{});});
  await sleep(4000);
  const out=await p.evaluate(()=>{
    const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ;
    let P=null; try{P=window.__PLAYER.P;}catch(e){}
    const r={};
    r.canvas=[ren.domElement.width,ren.domElement.height];
    if(P){ const v=new (window.THREE||{}).Vector3?null:null; }
    r.player=P?{x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2)}:null;
    r.cam={x:+cam.position.x.toFixed(2),y:+cam.position.y.toFixed(2),z:+cam.position.z.toFixed(2),fov:cam.fov};
    // project player into camera NDC to see if in frame
    try{
      const T=window.__THREE||window.THREE;
      const v=new T.Vector3(P.x,P.y+1.0,P.z).project(cam);
      r.ndc={x:+v.x.toFixed(2),y:+v.y.toFixed(2),z:+v.z.toFixed(2)};
      r.inFrame = Math.abs(v.x)<1 && Math.abs(v.y)<1 && v.z<1;
      // distance camera->player, and raycast occlusion
      const dir=new T.Vector3().subVectors(new T.Vector3(P.x,P.y+1.0,P.z), cam.position).normalize();
      const rc=new T.Raycaster(cam.position.clone(), dir, 0.1, 200);
      const hits=rc.intersectObjects(ws.children,true).filter(h=>h.distance>0.3);
      r.firstHits=hits.slice(0,3).map(h=>({d:+h.distance.toFixed(2),n:(h.object&&h.object.name)||h.object.type}));
      r.camDist=+cam.position.distanceTo(new T.Vector3(P.x,P.y+1.0,P.z)).toFixed(2);
    }catch(e){ r.projErr=String(e).slice(0,120); }
    return r;
  });
  console.log('JSON', JSON.stringify(out));
}catch(e){ console.log('FATAL',String(e).slice(0,140)); }
finally{ console.log('HTTPBAD', JSON.stringify(bad.slice(0,6)), 'ERRCOUNT', errs.length, JSON.stringify(errs.slice(0,3))); try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
