// src/modules/gfxlook.js — شكل الصورة: تدرّج لوني، حافة حمراء عند الإصابة، جبال خلفية،
// ظل تلامس تحت العربيات، وأثر الخطوات على الرمل.
// -----------------------------------------------------------------------------
// وحدة مستقلة: register('gfxlook', {init, update}) — مفيش تعديل على أي ملف تاني.
// بتقرا من ctx: {scene, camera, renderer, P, boxes}  (كلها اختيارية).
//
// الاقتراحات:
//   8   لوك لوني واحد للعبة (LUT) — تدرّج واحد على صورة اللعبة كلها
//   22  حافة حمراء عند الإصابة
//   14  جبال خلفية ثابتة بتقفل الأفق
//   15  ظل ملامس تحت العربيات
//   791 الأثر على الرمل
//   24  تجربة اللوك في مكان واحد (__LOOK.spot)
//
// مفيش تكلفة رندر تقريبًا: الجبال ميش واحد ~١٩٠ مثلث، ظلال العربيات ٨ دوائر،
// الأثر ٤٨ مستطيل بيتعاد استعمالهم، والتدرّج اللوني على الكانفس نفسه (compositor) مش شيدر.

import * as THREE from 'three';
import { register, game, on, EV, clamp } from '../shared.js';
import { surfaceAt } from './world.js';

const S = {
  ctx: null, ready: false, t: 0,
  vig: null, vigA: 0, vigTarget: 0,
  grade: null, canvas: null,
  mountains: null, mtnFollow: false,
  shadows: [], shadowPool: 8,
  prints: [], printPool: 48, printIdx: 0, lastPrint: { x: null, z: null }, printAcc: 0,
  gradeCss: 'saturate(1.07) contrast(1.045) brightness(1.01)',
};

// ---------- ٨: التدرّج اللوني ----------
// قيمة واحدة للعبة كلها: تشبيع خفيف + تباين خفيف + دفء بسيط. بتتطبق على الكانفس نفسه
// (فلتر CSS على الـcompositor) — مفيش أي باس رندر زيادة ومفيش أي تكلفة على الموبايل.
// ٨ (بعد شكوى الطبقة المغسولة): التدرّج بقى **مقفول افتراضيًا**.
// السبب: `filter` على كانفس WebGL بيجبر المتصفح يعمل طبقة تركيب (compositing layer) زيادة،
// وعلى موبايلات كتير الطبقة دي بتتعامل مع ألوان الكانفس بشكل مختلف (مساحة لونية / ألفا)
// فالصورة تطلع باهتة أو مغسولة — والمكسب من `saturate(1.07)` ميساويش المخاطرة.
// الافتراضي: مفيش فلتر. اللي عايزه يشغّله بـ__LOOK.grade('mid') أو gradeOn(true).
export const GRADE_ON = false;
export function gradeFor(quality) {
  if (!GRADE_ON) return 'none';
  if (quality === 'low') return 'saturate(1.03) contrast(1.015)';
  if (quality === 'high') return 'saturate(1.06) contrast(1.03)';
  return 'saturate(1.04) contrast(1.02)';
}

// ---------- ٢٢: الحافة الحمراء ----------
export const VIG_MAX = 0.15;
export function vignetteFor(damage, hp) {
  const dm = (damage || 0) > 0 ? clamp(damage / 45, 0.15, 1) : 0;
  // hp = 0 أو مش رقم = مفيش «دم قليل» خالص. قبل كده كانت low بتطلع 1 → حافة ثابتة على 0.36.
  const hpRaw = (typeof hp === 'number' && isFinite(hp)) ? hp : 100;
  const low = hpRaw > 0 ? clamp(1 - hpRaw / 100, 0, 1) * 0.9 : 0;
  return clamp(Math.max(dm, low), 0, 1) * VIG_MAX;
}

function ensureVignette() {
  if (S.vig || typeof document === 'undefined') return S.vig;
  const d = document.createElement('div');
  d.id = 'gfx_vignette';
  d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:60;opacity:0;' +
    'transition:opacity .5s ease-out;background:radial-gradient(ellipse at center,' +
    'rgba(160,0,0,0) 38%,rgba(150,0,0,.45) 72%,rgba(130,0,0,.95) 100%)';
  document.body.appendChild(d);
  S.vig = d;
  return d;
}

