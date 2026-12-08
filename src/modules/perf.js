// perf.js — تقليل الـdraw calls وLOD بالمسافة للمشاهد البعيدة.
// وحدة مستقلة: register('perf',{init,update}) — مش بتلمس أي ملف تاني.
// اللي بتقراه من ctx: scene, camera, worldMeshes
// اللي بتعمله: تجميع الميشات المتكررة (نفس الجيومتري + نفس الماتيريال) في InstancedMesh واحد،
//   وإخفاء الأصل منها بدل حذفه (التصادم وprops.js بيفضلوا شايفينه).
import * as THREE from 'three';
import { register, on } from '../shared.js';

const S = {
  ctx: null, root: null, built: false, info: null, epoch: 0,
  lod: [], lodAt: 0, lodPos: new THREE.Vector3(1e9, 1e9, 1e9), groups: 0,
  hidden: [],   // ٩٠٢: الأصول اللي الدفعة خفتها — لازم ترجّع في reset
  // قياس وتكيّف
  device: null, frames: [], lastT: 0, p50: 0, p95: 0, fps: 0,
  worst: [], mark: null, markUntil: 0, scale: 1, post: true,
  slowRuns: 0, fastRuns: 0, stage: 0, heatHint: false, capMs: 0, capAt: 0, forced: null,
  hist: { '<20': 0, '20-33': 0, '33-50': 0, '50+': 0 },
};

const LOD_R = 85;            // مدى ظهور الديكور الصغير (متر)
const LOD_R2 = LOD_R * LOD_R;
const LOD_STEP = 8;          // نعيد الحساب لما الكاميرا تتحرك 8 متر

// بصمة الجيومتري: كل نسخة من نفس الأصول بتتحمّل بجيومتري جديد، فالمقارنة بالبصمة مش بالـuuid
function sig(g) {
  const pos = g.attributes.position;
  g.computeBoundingBox();
  const bb = g.boundingBox;
  const d = bb ? [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z].map(v => v.toFixed(2)).join(',') : '';
  const idx = g.index ? g.index.count : 0;
  return pos.count + '|' + idx + '|' + d;
}

function sameLook(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.type !== b.type) return false;
  const ma = a.map ? a.map.uuid : '', mb = b.map ? b.map.uuid : '';
  if (ma !== mb) return false;
  if (a.color && b.color && a.color.getHex() !== b.color.getHex()) return false;
  if ((a.roughness ?? 1) !== (b.roughness ?? 1)) return false;
  if ((a.metalness ?? 0) !== (b.metalness ?? 0)) return false;
  if (!!a.transparent !== !!b.transparent) return false;
  if ((a.opacity ?? 1) !== (b.opacity ?? 1)) return false;
  if ((a.alphaTest || 0) !== (b.alphaTest || 0)) return false;
  if (a.side !== b.side) return false;
  if (a.vertexColors !== b.vertexColors) return false;
  return true;
}

function ready(ctx) {
  return !!(ctx && ctx.scene && ctx.worldMeshes && ctx.worldMeshes.length > 3);
}

/* ٩٠١: تصفير الدفعات. قبل كده build كان بيشتغل مرة واحدة على خريطة الإقلاع وبيفضل في المشهد،
   فالخريطة الجديدة (clearMapGeometry) بتتشال وهي بتسيب الدفعات القديمة عايمة في الهوا. */
function reset(reason) {
  /* ٩٠٢: الدفعة المخفية لازم ترجّع أصولها. على مسار loadMap من غير clearMapGeometry (الهارنس
     والنت-پلاي) الأصول بتفضل في worldMeshes، وbuild بيفلتر على visible — يعني من غير السطور دي
     كانت هتفضل مخفية للأبد والخريطة الجديدة تطلع ناقصة وهي شبه سليمة. */
  for (const m of S.hidden) { try { m.visible = true; } catch (e) {} }
  S.hidden.length = 0;
  const root = S.root;
  if (root) {
    for (const im of root.children.slice()) {
      try { root.remove(im); } catch (e) {}
      try { if (im.geometry && im.geometry.userData && im.geometry.userData.perfClone) im.geometry.dispose(); } catch (e) {}
      try { if (im.dispose) im.dispose(); } catch (e) {}
    }
    try { if (root.parent) root.parent.remove(root); } catch (e) {}
  }
  S.root = null; S.built = false; S.groups = 0; S.info = null;
  S.lod.length = 0; S.lodPos.set(1e9, 1e9, 1e9);
  S.epoch = S.ctx ? (S.ctx.mapEpoch || 0) : 0;
  try { console.log('[perf] reset: ' + (reason || '')); } catch (e) {}
}

