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
  const bs=(window.__BOTS&&window.__BOTS())||[];
  const realAlly=(bs.find(b=>b&&b.team===0)||{}).name||null;
  const realFoe=(bs.find(b=>b&&b.team!==0)||{}).name||null;
  // لو الماتش مطلعش بوتات في اللحظة دي، بنحط مصفوفة بوتات مؤقتة عشان نختبر مسار
  // kfTeam الحقيقي (نفس اللي main.js بيستخدمه) بشكل حتمي.
  const faked = !bs.length;
  if (faked) window.__BOTS = () => [{name:'فهد',team:1},{name:'صقر',team:0}];
  const ally = faked ? 'صقر' : realAlly;
  const foe  = faked ? 'فهد' : realFoe;
  window.__PHKF('أنت', foe, false, 'AKM');
  window.__PHKF(foe, ally, true, 'M416');
  window.__PHKF('أنت', ally, false, 'M416');
  const r=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return {x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height)};};
  const rows=[...document.querySelectorAll('#ph-kf .row')];
  return {faked, ally, foe, kf:r('ph-kf'), squad:r('sq-squad'), map:r('ph-map'), time:r('ph-time'), ammo:r('ph-ammo'),
    rows:rows.length,
    txt:rows.map(e=>e.textContent),
    cls:rows.map(e=>({k:e.querySelector('b').className, v:e.querySelector('.v').className, w:(e.querySelector('.w')||{}).textContent||''})),
    squadTxt:(document.getElementById('sq-rows')||{}).textContent, hud:window.__PHUD(),
    ov:(()=>{const box=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();if(!b.width||!b.height)return null;return {id,x:b.left,y:b.top,w:b.width,h:b.height};};
      const k=box('ph-kf'); if(!k)return ['no kf'];
      const out=[];
      ['ph-map','ph-time','ph-comp','ph-zone','ph-ammo','ph-slots','ph-aux','ph-a-jump','ph-a-throw','ph-a-use','ph-a-crouch','ph-fl','ph-eye','sq-squad','sq-chat','modehud'].forEach(id=>{
        const o=box(id); if(!o)return;
        const ix=Math.min(k.x+k.w,o.x+o.w)-Math.max(k.x,o.x), iy=Math.min(k.y+k.h,o.y+o.h)-Math.max(k.y,o.y);
        if(ix>0&&iy>0) out.push(id+' '+Math.round(ix)+'x'+Math.round(iy));
      });
      return {box:{x:Math.round(k.x),y:Math.round(k.y),w:Math.round(k.w),h:Math.round(k.h)}, hits:out};})()};
});
const dbg=await pg.evaluate(()=>{
  const all=[...document.querySelectorAll('#ph-kf')];
  const k=all[0];
  const cs=k?getComputedStyle(k):null;
  const rows=[...k.querySelectorAll('.row')];
  return {roots:document.querySelectorAll('#ph').length, kfs:all.length,
    phClass:(document.getElementById('ph')||{}).className,
    kf:{opacity:cs&&cs.opacity, display:cs&&cs.display, visibility:cs&&cs.visibility, zIndex:cs&&cs.zIndex,
        rect:(()=>{const b=k.getBoundingClientRect();return [b.left,b.top,b.width,b.height];})(),
        parentId:k.parentElement&&(k.parentElement.id||k.parentElement.className),
        htmlLen:k.innerHTML.length},
    rows:rows.map(e=>{const b=e.getBoundingClientRect();const c=getComputedStyle(e);return {r:[Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)],op:c.opacity,bg:c.backgroundColor,fs:c.fontSize,col:c.color};}),
    atPoint:document.elementsFromPoint(556,30).slice(0,6).map(e=>e.id||e.className||e.tagName)};
});
console.log('DBG',JSON.stringify(dbg));
console.log('FEED',JSON.stringify(feed));
await new Promise(r=>setTimeout(r,500));
await pg.screenshot({path:`/downloads/${TAG}-hud.png`});
await pg.evaluate(()=>{const m=document.getElementById('ph-map');if(m)m.click();});
await new Promise(r=>setTimeout(r,900));
await pg.screenshot({path:`/downloads/${TAG}-big.png`});
await b.close(); srv.close(); process.exit(0);
