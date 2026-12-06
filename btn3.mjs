import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8789);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:740,height:360});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,160)));
await pg.goto('http://localhost:8789/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5200);
console.log(await pg.evaluate(()=>{try{
  try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}))}catch(e){}
  if(window.__TUT&&__TUT.skip)__TUT.skip();
  const d=document.getElementById('tut'); if(d){d.classList.remove('on');d.style.display='none';}
  __SET.open();
  const d2=document.getElementById('tut'); if(d2){d2.classList.remove('on');d2.style.display='none';}
  const btns=[...document.querySelectorAll('#mset button')];
  const lb=btns.find(x=>x.textContent.indexOf('حرّك')>=0);
  if(!lb)return 'not found';
  lb.scrollIntoView({block:'center'});
  return 'scrolled';
}catch(e){return 'ERR '+e.message}}));
await sleep(400);
await pg.screenshot({path:'/downloads/btn_small.png'});
await b.close();srv.close();