function build(ctx) {
  const root = new THREE.Group();
  root.name = 'perf_root';
  ctx.scene.add(root);
  S.root = root;

  const buckets = new Map();
  for (const m of ctx.worldMeshes) {
    if (!m || !m.isMesh || m.isInstancedMesh || m.isSkinnedMesh) continue;
    if (!m.visible) continue;
    if (Array.isArray(m.material) || !m.material) continue;
    const g = m.geometry;
    if (!g || !g.attributes || !g.attributes.position) continue;
    const key = sig(g);
    let a = buckets.get(key);
    if (!a) buckets.set(key, a = []);
    a.push(m);
  }

  let inst = 0, hidden = 0, tris = 0, unified = 0, skipped = 0;
  for (const all of buckets.values()) {
    if (all.length < 2) continue;
    const g0 = all[0];
    const mat0 = g0.material;
    const list = all.filter(m => sameLook(m.material, mat0));
    if (list.length < 2) continue;
    if (list.length !== all.length) unified += all.length - list.length;
    let im = null;
    try {
    /* ٩٠١: الدفعة بتمتلك نسخة من الجيومتري — clearMapGeometry بيعمل dispose لجيومتري المشهد،
       ولو الدفعة كانت شايلاه كانت هتفضل بحاجة ميتة. */
    const geo = g0.geometry.clone();
    geo.userData.perfClone = true;
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const size = bb ? Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z) : 99;

    im = new THREE.InstancedMesh(geo, mat0, list.length);   // ٩٠٢: من غير const — كانت بتظلّل im الخارجي فالـcatch ما كانش بيوصل الدفعة النص-مبنية
    im.name = 'perf_inst';
    im.castShadow = g0.castShadow;
    im.receiveShadow = g0.receiveShadow;
    /* دفعة مدموجة من كل المشهد: مواقعها منشرة على الخريطة، فقصّ الدفعة كوحدة
       بكرتها الأصلية بيشيلها كلها. القص مابيفيدش هنا أصلاً. */
    im.frustumCulled = false;
    if (typeof im.computeBoundingSphere === 'function') { try { im.computeBoundingSphere(); } catch (e) { } }

    const mats = [];
    list.forEach((m, i) => {
      m.updateWorldMatrix(true, false);
      im.setMatrixAt(i, m.matrixWorld);
      mats.push(m.matrixWorld.clone());
    });
    im.instanceMatrix.needsUpdate = true;
    root.add(im);
    inst++; hidden += list.length;
    const idx = geo.index ? geo.index.count / 3 : (geo.attributes.position.count / 3);
    tris += Math.round(idx) * list.length;

    // LOD: الديكور الصغير بس (أقل من 2.5 متر) بيتشال بعد 85 متر
    if (size < 2.5) {
      S.lod.push({ im, mats, pts: mats.map(mx => new THREE.Vector3().setFromMatrixPosition(mx)) });
    }
    /* ٩٠٢: الإخفاء آخر سطر في الدالة. كان قبل الـLOD، فأي رمية بعديه (الـLOD أو أي حاجة تتحط
       هنا بعد كده) كانت بتسيب الأصول مخفية والدفعة اتشالت. القاعدة: اللي بيخفي هو آخر حاجة. */
    for (const m of list) { m.visible = false; S.hidden.push(m); }
    } catch (e) {
      skipped++;
      for (const m of list) { try { m.visible = true; } catch (e0) {} }   // ٩٠٢: الـcatch بيوصل list
      try { if (im) { root.remove(im); if (im.geometry && im.geometry.userData && im.geometry.userData.perfClone) im.geometry.dispose(); if (im.dispose) im.dispose(); } } catch (e2) {}
      try { console.warn('[perf] batch skipped: ' + (e && e.message)); } catch (e3) {}
    }
  }

  S.groups = inst;
  S.info = {
    instanced: inst,
    leftover: unified,
    meshesHidden: hidden,
    lodGroups: S.lod.length,
    lodRadius: LOD_R,
    tris,
  };
}

