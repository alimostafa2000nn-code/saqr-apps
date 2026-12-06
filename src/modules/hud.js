// hud.js — الصحة والذخيرة واسم السلاح والرسائل القصيرة.
// بتاخد P و W من اللعبة، ومبتمسكش أي حالة خاصة بيها.
import { register, AD } from '../shared.js';
import { AMMO } from '../data.js';

let tipEl = null, hl = null, am = null, wn = null, tipT = 0;

export function initHud() {
  tipEl = document.getElementById('tip');
  hl = document.getElementById('hp');
  am = document.getElementById('ammo');
  wn = document.getElementById('wname');
}

export function toast(s, ms = 1400) {
  if (!tipEl) return;
  tipEl.textContent = s;
  tipEl.style.opacity = 1;
  tipT = performance.now() + ms;
}

export function updateHUD(P, W) {
  if (!hl || !am || !P || !W) return;
  const d = W.def;
  hl.textContent = '\u202D' + AD(Math.max(0, Math.round(P.hp))) + '\u202C ❤';
  if (!d) { am.textContent = ''; if (wn) wn.textContent = ''; return; }
  const res = d.ammo ? (W.reserve[d.ammo] || 0) : 0;
  am.textContent = '\u202D' + AD(W.mag) + ' / ' + AD(res) + '\u202C';
  if (wn) wn.textContent = d.ar + (d.ammo ? (' · ' + AMMO[d.ammo].ar) : '');
}

register('hud', {
  init: initHud,
  update(dt, now) { if (tipT && now > tipT && tipEl) { tipEl.style.opacity = 0; tipT = 0; } },
});
