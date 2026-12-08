// src/modules/deathscreen.js — شاشة الموت (فريق القتال واللوت)
// ---------------------------------------------------------------------------
// المشكلة اللي بتحلها: اللاعب لما يموت كان بيفضل واقف في مكانه، الدنيا شغالة حواليه،
// بيقدر يلف ويضرب بس مش بيتحرك. ده بيبان كإن اللعبة عطلانة. الشاشة دي بتقول له بالظبط
// إيه اللي حصل، مين قتله، وامتى هيرجع — وبتمنع أي إدخال لحد ما يرجع.
//
// اللي بتعمله:
//   • «اتقتلت» بخط كبير + اسم اللي قتلك (من bots.js عبر noteKiller).
//   • عدّاد إحياء لو الوضع فيه إحياء، أو «الماتش خلص لك» لو مفيش.
//   • زرارين: «شاهد» (يشيل اللوحة ويسيب الشاشة مراقبة) و«اخرج للمنيو».
//   • قفل كامل: طبقة بتمنع اللمس توصل لأزرار اللعب (النار/النظر) وهو ميّت.
//   • بتسلّم مكان القاتل لـwindow.__KILLCAM عشان main.js يطلّع الكاميرا فوق وتبص عليه
//     (سطرين في patches/death-cam.patch — الكاميرا مش ملكي).
//
// مش بتلمس أي ملف تاني. صفر نت، صفر مكتبات.
import { register, on, EV, AD } from '../shared.js';

const LS = 'maydan_combat_v1';

const CSS = `
#ds-root{position:fixed;inset:0;z-index:9;direction:rtl;display:none;
  font-family:'Cairo',system-ui,-apple-system,sans-serif;color:#fff}
#ds-root.on{display:block}
#ds-lock{position:absolute;inset:0;pointer-events:auto;touch-action:none;background:
  radial-gradient(120% 90% at 50% 40%,#3a0d0a55 0%,#000000cc 75%)}
#ds-panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(88vw,360px);padding:18px 16px 14px;text-align:center;pointer-events:auto;
  background:#0b0d12f2;border:1px solid #ffffff26;border-radius:18px;
  box-shadow:0 12px 40px #000000aa}
#ds-panel .big{font-size:32px;font-weight:800;letter-spacing:.5px;color:#ff5a4d;margin-bottom:8px}
#ds-panel .by{font-size:14px;opacity:.9;margin-bottom:10px}
#ds-panel .by b{color:#f0d68c}
#ds-panel .info{display:none;align-items:center;justify-content:center;gap:8px;font-size:13px;opacity:.95;
 margin:-4px 0 10px;color:#dfe6ee;flex-wrap:wrap}
#ds-panel .info .w{color:#f0d68c;font-weight:800;letter-spacing:.4px}
#ds-panel .info .sep{width:3px;height:3px;border-radius:50%;background:#ffffff55;display:inline-block}
#ds-panel .info i.hs{width:11px;height:11px;border-radius:50%;border:2px solid #ff6a4a;display:inline-block;position:relative}
#ds-panel .info i.hs::before{content:"";position:absolute;inset:2px;border-radius:50%;background:#ff6a4a}
#ds-panel .info .hst{color:#ff8a76;font-weight:700}
#ds-panel .cd{font-size:17px;font-weight:700;color:#8ee6ff;margin-bottom:6px;min-height:24px}
#ds-panel .cd b{color:#fff;font-size:24px}
#ds-panel .bar{height:6px;border-radius:4px;background:#ffffff1f;overflow:hidden;margin:0 0 12px}
#ds-panel .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#8ee6ff,#4fc3f7);
  transition:width .25s linear}
#ds-panel .row{display:flex;gap:8px}
#ds-panel button{flex:1 1 0;min-height:44px;border-radius:12px;border:1px solid #ffffff2b;
  background:#ffffff14;color:#fff;font-family:inherit;font-size:14px;font-weight:700}
#ds-panel button.p{background:linear-gradient(180deg,#f0d68c,#d8b45a);color:#151a22;border:0}
#ds-hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);display:none;
  background:#0b0b0bd9;border:1px solid #ffffff33;border-radius:12px;padding:7px 14px;font-size:13px}
#ds-hint.on{display:block}
`;

