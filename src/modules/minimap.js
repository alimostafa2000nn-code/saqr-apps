// ============================================================================
// src/modules/minimap.js — الميني ماب: pings + أسماء الأماكن
// ---------------------------------------------------------------------------
// كل الرسم بالـcanvas ٢د — مفيش صور ولا أي ملف خارجي، وبيشتغل أوفلاين.
//   • سهم اللاعب باتجاه النظر + مخروط رؤية خفيف
//   • الفريق: نقط خضرا. الأعداء مش ظاهرين على الماب، بيظهروا لحظة الضرب بس
//     (ping أحمر بيكبر ويبهت في أقل من ثانية) — زي ما بيحصل في ببجي
//   • نقاط السيطرة: دايرة بنص قطر الالتقاط + حرفها + لون صاحبها
//   • اللوت النادر والأسطوري: معيّنات بنفسجي
//   • أسماء الأماكن من assets/maps/maps_meta.json في مكانها الصح على الخريطة
//   • دايرة المنطقة (الزون) بالبرونز
// شمال الماب = +Z (نفس اتفاقية ملفات الخرايط: x شرق، z شمال)، والماب ثابت مش بيلف.
//
// البيانات بتيجي من ui/hud.js (updateHud) في الكائن s — الموديول ده مبيلمسش
// حالة اللعبة ولا بيعدّل فيها.
// ============================================================================
import { register, clamp } from '../shared.js';

const META_URL = 'assets/maps/maps_meta.json';

const C = {
  bg: 'rgba(14,13,11,.86)',
  grid: 'rgba(255,255,255,.05)',
  build: 'rgba(246,238,216,.82)',
  copper: '#d8b45a',
  friend: '#5fbf72',
  enemy: '#d9583f',
  neutral: '#9aa3ab',
  rare: '#8f7ae6',
  epic: '#c07ae6',
  text: 'rgba(255,255,255,.93)',
  halo: 'rgba(0,0,0,.75)'
};

let META = null, metaP = null, metaErr = '';
let lastNames = [];
let stats = { map: '', areas: 0, labels: 0, boxes: 0, friends: 0, pings: 0, flags: 0, loot: 0, ms: 0, names: [] };

/* ---------------------------- maps_meta.json ---------------------------- */
export function loadMeta() {
  if (!metaP) {
    metaP = fetch(META_URL)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => { META = j; return j; })
      .catch(e => { metaErr = String((e && e.message) || e); return null; });
  }
  return metaP;
}
export function meta() { return META; }
export function metaError() { return metaErr; }