// ---------- ١٤: الجبال ----------
function buildMountains(scene) {
  // ١٤: الجبال كانت بتتبني على ٥٢٠ متر ومع الضباب (density 0.0021) كانت بتتشبع بلون الضباب
  // بنسبة ~٧٠٪ فمكانت بتظهر خالص. الحل: مسافة أقرب (٤٣٠) + الضباب مقفول على الميش
  // واللون متخلّط يدويًا مع لون الضباب + تدرّج لوني من القاعدة للقمة (vertex colors)
  // عشان تحس إنها بعيدة، من غير ما تختفي.
  const R = 430, N = 128;
  const pos = [], idx = [], col = [];
  const fog = (scene.fog && scene.fog.color) ? scene.fog.color.clone() : new THREE.Color(0xe4cda4);
  const far = fog.clone().lerp(new THREE.Color(0x6d6152), 0.62);   // بعيد: أقرب للضباب
  const near = fog.clone().lerp(new THREE.Color(0x4a4238), 0.85);  // قاعدة الجبل: أغمق
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const h = 34 + 26 * Math.sin(a * 3.1) + 17 * Math.sin(a * 7.7 + 1.3) + 11 * Math.sin(a * 13.3 + 0.7)
      + 7 * Math.sin(a * 21.7 + 2.1);
    const x = Math.cos(a) * R, z = Math.sin(a) * R;
    pos.push(x, -10, z, x, Math.max(18, h), z);
    col.push(near.r, near.g, near.b, far.r, far.g, far.b);
  }
  for (let i = 0; i < N; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(g, m);
  mesh.name = 'gfx_mountains';
  // مقفول افتراضيًا لحد ما يتأكد بصريًا: أول ما الموديول اتستورد ظهرت طبقة رمادية-خضرا
  // على الشاشة، والجبال هي أكتر حاجة جديدة في الكادر. __LOOK.mountains(true) بيشغّلها.
  mesh.visible = false;
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  scene.add(mesh);
  S.mountains = mesh;
  return mesh;
}

// ---------- ١٥: ظل ملامس ----------
function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
  gr.addColorStop(0, 'rgba(0,0,0,0.85)');
  gr.addColorStop(0.55, 'rgba(0,0,0,0.45)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}
function buildShadows(scene) {
  const tex = dotTexture();
  for (let i = 0; i < S.shadowPool; i++) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 5.4),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.38, depthWrite: false, color: 0x000000 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.035;
    m.visible = false;
    m.name = 'gfx_vshadow';
    m.renderOrder = 1;
    scene.add(m);
    S.shadows.push(m);
  }
}

// ---------- ٧٩١: الأثر على الرمل ----------
function buildPrints(scene) {
  const g = new THREE.PlaneGeometry(0.26, 0.40);
  for (let i = 0; i < S.printPool; i++) {
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
      color: 0x8a6a44, transparent: true, opacity: 0, depthWrite: false,
    }));
    m.rotation.x = -Math.PI / 2;
    m.visible = false;
    m.name = 'gfx_print';
    scene.add(m);
    S.prints.push({ m, born: -1 });
  }
}

export function printSlot(idx, pool) { return ((idx | 0) % pool + pool) % pool; }

function addPrint(x, z, yaw) {
  const p = S.prints[S.printIdx % S.prints.length];
  S.printIdx++;
  p.m.position.set(x, 0.02, z);
  p.m.rotation.z = -yaw;
  p.m.visible = true;
  p.m.material.opacity = 0.55;
  p.born = S.t;
}

