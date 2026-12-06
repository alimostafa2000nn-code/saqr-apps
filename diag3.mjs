import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8780);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
await pg.goto('http://localhost:8780/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(6000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}))}catch(e){};if(window.__TUT&&__TUT.skip)__TUT.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();});
await sleep(8500);
// 1) مسح كل InstancedMesh: مصفوفات مش منتهية أو بمقياس شاذ
console.log('SCAN',await pg.evaluate(()=>{try{
  if(window.__TUT&&__TUT.skip)__TUT.skip();
  __T.setBots(14,2);__T.step(30,1/60);
  const bad=[];let n=0;
  __DBG.scene.traverse(o=>{ if(!o.isInstancedMesh) return; n++;
    const m=new (o.matrixWorld.constructor)(); const s=new (o.matrixWorld.constructor)();
    for(let i=0;i<o.count;i++){ o.getMatrixAt(i,m);
      const e=m.elements; const sc=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])];
      const pos=[e[12],e[13],e[14]];
      if(!sc.every(Number.isFinite)||!pos.every(Number.isFinite)||sc.some(v=>v>60||v<1e-4)||pos.some(v=>Math.abs(v)>2000))
        bad.push({geo:o.geometry.type,i,maxS:+Math.max(...sc).toFixed(2),minS:+Math.min(...sc).toFixed(3),pos:pos.map(v=>+v.toFixed(1))});
    }});
  return JSON.stringify({instanced:n,bad:bad.slice(0,8),badN:bad.length});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_a.png'});
// 2) اخفِ طبقة الأرض/البيئة
console.log('GROUND',await pg.evaluate(()=>{try{
  const hid=[]; __DBG.scene.traverse(o=>{ if(o.isMesh&&o.userData&&(o.userData.ground||o.userData.env||o.userData.envart)){o.visible=false;hid.push(o.geometry.type+':'+(o.userData.kind||''))} });
  __T.step(2,1/60); return JSON.stringify({hidden:hid.length,kinds:hid.slice(0,6)});
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_b.png'});
// 3) ظلال مطفية
console.log('SHADOW',await pg.evaluate(()=>{try{
  __DBG.scene.traverse(o=>{ if(o.isMesh)o.visible=true; if(o.isLight)o.castShadow=false; });
  __T.step(2,1/60); return 'shadows off';
}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_c.png'});
// 4) بوست مطفّي
console.log('POST',await pg.evaluate(()=>{try{__VP({post:false});__T.step(2,1/60);return JSON.stringify(__FT())}catch(e){return 'ERR '+e.message}}));
await pg.screenshot({path:'/downloads/d3_d.png'});
await b.close();srv.close();
