// src/modules/tutorial.js — الدليل التفاعلي لأول مرة: ١٠ خطوات عربية RTL فوق اللعب،
// زر «التالي» و«تخطي»، وحفظ إنه اتشاف على الجهاز عشان مايتكررش كل مرة.
//
// المحتوى: www/assets/tutorial.json (خطوات + أوضاع + نصائح) — ملف محلي، مفيش أي طلب خارجي.
// التخزين: localStorage['maydan_tutorial_v1'] = {done:true, at:<آخر خطوة>}
//
// اللي بيستخدمها من بره:
//   start(force)  يفتح الدليل من الأول (force=true يتجاهل إنه اتشاف قبل كده)
//   next() prev() skip() close() open() isDone() step() count()
//   get('tutorial') من أي وحدة تانية، أو window.__TUT في الهارنس.
// الأحداث: 'tutorial_start' — 'tutorial_step' {i,id} — 'tutorial_done' {skipped}
//
// مفيش تعديل على أي ملف تاني: الشاشة بتبني الـCSS والـDOM بتاعها بنفسها،
// وبتضيف زرار «الدليل» جوه شاشة الإعدادات (#mset) لو موجودة.
import { register, on, emit } from '../shared.js';
import { t, has } from '../strings.js';

const LS = 'maydan_tutorial_v1';
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const TXT = {
  next: () => (has('tutorial_next') ? t('tutorial_next') : 'التالي'),
  skip: () => (has('tutorial_skip') ? t('tutorial_skip') : 'تخطي'),
  back: () => (has('tutorial_back') ? t('tutorial_back') : 'السابق'),
  start: () => (has('tutorial_play') ? t('tutorial_play') : 'يلا نلعب'),
  menu: () => (has('tutorial_menu') ? t('tutorial_menu') : 'الدليل'),
  hint: () => (has('tutorial_hint') ? t('tutorial_hint') : 'تلميح'),
};

const S = {
  data: null, steps: [], tips: [],
  i: 0, open: false, done: false, skipped: false,
  el: null, css: false, entryTries: 0, mo: null,
  autoTimer: 0, started: false,
};

// ---------- التخزين ----------
function load() {
  try {
    const raw = localStorage.getItem(LS);
    if (!raw) return { done: false, at: 0 };
    const j = JSON.parse(raw);
    return { done: !!j.done, at: Math.max(0, j.at | 0) };
  } catch (e) { return { done: false, at: 0 }; }
}
function save() {
  try { localStorage.setItem(LS, JSON.stringify({ done: S.done, at: S.i })); } catch (e) {}
}

// ---------- الستايل ----------
function injectCss() {
  if (S.css || document.getElementById('tut-css')) { S.css = true; return; }
  const s = document.createElement('style');
  s.id = 'tut-css';
  s.textContent = `
#tut{position:fixed;inset:0;z-index:70;display:none;direction:rtl;
  font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
  background:radial-gradient(120% 90% at 50% 0%,rgba(8,10,14,.72),rgba(4,5,8,.9));
  -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
#tut.on{display:flex;align-items:center;justify-content:center;padding:14px}
#tut .card{width:100%;max-width:420px;max-height:calc(100vh - 28px);display:flex;flex-direction:column;
  gap:10px;padding:16px 16px 14px;border-radius:20px;color:#fff;
  background:linear-gradient(180deg,#1b2230,#121722 60%,#0e1219);
  border:1px solid #ffffff1f;box-shadow:0 18px 50px #000a,inset 0 1px 0 #ffffff14;
  overflow:hidden}
#tut .top{display:flex;align-items:center;justify-content:space-between;gap:8px}
#tut .cnt{font-size:13px;opacity:.72;letter-spacing:.5px}
#tut .x{background:#ffffff14;border:1px solid #ffffff2b;color:#fff;border-radius:999px;
  padding:7px 14px;font-size:13px;font-family:inherit;touch-action:manipulation}
#tut .bar{height:5px;border-radius:99px;background:#ffffff1a;overflow:hidden}
#tut .bar i{display:block;height:100%;border-radius:99px;
  background:linear-gradient(90deg,#d8b45a,#e8d59a);transition:width .25s ease}
#tut .ic{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;
  background:#d8b45a1f;border:1px solid #d8b45a4d;color:#e8d59a;font-size:24px;font-weight:700;flex:0 0 auto}
#tut .hd{display:flex;align-items:center;gap:12px}
#tut h2{margin:0;font-size:20px;font-weight:800;line-height:1.25}
#tut .b{margin:0;font-size:15px;line-height:1.75;opacity:.93;white-space:pre-line}
#tut .hl{align-self:flex-start;font-size:12.5px;padding:5px 12px;border-radius:999px;
  background:#ffffff12;border:1px solid #ffffff24;opacity:.85}
#tut .sp{flex:1 1 auto;min-height:4px}
#tut .nav{display:flex;gap:8px}
#tut button.main{flex:1 1 auto;min-height:50px;border:0;border-radius:14px;font-family:inherit;
  font-size:17px;font-weight:800;color:#151a22;background:linear-gradient(180deg,#f0d68c,#d8b45a);
  box-shadow:0 6px 16px #d8b45a33;touch-action:manipulation}
#tut button.ghost{min-height:50px;padding:0 16px;border-radius:14px;font-family:inherit;font-size:15px;
  color:#fff;background:#ffffff10;border:1px solid #ffffff26;touch-action:manipulation}
#tut .tip{font-size:12.5px;opacity:.6;text-align:center;line-height:1.5}
#tut button:active{transform:translateY(1px)}
@media (max-height:620px){#tut .b{font-size:14px;line-height:1.6}#tut .ic{width:46px;height:46px;font-size:20px}}
`;
  document.head.appendChild(s);
  S.css = true;
}

