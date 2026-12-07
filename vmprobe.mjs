import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8811);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.goto('http://localhost:8811/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded',timeout:120000});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
const out=await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(3,1); __T.step(20,1/60);
  const R={};
  const W=window.W||null;
  const cam=(window.__CAM)||(window.camera)||null;
  R.hasW=!!W; R.hasCam=!!cam;
  if(cam){R.camPos=cam.position.toArray().map(v=>+v.toFixed(2));const v=new THREE.Vector3();cam.getWorldDirection(v);R.camDir=v.toArray().map(x=>+x.toFixed(2));R.camFov=cam.fov;R.camParent=cam.parent&&cam.parent.type;}
  if(W&&W.prim){const p=new THREE.Vector3();W.prim.getWorldPosition(p);R.primPos=p.toArray().map(v=>+v.toFixed(2));R.primScale=W.prim.getWorldScale(new THREE.Vector3()).toArray().map(v=>+v.toFixed(3));R.primVisible=W.prim.visible;R.primKids=W.prim.children.length;R.primParentChain=(()=>{let a=W.prim,o=[];while(a&&o.length<6){o.push(a.type+(a.name?':'+a.name:''));a=a.parent}return o.join('<')})();
    const bb=new THREE.Box3().setFromObject(W.prim);R.primBox=[bb.min.toArray().map(v=>+v.toFixed(2)),bb.max.toArray().map(v=>+v.toFixed(2))];
  }
  const pl=window.__P||window.player||null; R.hasP=!!pl; if(pl&&pl.position)R.pPos=pl.position.toArray().map(v=>+v.toFixed(2));
  R.THREEtypeof=typeof THREE;
  return R;
}catch(e){return 'ERR '+e.message}});
console.log('VM '+JSON.stringify(out));
await pg.screenshot({path:'/downloads/vm.png'});
await b.close();srv.close();
