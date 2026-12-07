import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const root=path.resolve('www');
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.glb':'model/gltf-binary','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';const f=path.join(root,u);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end('x');return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(8818,res));
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=900,500']});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
await p.goto('http://127.0.0.1:8818/index.html',{waitUntil:'load',timeout:40000});
await p.waitForFunction('window.__MODES&&window.__SET&&window.__PLAYER',{timeout:40000});
const out={};
await p.evaluate(()=>{window.__MODES.start({mode:'classic',playerCount:4,countdown:0,host:true})});
await new Promise(r=>setTimeout(r,1200));
out.fov0=await p.evaluate(()=>window.__CAMFOV());
await p.evaluate(()=>{window.__PLAYER.P.ads=1});
await new Promise(r=>setTimeout(r,900));
out.fovAds=await p.evaluate(()=>+window.__CAMFOV().toFixed(2));
await p.evaluate(()=>{window.__PLAYER.P.ads=0});
await new Promise(r=>setTimeout(r,900));
out.fovBack=await p.evaluate(()=>+window.__CAMFOV().toFixed(2));
// pause test: hold forward 500ms closed vs open
await p.evaluate(()=>{window.__DBG.keys['KeyW']=true});
await new Promise(r=>setTimeout(r,600));
const z1=await p.evaluate(()=>+window.__PLAYER.P.z.toFixed(3));
await p.evaluate(()=>{try{window.__SET.open()}catch(e){}});
const open=await p.evaluate(()=>{try{return window.__SET.open&&1}catch(e){return 0}});
const z2=await p.evaluate(()=>+window.__PLAYER.P.z.toFixed(3));
await new Promise(r=>setTimeout(r,600));
const z3=await p.evaluate(()=>+window.__PLAYER.P.z.toFixed(3));
await p.evaluate(()=>{window.__DBG.keys['KeyW']=false;try{window.__SET.close()}catch(e){}});
out.pause={z1,z2,z3,movedClosed:+(z1-z2).toFixed(3),movedOpen:+(z2-z3).toFixed(3)};
out.beige=await p.evaluate(()=>{
  const res=[];const els=[...document.querySelectorAll('*')];
  for(const e of els){const cs=getComputedStyle(e);const bw=parseFloat(cs.borderTopWidth)||parseFloat(cs.borderLeftWidth)||0;
    const st=cs.borderStyle||'';const col=cs.borderTopColor||cs.borderLeftColor||'';
    const r=e.getBoundingClientRect();
    if(bw>0&&/dashed|dotted/.test(st)&&r.width>40&&r.height>40){
      const m=col.match(/rgba?\((\d+), (\d+), (\d+)/);
      if(m){const [_,R,G,B]=m.map(Number);const beigeish=R>140&&G>120&&B<G+60&&Math.abs(R-G)<70;if(beigeish)res.push({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,40),w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y),col,st,pos:cs.position,z:cs.zIndex})}
    }}
  return res.slice(0,8);
});
out.errs=errs.slice(0,3);
console.log(JSON.stringify(out));
await b.close(); srv.close();
