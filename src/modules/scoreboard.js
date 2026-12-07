// src/modules/scoreboard.js — جدول النتائج جوه المباراة (ستايل ببجي)
// ---------------------------------------------------------------------------
// • يفتح طول ما بتضغط زر "جدول" (أو Tab على الكيبورد)، ويظهر لوحده ٣ ثواني لما المباراة تخلص.
// • الأعمدة: الترتيب، الاسم، قتلات، موتات، ضرر، حي/ميت.
// • المصدر الوحيد للبيانات: modes (scoreboard() و state()). الوحدة مفيهاش نسخة خاصة من القتلات والموتات.
//   - "أنت" = الصف اللي id بتاعه 'player' (S.humanId في modes). الفريق = نفس team.
//   - مود فردي (كل لاعب فريق لوحده) أو مفيش فريق: مفيش "سكواد"، الباقي صفوف خافتة.
// • الضرر (fallback موثّق): modes مش بيتتبّع الضرر، ومفيش حدث HIT فيه صاحب الضربة.
//   - الوحدة بتسمع EV.HIT وتجمّع الضرر لو الحدث فيه حقل المهاجم: by | attacker | source | from | killer.
//   - لو مفيش ولا حدث بمهاجم اتسجّل، العمود بيعرض "—" بدل رقم مخترع.
//   - المدمج يقدر يغذّيه مباشرة: scoreboard.addDamage(id, n).
// • الجدول مفيهوش pointer-events، فمبيحجبش اللمس. بس زر "جدول" بيستقبل لمس.
// • Layout: vmin زي باقي الشاشات. العرض بيتحسب عشان ميغطيش الميني ماب (فوق يمين) ولا أزرار السلاح تحت.
// الإضافة الوحيدة المطلوبة في main.js: import './modules/scoreboard.js';
// ---------------------------------------------------------------------------
import { register, get, on, EV } from '../shared.js';

const COPPER = '#d8b45a';
const AR = '0123456789';   // أرقام لاتينية بقرار ٥:١٢ — «١٠٠» كانت بتتقرا «1..»
const ad = n => String(n).replace(/[0-9]/g, d => AR[+d]);
const END_SHOW_MS = 3000;

let root = null, panel = null, btn = null, tbody = null, titleEl = null, subEl = null;
let heldKey = false, heldBtn = false, endUntil = 0, lastPhase = null, lastSig = '';
const damage = new Map();     // id -> ضرر
let damageSeen = false;

const CSS = `
#sb{position:fixed;inset:0;pointer-events:none;z-index:7;font-family:'Cairo',system-ui,sans-serif;direction:rtl;display:none}
#sb.show{display:block}
#sb-panel{position:absolute;left:50%;transform:translateX(-50%);top:8.6vmin;width:min(94vw,max(0px,calc(100vw - 84vmin)));max-width:150vmin;
  background:#0b0b0bfa;border:1px solid #ffffff2e;border-radius:2vmin;padding:1.4vmin 2vmin 1.2vmin;color:#fff;box-sizing:border-box}
#sb-t{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;font-size:3.3vmin;line-height:1.2;margin-bottom:.4vmin}
#sb-t small{font-size:2.8vmin;font-weight:600;color:#ffffffb0}
#sb table{width:100%;border-collapse:collapse;table-layout:fixed}
#sb th{font-size:2.3vmin;font-weight:600;color:#ffffff90;padding:.3vmin 0;text-align:center}
#sb td{font-size:2.9vmin;height:4.5vmin;line-height:4.5vmin;padding:0;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sb th.n,#sb td.n{text-align:right;padding-right:1vmin}
#sb td.n{font-weight:600}
#sb th.r,#sb td.r{width:8%}#sb th.k,#sb td.k,#sb th.d,#sb td.d{width:14%}#sb th.g,#sb td.g{width:16%}#sb th.s,#sb td.s{width:16%}
#sb tr.row td{border-top:1px solid #ffffff14}
#sb tr.row.dim{color:#ffffff88}
#sb tr.row.sq{color:#fff;background:#ffffff12}
#sb tr.row.me{color:${COPPER};background:#d8b45a24;font-weight:700}
#sb tr.row.me td:first-child{box-shadow:inset -.5vmin 0 0 ${COPPER}}
#sb .dot{display:inline-block;width:1.8vmin;height:1.8vmin;border-radius:50%;vertical-align:middle;margin-left:.8vmin;background:#5fbf72}
#sb .dead .dot{background:#d9583f}
#sb-btn{position:fixed;right:31vmin;top:11.5vmin;width:8vmin;height:8vmin;border-radius:50%;background:#00000066;border:1px solid #ffffff3a;color:#fff;
  display:flex;align-items:center;justify-content:center;z-index:7;touch-action:none;user-select:none;font:700 2.6vmin/1 'Cairo',system-ui,sans-serif}
#sb-btn.on{border-color:${COPPER};color:${COPPER}}
@media (orientation:portrait){
#sb-panel{top:61vmin;left:auto;right:2vmin;transform:none;width:calc(100vw - 15vmin);max-width:none}
#sb-btn{right:2vmin;top:51vmin}
}
`;

function modesApi() {
  let m = null;
  try { m = get('modes'); } catch (e) {}
  if (!m || typeof m.scoreboard !== 'function') m = (typeof window !== 'undefined' && window.__MODES) || null;
  return m && typeof m.scoreboard === 'function' ? m : null;
}