function applyLod(cam) {
  const p = cam.position;
  const tmp = new THREE.Matrix4();
  for (const g of S.lod) {
    let n = 0;
    for (let i = 0; i < g.pts.length; i++) {
      if (g.pts[i].distanceToSquared(p) < LOD_R2) {
        tmp.copy(g.mats[i]);
        g.im.setMatrixAt(n++, tmp);
      }
    }
    if (n !== g.im.count) {
      g.im.count = n;
      g.im.instanceMatrix.needsUpdate = true;
    }
  }
}

// ---------- قياس الجهاز ----------
function classify(renderer) {
  const d = { weak: false, why: [], gpu: '', cores: 0, mem: 0, dpr: 0, mobile: false };
  try {
    const gl = renderer && renderer.getContext ? renderer.getContext() : null;
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      d.gpu = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : (gl.getParameter(gl.RENDERER) || ''));
    }
    if (typeof navigator !== 'undefined') {
      d.cores = navigator.hardwareConcurrency || 0;
      d.mem = navigator.deviceMemory || 0;
      d.mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent || '');
    }
    d.dpr = (typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1) || 1;
  } catch (e) { /* ignore */ }
  const g = d.gpu.toLowerCase();
  /* ٨٩٩: مفيش حكم من اسم الكرت على Mali-G5x. Mali-G52 وG57 هما كروت أشهر موبايلات ٢٠٢٠–٢٠٢٢،
     والحكم عليهم من رقم الموديل كان بيقفل البوست — والـgrade جوّاه — للجلسة كلها قبل ما يتقاس
     فريم واحد. اللي فضل: Mali-T وPowerVR وVideoCore (قديمة فعلاً) وAdreno ٥٠٠–٥٩٩. */
  if (/mali-t|adreno.*[0-5][0-9][0-9]|powervr|videocore/.test(g)) { d.weak = true; d.why.push('gpu'); }
  if (d.cores && d.cores <= 4) { d.weak = true; d.why.push('cores'); }
  if (d.mem && d.mem <= 4) { d.weak = true; d.why.push('mem'); }
  if (d.mobile && d.dpr >= 2.5) { d.weak = true; d.why.push('dpr'); }
  return d;
}

// ---------- تطبيق مقياس الرزوليوشن ----------
// لما البوست بروسيسنج مقفول بنقدر نصغّر بافر الريندر مباشرة (أكبر مكسب على موبايل ضعيف).
// مع البوست شغال محتاج سطر من المهندس (composer.setSize) — مسجّل في PATCH.md.
function applyScale(renderer, sc) {
  if (!renderer) return false;
  // ٥٨٠: مع البوست بروسيسنج مش بنمنع التصغير — بنصغّر بافرات الـcomposer نفسها
  // (الرندر بيحصل على دقة أقل والصورة بتتكبر للشاشة). ده أكبر مكسب على الموبايل.
  if (S.post) {
    try {
      if (typeof window !== 'undefined' && typeof window.__POSTSIZE === 'function') return window.__POSTSIZE(sc) === true;
    } catch (e) { /* ignore */ }
    return false;
  }
  try {
    const w = (typeof innerWidth !== 'undefined' ? innerWidth : 960);
    const h = (typeof innerHeight !== 'undefined' ? innerHeight : 540);
    renderer.setPixelRatio(Math.max(0.5, Math.min((typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1), 2)) * sc);
    renderer.setSize(w, h, false);
    return true;
  } catch (e) { return false; }
}

function setPost(on) {
  S.post = !!on;
  try { if (typeof window.__VP === 'function') window.__VP({ post: !!on, gtao: !!on, bloom: false }); } catch (e) {}
}

// تطبيق جودة على الرندر — داخلي، مش بيثبّت حاجة
function applyQ(q) {
  try { if (typeof window.__LIGHT === 'object' && window.__LIGHT.setQuality) window.__LIGHT.setQuality(q); } catch (e) {}
}
// ٧٥٠: جودة اللاعب بتتثبّت. 'auto' بترجّع السلم التلقائي.
// ملاحظة: السلم الداخلي بينادي applyQ مش setQuality — عشان ميثبّتش الجودة بالغلط.
function setQuality(q) {
  if (q === 'auto') { S.forced = null; applyQ('mid'); return; }
  S.forced = (q === 'low' || q === 'mid' || q === 'high') ? q : null;
  applyQ(S.forced || 'mid');
}

