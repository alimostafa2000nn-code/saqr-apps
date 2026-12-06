import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8782);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8782/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(6000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}))}catch(e){};if(window.__TUT&&__TUT.skip)__TUT.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();});
await sleep(8500);
console.log('INV',await pg.evaluate(()=>{try{
  if(window.__TUT&&__TUT.skip)__TUT.skip();__T.setBots(14,2);__T.step(20,1/60);
  const list=[];__DBG.scene.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh)return;
    if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
    const r=(o.geometry.boundingSphere?o.geometry.boundingSphere.radius:0)*Math.max(o.scale.x,o.scale.y,o.scale.z);
    list.push({r:+r.toFixed(0),g:o.geometry.type,k:(o.userData&&o.userData.kind)||'',m:o.material&&o.material.type,c:o.material&&o.material.color?o.material.color.getHexString():'',vis:o.visible});});
  list.sort((a,b)=>b.r-a.r);
  return JSON.stringify(list.slice(0,10));
}catch(e){return 'ERR '+e.message}}));
console.log('HIDE',await pg.evaluate(()=>{try{
  const hid=[];__DBG.scene.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh)return;
    if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
    const r=(o.geometry.boundingSphere?o.geometry.boundingSphere.radius:0)*Math.max(o.scale.x,o.scale.y,o.scale.z);
    if(r>200){o.visible=false;hid.push(o.geometry.type+':'+((o.userData&&o.userData.kind)||'')+':'+Math.round(r))}});
  __T.step(2,1/60);return JSON.stringify(hid);
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d5_b.png'});
await b.close();srv.close();
