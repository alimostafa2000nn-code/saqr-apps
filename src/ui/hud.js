// src/ui/hud.js — HUD اللعب (مرجع بصري: ببجي)
// ---------------------------------------------------------------------------
// عناصر مستقلة عن index.html: الوحدة بتبني الـDOM بتاعها بنفسها.
//   • خريطة صغيرة فوق يمين (canvas) — مباني + بوتات + دايرة المنطقة + سهم اللاعب
//   • بوصلة فوق في النص (شريط درجات)
//   • شريط صحة تحت (أبيض/أسود شفاف، النحاسي في المؤشرات بس)
//   • رصاص تحت يمين + اسم السلاح
//   • سجل قتل فوق شمال
//   • عمود ١/٢/٣ لتبديل السلاح فوق عصا الحركة على الشمال (bottom 36vh)
//   • عمود انخفاض/استخدم/ارمِ على يمين زر الإطلاق (right 38.8vh، bottom 2.4/11.4/20.4vh)
// كل الألوان محايدة: أبيض/أسود شفاف، والنحاسي #d8b45a للمؤشرات.
// ---------------------------------------------------------------------------
const COPPER = '#d8b45a';
const AR = '٠١٢٣٤٥٦٧٨٩';
const ad = n => String(n).replace(/[0-9]/g, d => AR[+d]);

let el = {};
let ctx2d = null;
let mapCanvas = null;
let kills = [];
let hooks = {};

const CSS = `
#modehud{top:8.6vmin !important}
#ph{position:fixed;inset:0;pointer-events:none;z-index:6;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;direction:rtl}
#ph .pn{position:absolute;background:#00000066;border:1px solid #ffffff2e;border-radius:10px;backdrop-filter:blur(2px)}
#ph-map{right:2vmin;top:2vmin;width:27vmin;height:27vmin;border-radius:12px;overflow:hidden}
#ph-map canvas{display:block;width:100%;height:100%}
#ph-comp{left:50%;top:1.6vmin;transform:translateX(-50%);width:42vmin;height:5vmin;overflow:hidden}
#ph-comp canvas{display:block;width:100%;height:100%}
#ph-hp{left:50%;bottom:2.2vmin;transform:translateX(-50%);width:46vmin;height:2.6vmin;border-radius:6px;overflow:hidden;background:#00000077}
#ph-hpfill{position:absolute;inset:0;width:100%;background:#f2f2f2cc;transition:width .12s linear}
#ph-hptx{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 1.7vmin/1 system-ui;color:#111;text-shadow:0 1px 0 #fff8}
#ph-ammo{right:3vmin;bottom:4vmin;min-width:22vmin;padding:1.1vmin 1.6vmin;text-align:center}
#ph-mag{font:800 5vmin/1 system-ui;color:#fff;text-shadow:0 2px 4px #0009;direction:ltr;unicode-bidi:isolate}
#ph-mag span{font-size:1.9vmin;color:#ffffffb0;font-weight:600}
#ph-wn{font:600 2.6vmin/1 system-ui;color:#ffffffcc;margin-top:.6vmin;display:flex;align-items:center;gap:.6vmin;justify-content:center}
#ph .hud-icon{width:3.2vmin;height:3.2vmin;stroke:currentColor;fill:none;flex:none;opacity:.92;vertical-align:-.4vmin}
#ph-ammo{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5vmin}
#ph-hpicon{position:absolute;left:-3.6vmin;top:50%;transform:translateY(-50%);width:2.8vmin;height:2.8vmin;stroke:#fff;fill:none;opacity:.9}
#ph-kf{position:absolute;left:2vmin;top:2vmin;display:flex;flex-direction:column;gap:.6vmin;max-width:40vmin}
#ph-kf .row{background:#00000070;border:1px solid #ffffff26;border-radius:8px;padding:.5vmin 1vmin;font:600 1.6vmin/1.2 system-ui;color:#fff}
#ph-kf .row b{color:${COPPER}}
#ph-slots{position:absolute;left:4vmin;bottom:36vh;display:flex;flex-direction:column;gap:1.2vmin;pointer-events:auto}
#ph-slots .sl{width:8vmin;height:8vmin;border-radius:12px;background:#00000066;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;font:700 2.6vmin/1 system-ui;color:#fff;text-shadow:0 1px 2px #0008}
#ph-slots .sl.on{border-color:${COPPER};box-shadow:0 0 0 1px ${COPPER}55 inset;color:${COPPER}}
#ph-act{right:3vmin;bottom:34vmin;position:absolute;pointer-events:auto}
#ph-act .ab{position:absolute;right:0;width:8vmin;height:8vmin;border-radius:50%;background:#00000066;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;font:600 1.7vmin/1 system-ui;color:#fff;text-align:center;text-shadow:0 1px 2px #0008}
#ph-act .ab:active{background:#ffffff33}
`;