// بنحوّل أي خريطة لشكل واحد: {bounds, areas:[{name_ar,x,z,w,d}], flags:[{label,x,z,r}]}
function normFromMapJson(j) {
  const b = (j && j.bounds) || {};
  const min = Array.isArray(b.min) ? b.min : [-125, -125];
  const max = Array.isArray(b.max) ? b.max : [125, 125];
  const areas = (j && j.areas ? j.areas : []).map(a => {
    const c = a.center || [0, 0], s = a.size || [0, 0];
    return { id: a.id, name_ar: a.name_ar || '', x: c[0] || 0, z: c[1] || 0, w: s[0] || 0, d: s[1] || 0, kind: a.kind || 'zone' };
  });
  const flags = (j && j.control_flags ? j.control_flags : []).map((f, i) => {
    const p = f.position || [0, 0, 0];
    return { id: f.id || 'flag_' + i, label: f.label || String(i + 1), x: p[0] || 0, z: p.length > 2 ? (p[2] || 0) : (p[1] || 0), r: f.capture_radius_m || 13 };
  });
  const blocks = (arr) => (Array.isArray(arr) ? arr : []).map(o => {
    const p = o.position || [0, 0, 0], sz = o.size || [0, 0, 0];
    return { x: p[0] || 0, z: p[2] !== undefined ? (p[2] || 0) : (p[1] || 0), w: sz[0] || 0, d: sz[2] || sz[1] || 0, r: (o.rotation_y || 0) * Math.PI / 180 };
  }).filter(o => o.w > 0 && o.d > 0);
  const buildings = blocks(j && j.buildings);
  const walls = blocks(j && j.walls);
  const cover = blocks(j && j.cover);
  /* حدود مساحة اللعب: من المباني والسور مش من bounds (٢٥٠م فيها فراغ حوالين اللعب) */
  const ext = (list) => {
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (const o of list) {
      if (o.w > 60 || o.d > 60) continue;          // ألواح الحدود العملاقة مش مساحة لعب
      const rr = Math.min(Math.max(o.w, o.d) / 2, 8);
      x0 = Math.min(x0, o.x - rr); x1 = Math.max(x1, o.x + rr);
      z0 = Math.min(z0, o.z - rr); z1 = Math.max(z1, o.z + rr);
    }
    return { x0, z0, x1, z1 };
  };
  let play = null;
  const e1 = ext(walls.concat(buildings));
  if (isFinite(e1.x0) && (e1.x1 - e1.x0) > 40 && (e1.z1 - e1.z0) > 40) {
    const pad = 4;
    play = { min: [e1.x0 - pad, e1.z0 - pad], max: [e1.x1 + pad, e1.z1 + pad] };
    /* مساحة اللعب مش بتعدّي حدود الخريطة: في خرائط فيها سور بره الحدود
       (ساحة صقر فيها ١٩ سور لحد z=74) كانت بتكبّر الميني ماب لـ١٧٧م بدل ١٠٤. */
    play.min[0] = Math.max(play.min[0], min[0]); play.min[1] = Math.max(play.min[1], min[1]);
    play.max[0] = Math.min(play.max[0], max[0]); play.max[1] = Math.min(play.max[1], max[1]);
    if (!((play.max[0] - play.min[0]) > 40 && (play.max[1] - play.min[1]) > 40)) play = null;
  }
  return {
    map_id: (j && j.meta && j.meta.map_id) || '',
    mode_id: (j && j.meta && j.meta.mode_id) || '',
    name_ar: (j && j.meta && j.meta.name_ar) || '',
    bounds: { min: [min[0], min[1]], max: [max[0], max[1]] },
    play, buildings, walls, cover, areas, flags
  };
}

function mapMeta(j) {
  if (!j) return null;
  const id = (j.meta && j.meta.map_id) || '';
  const hit = META && META.maps && META.maps[id];
  if (hit) return hit;
  return normFromMapJson(j);
}

/* ------------------------------ pings ------------------------------ */
// الأعداء بيظهروا على الماب لحظة الضرب بس. بنكتشف الطلقة من عدّاد b.shots
// بتاع وحدة البوتات (مش بنلمس وحدة البوتات خالص) وبنسجّل ping بيعيش ~٠.٩ ثانية.
const pings = [];
const seenShots = new WeakMap();

export function noteFire(x, z, team, kind) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return;
  pings.push({ x, z, team: team | 0, kind: kind || 'fire', t0: performance.now(), life: (kind === 'shot') ? 1500 : 900 });
  if (pings.length > 48) pings.splice(0, pings.length - 48);
}

export function pollBots(bots) {
  if (!bots || !bots.length) return 0;
  let n = 0;
  for (const b of bots) {
    if (!b) continue;
    const shots = b.shots | 0;
    let rec = seenShots.get(b);
    if (!rec) { seenShots.set(b, { shots, ping: null }); continue; }
    if (shots > rec.shots) {
      rec.shots = shots;
      if ((b.team | 0) !== 0 && b.alive !== false) {
        const p = (b.m && b.m.position) || null;
        const x = (typeof b.x === 'number') ? b.x : (p ? p.x : NaN);
        const z = (typeof b.z === 'number') ? b.z : (p ? p.z : NaN);
        // رشقة = ping واحد بيتجدد مكانه، مش ٦ نقط متراكبة فوق بعض
        if (rec.ping && pings.indexOf(rec.ping) >= 0) {
          rec.ping.x = x; rec.ping.z = z; rec.ping.t0 = performance.now();
        } else {
          rec.ping = { x, z, team: b.team | 0, kind: 'fire', t0: performance.now(), life: 900 };
          pings.push(rec.ping);
          if (pings.length > 48) pings.splice(0, pings.length - 48);
        }
        n++;
      }
    }
  }
  return n;
}

