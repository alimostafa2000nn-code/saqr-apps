import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const PORT=8961, root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]); if(u==='/')u='/index.html'; const f=path.join(root,u);
  fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end('x');return;} r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); r.end(d); }); });
await new Promise(res=>srv.listen(PORT,res));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const log=m=>process.stdout.write('[v6] '+m+'\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:200000,
  args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=915,412']});
try{
  const p=await b.newPage(); await p.setViewport({width:915,height:412,hasTouch:true,isMobile:true});
  await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_firstrun_v1',JSON.stringify({done:true,step:99}));localStorage.setItem('maydan_tutorial_v1',JSON.stringify({done:true,at:99}));localStorage.setItem('maydan_view','tps');}catch(e){}});
  await p.goto(`http://127.0.0.1:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction('window.__START_MATCH',{timeout:60000,polling:300}); log('ready');
  await p.evaluate(async()=>{ try{window.__GFXSET&&window.__GFXSET('low')}catch(e){} await window.__START_MATCH('map_classic_falcon',{}); });
  await sleep(7000);
  const r=await p.evaluate(()=>{
    const j=window.__SCALED_MAP||{}; const cover=j.cover||[]; const walls=j.walls||[];
    const sp=[]; for(const t of ['team_a','team_b']) for(const o of ((j.spawns&&j.spawns[t])||[])) sp.push(o.position);
    // أقرب مسافة أفقية من السبان لأي غطا (المستطيل بنصف أبعاده)
    const clear=sp.map(([x,,z])=>{
      let best=1e9;
      for(const c of cover){ const hw=(c.size?.[0]||0)/2, hd=(c.size?.[2]||0)/2;
        const dx=Math.max(Math.abs(x-c.position[0])-hw,0), dz=Math.max(Math.abs(z-c.position[2])-hd,0);
        best=Math.min(best, Math.hypot(dx,dz)); }
      return +best.toFixed(2);
    });
    // تماثل ١٨٠°: لكل صندوق، هل فيه نظير على (x→-x, z→-z)؟
    let noMirror=0, inside=0;
    const HW=22.5, HD=39;
    for(const c of cover){
      const mx=-c.position[0], mz=-c.position[2];
      const has=cover.some(o=>Math.abs(o.position[0]-mx)<0.05 && Math.abs(o.position[2]-mz)<0.05);
      if(!has){ noMirror++; if(Math.abs(c.position[0])<HW-0.5 && Math.abs(c.position[2])<HD-0.5) inside++; }
    }
    // tri
    let tri=0; const ws=window.__WS; if(ws) ws.traverse(o=>{ if(o.isMesh&&o.geometry){ const g=o.geometry; tri += (g.index? g.index.count : (g.attributes&&g.attributes.position? g.attributes.position.count:0))/3; }});
    return {variant:window.__MAPINFO&&window.__MAPINFO(), cover:cover.length, walls:walls.length, spawns:sp.length,
            clearMin:Math.min(...clear), clearAll:clear, noMirror, noMirrorInside:inside,
            tri:Math.round(tri), calls:window.__CALLS?window.__CALLS():null};
  });
  log(JSON.stringify(r));
  fs.writeFileSync(process.argv[2]||'/downloads/arena6-verify.jpg',Buffer.from(await p.screenshot({type:'jpeg',quality:75,encoding:'base64'}),'base64'));
  log('shot ok');
}catch(e){ log('FATAL '+String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} try{srv.close();}catch(e){} }
