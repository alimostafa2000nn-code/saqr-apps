import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const ROOT='www', PORT=8960+Math.floor(Math.random()*30);
const MIME={'.js':'application/javascript','.json':'application/json','.glb':'model/gltf-binary','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.css':'text/css','.html':'text/html','.hdr':'application/octet-stream','.bin':'application/octet-stream'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const p=path.join(ROOT,u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(PORT);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errs=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:[
 '--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage',
 '--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows',
 '--disable-features=CalculateNativeWinOcclusion','--window-size=412,915']});
const pg=await b.newPage();
await pg.setViewport({width:412,height:915,deviceScaleFactor:1,isMobile:true,hasTouch:true});
pg.on('pageerror',e=>errs.push('pageerror: '+e.message.slice(0,160)));
pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,160))});
try{
await pg.bringToFront();
await pg.goto(`http://localhost:${PORT}/?touch`,{waitUntil:'domcontentloaded',timeout:90000});
await sleep(2500);
await pg.evaluate(()=>{try{localStorage.setItem('maydan_tutorial_v1','{"done":true,"at":0}');localStorage.setItem('maydan_firstrun_v1','{"done":true,"step":99}');}catch(e){}});
await pg.reload({waitUntil:'domcontentloaded'});
for(let i=0;i<50;i++){const r=await pg.evaluate(()=>{try{const o=window.__BOOT&&__BOOT();return o&&(o.err||(o.map&&o.wpn))?JSON.stringify(o):''}catch(e){return 'ERR '+e.message}});if(r){console.log('BOOT',r);break}await sleep(400)}
await pg.evaluate(()=>{try{window.__TUT&&__TUT.skip&&__TUT.skip();window.__FR&&__FR.skip&&__FR.skip();__MENU.setPlayer({name:'فحص'});__MENU.startMatch()}catch(e){console.log('startfail '+e.message)}});
await sleep(6000);
await pg.evaluate(()=>{try{window.__TUT&&__TUT.skip&&__TUT.skip();const d=document.getElementById('tut');if(d){d.classList.remove('on');d.style.display='none'}}catch(e){}});
const snap=async()=>pg.evaluate(()=>JSON.stringify({frames:window.__FRAMES,pos:[+__T.P.x.toFixed(2),+__T.P.z.toFixed(2)],yaw:+(__T.P.yaw||0).toFixed(3),dead:!!__T.P.dead,loopErr:window.__LOOP_ERR}));
const a=JSON.parse(await snap());
await pg.keyboard.down('w');
await sleep(1000);
const mid=JSON.parse(await snap());
await sleep(1500);
await pg.keyboard.up('w');
await sleep(300);
const c=JSON.parse(await snap());
const d2=new Date();
const dist=Math.hypot(c.pos[0]-a.pos[0],c.pos[1]-a.pos[1]);
console.log('T0',JSON.stringify(a));
console.log('MID',JSON.stringify(mid));
console.log('T1',JSON.stringify(c));
console.log('RESULT',JSON.stringify({framesGained:c.frames-a.frames,movedMeters:+dist.toFixed(2),moved:dist>0.5,loopErr:c.loopErr}));
}catch(e){console.log('CRASH '+e.message.slice(0,120))}
console.log('PAGE_ERRORS',JSON.stringify(errs.slice(0,5)));
try{await b.close()}catch(e){}
srv.close();
