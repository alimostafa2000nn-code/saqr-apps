// audiodiag.js — زرار «اختبار الصوت» + سطر تشخيص عربي في شاشة الإعدادات.
// وحدة مستقلة: مابتلمسش settings.js ولا main.js. بتحقن نفسها جوه #mset .body
// لما الشاشة تتفتح، وبترجع تحقن تاني لو الإعدادات أعادت بناء المحتوى.
import { register, on, AD } from '../shared.js';
import { diag, testTone } from '../audio.js';

const S = { row: null, btn: null, line: null, tick: null, last: null, opened: false };

// ---------- نصوص التشخيص (دالة نقية — بتتفحص في tests) ----------
export function diagLines(d) {
  const out = [];
  if (!d) return ['تشخيص الصوت مش متاح'];
  if (d.muted) out.push('الصوت مقفول من الإعدادات — افتح مفتاح «الصوت» فوق.');
  else if (d.ctx === 'running') out.push('حالة الصوت: شغال.');
  else if (d.ctx === 'suspended') out.push('الصوت مقفول من المتصفح — دوس على أي مكان في الشاشة.');
  else if (d.ctx === 'none' || !d.ctx) out.push('الصوت ماشتغلش خالص — دوس على أي مكان في الشاشة.');
  else out.push('حالة الصوت: ' + d.ctx + ' — دوس على أي مكان في الشاشة.');
  const okN = (d.warm && d.warm.ok) || 0;
  const totN = (d.warm && d.warm.total) || 0;
  const badN = (d.warm && d.warm.failed) || 0;
  out.push('الملفات الجاهزة: ' + AD(okN) + ' من ' + AD(totN) + ' · فاشلة: ' + AD(badN));
  if (d.missing && d.missing.length) out.push('ملفات ناقصة: ' + AD(d.missing.length) + ' (' + d.missing[0] + ')');
  if (d.errors && d.errors.length) {
    const e = d.errors[d.errors.length - 1];
    out.push('آخر خطأ: ' + e.where + ' — ' + String(e.msg || '').slice(0, 60));
  }
  return out;
}

function paint() {
  if (!S.line) return;
  const d = diag();
  const txt = diagLines(d).join('\n');
  if (txt !== S.last) { S.line.textContent = txt; S.last = txt; }
}

function makeRow() {
  const row = document.createElement('div');
  row.className = 'audiodiag';
  row.style.cssText = 'margin:10px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);font-family:inherit;direction:rtl';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = '🔊 اختبار الصوت';
  btn.style.cssText = 'width:100%;padding:10px;border-radius:10px;border:1px solid rgba(216,180,90,.5);background:rgba(216,180,90,.16);color:#f3e3b6;font-family:inherit;font-size:15px;font-weight:700';
  btn.addEventListener('click', () => {
    const r = testTone();
    const msg = r && r.ok
      ? 'الصفير اشتغل — لو مسمعتهوش يبقى الصوت مقفول من المتصفح أو من الجهاز.'
      : 'فشل الاختبار: ' + ((r && r.why) || 'مش معروف');
    S.line.textContent = msg;
    S.last = null;
    setTimeout(paint, 2500);
  });

  const line = document.createElement('div');
  line.style.cssText = 'margin-top:8px;font-size:12.5px;line-height:1.6;white-space:pre-line;color:#cfc6b4';
  line.textContent = '…';

  row.appendChild(btn);
  row.appendChild(line);
  S.row = row; S.btn = btn; S.line = line;
  return row;
}

function inject() {
  if (typeof document === 'undefined') return false;
  // شاشة الإعدادات الجديدة (#mset) أو القديمة (#set) — أي واحدة ظاهرة
  const body = document.querySelector('#mset .body') || document.querySelector('#set');
  if (!body) return false;
  if (body.querySelector('.audiodiag')) { S.line = body.querySelector('.audiodiag div'); paint(); return true; }
  body.appendChild(makeRow());
  paint();
  if (!S.tick) S.tick = setInterval(paint, 1500);
  return true;
}

function tryInject() {
  if (inject()) return true;
  // شاشة الإعدادات لسه مبنية → نحاول كام مرة ورا بعض
  let n = 0;
  const iv = setInterval(() => { if (inject() || ++n > 40) clearInterval(iv); }, 250);
  return false;
}

register('audiodiag', {
  init() {
    // أول ما شاشة الإعدادات تتفتح، أو لما تتغيّر أي إعداد (بسبب إعادة بناء المحتوى)
    on('settings_open', () => { tryInject(); });
    on('settings_change', () => { setTimeout(tryInject, 30); });
    // لو الشاشة مفتوحة أصلاً وقت التحميل
    setTimeout(tryInject, 800);
  },
  update() { /* مفيش عمل كل فريم */ },
});

// للتشخيص من الكونسول لو احتاجنا
try {
  if (typeof window !== 'undefined') {
    window.__AUDIODIAG = { inject: tryInject, lines: () => diagLines(diag()), raw: () => diag() };
  }
} catch (e) { /* ignore */ }
