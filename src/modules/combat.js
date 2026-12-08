// src/modules/combat.js — إحساس القتال: ارتداد، انتشار، مناطق الإصابة، رد فعل، اهتزاز، ولمعة السكوب
// ---------------------------------------------------------------------------
// الوحدة دي بتشتغل على أرقام السلاح اللي في data.js، ومش بتغيّر أي ملف تاني:
// main.js بينادي عليها من shoot() بخطوط صغيرة (شوف patches/combat.patch).
//
// اللي بتغطيه:
//   45 ارتداد بمسار ثابت لكل سلاح (نفس الشكل كل مرة، بيتعلمه اللاعب)
//   46 ارتداد كاميرا منفصل عن ارتداد الرصاص
//   47/799/887 انتشار بيزيد مع الحركة والقفز، وبيقل وانت واقف/قاعد
//   886 الانبطاح/الثبات بيقلل الارتداد
//   59 ضرر حسب المنطقة (راس/صدر/بطن/دراع/رجل)
//   57 رد فعل الجسم عند الإصابة
//   58 علامة إصابة ورقم ضرر
//   60/898 الدروع بتقلل مش بتمنع (بيتنادى على lootinv.absorb)
//   61 لمعة السكوب للقناصة
//   62 سقوط الرصاص للسنايبر بس
//   69 اهتزاز شاشة خفيف
//   631 الضرب بالإيد لو إيدك فاضية
//   54 رصاص متوهج كل تالت طلقة (خط ضوء، مش كل الرصاص)
//   885 الطلقة بتعدي الباب الخشب الرقيق
import * as THREE from 'three';
import { register, get, on, EV, clamp, hash } from '../shared.js';
import { WEAPONS } from '../data.js';
import { play as playSnd } from '../audio.js';

export const CFG = {
  recoilRecover: 0.14,      // ثانية لرجوع الكاميرا
  heatMax: 10,              // أقصى تسخين للارتداد
  heatCool: 2.2,            // تبريد في الثانية
  spreadMove: 1.9,          // مضاعف الانتشار وانت ماشي
  spreadAir: 3.2,           // مضاعف وانت في الهوا (887)
  spreadCrouch: 0.72,
  spreadProne: 0.50,        // 886: الانبطاح أثبت من القعدة
  spreadStill: 0.9,
  adsFovK: 0.16,            // نسبة تقليل مجال الرؤية في التصويب (888)
  dropG: 9.8,               // سقوط الرصاص (62)
  punchRange: 1.7,
  punchDmg: 26,
  punchCd: 620,
  shakeFire: 0.22,
  shakeHit: 0.10,           // اهتزاز بسيط مع أي إصابة (طلب علي ١٥:٥٣)
  shakeBoom: 1.0,
};

/* ---------- ٧٦٠: المنطقة الزرقاء (طلب علي ٤:٣٣، بنسخة سهلة مش قاتلة) ----------
   علي قال «عاوزها سهلة مش صعبة، ضحك زي ميمز» — يعني المنطقة بتعمل حركة وضغط،
   مش بتقتل بسرعة: أول قفل بعد ٩٠ ثانية، كل قفل بياخد ٤٠ ثانية، والضرر بره الدايرة
   بسيط (١ إلى ٢.٤ في الثانية) فاللاعب عنده دقيقة+ يرجع. */
export const ZONE = {
  startS: 90,        // أول قفل بعد ٩٠ ثانية من بداية الماتش
  shrinkS: 40,       // مدة القفل نفسه
  holdS: 45,         // راحة بعد كل قفل
  radii: [0.92, 0.62, 0.40, 0.18],   // نصف القطر كنسبة من نصف الخريطة، مرحلة ورا مرحلة
  dps: [2, 6, 14, 30],               // ضرر في الثانية بره الدايرة — الدايرة بتقتل (طلب علي ٨:٤٨)
  wallH: 60,         // ارتفاع الحاجز الأزرق
  wallAlpha: 0.16,   // شفافية الحاجز (كان ٠.١ ومكانش بيبان على الرمل)
  ringH: 1.6,        // حلقة فاتحة على الأرض عشان الحد يبان وانت بعيد
  ringAlpha: 0.55,
};

const ZS = { active: false, t0: 0, cx: 0, cz: 0, half: 125, r: 0, dps: 0, phase: -1,
  mesh: null, ring: null, acc: 0, lock: false, shrinking: false, nextIn: 0, view: null };

const easeIO = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// حساب الدايرة في لحظة معيّنة (ثانية من بداية الماتش) — دالة صافية عشان تتست من غير مشهد
export function zoneAt(sec, half) {
  const H = (half > 0 ? half : 125);
  const R = ZONE.radii.map(k => k * H);
  if (!(sec >= ZONE.startS)) return { active: false, phase: -1, r: R[0], dps: 0, shrinking: false, t: 0 };
  const per = ZONE.shrinkS + ZONE.holdS;
  const k = Math.floor((sec - ZONE.startS) / per);
  /* الضرر بيزيد مع الوقت: أول ما الدايرة تشتغل بيبدأ من ضرر المرحلة،
     وبعد ٣ دقايق جوّه الدايرة بيبقى ×٣ — اللي بره بيموت (طلب علي ٨:٤٨) */
  const ramp = 1 + Math.min(2, Math.max(0, (sec - ZONE.startS) / 120));
  const D = (i) => Math.round((ZONE.dps[Math.min(i, ZONE.dps.length - 1)] || 0) * ramp * 10) / 10;
  // آخر مرحلة: الدايرة بتفضل على أصغر قطر — مفيش لوب بيرجّعها تكبر تاني
  if (k >= R.length - 1) return { active: true, phase: R.length - 2, r: R[R.length - 1],
    dps: D(ZONE.dps.length - 1), shrinking: false, t: 1 };
  const into = (sec - ZONE.startS) - k * per;
  const i = Math.min(k, R.length - 2);
  const shrinking = into < ZONE.shrinkS;
  const t = Math.min(1, into / ZONE.shrinkS);
  const r = shrinking ? R[i] + (R[i + 1] - R[i]) * easeIO(t) : R[i + 1];
  const dps = D(i);
  return { active: true, phase: i, r, dps, shrinking, t: +t.toFixed(3) };
}

// هل النقطة بره الدايرة؟ (الدالة الصافية اللي الضرر بيعتمد عليها)
export function zoneOutside(z, x, zz) {
  if (!z || !z.active || !(z.r > 0)) return false;
  return Math.hypot(x - z.cx, zz - z.cz) > z.r;
}

// الضرر التراكمي في خطوة زمنية — بيرجّع كسر الضرر (عشان نتست الأرقام بالظبط)
export function zoneDamageStep(z, dt, outside) {
  if (!z || !z.active || !outside) return 0;
  return Math.max(0, (z.dps || 0) * Math.max(0, dt || 0));
}

// ٧٦٠ (فريم علي): الحاجز الأزرق كان بيترسم فوق اللاعب لما الكاميرا تبقى جوّاه أو لازقة فيه
// (DoubleSide + depthWrite:false + renderOrder 4) فبيطلّع اللاعب أزرق شفاف.
// القرار: من جوّه/قريب مفيش جسم خالص — تنت شاشة. من برّه زي ما هو، وبينهم تدرّج قصير.
export const ZONE_VIEW = { near: 2.5, fade: 6, tintMax: 0.22 };

