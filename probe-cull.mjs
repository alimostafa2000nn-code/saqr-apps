import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT='/downloads/m-street.jpg', PORT=9400+Math.floor(Math.random()*50), root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const LOGS=[];
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:150000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage();
  p.on('console',m=>{ if(LOGS.length<80) LOGS.push(m.type()+': '+m.text().slice(0,160)); });
  p.on('pageerror',e=>{ if(LOGS.length<80) LOGS.push('PAGEERROR: '+String(e).slice(0,200)); });
  await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','fps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:50000});
  await p.waitForFunction('window.__START_MATCH',{timeout:50000,polling:300});
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} try{await window.__START_MATCH('map_classic_falcon',{players:1,bots:8});}catch(e){} });
  await p.waitForFunction('window.__CHARS!==null',{timeout:90000,polling:400});
  await sleep(1500);
  const data=await p.evaluate(()=>{
    const ws=window.__WS, P=window.__PLAYER.P;
    ws.updateMatrixWorld(true);
    const names=['in_wall','in_trim','in_glass','in_gwin'];
    const M4=ws.matrixWorld.constructor, V3=ws.position.constructor;
    const out={};
    for(const nm of names){
      let o=null; ws.traverse(x=>{ if(x.isInstancedMesh&&x.name===nm&&!o) o=x; });
      if(!o){ out[nm]={found:false}; continue; }
      const m=new M4(), v=new V3();
      let mnx=1e9,mny=1e9,mnz=1e9,mxx=-1e9,mxy=-1e9,mxz=-1e9;
      for(let i=0;i<(o.count||0);i++){ o.getMatrixAt(i,m); m.premultiply(o.matrixWorld); v.setFromMatrixPosition(m);
        mnx=Math.min(mnx,v.x);mny=Math.min(mny,v.y);mnz=Math.min(mnz,v.z);
        mxx=Math.max(mxx,v.x);mxy=Math.max(mxy,v.y);mxz=Math.max(mxz,v.z); }
      const bs=o.geometry&&o.geometry.boundingSphere;
      out[nm]={found:true,count:o.count,frustumCulled:o.frustumCulled,visible:o.visible,
        sphere: bs?{c:[+bs.center.x.toFixed(2),+bs.center.y.toFixed(2),+bs.center.z.toFixed(2)],r:+bs.radius.toFixed(2)}:null,
        instMin:[+mnx.toFixed(1),+mny.toFixed(1),+mnz.toFixed(1)], instMax:[+mxx.toFixed(1),+mxy.toFixed(1),+mxz.toFixed(1)],
        parent:o.parent&&o.parent.name, matSide:o.material&&o.material.side, opacity:o.material&&o.material.opacity};
    }
    out.__player=[+P.x.toFixed(1),+P.z.toFixed(1)];
    out.__map=window.__MAPINFO?window.__MAPINFO():null;
    return out;
  });
  fs.writeFileSync('/tmp/cull.json', JSON.stringify(data,null,1));
  console.log('CULL_OK');
  // street camera, twice: as-is, then with frustumCulled=false on the four instanced sets
  const shoot = async (patchCull, outPath)=> {
    const d=await p.evaluate((patchCull)=>new Promise(res=>{ requestAnimationFrame(()=>{ try{
      const ws=window.__WS,ren=window.__REN,cam=window.__CAMOBJ; const P=window.__PLAYER.P;
      if(patchCull){ ['in_wall','in_trim','in_glass','in_gwin'].forEach(nm=>{ ws.traverse(o=>{ if(o.isInstancedMesh&&o.name===nm){ o.frustumCulled=false; } }); }); }
      try{ren.setPixelRatio(1);}catch(e){} ren.setSize(1280,720,false); cam.aspect=1280/720; cam.fov=72;
      const bx=(window.__BOXES||[]); let best={score:-1e9,ang:0};
      for(let i=0;i<64;i++){ const a=i*Math.PI*2/64, ux=Math.cos(a), uz=Math.sin(a); let sc=0;
        for(const o of bx){ const dx=o.x-P.x, dz=o.z-P.z, dd=Math.hypot(dx,dz); if(dd<1||dd>45) continue;
          const al=dx*ux+dz*uz; if(al<=0) continue; const lat=Math.abs(-dx*uz+dz*ux), half=(Math.max(o.w,o.d)/2);
          if(lat<half+0.6) sc+=Math.min(8,60/dd); }
        if(-sc>best.score) best={score:-sc,ang:a}; }
      const ux=Math.cos(best.ang), uz=Math.sin(best.ang);
      cam.position.set(P.x, cam.position.y, P.z);
      cam.lookAt(P.x+ux*30, cam.position.y-1.5, P.z+uz*30);
      cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); ren.render(ws,cam);
      res({d:ren.domElement.toDataURL('image/jpeg',0.88)});
    }catch(e){ res({err:String(e).slice(0,140)}); } }); }), patchCull);
    if(d.d) fs.writeFileSync(outPath, Buffer.from(d.d.split(',')[1],'base64'));
    return !!d.d;
  };
  console.log('FRAME_A', await shoot(false, '/downloads/cull-a.jpg'));
  console.log('FRAME_B', await shoot(true, '/downloads/cull-b.jpg'));
  console.log('FRAME_OK', !!d.d);
}catch(e){ console.log('FATAL', String(e).slice(0,160)); }
finally{ try{ console.log('CONSOLE '+JSON.stringify(LOGS.filter(l=>/interiors|world|chars|rror|failed/i.test(l)).slice(0,12))); }catch(e){} try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