function build() {
  if (root || typeof document === 'undefined') return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  root = document.createElement('div'); root.id = 'sb';
  panel = document.createElement('div'); panel.id = 'sb-panel';
  titleEl = document.createElement('div'); titleEl.id = 'sb-t';
  panel.appendChild(titleEl);
  const tb = document.createElement('table');
  tb.innerHTML = '<thead><tr><th class="r">#</th><th class="n">اللاعب</th><th class="k">قتلات</th><th class="d">موتات</th><th class="g">ضرر</th><th class="s">الحالة</th></tr></thead><tbody></tbody>';
  tbody = tb.querySelector('tbody');
  panel.appendChild(tb);
  root.appendChild(panel);
  document.body.appendChild(root);

  btn = document.createElement('div'); btn.id = 'sb-btn'; btn.textContent = 'جدول';
  const down = e => { if (e.cancelable) e.preventDefault(); heldBtn = true; btn.classList.add('on'); };
  const up = () => { heldBtn = false; btn.classList.remove('on'); };
  btn.addEventListener('touchstart', down, { passive: false });
  btn.addEventListener('touchend', up); btn.addEventListener('touchcancel', up);
  btn.addEventListener('mousedown', down); addEventListener('mouseup', up);
  document.body.appendChild(btn);

  addEventListener('keydown', e => { if (e.code === 'Tab') { e.preventDefault(); heldKey = true; } });
  addEventListener('keyup', e => { if (e.code === 'Tab') heldKey = false; });
  addEventListener('blur', () => { heldKey = false; heldBtn = false; btn.classList.remove('on'); });
}

function attackerOf(d) { return d && (d.by || d.attacker || d.source || d.from || d.killer); }

export function addDamage(id, n) {
  if (id == null || !(n > 0)) return;
  damage.set(id, (damage.get(id) || 0) + n);
  damageSeen = true;
}
export function resetDamage() { damage.clear(); damageSeen = false; }

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function render() {
  const m = modesApi();
  if (!m) return false;
  let rows = [], st = null;
  try { rows = m.scoreboard() || []; st = typeof m.state === 'function' ? m.state() : null; } catch (e) { return false; }
  if (!rows.length && st && st.result && st.result.scoreboard) rows = st.result.scoreboard;
  const me = rows.find(r => r.id === 'player') || rows.find(r => r.human) || null;
  const teamsN = st && st.teams ? st.teams.length : 0;
  const ffa = teamsN === rows.length || teamsN === 0;      // فردي: كل لاعب فريق
  const sorted = rows.slice().sort((a, b) =>
    (b.kills - a.kills) || (a.deaths - b.deaths) || ((damage.get(b.id) || 0) - (damage.get(a.id) || 0)) || (b.score - a.score));
  const html = sorted.map((r, i) => {
    const isMe = me && r.id === me.id;
    const sq = !isMe && me && !ffa && r.team === me.team;
    const cls = 'row ' + (isMe ? 'me' : sq ? 'sq' : 'dim') + (r.alive ? '' : ' dead');
    const dmg = damageSeen ? ad(Math.round(damage.get(r.id) || 0)) : '—';
    return '<tr class="' + cls + '"><td class="r">' + ad(i + 1) + '</td><td class="n">' + esc(r.name) + '</td><td class="k">' + ad(r.kills) +
      '</td><td class="d">' + ad(r.deaths) + '</td><td class="g">' + dmg + '</td><td class="s"><span class="dot"></span>' + (r.alive ? 'حي' : 'ميت') + '</td></tr>';
  }).join('');
  const over = st && st.phase === 'over';
  const t = (st && st.name ? st.name : 'المباراة') + (over ? ' · انتهت' : '');
  const sub = st && st.timeText ? st.timeText : '';
  const sig = t + sub + html;
  if (sig !== lastSig) {
    lastSig = sig;
    titleEl.innerHTML = '<span>' + esc(t) + '</span><small>' + esc(sub) + '</small>';
    tbody.innerHTML = html;
  }
  return true;
}

export const scoreboard = { addDamage, resetDamage, show(ms) { endUntil = performance.now() + (ms || END_SHOW_MS); }, isOpen: () => !!(root && root.classList.contains('show')) };
export default scoreboard;
try { if (typeof window !== 'undefined') window.__SB = scoreboard; } catch (e) {}

register('scoreboard', {
  init() {
    build();
    try { on(EV.HIT, d => { const a = attackerOf(d); if (a != null && d && d.damage > 0) addDamage(a, d.damage); }); } catch (e) {}
    try { on(EV.MATCH_START, () => resetDamage()); } catch (e) {}
  },
  update(dt, now) {
    if (!root) return;
    const m = modesApi();
    let phase = null;
    try { phase = m && m.state ? m.state().phase : null; } catch (e) {}
    if (phase !== lastPhase) {
      if (phase === 'over') endUntil = performance.now() + END_SHOW_MS;
      const fresh = lastPhase === null || lastPhase === 'idle' || lastPhase === 'over';
      if (phase === 'countdown' || (phase === 'live' && fresh)) resetDamage();
      lastPhase = phase;
    }
    const active = phase === 'live' || phase === 'over' || phase === 'countdown';
    btn.style.display = active ? 'flex' : 'none';
    const open = active && (heldKey || heldBtn || performance.now() < endUntil);
    if (open) render();
    root.classList.toggle('show', open);
  },
});
