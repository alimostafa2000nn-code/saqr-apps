import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv = http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(8860);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
try{
const pg = await b.newPage();
const errs=[]; pg.on('pageerror', e=>errs.push(String(e).slice(0,120)));
await pg.setViewport({width:915,height:412,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));}catch(e){}});
await pg.goto('http://localhost:8860/?touch',{waitUntil:'domcontentloaded',timeout:60000});
await pg.waitForFunction("document.title==='ready'",{timeout:60000});
const out = await pg.evaluate(()=>{
  const M=window.__MENU||{};
  return {hasSetCfg:typeof M.setCfg==='function', hasPlayer:typeof M.player==='function', hasState:typeof M.state==='function',
          hasStart:typeof M.startMatch==='function', keys:Object.keys(M).length};
});
console.log('BOOT', JSON.stringify(out), 'ERRS', JSON.stringify(errs.slice(0,2)));
} finally { await b.close(); srv.close(); }