/* جودة اللاعب اليدوية بتتغلّب على التكيّف التلقائي (علي ٥:١٩).
   من غير كده stepDown كان بينزّل lighting لـlow حتى لو اللاعب اختار «عالية».
   التكيّف لسه بيقلّل الـpixel scale والبوست — الحاجات اللي مش بتغيّر شكل اللعبة. */
function manualGfx() {
  try {
    const st = (typeof window !== 'undefined' && window.__SETTINGS && window.__SETTINGS.getSettings)
      ? window.__SETTINGS.getSettings() : null;
    if (st && st.gfxSet && (st.gfx === 'low' || st.gfx === 'mid' || st.gfx === 'high')) return st.gfx;
  } catch (e) {}
  return null;
}
function applyManual() {
  const q = manualGfx();
  if (q) setQuality(q);
  return q;
}

// خطوة نزول في الجودة — بالترتيب اللي بيكسب أكتر على موبايل ضعيف
function stepDown() {
  if (S.stage >= 4) { S.heatHint = true; return false; }   // آخر مستوى: مننزلش تاني
  S.stage++;
  // ٨٩٩: نفس حارس المرحلة ٢ — اللاعب اللي مثبّت الجودة مش بيتشال منه البوست (والـgrade جوّاه) بالسكوت
  if (S.stage === 1) { if (!S.forced && !manualGfx()) setPost(false); S.scale = 0.85; }
  // ٧٥٠: لو اللاعب مثبّت الجودة، مننزلهاش لـlow — بس نصغّر الرزوليوشن
  else if (S.stage === 2) { if (!S.forced && !manualGfx()) applyQ('low'); S.scale = 0.75; }
  else if (S.stage === 3) { S.scale = 0.65; }
  else if (S.stage === 4) { S.scale = 0.55; S.heatHint = true; }
  if (S.ctx && S.ctx.renderer) applyScale(S.ctx.renderer, S.scale);
  return true;
}
function stepUp() {
  if (S.stage <= 0) return false;
  const was = S.stage;
  S.stage--;
  // ٨٩٩: سلم بينزل بس هو سقّاطة مش سلم — لو الفريمات رجعت، البوست يرجع معاها
  if (was >= 1 && S.stage < 1 && !S.forced && !manualGfx()) setPost(true);
  // ٧٥٠: باج قديم — لما كان بينزل low مكنش بيرجع mid تاني لما الـfps يتحسن،
  // فالظلال والسحاب كانوا بيختفوا للأبد. دلوقتي بيرجع.
  if (was >= 2 && S.stage < 2 && !S.forced) applyQ('mid');
  if (S.stage >= 2) S.scale = 0.75;
  else if (S.stage === 1) S.scale = 0.85;
  else S.scale = 1;
  if (S.ctx && S.ctx.renderer) applyScale(S.ctx.renderer, S.scale);
  return true;
}

function pct(arr, q) {
  if (!arr.length) return 0;
  const a = arr.slice().sort((x, y) => x - y);
  const i = Math.min(a.length - 1, Math.max(0, Math.round((a.length - 1) * q)));
  return a[i];
}

