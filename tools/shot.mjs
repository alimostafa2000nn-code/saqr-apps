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
     --size     WxH (افتراضي 640x360 — ٩٦٠×٥٤٠ بيقتل الكروم على الصندوق ده)
     --px --pz  مكان اللاعب · --yaw (درجات) · --pitch (درجات)
     --mixerpump N — يقدّم ميكسر الأنيميشن N خطوة ×٣٣ms بعد الوضعية (البيئة البطيئة بتجمّد الأنيميشن في الفريم الأول).
  --campos   "x,y,z" — كاميرا مطلقة عن طريق هوك __POSE (كائن {pos,look}، مش دالة).
  --camlook  "x,y,z" — نقطة النظر للكاميرا المطلقة. لازم الاتنين مع بعض.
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
let [W, H] = arg('size', '640x360').split('x').map(n => +n || 0);
/* ٩٩٥: سقف آمن — الصندوق ٢ جيجا رام وكور واحد على SwiftShader. أي مقاس أكبر من
   ٦٤٠×٣٦٠ بيموّت الـrenderer (Target closed) بعد ~١١٠ ثانية، وكل الوكلاء بيضيّعوا وقتهم.
   بنكبّر لتحت بنفس النسبة بدل ما نرفض، وبنقول للمستخدم. */
{
  const CAP_W = 640, CAP_H = 360;
  if (W * H > CAP_W * CAP_H) {
    const k = Math.sqrt((CAP_W * CAP_H) / (W * H));
    const nw = Math.max(160, Math.round(W * k / 2) * 2), nh = Math.max(90, Math.round(H * k / 2) * 2);
    console.log('SIZE clamp: ' + W + 'x' + H + ' -> ' + nw + 'x' + nh + ' (سقف آمن على الصندوق ده)');
    W = nw; H = nh;
  }
}   /* ٩٩٠: ٦٤٠×٣٦٠ الافتراضي — الصندوق ٢ جيجا رام وكور واحد */
const PX = arg('px', null), PZ = arg('pz', null), YAW = arg('yaw', null), PITCH = arg('pitch', null);
const LOOKAT = arg('lookat', null);            // "x,z" — نفس اصطلاح probe-tps
const CAMYAW = arg('camyaw', null);            // درجات: الكاميرا تلف حوالي اللاعب (مش اللاعب)
const CAMDIST = arg('camdist', null);
let CAMPOS = arg('campos', null);    /* "x,y,z" — كاميرا مطلقة عبر __POSE.pos (مش كاميرا اللاعب) */
const MIXPUMP = +arg('mixerpump', 0) || 0;   /* ٩٩٦: خطوات ٣٣ms نقدّم بيها الميكسر — البيئة البطيئة بتجمّد الأنيميشن */
let CAMLOOK = arg('camlook', null);  /* "x,y,z" — نقطة النظر عبر __POSE.look */
const HOLD = arg('hold', null);
const VARIANT = +arg('variant', 0) || 0;   /* ٩٩٧: variant مفروض — main.js:433 VBY_ID بيفرض ٤ على falcon، فمن غيره الأداة بتبني الساحل */
const ADS = has('ads');   /* --fast: يقصّر استقصاء الجاهزية لـ٢٫٥ث بدل ٦٠ — الخريطة بتاخد ~١١٥ث فمفيش وقت نضيّعه بعد الـpose */                         // تصويب: P.ads = 1 قبل الفريم                // ثواني إمساك W في وضعية الجري قبل التصوير          // متر: يتزاد على 3.4 — سالب = أقرب (السلاح يبان أكبر)
let PX_ = null, PZ_ = null, LK_ = null;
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
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=' + W + ',' + H,
    /* ٩٩٠: الصندوق ٢ جيجا رام من غير swap وكور واحد. الكروم كان بياخد SIGKILL
       (Target closed) لما الـheap يكبر — بنحدّ الـold space ونطفي حاجات بتاكل CPU. */
    '--js-flags=--max-old-space-size=1024','--disable-background-timer-throttling','--disable-renderer-backgrounding',
    '--disable-features=CalculateNativeWinOcclusion','--mute-audio','--hide-scrollbars'] });
