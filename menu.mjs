import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const [PORT,TAG]=process.argv.slice(2);
const T0=Date.now();const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1)+'s',...a);
process.on('unhandledRejection',e=>{console.log('REJECT',(e&&e.message||'').slice(0,150));});
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(+PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:915,height:412,isMobile:true,hasTouch:true});
pg.on('pageerror',e=>log('PAGEERR',e.message.slice(0,100)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:120000});
log('loaded');
await sleep(4000);
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'علي'});}catch(e){}});
await sleep(1200);log('menu ready');
const shot=n=>pg.screenshot({path:`/downloads/${TAG}-${n}.png`});
const clickText=txt=>pg.evaluate(t=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s=getComputedStyle(el);return r.width>4&&r.height>4&&s.display!=='none'&&s.visibility!=='hidden';};
  const el=[...document.querySelectorAll('#mm .b, #mm button, button, [role=button]')].filter(vis).find(e=>(e.textContent||'').trim()===t);
  if(!el)return 'noel'; el.click(); return 'ok';
},txt);
const clickSel=sel=>pg.evaluate(s=>{
  const vis=el=>{const r=el.getBoundingClientRect();const s2=getComputedStyle(el);return r.width>4&&r.height>4&&s2.display!=='none'&&s2.visibility!=='hidden'&&+s2.opacity>0.05;};
  const el=[...document.querySelectorAll(s)].filter(vis)[0];
  if(!el)return 'noX'; el.click(); return 'clicked';
},sel);
const vis=sel=>pg.evaluate(s=>{const vis=el=>{const r=el.getBoundingClientRect();const s2=getComputedStyle(el);return r.width>4&&r.height>4&&s2.display!=='none'&&s2.visibility!=='hidden'&&+s2.opacity>0.05;};return [...document.querySelectorAll(s)].filter(vis).length;},sel);

await shot('lobby');log('lobby shot', await vis('#mm'));
// الشخصيات
log('open chars', await clickText('الشخصيات'));await sleep(900);
log('chars X', await vis('#mcs .x'));await shot('chars');
log('close chars', await clickSel('#mcs .x'));await sleep(700);
log('chars after', await vis('#mcs'));
// الجديد في النسخة
log('open news', await clickText('الجديد في النسخة'));await sleep(900);
log('news X', await vis('#mm .xclose'));await shot('news');
log('close news', await clickSel('#mm .xclose'));await sleep(700);
log('news after', await vis('#mm .xclose'));
await b.close();srv.close();