// ---------- بناء الشاشة ----------
function build() {
  if (S.el) return S.el;
  injectCss();
  const root = document.createElement('div');
  root.id = 'tut';
  root.setAttribute('dir', 'rtl');
  root.innerHTML = `
  <div class="card">
    <div class="top"><span class="cnt"></span><button class="x" type="button"></button></div>
    <div class="bar"><i></i></div>
    <div class="hd"><div class="ic"></div><h2></h2></div>
    <p class="b"></p>
    <div class="hl"></div>
    <div class="sp"></div>
    <div class="nav"><button class="ghost back" type="button"></button><button class="main next" type="button"></button></div>
    <div class="tip"></div>
  </div>`;
  document.body.appendChild(root);
  S.el = root;
  const q = s => root.querySelector(s);
  q('.x').addEventListener('click', e => { e.preventDefault(); skip(); });
  q('.next').addEventListener('click', e => { e.preventDefault(); next(); });
  q('.back').addEventListener('click', e => { e.preventDefault(); prev(); });
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  root.addEventListener('mousedown', e => e.stopPropagation());
  return root;
}

// ---------- الرسم ----------
function render() {
  const root = build();
  const st = S.steps[S.i] || { title_ar: '', body_ar: '', highlight: '' };
  const last = S.i >= S.steps.length - 1;
  const q = s => root.querySelector(s);
  q('.cnt').textContent = AR(S.i + 1) + ' / ' + AR(S.steps.length);
  q('.bar i').style.width = Math.round(((S.i + 1) / S.steps.length) * 100) + '%';
  q('.ic').textContent = AR(S.i + 1);
  q('h2').textContent = st.title_ar || '';
  q('.b').textContent = st.body_ar || '';
  const hl = q('.hl');
  if (st.highlight) { hl.style.display = 'inline-block'; hl.textContent = st.highlight; }
  else hl.style.display = 'none';
  q('.back').textContent = TXT.back();
  q('.back').style.display = S.i > 0 ? 'block' : 'none';
  q('.next').textContent = last ? TXT.start() : TXT.next();
  q('.x').textContent = TXT.skip();
  const tipEl = q('.tip');
  if (S.tips.length) {
    const tip = S.tips[(S.i * 3) % S.tips.length];
    tipEl.style.display = 'block';
    tipEl.textContent = TXT.hint() + ': ' + tip;
  } else tipEl.style.display = 'none';
  root.classList.add('on');
  S.open = true;
  emit('tutorial_step', { i: S.i, id: st.id, last });
}

function hide() {
  if (S.el) S.el.classList.remove('on');
  S.open = false;
}

