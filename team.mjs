import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const W=+(process.argv[2]||740), H=+(process.argv[3]||360), PORT=+(process.argv[4]||9301), TAG=process.argv[5]||'team';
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
const info=await pg.evaluate(()=>{
  const P=window.__PLAYER&&window.__PLAYER.P; if(P)P.team=0;
  const bs=(window.__BOTS&&window.__BOTS())||[];
  bs.forEach((b,i)=>{ if(i===0){b.team=0;} else if(i===1){b.team=1;} if(b.m)b.m.visible=true; });
  return {n:bs.length, teams:bs.slice(0,4).map(x=>x.team), pt:P?P.team:null};
});
console.log('TEAMS',JSON.stringify(info));
await new Promise(r=>setTimeout(r,600));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
const mm=await pg.evaluate(()=>{const e=document.getElementById('ph-map');const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,dbg:window.__MMDBG||null};});
console.log('MINIMAP',JSON.stringify(mm));
await pg.evaluate(()=>{const m=document.getElementById('ph-map');if(m)m.click();});
await new Promise(r=>setTimeout(r,900));
await pg.screenshot({path:`/downloads/${TAG}-big.png`});
await b.close(); srv.close(); process.exit(0);