// ٤:٤٨ (طلب علي): من برّه الزون الكادر كان بيطلع مغسول أزرق — الأسطوانة DoubleSide
// بتدي حيتين + الحلقة حيتين = ٤ طبقات شفافة متراكبة. القاعدة الجديدة:
//   • الحاجز والحلقة BackSide: من جوّه بتشوف الحيطة البعيدة بس (طبقة واحدة)،
//     والحيطة اللي ورا ضهرك بتتقفل لوحدها.
//   • من برّه الزون مفيش جسم ومفيش تنت خالص — الكادر يبقى طبيعي.
export function zoneWallVisual(camX, camZ, zone) {
  const r = zone && +zone.r > 0 ? +zone.r : 0;
  if (!zone || !zone.active || !(r > 0)) return { wallVisible: false, wallOpacity: 0, tint: 0, inside: false, gap: null, dist: null };
  const d = Math.hypot((+camX || 0) - (+zone.cx || 0), (+camZ || 0) - (+zone.cz || 0));
  const inside = d <= r;
  const gap = Math.abs(d - r);
  if (!inside) {
    // برّه الزون: مفيش جسم ولا تنت — الكادر يبقى طبيعي
    return { wallVisible: false, wallOpacity: 0, tint: 0, inside: false, gap: +gap.toFixed(2), dist: +d.toFixed(2) };
  }
  if (gap <= ZONE_VIEW.near) {
    // جوّه ولازق في الحاجز: مفيش جسم (كان بيترسم فوق اللاعب) — تنت شاشة بداله
    const k = gap / ZONE_VIEW.near;                    // ٠ = على الحاجز بالظبط
    return { wallVisible: false, wallOpacity: 0,
      tint: +(ZONE_VIEW.tintMax * (1 - 0.55 * k)).toFixed(3), inside: true, gap: +gap.toFixed(2), dist: +d.toFixed(2) };
  }
  const k = Math.min(1, (gap - ZONE_VIEW.near) / ZONE_VIEW.fade);   // ٠ = لسه لازق، ١ = بعيد
  return { wallVisible: true, wallOpacity: +(ZONE.wallAlpha * k).toFixed(3),
    tint: +(ZONE_VIEW.tintMax * 0.4 * (1 - k)).toFixed(3), inside: true, gap: +gap.toFixed(2), dist: +d.toFixed(2) };
}

export function blueZone() {
  return { active: ZS.active, cx: ZS.cx, cz: ZS.cz, r: ZS.r, dps: ZS.dps, phase: ZS.phase,
    shrinking: ZS.shrinking, nextIn: ZS.nextIn };
}

export function resetZone() {
  ZS.active = false; ZS.phase = -1; ZS.r = 0; ZS.dps = 0; ZS.acc = 0;
  ZS.t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (ZS.mesh) ZS.mesh.visible = false;
  if (ZS.ring) ZS.ring.visible = false;
  try { setZoneTint(0); } catch (e) {}
}

const ZT = { el: null };
function zoneTint() {
  if (ZT.el || typeof document === 'undefined' || !document.body) return ZT.el;
  const d = document.createElement('div');
  d.id = 'bz-tint';
  d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .25s linear;'
    + 'background:radial-gradient(ellipse at center,#2f8cff1a 0%,#2f8cff8c 100%)';
  try { document.body.appendChild(d); ZT.el = d; } catch (e) { return null; }
  return d;
}
function setZoneTint(v) {
  const el = zoneTint();
  if (!el) return;
  const o = Math.max(0, Math.min(1, +v || 0)).toFixed(3);
  if (el.style.opacity !== o) el.style.opacity = o;
}

function zoneMesh(ctx) {
  if (ZS.mesh) return ZS.mesh;
  const scene = ctx && ctx.scene;
  if (!scene) return null;
  const geo = new THREE.CylinderGeometry(1, 1, ZONE.wallH, 64, 1, true);
  const mat = new THREE.MeshBasicMaterial({ color: 0x2f8cff, transparent: true, opacity: ZONE.wallAlpha,
    side: THREE.BackSide, depthWrite: false, fog: false });
  const m = new THREE.Mesh(geo, mat);
  m.name = 'bluezone-wall';
  m.frustumCulled = false;
  m.visible = false;
  m.renderOrder = 4;
  try { scene.add(m); } catch (e) { return null; }
  // حلقة فاتحة على الأرض: نفس القطر، ارتفاع صغير، وضوح أعلى
  const rgeo = new THREE.CylinderGeometry(1, 1, ZONE.ringH, 64, 1, true);
  const rmat = new THREE.MeshBasicMaterial({ color: 0x63c2ff, transparent: true, opacity: ZONE.ringAlpha,
    side: THREE.BackSide, depthWrite: false, fog: false });
  const ring = new THREE.Mesh(rgeo, rmat);
  ring.name = 'bluezone-ring';
  ring.frustumCulled = false;
  ring.visible = false;
  ring.renderOrder = 5;
  m.add(ring);
  ZS.ring = ring;
  ZS.mesh = m;
  return m;
}

