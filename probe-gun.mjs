import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8897, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:240000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=412,915'].filter(Boolean)});
const errs=[];
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errs.push(String(e.message).slice(0,120)));
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction('window.__START_MATCH',{timeout:120000,polling:500});
  await p.evaluate(async()=>{ await window.__START_MATCH('map_arena_saqr',{mode:'arena',bots:0,level:1}); await new Promise(r=>setTimeout(r,1500)); try{ window.__SWR = await window.__T.setWeapon('akm'); }catch(e){ window.__SWR='throw:'+e.message; } });
  await sleep(3500);
  const tps=await p.evaluate(()=>{ const g=window.__GUN; let box=null; try{ const B=new THREE.Box3().setFromObject(g); const s=B.getSize(new THREE.Vector3()); box={x:+s.x.toFixed(3),y:+s.y.toFixed(3),z:+s.z.toFixed(3)}; }catch(e){}
    return {info:window.__GUNINFO||null, swr:window.__SWR||null, view:window.__VIEW.get(), box}; });
  fs.writeFileSync('/tmp/gun-tps.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  await p.evaluate(()=>{ try{window.__VIEW.set('fps')}catch(e){} });
  await sleep(900);
  const fps=await p.evaluate(()=>({view:window.__VIEW.get(),info:window.__GUNINFO||null}));
  fs.writeFileSync('/tmp/gun-fps.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({tps,fps,errors:errs.slice(0,2),errCount:errs.length}));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