const S = { ctx: null, root: null, lock: null, panel: null, hint: null,
  elBy: null, elCd: null, watchBtn: null, menuBtn: null,
  killer: null, watching: false, dead: false, shownAt: 0 };

function build() {
  if (S.root || typeof document === 'undefined' || !document.body) return S.root;
  const st = document.createElement('style'); st.id = 'ds-css'; st.textContent = CSS;
  document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'ds-root';
  document.body.appendChild(root);

  const lock = document.createElement('div'); lock.id = 'ds-lock'; root.appendChild(lock);
  // القفل: أي لمسة أو كليك بتبلع هنا ومش بتوصل لأزرار اللعب تحتيها
  const swallow = (e) => { try { e.preventDefault(); e.stopPropagation(); } catch (_) {} };
  for (const ev of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'contextmenu']) {
    lock.addEventListener(ev, swallow, { passive: false, capture: true });
  }

  const panel = document.createElement('div'); panel.id = 'ds-panel'; root.appendChild(panel);
  const big = document.createElement('div'); big.className = 'big'; big.textContent = 'اتقتلت'; panel.appendChild(big);
  const by = document.createElement('div'); by.className = 'by'; panel.appendChild(by);
  const info = document.createElement('div'); info.className = 'info'; panel.appendChild(info);
  const cd = document.createElement('div'); cd.className = 'cd'; panel.appendChild(cd);
  const bar = document.createElement('div'); bar.className = 'bar';
  const barI = document.createElement('i'); bar.appendChild(barI); panel.appendChild(bar);
  const row = document.createElement('div'); row.className = 'row'; panel.appendChild(row);

  const watch = document.createElement('button'); watch.type = 'button'; watch.textContent = 'شاهد';
  watch.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); setWatching(true); });
  const menu = document.createElement('button'); menu.type = 'button'; menu.className = 'p'; menu.textContent = 'اخرج للمنيو';
  menu.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toMenu(); });
  // RTL: الأساسي (الدهبي) بيبقى أول عنصر = أقصى اليمين
  row.appendChild(menu); row.appendChild(watch);

  const hint = document.createElement('div'); hint.id = 'ds-hint';
  hint.textContent = 'شاهد — هترجع أول ما الإحياء يخلص';
  hint.addEventListener('click', (e) => { e.preventDefault(); setWatching(false); });
  root.appendChild(hint);

  S.root = root; S.lock = lock; S.panel = panel; S.hint = hint; S.bar = barI; S.barBox = bar;
  S.elBy = by; S.elInfo = info; S.elCd = cd; S.watchBtn = watch; S.menuBtn = menu;
  return root;
}

