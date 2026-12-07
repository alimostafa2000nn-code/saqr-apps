import puppeteer from 'puppeteer-core';
try{
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.goto('about:blank'); console.log('LAUNCH OK');
await b.close();
}catch(e){ console.log('LAUNCH FAIL', String(e).slice(0,200)); }
