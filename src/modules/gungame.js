// gungame.js — وضع «سباق الأسلحة» (Gun Game): كل قتلة = السلاح اللي بعده.
//
// الفكرة زي ببجي: تبدأ بمسدس، وكل واحد تموّته بيرقّيك سلاح واحد في تدرّج ثابت
// من الأسهل للأصعب (مسدس → SMG → AR → DMR → سنيبر). اللي يخلص آخر سلاح يكسب.
//
// الاستخدام:
//   get('gungame').start()          // يبدأ من أول السلاح
//   get('gungame').state()          // {active, step, total, id, name, next, kills, done}
//   get('gungame').advance()        // يتنادى تلقائي على كل قتلة للاعب
//   get('gungame').stop()
//   window.__GG                     // نفس الـAPI للتشخيص/الهارنس
//   ?gungame=1                      // يبدأ لوحده مع الماتش
//
// كل سلاح بيجيله سكوب افتراضي زي ببجي: المسدسات حديد، SMG وAR ريد دوت،
// DMR ٤×، السنايبر ٨×. والذخيرة بتتملي عند كل ترقية.
import { register, on, emit, get } from '../shared.js';

/* التدرّج: من الأسهل للأصعب. optic = السكوب الافتراضي (null = حديد). */
export const LADDER = [
  { id: 'p92',     optic: null,       name: 'P92' },
  { id: 'p1911',   optic: null,       name: 'P1911' },
  { id: 'uzi',     optic: 'red_dot',  name: 'UZI' },
  { id: 'ump45',   optic: 'red_dot',  name: 'UMP45' },
  { id: 'vector',  optic: 'red_dot',  name: 'Vector' },
  { id: 'm416',    optic: 'red_dot',  name: 'M416' },
  { id: 'scar_l',  optic: 'red_dot',  name: 'SCAR-L' },
  { id: 'm762',    optic: 'red_dot',  name: 'Beryl M762' },
  { id: 'mini14',  optic: 'scope_4x', name: 'Mini 14' },
  { id: 'sks',     optic: 'scope_4x', name: 'SKS' },
  { id: 'kar98k',  optic: 'scope_8x', name: 'Kar98K' },
  { id: 'awm',     optic: 'scope_8x', name: 'AWM' },
];

const S = { active: false, step: 0, kills: 0, done: false, el: null, auto: false };

const AR_NUM = (n) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function api() { try { return (typeof window !== 'undefined') ? window.__T : null; } catch (e) { return null; } }

export function state() {
  const cur = LADDER[S.step] || null, nxt = LADDER[S.step + 1] || null;
  return {
    active: S.active, step: S.step, total: LADDER.length,
    id: cur ? cur.id : null, name: cur ? cur.name : null,
    optic: cur ? cur.optic : null,
    next: nxt ? nxt.name : null, nextId: nxt ? nxt.id : null,
    kills: S.kills, done: S.done,
  };
}

/* بيدّي اللاعب سلاح الدرجة الحالية + السكوب الافتراضي + ذخيرة مليانة */
/* بيدّي اللاعب سلاح الدرجة الحالية + السكوب الافتراضي + ذخيرة مليانة.
   - السلاح بيتحط في السلوت الحقيقي عبر takeWeapon بتاع weapons.js (مش الـviewmodel بس)،
     وإلا السلاح الافتراضي بيرجع يظهر بعد لحظة.
   - الترقيات بتتصفّ في طابور: قتلتين ورا بعض ما يسبقوش بعض. */
async function giveNow(step) {
  const e = LADDER[step];
  if (!e) return null;
  const T = api();
  try {
    const WPN = (typeof get === 'function') ? get('weapons') : null;
    if (WPN && typeof WPN.takeWeapon === 'function') await WPN.takeWeapon(e.id);
    else if (T && typeof T.setWeapon === 'function') await T.setWeapon(e.id);
  } catch (err) { }
  try {
    const A = (typeof window !== 'undefined') ? window.__ATTACH : null;
    if (A && typeof A.set === 'function') A.set(e.id, 'optic', e.optic || null);
  } catch (err) { }
  try {
    const w = T && T.W;
    if (w && w.def) {
      const mag = w.def.mag || 30;
      w.mag = mag;
      w.reserve = Math.max(w.reserve || 0, mag * 6);
      w.reloading = 0;
    }
  } catch (err) { }
  return e;
}
let _chain = Promise.resolve();
function give(step) {
  const run = () => giveNow(step);
  const next = _chain.then(run, run);
  _chain = next.then(() => { }, () => { });
  return next;
}

