import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8971, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[lobby] '+m+'\n');
const MODE=process.argv[2]||'char';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=600,820']});
try{
  const p=await b.newPage();
  await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:85000});
  await p.waitForFunction('window.__START_MATCH',{timeout:85000,polling:250}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{}); });
  await sleep(3000);
  await p.setViewport(MODE==='char'?{width:700,height:980,hasTouch:true,isMobile:true}:{width:960,height:540,hasTouch:true,isMobile:true});
  await sleep(2500);
  const r=await p.evaluate((MODE)=>{
    const out={};
    for (const el of [...document.body.children]) if (el.tagName!=='CANVAS') el.style.display='none';
    document.documentElement.style.background='transparent'; document.body.style.background='transparent';
    const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ;
    out.has={ws:!!ws,ren:!!ren,cam:!!cam};
    if(!ws||!ren||!cam) return out;
    try{ window.__LIGHT && window.__LIGHT.setTimeOfDay(MODE==='char'?16.2:17.55); }catch(e){}
    try{ window.__PAUSED = true; }catch(e){}
    let pm=null;
    ws.traverse(o=>{ if(!pm && o.userData && o.userData.rig) pm=o; });
    if(!pm) ws.traverse(o=>{ if(!pm && o.isSkinnedMesh) pm=o; });
    if(!pm) return {...out, err:'no model'};
    // حدود الموديل بحساب يدوي
    const bb={minY:1e9,maxY:-1e9,minX:1e9,maxX:-1e9,minZ:1e9,maxZ:-1e9};
    pm.updateWorldMatrix(true,true);
    pm.traverse(o=>{ if(!o.isMesh||!o.geometry) return; const g=o.geometry; if(!g.attributes||!g.attributes.position) return;
      const pos=g.attributes.position; o.updateWorldMatrix(true,false);
      for(let i=0;i<pos.count;i+=7){ const v={x:pos.getX(i),y:pos.getY(i),z:pos.getZ(i)}; const e=o.matrixWorld.elements;
        const wx=e[0]*v.x+e[4]*v.y+e[8]*v.z+e[12], wy=e[1]*v.x+e[5]*v.y+e[9]*v.z+e[13], wz=e[2]*v.x+e[6]*v.y+e[10]*v.z+e[14];
        if(wy<bb.minY)bb.minY=wy; if(wy>bb.maxY)bb.maxY=wy; if(wx<bb.minX)bb.minX=wx; if(wx>bb.maxX)bb.maxX=wx; if(wz<bb.minZ)bb.minZ=wz; if(wz>bb.maxZ)bb.maxZ=wz; }
    });
    const cx=(bb.minX+bb.maxX)/2, cz=(bb.minZ+bb.maxZ)/2, cy=(bb.minY+bb.maxY)/2, h=bb.maxY-bb.minY;
    out.bb={cx:+cx.toFixed(2),cy:+cy.toFixed(2),cz:+cz.toFixed(2),h:+h.toFixed(2)};
    if(MODE==='char'){
      try{ ren.setClearColor(0x00ff00,1); }catch(e){}
      // كاميرا ٣/٤ أمام الشخصية
      const dist=Math.max(1.9,h*1.15), ang=0.62;
      cam.fov=32; cam.near=0.05; cam.far=200; cam.updateProjectionMatrix();
      cam.position.set(cx+Math.sin(ang)*dist, cy+h*0.10, cz+Math.cos(ang)*dist);
      cam.lookAt(cx, cy, cz);
      cam.updateMatrixWorld(true);
    } else {
      try{ ren.setClearColor(0x9fb0c4,1); }catch(e){}
      cam.fov=55; cam.near=0.1; cam.far=900; cam.updateProjectionMatrix();
      // زاوية منخفضة على مباني المستودع
      cam.position.set(cx+18, 1.4, cz+26);
      cam.lookAt(cx-4, 5.5, cz-6);
      cam.updateMatrixWorld(true);
    }
    ren.render(ws, cam);
    out.done=1;
    return out;
  }, MODE);
  log(JSON.stringify(r));
  await sleep(400);
  const file=MODE==='char'?'/downloads/lobby-char-raw.png':'/downloads/lobby-bg-raw.png';
  fs.writeFileSync(file, await p.screenshot(MODE==='char'?{type:'png',omitBackground:true}:{type:'png'}));
  log('shot '+file);
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
