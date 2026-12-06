import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const srv=http.createServer((q,r)=>{let p=path.join('www',q.url==='/'?'index.html':q.url.split('?')[0]);
 fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8779);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage();
await pg.setViewport({width:1280,height:640,hasTouch:true,isMobile:true,deviceScaleFactor:1});
await pg.goto('http://localhost:8779/');
await new Promise(r=>setTimeout(r,3200));
const gear=await pg.evaluate(()=>{const g=[...document.querySelectorAll('#tc > div')].pop();const r=g.getBoundingClientRect();
  return [Math.round(r.left+r.width/2),Math.round(r.top+r.height/2)]});
await pg.touchscreen.touchStart(gear[0],gear[1]);await pg.touchscreen.touchEnd();
console.log('after-gear',JSON.stringify(await pg.evaluate(()=>window.__BTN().editing)));
const rc=await pg.evaluate(()=>{const o={};for(const el of document.querySelectorAll('#tc [data-id]')){
  const r=el.getBoundingClientRect();o[el.dataset.id]=[Math.round(r.left+r.width/2),Math.round(r.top+r.height/2)]}return o});
await pg.touchscreen.touchStart(rc.reload[0],rc.reload[1]);
await pg.touchscreen.touchMove(rc.reload[0]-160,rc.reload[1]-70);
await pg.touchscreen.touchEnd();
console.log('moved',JSON.stringify(await pg.evaluate(()=>window.__BTN().layout.find(b=>b.id==='reload'))));
console.log('stored',await pg.evaluate(()=>localStorage.getItem('maydan_btns_v1')));
await pg.screenshot({path:'/home/sandbox/shots/editor.png'});
await pg.reload(); await new Promise(r=>setTimeout(r,3200));
console.log('after-reload',JSON.stringify(await pg.evaluate(()=>window.__BTN().layout.find(b=>b.id==='reload'))));
await b.close(); srv.close();