function tickZone(dt, ctx, now) {
  const half = (function () {
    try { const ms = window.__T && window.__T.mapScale && window.__T.mapScale(); if (ms && ms.bnd) return ms.bnd; } catch (e) {}
    return ZS.half || 125;
  })();
  ZS.half = half;
  const sec = Math.max(0, (now - ZS.t0) / 1000);
  const z = zoneAt(sec, half);
  ZS.active = z.active; ZS.phase = z.phase; ZS.r = z.r; ZS.dps = z.dps; ZS.shrinking = !!z.shrinking;
  /* الوقت الباقي لأقرب تغيير في الدايرة — الـHUD بيقراه من غير ما يعرف جدول combat */
  { const per = ZONE.shrinkS + ZONE.holdS;
    const into = (sec - ZONE.startS) - Math.floor(Math.max(0, sec - ZONE.startS) / per) * per;
    ZS.nextIn = z.active ? Math.max(0, z.shrinking ? (ZONE.shrinkS - into) : (per - into)) : Math.max(0, ZONE.startS - sec); }
  if (!z.active) { if (ZS.mesh) ZS.mesh.visible = false; setZoneTint(0); return; }

  // الحاجز الأزرق الشفاف
  const m = zoneMesh(ctx);
  if (m) {
    m.visible = true;
    m.position.set(ZS.cx, ZONE.wallH * 0.5 - 1, ZS.cz);
    m.scale.set(z.r, 1, z.r);
    const cam = (ctx && ctx.camera) || null;
    const cp = cam && cam.position ? cam.position : null;
    const vis = zoneWallVisual(cp ? cp.x : ZS.cx, cp ? cp.z : ZS.cz, { active: z.active, r: z.r, cx: ZS.cx, cz: ZS.cz });
    // جسم الحاجز بيتقفل من جوّه، والحلقة الأرضية بتفضل (عيال الميش مش متأثرين بـmaterial.visible)
    m.material.visible = vis.wallVisible;
    m.material.opacity = vis.wallVisible ? vis.wallOpacity : 0;
    setZoneTint(vis.tint);
    if (ZS.ring) {
      // الحلقة الأرضية نفس الحكاية: من جوّه/لازق بتبقى هي كمان حاجز بيغطّي الشاشة
      ZS.ring.visible = true;
      ZS.ring.position.y = -(ZONE.wallH * 0.5 - 1) + ZONE.ringH * 0.5;
      ZS.ring.material.visible = vis.wallVisible;
      ZS.ring.material.opacity = vis.wallVisible ? ZONE.ringAlpha : 0;
    }
    ZS.view = vis;
    try { if (typeof window !== 'undefined') window.__ZONEWALL = { visible: !!m.material.visible, opacity: +(+m.material.opacity).toFixed(3),
      side: m.material.side, ringVisible: !!(ZS.ring && ZS.ring.material.visible), inside: vis.inside, gap: vis.gap }; } catch (e) {}
  }

  // ضرر بره الدايرة — على اللاعب بس (البوتات بره الحساب عشان الماتش ما يخلصش فجأة)
  const P = (ctx && ctx.P) || (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
  if (P && !P.dead) {
    const out = zoneOutside({ active: z.active, r: z.r, cx: ZS.cx, cz: ZS.cz }, P.x, P.z);
    ZS.acc += zoneDamageStep(z, dt, out);
    if (ZS.acc >= 1) {
      const n = Math.floor(ZS.acc);
      ZS.acc -= n;
      // الضرر بيعدّي على طول: ضرر الزون في ببجي مش بيوقف عنده الدرع ولا فترة الحماية
      try {
        if (typeof window !== 'undefined' && typeof window.__DMG === 'function') window.__DMG(n);
        else P.hp = Math.max(0, P.hp - n);
      } catch (e) { P.hp = Math.max(0, P.hp - n); }
    }
  }
}

/* ---------- مسار الارتداد ---------- */
// كل سلاح ليه شكل ثابت: ارتفاع + تمايل يمين/شمال بترتيب محسوب من اسم السلاح (45)
const PATTERNS = {};
export function pattern(id) {
  if (PATTERNS[id]) return PATTERNS[id];
  const w = WEAPONS[id] || {};
  const seed = hash(String(id));
  const rpm = w.rpm || 600;
  const climb = clamp(0.0075 + (w.dmg || 30) / 9000 + (600 / rpm) * 0.004, 0.006, 0.02);
  const side = (w.dmg || 30) > 44 ? 0.0042 : 0.0032;
  let s = seed >>> 0 || 1;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    // طلب علي (١٥:٤١): أول ٥-٦ طلقات ارتداد رأسي واضح واللاعب بيتعلمه،
    // بعد كده الرأسي بيهدى والتمايل يمين/شمال هو اللي بيكبر (شكل S ثابت لكل سلاح).
    const x = (i < 6 ? (rnd() - 0.5) * side * 0.3
                     : Math.sin((i - 6) * 1.15 + (seed % 7)) * side * (0.85 + rnd() * 0.5));
    const y = climb * (i < 6 ? 1.22 - i * 0.07 : 0.40 + 0.20 * Math.cos(t * 2.2));
    pts.push({ x, y });
  }
  PATTERNS[id] = pts;
  return pts;
}

/* ---------- حالة الارتداد ---------- */
export const R = {
  heat: 0, idx: 0, lastShot: 0, camY: 0, camX: 0, t: 0,
  shake: 0, shakeT: 0, punchAt: 0, glints: [], kills: 0,
};

export function resetCombat() {
  R.heat = 0; R.idx = 0; R.camY = 0; R.camX = 0; R.shake = 0;
  for (const g of R.glints) if (g.parent) g.parent.remove(g);
  R.glints.length = 0;
  TRACER.n = 0;
  for (const m of TRACER.live) m.visible = false;
  TRACER.live.length = 0;
}

/* ---------- الانتشار ---------- */
// st: {moving, air, crouch, ads, still}
export function spreadFor(W, P, st) {
  st = st || {};
  const d = (W && W.def) || {};
  const baseHip = d.spreadHip != null ? d.spreadHip : 0.018;
  const baseAds = d.spreadAds != null ? d.spreadAds : 0.0035;
  let s = (P && P.ads) ? baseAds : baseHip;
  if (st.air || (P && !P.grounded)) s *= CFG.spreadAir;            // 887
  else if (st.moving) s *= CFG.spreadMove;                          // 47، 799
  else if (P && P.prone) s *= CFG.spreadProne;                       // 886 انبطاح
  else s *= (P && P.crouch) ? CFG.spreadCrouch : CFG.spreadStill;    // 886 قعدة
  // تسخين النار المستمر
  s *= 1 + R.heat * 0.09;
  return s;
}

/* ---------- الارتداد ---------- */
// بترجع {x, y} بالراديان: y لفوق، x للجنب
export function recoilFor(W, P, now) {
  const id = (W && W.id) || 'rifle';
  const p = pattern(id);
  const step = p[R.idx % p.length];
  R.idx++;
  R.lastShot = now;
  R.heat = Math.min(CFG.heatMax, R.heat + 1);
  // وانت قاعد أو منبطح الارتداد أقل (886)
  const stance = (P && P.prone) ? 0.5 : (P && P.crouch) ? 0.72 : 1;
  const ads = (P && P.ads) ? 0.78 : 1;
  return { x: step.x * stance * ads, y: step.y * stance * ads };
}

// بتطبّق ارتداد الكاميرا على اللاعب (46: الكاميرا بترتد وترجع)
export function applyRecoil(W, P, now) {
  const r = recoilFor(W, P, now);
  if (!P) return r;
  P.pitch = clamp((P.pitch || 0) + r.y, -1.4, 1.4);
  P.yaw = (P.yaw || 0) + r.x;
  R.camY += r.y; R.camX += r.x;
  return r;
}

export function tickRecoil(dt, P) {
  // رجوع تدريجي: الكاميرا بترجع لنقطة التصويب الأصلية بعد ما تبطّل ضرب
  if (R.heat > 0 && performance.now() - R.lastShot > 120) {
    R.heat = Math.max(0, R.heat - CFG.heatCool * dt);
    const back = Math.min(1, dt / CFG.recoilRecover);
    if (P && R.camY) {
      const dy = R.camY * back * 0.55;
      P.pitch = clamp((P.pitch || 0) - dy, -1.4, 1.4);
      R.camY -= dy;
    }
    if (P && R.camX) {
      const dx = R.camX * back * 0.5;
      P.yaw = (P.yaw || 0) - dx;
      R.camX -= dx;
    }
    if (R.heat < 0.05) { R.camY = 0; R.camX = 0; R.idx = 0; }
  }
}

/* ---------- سقوط الرصاص (62) ---------- */
// بيرجع اتجاه جديد بعد ما الرصاصة تقطع مسافة dist. للسنايبر بس.
export function dropDir(W, dir, dist, dt) {
  const d = (W && W.def) || {};
  const sniper = d.ammo === '300' || (d.rpm && d.rpm <= 60) || (d.tier === 3 && !d.auto && (d.dmg || 0) >= 75);
  if (!sniper || !dir) return dir;
  const v = dist > 0 ? dist / 800 : 0;   // زمن تقديري لسرعة ٨٠٠ م/ث
  const drop = 0.5 * CFG.dropG * v * v;
  const out = dir.clone();
  out.y -= drop / Math.max(1, dist);
  return out.normalize();
}

