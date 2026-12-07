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
await new Promise(r=>setTimeout(r,900));
const meas=await pg.evaluate(()=>{
  const out=[];
  document.querySelectorAll('#ph .ab').forEach(b=>{
    const br=b.getBoundingClientRect(); const lb=b.querySelector('.ab-lb'); const sp=b.querySelector('svg');
    const lr=lb?lb.getBoundingClientRect():null;
    out.push({act:b.dataset.act||b.id, txt:(b.textContent||'').trim(), hasSvg:!!sp, btn:[Math.round(br.width),Math.round(br.height)],
      label:lb?lb.textContent:'', lb:[lr?Math.round(lr.width):0,lr?Math.round(lr.height):0],
      inside: lr ? (lr.top>=br.top-1 && lr.bottom<=br.bottom+1 && lr.left>=br.left-1 && lr.right<=br.right+1) : null});
  });
  const e=document.getElementById('ph-eye'); const elb=e?e.querySelector('.eye-lb'):null; const er=e?e.getBoundingClientRect():null; const elr=elb?elb.getBoundingClientRect():null;
  return {acts:out, eye: elr? {txt:elb.textContent, lb:[Math.round(elr.width),Math.round(elr.height)], below:Math.round(elr.top-(er.top+er.height))} : null};
});
console.log('LB',JSON.stringify(meas));
await pg.screenshot({path:`/downloads/${TAG}-game.png`});
await pg.evaluate(()=>{ const m=document.getElementById('ph-map'); if(m) m.click(); });
await new Promise(r=>setTimeout(r,900));
const mp=await pg.evaluate(()=>[...document.querySelectorAll('#ph-bigmap .bm-lb')].map(e=>{const r=e.getBoundingClientRect();const b=e.parentElement.getBoundingClientRect();return {t:e.textContent,w:Math.round(r.width),h:Math.round(r.height),overlapsBtn: r.right>b.left+2 && r.left<b.right-2 && r.top<b.bottom-2 && r.bottom>b.top+2};}));
console.log('MAPLB',JSON.stringify(mp));
await pg.screenshot({path:`/downloads/${TAG}-map.png`});
await b.close(); srv.close(); process.exit(0);
