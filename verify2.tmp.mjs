import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT='www';
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{const ext=path.extname(p);const t={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html'}[ext]||'application/octet-stream';r.writeHead(200,{'content-type':t});r.end(d)}})}).listen(8815);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errs=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();await pg.setViewport({width:900,height:500});
pg.on('pageerror',e=>errs.push('PAGEERROR: '+e.message.slice(0,160)));
pg.on('console',m=>{if(m.type()==='error')errs.push('ERR: '+m.text().slice(0,160))});
await pg.goto('http://localhost:8815/?touch',{waitUntil:'domcontentloaded',timeout:120000});
await sleep(4000);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}')}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
await sleep(5000);
await pg.evaluate(()=>{try{__MENU.setPlayer({name:'علي'});__MENU.startMatch()}catch(e){}});
await sleep(20000);
const r=await pg.evaluate(()=>{
  const out={};
  try{if(window.__TUT)__TUT.skip();if(window.__T)__T.setBots(2,1)}catch(e){}
  const li=window.__LI;
  let calls=0,zone=null;
  if(li){const o=li.absorb;li.absorb=function(z,d,op){calls++;zone=z;return o.apply(this,arguments)}}
  const P=window.__PLAYER.P;
  out.phase=(()=>{try{return (window.__MD&&__MD.state&&__MD.state().phase)||''}catch(e){return ''}})();
  out.hp0=P.hp;
  for(let i=0;i<6;i++){try{window.__HURT(20)}catch(e){out.err=e.message} if(P.hp<out.hp0)break}
  out.hp1=P.hp; out.absorbCalls=calls; out.absorbZone=zone;
  out.hpBarWidth=(()=>{const e=document.getElementById('ph-hpfill');return e?e.style.width||getComputedStyle(e).width:null})();
  return out;
});
console.log('VERIFY2',JSON.stringify(r));
console.log('ERRS',errs.length,errs.slice(0,4));
await b.close();srv.close();