/* ---------- مناطق الإصابة (59) ---------- */
// بترجع 'head' | 'chest' | 'belly' | 'arm' | 'leg'
export function zoneOf(point, bot) {
  const base = bot && bot.m ? bot.m.position : { x: 0, y: 0, z: 0 };
  const h = point.y - base.y;
  if (h > 1.42) return 'head';
  // لو بعيد عن محور الجسم في مستوى الصدر/البطن يبقى دراع
  const yaw = (bot && bot.m && bot.m.rotation && bot.m.rotation.y) || 0;
  const dx = point.x - base.x, dz = point.z - base.z;
  const lx = dx * Math.cos(yaw) - dz * Math.sin(yaw);
  if (Math.abs(lx) > 0.26 && h > 0.42) return 'arm';
  if (h > 1.02) return 'chest';
  if (h > 0.72) return 'belly';
  if (h > 0.42) return 'leg';
  return 'leg';
}

// مستوى درع البوت حسب مستواه (البوتات مش بتلبس عتاد حقيقي)
export function botArmor(b, zone) {
  const lvl = clamp((b && b.level) | 0, 0, 3);
  const vest = { lvl, dur: 999, max: 999, broken: false };
  // الخوذة: البوت ممكن يلبس واحدة بالظبط (b.helmet)، وإلا بتتحدد من مستواه زي الأول
  const hl = (b && typeof b.helmet === 'number') ? clamp(b.helmet | 0, 0, 3) : clamp(lvl - 1, 0, 3);
  const helmet = { lvl: hl, dur: 999, max: 999, broken: false };
  // red = نسبة اللي الدرع بياخده في المنطقة دي (main.js:655 بيدوّر على ar.red)
  const slot = zone === 'head' ? helmet : (zone === 'leg' || zone === 'arm') ? null : vest;
  const red = slot ? ([0, 0.30, 0.40, 0.55][slot.lvl] || 0) : 0;
  return { vest, helmet, red };
}

/* ---------- ٧٦٠: معاملات مناطق الإصابة زي ببجي (طلب علي ٥:٠٧) ----------
   الراس ×٢.٥، الصدر ×١، البطن ×١.١، الدراع ×٠.٩، الرجل ×٠.٩.
   راس من غير خوذة = موت فوري لأي بندقية، والخوذة (١/٢/٣) بتقلل ٣٠/٤٠/٥٥٪. */
export const ZONE_MULT = { head: 2.5, chest: 1, belly: 1.1, arm: 0.9, leg: 0.9 };

// ٧٦٠: بوابة الضرب — ممنوع تضرب وانت بتتعالج (ببجي). main.js بيسألها قبل ما يصرف طلقة.
// مالك الحالة هو lootinv (INV.heal)، والبوابة هنا عشان مسار الضرر والقتال مكانها.
export function canFire() {
  try {
    const li = get('lootinv');
    if (li && typeof li.healing === 'function' && li.healing()) {
      return { ok: false, why: 'healing', left: (typeof li.healTaskLeft === 'function' ? li.healTaskLeft() : 0) };
    }
  } catch (e) { /* ignore */ }
  return { ok: true };
}
try { if (typeof window !== 'undefined') window.__CANFIRE = () => canFire(); } catch (e) {}

// هل الإصابة دي هيدشوت على بوت من غير خوذة؟ (main.js بيسأل السؤال ده قبل الضرر)
export function headLethal(bot, zone) {
  if (zone !== 'head') return false;
  try { const a = botArmor(bot, 'head'); return !a || !a.helmet || a.helmet.lvl === 0 || a.helmet.broken; } catch (e) { return true; }
}

// حساب الضرر النهائي: منطقة + درع + مسافة
export function hitDamage(W, point, bot, opts) {
  opts = opts || {};
  const d = (W && W.def) || {};
  const zone = opts.zone || zoneOf(point, bot);
  const mult = ZONE_MULT[zone] || 1;
  let dmg = (d.dmg || 20) * mult;
  // البوتات: درع تقريبي بمستواها (60)
  const arm = botArmor(bot);
  const slot = zone === 'head' ? arm.helmet : (zone === 'chest' || zone === 'belly') ? arm.vest : null;
  if (slot && slot.lvl > 0) {
    const red = [0, 0.30, 0.40, 0.55][slot.lvl] || 0;
    dmg *= 1 - red;
  }
  if (opts.distance > 60) dmg *= Math.max(0.75, 1 - (opts.distance - 60) / 260);
  // راس من غير خوذة = موت فوري (٧٦٠)
  if (headLethal(bot, zone)) dmg = Math.max(dmg, 9999);
  return { dmg: Math.max(1, Math.round(dmg)), zone, head: zone === 'head', lethal: headLethal(bot, zone) };
}

// رد فعل الجسم عند الإصابة (57)
export function flinch(bot, dir) {
  if (!bot || !bot.m || !dir) return;
  // ضربة واحدة = رجّة واحدة: لو مسارين نادوا (main.js + الحدث) مش بيتضاعف
  const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  if (bot._flinchT && now - bot._flinchT < 90) return;
  bot._flinchT = now;
  try {
    const yaw = Math.atan2(dir.x, dir.z) - (bot.m.rotation.y || 0);
    bot.m.rotation.y += clamp(Math.sin(yaw) * 0.09, -0.12, 0.12);
    const g = bot._ch;
    if (g && g.userData && g.userData.play) {
      const rig = g.userData.rig;
      if (rig && rig.actions && rig.actions.hit) g.userData.play('hit', 0.08);
    }
    // رجّة صغيرة في المكان
    bot.m.position.x += dir.x * 0.05;
    bot.m.position.z += dir.z * 0.05;
  } catch (e) {}
}

/* ---------- الاهتزاز (69) ---------- */
// اهتزاز الإصابة: كل ضربة بترجّ الكاميرا شوية، والرجّة بتكبر مع الضرر (سقف ٠.٤٢)
export function shakeHit(dmg) {
  const k = Math.min(0.42, CFG.shakeHit * 0.6 + (+dmg || 0) * 0.006);
  R.shake = Math.max(R.shake, k);
  R.shakeT = performance.now();
  return R.shake;
}
export function shake(kind) {
  const k = kind === 'boom' ? CFG.shakeBoom : CFG.shakeFire;
  R.shake = Math.max(R.shake, k);
  R.shakeT = performance.now();
}

/* ---------- الضرب بالإيد (631) ---------- */
// TODO(631): المقلاة — سلاح مشي بيصد الرصاص. بعد ما melee يشتغل في اللعب. (طلب 12:43)
export function melee(ctx) {
  ctx = ctx || S_CTX || {};
  const now = performance.now();
  if (now < R.punchAt) return false;
  R.punchAt = now + CFG.punchCd;
  const P = ctx && ctx.P, bots = (ctx && ctx.bots) || [];
  const yaw = (P && P.yaw) || 0;
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  let hitAny = false;
  for (const b of bots) {
    if (!b || !b.m || !b.m.visible) continue;
    const dx = b.m.position.x - P.x, dz = b.m.position.z - P.z;
    const d = Math.hypot(dx, dz);
    if (d > CFG.punchRange) continue;
    const dot = (dx * fx + dz * fz) / (d || 1);
    if (dot < 0.5) continue;
    const info = hitDamage({ def: { dmg: CFG.punchDmg } }, { x: b.m.position.x, y: b.m.position.y + 1.1, z: b.m.position.z }, b, { zone: 'chest' });
    b.hp -= info.dmg;
    flinch(b, { x: dx / (d || 1), z: dz / (d || 1) });
    hitMarker(false, info.dmg, b.m.position.clone().setY(b.m.position.y + 1.2));
    if (b.hp <= 0) { b.m.visible = false; }
    hitAny = true;
    break;
  }
  shake('fire');
  return hitAny;
}