function player() {
  const c = S.ctx || {};
  return c.P || (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
}

function setWatching(on) {
  S.watching = !!on;
  if (!S.panel) return;
  S.panel.style.display = S.watching ? 'none' : '';
  if (S.hint) S.hint.classList.toggle('on', S.watching && S.dead);
}

function toMenu() {
  try {
    if (typeof window !== 'undefined' && window.__MENU && window.__MENU.open) { window.__MENU.open('menu'); return true; }
    if (typeof window !== 'undefined' && window.__MENU && window.__MENU.show) { window.__MENU.show('menu'); return true; }
  } catch (e) { /* ignore */ }
  return false;
}

// اسم ومكان اللي قتلك — bots.js بينده عليها لحظة الإصابة القاتلة
export function noteKiller(name, x, z, info) {
  const inf = info && typeof info === 'object' ? info : null;
  S.killer = { name: name || null, x: (typeof x === 'number' ? x : null), z: (typeof z === 'number' ? z : null),
    weapon: inf && inf.weapon ? String(inf.weapon) : null,
    dmg: inf && inf.dmg != null && isFinite(+inf.dmg) ? Math.round(+inf.dmg) : null,
    dist: inf && inf.dist != null && isFinite(+inf.dist) ? Math.round(+inf.dist) : null,
    head: !!(inf && inf.head) };
  if (typeof window !== 'undefined') {
    window.__KILLCAM = (S.killer.x != null && S.killer.z != null) ? { x: S.killer.x, z: S.killer.z } : null;
  }
  return S.killer;
}
try { if (typeof window !== 'undefined') window.__DS = { noteKiller, deathInfo, isOpen, watching, state: () => S }; } catch (e) {}

// عدّاد الإحياء: بيرجع {mode:'respawn', left} أو {mode:'none'}
export function deathInfo(now, P) {
  P = P || player();
  if (!P) return { mode: 'none', left: 0 };
  let st = null;
  try { const md = (S.ctx && S.ctx.modes) || null; st = md && md.state ? md.state() : null; } catch (e) { st = null; }
  const policy = st && st.cfg && st.cfg.respawn;
  if (policy === 'none') return { mode: 'none', left: 0 };
  const at = Number(P.respawnAt) || 0;
  const left = Math.max(0, Math.ceil((at - now) / 1000));
  return { mode: 'respawn', left };
}

function show() {
  build();
  if (!S.root) return;
  S.root.classList.add('on');
  S.dead = true;
  S.shownAt = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const P0 = player();
  S.deadTotal = P0 && P0.respawnAt ? Math.max(1, Math.ceil((P0.respawnAt - S.shownAt) / 1000)) : 0;
  setWatching(false);
  if (S.elBy) {
    const k = S.killer && S.killer.name;
    S.elBy.innerHTML = k ? ('قتلك <b>' + String(k).replace(/[<>&]/g, '') + '</b>') : 'قتلك عدو';
  }
  // ٧٦٠: السلاح + الضرر + المسافة + الهيدشوت (زي ببجي) — بتيجي من bots.js عبر noteKiller
  if (S.elInfo) {
    const K = S.killer || {};
    const bits = [];
    if (K.weapon) bits.push('<b class="w">' + String(K.weapon).replace(/[<>&]/g, '') + '</b>');
    if (K.dmg != null) bits.push('<span>' + AD(K.dmg) + ' ضرر</span>');
    if (K.dist != null) bits.push('<span>' + AD(K.dist) + ' م</span>');
    if (K.head) bits.push('<i class="hs"></i><span class="hst">هيدشوت</span>');
    S.elInfo.innerHTML = bits.join('<i class="sep"></i>');
    S.elInfo.style.display = bits.length ? 'flex' : 'none';
  }
  updateCounter();
}

function hide() {
  if (!S.root) return;
  S.root.classList.remove('on');
  S.dead = false;
  S.watching = false;
  S.killer = null;
  if (typeof window !== 'undefined') window.__KILLCAM = null;
  if (S.hint) S.hint.classList.remove('on');
}

function updateCounter() {
  if (!S.elCd || !S.dead) return;
  const P = player();
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const info = deathInfo(now, P);
  if (info.mode === 'none') {
    S.elCd.innerHTML = 'الماتش خلص لك';
    if (S.barBox) S.barBox.style.display = 'none';
    return;
  }
  if (S.barBox) S.barBox.style.display = '';
  if (info.left > 0) S.elCd.innerHTML = 'إحياء بعد <b>' + AD(info.left) + '</b>';
  else S.elCd.innerHTML = 'جاي في الطريق…';
  if (S.bar && S.deadTotal > 0) {
    const pct = Math.max(0, Math.min(100, (info.left / S.deadTotal) * 100));
    S.bar.style.width = pct + '%';
  }
}

function tick() {
  const P = player();
  if (!P) return;
  // الماتش خلص: شاشة النتيجة بتاعت modes هي اللي تبان، مش شاشة الموت
  try {
    const md = S.ctx && S.ctx.modes;
    const ph = md && md.state ? (md.state() || {}).phase : null;
    if (ph === 'over' && S.dead) { hide(); return; }
  } catch (e) { /* ignore */ }
  if (P.dead && !S.dead) show();
  else if (!P.dead && S.dead) hide();
  else if (S.dead) updateCounter();
}

export function isOpen() { return !!S.dead; }
export function watching() { return !!S.watching; }

register('deathscreen', {
  noteKiller, deathInfo, isOpen, watching,
  init(ctx) {
    S.ctx = ctx || null;
    try { on(EV.PLAYER_DEATH, () => { if (!S.dead) show(); }); } catch (e) { /* ignore */ }
    try { build(); } catch (e) { /* ignore */ }
    if (typeof window !== 'undefined') window.__DS = { noteKiller, deathInfo, isOpen, watching, show, hide, state: () => S };
  },
  update() { try { tick(); } catch (e) { /* ignore */ } },
});

export const __test = { show, hide, updateCounter, noteKiller, deathInfo, setWatching, isOpen, watching, S };
