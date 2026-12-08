// src/modules/scopemap.js — سكوب لكل بندقية (REQS #41).
// جدول weaponId -> [scopes] لكل سلاح في www/assets/wpn/manifest.json،
// وبيتحقق إن كل سكوب موجود فعلاً في src/modules/scopes.js قبل ما يستخدمه.
//
// العقد: register('scopemap', { init(ctx), update(dt, now) })
//   ctx اختياري. لو فيه مانيفست (ctx.wpnManifest أو ctx.manifest) بيتقرا ويضيف
//   أي سلاح جديد مش في الجدول، عشان مفيش سلاح يرجع undefined لما المانيفست يكبر.
//
// الواجهة:
//   scopesFor(id)   -> مصفوفة سكوبات صالحة للسلاح (مش بترجع undefined أبدًا)
//   defaultScope(id)-> أول سكوب صالح (مش بترجع undefined أبدًا)
//   adsScope(id)    -> السكوب اللي اللعبة تفتحه وقت التصويب، أو null للسكينة/القنبلة
//   has(id, scope)  -> السلاح ده بياخد السكوب ده؟
//   allWeapons()    -> كل الأسلحة المعروفة
//   validate(m)     -> تقرير تغطية (للتست): m = كائن المانيفست (اختياري)
//   warnings()      -> ملاحظات البناء
//
// مفيش fetch ولا نت. مفيش مكتبات. مش بيلمس أي ملف تاني.

import { register } from '../shared.js';
import * as scopes from './scopes.js';

// مفاتيح السكوبات زي ما هي معرّفة في OPTICS جوه scopes.js
export const SCOPE_IDS = ['red_dot', 'holo', '2x', '3x', '4x', '6x', '8x', '15x'];

// السكوب الاحتياطي لو سلاح مالوش ولا سكوب صالح
export const FALLBACK = 'red_dot';

// السكينة والقنبلة موجودين في المانيفست بس مش بيتركّب عليهم عدسة.
// بنسجّل لهم مدخل اسمي (ريد دوت) عشان «كل سلاح ليه سكوب واحد على الأقل»
// يتحقق، و adsScope() بترجّع null عشان اللعبة ما تفتحش سكوب عليهم.
export const NOMINAL_ONLY = ['knife', 'grenade'];

// لو المانيفست جاب سلاح مش في الجدول (سلاح جديد بعدين): دي السكوبات الافتراضية
export const DEFAULT_SCOPES = ['red_dot', 'holo', '2x', '3x', '4x'];

// ---------------------------------------------------------------------------
// الجدول — ٣٥ سلاح زي ما هما في www/assets/wpn/manifest.json
// ---------------------------------------------------------------------------
const AR = ['red_dot', 'holo', '2x', '3x', '4x', '6x'];   // بندقيات آلية
const SMG = ['red_dot', 'holo', '2x', '3x', '4x'];         // رشاشات
const LMG = ['red_dot', 'holo', '2x', '3x', '4x', '6x'];   // مدافع رشاشة
const DMR = ['red_dot', 'holo', '2x', '3x', '4x', '6x', '8x']; // نص آلية/قنص خفيف
const SR = ['4x', '6x', '8x'];                             // قناصة
const SR15 = ['4x', '6x', '8x', '15x'];                    // الأوم بس: ١٥×
const SG = ['red_dot', 'holo'];                            // شوزن
const PS = ['red_dot', 'holo', '2x'];                      // مسدسات
const NONE = ['red_dot'];                                  // اسمي بس (سكينة/قنبلة)

export const SCOPES_BY_WEAPON = {
  // بندقيات آلية
  akm: AR.slice(), m416: AR.slice(), m762: AR.slice(), scar_l: AR.slice(),
  aug: AR.slice(), qbz: AR.slice(), m16a4: AR.slice(), groza: AR.slice(),
  rifle: AR.slice(),
  // رشاشات
  ump45: SMG.slice(), uzi: SMG.slice(), vector: SMG.slice(),
  pp19: SMG.slice(), tommy: SMG.slice(), smg: SMG.slice(),
  // مدافع رشاشة
  m249: LMG.slice(), dp28: LMG.slice(), lmg: LMG.slice(),
  // نص آلية / قنص خفيف
  sks: DMR.slice(), mini14: DMR.slice(), mk14: DMR.slice(),
  // قناصة
  kar98k: SR.slice(), m24: SR.slice(), awm: SR15.slice(), sniper: SR.slice(),
  // شوزن
  s686: SG.slice(), sawed_off: SG.slice(), shotgun: SG.slice(),
  // مسدسات
  p92: PS.slice(), p1911: PS.slice(), deagle: PS.slice(), r1895: PS.slice(),
  pistol: PS.slice(),
  // اسمي بس
  knife: NONE.slice(), grenade: NONE.slice(),
};

// ---------------------------------------------------------------------------
// الحالة
// ---------------------------------------------------------------------------
const S = {
  map: null,        // id -> [سكوبات صالحة]
  valid: null,      // id سكوب -> صالح؟
  warns: [],
  inited: false,
};

function warn(msg) {
  if (S.warns.indexOf(msg) < 0) S.warns.push(msg);
}

