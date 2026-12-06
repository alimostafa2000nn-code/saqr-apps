import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8806);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8806/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
console.log('DUMP',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  __T.setBots(3,1); __T.step(20,1/60);
  const out=[]; window.__PM3=[];
  __DBG.scene.traverse(o=>{ if(!(o.isMesh||o.isSkinnedMesh)) return; const m=o.material; if(!m||Array.isArray(m)) return;
    const nm=(m.name||'').toLowerCase();
    if(['skin','face','shirt','jacket','pants','boots','gloves','vest','strap','pouch','cap','beard','team','white','iris','pupil','buckle'].indexOf(nm)<0) return;
    window.__PM3.push(m);
    const g=o.geometry; const ca=g&&g.attributes&&g.attributes.color;
    out.push({n:nm,mt:m.metalness,rg:m.roughness,env:m.envMapIntensity,map:!!m.map,cs:m.map?m.map.colorSpace:'',w:m.map&&m.map.image?m.map.image.width:0,vc:!!m.vertexColors,col0:!!ca,em:m.emissive?m.emissive.getHexString():'',rs:o.receiveShadow,cs2:m.color?m.color.getHexString():''});
  });
  return JSON.stringify({sceneEnv:!!__DBG.scene.environment,n:out.length,mats:out});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_a.png'});
console.log('STRIP',await pg.evaluate(()=>{try{
  window.__PM3.forEach(m=>{ m.map=null; m.normalMap=null; m.roughnessMap=null; m.aoMap=null; m.metalness=0; m.roughness=0.8; m.color.setHex(0xffffff); m.needsUpdate=true; });
  __T.step(3,1/60); return window.__PM3.length;
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_b.png'});
await b.close();srv.close();