function mk(tag, id, css) {
  const d = document.createElement(tag);
  if (id) d.id = id;
  if (css) d.style.cssText = css;
  return d;
}

import * as af from '../modules/audio_free.js';

export function initHud(opts) {
  hooks = opts || {};
  if (document.getElementById('ph')) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const root = mk('div', 'ph');
  document.body.appendChild(root);

  // خريطة صغيرة
  const mapBox = mk('div', 'ph-map', 'position:absolute');
  mapBox.className = 'pn';
  mapCanvas = mk('canvas');
  mapBox.appendChild(mapCanvas);
  root.appendChild(mapBox);
  ctx2d = mapCanvas.getContext('2d');

  // بوصلة
  const comp = mk('div', 'ph-comp');
  comp.className = 'pn';
  const cc = mk('canvas');
  comp.appendChild(cc);
  root.appendChild(comp);
  el.comp = cc;
  el.compCtx = cc.getContext('2d');

  const ico = (id, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', cls || 'hud-icon');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  };

  // صحة
  const hp = mk('div', 'ph-hp');
  hp.className = 'pn';
  const hpFill = mk('div', 'ph-hpfill');
  const hpTx = mk('div', 'ph-hptx');
  hp.appendChild(hpFill); hp.appendChild(hpTx);
  try { hp.appendChild(ico('icon_health', 'hud-icon')); hp.lastChild.id = 'ph-hpicon'; } catch (e) {}
  root.appendChild(hp);
  el.hpFill = hpFill; el.hpTx = hpTx;

  // رصاص
  const ammo = mk('div', 'ph-ammo');
  ammo.className = 'pn';
  const mag = mk('div', 'ph-mag');
  const wn = mk('div', 'ph-wn');
  try { ammo.appendChild(ico('icon_ammo')); } catch (e) {}
  ammo.appendChild(mag); ammo.appendChild(wn);
  root.appendChild(ammo);
  el.mag = mag; el.wn = wn;
  try { const wi = ico('icon_weapon'); wi.style.width = '2vmin'; wi.style.height = '2vmin'; wn.appendChild(wi); } catch (e) {}

  // سجل القتل
  const kf = mk('div', 'ph-kf');
  root.appendChild(kf);
  el.kf = kf;

  // أعمدة الأزرار
  const slots = mk('div', 'ph-slots');
  for (let i = 0; i < 3; i++) {
    const b = mk('div', 'ph-sl' + i);
    b.className = 'sl';
    b.textContent = ad(i + 1);
    b.addEventListener('touchstart', e => { e.preventDefault(); try{af.ui('click')}catch(_){} if (hooks.onSlot) hooks.onSlot(i); }, { passive: false });
    b.addEventListener('click', () => { if (hooks.onSlot) hooks.onSlot(i); });
    slots.appendChild(b);
    el['sl' + i] = b;
  }
  root.appendChild(slots);

  const act = mk('div', 'ph-act');
  const acts = [
    { id: 'crouch', t: 'انخفاض', bottom: '0vmin', fn: 'onCrouch' },
    { id: 'jump', t: 'قفز', bottom: '27vmin', fn: 'onJump' },
    { id: 'use', t: 'استخدم', bottom: '9vmin', fn: 'onUse' },
    { id: 'throw', t: 'ارمِ', bottom: '18vmin', fn: 'onThrow' },
  ];
  for (const a of acts) {
    const b = mk('div', 'ph-a-' + a.id);
    b.className = 'ab';
    b.textContent = a.t;
    b.style.bottom = a.bottom;
    b.addEventListener('touchstart', e => { e.preventDefault(); try{af.ui('click')}catch(_){} if (hooks[a.fn]) hooks[a.fn](); }, { passive: false });
    b.addEventListener('click', () => { if (hooks[a.fn]) hooks[a.fn](); });
    act.appendChild(b);
    el['a' + a.id] = b;
  }
  root.appendChild(act);

  window.__PHUD = () => ({ kills: kills.length, hp: el.hpTx.textContent, mag: el.mag.textContent, wn: el.wn.textContent });
}

export function pushKill(killer, victim) {
  kills.unshift({ killer, victim, t: performance.now() });
  kills = kills.slice(0, 4);
  if (!el.kf) return;
  el.kf.innerHTML = kills.map(k => `<div class="row"><b>${k.killer}</b> ← ${k.victim}</div>`).join('');
}

function sizeCanvas(c) {
  const r = c.getBoundingClientRect();
  const w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { w, h };
}

function drawMap(s) {
  if (!ctx2d) return;
  const { w, h } = sizeCanvas(mapCanvas);
  const g = ctx2d;
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(14,13,11,.86)';
  g.fillRect(0, 0, w, h);
  const B = s.bounds || 500;
  const sc = Math.min(w, h) / (B * 2);            // عالم → بكسل
  const cx = w / 2, cy = h / 2;
  const tx = x => cx + x * sc, tz = z => cy + z * sc;

  // مباني
  g.fillStyle = 'rgba(244,236,214,.8)';
  for (const b of (s.boxes || [])) {
    const bw = Math.max(1, (b.w || 1) * sc), bd = Math.max(1, (b.d || 1) * sc);
    g.fillRect(tx(b.x) - bw / 2, tz(b.z) - bd / 2, bw, bd);
  }
  // دايرة المنطقة
  if (s.zone && s.zone.r) {
    g.strokeStyle = 'rgba(216,180,90,.9)';
    g.lineWidth = 2.2;
    g.beginPath(); g.arc(tx(s.zone.cx), tz(s.zone.cz), s.zone.r * sc, 0, Math.PI * 2); g.stroke();
  }
  // بوتات
  for (const b of (s.bots || [])) {
    if (!b.m || !b.m.visible) continue;
    g.fillStyle = b.team === 0 ? '#5fbf72' : '#d9583f';
    g.beginPath(); g.arc(tx(b.m.position.x), tz(b.m.position.z), 3, 0, Math.PI * 2); g.fill();
  }
  // اللاعب
  const px = tx(s.P.x), pz = tz(s.P.z);
  g.save();
  g.translate(px, pz);
  g.rotate(-s.P.yaw);
  g.fillStyle = '#ffffff';
  g.beginPath(); g.moveTo(0, -7); g.lineTo(5, 5.5); g.lineTo(-5, 5.5); g.closePath(); g.fill();
  g.restore();
  // إطار
  g.strokeStyle = 'rgba(255,255,255,.45)';
  g.lineWidth = 2;
  g.strokeRect(1, 1, w - 2, h - 2);
}

function drawCompass(s) {
  const c = el.comp; if (!c) return;
  const { w, h } = sizeCanvas(c);
  const g = el.compCtx;
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,0,.35)';
  g.fillRect(0, 0, w, h);
  const deg = ((-s.P.yaw * 180 / Math.PI) % 360 + 360) % 360;
  const span = 120;                         // ١٢٠ درجة على الشريط
  const pxPerDeg = w / span;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let d = -span / 2; d <= span / 2; d += 5) {
    const val = ((deg + d) % 360 + 360) % 360;
    const x = w / 2 + d * pxPerDeg;
    const major = Math.abs(val % 45) < 2.5;
    g.fillStyle = major ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.35)';
    const hgt = major ? h * 0.45 : h * 0.22;
    g.fillRect(x - .5, h - hgt, 1, hgt);
    if (major) {
      const lab = val < 22.5 || val > 337.5 ? 'ش' : val < 112.5 ? 'ق' : val < 202.5 ? 'ج' : 'غ';
      g.fillStyle = 'rgba(255,255,255,.9)';
      g.font = `700 ${Math.round(h * 0.42)}px system-ui`;
      g.fillText(lab, x, h * 0.3);
    }
  }
  g.fillStyle = COPPER;
  g.fillRect(w / 2 - 1, 0, 2, h);
}

