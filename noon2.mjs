import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8795);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8795/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(3500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(14000);
for (const h of [12]) {
  const r = await pg.evaluate((hh)=>{try{
    if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
    __LIGHT.setTimeOfDay(hh); __T.step(30,1/60);
    const dbg=__LIGHT.debug?__LIGHT.debug():{};
    const P=__T.P; const mats=[];
    __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh) return; const v=new o.position.constructor(); o.getWorldPosition(v);
      if(Math.hypot(v.x-P.x,v.z-P.z)<5 && o.material){ const m=o.material; mats.push({n:m.name||'',col:m.color?m.color.getHexString():'',map:!!m.map}); } });
    return JSON.stringify({h:hh,dbg:dbg,sunEl:dbg.sunEl,sunPos:dbg.sunPos,hour:dbg.hour,vars:window.__CHARVARS||null,mats:mats.slice(0,20)});
  }catch(e){return 'ERR '+e.message}}, h);
console.log('TOD', r);
  await pg.screenshot({path:'/downloads/noon_'+h+'.png'});
}
await b.close();srv.close();
