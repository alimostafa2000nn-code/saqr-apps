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
const info=await pg.evaluate(()=>{
  const P=window.__PLAYER&&window.__PLAYER.P; if(P)P.team=0;
  const bs=(window.__BOTS&&window.__BOTS())||[];
  bs.forEach((b,i)=>{ if(i===0){b.team=0;} else if(i===1){b.team=1;} if(b.m)b.m.visible=true; });
  return {n:bs.length, names:bs.slice(0,4).map(x=>[x.name,x.team]), pt:P?P.team:null};
});
console.log('TEAMS',JSON.stringify(info));
const feed=await pg.evaluate(()=>{
  const P=window.__PLAYER&&window.__PLAYER.P;
  // بوتين ثابتين: حليف ظاهر وعدو مخفي (visible:false) — لاختبار إن الأحمر بيظهر برضه
  window.__BOTS = () => [
    {name:'غيث', team:0, alive:true, m:{position:{x:P.x+7,z:P.z+7}, visible:true}},
    {name:'فهد', team:1, alive:true, m:{position:{x:P.x-7,z:P.z-7}, visible:false}},
  ];
  window.__PHKF('أنت', 'فهد', false, 'AKM');
  window.__PHKF('فهد', 'غيث', true, 'M416');
  const r=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return {x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height)};};
  const rows=[...document.querySelectorAll('#ph-kf .row')];
  return {kf:r('ph-kf'), map:r('ph-map'), time:r('ph-time'), comp:r('ph-comp'), ammo:r('ph-ammo'),
    rows:rows.length, txt:rows.map(e=>e.textContent),
    cls:rows.map(e=>({k:e.querySelector('b').className, v:e.querySelector('.v').className})),
    squadTxt:(document.getElementById('sq-rows')||{}).textContent, hud:window.__PHUD(),
    ov:(()=>{const box=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();if(!b.width||!b.height)return null;return {id,x:b.left,y:b.top,w:b.width,h:b.height};};
      const k=box('ph-kf'); if(!k)return ['no kf'];
      const out=[];
      ['ph-map','ph-time','ph-comp','ph-zone','ph-ammo','ph-slots','ph-aux','ph-a-jump','ph-a-throw','ph-a-use','ph-a-crouch','ph-fl','ph-eye','sq-squad','sq-chat','modehud'].forEach(id=>{
        const o=box(id); if(!o)return;
        const ix=Math.min(k.x+k.w,o.x+o.w)-Math.max(k.x,o.x), iy=Math.min(k.y+k.h,o.y+o.h)-Math.max(k.y,o.y);
        if(ix>0&&iy>0) out.push(id+' '+Math.round(ix)+'x'+Math.round(iy));
      });
      const t=box('ph-time'), m=box('ph-map');
      if(t&&m&&(Math.min(t.y+t.h,m.y+m.h)-Math.max(t.y,m.y))>0) out.push('TIME-OVERLAP-MAP');
      return {box:{x:Math.round(k.x),y:Math.round(k.y),w:Math.round(k.w),h:Math.round(k.h)}, hits:out};})()};
});
console.log('FEED',JSON.stringify(feed));
await new Promise(r=>setTimeout(r,1500));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
await pg.evaluate(()=>{const m=document.getElementById('ph-map');if(m)m.click();});
await new Promise(r=>setTimeout(r,900));
await pg.screenshot({path:`/downloads/${TAG}-big.png`});
await b.close(); srv.close(); process.exit(0);
