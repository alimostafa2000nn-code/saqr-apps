import puppeteer from 'puppeteer-core';
import fs from 'fs';
const pick = JSON.parse(fs.readFileSync('/tmp/pick.json','utf8'));
const stats = pick.map(h=>{
  const glass = h.parts.filter(p=>p.mat==='gwin').length;
  const steps = h.parts.filter(p=>p.mat==='slab' && p.walk>0.2 && p.walk<6).length;
  const furn = h.parts.filter(p=>p.mat==='furn').length;
  return { w:h.w, d:h.d, h:h.h, glass, steps, furn, floors: h.h>=5.2?2:1 };
});
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;background:#1b1a18;font-family:sans-serif;color:#e9e2d3}
.wrap{display:flex;gap:14px;padding:16px}
.card{background:#26241f;border:1px solid #3b372f;border-radius:8px;padding:10px}
h2{font-size:15px;margin:2px 0 6px;font-weight:600}
p{font-size:12px;margin:0 0 6px;color:#b9b1a0;direction:rtl}
.legend{font-size:12px;padding:0 16px 14px;color:#b9b1a0;direction:rtl}
.k{display:inline-block;width:10px;height:10px;margin:0 4px 0 12px;border-radius:2px;vertical-align:middle}
</style></head><body><div class="wrap" id="w"></div>
<div class="legend">مسقط أفقي من بيانات البيت نفسها (نفس أجزاء اللعبة) — مش لقطة شاشة.
<span class="k" style="background:#4a3f33"></span>حيطة
<span class="k" style="background:#8fd3ff"></span>شباك (فتحة في الحيطة)
<span class="k" style="background:#b0a48c"></span>سلم
<span class="k" style="background:#c08a4a"></span>أثاث
<span class="k" style="background:#39d353"></span>باب
</div>
<script>
const DATA = ${JSON.stringify(pick)};
const STATS = ${JSON.stringify(stats)};
const W = 400, H = 360, PAD = 26;
for (let i=0;i<DATA.length;i++){
  const h = DATA[i], st = STATS[i];
  const card = document.createElement('div'); card.className='card';
  const t = document.createElement('h2');
  t.textContent = (h.h>=5.2?'البيت الكبير':'بيت') + ' — ' + st.w.toFixed(0) + '×' + st.d.toFixed(0) + ' م';
  const p = document.createElement('p');
  p.textContent = (st.floors===2?'دورين':'دور واحد') + ' · باب واحد · ' + st.glass + ' شباك · سلم للسطح';
  const c = document.createElement('canvas'); c.width=W; c.height=H;
  card.appendChild(t); card.appendChild(p); card.appendChild(c);
  document.getElementById('w').appendChild(card);
  const g = c.getContext('2d');
  g.fillStyle='#14130f'; g.fillRect(0,0,W,H);
  const s = Math.min((W-2*PAD)/h.w, (H-2*PAD)/h.d);
  const cx=W/2, cz=H/2;
  const X = x => cx + (x - h.x)*s;
  const Z = z => cz + (z - h.z)*s;
  const rot = (px,pz)=>{ // world -> local
    const dx=px-h.x, dz=pz-h.z, c0=Math.cos(h.r), s0=Math.sin(h.r);
    return [dx*c0 - dz*s0, dz*c0 + dx*s0];
  };
  const draw = (p, fill, alpha) => {
    const [lx,lz] = rot(p.x,p.z);
    g.save(); g.globalAlpha = alpha===undefined?1:alpha;
    g.fillStyle = fill; g.fillRect(cx + lx*s - p.w*s/2, cz + lz*s - p.d*s/2, p.w*s, p.d*s);
    g.restore();
  };
  // أرضية
  for (const p of h.parts) if (p.mat==='slab' && p.walk>0 && p.walk<=0.2) draw(p,'#d9cfb8');
  // سلم
  for (const p of h.parts) if (p.mat==='slab' && p.walk>0.2 && Math.min(p.w,p.d)<=0.7) draw(p,'#b0a48c',0.95);
  // حيطان
  for (const p of h.parts) if (p.mat==='wall' && p.solid) draw(p,'#4a3f33');
  for (const p of h.parts) if (p.mat==='wall' && !p.solid) draw(p,'#9c8f78',0.35);
  for (const p of h.parts) if (p.mat==='frame') draw(p,'#7d7f7a',0.8);
  // شبابيك
  for (const p of h.parts) if (p.mat==='gwin') draw(p,'#8fd3ff',0.9);
  // أثاث
  for (const p of h.parts) if (p.mat==='furn') draw(p,'#c08a4a',0.9);
  // الباب: من بيانات الباب نفسها
  if (h.door) {
    const [dlx,dlz] = rot(h.door.x, h.door.z);
    const px = cx + dlx*s, pz = cz + dlz*s;
    const outLen = Math.hypot(dlx,dlz) || 1;
    g.fillStyle='#39d353';
    g.beginPath(); g.arc(px, pz, 7, 0, 6.3); g.fill();
    g.strokeStyle='#39d353'; g.lineWidth=2.5;
    g.beginPath(); g.moveTo(px,pz); g.lineTo(px + (dlx/outLen)*26, pz + (dlz/outLen)*26); g.stroke();
  }
  g.fillStyle='#cfc6b3'; g.font='bold 12px sans-serif';
  if (h.door) { const [dlx2,dlz2]=rot(h.door.x,h.door.z); g.fillText('باب', cx+dlx2*s+10, cz+dlz2*s-10); }
  {
    const st0 = h.parts.filter(p=>p.mat==='slab' && p.walk>0.2 && Math.min(p.w,p.d)<=0.7)[0];
    if (st0) { const [slx,slz]=rot(st0.x,st0.z); g.fillText('سلم', cx+slx*s+8, cz+slz*s); }
  }
  // حدود البيت
  g.strokeStyle='#5a5348'; g.setLineDash([4,4]); g.lineWidth=1;
  g.strokeRect(cx - h.w*s/2, cz - h.d*s/2, h.w*s, h.d*s); g.setLineDash([]);
  // مقياس
  g.strokeStyle='#6f675a'; g.lineWidth=1;
  g.beginPath(); g.moveTo(PAD, H-12); g.lineTo(PAD+5*s, H-12); g.stroke();
  g.fillStyle='#6f675a'; g.font='11px sans-serif'; g.fillText('٥ م', PAD+5*s/2-8, H-18);
}
window.__done = true;
</script></body></html>`;
fs.writeFileSync('/tmp/houseplan.html', html);
const b = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox','--disable-dev-shm-usage'] });
const pg = await b.newPage();
await pg.setViewport({ width: 3*416+34, height: 520, deviceScaleFactor: 2 });
await pg.goto('file:///tmp/houseplan.html', { waitUntil:'load' });
await pg.waitForFunction('window.__done === true', { timeout: 20000 });
await pg.screenshot({ path:'/downloads/houses-plan.png' });
await b.close();
console.log('saved /downloads/houses-plan.png', stats);
