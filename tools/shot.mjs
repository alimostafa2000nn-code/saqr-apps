#!/usr/bin/env node
/* أداة التصوير الرسمية لميدان صقر — مبنية على هارنس وكيل الخرايط (probe-tps.mjs).
   المبدأ: التصوير جوّه الصفحة نفسها (drawImage من كانفس الـrenderer على كانفس 2D
   وبعدين toDataURL) — مش page.screenshot. ده اللي بيمنع Target closed وبيخلي
   الفريم هو نفس الفريم اللي اللعبة رسمته.

   التشغيل:
     node tools/shot.mjs --map map_arena_saha --weapon akm --pose idle \
        --out /downloads/shot.png --size 960x540
   باراميترات:
     --map      خريطة (افتراضي map_arena_saha)
     --weapon   سلاح يتسلّم قبل التصوير (افتراضي: زي ما اللعبة بدأت)
     --pose     idle | run | crouch | prone
     --out      مسار PNG
     --size     WxH (افتراضي 960x540)
     --px --pz  مكان اللاعب · --yaw (درجات) · --pitch (درجات)
     --camdist  متر يتزاد على مسافة الكاميرا الافتراضية 3.4 (سالب = أقرب، الحد الآمن ~-1.5).
             أقل من 1.15 م بيخفي الموديل (اللعبة بتقلبه أول منظور) فمتقللش عن كده.
  --settle   ثواني استقرار بعد كل خطوة (افتراضي 8 بعد start، 2.5 بعد السلاح/الوضعية)
     --stamp    سطر زيادة على الفريم
     --keep     يسيب البراوزر مفتوح (تشخيص)
   الخروج: 0 لو الفريم اتكتب، 1 لو فشل أو الفريم فاضي.
*/
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'www');
const A = process.argv.slice(2);
const arg = (k, d) => { const i = A.indexOf('--' + k); return i >= 0 && A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : d; };
const has = (k) => A.includes('--' + k);
const MAP = arg('map', 'map_arena_saha');
const WEAPON = arg('weapon', '');
const POSE = arg('pose', 'idle');
const OUT = arg('out', '/downloads/shot.png');
const [W, H] = arg('size', '960x540').split('x').map(n => +n || 0);
const PX = arg('px', null), PZ = arg('pz', null), YAW = arg('yaw', null), PITCH = arg('pitch', null);
const LOOKAT = arg('lookat', null);            // "x,z" — نفس اصطلاح probe-tps
const CAMYAW = arg('camyaw', null);            // درجات: الكاميرا تلف حوالي اللاعب (مش اللاعب)
const CAMDIST = arg('camdist', null);
const HOLD = arg('hold', null);
const ADS = has('ads');                         // تصويب: P.ads = 1 قبل الفريم                // ثواني إمساك W في وضعية الجري قبل التصوير          // متر: يتزاد على 3.4 — سالب = أقرب (السلاح يبان أكبر)
const LK = LOOKAT ? LOOKAT.split(',').map(Number) : null;
if (has('help') || has('h') || (!A.length)) {
  console.log(`tools/shot.mjs — أداة التصوير الرسمية

  node tools/shot.mjs --map map_arena_saha --weapon akm --pose idle --out /downloads/shot.png

  --map      خريطة (افتراضي map_arena_saha)
  --weapon   سلاح يتسلّم قبل التصوير (takeWeapon ثم setWeapon)
  --pose     idle | run | crouch | prone
  --out      مسار PNG
  --size     WxH (افتراضي 960x540)
  --px --pz  مكان اللاعب بالمتر
  --lookat   "x,z" — اللاعب يبص على النقطة دي. نفس اصطلاح probe-tps (LOOKAT).
             ده اللي تفضّله: انت بتقول فين تبص، مش بتخمّن زاوية.
  --yaw      زاوية خام بالدرجات لو مش عايز --lookat:
             0 = بص ناحية -Z (جنوب حسب محور الماب: x شرق، z شمال)
             +90 = بص ناحية -X (غرب) · -90 = +X (شرق) · 180 = +Z (شمال)
             القيمة بتزيد = لف مع عقارب الساعة من فوق.
  --ads      يخلي اللاعب في وضع التصويب (P.ads = 1) — الكليب aim والماسورة في النص
  --pitch    زاوية الكاميرا بالدرجات (سالب = تحت)
  --camyaw   درجات: تلف الكاميرا حوالي اللاعب من غير ما تلفه هو (٠ = من ورا بالظبط).
             +30 = الكاميرا تطلع على جنب فتشوف السلاح مايل ~٣٠° بدل ما يدخل في العمق.
             ده اللي يتحسب بيه «زاوية مائلة»، مش --yaw.
  --settle   ثواني استقرار (افتراضي 8 بعد start، 2.5 بعد السلاح)
  --stamp    سطر زيادة على الفريم
  --keep     يسيب البراوزر مفتوح (تشخيص)`);
  process.exit(0);
}
const SETTLE0 = +arg('settle', 6) * 1000, SETTLE1 = 2500;
const STAMP = arg('stamp', '');
const PORT = 11000 + Math.floor(Math.random() * 400);
const T0 = Date.now(); const log = (m, o) => console.log('T+' + ((Date.now() - T0) / 1000).toFixed(1) + ' ' + m + (o ? ' ' + JSON.stringify(o) : ''));