/* ------------------------------ الرسم ------------------------------ */
function overlap(a, b) {
  return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
}

function drawGrid(g, w, h, bx0, bz0, bx1, bz1, tx, tz, step) {
  g.strokeStyle = C.grid;
  g.lineWidth = 1;
  g.beginPath();
  for (let x = Math.ceil(bx0 / step) * step; x < bx1; x += step) {
    const px = Math.round(tx(x)) + .5;
    g.moveTo(px, 0); g.lineTo(px, h);
  }
  for (let z = Math.ceil(bz0 / step) * step; z < bz1; z += step) {
    const pz = Math.round(tz(z)) + .5;
    g.moveTo(0, pz); g.lineTo(w, pz);
  }
  g.stroke();
}

/* كتلة مستطيلة (مبنى/سور/حاجز) — بترسم بنفس دوران الخريطة */
function block(g, o, tx, tz, sc, pad) {
  const bw = Math.max(o.w * sc, pad || .8), bd = Math.max(o.d * sc, pad || .8);
  const px = tx(o.x), pz = tz(o.z);
  if (o.r) {
    g.save();
    g.translate(px, pz);
    g.rotate(-o.r);
    g.fillRect(-bw / 2, -bd / 2, bw, bd);
    g.restore();
  } else {
    g.fillRect(px - bw / 2, pz - bd / 2, bw, bd);
  }
}

function drawMapLayers(g, mm, tx, tz, sc) {
  let n = 0;
  /* أرض الساحة: لون رملي خفيف بدل الرمادي */
  g.fillStyle = 'rgba(200,172,124,.30)';
  g.fillRect(0, 0, 1e4, 1e4);
  /* المناطق: مسحة خفيفة عشان الشوارع والساحات تبان */
  g.fillStyle = 'rgba(255,255,255,.045)';
  for (const a of (mm.areas || [])) {
    if (!a || !a.w || !a.d) continue;
    block(g, { x: a.x, z: a.z, w: a.w, d: a.d }, tx, tz, sc, 1);
  }
  /* السور: خطوط رفيعة غامقة — بتبيّن الحدود */
  g.fillStyle = 'rgba(30,24,16,.72)';
  for (const o of (mm.walls || [])) { block(g, o, tx, tz, sc, 1); n++; }
  /* المباني: كتل فاتحة */
  g.fillStyle = C.build;
  for (const o of (mm.buildings || [])) {
    block(g, o, tx, tz, sc, 1.6);
    n++;
  }
  /* الحواجز الصغيرة */
  g.fillStyle = 'rgba(230,222,200,.45)';
  for (const o of (mm.cover || [])) { block(g, o, tx, tz, sc, 1); n++; }
  return n;
}

function drawBuildings(g, boxes, tx, tz, sc) {
  g.fillStyle = C.build;
  let n = 0;
  for (const o of boxes) {
    if (!o) continue;
    const bw = Math.max((o.w || 1) * sc, .8), bd = Math.max((o.d || 1) * sc, .8);
    const px = tx(o.x), pz = tz(o.z);
    if (o.r) {
      g.save();
      g.translate(px, pz);
      g.rotate(-o.r);            // دوران ثلاثي الأبعاد حوالين +Y = عكس عقارب الساعة على الشاشة
      g.fillRect(-bw / 2, -bd / 2, bw, bd);
      g.restore();
    } else {
      g.fillRect(px - bw / 2, pz - bd / 2, bw, bd);
    }
    n++;
  }
  return n;
}