function sample(dt, now) {
  // ٥٨٠: القياس بالوقت الحقيقي بين الفريمين (rAF timestamp) مش بالـdt.
  // main.js بيسقّف الـdt على ٥٠ مللي عشان الفيزياء تفضل مستقرة، فكان أي فريم أبطل
  // من كده بيتقاس ٥٠ بالظبط — يعني سلم التكيّف كان أعمى عن التعليق الحقيقي.
  let ms = 0;
  if (S.lastTs != null && now > S.lastTs) ms = now - S.lastTs;
  if (!(ms > 0) || ms > 2000) ms = (dt || 0) * 1000;
  S.lastTs = now;
  if (!(ms > 0) || ms > 2000) return;
  const f = S.frames;
  f.push(ms);
  if (f.length > 120) f.shift();
  if (ms < 20) S.hist['<20']++; else if (ms < 33) S.hist['20-33']++; else if (ms < 50) S.hist['33-50']++; else S.hist['50+']++;
  if (ms > 50) {
    S.worst.push({ ms: Math.round(ms), at: Math.round(now || 0), why: S.mark && now < S.markUntil ? S.mark : '' });
    if (S.worst.length > 12) S.worst.shift();
  }
  S.p50 = pct(f, 0.5);
  S.p95 = pct(f, 0.95);
  S.fps = f.length ? Math.round(1000 / Math.max(1, S.p50)) : 0;
  // قرار التكيّف كل ٦٠ فريم
  if (f.length >= 60 && (now || 0) - S.lastT > 1000) {
    S.lastT = now || 0;
    if (S.p95 > 40) { S.slowRuns++; S.fastRuns = 0; } else if (S.p95 < 22) { S.fastRuns++; S.slowRuns = 0; } else { S.slowRuns = 0; S.fastRuns = 0; }
    /* ٩٨٨: وضع القياس — window.__NOAUTOPERF بيقفل السكالر خالص (مش بيثبّت الجودة،
       بيمنعها إنها تتغير). الهارنس بيشتغل على ١-٥ fps فالسكالر كان بينزل الجودة
       في نص الفريم وبيغيّر مقاس ماب الظل، فكل رقم أداء كان مختلف بين رن ورن. */
    const _frozen = (typeof window !== 'undefined' && window.__NOAUTOPERF);
    if (_frozen) { /* متجمّد */ }
    else if (S.slowRuns >= 2) { if (stepDown()) S.slowRuns = 0; }
    else if (S.fastRuns >= 4) { if (stepUp()) S.fastRuns = 0; }
  }
}

register('perf', {
  init(ctx) {
    S.ctx = ctx;
    S.device = classify(ctx && ctx.renderer);
    // جهاز ضعيف: منقفل البوست بروسيسنج من الأول (GTAO/SMAA أثقل حاجة في الفريم) بدل ما
    // نستنى ٤٥ فريم ونكتشف إن اللعبة سلايد شو.
    // ٨٩٩: حتى التصنيف الضعيف مش بيقفل البوست لو اللاعب مثبّت الجودة بنفسه (manualGfx بتقرا الإعدادات)
    if (S.device && S.device.weak) { S.stage = 1; if (!manualGfx()) setPost(false); S.scale = 0.85; }
    // جودة اللاعب اليدوية: تتطبّق عند التشغيل، وأي تغيير في الإعدادات بيتطبّق فورًا
    applyManual();
    try { on('gfx_change', q => { if (q) setQuality(q); }); } catch (e) {}
    if (ctx && ctx.renderer) applyScale(ctx.renderer, S.scale);
    S.built = false;
    S.epoch = (ctx && ctx.mapEpoch) || 0;
    S.lod.length = 0;
    S.lodPos.set(1e9, 1e9, 1e9);
    try {
      if (!ready(ctx)) return;
      build(ctx);
      S.built = true;
      if (ctx.camera) applyLod(ctx.camera);
    } catch (e) {
      console.warn('[perf] build failed', e);
    }
  },
  update(dt, now) {
    const ctx = S.ctx;
    if (!ctx) return;
    // ٩٠١: الخريطة اتغيّرت → الدفعات القديمة تتشال قبل أي فريم جديد
    if ((ctx.mapEpoch || 0) !== S.epoch) reset('map rebuild');
    sample(dt, now);
  // القرار بيتأكد كل ثانية: main.js بيعيد تفعيل البوست بعد الإقلاع في بعض المسارات
  S.frameNo = (S.frameNo || 0) + 1;
  if (S.stage >= 1 && !S.forced && !manualGfx() && S.frameNo % 60 === 0) {
    try { const f = typeof window.__FT === 'function' ? window.__FT() : null; if (f && f.post) setPost(false); } catch (e) {}
  }
    if (!S.built) {
      if (!ready(ctx)) return;
      try { build(ctx); S.built = true; } catch (e) { console.warn('[perf] build failed', e); return; }
    }
    if (!S.lod.length || !ctx.camera) return;
    if (now - S.lodAt < 300) return;
    if (ctx.camera.position.distanceToSquared(S.lodPos) < LOD_STEP * LOD_STEP) return;
    S.lodAt = now;
    S.lodPos.copy(ctx.camera.position);
    applyLod(ctx.camera);
  },
});

