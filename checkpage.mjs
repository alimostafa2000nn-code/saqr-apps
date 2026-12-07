import fs from 'fs';
import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',protocolTimeout:120000,
  args:['--no-sandbox','--disable-dev-shm-usage','--window-size=412,915']});
try{
  const p=await b.newPage(); await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true});
  await p.goto('https://alimostafa2000nn-code.github.io/saqr-apps/',{waitUntil:'networkidle2',timeout:60000});
  await new Promise(r=>setTimeout(r,2500));
  const card=await p.evaluate(()=>{const c=document.querySelector('.card[data-id="maydan"]'); if(!c)return null; const r=c.getBoundingClientRect(); return {text:c.textContent.trim().slice(0,80),rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]};});
  fs.writeFileSync('/downloads/page-list.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  await p.evaluate(()=>{const c=document.querySelector('.card[data-id="maydan"]'); if(c) c.click();});
  await new Promise(r=>setTimeout(r,900));
  const d=await p.evaluate(()=>{const dl=document.getElementById('d-dl'); const det=document.getElementById('detail'); return {hidden:det.hidden, dlText:dl.textContent, dlHref:dl.href, dlShown:getComputedStyle(dl).display, ver:document.getElementById('d-ver').textContent, name:document.getElementById('d-name').textContent, noteHidden:document.getElementById('d-note').hidden};});
  fs.writeFileSync('/downloads/page-detail.png',Buffer.from(await p.screenshot({encoding:'base64'}),'base64'));
  console.log(JSON.stringify({card,detail:d},null,1));
}catch(e){ console.log('FATAL',String(e).slice(0,200)); }
finally{ try{await b.close();}catch(e){} }
