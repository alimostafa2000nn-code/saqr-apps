import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||9401), TAG=process.argv[5]||'kf';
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
await new Promise(r=>setTimeout(r,4200));
const dump=await pg.evaluate(()=>{
  const out=[];
  document.querySelectorAll('#mm *').forEach(e=>{
    const cs=getComputedStyle(e); if(cs.pointerEvents==='none'||cs.display==='none'||cs.visibility==='hidden') return;
    const b=e.getBoundingClientRect(); if(b.width<12||b.height<12) return;
    const svg=e.querySelector('svg'); const txt=(e.textContent||'').trim().replace(/\s+/g,' ');
    if(!svg) return;
    out.push({cls:String(e.className||'').slice(0,24), svg:!!svg, txt:txt.slice(0,20), x:Math.round(b.left), y:Math.round(b.top), w:Math.round(b.width), h:Math.round(b.height)});
  });
  return {screen:(window.__MENU.state()||{}).screen, on:(window.__MENU.state()||{}).on, iconOnly:out};
});
console.log('LOBD',JSON.stringify(dump));
await pg.screenshot({path:`/downloads/${TAG}-lobby.png`});
const aux=await pg.evaluate(()=>{ const a=document.getElementById('ph-aux'); if(!a) return null; const r=a.getBoundingClientRect(); const bs=[...a.querySelectorAll('.ab')].map(b=>{const q=b.getBoundingClientRect();return [Math.round(q.top),Math.round(q.bottom)];}); return {top:Math.round(r.top), bottom:Math.round(r.bottom), vh:innerHeight, buttons:bs}; });
console.log('AUX',JSON.stringify(aux));
await b.close(); srv.close(); process.exit(0);