// بنسأل scopes.js بنفسه: setOptic(id) بترجّع نفس الـ id لو معروف عندها،
// وبترجّع السكوب الافتراضي لو مش معروف. بعد التحقق بنرجّع 4x (الافتراضي بتاعها).
function probeScopes() {
  const ok = {};
  let anyOk = false;
  const hasSet = scopes && typeof scopes.setOptic === 'function';
  for (const id of SCOPE_IDS) {
    let good = false;
    if (hasSet) {
      try { good = scopes.setOptic(id) === id; } catch (e) { good = false; }
    }
    ok[id] = good;
    if (good) anyOk = true;
  }
  if (hasSet) { try { scopes.setOptic('4x'); } catch (e) {} }
  if (!anyOk) {
    // scopes.js مش موجود أو نسخة قديمة: بنمشي على القايمة المحلية بدل ما نقع
    warn('scopes.js مفيش فيها setOptic معروف — اتعتمدت قايمة السكوبات المحلية');
    for (const id of SCOPE_IDS) ok[id] = true;
  }
  return ok;
}

function build(manifest) {
  const valid = probeScopes();
  const map = {};
  const src = SCOPES_BY_WEAPON;

  for (const id in src) {
    const raw = src[id] || [];
    const dropped = raw.filter(s => !valid[s]);
    if (dropped.length) warn('سكوبات مش موجودة في scopes.js: ' + dropped.join(', ') + ' (السلاح ' + id + ')');
    const list = raw.filter(s => valid[s]);
    if (list.length) {
      map[id] = list;
    } else {
      map[id] = [FALLBACK];
      warn('السلاح ' + id + ' مالوش سكوب صالح في scopes.js — اتحط ' + FALLBACK);
    }
  }

  // أي سلاح في المانيفست مش في الجدول: نضيفه بالافتراضي بدل ما يرجع undefined
  const m = manifest && typeof manifest === 'object' ? manifest : null;
  if (m) {
    for (const id in m) {
      if (map[id]) continue;
      const list = DEFAULT_SCOPES.filter(s => valid[s]);
      map[id] = list.length ? list : [FALLBACK];
      warn('سلاح في المانيفست مش في الجدول: ' + id + ' — اتضاف بالسكوبات الافتراضية');
    }
  }

  S.valid = valid;
  S.map = map;
  S.inited = true;
  return map;
}

function ensure() {
  if (!S.map) build(null);
  return S.map;
}

// ---------------------------------------------------------------------------
// الواجهة
// ---------------------------------------------------------------------------
export function scopesFor(id) {
  const map = ensure();
  const list = map[id];
  return (list && list.length ? list : [FALLBACK]).slice();
}

export function defaultScope(id) {
  return scopesFor(id)[0];
}

// السكوب اللي اللعبة تفتحه وقت التصويب (null = مفيش عدسة على السلاح ده)
export function adsScope(id) {
  if (NOMINAL_ONLY.indexOf(id) >= 0) return null;
  const list = scopesFor(id);
  // لو السلاح شايل أكتر من عدسة، الافتراضي هو أقل تكبير (أسرع في التصويب)
  return list[0] || null;
}

export function has(id, scope) {
  return scopesFor(id).indexOf(scope) >= 0;
}

export function allWeapons() {
  return Object.keys(ensure());
}

export function warnings() {
  return S.warns.slice();
}

// تقرير تغطية — بيتنادى من التست أو من init
export function validate(manifest) {
  const map = build(manifest || null);
  const keys = manifest && typeof manifest === 'object' ? Object.keys(manifest) : Object.keys(map);
  const missing = [];
  const bad = [];
  const seen = {};
  for (const id of keys) {
    const list = map[id];
    if (!list || !list.length) { missing.push(id); continue; }
    for (const s of list) {
      if (!S.valid[s]) bad.push(id + ':' + s);
      seen[s] = (seen[s] || 0) + 1;
    }
  }
  return {
    ok: missing.length === 0 && bad.length === 0,
    weapons: keys.length,
    covered: keys.length - missing.length,
    missing: missing,
    invalidScopes: bad,
    scopes: Object.keys(seen),
    perScope: seen,
    warnings: warnings(),
  };
}

export function init(ctx) {
  ctx = ctx || {};
  const manifest = ctx.wpnManifest || ctx.manifest || ctx.MANIFEST || null;
  build(manifest);
  // تحقق سريع: مفيش سلاح من غير سكوب
  for (const id in S.map) {
    if (!S.map[id] || !S.map[id].length) warn('السلاح ' + id + ' من غير سكوب');
  }
  if (S.warns.length && typeof console !== 'undefined' && console.warn) {
    console.warn('[scopemap] ' + S.warns.join(' | '));
  }
  return api();
}

export function update(dt, now) { /* مفيش شغل لكل فريم — الجدول ثابت */ }

export function api() {
  return {
    scopesFor: scopesFor,
    defaultScope: defaultScope,
    adsScope: adsScope,
    has: has,
    allWeapons: allWeapons,
    validate: validate,
    warnings: warnings,
    map: S.map || {},
    scopeIds: SCOPE_IDS.slice(),
  };
}

register('scopemap', { init: init, update: update });

export default { init: init, update: update, scopesFor: scopesFor, defaultScope: defaultScope, adsScope: adsScope, has: has, validate: validate, allWeapons: allWeapons, warnings: warnings };
