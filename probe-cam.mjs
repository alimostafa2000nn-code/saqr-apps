import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8891, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:0,level:1}); });
  await sleep(3500);
  const r=await p.evaluate(()=>{
    const cam=window.__CAM(), pm=window.__PM(), P=window.__PLAYER.P;
    const boxes=window.__DBG.boxes;
    const cp={x:cam.x,y:cam.y,z:cam.z};
    const inside=(bb,x,z,y)=>{ const c=Math.cos(bb.r||0),s=Math.sin(bb.r||0); const px=x-bb.x,pz=z-bb.z;
      const ox=px*c-pz*s, oz=px*s+pz*c; return Math.abs(ox)<=(bb.w||1)/2 && Math.abs(oz)<=(bb.d||1)/2 && y>=0 && y<=(bb.h||3); };
    const camInside=[]; const near=[];
    for(const bb of boxes){ if(inside(bb,cp.x,cp.z,cp.y)) camInside.push({x:+bb.x.toFixed(1),z:+bb.z.toFixed(1),k:bb.k||'',w:bb.w,d:bb.d,h:bb.h,r:bb.r||0});
      const d=Math.hypot(bb.x-cp.x,bb.z-cp.z); if(d<5) near.push({d:+d.toFixed(2),x:+bb.x.toFixed(1),z:+bb.z.toFixed(1),w:bb.w,d2:bb.d,h:bb.h,k:bb.k||''}); }
    // هل نقطة اللاعب نفسها جوّه صندوق؟
    const pInside=boxes.filter(bb=>inside(bb,P.x,P.z,P.y-1.7+1.0)).map(bb=>({x:+bb.x.toFixed(1),z:+bb.z.toFixed(1),k:bb.k||''}));
    // المسافة من الراس للكاميرا بالـ٣ محاور
    const headY=P.y-1.7+1.55;
    return {P:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),z:+P.z.toFixed(2),yaw:+P.yaw.toFixed(2),pitch:+P.pitch.toFixed(2),dead:!!P.dead},
      cam, camMinusHeadY:+(cam.y-headY).toFixed(2), camDist3:+(Math.hypot(cam.x-P.x,cam.y-headY,cam.z-P.z)).toFixed(2),
      view:window.__VIEW.get(), pm, boxesTotal:boxes.length,
      camInside:camInside.slice(0,5), near:near.sort((a,b)=>a.d-b.d).slice(0,5), pInside,
      occHeadToCam: window.__CAMOCC(P.x,headY,P.z,cam.x,cam.y,cam.z)};
  });
  const shot=await p.screenshot({encoding:'base64'});
  fs.writeFileSync('/tmp/cam.png',Buffer.from(shot,'base64'));
  console.log(JSON.stringify({r, errors:errs.slice(0,3), errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
