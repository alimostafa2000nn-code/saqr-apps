/* خريطة عناصر الـHUD: مين فين، والمايك بيتعارض مع مين */
import puppeteer from 'puppeteer-core';
import http from 'http';
import fs from 'fs';
import path from 'path';
const WWW = '/downloads/maydan/www';
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  const p = path.join(WWW, u === '/' ? 'index.html' : decodeURIComponent(u));
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); r.end(); return; }
    const ext = path.extname(p);
    const t = { '.js': 'application/javascript', '.json': 'application/json', '.html': 'text/html', '.css': 'text/css' }[ext] || 'application/octet-stream';
    r.writeHead(200, { 'Content-Type': t }); r.end(d);
  });
}).listen(8795);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const pg = await b.newPage();
await pg.setViewport({ width: 720, height: 420 });
await pg.evaluateOnNewDocument(() => {
  try { localStorage.setItem('maydan_player_v1', JSON.stringify({ name: 'علي', glyph: 0, color: '#0a84ff' }));
    localStorage.setItem('maydan_gfx', 'low'); localStorage.removeItem('maydan_mic_off'); } catch (e) {}
});
await pg.goto('http://localhost:8795/?net=loop&role=host&room=hm', { waitUntil: 'domcontentloaded', timeout: 90000 });
for (let i = 0; i < 30; i++) { await new Promise(r => setTimeout(r, 1500)); const ok = await pg.evaluate('window.__NET ? window.__NET.state().count : -1').catch(() => -1); if (ok >= 1) break; }
await new Promise(r => setTimeout(r, 1500));
const map = await pg.evaluate(() => {
  const out = [];
  const mic = document.querySelector('[data-hud="mic"]');
  const mr = mic ? mic.getBoundingClientRect() : null;
  document.querySelectorAll('div,span,canvas').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return;
    if (r.right < 300 || r.top > 220) return;                 // بس الناحية اليمين فوق
    const st = getComputedStyle(e);
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) return;
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    out.push({ tag: e.tagName.toLowerCase(), hud: e.getAttribute('data-hud') || '', id: e.id || '',
      text: own.slice(0, 40), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
      fixed: st.position });
  });
  return { vw: innerWidth, vh: innerHeight, mic: mr ? { x: Math.round(mr.x), y: Math.round(mr.y), w: Math.round(mr.width), h: Math.round(mr.height) } : null, els: out };
});
console.log('viewport', map.vw, 'x', map.vh, '| mic', JSON.stringify(map.mic));
for (const e of map.els) {
  const overlap = map.mic && !(e.x + e.w <= map.mic.x || e.x >= map.mic.x + map.mic.w || e.y + e.h <= map.mic.y || e.y >= map.mic.y + map.mic.h);
  console.log((overlap ? '⚠ ' : '  ') + `${e.tag}#${e.id}${e.hud ? '[hud=' + e.hud + ']' : ''} ${e.x},${e.y} ${e.w}x${e.h} ${e.fixed} "${e.text}"`);
}
await b.close(); srv.close(); process.exit(0);
