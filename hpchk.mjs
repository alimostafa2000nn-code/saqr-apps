import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||9071), TAG=process.argv[5]||'hpchk';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const pg=await b.newPage();
await pg.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await pg.waitForFunction("window.__START_MATCH && window.__LI",{timeout:90000});
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,14000));
for(let i=0;i<26;i++){const ok=await pg.evaluate(()=>{const j=document.getElementById('ph-a-jump');return !!j&&j.getBoundingClientRect().width>0;});if(ok)break;await new Promise(r=>setTimeout(r,1500));}
for(let i=0;i<4;i++){const g=await pg.evaluate(()=>{const el=document.getElementById('eco-buy');if(!el||!el.classList.contains('on'))return 'gone';try{__ECO.hideBuy()}catch(e){};return 'still';});if(g==='gone')break;await new Promise(r=>setTimeout(r,1200));}
const out=await pg.evaluate(()=>{
  const rows=[...document.querySelectorAll('#sq-rows > div')].slice(1).map(r=>{
    const rr=r.getBoundingClientRect(); const kids=[...r.children].map(k=>{const q=k.getBoundingClientRect();return {t:(k.textContent||'').trim(),l:+q.left.toFixed(1),r:+q.right.toFixed(1),w:+q.width.toFixed(1)};});
    return {row:{l:+rr.left.toFixed(1),r:+rr.right.toFixed(1),w:+rr.width.toFixed(1)},kids};
  });
  const names=[...document.querySelectorAll('#modes-names > div')].filter(e=>getComputedStyle(e).display!=='none').map(e=>{const q=e.getBoundingClientRect();return {t:(e.textContent||'').trim().slice(0,10),x:+q.left.toFixed(0),y:+q.top.toFixed(0),w:+q.width.toFixed(0),h:+q.height.toFixed(0)};});
  return {rows,names,z:getComputedStyle(document.getElementById('modes-names')||document.body).zIndex};
});
console.log(TAG,JSON.stringify(out));
await pg.screenshot({path:`/downloads/${TAG}.png`});
await b.close(); srv.close(); process.exit(0);
