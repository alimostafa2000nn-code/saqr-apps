import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const W=960,H=540,PORT=9860+Math.floor(Math.random()*15),root=path.resolve('www');
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';fs.readFile(path.join(root,u),(e,d)=>{if(e){r.writeHead(404);r.end('x');return;}r.writeHead(200,{'content-type':T[path.extname(u)]||'application/octet-stream'});r.end(d);});});
await new Promise(r=>srv.listen(PORT,r));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size='+W+','+H]});
const E=async(p,fn,a)=>{try{return await p.evaluate(fn,a);}catch(e){return {__err:String(e).slice(0,120)};}};
const diag=(p)=>E(p,()=>{const sc=window.__DBG.scene,o={globals:{T:typeof window.__T,WPN:typeof window.__WPN,GUN:typeof window.__GUN},
 id:(window.__MAPLOADED&&window.__MAPLOADED.id)||null,wid:(window.__WPN&&window.__WPN.state)?window.__WPN.state().id:null,rocks:0};
 sc.traverse(m=>{if(!m.isMesh||!m.visible)return;const nm=(m.name||'')+'|'+((m.material&&m.material.name)||'');if(/rock/i.test(nm))o.rocks++;});
 o.tps=(window.__T&&window.__T.tpsinfo)?window.__T.tpsinfo():null;return o;});
try{
 const p=await b.newPage();await p.setViewport({width:W,height:H,deviceScaleFactor:1});
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
 await p.goto('http://127.0.0.1:'+PORT+'/index.html',{waitUntil:'domcontentloaded',timeout:90000});
 for(let i=0;i<20;i++){if(await E(p,()=>!!window.__START_MATCH)===true)break;await sleep(700);}
 await E(p,async()=>{await Promise.race([window.__START_MATCH('map_arena_saha',{bots:2}),new Promise(r=>setTimeout(r,12000))]);return 1;});
 for(let i=0;i<40;i++){const id=await E(p,()=>(window.__MAPLOADED&&window.__MAPLOADED.id)||null);if(id==='map_arena_saha')break;await sleep(500);}
 await E(p,()=>{window.__VIEW&&window.__VIEW.set&&window.__VIEW.set('tps');return 1;});
 await sleep(2000);
 const shot=async(n)=>{const d=await diag(p);
  await E(p,(t)=>{let x=document.getElementById('__st');if(!x){x=document.createElement('div');x.id='__st';x.style.cssText='position:fixed;left:8px;top:8px;z-index:99999;font:bold 18px monospace;color:#fff;background:#000a;padding:3px 7px;border-radius:4px';document.body.appendChild(x);}x.textContent=t;return 1;},(d.id||'?')+' · '+(d.wid||'?'));
  fs.writeFileSync('/downloads/w3i-'+n+'.png',Buffer.from(await p.screenshot({encoding:'base64',captureBeyondViewport:false}),'base64'));
  console.log(n,JSON.stringify(d));};
 await E(p,()=>{if(window.__WPN&&window.__WPN.takeWeapon)window.__WPN.takeWeapon('akm');return 1;});await sleep(3500);
 await E(p,()=>{if(window.__WPN&&window.__WPN.takeWeapon)window.__WPN.takeWeapon('akm');else if(window.__T&&window.__T.setWeapon)window.__T.setWeapon('akm');return 1;});
 await sleep(3000);
 await shot('akm');
}finally{await b.close();srv.close();}
