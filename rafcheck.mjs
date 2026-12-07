import puppeteer from 'puppeteer-core';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cfgs=[
 {n:'A plain headless=new', a:['--no-sandbox','--disable-dev-shm-usage']},
 {n:'B +anti-throttle', a:['--no-sandbox','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--disable-features=CalculateNativeWinOcclusion']},
 {n:'C +swiftshader+vsync-off', a:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--disable-features=CalculateNativeWinOcclusion','--disable-gpu-vsync','--disable-frame-rate-limit','--window-size=412,915']},
 {n:'D old headless', a:['--no-sandbox','--disable-dev-shm-usage','--headless=old','--disable-background-timer-throttling','--disable-renderer-backgrounding']},
];
for(const c of cfgs){
  let b;
  try{
    b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:c.a});
    const p=await b.newPage();
    await p.setViewport({width:412,height:915});
    await p.goto('about:blank');
    const r=await p.evaluate(async()=>{let n=0;const t0=performance.now();const tick=()=>{n++;requestAnimationFrame(tick)};requestAnimationFrame(tick);await new Promise(r=>setTimeout(r,1500));return {frames:n,ms:Math.round(performance.now()-t0)}});
    console.log(c.n,'->',JSON.stringify(r));
  }catch(e){console.log(c.n,'-> ERR',e.message.slice(0,90))}
  try{await b.close()}catch(e){}
}