// ---------- التحكم ----------
function start(force) {
  if (!S.steps.length) return false;
  if (!force && S.done) return false;
  S.i = 0; S.skipped = false;
  render();
  emit('tutorial_start', { steps: S.steps.length });
  return true;
}
function next() {
  if (!S.open) return false;
  if (S.i >= S.steps.length - 1) return finish(false);
  S.i++; save(); render(); return true;
}
function prev() {
  if (!S.open || S.i === 0) return false;
  S.i--; save(); render(); return true;
}
function skip() {
  if (!S.open) return false;
  return finish(true);
}
function close() { if (S.open) { S.done = true; save(); } hide(); return true; }
function finish(skipped) {
  S.done = true; S.skipped = !!skipped;
  save(); hide();
  emit('tutorial_done', { skipped: !!skipped, at: S.i });
  return true;
}
function isDone() { return S.done; }

// ---------- زرار «الدليل» في الإعدادات ----------
function watchSettings() {
  if (S.mo || typeof MutationObserver === 'undefined' || !document.body) return;
  S.mo = new MutationObserver(() => { if (document.getElementById('mset')) injectEntry(); });
  S.mo.observe(document.body, { childList: true, subtree: true });
}
function injectEntry() {
  if (!S.el) return;
  const set = document.getElementById('mset');
  if (!set || set.querySelector('#tut-entry')) return;
  const row = document.createElement('button');
  row.id = 'tut-entry';
  row.type = 'button';
  row.textContent = TXT.menu();
  row.style.cssText = 'margin:8px auto 0;display:block;width:min(100%,320px);min-height:46px;' +
    'border-radius:14px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;' +
    'font-family:inherit;font-size:16px;touch-action:manipulation';
  row.addEventListener('click', e => { e.preventDefault(); start(true); });
  set.appendChild(row);
}

// ---------- التحميل ----------
async function loadContent() {
  try {
    const r = await fetch('assets/tutorial.json', { cache: 'force-cache' });
    const j = await r.json();
    S.data = j;
    S.steps = Array.isArray(j.steps) ? j.steps : [];
    S.tips = Array.isArray(j.loading_tips) ? j.loading_tips : [];
    return S.steps.length;
  } catch (e) {
    S.steps = []; S.tips = [];
    return 0;
  }
}

// ---------- التسجيل ----------
register('tutorial', {
  init(ctx) {
    const saved = load();
    S.done = saved.done;
    S.i = saved.at || 0;
    if (document.body) { build(); watchSettings(); }
    loadContent().then(n => {
      if (!n) return;
      // أول تشغيل: يظهر لوحده بعد ما المباراة تبدأ (أو بعد ٥ ثواني لو مفيش حدث)
      if (!S.done) {
        /* أول تشغيل (firstrun.js) بيعرض كروته بنفسه — الدليل ميفتحش لوحده طول ما
           firstrun لسه شغّال. ده فحص حالة مش توقيت: أول ما __FR يقول done، الدليل
           يقدر يفتح لوحده تاني زي الأول. */
        const firstrunBusy = () => {
          try {
            const fr = (typeof window !== 'undefined') ? window.__FR : null;
            const st = (fr && fr.state) ? fr.state() : null;
            return !!(st && st.done === false);
          } catch (e) { return false; }
        };
        const go = () => { if (!S.open && !S.done && !firstrunBusy()) start(false); };
        on('match_start', go);
        on('menu_match_started', go);
        S.autoTimer = setTimeout(go, 5000);
      }
    });
    if (typeof window !== 'undefined') {
      window.__TUT = {
        start, next, prev, skip, close, isDone,
        /* يقفل الدليل نهائي من غير ما يفتحه — firstrun.js بيستخدمه عشان
           يمنع التراكب بين كروت الدليل وتلميحات أول مباراة. */
        silence: () => { S.done = true; save(); hide(); return true; },
        open: () => start(true),
        step: () => S.i, count: () => S.steps.length,
        state: () => ({ open: S.open, done: S.done, i: S.i, steps: S.steps.length,
          title: (S.steps[S.i] || {}).title_ar || '' }),
        reset: () => { S.done = false; S.i = 0; try { localStorage.removeItem(LS); } catch (e) {} },
      };
    }
  },
  update() {
    // زرار الإعدادات: بنحاول كل شوية لحد ما شاشة الإعدادات تتفتح أول مرة
    if ((S.entryTries % 60) === 0) injectEntry();
    S.entryTries++;
  },
});