const TYPES = { '.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.woff2':'font/woff2','.ogg':'audio/ogg','.wasm':'application/wasm' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; } r.writeHead(200, { 'content-type': TYPES[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(r => srv.listen(PORT, r));
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* كل تشغيل بيفتح صفحة جديدة ويقفلها — مفيش handle قديم بيفضل معلّق */
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 240000,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=' + W + ',' + H] });
let code = 1;
try {
  const p = await b.newPage();
  p.on('pageerror', e => log('PAGEERR ' + String(e).slice(0, 120)));
  await p.setViewport({ width: Math.min(W, 480), height: Math.min(H, 270), hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  await p.evaluateOnNewDocument(() => { try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
    localStorage.setItem('maydan_view', 'tps');
  } catch (e) {} });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 }); log('goto');
  /* استقصاء بدل waitForFunction: الصفحة بتعمل reload بعد ما الأصول تكبر، والـreload
     بيفصل الـframe فـwaitForFunction بترجع «frame got detached». الاستقصاء بيمسك نفسه. */
  let apiOk = false;
  for (let i = 0; i < 90 && !apiOk; i++) {
    try { apiOk = await p.evaluate(() => typeof window.__START_MATCH === 'function'); } catch (e) {}
    if (!apiOk) await sleep(1000);
  }
  if (!apiOk) throw new Error('__START_MATCH مش موجود بعد ٩٠ ثانية');
  log('api');
  const st = await p.evaluate(async (m) => { try { await window.__START_MATCH(m, { players: 1, bots: 2 }); return 'ok'; } catch (e) { return 'err ' + ((e && e.message) || e); } }, MAP);
  log('start', { st });
  await sleep(SETTLE0); log('settled');
  const gate = await p.evaluate((m) => ({ id: (window.__MAPLOADED && window.__MAPLOADED.id) || null, scale: window.__MAPLOADED && window.__MAPLOADED.scale, variant: window.__MAPLOADED && window.__MAPLOADED.variant }), MAP);
  if (gate.id !== MAP) throw new Error('الخريطة غلط: ' + JSON.stringify(gate));
  log('gate', gate);
  if (WEAPON) {
    /* الماتش بيبدأ بإيد فاضية: setWeapon بتبني موديل للسلاح الحالي، فلو مفيش سلاح
       بترجع من غير ما تعمل حاجة. الترتيب الصح: takeWeapon (بتحط السلاح في سلوت
       وتعمله equip) وبعدها setWeapon كخطة ب. */
    let got = null, how = null;
    for (let k = 0; k < 4 && got !== WEAPON; k++) {
      const r = await p.evaluate(async (w) => {
        const id = () => (window.__WPN && window.__WPN.state) ? window.__WPN.state().id : null;
        const wait = (ms) => new Promise(z => setTimeout(z, ms));
        const log = [];
        if (id() === w) return { id: w, how: 'already', log };
        try { if (window.__WPN && window.__WPN.takeWeapon) { window.__WPN.takeWeapon(w); log.push('take'); } } catch (e) { log.push('takeErr ' + ((e && e.message) || e)); }
        await wait(700);
        if (id() === w) return { id: w, how: 'takeWeapon', log };
        try { const rr = await Promise.race([window.__T.setWeapon(w), wait(8000).then(() => 'timeout')]); log.push('set ' + rr); } catch (e) { log.push('setErr ' + ((e && e.message) || e)); }
        await wait(800);
        return { id: id(), how: 'setWeapon', log };
      }, WEAPON);
      got = r.id; how = r.how;
      log('weapon_try', r);
      if (got !== WEAPON) await sleep(800);
    }
    if (got !== WEAPON) throw new Error('السلاح مطلوب ' + WEAPON + ' واللي في الإيد ' + got);
    log('weapon', { want: WEAPON, got, how });
    await sleep(SETTLE1);
  }
  const pose = await p.evaluate((a) => {
    const P = window.__PLAYER.P;
    if (a.px != null) P.x = +a.px; if (a.pz != null) P.z = +a.pz;
    if (a.lx != null && a.lz != null) P.yaw = Math.atan2(-(a.lx - P.x), -(a.lz - P.z));   // نفس probe-tps
    else if (a.yaw != null) P.yaw = +a.yaw * Math.PI / 180;
    if (a.camyaw != null) window.__CAMDBG = Object.assign(window.__CAMDBG || {}, { yaw: +a.camyaw * Math.PI / 180 });
    if (a.camdist != null) window.__CAMDBG = Object.assign(window.__CAMDBG || {}, { dist: +a.camdist });
    if (a.ads) { try { P.ads = 1; } catch (e) {} }
    if (a.pitch != null) { const v = +a.pitch * Math.PI / 180; if ('pitch' in P) P.pitch = v; if ('pitchCam' in P) P.pitchCam = v; if ('vPitch' in P) P.vPitch = v; }
    try { if (a.pose === 'crouch' || a.pose === 'prone') window.__PLAYER.toggleCrouch(); if (a.pose === 'prone') window.__PLAYER.toggleProne(); } catch (e) {}
    try { if (a.pose === 'run') window.__DBG.keys['KeyW'] = 1; } catch (e) {}
    return { pose: a.pose, x: +P.x.toFixed(2), z: +P.z.toFixed(2), yawDeg: +(P.yaw * 180 / Math.PI).toFixed(1),
      facing: a.lx != null ? ('lookat ' + a.lx + ',' + a.lz) : ('yaw ' + (a.yaw == null ? 'default' : a.yaw)),
      camyaw: a.camyaw == null ? 0 : +a.camyaw, camdist: a.camdist == null ? 0 : +a.camdist };
  }, { pose: POSE, px: PX, pz: PZ, yaw: YAW, pitch: PITCH, camyaw: CAMYAW, camdist: CAMDIST, ads: ADS, lx: LK ? LK[0] : null, lz: LK ? LK[1] : null });
  log('pose', pose);
  if (has('pick')) {
    const pk = (arg('pick', '') || '').split(',').map(Number);
    const res = await p.evaluate(([TX, TY, W2, H2]) => {
const cam = window.__CAMOBJ; const sc = window.__WS || (cam && cam.parent) || null;
if (!cam || !sc) return { err: 'no cam/scene' };
const V = cam.position.constructor;
const hits = [];
sc.updateMatrixWorld(true);
sc.traverse(o => {
  if (!o.isMesh || !o.visible) return;
  const mat = Array.isArray(o.material) ? o.material[0] : o.material;
  if (!mat) return;
  const g = o.geometry; if (!g) return;
  const c = new V(); o.getWorldPosition(c);
  let r = 1;
  try {
    if (!g.boundingSphere) g.computeBoundingSphere();
    r = (g.boundingSphere ? g.boundingSphere.radius : 1) * Math.max(o.scale.x || 1, o.scale.y || 1, o.scale.z || 1);
    if (o.isInstancedMesh && o.boundingSphere) r = o.boundingSphere.radius;
  } catch (e) {}
  const d = cam.position.distanceTo(c);
  if (d < r) return;
  const ndc = c.clone().project(cam);
  const sx = (ndc.x * 0.5 + 0.5) * W2, sy = (-ndc.y * 0.5 + 0.5) * H2;
  const rpx = (r / d) * (W2 * 0.5) / Math.tan((cam.fov || 60) * Math.PI / 360);
  if (Math.abs(sx - TX) > Math.max(6, rpx) || Math.abs(sy - TY) > Math.max(6, rpx)) return;
  const src = (mat.map && mat.map.image && (mat.map.image.currentSrc || mat.map.image.src)) || '';
  hits.push({ name: o.name || null, mat: mat.name || mat.type, hex: mat.color ? mat.color.getHexString() : null, tex: src.split('/').pop() || null, inst: !!o.isInstancedMesh, d: +d.toFixed(1), r: +r.toFixed(1), y: +c.y.toFixed(2) });
});
hits.sort((a, b) => a.d - b.d);
return { n: hits.length, hits: hits.slice(0, 6) };
    }, [pk[0], pk[1], W, H]);
    log('pick', res);
  }
  if (has('dump')) {
    const dump = await p.evaluate(() => {
      let sc = window.__SCENE || (window.__REN && window.__REN.scene) || (window.__CAMOBJ && window.__CAMOBJ.parent) || null;
      if (!sc && window.__COMPOSER && window.__COMPOSER.scene) sc = window.__COMPOSER.scene;
      if (!sc) return { err: 'no scene', tried: Object.keys(window).filter(k => k.startsWith('__')).slice(0, 40) };
      const big = []; let gd = 0, total = 0;
      sc.traverse(o => {
        if (!o.isMesh) return; total++;
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        const mn = (mat && (mat.name || mat.type)) || '';
        const ud = (mat && mat.userData) || {};
        const gp = o.geometry && o.geometry.parameters ? o.geometry.parameters : null;
        const g = gp ? [gp.width || 0, gp.height || 0, gp.depth || 0] : [0, 0, 0];
        const mx = Math.max(g[0], g[2]);
        if (ud.gdKind) gd++;
        if (mx > 100 || ud.gdKind) {
          const w2 = o.getWorldPosition(new o.position.constructor());
          big.push({ name: o.name || null, x: +w2.x.toFixed(1), y: +w2.y.toFixed(2), z: +w2.z.toFixed(1), mat: mn, gdKind: ud.gdKind || null, tex: !!(mat && mat.map), size: g.map(v => +v.toFixed(1)), vis: o.visible });
        }
      });
      big.sort((a, b) => Math.max(b.size[0], b.size[2]) - Math.max(a.size[0], a.size[2]));
      /* ميشات بيضا صغيرة على الأرض (سؤال الوالد على S55) */
      const white = [];
      sc.traverse(o => {
        if (!o.isMesh || !o.visible) return;
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!mat || !mat.color) return;
        const c = mat.color;
        if (!(c.r > 0.8 && c.g > 0.8 && c.b > 0.8)) return;
        const gp = o.geometry && o.geometry.parameters ? o.geometry.parameters : null;
        const mx = gp ? Math.max(gp.width || 0, gp.depth || 0, gp.height || 0) : 1;
        if (mx > 4) return;
        const w2 = o.getWorldPosition(new o.position.constructor());
        if (Math.abs(w2.x) > 34 || Math.abs(w2.z) > 34) return;
        white.push({ name: o.name || null, mat: mat.name || mat.type, hex: c.getHexString(), y: +w2.y.toFixed(2), x: +w2.x.toFixed(1), z: +w2.z.toFixed(1), size: mx ? +mx.toFixed(1) : null, op: mat.opacity, tr: !!mat.transparent, tex: !!mat.map, vc: !!mat.vertexColors });
      });
      const wsum = {};
      for (const w of white) {
        const k = (w.name || '-') + '|' + w.mat + '|' + (w.size || 0) + '|tex:' + (w.tex ? 1 : 0) + '|vc:' + (w.vc ? 1 : 0);
        if (!wsum[k]) wsum[k] = { n: 0, at: [], y: w.y, op: w.op };
        wsum[k].n++;
        if (wsum[k].at.length < 3) wsum[k].at.push([w.x, w.z]);
      }
      /* ميشات الحيطة/الحزام: أي ميش كبير أو بعيد عن المركز */
      const walls = [];
      sc.traverse(o => {
        if (!o.isMesh || !o.visible) return;
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!mat) return;
        const gp = o.geometry && o.geometry.parameters ? o.geometry.parameters : null;
        const mx = gp ? Math.max(gp.width || 0, gp.depth || 0) : 0;
        const w2 = o.getWorldPosition(new o.position.constructor());
        const far = Math.max(Math.abs(w2.x), Math.abs(w2.z));
        if (mx < 8 && far < 26) return;
        if (far > 60) return;
        walls.push({ name: o.name || null, mat: mat.name || mat.type, hex: mat.color ? mat.color.getHexString() : null, tex: !!mat.map, texName: mat.map && mat.map.name || null, y: +w2.y.toFixed(2), x: +w2.x.toFixed(1), z: +w2.z.toFixed(1), size: +mx.toFixed(1) });
      });
      const wm = {};
      for (const w of walls) { const k = (w.name || '-') + '|' + w.mat + '|' + w.hex + '|tex:' + (w.tex ? 1 : 0) + '|' + (w.texName || ''); if (!wm[k]) wm[k] = { n: 0, at: [], size: w.size }; wm[k].n++; if (wm[k].at.length < 2) wm[k].at.push([w.x, w.z]); }
      return { walls: Object.entries(wm).sort((a, b) => b[1].n - a[1].n).slice(0, 14).map(([k, v]) => k + ' ×' + v.n + ' size' + v.size + ' at ' + JSON.stringify(v.at)),
        total, gd, n: big.length, big: big.slice(0, 18), whiteN: white.length,
        whiteKinds: Object.entries(wsum).sort((a, b) => b[1].n - a[1].n).slice(0, 16).map(([k, v]) => k + ' ×' + v.n + ' y' + v.y + ' at ' + JSON.stringify(v.at)) };
    });
    log('dump', dump);
  }
  /* الريندر الهيدلس بطيء واللعبة بتحصر dt عند ٥٠ مللي، فالزمن الجيم بيجري أبطأ
     من الزمن الحقيقي: ٢.٥ ثانية مش كفاية إن P.v توصل سرعة الجري (٦) والكليب يتغيّر. */
  await sleep(POSE === 'run' ? (+(HOLD || 7) * 1000) : 800);
  await p.setViewport({ width: W, height: H, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  await sleep(1200);
  const shot = await p.evaluate((a) => new Promise(done => {
    let fired = false; const fin = v => { if (!fired) { fired = true; done(v); } };
    setTimeout(() => fin({ err: 'watchdog' }), 140000);
    requestAnimationFrame(() => { try {
      if (a.ads) { try { window.__PLAYER.P.ads = 1; } catch (e) {} }
      const R = window.__REN, cw = R.domElement.width, ch = R.domElement.height;
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      const g = cv.getContext('2d', { willReadFrequently: true });
      g.drawImage(R.domElement, 0, 0, cw, ch);
      const d = g.getImageData(0, 0, cw, ch).data;
      /* فحص الفريم الفاضي: نسبة السواد + مدى الإضاءة (فريم يونيفورم = مدى صغير) */
      let black = 0, mn = 255, mx = 0;
      for (let i = 0; i < d.length; i += 16) { const l = d[i] * 0.3 + d[i + 1] * 0.6 + d[i + 2] * 0.1; if (l < mn) mn = l; if (l > mx) mx = l; if (l < 10) black++; }
      const total = Math.floor(d.length / 16), range = Math.round(mx - mn);
      const pl = window.__PLAYER.P, w = (window.__WPN && window.__WPN.state) ? window.__WPN.state().id : '?';
      const label = a.map + ' · ' + w + ' · ' + a.pose + (a.ads ? ' · ADS' : '') + ' · cam' + (a.camyaw == null ? 0 : a.camyaw) + '° d' + (3.4 + Number(a.camdist || 0)).toFixed(1) + ' · ' + cw + 'x' + ch + (a.stamp ? ' · ' + a.stamp : '');
      g.textBaseline = 'top'; g.font = 'bold 14px monospace';
      const tw = g.measureText(label).width;
      g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillRect(6, 6, tw + 12, 22);
      g.fillStyle = '#00ff88'; g.fillText(label, 12, 11);
      try { if (a.pose === 'run') window.__DBG.keys['KeyW'] = 0; } catch (e) {}
      fin({ img: cv.toDataURL('image/png'), black, total, range, blackFrac: +(black / total).toFixed(3), map: (window.__MAPLOADED && window.__MAPLOADED.id) || null, weapon: w,
        player: [+pl.x.toFixed(2), +pl.y.toFixed(2), +pl.z.toFixed(2)],
        move: (window.__MOVESTATE ? window.__MOVESTATE() : null),
        pm: (window.__PM ? window.__PM() : null), tps: (window.__T && window.__T.tpsinfo) ? window.__T.tpsinfo() : null });
    } catch (e) { fin({ err: String((e && e.message) || e) }); } });
  }), { map: MAP, pose: POSE, stamp: STAMP, camyaw: CAMYAW, camdist: CAMDIST, ads: ADS });
  if (shot.err) throw new Error('التصوير فشل: ' + shot.err);
  const buf = Buffer.from(shot.img.split(',')[1], 'base64');
  if (shot.blackFrac > 0.9 || shot.range < 18) throw new Error('الفريم فاضي (سواد=' + shot.blackFrac + ' مدى=' + shot.range + ')');
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, buf);
  const meta = { ...shot }; delete meta.img;
  console.log('SHOT ' + JSON.stringify({ ok: true, out: OUT, bytes: buf.length, ...meta }));
  code = 0;
} catch (e) {
  console.log('SHOT ' + JSON.stringify({ ok: false, out: OUT, error: String((e && e.message) || e) }));
} finally {
  if (!has('keep')) { try { await b.close(); } catch (e) {} srv.close(); }
}
process.exit(code);
