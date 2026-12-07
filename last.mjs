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
// نخفي شيت الشراء بقاعدة !important (الهارنيس بس) عشان يبان الـHUD والنتيجة
await pg.evaluate(()=>{ const st=document.createElement('style'); st.id='kill-buy'; st.textContent='#eco-buy{display:none!important}'; document.head.appendChild(st); });
// زميل قريب (فريق 0) عشان علامة الفريق تبان في الكادر
const near=await pg.evaluate(()=>{
  const P=window.__PLAYER&&window.__PLAYER.P; const bs=(window.__T&&window.__T.bots)||[];
  if(!bs.length||!P) return {ok:false,n:bs.length};
  const b=bs[0];
  try{ b.team=0; }catch(e){}
  try{ b.x=P.x+2.2; b.z=P.z-2.4; if(b.m&&b.m.position){b.m.position.x=b.x; b.m.position.z=b.z; b.m.visible=true;} b.yaw=Math.PI; }catch(e){}
  return {ok:true,n:bs.length,team:b.team,x:b.x,z:b.z,px:P.x,pz:P.z};
});
console.log('NEAR',JSON.stringify(near));
await new Promise(r=>setTimeout(r,1200));
const mk=await pg.evaluate(()=>{ const o={}; try{o.marks=window.__MODES.marksState();}catch(e){} try{o.dbg=window.__MODES.marksDebug();}catch(e){} return o; });
console.log('MARKS',JSON.stringify(mk));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
await pg.evaluate(()=>{
  const fake={ winner:0, draw:false, reason:'time', duration:412, rank:2, kills:7, deaths:1, damage:842, mode:'mode_classic',
    scoreboard:[
      {id:'b3',name:'ريح الشمال',team:1,kills:9,deaths:1,score:1500,human:false,alive:true,damage:0},
      {id:'p1',name:'علي',team:0,kills:7,deaths:1,score:1200,human:true,alive:false,damage:842},
      {id:'b4',name:'فهد',team:1,kills:5,deaths:1,score:800,human:false,alive:false,damage:0},
      {id:'b1',name:'غيث',team:0,kills:4,deaths:1,score:700,human:false,alive:true,damage:0},
      {id:'b2',name:'مروان',team:0,kills:2,deaths:1,score:400,human:false,alive:false,damage:0}
    ]};
  try { if (window.__MODES && window.__MODES.endMatch) window.__MODES.endMatch(0,'time'); } catch (e) {}
  const real = window.__MODES.state.bind(window.__MODES);
  window.__MODES.state = () => Object.assign({}, real(), { result: fake });
  window.__MENU.showResults({win:true,kills:7,damage:842,accuracy:0.34,headshots:3,time:412,rank:2,score:1200,mode:'mode_classic',map:'map_classic_falcon'});
});
await new Promise(r=>setTimeout(r,900));
await pg.screenshot({path:`/downloads/${TAG}-res.png`});
await b.close(); srv.close(); process.exit(0);