function infoState() {
  const r = S.ctx && S.ctx.renderer;
  const i = r && r.info ? r.info : null;
  const mem = (typeof performance !== 'undefined' && performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null;
  return {
    fps: S.fps, p50: +S.p50.toFixed(1), p95: +S.p95.toFixed(1),
    worst: S.worst.slice(-5), hist: S.hist,
    calls: i ? i.render.calls : null, tris: i ? i.render.triangles : null,
    programs: i && i.programs ? i.programs.length : null,
    textures: i && i.memory ? i.memory.textures : null, geometries: i && i.memory ? i.memory.geometries : null,
    heapMB: mem, scale: S.scale, post: S.post, stage: S.stage,
    device: S.device, heatHint: S.heatHint, instancing: S.info,
  };
}

window.__PERF = {
  info: () => S.info,
  perf: () => { const r = S.ctx && S.ctx.renderer; return r ? { calls: r.info.render.calls, tris: r.info.render.triangles } : null; },
  state: infoState,
  // وسم: أي فريم أبطأ من ٥٠ مللي في الـ٢٠٠ فريم الجاية بيتسجل باسم الحدث ده
  mark: (name) => { S.mark = String(name || ''); S.markUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + 20000; return S.mark; },
  reset: () => { S.frames.length = 0; S.worst.length = 0; S.hist = { '<20': 0, '20-33': 0, '33-50': 0, '50+': 0 }; return true; },
  // قفل الفريم على ٣٠/٦٠ (اختياري — بيقلل الحرارة والبطارية)
  cap: (fps) => { S.capMs = fps ? 1000 / fps : 0; return S.capMs; },
  scale: (v) => { S.scale = Math.max(0.5, Math.min(1, +v || 1)); if (S.ctx && S.ctx.renderer) applyScale(S.ctx.renderer, S.scale); return S.scale; },
  // ٧٦٤: تقرير سطر واحد يتقري على شاشة موبايل — وكمان console.log عشان يتبعت من المتصفح
  report: () => {
    const st = infoState();
    const lk = (typeof window.__LIGHT === 'object' && window.__LIGHT.stats) ? window.__LIGHT.stats() : null;
    const k = (n) => n == null ? '؟' : n >= 1000 ? Math.round(n / 1000) + 'k' : String(n);
    const gpu = (st.device && st.device.gpu ? String(st.device.gpu).slice(0, 22) : '؟');
    const w = (typeof innerWidth !== 'undefined' ? innerWidth : 0), h = (typeof innerHeight !== 'undefined' ? innerHeight : 0);
    const line = 'fps ' + st.fps + ' · p50 ' + st.p50 + ' · p95 ' + st.p95 +
      ' · calls ' + k(st.calls) + ' · tris ' + k(st.tris) +
      ' · q ' + (lk ? lk.quality : '؟') + ' · st ' + st.stage + ' · ' + w + 'x' + h + ' · ' + gpu;
    try { console.log('[perf] ' + line); } catch (e) { /* ignore */ }
    return line;
  },
  // التفصيل الكامل لما نحتاج نشخّص
  reportFull: () => {
    const st = infoState();
    const worst = st.worst.slice(-3).map(x => Math.round(x.ms) + 'ms' + (x.why ? '(' + x.why + ')' : '')).join(' ') || '—';
    let lk = null;
    try { lk = (typeof window.__LIGHT === 'object' && window.__LIGHT.stats) ? window.__LIGHT.stats() : null; } catch (e) { }
    return 'fps ' + st.fps + ' · p50 ' + st.p50 + 'ms · p95 ' + st.p95 + 'ms · أسوأ ' + worst +
      ' · calls ' + st.calls + ' · tris ' + st.tris +
      ' · مواد ' + (lk ? lk.newMats : '؟') + ' · تكستشرات ' + st.textures +
      ' · scale ' + st.scale + ' · post ' + (st.post ? 'on' : 'off') +
      ' · جهاز ' + (st.device && st.device.gpu ? st.device.gpu.slice(0, 40) : '؟');
  },
  stepDown, stepUp,
  probe: (r) => classify(r),
  quality: (q) => { setQuality(q); return { forced: S.forced, stage: S.stage }; },
  manualGfx,
};
