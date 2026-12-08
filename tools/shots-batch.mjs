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
const NBOTS = A.includes('--bots') ? Math.max(0, +(arg('bots', '0')) || 0) : 2;   // ٠ بوت = فريم قياس نضيف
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
  /* ٩٨٧: فريم قياس حتمي — بذرة ثابتة لـMath.random من أول تحميل الصفحة.
     من غيرها اللوت والسبان بيغيّروا الفريم ١٠-٢٠ ألف تراينجل بين رن ورن. */
  const SEED = arg('seed', '');
  if (SEED) await p.evaluateOnNewDocument((sd) => {
    let st = (sd >>> 0) || 1;
    Math.random = function () { st = (st * 1664525 + 1013904223) >>> 0; return st / 4294967296; };
  }, +SEED);
  if (has('freezeperf')) await p.evaluateOnNewDocument(() => { window.__NOAUTOPERF = true; });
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
  const st = await p.evaluate(async (a) => { try { await window.__START_MATCH(a.m, { players: 1, bots: a.bots }); return 'ok'; } catch (e) { return 'err ' + ((e && e.message) || e); } }, { m: MAP, bots: NBOTS });
  log('start', { st });
  await sleep(SETTLE0); log('settled');
  /* ٩٨٧: تثبيت الجودة — السكالر التلقائي في perf.js بينزّل الجودة على الجهاز الضعيف
     (١-٥ fps في الهارنس)، وده بيغيّر مقاس ماب الظل والتكستشرات بين رن ورن. */
  if (has('q')) { try { await p.evaluate((q) => { try { window.__PERF && window.__PERF.quality && window.__PERF.quality(q); } catch (e) {} }, arg('q', 'mid')); log('q-pinned'); } catch (e) {} }
  /* ٩٨٩: استنى التحميل يخلص — الميشات كانت لسه بتتضاف وقت التصوير (٩٢٣ ↔ ٩٤٨ ميش
     بين رن ورن). بنستنى «بصمة تحميل» تفضل ثابتة ٣ قراءات متتالية قبل أي قياس. */
  if (has('waitloaded')) {
    let prev = '', stable = 0;
    for (let i = 0; i < 40 && stable < 3; i++) {
      const sig = await p.evaluate(() => {
        const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent) || null;
        let n = 0; try { sc && sc.traverse(o => { if (o.isMesh || o.isInstancedMesh) n++; }); } catch (e) {}
        const E = window.__ENVDBG || {};
        return n + '|' + (E.merged || 0) + '|' + (E.started || 0) + '|' + ((E.loadFail || []).length);
      });
      if (sig === prev) stable++; else { stable = 0; prev = sig; }
      if (stable < 3) await sleep(1000);
    }
    log('loaded', { sig: prev, stable });
  }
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
  const BATCH = arg('batch', '');
  const ITEMS = BATCH ? JSON.parse(fs.readFileSync(BATCH, 'utf8'))
    : [{ out: OUT, px: PX, pz: PZ, yaw: YAW, pitch: PITCH, camyaw: CAMYAW, camdist: CAMDIST, lookat: LOOKAT, stamp: STAMP }];
  console.log('BATCH n=' + ITEMS.length);
  for (const it of ITEMS) {
  /* ٩٨٠: --bots N (الافتراضي ٢) + it.botsview: الكاميرا بتقف قدام أقرب بوت.
     الهدف: قياس كلفة سلاح البوت على فريم فيه بوتات حقيقية مش فريم فاضي. */
  if (it.botsview) {
    const bp = await p.evaluate(() => {
      let arr = [];
      try { arr = (window.__BOTS && window.__BOTS()) || []; } catch (e) {}
      return { n: arr.length, list: arr.slice(0, 10) };
    });
    log('BOTS', bp);
    if (bp.list.length) {
      const b0 = bp.list[0];
      it.eye = [+b0.x + 3.2, 1.75, +b0.z + 3.2];
      it.look = [+b0.x, 1.15, +b0.z];
    }
  }
  await p.evaluate((v) => { window.__CALLSONLY = v; }, !!it.callsonly);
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
  }, { pose: POSE, px: (it.px == null ? null : +it.px), pz: (it.pz == null ? null : +it.pz), yaw: (it.yaw == null ? null : +it.yaw), pitch: (it.pitch == null ? null : +it.pitch), camyaw: (it.camyaw == null ? null : +it.camyaw), camdist: (it.camdist == null ? null : +it.camdist), ads: false, lx: (it.lookat ? +String(it.lookat).split(',')[0] : null), lz: (it.lookat ? +String(it.lookat).split(',')[1] : null) });
  log('pose', pose);
  if (has('census')) {
    const cen = await p.evaluate(() => {
      const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent);
      const rows = [];
      if (sc) sc.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        const g = o.geometry; if (!g) return;
        const tri = g.index ? g.index.count / 3 : ((g.attributes && g.attributes.position) ? g.attributes.position.count / 3 : 0);
        const inst = o.isInstancedMesh ? (o.count || 1) : 1;
        let vis = o.visible !== false; let q = o.parent;
        while (vis && q) { if (q.visible === false) vis = false; q = q.parent; }
        const mat = Array.isArray(o.material) ? o.material.map(m => m && m.name).join('|') : ((o.material && o.material.name) || '?');
        let chain = [], qq = o; for (let k = 0; k < 3 && qq; k++) { chain.push(qq.name || (qq.type || '?')); qq = qq.parent; }
        rows.push({ n: o.name || '', p: chain.join('<'), t: o.isInstancedMesh ? 'inst' : 'mesh', tri: Math.round(tri), i: inst, cs: !!o.castShadow, v: vis, m: mat });
      });
      const agg = {};
      for (const r of rows) {
        const base = (r.n || 'anon').replace(/[0-9]+/g, '#').replace(/#+/g, '#');
        const key = (r.t === 'inst' ? 'INST ' : 'MESH ') + base + ' [' + r.m + ']';
        const a = agg[key] || (agg[key] = { k: key, n: 0, tri: 0, csN: 0, csTri: 0 });
        a.n++; a.tri += r.tri * r.i; if (r.cs) { a.csN++; a.csTri += r.tri * r.i; }
      }
      let tot = 0, totTri = 0, csTri = 0, inst = 0, instN = 0;
      for (const r of rows) { if (!r.v) continue; tot++; totTri += r.tri * r.i; if (r.cs) csTri += r.tri * r.i; if (r.t === 'inst') { inst++; instN += r.i; } }
      const top = Object.values(agg).sort((x, y) => y.tri - x.tri).slice(0, 22).map(a => ({ k: a.k.slice(0, 70), n: a.n, tri: a.tri, csTri: a.csTri }));
      const anon = rows.filter(r => r.v && !r.n).slice(0, 26).map(r => ({ p: r.p, m: r.m, tri: r.tri, i: r.i, cs: r.cs }));
      return { visibleMeshes: tot, instancedMeshes: inst, instances: instN, totalTris: totTri, shadowTris: csTri, top, anon };
    });
    log('CENSUS', cen);
    if (it.nocapture) continue;
  }

  if (has('cullcheck')) {
    const cc = await p.evaluate(() => {
      const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent) || null;
      if (!sc) return { err: 'no scene' };
      let n = 0, noCull = 0, noCullTri = 0, big = 0; const ncList = [];
      const huge = [];
      sc.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        n++;
        const g = o.geometry;
        if (!g) return;
        if (!g.boundingSphere) { try { g.computeBoundingSphere(); } catch (e) { return; } }
        const bs = g.boundingSphere;
        if (!bs) return;
        const sx = Math.max(Math.abs(o.scale.x) || 1, Math.abs(o.scale.y) || 1, Math.abs(o.scale.z) || 1);
        const r = bs.radius * sx;
        const tri = (g.index ? g.index.count / 3 : (g.attributes && g.attributes.position ? g.attributes.position.count / 3 : 0)) * (o.isInstancedMesh ? (o.count || 1) : 1);
        if (o.frustumCulled === false) { noCull++; noCullTri += tri; if (ncList.length < 40) ncList.push({ n: (o.name || '(unnamed)').slice(0, 26), tri: Math.round(tri), r: Math.round(r) }); }
        if (r > 25) { big++; if (huge.length < 12) huge.push({ n: (o.name || '(unnamed)').slice(0, 30), r: Math.round(r), tri: Math.round(tri), cull: o.frustumCulled !== false }); }
      });
      ncList.sort((a, b) => b.tri - a.tri);
      return { meshes: n, frustumCulledFalse: noCull, noCullTri: Math.round(noCullTri), bigRadius25m: big, huge, noCullTop: ncList.slice(0, 12) };
    });
    log('CULLCHECK', cc);
  }
  if (has('trisum')) {
    const ts = await p.evaluate(() => {
      const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent) || null;
      if (!sc) return { err: 'no scene' };
      const PREF = ['char_', 'wpn_', 'in_', 'veh_', 'wa_', 'env_', 'map_', 'bot_', 'fp_', 'loot_'];
      const sum = {}; const noPrefix = {}; const npx = {}; const unn = []; let total = 0, meshes = 0, casters = 0, casterTri = 0;
      const triOf = (o) => { const g = o.geometry; if (!g) return 0; const t = g.index ? g.index.count / 3 : ((g.attributes && g.attributes.position) ? g.attributes.position.count / 3 : 0); return t * (o.isInstancedMesh ? (o.count || 1) : 1); };
      sc.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        meshes++;
        const t = Math.round(triOf(o));
        total += t;
        if (o.castShadow) { casters++; casterTri += t; }
        const nm = o.name || '';
        const hit = PREF.find(p => nm.indexOf(p) === 0);
        const k = hit || 'NOPREFIX';
        sum[k] = sum[k] || { tri: 0, n: 0 };
        sum[k].tri += t; sum[k].n++;
        if (!hit) { const k2 = nm || '(unnamed)'; noPrefix[k2] = (noPrefix[k2] || 0) + t;
          npx[k2] = npx[k2] || { tri: 0, n: 0, x: null, z: null, y: null, r: null, cnt: 0 };
          const rec = npx[k2]; rec.tri += t; rec.n++;
          const gg = o.geometry; let rr = null; if (gg) { if (!gg.boundingSphere) { try { gg.computeBoundingSphere(); } catch (err) {} } rr = gg && gg.boundingSphere ? gg.boundingSphere.radius : null; }
          const e = o.matrixWorld.elements;
          if (rec.x === null) { rec.x = Math.round(e[12]); rec.y = Math.round(e[13]); rec.z = Math.round(e[14]); rec.r = rr === null ? null : Math.round(rr * 10) / 10; }
          rec.cnt = o.isInstancedMesh ? (o.count || 0) : 1;
          if (!nm) unn.push({ tri: t, cnt: rec.cnt, r: rr === null ? null : Math.round(rr * 10) / 10, x: Math.round(e[12]), y: Math.round(e[13]), z: Math.round(e[14]), par: (o.parent && (o.parent.name || o.parent.type)) || '', mat: (o.material && (o.material.name || o.material.type)) || '', cast: !!o.castShadow, geo: (o.geometry && o.geometry.type) || '' }); }
      });
      const top = Object.entries(noPrefix).sort((a, b) => b[1] - a[1]).slice(0, 20).map(([k]) => ({ k: k.slice(0, 34), tri: npx[k].tri, n: npx[k].n, x: npx[k].x, y: npx[k].y, z: npx[k].z, r: npx[k].r, cnt: npx[k].cnt }));
      const rows = Object.entries(sum).sort((a, b) => b[1].tri - a[1].tri).map(([k, v]) => ({ k, tri: v.tri, n: v.n }));
      const unnByPar = {}; for (const u of unn) { const key = (u.par || '?') + '|' + (u.mat || '?'); unnByPar[key] = unnByPar[key] || { tri: 0, n: 0 }; unnByPar[key].tri += u.tri; unnByPar[key].n++; }
      const unnAgg = Object.entries(unnByPar).sort((a, b) => b[1].tri - a[1].tri).slice(0, 14).map(([k, v]) => ({ k, tri: v.tri, n: v.n }));
      const unnTop = unn.sort((a, b) => b.tri - a.tri).slice(0, 14);
      return { meshes, casters, casterTri, total, rows, top, unnAgg, unnTop };
    });
    log('TRISUM', ts);
  }
  if (has('shadowstats')) {
    const ss = await p.evaluate(() => {
      const sc = window.__WS || (window.__CAMOBJ && window.__CAMOBJ.parent) || null;
      if (!sc) return { err: 'no scene' };
      let meshes = 0, casters = 0, casterTri = 0, allTri = 0;
      const chars = [];
      const triOf = (o) => { const g = o.geometry; if (!g) return 0; return g.index ? g.index.count / 3 : ((g.attributes && g.attributes.position) ? g.attributes.position.count / 3 : 0); };
      sc.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        meshes++;
        const t = triOf(o) * (o.isInstancedMesh ? (o.count || 1) : 1);
        allTri += t;
        if (o.castShadow) { casters++; casterTri += t; }
        const mn = (o.material && o.material.name) || '';
        const nm = o.name || '';
        if (/^mil_|char_rocketbox|^wpn_glove/.test(mn) || /^char_/.test(nm)) chars.push({ n: nm.slice(0, 28), m: mn.slice(0, 20), tri: Math.round(t), cast: !!o.castShadow });
      });
      return { meshes, casters, casterTri: Math.round(casterTri), allTri: Math.round(allTri), charMeshes: chars.slice(0, 14), charCount: chars.length,
        sunCast: !!(window.__LIGHT && 0) };
    });
    log('SHADOWSTATS', ss);
  }
  if (has('perf')) {
    const pf = await p.evaluate(() => {
      const out = {};
      try { out.calls = window.__CALLS ? window.__CALLS() : null; } catch (e) { out.callsErr = String(e && e.message || e); }
      if (!window.__CALLSONLY) { try { out.perf = (window.__PERF && window.__PERF.state) ? window.__PERF.state() : null; } catch (e) { out.perfErr = String(e && e.message || e); } }
      try { out.scene = (typeof window.__SCENESTATS === 'function') ? window.__SCENESTATS() : null; } catch (e) {}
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
  await sleep(it.settle ? (+it.settle * 1000) : 2600);
  await p.setViewport({ width: W, height: H, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  await sleep(1200);
  const shot = await p.evaluate((a) => new Promise(done => {
    let fired = false; const fin = v => { if (!fired) { fired = true; done(v); } };
    setTimeout(() => fin({ err: 'watchdog' }), 140000);
    requestAnimationFrame(() => { try {
      if (a.ads) { try { window.__PLAYER.P.ads = 1; } catch (e) {} }
      const R = window.__REN, cw = R.domElement.width, ch = R.domElement.height;
      if (a.eye) { const cam = window.__CAMOBJ, sc = window.__WS || (cam && cam.parent);
        cam.position.set(a.eye[0], a.eye[1], a.eye[2]);
        cam.lookAt(a.look[0], a.look[1], a.look[2]);
        if (a.fov) { cam.fov = a.fov; cam.updateProjectionMatrix(); }
        cam.updateMatrixWorld(true); if (sc) R.render(sc, cam); }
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
      if (!a.nolabel) { g.textBaseline = 'top'; g.font = 'bold 14px monospace';
      const tw = g.measureText(label).width;
      g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillRect(6, 6, tw + 12, 22);
      g.fillStyle = '#00ff88'; g.fillText(label, 12, 11); }
      try { if (a.pose === 'run') window.__DBG.keys['KeyW'] = 0; } catch (e) {}
      fin({ img: cv.toDataURL('image/png'), black, total, range, blackFrac: +(black / total).toFixed(3), map: (window.__MAPLOADED && window.__MAPLOADED.id) || null, weapon: w,
        env: (window.__ENVDBG || null), scale: (window.__MAPLOADED && window.__MAPLOADED.scale) || null,
        cam: (window.__CAMOBJ ? [+window.__CAMOBJ.position.x.toFixed(1), +window.__CAMOBJ.position.y.toFixed(1), +window.__CAMOBJ.position.z.toFixed(1)] : null),
        player: [+pl.x.toFixed(2), +pl.y.toFixed(2), +pl.z.toFixed(2)],
        move: (window.__MOVESTATE ? window.__MOVESTATE() : null),
        pm: (window.__PM ? window.__PM() : null), tps: (window.__T && window.__T.tpsinfo) ? window.__T.tpsinfo() : null });
    } catch (e) { fin({ err: String((e && e.message) || e) }); } });
  }), { map: MAP, pose: POSE, stamp: (it.stamp || ''), camyaw: (it.camyaw == null ? null : +it.camyaw), camdist: (it.camdist == null ? null : +it.camdist), ads: false, nolabel: !!it.nolabel, eye: (it.eye || null), look: (it.look || null), fov: (it.fov || null) });
  if (shot.err) throw new Error('التصوير فشل: ' + shot.err);
  const buf = Buffer.from(shot.img.split(',')[1], 'base64');
  if (shot.blackFrac > 0.9 || shot.range < 18) console.log('WARN فريم فاضي؟ ' + it.out + ' سواد=' + shot.blackFrac + ' مدى=' + shot.range);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(it.out, buf);
  const meta = { ...shot }; delete meta.img;
  console.log('SHOT ' + JSON.stringify({ ok: true, out: it.out, bytes: buf.length, ...meta }));
  code = 0;
  }
} catch (e) {
  console.log('SHOT ' + JSON.stringify({ ok: false, out: OUT, error: String((e && e.message) || e) }));
} finally {
  if (!has('keep')) { try { await b.close(); } catch (e) {} srv.close(); }
}
process.exit(code);
