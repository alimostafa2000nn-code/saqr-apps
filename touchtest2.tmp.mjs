import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv=http.createServer((q,r)=>{let p=path.join('www',q.url==='/'?'index.html':q.url.split('?')[0]);
 fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8778);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();
await pg.setViewport({width:1280,height:640,hasTouch:true,isMobile:true,deviceScaleFactor:1});
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
await pg.goto('http://localhost:8778/');
await new Promise(r=>setTimeout(r,3500));
console.log('BOOT',JSON.stringify(await pg.evaluate(()=>window.__BOOT())));
console.log('LAYOUT',JSON.stringify(await pg.evaluate(()=>window.__BTN())));
const rc=await pg.evaluate(()=>{const o={};for(const el of document.querySelectorAll('#tc [data-id]')){
 const r=el.getBoundingClientRect();o[el.dataset.id]=[Math.round(r.left+r.width/2),Math.round(r.top+r.height/2),Math.round(r.width)]}return o});
console.log('RECTS',JSON.stringify(rc));
const st=async(t)=>console.log(t,JSON.stringify(await pg.evaluate(()=>window.__T.state())));
await st('before');
await pg.touchscreen.touchStart(rc.fire[0],rc.fire[1]);
await new Promise(r=>setTimeout(r,400)); await pg.touchscreen.touchEnd();
await st('after-right-fire');
await pg.touchscreen.touchStart(rc.fire2[0],rc.fire2[1]);
await new Promise(r=>setTimeout(r,250)); await pg.touchscreen.touchEnd();
await st('after-left-fire');
// drag the reload button 100px left, then check saved layout
await pg.touchscreen.touchStart(rc.reload[0],rc.reload[1]);
await pg.touchscreen.touchMove(rc.reload[0]-100,rc.reload[1]-40);
await pg.touchscreen.touchEnd();
console.log('LAYOUT2',JSON.stringify(await pg.evaluate(()=>window.__BTN())));
await pg.screenshot({path:'/home/sandbox/shots/touch2.png'});
console.log('shot ok');
await b.close(); srv.close();