/* ---------- ٧٦٠: الدم بيتغيّر حسب السلاح (طلب علي ٣:٣١) ---------- */
// مسدس ≠ AKM ≠ قناصة: قطر الرشّة، عدد القطرات، ولون الدم.
// القناصة لازم تبان أعنف بوضوح: ٣٠ قطرة بقطر الضعف، مش ١٢ زي الـAR
const BLOOD = {
  pistol:  { n: 6,  size: 0.085, color: 0x9c1a12, decal: 0.13 },
  smg:     { n: 8,  size: 0.095, color: 0x931710, decal: 0.15 },
  ar:      { n: 14, size: 0.135, color: 0xa3140d, decal: 0.20 },
  dmr:     { n: 20, size: 0.18,  color: 0x8c110b, decal: 0.28 },
  sniper:  { n: 30, size: 0.26,  color: 0x6d0a06, decal: 0.44 },
  shotgun: { n: 26, size: 0.22,  color: 0x841009, decal: 0.38 },
};
export function bloodClass(wid) {
  const id = String(wid || '').toLowerCase();
  if (/awm|kar98|mosin|m24|svd|dragunov|sniper|win94/.test(id)) return 'sniper';
  const w = WEAPONS[id] || {};
  const d = +w.dmg || 0;
  if (d >= 80) return 'sniper';
  if (d >= 52) return 'dmr';
  if (d >= 38) return 'ar';
  if (d >= 30) return 'smg';
  return 'pistol';
}
export function bloodProfile(wid) { return BLOOD[bloodClass(wid)] || BLOOD.ar; }

// نقطة الإصابة + اتجاه الطلقة. بيرجع اللي اتعمل فعلًا (للقياس)
export function bloodBurst(pos, wid, normal) {
  if (!pos) return null;
  const p = bloodProfile(wid);
  const n = normal || { x: 0, y: 0.35, z: 0 };
  /* سحابة دم على الجسم (٧٠px ≈ ٥.٥٪ من الشاشة، من فيديو ببجي)
     consumed by: impactfx.bloodCloud — نفس اللحظة اللي الدم بيتولد فيها */
  try {
    const F = (typeof window !== 'undefined') ? window.__IMPACTFX : null;
    if (F && typeof F.bloodCloud === 'function') F.bloodCloud(pos, { dist: 4, color: 0x8e1410 });
  } catch (e) {}
  let parts = 0, decal = null;
  // impactfx/decals مش مسجّلين في الـregistry (main.js بيستوردهم للـside effects بس)
  // فبناخدهم من الـwindow اللي بيحطوه بنفسهم، وبعدين الـregistry كاحتياطي
  const fx = (function () { try { const m = get('impactfx'); if (m && m.burst) return m; } catch (e) {} return (typeof window !== 'undefined' && window.__IMPACTFX) || null; })();
  const dc = (function () { try { const m = get('decals'); if (m && m.impact) return m; } catch (e) {} return (typeof window !== 'undefined' && (window.__DECALS || window.__DECAL)) || null; })();
  try { if (fx && fx.burst) parts = fx.burst(pos, n, 'blood', { count: p.n, size: p.size, color: p.color }); } catch (e) {}
  try { if (dc && dc.impact) decal = dc.impact(pos, n, 'blood', { size: p.decal, color: p.color }); } catch (e) {}
  return { cls: bloodClass(wid), n: p.n, size: p.size, color: p.color, parts, decal: decal && decal.size };
}

/* ---------- ٧٦٠: الدم على الجسم وعلى الأرض (علي ٥:٢٢) ----------
   «الموديل الدم يبدأ عليه»: بقع على الهدوم بتتراكم مع كل طلقة، ورشاش صغير لحظة الإصابة،
   وبركة على الأرض تحت اللي بيموت. معتدل مش رعب: بقع ٩-١٩ سم، شفافية ٠.٣٥-٠.٨٥، والبركة ٠.٥-٠.٩٥ متر. */
export const BLOODFX = {
  stainMax: 10,          // أقصى عدد بقع على الجسم الواحد (الأقدم بيتشال)
  stainSize: [0.09, 0.19],
  stainAlpha: [0.35, 0.85],   // بتزيد كل ما الصحة تقل
  poolMax: 24,
  poolR: [0.55, 0.95],
  poolGrowS: 1.6,        // البركة بتكبر في ثانية ونص وبعدها بتفضل
  poolAlpha: 0.55,
  poolLifeS: 0,          // ٠ = بتفضل لحد آخر الماتش
};

let _bloodTex = null, _poolTex = null;
function _tex(kind) {
  try {
    if (typeof document === 'undefined') return null;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext && cv.getContext('2d');
    if (!g) return null;
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    if (kind === 'pool') { grad.addColorStop(0, 'rgba(120,8,6,0.95)'); grad.addColorStop(0.65, 'rgba(96,6,5,0.8)'); grad.addColorStop(1, 'rgba(70,4,3,0)'); }
    else { grad.addColorStop(0, 'rgba(150,12,9,0.95)'); grad.addColorStop(0.55, 'rgba(120,10,7,0.8)'); grad.addColorStop(1, 'rgba(90,6,5,0)'); }
    g.fillStyle = grad; g.beginPath(); g.arc(32, 32, 31, 0, 6.2832); g.fill();
    const t = new THREE.CanvasTexture(cv);
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  } catch (e) { return null; }
}

// بقعة دم على جسم (سبرايت بيلف مع الموديل) — بترجع البقعة أو null
export function bloodStain(model, point, hpRatio) {
  if (!model || !point) return null;
  const ratio = hpRatio == null ? 1 : clamp(hpRatio, 0, 1);
  try {
    const arr = model.userData.bloodStains || (model.userData.bloodStains = []);
    const v = new THREE.Vector3(point.x, point.y, point.z);
    try { model.worldToLocal(v); } catch (e) {}
    const tex = (_bloodTex || (_bloodTex = _tex('stain')));
    const mat = new THREE.SpriteMaterial({ map: tex || null, color: tex ? 0xffffff : 0x8f0f0a,
      transparent: true, opacity: BLOODFX.stainAlpha[0], depthWrite: false, depthTest: true });
    const sp = new THREE.Sprite(mat);
    const k = BLOODFX.stainSize[0] + Math.random() * (BLOODFX.stainSize[1] - BLOODFX.stainSize[0]);
    sp.scale.set(k, k, 1);
    sp.position.copy(v);
    sp.renderOrder = 2;
    model.add(sp);
    arr.push(sp);
    while (arr.length > BLOODFX.stainMax) { const old = arr.shift(); try { old.parent && old.parent.remove(old); old.material.dispose(); } catch (e) {} }
    // الصحة بتقل = الدم بيبان أوضح
    const a = BLOODFX.stainAlpha[1] - (BLOODFX.stainAlpha[1] - BLOODFX.stainAlpha[0]) * ratio;
    for (const s of arr) { try { s.material.opacity = a; } catch (e) {} }
    return sp;
  } catch (e) { return null; }
}

