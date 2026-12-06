import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];let p=path.join('www',u==='/'?'index.html':u);fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200);r.end(d)}})}).listen(8767);
const DIR='/tmp/frames';fs.rmSync(DIR,{recursive:true,force:true});fs.mkdirSync(DIR,{recursive:true});
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const pg=await b.newPage();await pg.setViewport({width:1280,height:720});
pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://localhost:8767/?touch');
await new Promise(r=>setTimeout(r,1500));
await pg.evaluate('__BOOT()');
await new Promise(r=>setTimeout(r,4500));
const cdp=await pg.createCDPSession();
let n=0;
cdp.on('Page.screencastFrame',async f=>{try{fs.writeFileSync(path.join(DIR,'f'+String(++n).padStart(5,'0')+'.jpg'),Buffer.from(f.data,'base64'));}catch(e){}try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId});}catch(e){}});
await cdp.send('Page.startScreencast',{format:'jpeg',quality:72,maxWidth:1280,maxHeight:720,everyNthFrame:1});
const T=+(process.env.SEC||30)*1000, t0=Date.now();
// سيناريو اللعب
const seq=[
 {t:300, f:()=>pg.evaluate('__T.takeWeapon("m416");__T.giveAmmo("5.56",120);1')},
 {t:900, f:()=>pg.keyboard.down('KeyW')},
 {t:2600,f:()=>pg.keyboard.up('KeyW')},
 {t:3000,f:()=>pg.evaluate('__T.spawnBots?__T.spawnBots(6,2):null')},
 {t:3600,f:()=>pg.keyboard.down('KeyA')},
 {t:5000,f:()=>pg.keyboard.up('KeyA')},
 {t:5400,f:()=>pg.evaluate('__T.shoot();__T.shoot();1')},
 {t:6200,f:()=>pg.evaluate('__T.shoot();1')},
 {t:7000,f:()=>pg.evaluate('__T.P.ads=1;1')},
 {t:8600,f:()=>pg.evaluate('__T.shoot();1')},
 {t:9600,f:()=>pg.evaluate('__T.P.ads=0;1')},
 {t:10000,f:()=>pg.keyboard.down('KeyD')},
 {t:12500,f:()=>pg.keyboard.up('KeyD')},
 {t:13000,f:()=>pg.evaluate('__T.reload();1')},
 {t:16000,f:()=>pg.evaluate('__T.shoot();__T.shoot();__T.shoot();1')},
 {t:18000,f:()=>pg.evaluate('__T.switchSlot();1')},
 {t:20000,f:()=>pg.evaluate('__T.takeWeapon("awm");1')},
 {t:22000,f:()=>pg.evaluate('__T.P.ads=1;1')},
 {t:24500,f:()=>pg.evaluate('__T.shoot();1')},
 {t:26000,f:()=>pg.evaluate('__T.P.ads=0;1')},
 {t:27000,f:()=>pg.evaluate('__T.spawnBots?__T.spawnBots(4,3):null')},
 {t:28000,f:()=>pg.keyboard.down('KeyW')},
];
let i=0;
while(Date.now()-t0<T){const el=Date.now()-t0;
  while(i<seq.length&&seq[i].t<=el){try{await seq[i].f()}catch(e){}i++;}
  await new Promise(r=>setTimeout(r,60));}
try{await pg.keyboard.up('KeyW')}catch(e){}
await cdp.send('Page.stopScreencast').catch(()=>{});
await b.close();srv.close();
console.log('frames',n);