export function start(opts) {
  S.active = true; S.step = 0; S.kills = 0; S.done = false;
  if (opts && opts.auto) S.auto = true;
  give(0).then(() => { draw(); emit('gungame_start', state()); });
  draw();
  return state();
}

export function stop() {
  S.active = false;
  if (S.el) S.el.style.display = 'none';
  return state();
}

export function advance() {
  if (!S.active || S.done) return state();
  S.kills++;
  if (S.step >= LADDER.length - 1) {
    S.done = true; draw(); emit('gungame_win', state()); return state();
  }
  S.step++;
  if (S.step >= LADDER.length - 1) S.done = true;   // آخر سلاح = الفوز
  give(S.step).then(() => draw());
  draw();
  emit(S.done ? 'gungame_win' : 'gungame_step', state());
  return state();
}

/* ---------- شريط الحالة على الشاشة: المستوى الحالي واللي بعده ---------- */
function draw() {
  if (typeof document === 'undefined' || !document.body) return;
  if (!S.el) {
    const d = document.createElement('div');
    d.id = 'gg-badge';
    d.style.cssText = 'position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:9999;' +
      'display:none;padding:4px 12px;border-radius:14px;background:rgba(0,0,0,.55);' +
      'border:1px solid rgba(255,255,255,.22);color:#fff;font:700 13px/1.5 system-ui,sans-serif;' +
      'text-align:center;pointer-events:none;white-space:nowrap';
    document.body.appendChild(d);
    S.el = d;
  }
  if (!S.active) { S.el.style.display = 'none'; return; }
  const st = state();
  const line = st.done
    ? 'أكملت التدرّج — ' + st.name
    : (st.name || '') + '  ·  ' + AR_NUM(st.step + 1) + '/' + AR_NUM(st.total) +
    (st.next ? '  ←  ' + st.next : '');
  S.el.textContent = line;
  S.el.style.display = 'block';
}

/* ---------- الربط ---------- */
try {
  on('kill', (d) => { if (S.active && !S.done && d && d.killer === 'player') advance(); });
} catch (e) { }
try {
  on('start', () => { if (S.auto) start({ auto: true }); });
} catch (e) { }
/* وضع «سباق الأسلحة» الموجود في modes.js بيبعت ladder_step — بنستخدمه عشان السلاح
   اللي بيتسلّم فعلاً يبقى من تدرّجنا (وسكوبه وذخيرته)، من غير ما نلمس modes.js. */
try {
  on('ladder_step', (d) => {
    if (!d || typeof d.step !== 'number') return;
    S.active = true; S.done = false;
    S.step = Math.max(0, Math.min(d.step, LADDER.length - 1));
    give(S.step).then(() => draw());
    draw();
  });
} catch (e) { }
try {
  if (typeof window !== 'undefined') {
    let auto = false;
    try { auto = /[?&]gungame=1/.test(String(location.search || '')); } catch (e) { }
    if (auto) {
      S.auto = true;
      const t = setInterval(() => {
        const T = api();
        if (T && typeof T.setWeapon === 'function') { clearInterval(t); start({ auto: true }); }
      }, 700);
      setTimeout(() => clearInterval(t), 120000);
    }
  }
} catch (e) { }

export function badge() { return S.el; }
const MOD = { start, stop, state, advance, LADDER, badge };
try { register('gungame', MOD); } catch (e) { }
try { if (typeof window !== 'undefined') window.__GG = MOD; } catch (e) { }
try { if (typeof window !== 'undefined') window.__GG_EMIT = (ev, d) => emit(ev, d || {}); } catch (e) { }
export default MOD;