const POOLS = [];
export function bloodPool(x, z, r) {
  const scene = (S_CTX && S_CTX.scene) || (typeof window !== 'undefined' && window.__DBG && window.__DBG.scene) || null;
  if (!scene) return null;
  try {
    const tex = (_poolTex || (_poolTex = _tex('pool')));
    const geo = new THREE.CircleGeometry(1, 20);
    // اللون الأساسي أحمر واضح: لو التكستشر مااتعملش (كانفس مقفول) البركة تفضل حمرا مش بنّي غامق
    const mat = new THREE.MeshBasicMaterial({ map: tex || null, color: tex ? 0xffffff : 0xa3120b,
      transparent: true, opacity: BLOODFX.poolAlpha, depthWrite: false });
    const m = new THREE.Mesh(geo, mat);
    const R = r || (BLOODFX.poolR[0] + Math.random() * (BLOODFX.poolR[1] - BLOODFX.poolR[0]));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.03, z);
    m.scale.setScalar(R * 0.35);
    m.renderOrder = 1;
    m.userData.pool = { R, t0: (typeof performance !== 'undefined' ? performance.now() : Date.now()) };
    scene.add(m);
    POOLS.push(m);
    while (POOLS.length > BLOODFX.poolMax) { const old = POOLS.shift(); try { old.parent && old.parent.remove(old); old.geometry.dispose(); old.material.dispose(); } catch (e) {} }
    return m;
  } catch (e) { return null; }
}

export function pools() { return POOLS.slice(); }

function tickPools(now) {
  for (let i = 0; i < POOLS.length; i++) {
    const m = POOLS[i], p = m.userData.pool;
    if (!p) continue;
    const t = (now - p.t0) / 1000;
    const k = t >= BLOODFX.poolGrowS ? 1 : 0.35 + 0.65 * (t / BLOODFX.poolGrowS);
    m.scale.setScalar(p.R * k);
  }
}

// البوت مات: بركة على الأرض مكانه
export function bloodOnDeath(bot) {
  if (!bot) return null;
  const x = bot.x != null ? bot.x : (bot.m && bot.m.position.x);
  const z = bot.z != null ? bot.z : (bot.m && bot.m.position.z);
  if (x == null || z == null) return null;
  return bloodPool(x, z);
}

/* ---------- علامة الإصابة وأرقام الضرر (58) ---------- */
// بتقرا حمولة EV.HIT اللي main.js بيطلقها: {target, damage, by, head}
// (وgrenades.js بيبعت point كمان، فلو موجود بنستخدمه)
// target: 'bot3' → البوت نفسه من موديول البوتات
export function botForTarget(target) {
  const m = /^bot(\d+)$/.exec(String(target || ''));
  if (!m) return null;
  try { const bm = get('bots'); if (bm && typeof bm.at === 'function') return bm.at(+m[1]); } catch (e) {}
  return null;
}

export function hitFeedback(d) {
  if (!d) return null;
  if (d.by && d.by !== 'player') return null;
  const dmg = Math.round(d.damage || 0);
  if (!(dmg > 0)) return null;
  const pos = d.point || d.pos || null;
  try { if (pos) bloodBurst(pos, currentWeaponId(), d.dir || null); } catch (e) {}
  // ٧٦٠: بقعة دم على جسم اللي اتضرب
  try {
    const bt = d.target ? botForTarget(d.target) : null;
    // البوت بيترسم بموديل الشخصية _ch (bots.js:434) — m هو بروكسي الإصابة، الدم على _ch
    const mdl = bt && (bt._ch || bt.m);
    if (mdl && pos) bloodStain(mdl, pos, bt.max ? (bt.hp / bt.max) : 0.5);
  } catch (e) {}
  return { kill: !!d.kill, dmg, pos };
}
function currentWeaponId() {
  try { if (typeof window !== 'undefined' && window.__WPN && window.__WPN.state) return (window.__WPN.state() || {}).id; } catch (e) {}
  try { const w = get('weapons'); if (w && w.state) return (w.state() || {}).id; } catch (e) {}
  return '';
}

let _markSeen = { k: '', t: 0 };
export function hitMarker(kill, dmg, pos, head) {
  // نفس الإصابة بتيجي من مسارين (main.js بينادي hitMarker وبيبعت EV.HIT كمان)
  // فبنعرضها مرة واحدة: نفس الضرر ونفس النقطة في أقل من ٨٠ مللي = مكررة
  const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  const key = (dmg | 0) + '@' + (pos ? (Math.round(pos.x * 100) + ',' + Math.round(pos.y * 100) + ',' + Math.round(pos.z * 100)) : '-');
  if (_markSeen.k === key && now - _markSeen.t < 80) return;
  _markSeen = { k: key, t: now };
  // صوت الإصابة: جسم عدو (hit_body/hit_headshot) — مختلف عن صوت الحيطة اللي في impactfx
  try { playSnd(kill ? 'hitmarkers/kill_confirm.ogg' : (head ? 'hitmarkers/hit_headshot.ogg' : 'hitmarkers/hit_body.ogg'), { vol: kill ? 0.8 : 0.7, bus: 'ui' }); } catch (e) {}
  try {
    const li = get('lootinv');
    if (li) {
      if (li.hitMarker) li.hitMarker(kill);
      if (li.damageNumber && pos) li.damageNumber(pos, dmg, kill);
    }
  } catch (e) {}
}

/* ---------- الطلقة بتعدي الباب الخشب (885) ---------- */
// بيرجع نقطة بداية جديدة بعد الباب لو السطح خشب رقيق، وإلا null
export function pierceWood(origin, dir, hit) {
  if (!hit || !hit.object) return null;
  const k = (hit.object.userData && hit.object.userData.kind) || '';
  if (!/wood|door|باب/i.test(String(k))) return null;
  const start = hit.point.clone().addScaledVector(dir, 0.12);
  return { origin: start, kind: k };
}

/* ---------- لمعة السكوب (61) ---------- */
function isSniperBot(b) {
  const w = WEAPONS[b && b.wid];
  if (w) return (w.rpm || 600) <= 90 || w.ammo === '300';
  const d = (b && b.d) || {};
  return (d.rpm || 600) <= 90;
}

function updateGlints(ctx) {
  const P = ctx && ctx.P, bots = (ctx && ctx.bots) || [];
  if (!P || !ctx.scene) return;
  // لمعة صغيرة على عدسة القناص لما يبقى مصوّب عليك من مسافة
  for (let i = 0; i < bots.length; i++) {
    const b = bots[i];
    if (!b || !b.m || !b.m.visible || !isSniperBot(b)) continue;
    const dx = P.x - b.m.position.x, dz = P.z - b.m.position.z;
    const d = Math.hypot(dx, dz);
    if (d < 12 || d > 95) continue;
    // لازم البوت يكون واقف/مصوّب (مش بيجري)
    const spd = b.speed || 0;
    if (spd > 3) continue;
    let g = b._liGlint;
    if (!g) {
      try {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xfff3c0, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
        s.scale.setScalar(0.34);
        ctx.scene.add(s); b._liGlint = g = s; R.glints.push(s);
      } catch (e) { continue; }
    }
    g.position.set(b.m.position.x, b.m.position.y + 1.62, b.m.position.z);
    g.visible = (performance.now() % 1400) < 900;
  }
}

