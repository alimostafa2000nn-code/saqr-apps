import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8899);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();await pg.setViewport({width:1000,height:560});
pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,140)));
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":9}');localStorage.setItem('maydan_tutorial_v1','{"done":true}');localStorage.setItem('maydan_gfx','mid');}catch(e){}});
await pg.goto('http://localhost:8899/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(9000);
await pg.screenshot({path:'/downloads/menu.png'});
console.log('MENU',JSON.stringify(await pg.evaluate(()=>{try{return {hasMenu:!!window.__MENU,keys:window.__MENU?Object.keys(window.__MENU):[]}}catch(e){return {err:e.message}}})));
await pg.evaluate(()=>{try{if(window.__TUT)__TUT.skip();if(window.__FR)__FR.skip();__MENU.setPlayer({name:'P'});__MENU.startMatch();}catch(e){}});
await sleep(9000);
const r=await pg.evaluate(()=>{try{ const titles=['\u0627\u0644\u0646\u0638\u0631','\u0627\u0644\u062a\u0639\u0645\u064a\u0631','\u062a\u0628\u062f\u064a\u0644\u0020\u0627\u0644\u0633\u0644\u0627\u062d','\u0627\u0644\u062d\u0631\u0643\u0629','\u0627\u0644\u0646\u0627\u0631','\u0627\u0644\u062a\u0635\u0648\u064a\u0628','\u0627\u0644\u0642\u0639\u0648\u062f','\u0627\u0644\u062e\u0631\u064a\u0637\u0629\u0020\u0627\u0644\u0645\u0635\u063a\u0631\u0629','\u0627\u0644\u0642\u0641\u0632','\u0627\u0644\u0633\u0644\u0627\u062d'];
  if(window.__TUT)__TUT.skip();
  let hidden=0;
  document.querySelectorAll('div,span,p,b').forEach(el=>{
    const t=(el.textContent||'').trim();
    if(t && t.length<=18 && titles.some(w=>t===w || t.indexOf(w)===0)){ el.style.display='none'; hidden++; }
  });
  __T.setBots(3,2); __T.step(40,1/60);
  return {hidden};
}catch(e){return {err:e.message}}}, '\u0627\u0644\u0646\u0638\u0631','\u0627\u0644\u062a\u0639\u0645\u064a\u0631','\u062a\u0628\u062f\u064a\u0644\u0020\u0627\u0644\u0633\u0644\u0627\u062d','\u0627\u0644\u062d\u0631\u0643\u0629','\u0627\u0644\u0646\u0627\u0631','\u0627\u0644\u062a\u0635\u0648\u064a\u0628','\u0627\u0644\u0642\u0639\u0648\u062f','\u0627\u0644\u0644\u0648\u062a','\u0627\u0644\u062e\u0631\u064a\u0637\u0629\u0020\u0627\u0644\u0645\u0635\u063a\u0631\u0629','\u0627\u0644\u0642\u0641\u0632');
console.log('CLEAN',JSON.stringify(r));
await sleep(800);
await pg.screenshot({path:'/downloads/final.png'});
await b.close();srv.close();