function drawFlags(g, flags, points, tx, tz, sc) {
  let n = 0;
  for (let i = 0; i < flags.length; i++) {
    const f = flags[i];
    const pt = points && points[i] ? points[i] : null;
    const own = pt ? pt.owner : -1;
    const col = own === 0 ? C.friend : (own === 1 ? C.enemy : C.neutral);
    const px = tx(f.x), pz = tz(f.z);
    const rTrue = (f.r || 13) * sc;
    // دايرة مدى الالتقاط الحقيقية (خفيفة) + شارة ثابتة الحجم بحرفها جواها
    if (rTrue > 6) {
      g.strokeStyle = col;
      g.lineWidth = 1.1;
      g.globalAlpha = .45;
      g.beginPath(); g.arc(px, pz, rTrue, 0, 6.2832); g.stroke();
      g.globalAlpha = .10;
      g.fillStyle = col;
      g.beginPath(); g.arc(px, pz, rTrue, 0, 6.2832); g.fill();
    }
    const badge = clamp(rTrue, 6.5, 10);
    // شارة غامقة بإطار بلون صاحب النقطة وحرف أبيض — بتتقري على أي خلفية
    g.globalAlpha = .82;
    g.fillStyle = 'rgba(8,8,8,.9)';
    g.beginPath(); g.arc(px, pz, badge, 0, 6.2832); g.fill();
    g.globalAlpha = 1;
    g.strokeStyle = col;
    g.lineWidth = 1.6;
    g.beginPath(); g.arc(px, pz, badge, 0, 6.2832); g.stroke();
    if (pt && pt.contested) {                     // نقطة متنازع عليها: دايرة متقطّعة
      g.globalAlpha = .85;
      g.setLineDash([2, 2]);
      g.beginPath(); g.arc(px, pz, badge + 2.6, 0, 6.2832); g.stroke();
      g.setLineDash([]);
      g.globalAlpha = 1;
    }
    if (f.label) {
      const fs = clamp(Math.round(badge * 1.2), 7, 12);
      g.font = '700 ' + fs + 'px system-ui,-apple-system,"Segoe UI",sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#fff';
      // قرار ١٠:١٠ — مفيش أي نص جوه الميني-ماب (لا أسماء مناطق ولا أسماء نقاط)
      // g.fillText(f.label, px, pz + .5);
    }
    n++;
  }
  return n;
}

function drawLoot(g, loot, tx, tz) {
  let n = 0;
  for (const it of loot) {
    if (!it || !it.m || !it.m.position) continue;
    if (it.tier !== 'rare' && it.tier !== 'epic') continue;
    const px = tx(it.m.position.x), pz = tz(it.m.position.z);
    g.fillStyle = it.tier === 'epic' ? C.epic : C.rare;
    g.globalAlpha = .9;
    const r = it.tier === 'epic' ? 2.6 : 2.1;
    g.beginPath();
    g.moveTo(px, pz - r); g.lineTo(px + r, pz); g.lineTo(px, pz + r); g.lineTo(px - r, pz);
    g.closePath(); g.fill();
    n++;
  }
  g.globalAlpha = 1;
  return n;
}

function drawFriends(g, bots, tx, tz) {
  let n = 0;
  let mates = 0, foes = 0;
  for (const b of bots) {
    if (!b) continue;
    const enemy = (b.team | 0) !== 0;      // الأعداء كمان بيبانوا: نقطة حمرا، والفريق أخضر
    const p = (b.m && b.m.position) || null;
    const x = (typeof b.x === 'number') ? b.x : (p ? p.x : NaN);
    const z = (typeof b.z === 'number') ? b.z : (p ? p.z : NaN);
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    if (b.alive === false || (b.m && b.m.visible === false)) continue;
    g.fillStyle = enemy ? C.enemy : C.friend;
    g.beginPath(); g.arc(tx(x), tz(z), enemy ? 2.5 : 2.7, 0, 6.2832); g.fill();
    if (enemy) { g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 1; g.stroke(); foes++; } else mates++;
    n++;
  }
  return { n, mates, foes };
}