export function updateHud(s) {
  if (!s || !el.hpFill) return;
  const hp = Math.max(0, Math.round(s.P.hp));
  el.hpFill.style.width = Math.min(100, hp) + '%';
  el.hpTx.textContent = ad(hp);
  el.hpFill.style.background = hp > 60 ? '#f2f2f2cc' : hp > 25 ? '#e7c06acc' : '#d9583fdd';

  const d = s.W && s.W.def;
  if (d) {
    const res = d.ammo ? ((s.W.reserve && s.W.reserve[d.ammo]) || 0) : 0;
    el.mag.innerHTML = ad(s.W.mag) + ' <span>/ ' + ad(res) + '</span>';
    el.wn.textContent = d.ar || d.id || '';
  } else {
    el.mag.textContent = '';
    el.wn.textContent = '';
  }
  for (let i = 0; i < 3; i++) {
    const b = el['sl' + i];
    if (!b) continue;
    const has = s.W && s.W.slots && s.W.slots[i];
    b.style.opacity = has ? '1' : '.38';
    b.classList.toggle('on', !!(s.W && s.W.slot === i));
  }
  if (el.acrouch) el.acrouch.style.opacity = '1';
  if (el.ajump) el.ajump.style.opacity = (s.grounded === false) ? '.45' : '1';

  drawMap(s);
  drawCompass(s);
}
