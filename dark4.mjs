import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8795);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.goto('http://localhost:8795/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(5500);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
console.log('LIGHTS',await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip(); const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none'}
  try{__LIGHT.setTimeOfDay(12)}catch(e){}
  __T.setBots(6,1); __T.step(40,1/60);
  const out=[]; __DBG.scene.traverse(o=>{ if(o.isLight) out.push({t:o.type,i:o.intensity,mask:o.layers.mask,col:o.color?o.color.getHexString():'',pos:[Math.round(o.position.x),Math.round(o.position.y),Math.round(o.position.z)]}); });
  const R=__DBG.renderer||window.__RENDERER; 
  return JSON.stringify({lights:out,env:!!__DBG.scene.environment,tone:R?R.toneMapping:null,exp:R?R.toneMappingExposure:null});
}catch(e){return 'ERR '+e.message}}));
console.log('NEAR',await pg.evaluate(()=>{try{
  const P=__T.P; const out=[];
  __DBG.scene.traverse(o=>{ if(!o.isMesh&&!o.isSkinnedMesh) return;
    const v=new o.position.constructor(); o.getWorldPosition(v);
    const d2=Math.hypot(v.x-P.x, v.z-P.z);
    if(d2<5){ const m=o.material||{}; out.push({n:(o.name||'').slice(0,18),ty:o.type,sk:!!o.isSkinnedMesh,layer:o.layers.mask,vis:o.visible,m:m.type||'',col:m.color?m.color.getHexString():'',map:!!m.map,d:+d2.toFixed(1)}); } });
  return JSON.stringify(out.slice(0,14));
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_e.png'});
console.log('MAPS',await pg.evaluate(()=>{try{
  const P=__T.P; const out=[]; window.__PM=[];
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh) return;
    const v=new o.position.constructor(); o.getWorldPosition(v);
    if(Math.hypot(v.x-P.x,v.z-P.z)<5 && o.material){ const m=o.material; window.__PM.push(m);
      const t=m.map;
      out.push({n:o.name,map:!!t,src:t&&t.image?(t.image.currentSrc||t.image.src||'').split('/').pop():'',cs:t?t.colorSpace:'',rep:t?[t.repeat.x,t.repeat.y]:null,off:t?[t.offset.x,t.offset.y]:null,ch:t?t.channel:null,wh:t&&t.image?[t.image.width,t.image.height]:null,flip:t?t.flipY:null}); } });
  return JSON.stringify(out);
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_h.png'});
console.log('WHITETEX',await pg.evaluate(()=>{try{
  const P=__T.P; let n=0;
  __DBG.scene.traverse(o=>{ if(!o.isSkinnedMesh) return;
    const v=new o.position.constructor(); o.getWorldPosition(v);
    if(Math.hypot(v.x-P.x,v.z-P.z)<5 && o.material){ const m=o.material;
      const c=document.createElement('canvas'); c.width=c.height=8; const g=c.getContext('2d');
      g.fillStyle='#c8c8c8'; g.fillRect(0,0,8,8);
      const T=m.map.constructor; const t=new T(c); t.colorSpace=m.map.colorSpace; t.needsUpdate=true;
      m.map=t; m.needsUpdate=true; n++; } });
  __T.step(2,1/60); return n;
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/dark_i.png'});
await b.close();srv.close();
