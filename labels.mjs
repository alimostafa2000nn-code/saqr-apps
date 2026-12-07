import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8891);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:760,height:400});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','low');}catch(e){}});
await pg.goto('http://localhost:8891/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();const d=document.getElementById('tut');if(d){d.classList.remove('on');d.style.display='none'}if(window.__FR)__FR.skip();if(window.__MENU){__MENU.setPlayer({name:'علي'});__MENU.startMatch();}}catch(e){}});
await sleep(8000);
const r=await pg.evaluate(()=>{try{
  if(window.__TUT)__TUT.skip();
  const wanted=['النظر','التعمير','تبديل','الحركة','النار'];
  const out=[];
  document.querySelectorAll('*').forEach(el=>{
    if(el.children.length) return;
    const t=(el.textContent||'').trim();
    if(!t||t.length>24) return;
    if(wanted.some(w=>t.indexOf(w)>=0)){
      const cs=getComputedStyle(el);
      const rect=el.getBoundingClientRect();
      out.push({t, tag:el.tagName, cls:el.className, disp:cs.display, vis:cs.visibility, op:cs.opacity, w:Math.round(rect.width), h:Math.round(rect.height), x:Math.round(rect.x), y:Math.round(rect.y)});
    }
  });
  return {n:out.length, out:out.slice(0,12), tut:window.__TUT?Object.keys(window.__TUT):null};
}catch(e){return {err:e.message}}});
console.log('LABELS',JSON.stringify(r));
await b.close();srv.close();