register('gfxlook', {
  init(ctx) {
    S.ctx = ctx || null;
    S.ready = false;
    try {
      const scene = (ctx && ctx.scene) || null;
      if (scene) {
        buildMountains(scene);
        buildShadows(scene);
        buildPrints(scene);
      }
      const R = ctx && ctx.renderer;
      if (R && R.domElement) {
        S.canvas = R.domElement;
        S.grade = gradeFor('mid');
        // متعمّد: مفيش فلتر على الكانفس إلا لو اتطلب صريح (شوف تعليق gradeFor)
        if (S.grade && S.grade !== 'none') S.canvas.style.filter = S.grade;
      }
      ensureVignette();
      // ٢٢: الإصابة
      on(EV.PLAYER_HIT, d => {
        const p = (game && game.P) || {};
        S.vigTarget = Math.max(S.vigTarget, vignetteFor(d && d.damage, p.hp));
      });
      on(EV.PLAYER_DEATH, () => { S.vigTarget = VIG_MAX; });
      S.ready = true;
    } catch (e) { console.warn('[gfxlook] init', e); }
  },
  update(dt, now) {
    if (!S.ready) return;
    S.t += dt;
    const cam = (S.ctx && S.ctx.camera) || (game && game.camera) || null;
    const P = (game && game.P) || null;

    // ٢٢: الحافة الحمراء بتخف
    if (S.vig) {
      // الباج اللي كان بيعمل طبقة حمرا/زيتية دايمة: لو hp = 0 (قبل ما الماتش يبدأ أو بعد الموت)
      // كانت low بتطلع 0.9 → الحافة تتثبّت على 0.36 للأبد → أحمر شفاف فوق الشاشة كلها
      // بيخلّي الرمل زيتي/رمادي. الصح: مفيش «دم قليل» غير لما اللاعب حي و hp رقم فعلي.
      const hpRaw = (P && typeof P.hp === 'number' && isFinite(P.hp)) ? P.hp : 100;
      const alive = hpRaw > 0;
      const low = alive ? clamp(1 - hpRaw / 100, 0, 1) * 0.9 : 0;
      S.vigTarget = clamp(Math.max(S.vigTarget - dt * 2.0, low * VIG_MAX), 0, VIG_MAX);
      const a = clamp(S.vigTarget, 0, 1);
      const a2 = clamp(a, 0, VIG_MAX);
      if (Math.abs(a2 - S.vigA) > 0.005 || (S.vig.style.opacity && Math.abs(parseFloat(S.vig.style.opacity) - a2) > 0.005)) { S.vigA = a2; S.vig.style.opacity = a2.toFixed(2); }
    }

    // ١٤: الجبال بتلف مع الكاميرا
    if (S.mountains && cam && S.mtnFollow) {
      S.mountains.position.x = cam.position.x;
      S.mountains.position.z = cam.position.z;
    }

    // ١٥: ظل تحت العربيات
    if (S.shadows.length) {
      const V = (typeof window !== 'undefined') && window.__VEH;
      let list = null;
      try { const st = V && V.state && V.state(); list = st && st.list; } catch (e) { list = null; }
      for (let i = 0; i < S.shadows.length; i++) {
        const sh = S.shadows[i];
        const v = list && list[i];
        if (!v) { sh.visible = false; continue; }
        sh.visible = true;
        sh.position.set(v.x, 0.035, v.z);
        sh.rotation.z = -(v.yaw || 0);
      }
    }

    // ٧٩١: أثر الخطوات على الرمل
    if (P && S.prints.length && !P.dead) {
      const lx = S.lastPrint.x, lz = S.lastPrint.z;
      if (lx === null) { S.lastPrint.x = P.x; S.lastPrint.z = P.z; }
      else {
        const d = Math.hypot(P.x - lx, P.z - lz);
        if (d > 4) { S.lastPrint.x = P.x; S.lastPrint.z = P.z; S.printAcc = 0; }
        else if (d > 0) {
          S.printAcc += d;
          S.lastPrint.x = P.x; S.lastPrint.z = P.z;
          if (S.printAcc >= 1.7) {
            S.printAcc = 0;
            const surf = surfaceAt((game && game.boxes) || [], 'sand', P.x, P.z);
            if (surf === 'sand' || surf === 'dirt') addPrint(P.x, P.z, P.yaw || 0);
          }
        }
      }
      for (const p of S.prints) {
        if (!p.m.visible || p.born < 0) continue;
        const age = S.t - p.born;
        if (age > 8) { p.m.visible = false; p.born = -1; continue; }
        p.m.material.opacity = 0.55 * clamp(1 - age / 8, 0, 1);
      }
    }
  },
});

// ٢٤: مكان واحد للتجربة — بتحط اللاعب في نقطة فيها رمل + نخل + مبنى + عربية
const LOOK_SPOT = { x: -400, z: -420, yaw: 0.6 };
function lookSpot() {
  const P = game && game.P;
  if (!P) return null;
  P.x = LOOK_SPOT.x; P.z = LOOK_SPOT.z; P.yaw = LOOK_SPOT.yaw;
  try {
    const V = (typeof window !== 'undefined') && window.__VEH;
    if (V && V.teleport) V.teleport(0, LOOK_SPOT.x + 7, LOOK_SPOT.z - 5, 1.2);
  } catch (e) { /* مفيش عربيات */ }
  return { ...LOOK_SPOT };
}

if (typeof window !== 'undefined') {
  window.__LOOK = {
    spot: lookSpot,
    grade: (q) => { const v = gradeFor(q); if (S.canvas) S.canvas.style.filter = v; S.grade = v; return v; },
    state: () => ({
      grade: S.grade, vignette: +S.vigA.toFixed(2), mountains: !!S.mountains,
      shadows: S.shadows.filter(s => s.visible).length,
      prints: S.prints.filter(p => p.m.visible).length,
    }),
    vignette: (v) => { const a = clamp(v || 0, 0, VIG_MAX); S.vigTarget = a; S.vigA = a; if (S.vig) S.vig.style.opacity = a.toFixed(2); return a; },
    mountains: (on2) => { S.mtnFollow = !!on2; if (S.mountains) S.mountains.visible = !!on2; return S.mtnFollow; },
  };
}

export const __test = { gradeFor, vignetteFor, printSlot, LOOK_SPOT };
export default { gradeFor, vignetteFor, printSlot };
