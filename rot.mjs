import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(8861);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage();
const errs=[]; pg.on('pageerror', e=>errs.push(String(e).slice(0,120)));
await pg.setViewport({width:412,height:915,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));}catch(e){}});
await pg.goto('http://localhost:8861/?touch',{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForFunction("window.__START_MATCH",{timeout:60000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:2});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,12000));
const out = await pg.evaluate(()=>{
  const d=document.getElementById('rot-lock');
  return {vw:innerWidth,vh:innerHeight,inmatch:document.body.classList.contains('inmatch'),rot: d? getComputedStyle(d).display : 'missing'};
});
console.log('ROT', JSON.stringify(out), 'ERRS', JSON.stringify(errs.slice(0,2)));
await pg.screenshot({path:'/downloads/rot.png'});
} finally { await b.close(); srv.close(); }