/* ---------- 361: الرمي من غير ما تنزل من الغطاء ---------- */
// القاعد ورا ساتر واطي (أقل من ١.٣م) يقدر يرمي من فوقه من غير ما يقف.
export function canThrowFromCover(P, boxes) {
  if (!P || !boxes || !boxes.length) return { ok: false, coverY: 0 };
  if (!P.crouch) return { ok: false, coverY: 0 };
  const yaw = P.yaw || 0;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  let best = null, bestD = 2.2;
  for (const b of boxes) {
    const dx = b.x - P.x, dz = b.z - P.z;
    const d = Math.hypot(dx, dz);
    if (d > bestD) continue;
    const dot = (dx * fx + dz * fz) / (d || 1);
    if (dot < 0.55) continue;
    const h = b.h != null ? b.h : (b.height != null ? b.height : 1.0);
    best = { h, d }; bestD = d;
  }
  if (!best) return { ok: false, coverY: 0 };
  return { ok: best.h <= 1.3, coverY: best.h };
}

/* ---------- رصاص متوهج كل تالت طلقة (54) ---------- */
// خط ضوء رفيع بيمشي من الفوهة لنقطة الإصابة، بيظهر كل تالت طلقة وبيقعد ~٥٥ مللي.
// التكلفة ثابتة: مجموعة صغيرة بتتعاد (pool) ومفيش إنشاء جيومتري وقت اللعب.
export const TRACER = { every: 1, n: 0, live: [], pool: [], life: 0.06, width: 0.012 };
const TR_DIR = { x: 0, y: 0, z: 0 };
const UP = new THREE.Vector3(0, 1, 0);

