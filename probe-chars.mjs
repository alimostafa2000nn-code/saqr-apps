import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8910, root=path.resolve('www');
const TAG=process.argv[2]||'x';
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915']});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_training_ground',{bots:6}); await new Promise(r=>setTimeout(r,2500)); });
  await sleep(6000);
  const info=await p.evaluate(()=>{
    const bots=(typeof window.__BOTS==='function')?window.__BOTS():[];
    const P=window.__PLAYER&&window.__PLAYER.P;
    return {bots:bots.slice(0,6),P:P?{x:+P.x.toFixed(2),z:+P.z.toFixed(2),yaw:+(P.yaw||0).toFixed(2)}:null,chars:!!window.__CHARS,charsErr:window.__CHARSERR||null};
  });
  // pin a bot in front of the camera and freeze framing
  const shot=async(dist,name)=>{
    await p.evaluate((d)=>{
      if(!window.__PIN_LOOP){
        window.__PIN={d};
        window.__PIN_LOOP=setInterval(()=>{
          const q=window.__PIN; if(!q) return;
          const bots=window.__BOTS?window.__BOTS():[];
          const vis=bots.filter(x=>x.vis); const t=vis[0]||bots[0]; if(!t) return;
          q.t={x:t.x,z:t.z};
          const P=window.__PLAYER.P;
          P.x=t.x; P.z=t.z+q.d;
          const dx=t.x-P.x, dz=t.z-P.z, L=Math.hypot(dx,dz)||1;
          P.yaw=Math.atan2(-dx/L,-dz/L); P.pitch=-0.05;
        },30);
      }
      window.__PIN.d=d;
    },dist);
    await sleep(1600);
    fs.writeFileSync(`/downloads/chars-${TAG}-${name}.png`,Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  };
  await shot(3.4,'far');
  await shot(1.7,'near');
  const after=await p.evaluate(()=>{
    const bots=window.__BOTS?window.__BOTS():[];
    return {bots:bots.slice(0,6),cam:window.__CAM?window.__CAM():null,errs:window.__ERRORS?window.__ERRORS.length:null};
  });
  console.log(JSON.stringify({info,after,errCount:errs.length,errors:errs.slice(0,3)}));
}catch(e){ console.log('FATAL',String(e).slice(0,300)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