let code = 1;
try {
  const p = await b.newPage();
  p.on('pageerror', e => log('PAGEERR ' + String(e).slice(0, 120)));
  await p.setViewport({ width: W, height: H, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });   /* ٩٩٠: من الأول بمقاس الفريم — الـresize قبل التصوير كان بيعيد تخصيص كل بفرة */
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
  const st = await p.evaluate(async (m, VARIANT) => { try { await window.__START_MATCH(m, Object.assign({ players: 1, bots: 2 }, VARIANT ? { variant: VARIANT } : {})); return 'ok'; } catch (e) { return 'err ' + ((e && e.message) || e); } }, MAP, VARIANT);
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
  if (has('cover')) {
    /* --cover <kind>: يقف قدام أول ساتر من النوع ده (مثلاً wood) ويبص عليه — للقطات القريبة */
    const kind = arg('cover', 'wood'), dist = +arg('coverdist', 4.2);
    const c = await p.evaluate((k) => { const l = (window.__COVER && window.__COVER.list()) || []; return l.filter(b => b.k === k)[+(0)] || null; }, kind);
    log('cover', c);
    if (c) {
      PX_ = c.x; PZ_ = c.z + dist; LK_ = [c.x, c.z];
      /* --camauto d,height,lookY[,off]: كاميرا مطلقة محسوبة من الساتر نفسه (السواتر مكانها بيتغيّر كل تشغيل)
         --stand [off]: اللاعب يقف عند طرف الساتر (مرجع ١٫٧م جانب المتراس) */
      const r = c.r || 0, nx = Math.sin(r), nz = Math.cos(r), lx = Math.cos(r), lz = -Math.sin(r);
      const ca = arg('camauto', null);
      if (ca) { const [d, hy, ly, off] = ca.split(',').map(Number); const o = off || 0;
        CAMPOS = [c.x + d * nx + o * lx, hy, c.z + d * nz + o * lz].join(',');
        CAMLOOK = [c.x, ly, c.z].join(','); log('camauto', { CAMPOS, CAMLOOK }); }
      if (has('stand')) { const so = +arg('stand', 0.4) || 0;
        PX_ = c.x + 1.45 * lx + so * nx; PZ_ = c.z - 1.45 * lz + so * nz; LK_ = [c.x, c.z]; log('stand', { PX_, PZ_ }); }
    }
  }
  const pose = await p.evaluate((a) => {
    /* ٩٩٤: الكاميرا المطلقة — __POSE كائن {pos:[x,y,z], look:[x,y,z]} بيتقرا كل فريم
       في main.js قبل الرندر. الأداة قبل كده ماكانتش بتستخدمه خالص، فكل الفريمات كانت
       من كاميرا اللاعب. */
    if (a.campos && a.camlook) {
      const cp = String(a.campos).split(',').map(Number), cl = String(a.camlook).split(',').map(Number);
      try { window.__POSE = { pos: cp, look: cl }; } catch (e) {}
    }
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
  }, { pose: POSE, campos: CAMPOS, camlook: CAMLOOK, px: PX_ != null ? PX_ : PX, pz: PZ_ != null ? PZ_ : PZ, yaw: YAW, pitch: PITCH, camyaw: CAMYAW, camdist: CAMDIST, ads: ADS, lx: LK_ ? LK_[0] : (LK ? LK[0] : null), lz: LK_ ? LK_[1] : (LK ? LK[1] : null) });
  log('pose', pose);
  if (MIXPUMP > 0) {
    const mp = await p.evaluate((n) => { try {
      const M = window.__PMODEL && window.__PMODEL(); const u = M && M.userData; const r = u && u.rig;
      if (!r || !r.mixer) return { err: 'no mixer' };
      for (let i = 0; i < n; i++) r.mixer.update(0.033);
      return { ok: true, t: +r.mixer.time.toFixed(2), cur: r.cur || null };
    } catch (e) { return { err: String(e && e.message || e) }; } }, MIXPUMP);
    log('mixerpump', mp);
  }
  if (CAMPOS && CAMLOOK) {
    /* إثبات إن الكاميرا اتحركت فعلاً: __CAM() بيقرا نفس الكاميرا اللي بترندر.
       من غير السطر ده أي حد بيقول «الهوك مش شغال» ومحدش عنده دليل. */
    const cb = await p.evaluate(() => { try { return window.__CAM ? window.__CAM() : null; } catch (e) { return null; } });
    await sleep(1400);
    const ca = await p.evaluate(() => { try { return window.__CAM ? window.__CAM() : null; } catch (e) { return null; } });
    log('cam before/after', { before: cb, after: ca });
    if (ca && cb && Math.abs(ca.x - cb.x) + Math.abs(ca.y - cb.y) + Math.abs(ca.z - cb.z) < 0.01) log('CAM WARN', 'الكاميرا ما اتحركتش — __POSE مش بيأثر');
  }   /* فريمين تلاتة بالوضعية الجديدة قبل التصوير */
  if (has('loot')) {
    /* --loot: ٣ عناصر لوت (common/rare/epic) قدام اللاعب مباشرة — للقطة قريبة لصندوق اللوت */
    const r = await p.evaluate(() => { const A = (window.__WPN && window.__WPN.addLoot) || (window.__T && window.__T.addLoot); if (!A) return 'no addLoot';
      const P = window.__PLAYER.P, fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = -fz, rz = fx;
      ['common', 'rare', 'epic'].forEach((t, i) => { const a = (i - 1) * 0.9; A('weapon', 'm416', P.x + fx * 2.4 + rx * a, P.z + fz * 2.4 + rz * a, t); });
      return 'ok'; });
    log('loot', { r }); await sleep(1500);
  }
  if (has('perf')) {
    const pf = await p.evaluate(() => {
      const out = {};
      try { out.calls = window.__CALLS ? window.__CALLS() : null; } catch (e) { out.callsErr = String(e && e.message || e); }
      try { out.perf = (window.__PERF && window.__PERF.state) ? window.__PERF.state() : null; } catch (e) { out.perfErr = String(e && e.message || e); }
      try { out.scene = (typeof window.__SCENESTATS === 'function') ? window.__SCENESTATS() : null; } catch (e) {}
      try { const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent); const t = {};
        sc.traverse(o => { if (!o.isMesh) return; const g = o.geometry; const n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
          let a = o, nm = ''; while (a) { if (a.name === 'cover_root' || /props/.test(a.name || '')) { nm = a.name; break; } a = a.parent; }
          if (nm) t[nm] = (t[nm] || 0) + n; }); out.propTris = t; } catch (e) {}
      return out;
    });
    log('perf', pf);
  }
  if (has('hide')) {
    const pat = arg('hide', '');
    const hn = await p.evaluate((pat) => {
      const cam = window.__CAMOBJ; const sc = window.__WS || (cam && cam.parent) || null;
      if (!sc) return -1;
      let k = 0;
      sc.traverse(o => { if (o.name && o.name.includes(pat) && o.visible) { o.visible = false; k++; } });
      return k;
    }, pat);
    log('hide', { pat, n: hn });
  }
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
  /* --ray "x,y;x,y": راي كاست حقيقي (تقاطع مثلثات) على البكسل — بيرجّع أقرب الميشات
     بالاسم والخامة والمسافة. ده اللي بيقول «مين اللي بيعمل اللون ده» بالظبط. */
  if (has('ray')) {
    const pts = (arg('ray', '') || '').split(';').map(s => s.split(',').map(Number));
    const res = await p.evaluate(([PTS, W2, H2]) => {
      const cam = window.__CAMOBJ; const sc = window.__WS || (cam && cam.parent) || null;
      if (!cam || !sc) return { err: 'no cam/scene' };
      const V = cam.position.constructor;
      sc.updateMatrixWorld(true);
      const out = [];
      for (const [TX, TY] of PTS) {
        const origin = cam.position.clone();
        const ndc = new V((TX / W2) * 2 - 1, -(TY / H2) * 2 + 1, 0.5);
        const dir = ndc.unproject(cam).sub(origin).normalize();
        const hits = [];
        const o2 = new V(), d2 = new V();
        sc.traverse(o => {
          if (!o.isMesh || !o.visible) return;
          const g = o.geometry, pos = g && g.attributes && g.attributes.position; if (!pos) return;
          const mats = [];
          if (o.isInstancedMesh) {
            const M = o.matrixWorld.constructor; const im = new M();
            const cnt = o.count || 0;
            for (let k = 0; k < cnt; k++) { o.getMatrixAt(k, im); mats.push(im.clone().premultiply(o.matrixWorld)); }
          } else mats.push(o.matrixWorld);
          const idx = g.index ? g.index.array : null;
          const n = idx ? idx.length : pos.count;
          const a = new V(), b = new V(), c = new V(), e1 = new V(), e2 = new V(), pv = new V(), tv = new V(), qv = new V();
          let best = null, bestW = null;
          for (const wm of mats) {
            const inv = wm.clone().invert();
            o2.copy(origin).applyMatrix4(inv);
            d2.copy(origin).add(dir).applyMatrix4(inv).sub(o2);
            for (let i = 0; i < n; i += 3) {
              const i0 = idx ? idx[i] : i, i1 = idx ? idx[i + 1] : i + 1, i2 = idx ? idx[i + 2] : i + 2;
              a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
              e1.subVectors(b, a); e2.subVectors(c, a);
              pv.crossVectors(d2, e2);
              const det = e1.dot(pv);
              if (Math.abs(det) < 1e-8) continue;
              const invd = 1 / det;
              tv.subVectors(o2, a);
              const u = tv.dot(pv) * invd;
              if (u < -1e-5 || u > 1.00001) continue;
              qv.crossVectors(tv, e1);
              const vv = d2.dot(qv) * invd;
              if (vv < -1e-5 || u + vv > 1.00001) continue;
              const t = e2.dot(qv) * invd;
              if (t > 1e-4 && (best === null || t < best)) { best = t; bestW = wm; }
            }
          }
          if (best === null) return;
          const mat = Array.isArray(o.material) ? o.material[0] : o.material;
          const src = (mat && mat.map && mat.map.image && (mat.map.image.currentSrc || mat.map.image.src)) || '';
          const wp = new V().setFromMatrixPosition(bestW);
          hits.push({ name: o.name || null, inst: !!o.isInstancedMesh, mat: (mat && (mat.name || mat.type)) || '',
            hex: mat && mat.color ? mat.color.getHexString() : null, tex: src.split('/').pop() || null,
            side: mat ? mat.side : null, op: mat ? mat.opacity : null,
            dist: +(best * d2.length()).toFixed(2), at: [+wp.x.toFixed(1), +wp.y.toFixed(2), +wp.z.toFixed(1)] });
        });
        hits.sort((a, b) => a.dist - b.dist);
        out.push({ at: [TX, TY], n: hits.length, hits: hits.slice(0, 4) });
      }
      return out;
    }, [pts, W, H]);
    log('ray', res);
  }
  /* --why x,y: مين اللي بيعمل اللون عند البكسل ده — بالقياس مش بالتخمين.
     بيجيب كل ميش بوكسه المتوقع على الشاشة شامل البكسل، بيرتّبهم بالقرب من الكاميرا،
     وبعدين يخفي أول ٣ واحد ورا التاني ويقيس نسبة السواد في مربع حوالين البكسل بعد كل إخفاء.
     اللي إخفاؤه بيرجّع المنطقة طبيعية = هو السبب. */
  if (has('why')) {
    const wy = (arg('why', '') || '').split(',').map(Number);
    const res = await p.evaluate(async ([TX, TY, W2, H2]) => {
      const cam = window.__CAMOBJ; const sc = window.__WS || (cam && cam.parent) || null;
      if (!cam || !sc) return { err: 'no cam/scene' };
      const R = window.__REN;
      const grab = () => { const cw = R.domElement.width, ch = R.domElement.height;
        const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
        const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(R.domElement, 0, 0, cw, ch); return g; };
      const darkFrac = (g, cx, cy, half) => { let n = 0, d = 0;
        const x0 = Math.max(0, Math.round(cx - half)), x1 = Math.min(g.canvas.width, Math.round(cx + half));
        const y0 = Math.max(0, Math.round(cy - half)), y1 = Math.min(g.canvas.height, Math.round(cy + half));
        const px = g.getImageData(x0, y0, x1 - x0, y1 - y0).data;
        for (let i = 0; i < px.length; i += 4) { d++; if (px[i] * 0.3 + px[i + 1] * 0.6 + px[i + 2] * 0.1 < 32) n++; }
        return +(n / Math.max(1, d)).toFixed(3); };
      const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      sc.updateMatrixWorld(true);
      const V = cam.position.constructor; const cand = [];
      sc.traverse(o => {
        if (!o.isMesh || !o.visible) return;
        const g = o.geometry; if (!g) return;
        const mat = Array.isArray(o.material) ? o.material[0] : o.material; if (!mat) return;
        try { if (!g.boundingBox) g.computeBoundingBox(); } catch (e) { return; }
        const bb = g.boundingBox; if (!bb) return;
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, behind = 0;
        for (let k = 0; k < 8; k++) {
          const v = new V(k & 1 ? bb.max.x : bb.min.x, k & 2 ? bb.max.y : bb.min.y, k & 4 ? bb.max.z : bb.min.z);
          v.applyMatrix4(o.matrixWorld); v.project(cam);
          if (v.z > 1) behind++;
          const sx = (v.x * 0.5 + 0.5) * W2, sy = (-v.y * 0.5 + 0.5) * H2;
          x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
        }
        if (behind >= 8) return;
        if (TX < x0 - 1 || TX > x1 + 1 || TY < y0 - 1 || TY > y1 + 1) return;
        const c = new V(); o.getWorldPosition(c);
        const src = (mat.map && mat.map.image && (mat.map.image.currentSrc || mat.map.image.src)) || '';
        cand.push({ o, name: o.name || null, mat: mat.name || mat.type, hex: mat.color ? mat.color.getHexString() : null,
          tex: src.split('/').pop() || null, d: +cam.position.distanceTo(c).toFixed(1),
          box: [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)] });
      });
      cand.sort((a, b) => a.d - b.d);
      const darkBefore = darkFrac(grab(), TX, TY, 40);
      const tried = [];
      for (const c of cand.slice(0, 3)) {
        c.o.visible = false; await frame();
        tried.push({ name: c.name, mat: c.mat, hex: c.hex, tex: c.tex, d: c.d, box: c.box, darkAfter: darkFrac(grab(), TX, TY, 40) });
        c.o.visible = true;
      }
      await frame();
      return { at: [TX, TY], n: cand.length, darkBefore, tried,
        top: cand.slice(0, 6).map(c => ({ name: c.name, mat: c.mat, hex: c.hex, tex: c.tex, d: c.d, box: c.box })) };
    }, [wy[0], wy[1], W, H]);
    log('why', res);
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
  await sleep(POSE === 'run' ? (+(HOLD || 7) * 1000) : (has('fast') ? 300 : 800));
  await sleep(has('fast') ? 400 : 1200);
  /* ٩٩٠: استنى لحد ما الكانفس يطلع صورة حقيقية بدل ما ننام مدة ثابتة ونصوّر سواد */
  const ready = await p.evaluate(async (WAITMAX) => {
    const R = window.__REN; if (!R || !R.domElement) return { err: 'no renderer' };
    const t0 = performance.now();
    const cv = document.createElement('canvas'); cv.width = 160; cv.height = 90;
    const g = cv.getContext('2d', { willReadFrequently: true });
    const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    let last = 0;
    while (performance.now() - t0 < WAITMAX) {
      try { g.drawImage(R.domElement, 0, 0, 160, 90);
        const d = g.getImageData(0, 0, 160, 90).data; let mn = 255, mx = 0;
        for (let i = 0; i < d.length; i += 4) { const l = d[i] * 0.3 + d[i + 1] * 0.6 + d[i + 2] * 0.1; if (l < mn) mn = l; if (l > mx) mx = l; }
        last = Math.round(mx - mn);
        if (last >= 18) return { ok: true, ms: Math.round(performance.now() - t0), range: last };
      } catch (e) { return { err: String(e && e.message || e) }; }
      await frame();
    }
    return { ok: false, ms: Math.round(performance.now() - t0), range: last };
  }, has('fast') ? 1000 : 60000);
  log('ready', ready);
  let shot = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
  shot = await p.evaluate((a) => new Promise(done => {
    let fired = false; const fin = v => { if (!fired) { fired = true; done(v); } };
    setTimeout(() => fin({ err: 'watchdog' }), 95000);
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
      const label = a.map + ' · ' + w + ' · ' + a.pose + (a.ads ? ' · ADS' : '') + (a.campos ? ' · CAM ' + a.campos + ' -> ' + a.camlook : ' · cam' + (a.camyaw == null ? 0 : a.camyaw) + '° d' + (3.4 + Number(a.camdist || 0)).toFixed(1)) + ' · ' + cw + 'x' + ch + (a.stamp ? ' · ' + a.stamp : '');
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
  const bad = !shot || !!shot.err || shot.blackFrac > 0.9 || shot.range < 18;
  log('capture', { attempt, bad, blackFrac: shot && shot.blackFrac, range: shot && shot.range, err: shot && shot.err });
  if (!bad) break;
  await sleep(1500);
  }
  try { await p.evaluate(() => { if (window.__POSE_RESET) window.__POSE_RESET(); }); } catch (e) {}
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