function drawPings(g, tx, tz, now) {
  let n = 0;
  for (let i = pings.length - 1; i >= 0; i--) {
    const p = pings[i];
    const age = (now - p.t0) / p.life;
    if (age >= 1) { pings.splice(i, 1); continue; }
    n++;
    const px = tx(p.x), pz = tz(p.z);
    const a = 1 - age;
    g.strokeStyle = C.enemy;
    g.lineWidth = 1.3;
    g.globalAlpha = a * .8;
    g.beginPath(); g.arc(px, pz, 2.6 + age * 8.5, 0, 6.2832); g.stroke();
    g.globalAlpha = Math.min(1, a * 1.6);
    g.fillStyle = C.enemy;
    g.beginPath(); g.arc(px, pz, 2, 0, 6.2832); g.fill();
    // علامة صغيرة فوق النقطة: عارفين إن فيه نار جاية من هنا
    g.globalAlpha = a * .9;
    g.beginPath();
    g.moveTo(px, pz - 5); g.lineTo(px - 1.8, pz - 8.2); g.lineTo(px + 1.8, pz - 8.2);
    g.closePath(); g.fill();
    g.globalAlpha = 1;
  }
  return n;
}

function drawNames(g, w, h, areas, flags, tx, tz, sc) {
  // قرار ١٠:٠٧ — الميني-ماب من غير لافتات أسماء. ببجي بيعرض اسم المنطقة اللي إنت فيها بس،
  // ولافتات كتير متراكبة بتخلي الخريطة مش مقروءة. اسم المنطقة بيظهر في شريط أعلى الخريطة.
  return 0;
  /* eslint-disable no-unreachable */
  if (!areas || !areas.length) return 0;
  const list = areas
    .filter(a => a && a.name_ar)
    .filter(a => {
      // لو فيه نقطة سيطرة على نفس المكان، حرف النقطة كفاية ومش بنكتب الاسم مرتين
      if (!flags || !flags.length) return true;
      return !flags.some(f => Math.hypot(f.x - a.x, f.z - a.z) < Math.max(6, (f.r || 13) * .8));
    })
    .map(a => ({ a, px: tx(a.x), pz: tz(a.z), size: Math.abs((a.w || 0) * (a.d || 0)) }))
    .sort((p, q) => q.size - p.size);
  const fs = clamp(Math.round(w * .050), 5.5, 8);
  g.font = '700 ' + fs + 'px system-ui,-apple-system,"Segoe UI",sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const placed = [];
  const drawn = [];
  let n = 0;
  for (const it of list) {
    const inside = it.px > 2 && it.px < w - 2 && it.pz > 2 && it.pz < h - 2;
    // علامة صغيرة على مركز المنطقة — بتفضل موجودة حتى لو الاسم مش داخل
    if (inside) {
      g.fillStyle = 'rgba(255,255,255,.30)';
      g.beginPath(); g.arc(it.px, it.pz, 1.1, 0, 6.2832); g.fill();
    }
    const tw = g.measureText(it.a.name_ar).width;
    const rect = { x: it.px - tw / 2 - 2, y: it.pz - fs / 2 - 1.5, w: tw + 4, h: fs + 3 };
    if (!inside || rect.x < 1 || rect.y < 1 || rect.x + rect.w > w - 1 || rect.y + rect.h > h - 1) continue;
    if (placed.some(r => overlap(r, rect))) continue;      // مش بنكدّس الأسماء فوق بعض
    placed.push(rect);
    drawn.push({ n: it.a.name_ar, x: Math.round(it.px), y: Math.round(it.pz), w: Math.round(tw) });
    // لوحة غامقة ورا الاسم — بتخلي النص مقروء فوق المباني
    g.fillStyle = 'rgba(0,0,0,.30)';
    const r = Math.min(3, rect.h / 2);
    g.beginPath();
    g.moveTo(rect.x + r, rect.y);
    g.lineTo(rect.x + rect.w - r, rect.y);
    g.quadraticCurveTo(rect.x + rect.w, rect.y, rect.x + rect.w, rect.y + r);
    g.lineTo(rect.x + rect.w, rect.y + rect.h - r);
    g.quadraticCurveTo(rect.x + rect.w, rect.y + rect.h, rect.x + rect.w - r, rect.y + rect.h);
    g.lineTo(rect.x + r, rect.y + rect.h);
    g.quadraticCurveTo(rect.x, rect.y + rect.h, rect.x, rect.y + rect.h - r);
    g.lineTo(rect.x, rect.y + r);
    g.quadraticCurveTo(rect.x, rect.y, rect.x + r, rect.y);
    g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.82)';
    g.fillText(it.a.name_ar, it.px, it.pz + .5);
    n++;
  }
  lastNames = drawn;
  return n;
}

