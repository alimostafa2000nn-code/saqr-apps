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
await new Promise(r=>setTimeout(r,600));
await pg.evaluate(()=>{ try{ __SET.open(); }catch(e){ try{__SETTINGS.openSettings()}catch(e2){} } });
await new Promise(r=>setTimeout(r,500));
const t1=await pg.evaluate(()=>{ const b=document.getElementById('mset-perf'); if(!b) return 'NO-BTN'; b.click(); const o=document.getElementById('mset-perf-out'); return o?o.textContent:'NO-OUT'; });
const t2=await pg.evaluate(()=>{ const o=document.getElementById('mset-perf-out'); return {txt:o.textContent, lines:o.textContent.split('\n').length}; });
const t3=await pg.evaluate(()=>{ window.__PERF={report:()=>{ throw new Error('boom'); }}; document.getElementById('mset-perf').click(); return document.getElementById('mset-perf-out').textContent; });
console.log('PERFBTN', JSON.stringify({none:t1, real:t2, throws:t3}));
await pg.evaluate(()=>{ try{ delete window.__PERF; }catch(e){} try{ __SET.close(); __SET.open(); }catch(e){} const b=document.getElementById('mset-perf'); if(b) b.click(); });
await pg.evaluate(()=>{const e=document.getElementById('mset-perf-out'); if(e) e.scrollIntoView({block:'center'});});
await new Promise(r=>setTimeout(r,400));
await pg.screenshot({path:`/downloads/${TAG}-perf.png`});
await b.close(); srv.close(); process.exit(0);
