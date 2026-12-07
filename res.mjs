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
await new Promise(r=>setTimeout(r,800));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
const res=await pg.evaluate(()=>{
  const fake={ winner:0, winnerName:'الفريق الأخضر', draw:false, reason:'time', duration:412, rank:2,
    kills:7, deaths:1, damage:842, headshots:3, accuracy:34, score:1200, mode:'mode_classic',
    scoreboard:[
      {id:'b3',name:'ريح الشمال',team:1,kills:9,deaths:1,score:1500,human:false,alive:true,damage:0},
      {id:'p1',name:'علي',team:0,kills:7,deaths:1,score:1200,human:true,alive:false,damage:842,headshots:3,accuracy:34},
      {id:'b4',name:'فهد',team:1,kills:5,deaths:1,score:800,human:false,alive:false,damage:0},
      {id:'b1',name:'غيث',team:0,kills:4,deaths:1,score:700,human:false,alive:true,damage:0},
      {id:'b2',name:'مروان',team:0,kills:2,deaths:1,score:400,human:false,alive:false,damage:0}
    ]};
  const real = window.__MODES.state.bind(window.__MODES);
  window.__MODES.state = () => Object.assign({}, real(), { result: fake });
  try { if (window.__MODES && window.__MODES.endMatch) window.__MODES.endMatch(0,'time'); } catch (e) {}
  window.__MENU.showResults({win:true,kills:7,damage:842,accuracy:0.34,headshots:3,time:412,rank:2,score:1200,mode:'mode_classic',map:'map_classic_falcon'});
  const g=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return {x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height)};};
  const mm=document.getElementById('mm'); const cs=mm?getComputedStyle(mm):null; const be=document.getElementById('eco-buy'); const bcs=be?getComputedStyle(be):null;
  return {mm:{disp:cs&&cs.display, z:cs&&cs.zIndex, on:mm&&mm.classList.contains('on'), bg:cs&&cs.backgroundImage.slice(0,20)},
    body:document.body.className, eco:be?{disp:bcs.display,z:bcs.zIndex,cls:be.className}:null,
    inTable:!!document.querySelector('#mm #res-tbl'),
    stand:g('res-stand'), tbl:g('res-tbl'), rows:document.querySelectorAll('#res-tbl .tr').length,
    txt:(document.getElementById('res-tbl')||{}).textContent};
});
console.log('RES',JSON.stringify(res));
await new Promise(r=>setTimeout(r,700));
await pg.screenshot({path:`/downloads/${TAG}-res.png`});
await b.close(); srv.close(); process.exit(0);
