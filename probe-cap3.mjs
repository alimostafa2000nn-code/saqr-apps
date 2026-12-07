import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8999, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'shell',protocolTimeout:90000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--disable-gpu-sandbox','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  p.on('response',r=>{ if(r.status()===404) console.log('404:',r.url()); });
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:45000});
  await p.waitForFunction('window.__START_MATCH',{timeout:45000,polling:300});
  await p.evaluate(async()=>{try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{});});
  await sleep(4000);
  const out=await p.evaluate(()=>{
    const ws=window.__WS, ren=window.__REN, cam=window.__CAMOBJ;
    let P=null; try{P=window.__PLAYER.P;}catch(e){}
    if(!ws||!ren||!cam) return {err:'no gl'};
    const res={size:[ren.domElement.width,ren.domElement.height],player:P?{x:P.x,y:P.y,z:P.z}:null};
    const grab=(mode)=>{ const W=ren.domElement.width,H=ren.domElement.height;
      cam.aspect=W/H; cam.fov=mode==='near'?62:58; cam.updateProjectionMatrix();
      const px=P?P.x:0, pz=P?P.z:0;
      if(mode==='near'){ cam.position.set(px+5.5,1.8,pz+5.5); cam.lookAt(px,1.2,pz); }
      else { cam.position.set(px+22,20,pz+26); cam.lookAt(px,1.5,pz); }
      cam.updateMatrixWorld(true); ren.render(ws,cam);
      return ren.domElement.toDataURL('image/jpeg',0.86); };
    res.near=grab('near'); res.wide=grab('wide'); return res;
  });
  if(out.near&&out.near.length>1000){
    fs.writeFileSync('/downloads/shot-near.jpg', Buffer.from(out.near.split(',')[1],'base64'));
    fs.writeFileSync('/downloads/shot-wide.jpg', Buffer.from(out.wide.split(',')[1],'base64'));
    console.log('OK', out.near.length, out.wide.length, 'size', JSON.stringify(out.size), 'player', JSON.stringify(out.player));
  } else console.log('ERR', JSON.stringify(out).slice(0,220));
}catch(e){ console.log('FATAL',String(e).slice(0,160)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