function drawPlayer(g, P, tx, tz) {
  const px = tx(P.x), pz = tz(P.z);
  const yaw = P.yaw || 0;
  g.save();
  g.translate(px, pz);
  g.rotate(yaw + Math.PI);              // قدام اللاعب عند yaw=0 هو -Z = جنوب = تحت
  // مخروط رؤية خفيف
  const grd = g.createLinearGradient(0, 0, 0, -26);
  grd.addColorStop(0, 'rgba(255,255,255,.13)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(-9, -26); g.lineTo(9, -26); g.closePath(); g.fill();
  // سهم
  g.fillStyle = '#ffffff';
  g.strokeStyle = 'rgba(0,0,0,.55)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(0, -7.5); g.lineTo(5.2, 6); g.lineTo(0, 3.4); g.lineTo(-5.2, 6);
  g.closePath(); g.fill(); g.stroke();
  g.restore();
}

const LAST = { w: 0, h: 0, cx: 0, cz: 0, sc: 0 };

/* من نقطة على الميني-ماب لإحداثيات العالم — للبينج باللمس (طلب علي ٥:٢٧) */
export function screenToWorld(px, py) {
  if (!LAST.sc) return null;
  return { x: LAST.cx + (px - LAST.w / 2) / LAST.sc, z: LAST.cz - (py - LAST.h / 2) / LAST.sc };
}

export function draw(g, w, h, s) {
  if (!g || w < 2 || h < 2) return stats;
  s = s || {};
  const t0 = performance.now();
  const mm = mapMeta(s.mapJson);
  const b = (mm && (mm.play || mm.bounds)) || null;
  const bx0 = b && b.min ? b.min[0] : -125, bz0 = b && b.min ? b.min[1] : -125;
  const bx1 = b && b.max ? b.max[0] : 125, bz1 = b && b.max ? b.max[1] : 125;
  const sc = Math.min(w / Math.max(1, bx1 - bx0), h / Math.max(1, bz1 - bz0));
  const cx = (bx0 + bx1) / 2, cz = (bz0 + bz1) / 2;
  LAST.w = w; LAST.h = h; LAST.cx = cx; LAST.cz = cz; LAST.sc = sc;
  const tx = x => w / 2 + (x - cx) * sc;
  const tz = z => h / 2 - (z - cz) * sc;      // +Z فوق = شمال

  g.clearRect(0, 0, w, h);
  g.fillStyle = C.bg;
  g.fillRect(0, 0, w, h);
  g.save();
  g.beginPath(); g.rect(1, 1, w - 2, h - 2); g.clip();      // مفيش حاجة بترسم بره الماب

  const span = Math.max(bx1 - bx0, bz1 - bz0);
  drawGrid(g, w, h, bx0, bz0, bx1, bz1, tx, tz, span > 500 ? 100 : 50);

  const nbMap = mm ? drawMapLayers(g, mm, tx, tz, sc) : 0;
  const nb = drawBuildings(g, s.boxes || [], tx, tz, sc) + nbMap;

  // المنطقة (الزون)
  if (s.zone && s.zone.r) {
    g.strokeStyle = C.copper;
    g.lineWidth = 2;
    g.globalAlpha = .9;
    g.beginPath(); g.arc(tx(s.zone.cx), tz(s.zone.cz), s.zone.r * sc, 0, 6.2832); g.stroke();
    g.globalAlpha = 1;
  }

  // ٧٦٠: المنطقة الزرقاء (combat.blueZone) — دايرة أزرق بتقفل، والبره بيتلوّن أزرق خفيف
  try {
    const bzc = (typeof window !== 'undefined' && typeof window.__ZONE === 'function') ? window.__ZONE() : null;
    if (bzc && bzc.active && bzc.r > 0) {
      const zx = tx(bzc.cx), zy = tz(bzc.cz), zr = bzc.r * sc;
      g.save();
      g.beginPath(); g.rect(0, 0, w, h); g.arc(zx, zy, zr, 0, 6.2832, true);
      g.fillStyle = 'rgba(58,160,255,.16)'; g.fill('evenodd');
      g.restore();
      g.strokeStyle = '#3aa0ff'; g.lineWidth = 2.5; g.globalAlpha = .95;
      g.beginPath(); g.arc(zx, zy, zr, 0, 6.2832); g.stroke();
      g.globalAlpha = 1;
    }
  } catch (e) {}

  const nf = drawFlags(g, (mm && mm.flags) || [], s.points || [], tx, tz, sc);
  const nl = drawLoot(g, s.loot || [], tx, tz);
  pollBots(s.bots || []);
  const fr = drawFriends(g, s.bots || [], tx, tz);
  const nfr = fr.n;
  const np = drawPings(g, tx, tz, performance.now());
  const nn = drawNames(g, w, h, (mm && mm.areas) || [], (mm && mm.flags) || [], tx, tz, sc);
  if (s.P) drawPlayer(g, s.P, tx, tz);
  g.restore();

  // إطار
  g.strokeStyle = 'rgba(255,255,255,.45)';
  g.lineWidth = 2;
  g.strokeRect(1, 1, w - 2, h - 2);

  stats = {
    map: (mm && mm.map_id) || '', areas: ((mm && mm.areas) || []).length, labels: nn,
    boxes: nb, friends: nfr, mates: fr.mates, foes: fr.foes, pings: np, flags: nf, loot: nl,
    buildings: mm ? (mm.buildings || []).length : 0, walls: mm ? (mm.walls || []).length : 0,
    play: b && b.min ? [b.min[0], b.min[1], b.max[0], b.max[1]] : null,
    names: lastNames.slice(),
    ms: Math.round((performance.now() - t0) * 10) / 10
  };
  return stats;
}

export function getStats() { return stats; }

register('minimap', {
  init() { loadMeta(); },
  update() { /* الرسم نفسه بيحصل من ui/hud.js وقت تحديث الـHUD */ }
});

// أدوات اختبار (بتتقرأ من الـconsole في اختبار Chrome headless)
if (typeof window !== 'undefined') {
  window.__MM = {
    stats: () => ({ ...stats }),
    meta: () => META,
    metaError: () => metaErr,
    pings: () => pings.length,
    pingPos: () => pings.map(q => ({ x: q.x, z: q.z, age: Math.round(performance.now() - q.t0) })),
    fire: (x, z, team) => noteFire(x, z, team || 1, 'fire'),
    clearPings: () => { pings.length = 0; }
  };
}
