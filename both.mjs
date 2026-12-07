import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||9401), TAG=process.argv[5]||'kf';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200);r.end(d);}});}).listen(PORT);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const boot=async()=>{const p=await b.newPage();await p.setViewport({width:W,height:H,hasTouch:true,isMobile:true,deviceScaleFactor:2});
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({step:0,done:true}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true}));}catch(e){}});
 await p.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
 await p.waitForFunction("window.__START_MATCH && window.__MENU",{timeout:90000}); return p;};
// ١) اللوبي
const p1=await boot();
await p1.evaluate(()=>{ try{ __MENU.open('main'); }catch(e){} });
await new Promise(r=>setTimeout(r,1200));
const lob=await p1.evaluate(()=>{ const st=window.__MENU.state()||{}; const out=[];
  document.querySelectorAll('#mm *').forEach(e=>{ const cs=getComputedStyle(e); if(cs.pointerEvents==='none'||cs.display==='none') return;
    const r=e.getBoundingClientRect(); if(r.width<12||r.height<12) return; if(!e.querySelector('svg')) return;
    const t=(e.textContent||'').trim(); out.push({cls:String(e.className||'').slice(0,20), txt:t.slice(0,18), w:Math.round(r.width), h:Math.round(r.height)}); });
  return {screen:st.screen, on:st.on, svgButtons:out.length, sample:out.slice(0,6)}; });
console.log('LOBBY',JSON.stringify(lob));
await p1.screenshot({path:`/downloads/${TAG}-lobby.png`});
await p1.close();
// ٢) جوه اللعب
const pg=await boot();
await pg.evaluate(()=>{__MENU.setPlayer({name:'علي'});__MENU.setCfg({map:'map_classic_falcon',bots:4});__MENU.startMatch();});
await new Promise(r=>setTimeout(r,13000));
for(let i=0;i<26;i++){const ok=await pg.evaluate(()=>{const j=document.getElementById('ph-a-jump');return !!j&&j.getBoundingClientRect().width>0;});if(ok)break;await new Promise(r=>setTimeout(r,1200));}
for(let i=0;i<4;i++){const g=await pg.evaluate(()=>{const el=document.getElementById('eco-buy');if(!el||!el.classList.contains('on'))return 'gone';try{__ECO.hideBuy()}catch(e){};return 'still';});if(g==='gone')break;await new Promise(r=>setTimeout(r,900));}
await new Promise(r=>setTimeout(r,700));
const g2=await pg.evaluate(()=>{ const a=document.getElementById('ph-aux'); const r=a?a.getBoundingClientRect():null;
  const lbs=[...document.querySelectorAll('#ph .ab-lb, #ph-eye .eye-lb')].map(e=>{const q=e.getBoundingClientRect();return {t:e.textContent,w:Math.round(q.width),h:Math.round(q.height),bottom:Math.round(q.bottom)};});
  return {vh:innerHeight, aux:r?[Math.round(r.top),Math.round(r.bottom)]:null, labels:lbs}; });
console.log('GAME',JSON.stringify(g2));
await pg.screenshot({path:`/downloads/${TAG}-game.png`});
await b.close(); srv.close(); process.exit(0);