/* ---------- فلاش الفوهة ---------- */
// طلب علي (١٥:٤١): «فلاش فوهة + tracer». الفلاش سبرايت إضافي بيقعد ~٥٠ مللي،
// بول ثابت (٨) فمفيش تخصيص وقت الطلق، ومفيش إضاءة جديدة (الإضاءة بتعيد ترجمة الشيدر على الموبايل).
export const MUZZLE = { life: 0.045, size: 0.20, pool: [], live: [], tex: null };
function muzzleTex() {
  if (MUZZLE.tex) return MUZZLE.tex;
  try {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 1, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,248,214,1)');
    gr.addColorStop(0.35, 'rgba(255,214,120,0.85)');
    gr.addColorStop(1, 'rgba(255,170,60,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    MUZZLE.tex = t;
  } catch (e) { MUZZLE.tex = null; }
  return MUZZLE.tex;
}
function muzzleSprite(ctx) {
  const free = MUZZLE.pool.find(sp => !sp.visible);
  if (free) return free;
  if (MUZZLE.pool.length >= 8) return null;
  const mat = new THREE.SpriteMaterial({ map: muzzleTex(), color: 0xfff0c0, transparent: true,
    opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
  const sp = new THREE.Sprite(mat);
  sp.frustumCulled = false; sp.visible = false;
  try { ctx.scene.add(sp); } catch (e) { return null; }
  MUZZLE.pool.push(sp);
  return sp;
}
export function muzzleFlash(d, ctx) {
  ctx = ctx || S_CTX;
  if (!ctx || !ctx.scene || !d || !d.origin || !d.dir) return null;
  const sp = muzzleSprite(ctx);
  if (!sp) return null;
  const o = d.origin, v = d.dir, k = 0.50;
  sp.position.set(o.x + v.x * k, o.y + v.y * k - 0.06, o.z + v.z * k);
  const sc = MUZZLE.size * (0.9 + Math.random() * 0.25);
  sp.scale.set(sc, sc, 1);
  sp.material.rotation = Math.random() * Math.PI;
  sp.material.opacity = 0.95;
  sp.visible = true;
  sp.userData.life = MUZZLE.life;
  if (MUZZLE.live.indexOf(sp) < 0) MUZZLE.live.push(sp);
  return sp;
}
function tickMuzzle(dt) {
  for (let i = MUZZLE.live.length - 1; i >= 0; i--) {
    const sp = MUZZLE.live[i];
    sp.userData.life -= dt;
    const k = Math.max(0, sp.userData.life / MUZZLE.life);
    if (k <= 0) { sp.visible = false; MUZZLE.live.splice(i, 1); continue; }
    sp.material.opacity = 0.95 * k;
  }
}

function tracerMesh(ctx) {
  const free = TRACER.pool.find(m => !m.visible);
  if (free) return free;
  if (TRACER.pool.length >= 24) return null;
  const geo = new THREE.CylinderGeometry(TRACER.width, TRACER.width, 1, 4, 1, true);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  m.visible = false;
  try { ctx.scene.add(m); } catch (e) { return null; }
  TRACER.pool.push(m);
  return m;
}

// من نقطة لنقطة. بترجع الميش اللي اتعرض (أو null لو الرصاصة دي مش متوهجة)
export function tracer(from, to, opts) {
  opts = opts || {};
  const ctx = opts.ctx || S_CTX;
  if (!ctx || !ctx.scene || !from || !to) return null;
  const m = tracerMesh(ctx);
  if (!m) return null;
  const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
  const len = Math.hypot(dx, dy, dz);
  if (!(len > 0.1)) return null;
  m.position.set(from.x + dx * 0.5, from.y + dy * 0.5, from.z + dz * 0.5);
  TR_DIR.x = dx / len; TR_DIR.y = dy / len; TR_DIR.z = dz / len;
  const q = new THREE.Quaternion().setFromUnitVectors(UP, TR_DIR);
  m.quaternion.copy(q);
  m.scale.set(1, len, 1);
  m.visible = true;
  m.material.opacity = opts.opacity != null ? opts.opacity : 0.85;
  m.userData.life = TRACER.life;
  m.userData.maxLife = TRACER.life;
  if (TRACER.live.indexOf(m) < 0) TRACER.live.push(m);
  return m;
}

// كل تالت طلقة بس (54)
// فريق الأسلحة بيطلق حدث دومي اسمه player_shot (مش EV.SHOT) — بنفهم شكله وبنوحّده
export function normalizeShot(d) {
  if (!d) return null;
  const o = d.origin || d.from || (d.x != null ? { x: d.x, y: d.y, z: d.z } : null);
  const v = d.dir || d.direction || (d.dx != null ? { x: d.dx, y: d.dy, z: d.dz } : null);
  if (!o || !v) return null;
  if (!isFinite(o.x) || !isFinite(o.y) || !isFinite(o.z)) return null;
  if (!isFinite(v.x) || !isFinite(v.y) || !isFinite(v.z)) return null;
  return { origin: o, dir: v, weapon: d.weapon || d.id || null, hit: d.hit || null };
}

export function shotTracer(d, ctx) {
  if (!d || !d.origin || !d.dir) return null;
  TRACER.n++;
  if (TRACER.n % TRACER.every) return null;
  const dist = (d.hit && d.hit.distance) || 140;
  const o = d.origin;
  const from = { x: o.x + d.dir.x * 0.55, y: o.y + d.dir.y * 0.55, z: o.z + d.dir.z * 0.55 };
  const to = { x: o.x + d.dir.x * dist, y: o.y + d.dir.y * dist, z: o.z + d.dir.z * dist };
  return tracer(from, to, ctx ? { ctx } : null);
}

function tickTracers(dt) {
  for (let i = TRACER.live.length - 1; i >= 0; i--) {
    const m = TRACER.live[i];
    m.userData.life -= dt;
    if (m.userData.life <= 0) { m.visible = false; TRACER.live.splice(i, 1); continue; }
    m.material.opacity = 0.85 * (m.userData.life / (m.userData.maxLife || TRACER.life));
  }
}

/* ---------- تحديث ---------- */
export function tick(dt, ctx, now) {
  const P = ctx && ctx.P;
  tickRecoil(dt, P);
  try { tickZone(dt, ctx, now); } catch (e) {}
  try { tickPools(now); } catch (e) {}
  tickTracers(dt);
  tickMuzzle(dt);
  updateGlints(ctx);
  // اهتزاز الشاشة: بنشيل الاهتزاز القديم الأول وبعدها بنحط الجديد
  const cam = ctx && ctx.camera;
  if (cam) {
    if (R.shake > 0) {
      const age = (now - R.shakeT) / 1000;
      const k = Math.max(0, R.shake * Math.exp(-age * 7));
      R.shake = k < 0.01 ? 0 : k;
      if (R.shake > 0) {
        cam.position.x += (Math.random() - 0.5) * R.shake * 0.09;
        cam.position.y += (Math.random() - 0.5) * R.shake * 0.09;
        cam.rotation.z += (Math.random() - 0.5) * R.shake * 0.006;
      }
    }
  }
}

// مجال الرؤية في التصويب (888)
export function adsFov(base, adsMix) {
  return base * (1 - CFG.adsFovK * (adsMix || 0));
}

export const api = {
  CFG, R, pattern, spreadFor, recoilFor, applyRecoil, tickRecoil, dropDir, zoneOf, botArmor,
  hitDamage, flinch, shake, melee, hitMarker, hitFeedback, bloodBurst, bloodClass, bloodProfile, botForTarget, pierceWood, adsFov, resetCombat, tick,
  tracer, shotTracer, normalizeShot, TRACER, canThrowFromCover,
  ZONE, zoneAt, zoneOutside, zoneDamageStep, blueZone, resetZone,
  ZONE_MULT, headLethal,
  BLOODFX, bloodStain, bloodPool, pools, bloodOnDeath,
};

register('combat', {
  ...api,
  init(ctx) {
    S_CTX = ctx;
    if (typeof window !== 'undefined') window.__CB = api;
    try { on(EV.SHOT, d => { shake('fire'); try { muzzleFlash(d); } catch (e) {} try { shotTracer(d); } catch (e) {} }); } catch (e) {}
    // 54: لو فريق الأسلحة بعت player_shot بدل EV.SHOT، الرصاص المتوهج يشتغل برضه
    try {
      if (typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('player_shot', e => {
          const d = normalizeShot(e && e.detail);
          if (!d) return;
          try { shake('fire'); shotTracer(d); } catch (err) {}
        });
      }
    } catch (e) {}
    try { on(EV.PLAYER_HIT, d => { if (d && d.damage >= 25) shake('boom'); }); } catch (e) {}
    try { on(EV.PLAYER_HIT, d => { shakeHit(d && d.damage); }); } catch (e) {}
    // ٧٦٠: بقعة دم على موديل اللاعب نفسه
    try { on(EV.PLAYER_HIT, () => { try { const pm = window.__PMODEL && window.__PMODEL(); const P = S_CTX && S_CTX.P; if (pm && P) bloodStain(pm, { x: P.x, y: (P.y || 0) + 1.2, z: P.z }, P.hp / 100); } catch (e) {} }); } catch (e) {}
    // ٧٦٠: بركة تحت اللاعب لما يموت
    try { on(EV.PLAYER_DEATH, () => { try { const P = S_CTX && S_CTX.P; if (P) bloodPool(P.x, P.z); } catch (e) {} }); } catch (e) {}
    // علامة الإصابة ورقم الضرر: EV.HIT بيتطلق من main.js أصلاً، فالاشتراك هنا مش تصادم
    try {
      on(EV.HIT, d => {
        const h = hitFeedback(d);
        if (!h) return;
        hitMarker(h.kill, h.dmg, h.pos, !!(d && d.head));
        // 57: البوت بيتلوى في اتجاه الإصابة
        const b = botForTarget(d && d.target);
        const bp = b && b.m && b.m.position;
        if (bp && h.pos) {
          const dx = h.pos.x - bp.x, dz = h.pos.z - bp.z;
          const len = Math.hypot(dx, dz) || 1;
          flinch(b, { x: dx / len, z: dz / len });
        }
      });
    } catch (e) {}
    try { on(EV.MAP_LOADED, () => resetCombat()); } catch (e) {}
    // ٧٦٠: المنطقة الزرقاء بتبدأ من أول الماتش + هوك للميني ماب
    try { on(EV.MATCH_START, () => { if (!ZS.lock) resetZone(); }); } catch (e) {}
    try { resetZone(); } catch (e) {}
    try { if (typeof window !== 'undefined') window.__ZONE = blueZone; } catch (e) {}
    // هوك تشخيص لإحساس الضرب (أرقام من تشغيل حقيقي، مش من التستات)
    try { if (typeof window !== 'undefined') window.__FEEL = {
      muzzle: () => MUZZLE.live.length, tracer: () => TRACER.live.length,
      heat: () => R.heat, idx: () => R.idx, shake: () => +R.shake.toFixed(3), shakeHit: (n) => shakeHit(n), pool: () => ({ m: MUZZLE.pool.length, t: TRACER.pool.length }),
      pattern: (id) => pattern(id),
      // للتشغيل البصري بس: الرندر الهيدلس بيعمل ~١ فريم/ثانية، فالفلاش (٥٠ مللي) مش بيتلقط.
      // الهوك ده بيطوّل عمر الفلاش/الخط مؤقتاً عشان الكاميرا تلقطهم — مش بيغيّر أي منطق.
      hold: (ml, tl) => { if (ml > 0) MUZZLE.life = ml; if (tl > 0) TRACER.life = tl; },
      flash: (d, ctx) => muzzleFlash(d, ctx || S_CTX), line: (a, b, ctx) => tracer(a, b, ctx ? { ctx } : null) }; } catch (e) {}
    // هوك للفرق والتشغيل: بنقدّم ساعة الماتش كأنه عدّى ثواني — عشان نختبر الدايرة من غير انتظار
    try { if (typeof window !== 'undefined') window.__ZONEWARP = (sec) => { ZS.lock = true; ZS.t0 = performance.now() - Math.max(0, +sec || 0) * 1000; return blueZone(); }; } catch (e) {}
    try { if (typeof window !== 'undefined') window.__ZONEVIEW = () => ZS.view || null; window.__ZONE = () => blueZone(); } catch (e) {}
  },
  update(dt, now) { try { tick(dt, S_CTX, now || performance.now()); } catch (e) {} },
});

let S_CTX = null;
