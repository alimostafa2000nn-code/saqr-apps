import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const MODE=process.argv[2]||'hip', OUT=process.argv[3]||('/downloads/k-'+MODE+'.jpg');
const PORT=9100+Math.floor(Math.random()*80), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','fps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{});}catch(e){} });
  console.log('STARTED'); await sleep(3000);
  const info=await p.evaluate((MODE)=>{
    let out={};
    try{ const id=(window.__GUNINFO&&window.__GUNINFO.id)||null; out.wid=id;
      if(MODE==='reddot'){ window.__ATTACH.set(id,'optic','red_dot'); }
      else { try{ window.__ATTACH.set(id,'optic',null); }catch(e){} }
      window.__PLAYER.P.ads = (MODE==='ads'||MODE==='reddot')?1:0;
      out.ads=window.__PLAYER.P.ads; out.attach=window.__ATTACH.state?window.__ATTACH.state():null;
    }catch(e){ out.err=String(e).slice(0,100); }
    return out;
  }, MODE);
  console.log('STATE', JSON.stringify(info));
  await sleep(1200);
  const d=await p.evaluate((MODE)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
    const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
    try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false);
    cam.aspect=1280/720;
    if(MODE==='building'){ cam.fov=72; cam.position.set(P.x+10,1.62,P.z+10); cam.lookAt(P.x-7,5.0,P.z-7); }
    else if(MODE==='tps'){ cam.fov=62; cam.position.set(P.x-3.4,1.9,P.z+3.4); cam.lookAt(P.x,1.15,P.z); }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    ren.render(ws,cam);
    res({d:ren.domElement.toDataURL('image/jpeg',0.88), ads:!!P.ads});
  }catch(e){ res({err:String(e).slice(0,120)}); } }); }), MODE);
  if(d.d){ fs.writeFileSync(OUT, Buffer.from(d.d.split(',')[1],'base64')); console.log('OK',MODE,OUT,d.d.length,'ads',d.ads); }
  else console.log('ERR',JSON.stringify(d).slice(0,140));
}catch(e){ console.log('FATAL',String(e).slice(0,120)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
