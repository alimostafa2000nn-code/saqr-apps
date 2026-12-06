import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8792);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:1200,height:540});
const errs=[];pg.on('pageerror',e=>errs.push(e.message.slice(0,140)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,140))});
await pg.goto('http://localhost:8792/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(5500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:0}));localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}))}catch(e){};});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(6000);
await pg.evaluate(()=>{try{if(window.__TUT&&__TUT.skip)__TUT.skip();if(window.__FR&&__FR.skip)__FR.skip();__MENU.setPlayer({name:'علي'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
console.log('STATE',await pg.evaluate(()=>{try{
  if(window.__TUT&&__TUT.skip)__TUT.skip();
  const d=document.getElementById('tut');if(d){d.classList.remove('on');d.style.display='none'}
  try{__LIGHT.setTimeOfDay(12)}catch(e){}
  __T.setBots(6,1);
  __T.step(40,1/60);
  window.__SHADOWOFF=()=>{let n=0;__DBG.scene.traverse(o=>{if(o.isLight&&o.castShadow){o.castShadow=false;n++}});return n};
  return JSON.stringify({chars:window.__CHARS||null,vars:window.__CHARVARS||null,pm:window.__PM?__PM():null});
}catch(e){return 'ERR '+e.message}}));
await sleep(1200);
console.log('SHADOWOFF',await pg.evaluate(()=>{try{const n=__SHADOWOFF();__T.step(3,1/60);return n}catch(e){return 'ERR '+e.message}}));
await sleep(500);
await pg.screenshot({path:'/downloads/char_noshadow.png'});
console.log('ERR',JSON.stringify(errs.slice(0,5)));
await b.close();srv.close();
