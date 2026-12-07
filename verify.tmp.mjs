import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8814);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errs=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:900,height:500});
pg.on('pageerror',e=>errs.push('PAGEERROR: '+e.message.slice(0,180)));
pg.on('console',m=>{if(m.type()==='error')errs.push('ERR: '+m.text().slice(0,180))});
await pg.goto('http://localhost:8814/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(4000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(5000);
await pg.evaluate(()=>{try{__MENU.setPlayer({name:'علي'});__MENU.startMatch()}catch(e){}});
await sleep(9000);
const r=await pg.evaluate(()=>{
  const out={};
  try{if(window.__TUT)__TUT.skip();if(window.__T)__T.setBots(4,1)}catch(e){}
  const li=(()=>{try{return window.__LI}catch(e){return null}})();
  // 1) هل main.js بينادي absorb؟
  let absorbCalls=0, absorbArg=null, absorbZone=null;
  if(li){const orig=li.absorb;li.absorb=function(z,d,o){absorbCalls++;absorbZone=z;absorbArg=d;return orig.apply(this,arguments)}}
  out.liPresent=!!li;
  out.cbPresent=!!window.__CB;
  out.hurtPresent=typeof window.__HURT==='function';
  const hp0=window.__PLAYER.P.hp;
  try{window.__HURT(40)}catch(e){out.hurtErr=e.message}
  out.hpBefore=hp0; out.hpAfter=window.__PLAYER.P.hp;
  out.absorbCalls=absorbCalls; out.absorbZone=absorbZone; out.absorbDmg=absorbArg;
  // 2) الارتداد: هل applyRecoil بيغيّر الميل؟
  const P=window.__PLAYER.P; const p0=P.pitch;
  try{window.__CB.applyRecoil({id:'rifle',def:{}},P,performance.now())}catch(e){out.recErr=e.message}
  out.pitchDelta=+(P.pitch-p0).toFixed(4);
  out.cbApi=['spreadFor','recoilFor','zoneOf','botArmor','hitMarker','damageNumber','flinch','dropDir','melee','updateGlints'].filter(k=>typeof window.__CB[k]==='function');
  return out;
});
console.log('VERIFY',JSON.stringify(r,null,1));
console.log('ERRS',errs.length,errs.slice(0,5));
await b.close();srv.close();
