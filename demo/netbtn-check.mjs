import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const WWW='/downloads/maydan/www';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const p=path.join(WWW,u==='/'?'index.html':decodeURIComponent(u));
 fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return;}const ext=path.extname(p);
 r.writeHead(200,{'Content-Type':{'.js':'application/javascript','.json':'application/json','.html':'text/html','.css':'text/css'}[ext]||'application/octet-stream'});r.end(d);});}).listen(8797);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required','--mute-audio']});
const pg=await b.newPage(); await pg.setViewport({width:720,height:420});
await pg.evaluateOnNewDocument(()=>{try{localStorage.setItem('maydan_player_v1',JSON.stringify({name:'علي',glyph:0,color:'#0a84ff'}));localStorage.setItem('maydan_gfx','low');}catch(e){}});
await pg.goto('http://localhost:8797/?net=loop&role=host&room=nb',{waitUntil:'domcontentloaded',timeout:90000});
for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,1500));const c=await pg.evaluate('window.__NET?window.__NET.state().count:-1').catch(()=>-1);if(c>=1)break;}
await new Promise(r=>setTimeout(r,1200));
console.log(await pg.evaluate(()=>{
  const n=document.getElementById('netbtn');
  const r=n?n.getBoundingClientRect():null;
  const all=[...document.querySelectorAll('div,span')].filter(e=>{const t=[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('');return /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(t);})
    .map(e=>e.tagName+'#'+(e.id||'')+' "'+[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent.trim()).join('')+'"');
  return JSON.stringify({netbtn: n?n.outerHTML.slice(0,140):null, rect: r?{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width)}:null, emojiEls: all.slice(0,8)}, null, 1);
}));
await b.close(); srv.close(); process.exit(0);
