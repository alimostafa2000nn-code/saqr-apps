// weapons.js — حالة السلاح: خانتين، مخزن لكل سلاح، تعمير، معدل نار، تبديل.
// مبتعرفش حاجة عن المشهد أو الكاميرا: بترجّع الأحداث، وmain.js بيرسم الموديل.
import { register, EV, emit } from '../shared.js';
import { WEAPONS } from '../data.js';
import { t } from '../strings.js';

export const W = {
  id: null, def: null, mag: 0, slots: [null, null], mags: [0, 0], slot: 0,
  reloading: 0, reloadEnd: 0, reloadDur: 0, next: 0, reserve: {}, model: null, prim: null, token: 0,
};

let D = {};
export function setup(deps) { D = deps || {}; }
const hud = () => D.hud && D.hud();
const say = (m, ms) => D.toast && D.toast(m, ms);
const sfx = () => D.sfx || {};

export function giveAmmo(tp, n) { if (!tp) return; W.reserve[tp] = (W.reserve[tp] || 0) + n; }

export function takeWeapon(id) {
  let i = W.slots.indexOf(null);
  if (i < 0) { i = W.slot; const old = W.slots[i]; if (old && D.dropWeapon) D.dropWeapon(old); }
  W.slots[i] = id;
  W.mags[i] = (WEAPONS[id] || { mag: 30 }).mag;
  return equip(i, true);
}

export async function equip(i) {
  if (!W.slots[i]) return;
  if (i !== W.slot) { W.mags[W.slot] = W.mag; W.reloading = 0; }
  W.slot = i;
  const id = W.slots[i];
  if (D.setModel) await D.setModel(id);
  if (W.slots[W.slot] !== id) return;            // اتبدّل تاني وهو بيتحمّل
  W.mag = W.mags[i];
  hud();
  sfx().swap && sfx().swap(id);
  say((WEAPONS[id] || { ar: id }).ar);
  emit(EV.WEAPON_SWITCH, { id, slot: i });
}

export function switchSlot() {
  const o = 1 - W.slot;
  if (W.slots[o]) return equip(o);
  say(t('slot_empty'));
}

export function reload() {
  if (!W.def || W.reloading) return;
  const a = W.def.ammo; if (!a) return;
  if (W.mag >= W.def.mag) return;
  if ((W.reserve[a] || 0) <= 0) { say(t('hud_no_ammo')); return; }
  sfx().reload && sfx().reload(W.id, false, W.def.soundReload || null);
  W.reloading = 1; W.reloadDur = W.def.reload;
  W.reloadEnd = performance.now() + W.reloadDur * 1000;
  say(t('hud_reload'));
  emit(EV.RELOAD_START, { id: W.id, dur: W.reloadDur });
}

export function finishReload() {
  const a = W.def.ammo, need = W.def.mag - W.mag, have = W.reserve[a] || 0, take = Math.min(need, have);
  W.mag += take; W.reserve[a] = have - take; W.reloading = 0;
  hud();
  emit(EV.RELOAD_END, { id: W.id, mag: W.mag });
}

export function tick(now) { if (W.reloading && now >= W.reloadEnd) finishReload(); }
export function canFire(now) { return !!W.def && !W.reloading && W.mag > 0 && now >= W.next; }
export function consume(now) { W.next = now + 60000 / W.def.rpm; W.mag--; }

register('weapons', { init() {}, update(dt, now) { tick(now); } });
