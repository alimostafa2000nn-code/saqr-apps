// probe-real3.mjs — اللعبة الحقيقية: مسار «ابدأ» الكامل (التالي → كارت واو → ابدأ)، لقطة TPS بكاميرا اللعب،
// وبعدها ٥ إيموت من الهود الحقيقي بكاميرا كاملة للجسم. كل لقطة عليها ستامب (HEAD + الخريطة + variant).
import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const OUT = process.argv[2] || '/downloads/real3';
const STAMP = process.env.STAMP || 'no-stamp';
const EMOTES = (process.env.EMOTES || 'dance_robot,dance_hiphop,dance_floss,dance_clap,dance_victory').split(',');
const CARD = process.env.CARD || 'map_classic_falcon';
const PORT = 9200 + Math.floor(Math.random() * 60), root = path.resolve('www');
const types = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html'; const f = path.join(root, u);
  fs.readFile(f, (e, d) => { if (e) { console.log('404', u); r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(res => srv.listen(PORT, res));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1280,720'] });
try {
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720, hasTouch: true });
  p.on('pageerror', e => console.log('PAGEERR', String(e).slice(0, 200)));
  p.on('console', m => { const t = m.text(); if (/error|Error|undefined/.test(t)) console.log('CONSOLE', t.slice(0, 160)); });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 })); localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 })); localStorage.setItem('maydan_view', 'tps'); localStorage.removeItem('maydan_gun_tune2'); } catch (e) {} });
  await p.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'domcontentloaded', timeout: 50000 });
  await p.evaluate(() => { window.__PD = (el) => { const r = el.getBoundingClientRect(); const o = { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1, pointerType: 'touch', isPrimary: true }; el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new PointerEvent('pointerup', o)); }; });
  await sleep(4500);
  const dump = await p.evaluate(() => [...document.querySelectorAll('button,[role=button],.btn,.card,.it,div,span')].map(el => { const t = (el.textContent || '').trim(); const r = el.getBoundingClientRect(); return (t && t.length <= 26 && r.width > 30 && r.height > 16) ? t : null; }).filter(Boolean).slice(0, 30));
  console.log('ENTRY', JSON.stringify([...new Set(dump)]));

  // ١) «العب»
  const enter = await p.evaluate(() => { for (const el of document.querySelectorAll('button,[role=button],.btn,div')) { const t = (el.textContent || '').trim(); const r = el.getBoundingClientRect(); if (r.width < 40 || r.height < 20) continue; if (/^(العب|لعب|ابدأ اللعب|ابدأ)$/.test(t)) { window.__PD(el); return t; } } return null; });
  console.log('ENTER', JSON.stringify(enter)); await sleep(2500);

  // ٢) اسم اللاعب لو ظهر
  const named = await p.evaluate(() => { const inp = document.querySelector('input'); if (inp) { inp.focus(); inp.value = 'علي'; inp.dispatchEvent(new Event('input', { bubbles: true })); return 'typed'; } return 'no-input'; });
  console.log('NAME', named);

  // ٣) اللوبي → «التالي: اختيار الوضع»
  const step1 = await p.evaluate(() => { for (const el of document.querySelectorAll('button,[role=button],.btn,div')) { const t = (el.textContent || '').trim(); if (!/التالي/.test(t) || t.length > 24) continue; const r = el.getBoundingClientRect(); if (r.width < 40) continue; window.__PD(el); return t; } return null; });
  console.log('STEP1', JSON.stringify(step1)); await sleep(1800);
  const dump2 = await p.evaluate(() => ({ cards: [...document.querySelectorAll('[data-map]')].map(e => e.getAttribute('data-map')), begin: !!document.querySelector('[data-begin]'), texts: [...new Set([...document.querySelectorAll('div,span')].map(e => (e.textContent || '').trim()).filter(t => t && t.length < 18))].slice(0, 30) }));
  console.log('STEP2DOM', JSON.stringify(dump2));

  // ٤) كارت واو
  const card = await p.evaluate((id) => { const el = document.querySelector('[data-map="' + id + '"]'); if (!el) return null; const r = el.getBoundingClientRect(); if (r.width < 10) return 'zero-rect'; window.__PD(el); return 'pd ' + id + ' @' + Math.round(r.left) + ',' + Math.round(r.top); }, CARD);
  console.log('CARD', JSON.stringify(card)); await sleep(1200);

  // ٥) «ابدأ»
  const begin = await p.evaluate(() => { const el = document.querySelector('[data-begin]'); if (!el) return null; window.__PD(el); return 'pd begin'; });
  console.log('BEGIN', JSON.stringify(begin));

  // ٦) استنى العالم
  let st = null;
  for (let i = 0; i < 20; i++) {
    await sleep(1500);
    st = await p.evaluate(() => ({ player: !!(window.__PLAYER && window.__PLAYER.P), mapinfo: (window.__MAPINFO ? window.__MAPINFO() : null), y: (window.__PLAYER && window.__PLAYER.P ? +window.__PLAYER.P.y.toFixed(2) : null), phase: (window.__PHASE ? window.__PHASE() : null), panel: !!document.querySelector('#modes-flow') && document.querySelector('#modes-flow').style.display, desc: (window.__DESC && window.__DESC.state ? window.__DESC.state() : null) }));
    console.log('WAIT', i, JSON.stringify(st));
    /* الكائن __DESC بيفضل موجود (phase idle) — الشرط على الأرض والقراءة بس */
    if (st.player && st.mapinfo && st.y !== null && st.y < 3) break;
  }
  await sleep(3000);
  const shotA = OUT + '-tps.png';
  await p.screenshot({ path: shotA });
  const meta = await p.evaluate(() => ({ mapinfo: (window.__MAPINFO ? window.__MAPINFO() : null), view: (window.__VIEW ? window.__VIEW.get() : null), gun: (window.__GUNINFO || null), cur: (window.__PM ? window.__PM().cur : null), phase: (window.__PHASE ? window.__PHASE() : null), hud: { hp: (document.querySelector('#sq-hp') ? true : false), emote: !!document.getElementById('sq-emote') }, cam: (function () { const c = window.__CAMOBJ; return c ? { pos: [+c.position.x.toFixed(2), +c.position.y.toFixed(2), +c.position.z.toFixed(2)], fov: c.fov } : null; })() }));
  console.log('SHOT_TPS', shotA, JSON.stringify(meta));

  // ٧) الإيموتات من الهود الحقيقي
  for (const id of EMOTES) {
    const r = await p.evaluate((id) => {
      const box = document.getElementById('sq-emote'); if (!box) return { err: 'no-emote-hud' };
      const opener = box.querySelector('.btn'); if (opener && !box.classList.contains('open')) opener.click();
      const items = [...box.querySelectorAll('.it')];
      const order = ['dance_robot', 'dance_hiphop', 'dance_floss', 'dance_clap', 'dance_victory'];
      const i = order.indexOf(id); const btn = items[i]; if (!btn) return { err: 'no-item ' + i, n: items.length, labels: items.map(e => e.textContent) };
      btn.click(); return { clicked: btn.textContent, idx: i, n: items.length };
    }, id);
    await sleep(320);
    const shot = await p.evaluate((S) => new Promise(res => { requestAnimationFrame(() => { try {
      const ws = window.__WS, ren = window.__REN, cam = window.__CAMOBJ, P = window.__PLAYER.P, bx = (window.__BOXES || []);
      try { ren.setPixelRatio(1); } catch (e) {} ren.setSize(1280, 720, false);
      cam.aspect = 1280 / 720; cam.fov = 45;
      let best = { score: 1e9, ang: 0 };
      for (let i = 0; i < 64; i++) {
        const a = i * Math.PI * 2 / 64, ux = Math.cos(a), uz = Math.sin(a); let score = 0;
        for (const o of bx) { const dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz); if (d < 0.5 || d > 6) continue; const along = dx * ux + dz * uz; if (along <= 0) continue; const lat = Math.abs(-dx * uz + dz * ux), half = (Math.max(o.w, o.d) / 2) + 0.5; if (lat < half) score += 10 / d; }
        if (score < best.score) best = { score, ang: a };
      }
      const ux = Math.cos(best.ang), uz = Math.sin(best.ang), D = 3.8;
      cam.position.set(P.x + ux * D, P.y + 1.35, P.z + uz * D); cam.lookAt(P.x, P.y + 0.95, P.z);
      cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); ren.render(ws, cam);
      const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720;
      const g = c2.getContext('2d'); g.drawImage(ren.domElement, 0, 0, 1280, 720);
      g.font = 'bold 20px monospace'; g.textBaseline = 'bottom';
      g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillRect(10, 640, g.measureText(S).width + 18, 34);
      g.fillStyle = '#00ff88'; g.fillText(S, 18, 670);
      res({ d: c2.toDataURL('image/jpeg', 0.9), cur: (window.__PM ? window.__PM().cur : null), gunVis: (function () { const pm = window.__PMODEL && window.__PMODEL(); const gg = pm && pm.userData && pm.userData.heldGun; return gg ? !!gg.visible : null; })(), clear: +best.score.toFixed(2), cam: [+cam.position.x.toFixed(1), +cam.position.z.toFixed(1)] });
    } catch (e) { res({ err: String(e).slice(0, 160) }); } }); }), STAMP + ' | ' + id);
    if (shot.err) { console.log('ERR', id, JSON.stringify(r), shot.err); continue; }
    const f = OUT + '-' + id.replace('dance_', '') + '.jpg';
    fs.writeFileSync(f, Buffer.from(shot.d.split(',')[1], 'base64'));
    console.log('EMOTE', id, JSON.stringify(r), 'cur=' + shot.cur, 'gunVis=' + shot.gunVis, 'clear=' + shot.clear, f);
  }
  await sleep(4200);
  await p.screenshot({ path: OUT + '-after.png' });
  console.log('SHOT_AFTER', OUT + '-after.png');
} finally { await b.close(); srv.close(); }
