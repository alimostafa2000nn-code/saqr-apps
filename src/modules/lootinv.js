// src/modules/lootinv.js — اللوت والشنطة والعتاد والشفاء (فريق القتال واللوت)
// ---------------------------------------------------------------------------
// الوحدة دي مسؤولة عن كل حاجة بين الأرض والشنطة:
//   • توليد اللوت من نقاط الخريطة حسب نوع المبنى والمنطقة (اقتراحات 127، 128، 772، 773، 778)
//   • لوت الأرض: ذخيرة / علاج / دروع / شنط / مرفقات / أسلحة، مع مسافات مرتبة (146)
//   • الشنطة: خانات بسعة، مستويات شنطة ١-٣، حزام تكتيكي، ترتيب بالنوع (129، 130، 140، 413، 421، 422، 645، 768، 769، 771)
//   • الالتقاط: تلقائي للذخيرة والعلاج بأولوية، وزرار واحد للقريب، وسحب لخانة (131، 132، 761، 762، 763)
//   • العتاد: خوذة وسترة بمستويات وتلف وإصلاح، حماية الصدر والبطن بس، الدرع بيقلل مش بيمنع (139، 409، 410، 411، 412، 423، 424، 426، 641، 898)
//   • الشفاء: باندج/إسعاف/شنطة/حقنة بدرجات، مشروبات طاقة وأدرينالين ومسكن، قفل الحركة وصوت (141، 142، 416، 417، 418، 419، 420، 753-758)
//   • صندوق الرعاية (أيردروب) بالنزول والدخان والقايمة، وشنطة الموت وزر «خد الكل» (136، 137، 138، 721-727، 734، 737، 739، 740، 766، 767)
//   • عتاد تكتيكي: شنطة إصلاح، طقم EMT، حزام تكتيكي، كاشف شريحة، جامر (641، 642، 645، 646، 647، 648)
//   • الطاسة كدرع للظهر (386)، الدرع البالستي المحمول (624)
//
// مش بتلمس أي ملف تاني: كل حاجة جوه الموديول ده، وواجهتها بتبني الـDOM بنفسها.
// الاختبارات: node tests/lootinv.test.mjs (منطق الشنطة والضرر والعلاج من غير متصفح)
import * as ICO from '../ui/icons.js';
import * as THREE from 'three';
import { register, get, on, EV, AD, clamp } from '../shared.js';
import { WEAPONS, AMMO, SPEC } from '../data.js';
// ٧٦٠: الخريطة بتتصغّر بعد توليد اللوت (main: applyMapScale(1+bots)) — من غير نفس
// التحويل اللوت بيفضل على إحداثيات JSON والبيوت بتتقرب ناحية المركز، فكل اللوت
// يطلع في الصحرا والبيوت تبقى فاضية (اتقاس حي: لوت RMS ٢٩٦ مقابل بيوت ١٥١).
import { scaleMapJson, mapScaleFor, mapSizeScale } from './world.js';

const LS = 'maydan_combat_v1';

/* ============================ بيانات العناصر ============================ */
// w = وحدات السعة (الخانة). n = أقصى كمية في خانة واحدة.
export const ITEMS = {
  bandage:    { ar: 'باندج',          w: 1, n: 8, kg: 0.15,  kind: 'med',   heal: { cap: 75,  amt: 12,  dur: 4.0 } },
  firstaid:   { ar: 'إسعاف أولي',      w: 2, n: 4, kg: 0.6,  kind: 'med',   heal: { cap: 75,  amt: 75,  dur: 6.0 } },
  medkit:     { ar: 'شنطة إسعاف',     w: 4, n: 2, kg: 1.6,  kind: 'med',   heal: { cap: 100, amt: 100, dur: 8.0 } },
  injection:  { ar: 'حقنة',           w: 1, n: 3, kg: 0.1,  kind: 'med',   heal: { cap: 100, amt: 100, dur: 2.5 } },
  energy:     { ar: 'مشروب طاقة',      w: 1, n: 6, kg: 0.5,  kind: 'boost', boost: 40,  dur: 4.0, regen: 0.5 },
  painkiller: { ar: 'مسكن',           w: 1, n: 4, kg: 0.05,  kind: 'boost', boost: 60,  dur: 6.0, regen: 0.6 },
  adrenaline: { ar: 'أدرينالين',       w: 1, n: 2, kg: 0.1,  kind: 'boost', boost: 100, dur: 3.0, regen: 0.9 },
  // عتاد تكتيكي
  repairkit:  { ar: 'شنطة إصلاح',      w: 3, n: 1, kg: 2.5,  kind: 'gear', uses: 5, repairs: true },
  emt:        { ar: 'طقم إسعاف متقدم', w: 2, n: 1, kg: 1.2,  kind: 'gear', emt: true },
  tacticalpack:{ ar: 'حزام تكتيكي',    w: 0, n: 1, kg: 0.8,  kind: 'gear', pack: 2 },
  chipdetector:{ ar: 'كاشف شريحة',     w: 1, n: 1, kg: 0.4,  kind: 'gear', detect: 50 },
  jammer:     { ar: 'جامر',           w: 1, n: 1, kg: 1.2,  kind: 'gear', jam: true },
  mechkit:    { ar: 'طقم ميكانيكي',    w: 2, n: 1, kg: 3,  kind: 'gear', fixcar: true },
  // دروع وشنط (العتاد اللي بيتلبس)
  helmet1:    { ar: 'خوذة ١', w: 2, n: 1, kg: 1.6, kind: 'helmet', lvl: 1, dur: 45 },
  helmet2:    { ar: 'خوذة ٢', w: 2, n: 1, kg: 1.9, kind: 'helmet', lvl: 2, dur: 75 },
  helmet3:    { ar: 'خوذة ٣', w: 2, n: 1, kg: 2.3, kind: 'helmet', lvl: 3, dur: 110 },
  vest1:      { ar: 'سترة ١', w: 3, n: 1, kg: 4.5, kind: 'vest',   lvl: 1, dur: 55 },
  vest2:      { ar: 'سترة ٢', w: 3, n: 1, kg: 5.5, kind: 'vest',   lvl: 2, dur: 90 },
  vest3:      { ar: 'سترة ٣', w: 3, n: 1, kg: 7, kind: 'vest',   lvl: 3, dur: 130 },
  backpack1:  { ar: 'شنطة ١', w: 0, n: 1, kg: 0.8, kind: 'backpack', lvl: 1 },
  backpack2:  { ar: 'شنطة ٢', w: 0, n: 1, kg: 1.1, kind: 'backpack', lvl: 2 },
  backpack3:  { ar: 'شنطة ٣', w: 0, n: 1, kg: 1.5, kind: 'backpack', lvl: 3 },
  ghillie:    { ar: 'بدلة تمويه', w: 2, n: 1, kg: 2.2, kind: 'ghillie' },
  pan:        { ar: 'طاسة', w: 2, n: 1, kg: 1.2, kind: 'pan' },
  ballistic:  { ar: 'درع بالستي', w: 4, n: 1, kg: 8, kind: 'ballistic' },
  // مواد تصنيع (الاقتصاد: C4) — مش عتاد بيتلبس، بتتاخد في الشنطة زي أي حاجة
  // kind:'mat' = مادة بتتكدس في الشنطة زي أي عنصر (مش عتاد بيتلبس ومش حاجة بتتستخدم)
  battery:    { ar: 'بطارية', w: 1, n: 3, kg: 0.35, kind: 'mat', mat: true },
  gunpowder:  { ar: 'بارود',  w: 1, n: 5, kg: 0.25, kind: 'mat', mat: true },
};

// الذخيرة: كل نوع في AMMO بيتسجل كعنصر. من غير ده addItem بترفض أي ذخيرة
// (كانت الباجات اللي بتنزل من البوتات مش بتتاخد من الأرض خالص).
// w = 0.05 يعني ٢٠ طلقة بتاخد خانة واحدة.
// عيار 5.7 (P90): مش في data.js (patches/ammo-57.patch بيضيفه هناك). نسجّله هنا لو ناقص عشان P90 ميطلعش من غير ذخيرة.
if (!AMMO['57']) AMMO['57'] = { ar: '5.7', color: 0xc9a227, stack: 100 };
for (const k in AMMO) {
  if (!ITEMS[k]) ITEMS[k] = { ar: (AMMO[k] && AMMO[k].ar) || k, w: 0.05, n: (AMMO[k] && AMMO[k].stack) || 180, kind: 'ammo' };
}

// نسبة تقليل الضرر لكل مستوى درع (الدرع بيقلل مش بيمنع — 898)
export const ARMOR_RED = { helmet: [0, 0.30, 0.40, 0.55], vest: [0, 0.30, 0.40, 0.55] };
// الضرر الأساسي لكل منطقة جسم (59): الراس أعلى، الجسم متوسط، الأطراف أقل
export const ZONE_MULT = { head: 2.0, chest: 1.0, belly: 0.95, arm: 0.62, leg: 0.72 };

export const CFG = {
  interiorMax: 420,           // ٧٦٠: سقف عناصر اللوت جوه البيوت (كل عنصر = ميش + لافتة)
  baseSlots: 8,               // من غير شنطة
  packSlots: [0, 4, 8, 12],   // شنطة مستوى ١/٢/٣
  pickupRadius: 2.2,          // مسافة الالتقاط التلقائي
  panelRadius: 4.5,           // مسافة قائمة اللوت
  overfullSlow: 0.92,         // فوق ٩٠٪ من السعة: حركة أبطأ شوية (768)
  healMoveMul: 0.35,          // العلاج بيقفل الجري (419)
  weightCap: 9,               // 145: سقف الوزن بالكيلو — من غير شنطة (قرار علي 12:31)
  packWeight: [9, 12, 18, 26],// سقف الوزن الكلي: من غير شنطة / شنطة ١ / ٢ / ٣
  equipMoveMul: 0.5,          // 779: وقت لبس الدرع — بتبقى أبطأ
  equipDur: 1.2,              // ثانية لبس السترة/الخوذة
  splitMin: 2,                // 765: أقل كمية تسمح بالتقسيم
};

/* ============================ حالة الشنطة ============================ */
export const INV = {
  slots: [],                 // [{id, n, dur?, broken?, uses?}] — كل خانة عنصر واحد
  equip: { helmet: null, vest: null, backpack: 0, pan: false, ghillie: false, tactical: null, ballistic: false },
  boost: 0,                  // شريط الطاقة 0..100
  boostRate: 0,              // صحة/ثانية من آخر مشروب
  heal: null,                // {id, t, dur, cap, amt, slot}
  equipTask: null,           // {kind, id, t, dur} — الدرع بيتلبس بوقت (779)
  gearDirty: true,           // 414: العتاد اتغيّر والموديل محتاج تحديث
  hp: 100,
  gear: {},                  // عتاد تكتيكي مشغول: {repairkit:{uses}, emt:true, ...}
  seenBags: [],              // شنط الموت اللي اتولدت (عشان منكررهاش)
  stats: { picked: 0, healed: 0, boxes: 0, drops: 0, repairs: 0 },
};

function xMark(){const w=document.createElement('span');w.style.cssText='position:relative;display:block;width:13px;height:13px';const a=document.createElement('i'),c=document.createElement('i');a.style.cssText=c.style.cssText='position:absolute;left:0;top:50%;width:100%;height:2px;background:#fff;border-radius:2px;margin-top:-1px';a.style.transform='rotate(45deg)';c.style.transform='rotate(-45deg)';w.appendChild(a);w.appendChild(c);return w;}
function defaultInv() {
  INV.slots = [];
  INV.equip = { helmet: null, vest: null, backpack: 0, pan: false, ghillie: false, tactical: null, ballistic: false };
  INV.boost = 0; INV.boostRate = 0; INV.heal = null; INV.gear = {};
  INV.equipTask = null;      // 779: لبس الدرع المعلّق
  INV.gearDirty = true;      // 414: الموديل لازم يتحدّث
}

/* ============================ الوزن (145) ============================ */
// كل عنصر ليه وزن بالكيلو: الذخيرة بالطلقة، والباقي بوحداته
export function kgOf(id, n) {
  const it = ITEMS[id]; if (!it) return 0;
  n = n || 1;
  if (it.kind === 'ammo') return n * 0.01;
  if (it.kg != null) return it.kg * n;
  return (it.w || 1) * 0.9 * n;
}
export function weightCap() {
  const lvl = INV.equip.backpack | 0;
  const pack = CFG.packWeight[lvl] != null ? CFG.packWeight[lvl] : CFG.weightCap;
  const tac = INV.equip.tactical === 'tacticalpack' ? 3 : 0;
  return pack + tac;
}

// 145: هل العنصر ده هيعدّي السقف؟ بيتسأل قبل الأخذ عشان العلامة تظهر في اللعب
export function wouldOverflow(id, n) {
  const it = ITEMS[id];
  if (!it) return false;
  if (it.kind === 'helmet' || it.kind === 'vest') return false;   // العتاد بيتلبس ومابيشغلش وزن في الشنطة
  return weightUsed() + kgOf(id, n || 1) > weightCap() + 0.001;
}

// نص العلامة: بتقول «ليه» مش أيقونة صامتة
export function overflowTag(id, n) {
  if (!wouldOverflow(id, n)) return '';
  return 'تقيل — السقف ' + AD(weightCap()) + ' كجم';
}
export function weightUsed() {
  let w = 0;
  for (const s of INV.slots) w += kgOf(s.id, s.n || 1);
  return w;
}
export function overweight() { return weightUsed() > weightCap() + 0.001; }

/* ============================ السعة ============================ */
export function capacity() {
  const pack = CFG.packSlots[INV.equip.backpack | 0] || 0;
  const tac = INV.equip.tactical === 'tacticalpack' ? (ITEMS.tacticalpack.pack || 0) : 0;
  return CFG.baseSlots + pack + tac;
}
export function used() {
  let u = 0;
  for (const s of INV.slots) { const it = ITEMS[s.id]; if (it) u += it.w * (s.n || 1); }
  return u;
}
export function free() { return Math.max(0, capacity() - used()); }
// سطر السعة: «٤.٥/٨» — مقرّب وبأرقام عربية، مش رقم عشري خام زي «4.5/8»
export function capText() {
  const u = Math.round(used() * 10) / 10;
  return AD(u) + '/' + AD(capacity());
}
export function isFull() { return free() <= 0; }

/* ============================ إضافة/سحب ============================ */
// بترجع عدد اللي دخل فعلاً
export function addItem(id, n, opts) {
  n = n || 1; opts = opts || {};
  const it = ITEMS[id];
  if (!it) return 0;
  // 145: سقف الوزن — العنصر اللي هيخرّجنا عن السقف ما بيتاخدش (إلا لو قسري)
  if (!opts.force && it.kind !== 'helmet' && it.kind !== 'vest') {
    if (weightUsed() + kgOf(id, n) > weightCap() + 0.001) return 0;
  }
  let added = 0;
  // عتاد بيتلبس: بيتحط في خانة العتاد على طول
  if (it.kind === 'helmet' || it.kind === 'vest') {
    if (equipArmor(it.kind, id, opts)) return 1;
    return 0;
  }
  if (it.kind === 'backpack') { if (setBackpack(it.lvl)) return 1; return 0; }
  if (it.kind === 'pan') { INV.equip.pan = true; INV.gearDirty = true; return 1; }
  if (it.kind === 'ghillie') { INV.equip.ghillie = true; INV.gearDirty = true; return 1; }
  if (it.kind === 'ballistic') { INV.equip.ballistic = true; INV.gearDirty = true; return 1; }
  if (it.kind === 'gear') {
    if (INV.gear[id]) return 0;
    if (free() < it.w) return 0;
    INV.gear[id] = { uses: it.uses || 1 };
    if (id === 'tacticalpack') INV.equip.tactical = 'tacticalpack';
    INV.stats.picked++;
    return 1;
  }
  // عناصر عادية: بتتكدس في خانة موجودة الأول، وكل حاجة بتاخد w من السعة
  while (n > 0) {
    const maxStack = it.n || 1;
    const unit = it.w > 0 ? it.w : 1;
    const canTake = Math.min(n, Math.floor(free() / unit + 1e-6));
    if (canTake < 1) break;
    let stack = null;
    for (const s of INV.slots) {
      if (s.id === id && (s.n || 1) < maxStack) { stack = s; break; }
    }
    if (stack) {
      const take = Math.min(maxStack - (stack.n || 1), canTake);
      stack.n = (stack.n || 1) + take; n -= take; added += take;
    } else {
      const take = Math.min(maxStack, canTake);
      INV.slots.push({ id, n: take });
      n -= take; added += take;
    }
  }
  INV.stats.picked += added;
  return added;
}

export function removeItem(id, n) {
  n = n || 1;
  let left = n;
  for (let i = INV.slots.length - 1; i >= 0 && left > 0; i--) {
    const s = INV.slots[i];
    if (s.id !== id) continue;
    const have = s.n || 1;
    const take = Math.min(have, left);
    s.n = have - take; left -= take;
    if (s.n <= 0) INV.slots.splice(i, 1);
  }
  return n - left;
}
export function count(id) {
  let c = 0;
  for (const s of INV.slots) if (s.id === id) c += (s.n || 1);
  return c;
}

export function setBackpack(lvl) {
  INV.gearDirty = true;   // 414
  lvl = clamp(lvl | 0, 0, 3);
  const old = INV.equip.backpack | 0;
  if (lvl === old) return false;
  INV.equip.backpack = lvl;
  // لو السعة الجديدة أصغر من اللي معاك، الشنطة الأصغر مش بتتلبس
  if (used() > capacity()) { INV.equip.backpack = old; return false; }
  return true;
}

export function equipArmor(kind, id, opts) {
  opts = opts || {};
  const it = ITEMS[id]; if (!it) return false;
  const cur = INV.equip[kind];
  if (cur && !opts.force) {
    // بياخد الأعلى مستوى؛ لو نفس المستوى ودرع قديم تالف ياخد الجديد
    if (it.lvl < cur.lvl) return false;
    if (it.lvl === cur.lvl && cur.dur >= it.dur * 0.9) return false;
  }
  // 779: اللبس بياخد وقت واللاعب بيبقى أبطأ وهو بيلبس (إلا لو قسري/خارج الماتش)
  // لو فيه لبس شغال لنفس الخانة، العنصر يفضل مكانه بدل ما اللبس التاني يلغيه ويضيع
  if (INV.equipTask && INV.equipTask.kind === kind) return false;
  const live = !opts.instant && !opts.force && S.ctx && S.ctx.P && !S.ctx.P.dead;
  if (live) {
    INV.equipTask = { kind, id, opts: { dur: opts.dur }, t: 0, dur: CFG.equipDur };
    return true;
  }
  applyEquip(kind, id, opts);
  return true;
}

// بيتم اللبس بعد ما الوقت يخلص
function applyEquip(kind, id, opts) {
  const it = ITEMS[id]; if (!it) return false;
  INV.equip[kind] = { id, lvl: it.lvl, dur: opts && opts.dur != null ? opts.dur : it.dur, max: it.dur, broken: false };
  INV.gearDirty = true;   // 414
  return true;
}

// تقدّم لبس الدرع — بيتنادى كل فريم من tick
export function tickEquip(dt, P) {
  const q = INV.equipTask;
  if (!q) return null;
  q.t += dt;
  if (P && !P.dead) P.speedMul = Math.min(P.speedMul || 1, CFG.equipMoveMul);
  if (q.t >= q.dur) { applyEquip(q.kind, q.id, q.opts); INV.equipTask = null; return { done: true, kind: q.kind, id: q.id }; }
  return null;
}

// ---- 414: العتاد اللي لابسه بيبان على الموديل ----
// بيبعت حالة العتاد لـcharacter.js. الموديل بيتجاب من window.__PMODEL (هانك واحد في main.js)
// أو بيتبعت جاهز. لو الموديل لسه مش موجود بترجع ٠ وبنجرب تاني بعد نص ثانية.
export function syncGearVisual(root) {
  try {
    const m = root || (typeof window !== 'undefined' && window.__PMODEL ? window.__PMODEL() : null);
    if (!m) return 0;
    const ch = get('character');
    if (!ch || !ch.attachGearVisual) return 0;
    return ch.attachGearVisual(m, INV.equip) | 0;
  } catch (e) { return 0; }
}

// ---- 732/733: الفلير بيجيب الصندوق، والفلير الأزرق بيجيب مدرعة ----
export function callDrop(kind, x, z, opts) {
  opts = opts || {};
  const bag = airdropAt(x, z, { y0: opts.y0 != null ? opts.y0 : 110 });
  if (!bag) return null;
  bag.dropKind = kind === 'armor' ? 'armor' : kind === 'med' ? 'med' : 'supply';
  bag.contents = bag.dropKind === 'armor' ? makeArmorDropContents()
    : bag.dropKind === 'med' ? makeMedDropContents()
    : makeDropContents();
  toast(bag.dropKind === 'armor' ? 'الفلير الأزرق: مدرعة جاية' : bag.dropKind === 'med' ? 'صندوق علاج جاي' : 'الصندوق جاي');
  return bag;
}

// بيتنادى من سلاح الفلير (فريق الأسلحة): window.dispatchEvent(new CustomEvent('saqr:flare',{detail:{x,z,type:'blue'}}))
export function flareAt(x, z, type) {
  const t = String(type || '').toLowerCase();
  const kind = (t === 'blue' || t === 'ازرق' || t === 'أزرق') ? 'armor' : 'supply';
  return callDrop(kind, x, z);
}

// 720: هل وقت صندوق العلاج؟ (آخر دورتين في الزون)
export function medDropDue(zone, alreadySpawned) {
  if (alreadySpawned) return false;
  if (!zone || !zone.stages) return false;
  const left = (zone.stages | 0) - (zone.stage | 0);
  return left <= 2 && left >= 1;
}

// ---- 765: تقسيم كمية من خانة لخانة تانية ----
export function splitStack(idx, n) {
  const s = INV.slots[idx];
  if (!s) return 0;
  const total = s.n || 1;
  if (total < CFG.splitMin) return 0;
  const take = n == null ? Math.floor(total / 2) : Math.max(1, Math.min(total - 1, n | 0));
  if (take < 1 || take >= total) return 0;
  const uw = ITEMS[s.id] && ITEMS[s.id].w > 0 ? ITEMS[s.id].w : 1;
  if (free() + 1e-6 < uw) return 0;
  s.n = total - take;
  INV.slots.push({ id: s.id, n: take, dur: s.dur, broken: s.broken, uses: s.uses });
  return take;
}

/* ============================ الدروع والضرر ============================ */
// zone: 'head' | 'chest' | 'belly' | 'arm' | 'leg'
// opts: {explosive, sniper, behind}
export function absorb(zone, dmg, opts) {
  opts = opts || {};
  const out = { dmg: Math.max(1, Math.round(dmg)), reduced: 0, armor: null, broke: false };
  let red = 0, item = null, kind = null;
  if (zone === 'head') { item = INV.equip.helmet; kind = 'helmet'; }
  else if (zone === 'chest' || zone === 'belly') { item = INV.equip.vest; kind = 'vest'; }
  // الطاسة على الظهر بتحمي الظهر والحوض لو الضرب جاي من ورا (386)
  if (opts.behind && (zone === 'belly' || zone === 'chest') && INV.equip.pan) red = 0.40;
  if (item && item.dur > 0 && !item.broken) {
    let r = ARMOR_RED[kind][item.lvl] || 0;
    if (opts.explosive) r *= 0.5;              // السترة بتقلل الانفجار بنص النسبة (423)
    if (opts.sniper && kind === 'vest' && item.lvl >= 3) r = Math.min(0.62, r + 0.07); // 426
    red = Math.max(red, r);
    out.armor = kind;
    item.dur = Math.max(0, item.dur - Math.max(1, dmg * 0.5));
    if (item.dur <= 0) {
      item.broken = true; out.broke = true;
      armorBreakFx(kind, item.lvl);      // ٧٦٠: صوت الكسر + ومضة الشاشة
    }
  }
  const raw = dmg * (ZONE_MULT[zone] != null ? 1 : 1);  // مضاعف المنطقة بيتحسب قبل كده في combat
  out.reduced = Math.round(raw * red);
  out.dmg = Math.max(1, Math.round(raw * (1 - red)));
  return out;
}

// إصلاح السترة/الخوذة بشنطة الإصلاح (412، 641) — بيرجع نسبة الإصلاح
export function repairArmor(kind) {
  const g = INV.gear.repairkit;
  if (!g || (g.uses | 0) <= 0) return 0;
  const it = INV.equip[kind];
  if (!it || it.dur >= it.max) return 0;
  g.uses--;
  it.dur = Math.min(it.max, it.dur + it.max * 0.6);
  it.broken = it.dur <= 0;
  INV.stats.repairs++;
  if (g.uses <= 0) delete INV.gear.repairkit;
  return 1;
}

// حماية الخوذة من الهايلايت (424) — الضربة من فوق بتروح للخوذة
// 217: شريط الدرع منفصل عن شريط الصحة — نسبة السترة اللي فاضلة
// ٧٦٠: لحظة كسر الخوذة/السترة — صوت قصف + ومضة. الأصوات من audio_free (مفيش عيّنة كسر
// مخصّصة، فبنلفّ طبقتين: هيتة غليظة + كليك). الاستيراد ديناميكي عشان التستات ماتحمّلش صوت.
export const ARMOR_BREAK_FADE_MS = 400;
function armorBreakFx(kind, lvl) {
  try {
    import('./audio_free.js').then(af => {
      /* ٩٤٩: بقى فيه عينة كسر درع مخصّصة (sfx_armor_break.ogg، ٠٫٤٢ث) — اللفّة القديمة
         (هيتة غليظة + كليك) كانت بديل مؤقت واتشالت. النداء جوّه فرع dur<=0 فبيحصل
         مرة واحدة لكل كسر، مش مع كل ضربة. */
      try { af.armorBreak({ volume: 1 }); } catch (e) {}
    }).catch(() => {});
  } catch (e) {}
  try { if (typeof window !== 'undefined' && window.__PHARMORBREAK) window.__PHARMORBREAK(kind, lvl); } catch (e) {}
}

// ٧٦٠: بوابة «ممنوع تضرب وانت بتتعالج» — combat.js بيرجّع للـmain.js إن الضرب مقفول
export function healing() { return !!INV.heal; }
export function healTaskLeft() {
  const h = INV.heal;
  return h ? Math.max(0, +(h.dur - h.t).toFixed(2)) : 0;
}

// ٧٦٠ (طلب الواجهة): حالة الخوذة والسترة للـHUD — {lvl, dur} زي ما وكيل الواجهة محتاج.
// dur = المتاح حاليًا، max = الأصل، pct = نسبة الباقي، broken = خلص أو اتكسر.
export function armorState() {
  const one = k => {
    const a = INV.equip[k];
    if (!a || !(a.lvl > 0)) return null;
    const max = +(a.max || 0);
    const dur = Math.max(0, +(a.dur || 0));
    return { lvl: a.lvl | 0, dur: Math.round(dur), max: Math.round(max),
             pct: max > 0 ? +(Math.max(0, Math.min(1, dur / max))).toFixed(3) : 0,
             broken: !!a.broken || !(dur > 0) };
  };
  return { helmet: one('helmet'), vest: one('vest') };
}

export function armorPct() {
  const v = INV.equip.vest;
  if (!v || v.broken || !(v.max > 0)) return 0;
  return Math.max(0, Math.min(1, v.dur / v.max));
}
export function armorText() {
  const v = INV.equip.vest;
  if (!v || v.broken) return 'مفيش درع';
  return 'درع ' + AD(Math.round(armorPct() * 100)) + '٪';
}
// 495: فلتر اللقط بالنوع — بيوقف الالتقاط التلقائي لنوع معيّن
export function toggleAuto(kind) {
  // 494: «ذخيرتي بس» — إعداد كان شغال ومخفي في الكود، بقى في الفلتر
  if (kind === 'ammoOwned') {
    AUTO_USED_AMMO_ONLY.on = !AUTO_USED_AMMO_ONLY.on;
    saveLocal(); renderInv();
    return AUTO_USED_AMMO_ONLY.on;
  }
  if (!(kind in AUTO)) return false;
  AUTO[kind] = !AUTO[kind];
  saveLocal();
  renderInv();
  return AUTO[kind];
}
export function autoList() {
  return [['ammo', 'ذخيرة'], ['med', 'علاج'], ['boost', 'طاقة'], ['gear', 'عتاد'], ['armor', 'درع'],
    ['ammoOwned', 'ذخيرتي بس']]
    .map(([k, ar]) => ({ kind: k, ar, on: k === 'ammoOwned' ? !!AUTO_USED_AMMO_ONLY.on : !!AUTO[k] }));
}

export function isHighLight(hitY, botY) { return hitY > botY + 1.45; }

/* ============================ الشفاء والطاقة ============================ */
export function canUse(id) {
  const it = ITEMS[id];
  if (!it) return false;
  if (it.kind === 'med') {
    if (count(id) <= 0) return false;
    if (INV.hp >= 100) return false;
    if (INV.hp >= (it.heal.cap || 100) && (it.heal.amt || 0) > 0) return false;
    return true;
  }
  if (it.kind === 'boost') return count(id) > 0 && INV.boost < 100;
  return false;
}

// يبدأ استخدام؛ بيرجع مدة الاستخدام أو 0
export function useItem(id, hp) {
  if (hp != null) INV.hp = hp;
  if (INV.heal) return 0;
  if (!canUse(id)) return 0;
  const it = ITEMS[id];
  if (removeItem(id, 1) <= 0) return 0;
  const dur = (it.heal && it.heal.dur) || it.dur || 4;
  const emt = INV.gear.emt ? 0.65 : 1;            // طقم EMT بيقصّر الوقت (642)
  INV.heal = { id, t: 0, dur: dur * emt, kind: it.kind, cap: it.heal ? it.heal.cap : 100, amt: it.heal ? it.heal.amt : 0, boost: it.boost || 0 };
  return INV.heal.dur;
}

// بيتنادى كل فريم من update؛ بيرجع {done, id} لما يخلص
export function tickHeal(dt, hp) {
  if (hp != null) INV.hp = hp;
  if (INV.heal) {
    const h = INV.heal;
    h.t += dt;
    if (h.t >= h.dur) {
      if (h.kind === 'med') INV.hp = Math.min(h.cap, INV.hp + h.amt);
      else { INV.boost = Math.min(100, INV.boost + h.boost); INV.boostRate = Math.max(INV.boostRate, 0.35 + h.boost / 100 * 0.6); }
      INV.heal = null; INV.stats.healed++;
      return { done: true, id: h.id };
    }
  }
  // شريط الطاقة بيرجّع صحة بالتدريج (417)
  if (INV.boost > 0 && INV.hp < 100 && INV.hp > 0) {
    const reg = (INV.boostRate || 0.4) * dt;
    INV.hp = Math.min(100, INV.hp + reg);
    INV.boost = Math.max(0, INV.boost - dt * 1.2);
  }
  return null;
}

// رفع صحة اللاعب بيعدي من هنا. لو اللاعب ميّت بنرفض: كان ممكن الصحة ترجع فوق صفر
// و P.dead يفضل ١، فالحركة والسلاح يقفلوا للأبد (نفس باج الدرع اللي لقاه فريق الاقتصاد).
function applyHeal(P, hp) {
  if (!P || P.dead) return 0;
  if (!(hp > P.hp)) return 0;
  const pl = (typeof get === 'function') ? get('player') : null;
  if (pl && typeof pl.heal === 'function') return pl.heal(hp - P.hp);
  const before = P.hp;
  P.hp = Math.min(100, hp);
  return P.hp - before;
}

export function boostSpeed() { return 1 + (INV.boost / 100) * 0.12; }   // 142، 756

/* ============================ التخزين ============================ */
// اللي بيتحفظ: إعدادات اللاعب بس (الالتقاط التلقائي و«ذخيرتي بس»).
// الجرد والشنطة والعتاد مش محفوظين بالقصد: كل ماتش بيبدأ من الأول، ومفيش معنى
// إن اللاعب يرجع يلاقي لوت ماتش قديم في شنطته.
export function saveLocal() {
  try {
    localStorage.setItem(LS, JSON.stringify({ v: 1, auto: AUTO, ammoOwned: !!AUTO_USED_AMMO_ONLY.on }));
  } catch (e) {}
}
export function loadLocal() {
  try {
    const j = JSON.parse(localStorage.getItem(LS) || '{}');
    if (j && j.auto) for (const k of Object.keys(AUTO)) if (typeof j.auto[k] === 'boolean') AUTO[k] = j.auto[k];
    if (j && typeof j.ammoOwned === 'boolean') AUTO_USED_AMMO_ONLY.on = j.ammoOwned;
  } catch (e) {}
}

// أولوية الالتقاط التلقائي لكل نوع (762)
export const AUTO = { ammo: true, med: true, boost: true, gear: true, armor: false, weapon: false };
// بس الذخيرة اللي سلاحك بيستخدمها (763)
export const AUTO_USED_AMMO_ONLY = { on: true };

/* ============================ لوت الأرض ============================ */
const S = { ctx: null, loot: null, scene: null, ui: null, drop: null, dropT: 0, plane: null, tickN: 0, mats: {} };

const COLOR = {
  ammo: 0xc9a227, med: 0xe6e6e6, boost: 0x4fc3f7, gear: 0x7e57c2, helmet: 0x8d8d8d,
  vest: 0x607d8b, backpack: 0x795548, ghillie: 0x4c6b3c, pan: 0x9e9e9e, ballistic: 0x546e7a,
  weapon: 0x9a9a9a, bag: 0x2f2f2f, drop: 0xd32f2f,
};
// ٨٥٢: التشبّع نزل ٤٠٪ والتدرج ناحية معدني باهت — التصنيف (٣ ذهبي / ٢ بنفسجي / ١ رمادي / بوست سماوي)
// زي ما هو، بس البقعة النيون اللي كانت في الكادر بقت لون باهت يتقرا من بعيد.
export function mute(c) {
  const k = c | 0, r = (k >> 16) & 255, g = (k >> 8) & 255, bl = k & 255;
  const m = (r + g + bl) / 3, K = 0.60, LIFT = 22;
  const nr = Math.min(255, Math.round(m + (r - m) * K + LIFT));
  const ng = Math.min(255, Math.round(m + (g - m) * K + LIFT));
  const nb = Math.min(255, Math.round(m + (bl - m) * K + LIFT));
  return (nr << 16) | (ng << 8) | nb;
}
/* ======================= ٥:٣٥ شكل الغنيمة على الأرض =======================
   طلب علي: الغنيمة كانت مكعب أبيض ٠.٣٤×٠.٢٢×٠.٣٤ لكل حاجة، وبتتكوّم حوالين
   نقطة الميلاد كراتين فاضية. المطلوب شكل لكل فئة ولون واضح.
   القاعدة اللي مشيت عليها: كل عنصر لسه **ميش واحد** = دراو كول واحد زي الأول.
   الشكل بيتبني من قطع صغيرة بتتلحم في جيومتري واحد، وكل قطعة بلونها (vertex
   colors)، فالسلاح والعلبة والخوذة بيبانوا من غير مادة ولا ميش زيادة.
   التشبّع (mute) بتاع الهيد لسه شغال على كل لون — اخترت ألوان أساس مشبعة عشان
   تفضل مقروءة بعده، مش أبيض مكتوم. */
const G_BEAM = new THREE.CylinderGeometry(0.035, 0.035, 0.95, 6, 1, true);   // 427: عمود ضوء
const BAG_KINDS = { bag: 1, drop: 1, box: 1 };

/* ٥:٥٥ (قرار بعد سؤال علي): اللوت مستثنى من تشبّع ٤٠٪ — بس **مش** بتعديل mute()
   نفسها، لأنها مستخدمة في نقط قايمة الـHUD. الدالة دي للوت بس: بتسيب ٨٨٪ من
   التشبّع ومن غير رفع الإضاءة (+٢٢ كان بيحوّل علبة الدوا لأبيض محروق والسلاح
   لرمادي باهت). */
export function lootTint(c) {
  const k = c | 0, r = (k >> 16) & 255, g = (k >> 8) & 255, b = k & 255;
  const m = (r + g + b) / 3, K = 0.88;
  return (Math.round(m + (r - m) * K) << 16) | (Math.round(m + (g - m) * K) << 8) | Math.round(m + (b - m) * K);
}

// لون واحد مشترك لكل اللوت (اللون جوه الجيومتري) — مادة واحدة للعالم كله
function lootMat() {
  if (!S.lootMat) S.lootMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  return S.lootMat;
}

function B(w, h, d) { return new THREE.BoxGeometry(w, h, d); }

// لحم قطع في جيومتري واحد: نفس الـposition/normal بتاع كل قطعة + لونها لكل رأس
function mergeParts(parts) {
  const pos = [], nor = [], col = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const tv = new THREE.Vector3(), sv = new THREE.Vector3(), c = new THREE.Color();
  for (const p of parts) {
    let g = p.g.clone();
    e.set(p.rx || 0, p.ry || 0, p.rz || 0);
    q.setFromEuler(e);
    m4.compose(tv.set(p.x || 0, p.y || 0, p.z || 0), q, sv.set(p.sx || 1, p.sy || 1, p.sz || 1));
    g.applyMatrix4(m4);
    if (g.index) g = g.toNonIndexed();
    const pa = g.attributes.position.array, na = g.attributes.normal.array;
    c.set(lootTint(p.c));
    for (let i = 0; i < pa.length; i += 3) {
      pos.push(pa[i], pa[i + 1], pa[i + 2]);
      nor.push(na[i], na[i + 1], na[i + 2]);
      col.push(c.r, c.g, c.b);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}

const DARK = 0x1b2228, TRIM = 0x2a2f36, STEEL = 0x37414b;

// قطع كل فئة. الإحداثيات بالمتر، والقاعدة على الأرض (y=0).
function partsFor(kind, lvl, color) {
  switch (kind) {
    case 'weapon': return [                     // بندقية واقعة على الأرض
      { g: B(0.46, 0.11, 0.13), x: 0, y: 0.07, c: STEEL },
      { g: B(0.32, 0.05, 0.05), x: 0.36, y: 0.08, c: DARK },              // الماسورة
      { g: B(0.20, 0.13, 0.10), x: -0.30, y: 0.07, c: DARK },             // الأخشاب
      { g: B(0.09, 0.15, 0.07), x: 0.02, y: 0.10, z: 0.11, rz: 0.25, c: DARK },  // المخزن
      { g: B(0.07, 0.09, 0.06), x: 0.13, y: 0.16, c: TRIM },              // المقبض
    ];
    case 'ammo': return [                       // صندوق ذخيرة وطلع فوقه طلقات
      { g: B(0.28, 0.13, 0.20), y: 0.065, c: 0x8a6b1e },
      { g: B(0.29, 0.02, 0.21), y: 0.135, c: 0x6d5316 },
      { g: B(0.05, 0.07, 0.05), x: -0.07, y: 0.175, c: 0xd9a11b },
      { g: B(0.05, 0.07, 0.05), x: 0, y: 0.175, c: 0xd9a11b },
      { g: B(0.05, 0.07, 0.05), x: 0.07, y: 0.175, c: 0xd9a11b },
    ];
    case 'med': return [                        // علبة بيضا وصليب أحمر
      { g: B(0.26, 0.15, 0.20), y: 0.075, c: 0xf2f2f2 },
      { g: B(0.16, 0.03, 0.055), y: 0.163, c: 0xd32f2f },
      { g: B(0.055, 0.03, 0.16), y: 0.163, c: 0xd32f2f },
      { g: B(0.26, 0.03, 0.03), y: 0.09, z: 0.105, c: 0xd32f2f },
    ];
    case 'boost': return [                      // علبة طاقة واقفة
      { g: new THREE.CylinderGeometry(0.05, 0.05, 0.20, 12), y: 0.10, c: 0x1e9be0 },
      { g: new THREE.CylinderGeometry(0.052, 0.052, 0.04, 12), y: 0.165, c: 0xdff3ff },
    ];
    case 'gear': return [                       // صندوق عدة بمقبض
      { g: B(0.24, 0.16, 0.22), y: 0.08, c: 0x8e44ad },
      { g: B(0.24, 0.02, 0.22), y: 0.165, c: 0x5b2d70 },
      { g: B(0.10, 0.04, 0.05), y: 0.19, c: 0x5b2d70 },
    ];
    case 'vest': return [                       // سترة بأكتاف وحزام
      { g: B(0.34, 0.26, 0.20), y: 0.13, c: color },
      { g: B(0.10, 0.06, 0.18), x: -0.13, y: 0.28, c: TRIM },
      { g: B(0.10, 0.06, 0.18), x: 0.13, y: 0.28, c: TRIM },
      { g: B(0.34, 0.05, 0.05), y: 0.10, z: 0.105, c: TRIM },
    ];
    case 'helmet': return [                     // خوذة: قبة وحرف
      { g: new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), y: 0.012, c: color },
      { g: new THREE.CylinderGeometry(0.185, 0.185, 0.03, 12), y: 0.015, c: TRIM },
    ];
    case 'backpack': return [                   // شنطة ظهر بحمالات
      { g: B(0.34, 0.30, 0.22), y: 0.16, c: 0x8a6a3f },
      { g: B(0.30, 0.10, 0.10), y: 0.30, z: 0.08, c: 0x6d5330 },
      { g: B(0.06, 0.34, 0.06), x: -0.12, y: 0.17, z: -0.12, c: 0x4a3820 },
      { g: B(0.06, 0.34, 0.06), x: 0.12, y: 0.17, z: -0.12, c: 0x4a3820 },
    ];
    case 'pan': return [                        // طاسة مفروشة ويدها
      { g: new THREE.CylinderGeometry(0.20, 0.20, 0.035, 14), y: 0.02, c: 0x9aa0a6 },
      { g: B(0.22, 0.03, 0.05), x: 0.30, y: 0.02, c: 0x2f3438 },
    ];
    case 'ghillie': return [                    // بدلة تمويه: كتلة خضرا مش ناعمة
      { g: B(0.36, 0.14, 0.30), y: 0.07, c: 0x4c6b3c },
      { g: B(0.30, 0.06, 0.24), y: 0.15, z: 0.02, c: 0x3d5730 },
      { g: B(0.10, 0.10, 0.10), x: -0.14, y: 0.14, z: 0.10, c: 0x5a7d45 },
    ];
    case 'ballistic': return [                  // درع بالستي مايل
      { g: B(0.44, 0.30, 0.05), y: 0.16, rx: -0.20, c: 0x546e7a },
      { g: B(0.10, 0.08, 0.05), y: 0.03, z: 0.10, c: TRIM },
    ];
    case 'drop': return [                       // صندوق رعاية أحمر بشريط فاتح
      { g: B(0.56, 0.32, 0.42), y: 0.17, c: 0xb3261e },
      { g: B(0.44, 0.04, 0.32), y: 0.345, c: 0x7d1a15 },
      { g: B(0.12, 0.34, 0.44), y: 0.17, c: 0xd9d2c4 },
    ];
    case 'bag': return [                        // شنطة الموت: جسم + غطا غاطس + حزام
      { g: B(0.56, 0.32, 0.42), y: 0.17, c: 0x3a2c22 },
      { g: B(0.44, 0.04, 0.32), y: 0.345, c: 0x241a14 },
      { g: B(0.10, 0.34, 0.06), y: 0.18, z: 0.21, c: 0x6b5b45 },
    ];
    case 'box': return [                        // صندوق خشب: أحزمة جانبية ولوح غاطس من فوق
      { g: B(0.50, 0.32, 0.38), y: 0.16, c: 0x6b5b45 },
      { g: B(0.40, 0.04, 0.28), y: 0.325, c: 0x4a3c28 },
      { g: B(0.53, 0.05, 0.41), y: 0.08, c: 0x4a3c28 },
      { g: B(0.53, 0.05, 0.41), y: 0.26, c: 0x4a3c28 },
    ];
    default: return [                           // أي حاجة تانية: علبة صغيرة
      { g: B(0.24, 0.16, 0.22), y: 0.08, c: color },
      { g: B(0.25, 0.02, 0.23), y: 0.165, c: TRIM },
    ];
  }
}

const GEO = new Map();   // الشكل بيتحسب مرة واحدة لكل (نوع، مستوى، لون)
function lootGeo(kind, lvl, color) {
  const key = kind + '|' + (lvl | 0) + '|' + (color | 0);
  let g = GEO.get(key);
  if (!g) { g = mergeParts(partsFor(kind, lvl | 0, color)); GEO.set(key, g); }
  return g;
}

// 427: لون العتاد على الأرض بيقول مستواه من بعيد (٣ = دهبي، ٢ = بنفسجي، ١ = رمادي)
export function levelColor(kind, lvl) {
  lvl = lvl | 0;
  if (kind === 'helmet' || kind === 'vest') {
    if (lvl >= 3) return 0xe8c060;
    if (lvl === 2) return 0x9b6bff;
    return 0x8d8d8d;
  }
  if (kind === 'backpack') return 0x8a6a3f;
  if (kind === 'ghillie') return 0x4c6b3c;
  if (kind === 'pan') return 0xb0b0b0;
  return COLOR[kind] || 0x9a9a9a;
}

const ARMOR_KINDS = { helmet: 1, vest: 1, backpack: 1, ghillie: 1, pan: 1, ballistic: 1 };

// اسم العنصر والكمية كل واحد لوحده عشان السطر يبان: الاسم الأول والكمية بعده
export function itemParts(it) {
  const def = ITEMS[it.id];
  if (it.kind === 'bag') return { name: 'شنطة', qty: '' };
  if (it.kind === 'drop') return { name: 'صندوق رعاية', qty: '' };
  if (it.kind === 'box') return { name: 'صندوق', qty: '' };
  // العيار بالنص مش رقم خام: «عيار ٥.٥٦» — كده مفيش لبس لو الأرقام اتقلبت في العرض
  // العيار بأرقام لاتينية: ٥.٥٦ العربي بيتقري ٠.٠٦ على الشاشة — «عيار 5.56» مفيش لبس فيه
  if (it.kind === 'ammo') {
    const ar = (AMMO[it.id] || {}).ar || it.id;
    return { name: 'عيار ' + ar.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), qty: AD(it.n || 30) + ' طلقة' };
  }
  if (it.kind === 'weapon') {
    const ar = (WEAPONS[it.id] || {}).ar || it.id;
    return { name: /^[\x20-\x7e]+$/.test(ar) ? ar.toUpperCase() : ar, qty: '' };   // m416 → M416
  }
  if (def) return { name: def.ar, qty: (it.n || 1) > 1 ? '×' + AD(it.n) : '' };
  return { name: it.id, qty: '' };
}

export function itemLabel(it) {
  const p = itemParts(it);
  return p.qty ? p.name + ' ' + p.qty : p.name;
}

// بيحط عنصر في عالم اللوت (نفس مصفوفة main.js عشان الأنيميشن والمسافات تشتغل)

/* ============ ٩:٣٠ صندوق اللوت (كابينة بغطا بيتفتح) ============
   طلب علي: نقط اللوت كانت من غير شكل يتقري من بعيد. الصندوق دلوقتي: جسم + غطا بمفصلة
   (ميشين)، الخشب للعادي والمعدن بحزام دهبي وعمود ضوء خفيف للنادر، والغطا بيتفتح لما
   اللاعب يقرب وفوقه مؤشر فتح (مشترك: ميش واحد بيتنقل لأقرب صندوق). ميكانيكا اللوت
   ما اتلمستش: الشكل بس. main.js بيلف كل اللوت ويطلّعه ينزل ويطلع — الصندوق مش لازم
   يلف ولا يطفو، فبنثبّت دوران ومكان الـgroup من جوه (من غير ما نلمس main.js). */
const CRATE = { geo: {}, beam: null, beamMat: null, marker: null, near: 3.4, mark: 7.5, openAng: 1.05 };
function crateGeos(rare) {
  const k = rare ? 'rare' : 'common';
  if (CRATE.geo[k]) return CRATE.geo[k];
  const W0 = rare ? 0x56677a : 0x7a6444, W1 = rare ? 0xd9a11b : 0x4f3f2a, W2 = rare ? 0x3a4654 : 0x5e4c34;
  const body = mergeParts([
    { g: B(0.56, 0.30, 0.42), y: 0.15, c: W0 },
    { g: B(0.60, 0.05, 0.46), y: 0.07, c: W1 },                 // حزام سفلي
    { g: B(0.60, 0.05, 0.46), y: 0.25, c: W1 },                 // حزام علوي
    { g: B(0.05, 0.31, 0.05), x: -0.27, y: 0.155, z: -0.20, c: W2 },
    { g: B(0.05, 0.31, 0.05), x: 0.27, y: 0.155, z: -0.20, c: W2 },
    { g: B(0.05, 0.31, 0.05), x: -0.27, y: 0.155, z: 0.20, c: W2 },
    { g: B(0.05, 0.31, 0.05), x: 0.27, y: 0.155, z: 0.20, c: W2 },
    { g: B(0.48, 0.02, 0.34), y: 0.295, c: 0x14100c },          // داخل الصندوق غامق
    { g: B(0.10, 0.06, 0.08), x: -0.12, y: 0.32, z: 0.02, c: 0xd9a11b },   // لمعة لوت جوه
    { g: B(0.08, 0.05, 0.08), x: 0.06, y: 0.31, z: -0.05, c: 0x1e9be0 },
    { g: B(0.07, 0.05, 0.10), x: 0.15, y: 0.31, z: 0.06, c: 0xd32f2f },
  ]);
  // الغطا: نقطة المفصلة على الحرف الخلفي (z=0)، والغطا ممتد ناحية +z
  const lid = mergeParts([
    { g: B(0.58, 0.05, 0.44), y: 0.025, z: 0.22, c: W0 },
    { g: B(0.60, 0.05, 0.10), y: 0.03, z: 0.08, c: W1 },
    { g: B(0.60, 0.05, 0.10), y: 0.03, z: 0.36, c: W1 },
    { g: B(0.10, 0.05, 0.04), y: 0.02, z: 0.45, c: rare ? 0xffd34a : 0x2a2f36 },   // القفل
  ]);
  return (CRATE.geo[k] = { body, lid });
}
function crateBeam() {
  if (!CRATE.beam) {
    CRATE.beam = new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8, 1, true);
    CRATE.beamMat = new THREE.MeshBasicMaterial({ color: 0xffc83a, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending });
  }
  return CRATE.beam;
}
function buildCrate(g, tier, baseY) {
  const rare = tier === 'rare' || tier === 'epic';
  const gg = crateGeos(rare);
  const inner = new THREE.Group();
  inner.rotation.y = Math.random() * 6.28;
  const body = new THREE.Mesh(gg.body, lootMat());
  const lid = new THREE.Mesh(gg.lid, lootMat());
  lid.position.set(0, 0.30, -0.22);
  inner.add(body); inner.add(lid);
  if (rare) {
    const beam = new THREE.Mesh(crateBeam(), CRATE.beamMat);
    beam.position.y = 0.75;
    g.add(beam);
  }
  g.add(inner);
  // main.js بيكتب rotation.y و position.y كل فريم لكل لوت: بنتجاهل الكتابة دي للصندوق
  try {
    Object.defineProperty(g.rotation, 'y', { get() { return 0; }, set() {}, configurable: true });
    Object.defineProperty(g.position, 'y', { get() { return baseY; }, set() {}, configurable: true });
  } catch (e) {}
  return { inner, body, lid, rare, ang: 0 };
}
function crateMarker() {
  if (CRATE.marker) return CRATE.marker;
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.95, depthWrite: false }));
  m.scale.set(0.8, 1.4, 0.8); m.visible = false; m.renderOrder = 6;
  try { if (S.scene) S.scene.add(m); } catch (e) {}
  CRATE.marker = m;
  return m;
}
export function tickCrates(dt, P) {
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot || !P) return null;
  let best = null, bd = 1e9;
  for (const it of loot) {
    const c = it && it.crate;
    if (!c || !it.m) continue;
    const dx = it.m.position.x - P.x, dz = it.m.position.z - P.z;
    const d = Math.sqrt(dx * dx + dz * dz);
    const want = (it.open || d < CRATE.near) ? CRATE.openAng : 0;
    c.ang += (want - c.ang) * Math.min(1, (dt || 0.016) * 7);
    c.lid.rotation.x = -c.ang;
    if (!it.open && d < CRATE.mark && d < bd) { bd = d; best = it; }
  }
  const mk = CRATE.marker || (best ? crateMarker() : null);
  if (mk) {
    if (best && mk.parent !== S.scene) { try { S.scene.add(mk); } catch (e) {} }
    mk.visible = !!best;
    if (best) {
      const t = (typeof performance !== 'undefined' ? performance.now() : 0) / 1000;
      mk.position.set(best.m.position.x, best.m.position.y + 0.85 + Math.sin(t * 3) * 0.06, best.m.position.z);
      mk.rotation.y = t * 2;
    }
  }
  if (CRATE.beamMat) CRATE.beamMat.opacity = 0.26 + 0.1 * Math.sin((typeof performance !== 'undefined' ? performance.now() : 0) / 450);
  return best;
}

export function addWorld(kind, id, x, z, opts) {
  opts = opts || {};
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot || !S.scene) return null;
  const n = opts.n || 1;
  const def = ITEMS[id];
  const armor = !!ARMOR_KINDS[kind];
  // 427: العتاد لونه بيقول مستواه، وباين من مسافة
  const lvl = (def && def.lvl) || opts.lvl || 0;
  const color = armor ? levelColor(kind, lvl) : (COLOR[kind] || 0x9a9a9a);
  const g = new THREE.Group();
  let crate = null;
  if (kind === 'box') crate = buildCrate(g, (opts && opts.tier) || 'common', opts.y || 0);
  else g.add(new THREE.Mesh(lootGeo(kind, lvl, color), lootMat()));
  /* ٥:٠٧ (طلب علي): مفيش نص طاير في الـ3D خالص — كان تكرار سيئ للافتة الـHUD.
     الاسم بيتقري من لافتة الـHUD بس. عمود الضوء بتاع العتاد سايبه زي ما هو
     (مش جزء من الطلب ده، وله باندل تاني). */
  const label = null;
  try {
    if (armor) {
      const beam = new THREE.Mesh(G_BEAM,
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
      beam.position.y = 0.55;
      g.add(beam);
    }
  } catch (e) {}
  const y = opts.y || 0;
  g.position.set(x, y, z);
  S.scene.add(g);
  const it = { m: g, kind, id, n, tier: opts.tier || 'common', spin: Math.random() * 6.28, label, def, bag: opts.bag || null, box: !!opts.box };
  if (crate) it.crate = crate;
  loot.push(it);
  return it;
}

// مسافات مرتبة: العناصر بتتوزع في دايرة صغيرة حوالين النقطة مش متراكبة (146)
function ring(i, n, r) {
  if (n <= 1) return [0, 0];
  const a = (i / n) * Math.PI * 2 + 0.4;
  return [Math.cos(a) * r, Math.sin(a) * r];
}

/* ---- نوع المبنى بيقول محتواه (772، 773) ---- */
export function buildingKind(b) {
  if (!b) return 'open';
  const id = String(b.id || '');
  if (/bunker|fort|dam_|military|camp/i.test(id)) return 'military';
  if (/barn|well|farm/i.test(id)) return 'farm';
  if (/tunnel/i.test(id)) return 'military';
  if (b.material === 'concrete' && (b.floors | 0) >= 2) return 'clinic';   // عمارة طبية/سكنية كبيرة: علاج أكتر
  if (b.material === 'mud_brick' || b.material === 'stone') return 'house';
  return 'house';
}

// أقرب مبنى لنقطة لوت
function nearestBuilding(j, x, z) {
  let best = null, bd = 1e9;
  for (const b of j.buildings || []) {
    const dx = x - b.position[0], dz = z - b.position[2];
    const d = dx * dx + dz * dz;
    if (d < bd) { bd = d; best = b; }
  }
  return { b: best, d: Math.sqrt(bd) };
}

const KIND_TABLE = {
  // الاحتمالات: [نوع, معرّف, عدد]
  military: [['weapon', 'm416'], ['weapon', 'm762'], ['weapon', 'sks'], ['weapon', 'kar98k'], ['ammo', null], ['vest2'], ['helmet2'], ['gear', 'repairkit'], ['med', 'firstaid'], ['weapon', 'groza'], ['gear', 'gunpowder'], ['gear', 'battery']],
  clinic:   [['med', 'firstaid'], ['med', 'medkit'], ['med', 'bandage'], ['boost', 'energy'], ['boost', 'painkiller'], ['gear', 'emt'], ['armor', 'vest1'], ['weapon', 'ump45'], ['med', 'injection'], ['gear', 'battery']],
  farm:     [['weapon', 's686'], ['weapon', 'sawed_off'], ['boost', 'energy'], ['med', 'bandage'], ['ammo', null], ['gear', 'mechkit'], ['weapon', 'tommy'], ['gear', 'battery'], ['gear', 'gunpowder']],
  house:    [['med', 'bandage'], ['med', 'firstaid'], ['ammo', null], ['weapon', 'p92'], ['weapon', 'uzi'], ['weapon', 's686'], ['armor', 'helmet1'], ['armor', 'vest1'], ['backpack', 'backpack1'], ['gear', 'tacticalpack'], ['boost', 'energy'], ['gear', 'battery'], ['gear', 'gunpowder']],
  open:     [['med', 'bandage'], ['ammo', null], ['weapon', 'p1911'], ['boost', 'energy']],
};

function rollItem(kind, tier, rnd) {
  const table = KIND_TABLE[kind] || KIND_TABLE.house;
  const pick = table[Math.floor(rnd() * table.length)];
  if (pick[0] === 'weapon') {
    const id = pick[1];
    return { kind: 'weapon', id, n: 1, tier };
  }
  if (pick[0] === 'ammo') {
    // كل العيارات بتطلع (5.56 / 7.62 / 9mm / 12g / .45 / .300 / 5.7) — كان 12g و.45 و.300 مش بيطلعوا أبداً
    const wl = tier === 'epic' ? ['awm', 'm249', 'mk14', 'lynx', 'p90', 'o12']
      : tier === 'rare' ? ['m416', 'sks', 'm762', 'kar98k', 's12k', 'ump45', 'tommy', 'deagle']
      : ['m416', 'p92', 'uzi', 's686', 'p1911', 'sawed_off'];
    const wid = wl[Math.floor(rnd() * wl.length)];
    const am = (WEAPONS[wid] || {}).ammo || '5.56';
    return { kind: 'ammo', id: am, n: tier === 'epic' ? 60 : tier === 'rare' ? 45 : 30, tier };
  }
  if (pick[0] === 'med') return { kind: 'med', id: pick[1], n: 1, tier };
  if (pick[0] === 'boost') return { kind: 'boost', id: pick[1], n: 1, tier };
  if (pick[0] === 'gear') return { kind: 'gear', id: pick[1], n: 1, tier };
  if (pick[0] === 'armor') {
    const def = ITEMS[pick[1]];
    return { kind: def.kind, id: pick[1], n: 1, tier };
  }
  if (pick[0] === 'backpack') return { kind: 'backpack', id: pick[1], n: 1, tier };
  return { kind: 'med', id: 'bandage', n: 1, tier };
}

// توليد لوت الخريطة: كل نقطة لوت بتبقى صندوق (٢-٣ حاجات) أو حاجة على الأرض (127، 128، 135، 772، 773، 778)
// ٧٦٠: مواد التصنيع ليها سقف في الماتش — البطارية ٨ والبارود ٤.
// من غير السقف الخريطة الكبيرة بتطلع ١١ بطارية و٨ بارود، وده بيزحم اللوت وبيخلي
// الـC4 رخيص. السقف بيخلي العدد واحد على كل الخرايط مهما كان حجمها.
export const MAT_CAP = { battery: 8, gunpowder: 4 };

function rollWithCap(kind, tier, rnd, used) {
  for (let i = 0; i < 3; i++) {
    const r = rollItem(kind, tier, rnd);
    const cap = MAT_CAP[r.id];
    if (!cap) return r;
    if ((used[r.id] || 0) < cap) { used[r.id] = (used[r.id] || 0) + 1; return r; }
  }
  return { kind: 'med', id: 'bandage', n: 1, tier };
}

/* ٧٦٠: نفس التصغير اللي world.js بيعمله للخريطة، بس على نسخة من الـJSON —
   عشان اللوت (نقاط + بيوت) يقع على الأرض الحقيقية اللي اللاعب شايفها. */
function worldPlayers() {
  try {
    const bs = (typeof window !== 'undefined' && window.__BOTSOBJ) ? window.__BOTSOBJ() : null;
    if (bs && bs.length) return 1 + bs.length;
  } catch (e) {}
  return null;
}
export function mapScaleNow() {
  const n = worldPlayers();
  const named = mapSizeScale((S.ctx && S.ctx.mapSize) || 'auto');
  if (named != null) return named;
  return n ? mapScaleFor(n) : 1;
}
function scaledMapJson() {
  const j = S.lastMap;
  if (!j) return null;
  const s = mapScaleNow();
  S.spawnScale = s;
  if (!(s > 0) || s === 1) return j;
  try {
    const c = JSON.parse(JSON.stringify(j));
    scaleMapJson(c, s);
    return c;
  } catch (e) { return j; }
}
// بيمسح لوت العالم بس (من غير ما يلمس الشنطة) — بنستخدمه لما حجم الخريطة يتغير
export function clearWorldLoot() {
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot) return 0;
  let n = 0;
  for (const it of loot.slice()) { try { removeWorld(it); n++; } catch (e) {} }
  loot.length = 0;
  return n;
}
// إعادة توليد اللوت على نفس الخريطة بالحجم الحالي (مسح + توليد، مفيش تكرار)
export function respawnMapLoot() {
  clearWorldLoot();
  const j2 = scaledMapJson();
  return j2 ? spawnMapLoot(j2, null, { derived: true }) : 0;
}


/* ============ ٨:٣٠ تغطية الأسلحة: كل فئة في كل ماتش، وكل سلاح على مدى الماتشات ============
   طلب علي: «ساحة ببجي بالضبط وفيها كل الأسلحة». قبل كده KIND_TABLE كان فيه ٢٠ سلاح بالاسم،
   والساحة كانت بتطلّع ٤ بس (P92 وP1911 وUZI وS686). الحل: «كوتش» دوّار لكل فئة —
   كل ماتش بياخد الدور الجاي من كل فئة (مفيش تكرار قبل ما الفئة تخلص)، فكل سلاح بيظهر.
   كل سلاح بيتحط جنبه ذخيرته الصحيحة. القوالب العامة (rifle/smg/...) والقنبلة بره التوزيع. */
const WEAPON_TEMPLATES = { rifle: 1, smg: 1, shotgun: 1, sniper: 1, pistol: 1, lmg: 1, grenade: 1 };
export const COVER_PER_MATCH = { pistol: 2, smg: 2, ar: 3, shotgun: 2, sniper: 3, lmg: 1, melee: 1 };
export function lootableWeapons() {
  const by = {};
  for (const id of Object.keys(WEAPONS)) {
    if (WEAPON_TEMPLATES[id]) continue;
    const w = WEAPONS[id];
    const cat = w.cat || (SPEC && SPEC[id] && SPEC[id].category_en) || (id === 'knife' ? 'melee' : null);
    if (!cat || cat === 'throwable') continue;
    (by[cat] = by[cat] || []).push(id);
  }
  return by;
}
const DECK = {};   // cat -> { q: [ids] } دوّار بين الماتشات
function drawWeapons(rnd) {
  const by = lootableWeapons(), out = [];
  for (const cat of Object.keys(COVER_PER_MATCH)) {
    const all = by[cat] || [];
    if (!all.length) continue;
    const d = DECK[cat] || (DECK[cat] = { q: [] });
    for (let i = 0; i < COVER_PER_MATCH[cat]; i++) {
      if (!d.q.length) {                      // لفّة جديدة: كل السلاح تاني مخلوط
        d.q = all.slice();
        for (let k = d.q.length - 1; k > 0; k--) { const j2 = Math.floor(rnd() * (k + 1)); const t = d.q[k]; d.q[k] = d.q[j2]; d.q[j2] = t; }
      }
      out.push(d.q.pop());
    }
  }
  return out;
}
export function resetWeaponDeck() { for (const k of Object.keys(DECK)) delete DECK[k]; }
export function ammoStackFor(id) {
  const w = WEAPONS[id] || {};
  if (!w.ammo) return null;
  const st = (AMMO[w.ammo] && AMMO[w.ammo].stack) || 60;
  return { id: w.ammo, n: Math.max(10, Math.min(st, Math.round((w.mag || 10) * 3))) };
}
// عنصر + ذخيرته جنبه. بيرجّع عدد العناصر اللي اتحطت.
function dropWithAmmo(kind, id, x, z, opts) {
  let made = 0;
  const it = addWorld(kind, id, x, z, opts);
  if (it) made++;
  if (kind === 'weapon') {
    const am = ammoStackFor(id);
    if (am) { const a2 = addWorld('ammo', am.id, x + 0.45, z + 0.2, { tier: (opts && opts.tier) || 'common', n: am.n, y: opts && opts.y }); if (a2) { a2.companion = true; made++; } }
  }
  return made;
}
// نقط إضافية محسوبة: حلقة حوالين كل مبنى + حلقة حوالين كل نقطة لوت (من غير ما نلمس الـJSON)
function coverSpots(j, count, rnd) {
  const spots = [];
  const blds = (j.buildings || []).filter(b => b && b.position);
  for (const b of blds) {
    const hw = (b.size ? b.size[0] : 6) / 2, hd = (b.size ? b.size[2] : 6) / 2;
    const rr = Math.max(hw, hd) + 2.2, n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.6;
      spots.push([b.position[0] + Math.cos(a) * rr, b.position[2] + Math.sin(a) * rr]);
    }
  }
  for (const lp of j.loot_points || []) {
    if (!lp || !lp.position) continue;
    const a = rnd() * Math.PI * 2;
    spots.push([lp.position[0] + Math.cos(a) * 3.2, lp.position[2] + Math.sin(a) * 3.2]);
  }
  for (let k = spots.length - 1; k > 0; k--) { const j2 = Math.floor(rnd() * (k + 1)); const t = spots[k]; spots[k] = spots[j2]; spots[j2] = t; }
  return spots.slice(0, count);
}
function coveragePass(j, rnd) {
  const picks = drawWeapons(rnd);
  const loot0 = S.loot || (S.ctx && S.ctx.loot), n0 = loot0 ? loot0.length : 0;
  const spots = coverSpots(j, picks.length, rnd);
  let made = 0;
  for (let i = 0; i < picks.length && i < spots.length; i++) {
    made += dropWithAmmo('weapon', picks[i], spots[i][0], spots[i][1], { tier: 'rare' });
  }
  if (loot0) for (let q = n0; q < loot0.length; q++) loot0[q].cover = true;   // علامة: لوت التغطية مش جزء من ميزانية البيوت
  return { made, picks, placed: Math.min(picks.length, spots.length) };
}

export function spawnMapLoot(j, rnd, opt) {
  rnd = rnd || Math.random;
  if (j && !(opt && opt.derived)) S.lastMap = j;   // بنحفظ الأصل مش النسخة المصغّرة
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot) return 0;
  const used = {};
  for (const it of loot.slice()) removeWorld(it);
  let made = 0;
  for (const lp of j.loot_points || []) {
    const tier = lp.tier || 'common';
    const x = lp.position[0], z = lp.position[2];
    const near = nearestBuilding(j, x, z);
    const bk = near.d < 14 ? buildingKind(near.b) : 'open';
    const isBox = (lp.kind === 'crate') || rnd() < 0.25;
    if (isBox) {
      const count = 2 + (rnd() < 0.4 ? 1 : 0);
      // الصندوق نفسه بيتاخد بالزرار ويفتح (135) — هنا بنحط محتواه على الأرض حواليه بمسافات مرتبة
      const bx = addWorld('box', 'box', x, z, { tier });
      if (bx) { bx.items = []; made++; }
      for (let i = 0; i < count; i++) {
        const r = rollWithCap(bk, tier, rnd, used);
        const [ox, oz] = ring(i, count, 0.85);
        const it = addWorld(r.kind, r.id, x + ox, z + oz, { tier, n: r.n, box: bx });
        if (it && bx) bx.items.push(it);
        made++;
        if (r.kind === 'weapon') { const am = ammoStackFor(r.id); const a2 = am && addWorld('ammo', am.id, x + ox + 0.4, z + oz + 0.15, { tier, n: am.n }); if (a2) { a2.companion = true; made++; } }
      }
    } else {
      const r = rollWithCap(bk, tier, rnd, used);
      made += dropWithAmmo(r.kind, r.id, x, z, { tier, n: r.n });
    }
  }
  /* ٧٦٠ (طلب علي): البيوت كانت فاضية — ٩١ من ٩٨ نقطة لوت في falcon برة المباني.
     بنحط ٢-٤ عناصر جوّه كل بيت، جوه مساحة البيت مع هامش من الحيطة. */
  /* ٧٦٠: الأوض الحقيقية اللي اللاعب بيدخلها بتيجي من interiors.js (window.__FLOORS)
     مش من JSON — بعض المباني في الـJSON بتفضل صندوق مقفول، واللوت جواها يبقى مدفون.
     الأرضيات دي إحداثيات عالم بعد التصغير، فمفيش أي تحويل مطلوب. */
  let inside = 0;
  const walkFloors = [];
  try {
    const F = (typeof window !== 'undefined' && window.__FLOORS) || [];
    for (const f of F) {
      if (!f || !(f.w > 3) || !(f.d > 3)) continue;
      if ((f.y || 0) > 0.6) continue;                    // الأرضي بس — مش سلالم ولا سطح
      walkFloors.push(f);
    }
  } catch (e) {}
  S.dbg = { floors: walkFloors.length, buildings: (j.buildings || []).length, at: (typeof performance !== 'undefined' ? Math.round(performance.now()) : 0) };
  if (walkFloors.length) {
    const budget = Math.min(CFG.interiorMax, walkFloors.length * 4);
    const base = Math.floor(budget / walkFloors.length);
    const kx = walkFloors.length ? (budget - base * walkFloors.length) / walkFloors.length : 0;
    for (let fi = 0; fi < walkFloors.length; fi++) {
      const f = walkFloors[fi];
      const bonus = (Math.floor((fi + 1) * kx) > Math.floor(fi * kx)) ? 1 : 0;
      const n = Math.max(2, Math.min(4, base + bonus));
      const hw = f.w / 2 - 0.7, hd = f.d / 2 - 0.7;
      const rot = f.r || 0, cr = Math.cos(rot), sr = Math.sin(rot);
      for (let i = 0; i < n; i++) {
        const lx = (rnd() * 2 - 1) * hw, lz = (rnd() * 2 - 1) * hd;
        const x2 = f.x + lx * cr - lz * sr;
        const z2 = f.z + lx * sr + lz * cr;
        const r2 = rollWithCap('house', 'common', rnd, used);
        const n0 = loot.length;
        made += dropWithAmmo(r2.kind, r2.id, x2, z2, { tier: 'common', n: r2.n, y: (f.y || 0) + 0.02 });
        for (let q = n0; q < loot.length; q++) loot[q].indoor = true;
        inside++;
      }
    }
  }
  const blds = walkFloors.length ? [] : (Array.isArray(j.buildings) ? j.buildings : []).filter((bd) =>
    bd && bd.position && bd.size && (bd.size[0] / 2 - 0.9) > 0.8 && (bd.size[2] / 2 - 0.9) > 0.8);
  /* الميزانية بتتوزّع على كل البيوت — مش أول ٤٢٠ بيت والبواقي فاضية (٧٦٠) */
  const budget = Math.min(CFG.interiorMax, blds.length * 4);
  const base = blds.length ? Math.floor(budget / blds.length) : 0;
  const extra = blds.length ? budget - base * blds.length : 0;
  const kx = blds.length ? extra / blds.length : 0;
  for (let bi = 0; bi < blds.length; bi++) {
    const bd = blds[bi];
    const w = bd.size[0] / 2 - 0.9, d = bd.size[2] / 2 - 0.9;
    const bonus = (Math.floor((bi + 1) * kx) > Math.floor(bi * kx)) ? 1 : 0;
    const n = Math.max(2, Math.min(4, base + bonus));   // ٢-٤ في كل بيت
    const bk2 = buildingKind(bd);
    const rot = (bd.rotation_y || 0) * Math.PI / 180;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) {
      const lx = (rnd() * 2 - 1) * w, lz = (rnd() * 2 - 1) * d;
      const x2 = bd.position[0] + lx * cr - lz * sr;
      const z2 = bd.position[2] + lx * sr + lz * cr;
      const r2 = rollWithCap(bk2, 'common', rnd, used);
      const n0 = loot.length;
      made += dropWithAmmo(r2.kind, r2.id, x2, z2, { tier: 'common', n: r2.n, y: (bd.position[1] || 0) + 0.02 });
      for (let q = n0; q < loot.length; q++) loot[q].indoor = true;
      inside++;
    }
  }
  try { const cv = coveragePass(j, rnd); made += cv.made; S.cover = cv.picks; } catch (e) { S.coverErr = String(e && e.stack || e); }
  return made;
}

export function worldLoot() { return S.loot || (S.ctx && S.ctx.loot) || []; }

export function removeWorld(it) {
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot) return;
  const i = loot.indexOf(it);
  if (i >= 0) loot.splice(i, 1);
  if (it.m && it.m.parent) it.m.parent.remove(it.m);
  if (it.label) { try { it.label.material.map.dispose(); it.label.material.dispose(); } catch (e) {} }
}

/* ============================ شنطة الموت ============================ */
// لما بوت يموت: اللوت بيقع في شنطة مكانه (137، 767)، واللاعب بياخد الكل بزرار (138)
export function deathBag(bot) {
  const x = bot.m ? bot.m.position.x : 0, z = bot.m ? bot.m.position.z : 0;
  const tier = (bot.level | 0) >= 2 ? 'rare' : 'common';
  const rnd = Math.random;
  const items = [];
  const lvl = clamp((bot.level | 0) + 1, 1, 3);
  items.push({ kind: 'ammo', id: '5.56', n: 30 + 10 * (bot.level | 0) });
  items.push({ kind: 'med', id: rnd() < 0.5 ? 'bandage' : 'firstaid', n: 1 });
  if (rnd() < 0.75) items.push({ kind: 'vest', id: 'vest' + lvl, n: 1 });
  if (rnd() < 0.6) items.push({ kind: 'helmet', id: 'helmet' + lvl, n: 1 });
  if (bot.wid) items.push({ kind: 'weapon', id: bot.wid, n: 1 });
  const bag = addWorld('bag', 'bag', x, z, { tier, bag: items });
  if (bag) {
    bag.bagItems = items;
    INV.stats.bags = (INV.stats.bags || 0) + 1;
  }
  return bag;
}

/* ============================ صندوق الرعاية ============================ */
export const DROP_WEAPONS = ['awm', 'mk14', 'groza', 'm249', 'm762', 'm24', 'm416'];
export const DROP_GEAR = ['vest3', 'helmet3', 'ghillie', 'repairkit', 'emt', 'adrenaline', 'medkit', 'tacticalpack'];

// بينزّل صندوق من طيارة: بينزل بالبراشوت وبياخد وقت، وممكن يقع على سطح أو بره الحدود (721، 723، 734، 740)
export function airdropAt(x, z, opts) {
  opts = opts || {};
  const y0 = opts.y0 != null ? opts.y0 : 120;
  const bag = addWorld('drop', 'drop', x, z, { tier: 'epic', y: y0 });
  if (!bag) return null;
  bag.falling = true;
  bag.y = y0;
  bag.vy = -7.5;
  bag.smoke = null;
  bag.opened = false;
  bag.contents = makeDropContents();
  INV.stats.drops++;
  return bag;
}
// 720: صندوق علاج قبل آخر دايرة — علاج بس، ومضمون
export function makeMedDropContents(rnd) {
  return [
    { kind: 'med', id: 'medkit', n: 1 },
    { kind: 'med', id: 'firstaid', n: 2 },
    { kind: 'med', id: 'bandage', n: 6 },
    { kind: 'boost', id: 'adrenaline', n: 1 },
  ];
}

// 733: الفلير الأزرق بيجيب مدرعة
export function makeArmorDropContents(rnd) {
  rnd = rnd || Math.random;
  const out = [{ kind: 'vest', id: 'vest3', n: 1 }, { kind: 'helmet', id: 'helmet3', n: 1 }];
  if (rnd() < 0.5) out.push({ kind: 'ballistic', id: 'ballistic', n: 1 });
  else out.push({ kind: 'med', id: 'medkit', n: 1 });
  return out;
}

export function makeDropContents(rnd) {
  rnd = rnd || Math.random;
  const w = DROP_WEAPONS[Math.floor(rnd() * DROP_WEAPONS.length)];
  const out = [{ kind: 'weapon', id: w, n: 1 }];
  out.push({ kind: 'ammo', id: (WEAPONS[w] || {}).ammo || '5.56', n: 60 });
  out.push({ kind: 'vest', id: 'vest3', n: 1 });
  out.push({ kind: 'helmet', id: 'helmet3', n: 1 });
  const extra = DROP_GEAR[Math.floor(rnd() * DROP_GEAR.length)];
  const d = ITEMS[extra];
  out.push({ kind: d.kind === 'gear' ? 'gear' : d.kind, id: extra, n: 1 });
  return out;
}

// اختيار مكان النزول: ممكن يقع على سطح مبنى أو بره الحدود (734)
export function dropSpot(j, rnd) {
  rnd = rnd || Math.random;
  const half = ((j.bounds && j.bounds.max && j.bounds.max[0]) || 120) * 0.92;
  let x = (rnd() * 2 - 1) * half, z = (rnd() * 2 - 1) * half;
  let y = 0;
  const r = rnd();
  if (r < 0.22) {
    // على سطح مبنى
    const b = (j.buildings || [])[Math.floor(rnd() * (j.buildings || []).length)];
    if (b) { x = b.position[0]; z = b.position[2]; y = (b.position[1] || 0) + (b.size ? b.size[1] : 0); }
  } else if (r < 0.28) {
    // بره الحدود (بيضيع)
    x *= 1.25; z *= 1.25;
  }
  return { x, z, y };
}

/* ============================ الالتقاط ============================ */
function usedAmmo() {
  const out = {};
  try {
    const W = S.ctx && S.ctx.W;
    for (const id of (W && W.slots) || []) { const w = WEAPONS[id]; if (w && w.ammo) out[w.ammo] = 1; }
    if (W && W.id) { const w = WEAPONS[W.id]; if (w && w.ammo) out[w.ammo] = 1; }
  } catch (e) {}
  return out;
}

function autoWanted(it) {
  if (it.kind === 'ammo') {
    if (!AUTO.ammo) return false;
    if (AUTO_USED_AMMO_ONLY.on) { const u = usedAmmo(); if (!u[it.id] && Object.keys(u).length) return false; }
    return true;
  }
  if (it.kind === 'med') return AUTO.med;
  if (it.kind === 'boost') return AUTO.boost;
  if (it.kind === 'gear') return AUTO.gear;
  if (it.kind === 'helmet' || it.kind === 'vest' || it.kind === 'backpack' || it.kind === 'pan' || it.kind === 'ghillie') return AUTO.armor;
  return false;
}

// بترجع نص مختصر للتوست أو ''
export function takeWorld(it) {
  if (!it) return '';
  if (it.kind === 'box') return '';
  if (it.kind === 'bag') return openBag(it);
  if (it.kind === 'drop') return openDrop(it);
  if (it.kind === 'weapon') {
    let ok = false;
    try {
      const wm = get('weapons');
      if (wm && wm.takeWeapon) { wm.takeWeapon(it.id); ok = true; }
      else if (S.ctx && S.ctx.takeWeapon) { S.ctx.takeWeapon(it.id); ok = true; }
    } catch (e) {}
    if (!ok) return '';
    removeWorld(it);
    return (WEAPONS[it.id] || {}).ar || it.id;
  }
  const def = ITEMS[it.id];
  if (!def) return '';
  let added = 0;
  if (def.kind === 'helmet' || def.kind === 'vest') added = addItem(it.id, 1, { dur: it.dur });
  else added = addItem(it.id, it.n || 1);
  if (!added) { toast('الشنطة مليانة'); return ''; }
  removeWorld(it);
  return itemLabel(it);
}

// الالتقاط التلقائي: الذخيرة والعلاج بياخدوا لوحدهم (131)
export function autoPickup(now) {
  const ctx = S.ctx; if (!ctx || !ctx.P || ctx.P.dead) return 0;
  const loot = S.loot || ctx.loot; if (!loot) return 0;
  const r2 = CFG.pickupRadius * CFG.pickupRadius;
  let n = 0;
  for (const it of loot.slice()) {
    if (it.kind === 'box' || it.kind === 'bag' || it.kind === 'drop') continue;
    if (!autoWanted(it)) continue;
    const dx = it.m.position.x - ctx.P.x, dz = it.m.position.z - ctx.P.z;
    if (dx * dx + dz * dz > r2) continue;
    if (takeWorld(it)) n++;
  }
  return n;
}

// زرار «استخدم/التقط»: بياخد اللي حواليك (132)
export function pickupNearby() {
  const ctx = S.ctx; if (!ctx || !ctx.P) return 0;
  const loot = S.loot || ctx.loot; if (!loot) return 0;
  const r2 = CFG.panelRadius * CFG.panelRadius;
  let n = 0;
  for (const it of loot.slice()) {
    if (it.kind === 'box' || it.kind === 'bag' || it.kind === 'drop') continue;
    if (it.kind === 'weapon') continue;
    const dx = it.m.position.x - ctx.P.x, dz = it.m.position.z - ctx.P.z;
    if (dx * dx + dz * dz > r2) continue;
    if (takeWorld(it)) n++;
  }
  return n;
}

/* محتوى أي حاوية: صندوق الخريطة بيحط عناصره في items، والشنطة والإنزال في bagItems/bag.
   كنا بنقرا التانيين بس، فصندوق الخريطة كان بيفتح فاضي ومفيش حاجة بتتسحب منه
   (اتقاس في تشغيل حقيقي: الصندوق فيه ٣ عناصر، takeBagItem رجّع ٠ والعدد ما نقصش). */
function bagList(it) {
  if (!it) return [];
  if (Array.isArray(it.items) && it.items.length) return it.items;
  if (Array.isArray(it.bagItems)) return it.bagItems;
  if (Array.isArray(it.bag)) return it.bag;
  return [];
}

/* ---- فتح الصندوق/الشنطة: قايمة بالاسم، وتاخد اللي محتاجه (138، 766) ---- */
export function openBag(it) {
  if (!it) return '';
  const list = bagList(it);
  if (!list.length) return '';
  it.open = true;
  UI.bag = it;
  // لافتة العنصر في العالم بتتشال وانت جوّه اللوحة — كانت بتطلع «شنطة» ضخمة ورا القايمة
  hideWorldLabel(it);
  renderBag();
  return 'شنطة';
}
export function openDrop(it) {
  if (!it) return '';
  if (it.falling) return '';
  it.open = true;
  UI.bag = it;
  renderBag();
  return 'صندوق الرعاية';
}
export function takeAllBag() {
  const it = UI.bag; if (!it) return 0;
  const list = bagList(it);
  let n = 0;
  // «خد الكل» مابيمسحش حاجة ما دخلتش: السعة/الوزن بيمنعوا، والباقي يفضل في الشنطة
  for (const r of list.slice()) {
    const want = r.n || 1;
    if (r.kind === 'weapon') {
      let ok = false;
      try { const wm = get('weapons'); if (wm && wm.takeWeapon) { wm.takeWeapon(r.id); ok = true; } } catch (e) { ok = false; }
      if (!ok) continue;
      n++;
    } else {
      const def = ITEMS[r.id];
      if (!def) continue;
      const got = addItem(r.id, want, { dur: r.dur });
      if (got < 1) continue;
      n++;
      if (got < want) { r.n = want - got; continue; }
    }
    const i = list.indexOf(r); if (i >= 0) list.splice(i, 1);
  }
  if (!list.length) { removeWorld(it); UI.bag = null; }
  renderBag();
  return n;
}
export function takeBagItem(idx) {
  const it = UI.bag; if (!it) return 0;
  const list = bagList(it);
  const r = list[idx]; if (!r) return 0;
  const want = r.n || 1;
  if (r.kind === 'weapon') {
    // لو وحدة الأسلحة مش موجودة، السلاح يفضل في الشنطة بدل ما يضيع في السكوت
    let ok = false;
    try { const wm = get('weapons'); if (wm && wm.takeWeapon) { wm.takeWeapon(r.id); ok = true; } } catch (e) { ok = false; }
    if (!ok) { toast('مش قادر آخد السلاح'); return 0; }
  } else {
    // addItem ممكن تاخد جزء بس (سعة/وزن) — الباقي يفضل في الشنطة
    const got = addItem(r.id, want, { dur: r.dur });
    if (got < 1) { toast('الشنطة مليانة'); return 0; }
    if (got < want) { r.n = want - got; toast('مساحة على قد ' + AD(got)); renderBag(); return got; }
  }
  list.splice(idx, 1);
  if (!list.length) { removeWorld(it); UI.bag = null; }
  renderBag();
  return 1;
}

/* ============================ الواجهة ============================ */
const CSS = `
#li-root{position:fixed;inset:0;pointer-events:none;z-index:7;direction:rtl;
  font-family:'Cairo',system-ui,-apple-system,sans-serif;color:#fff}
#li-root *{box-sizing:border-box}
/* قائمة الغنيمة القريبة: جنب شمال فوق شريط الصحة — مش في النص.
   كانت left:50% + translateX(-50%) فوق جسم اللاعب مباشرة وبتحجب الرؤية في وضع التصويب.
   العرض ≤42vw/170px عشان مركزها يفضل بعيد عن مركز الشاشة >25% من العرض. */
#li-near{position:absolute;left:calc(4vmin + 22vw);bottom:9vmin;transform:none;width:min(52vw,200px);display:none}
/* ٧٦٠ (استعجال علي): القايمة كانت على العصا تحت شمال وبتغطيها. العصا دايرة ١٩.٧vw
   على 4vmin من الشمال، فبنقعد القايمة على يمينها (نفس الصف بس بره الدايرة) — مش فوقها. */
#li-near .row{display:flex;align-items:center;justify-content:space-between;gap:8px;
  background:#0b0b0bd9;border:1px solid #ffffff33;border-radius:12px;padding:8px 12px;margin-bottom:5px;font-size:14px;
  pointer-events:auto}
#li-near .row .l{display:flex;align-items:center;gap:7px;min-width:0}
#li-near .q{font-style:normal;opacity:.75;font-size:12px}
#li-near .row .l span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#li-near .row b{font-weight:600;opacity:.6;font-size:12px}
#li-near .dot{width:9px;height:9px;border-radius:3px;flex:0 0 auto}
/* العمود الأيمن محجوز: أزرار الحركة في hud.js:53-54 بتقعد من 34vmin لـ 78vmin فوق الأرض،
   والقنبلة عند 38% (grenades.js:376) — فزرايري فوق العمود في الطولي وتحته في العرضي. */
#li-btn{position:absolute;right:3vmin;bottom:calc(78vmin + 2vmin);width:12vmin;height:12vmin;border-radius:15px;
  background:#0b0b0bd9;border:1px solid #ffffff38;color:#fff;font-size:22px;pointer-events:auto;
  display:flex;align-items:center;justify-content:center}
#li-btn .cap{position:absolute;bottom:2px;right:4px;font-size:9.5px;opacity:.75}
#li-inv{position:absolute;right:6px;top:9%;bottom:7%;width:min(86vw,352px);display:none;flex-direction:column;
  background:#080a0ee8;border:1px solid #ffffff26;border-radius:16px;padding:10px;pointer-events:auto;overflow:hidden}
#li-inv.on{display:flex}
#li-inv h4{margin:0 0 6px;font-size:14px;font-weight:700;opacity:.85;display:flex;justify-content:space-between;align-items:center}
#li-inv h4 .x{background:#ffffff14;border:1px solid #ffffff2b;border-radius:9px;padding:3px 9px;font-size:12px;color:#fff}
#li-cap{height:7px;border-radius:4px;background:#ffffff1f;overflow:hidden;margin-bottom:8px}
#li-cap i{display:block;height:100%;background:linear-gradient(90deg,#d8b45a,#f0d68c)}
#li-wt{font-size:10.5px;opacity:.8;margin:-4px 0 8px;text-align:right}
#li-wt.over{color:#ff6b6b;opacity:1}
#li-eqt{display:none;font-size:10.5px;margin-bottom:8px;text-align:right}
#li-eqt.on{display:block}
#li-eqt .b{height:5px;border-radius:3px;background:#ffffff22;overflow:hidden;margin-top:3px}
#li-eqt .b i{display:block;height:100%;background:#7fc7ff}
#li-bag .need{font-size:11px;color:#f0d68c;margin:0 0 6px;text-align:right}
#li-bag .row .team{font-size:10px;color:#8fd18f;text-decoration:none;margin-inline-start:6px;white-space:nowrap}
#li-eq{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px;min-width:0}
#li-eq .e{background:#ffffff0d;border:1px solid #ffffff1c;border-radius:10px;padding:5px 7px;font-size:11.5px;min-height:34px;min-width:0;overflow:hidden}
#li-eq .e b{display:block;font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#li-eq .e s{text-decoration:none;opacity:.65;font-size:10.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#li-eq .e .bar{height:4px;background:#ffffff22;border-radius:3px;margin-top:3px;overflow:hidden}
#li-eq .e .bar i{display:block;height:100%;background:#69c56f}
#li-eq .e.broken .bar i{background:#e05252}
#li-slots{flex:1 1 auto;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:start;padding-bottom:6px}
#li-slots .s{background:#ffffff0d;border:1px solid #ffffff1c;border-radius:10px;padding:6px 8px;font-size:12px;min-width:0;
  display:flex;justify-content:space-between;align-items:center;gap:6px;min-height:38px}
#li-slots .s.empty{opacity:.35;border-style:dashed}
#li-slots .s .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#li-slots .s .u{background:#d8b45a;color:#151a22;border:0;border-radius:8px;padding:2px 7px;font-size:11.5px;font-weight:800}
#li-slots .s.over{border-color:#d8b45a;background:#d8b45a26}
#li-boost{position:absolute;left:14px;bottom:60px;width:120px;display:none}
#li-boost .b{height:6px;border-radius:4px;background:#ffffff26;overflow:hidden}
#li-boost .b i{display:block;height:100%;background:linear-gradient(90deg,#4fc3f7,#8ee6ff)}
#li-heal{position:absolute;left:50%;bottom:180px;transform:translateX(-50%);width:170px;display:none;text-align:center;font-size:12px}
#li-heal .b{height:7px;border-radius:4px;background:#ffffff26;overflow:hidden;margin-top:4px}
#li-heal .b i{display:block;height:100%;background:#69c56f}
#li-filter{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}
#li-filter button{font:600 11px/1 inherit;padding:6px 8px;border-radius:8px;border:1px solid #ffffff26;background:#ffffff10;color:#cfd8e3}
#li-filter button.on{background:#3d7fe0;border-color:#6fb1ff;color:#fff}
#li-armor{position:absolute;left:3vmin;bottom:calc(1.4vmin + 3.2vmin + 7px);width:36vmin;display:none;font:600 10px/1 inherit;color:#dfe7f2}
#li-armor span{display:block;margin-bottom:3px;text-shadow:0 1px 2px #000}
#li-armor .b{height:3.2vmin;border-radius:6px;background:#00000077;overflow:hidden}
html.lefty #li-armor{left:auto;right:3vmin}
#li-armor .b i{display:block;height:100%;width:0%;background:linear-gradient(90deg,#6fb1ff,#3d7fe0)}
#li-armor.on{display:block}
#li-bag{position:absolute;left:50%;top:20%;transform:translateX(-50%);width:min(70vw,330px);display:none;
  background:#080a0ef2;border:1px solid #ffffff2b;border-radius:14px;padding:10px;pointer-events:auto}
#li-bag h5{margin:0 0 7px;font-size:14px}
#li-bag .row{display:flex;justify-content:space-between;gap:8px;background:#ffffff0d;border:1px solid #ffffff1c;
  border-radius:10px;padding:7px 10px;margin-bottom:5px;font-size:13px}
#li-bag .l{display:flex;align-items:baseline;gap:6px;min-width:0;flex-wrap:wrap}
#li-bag .over,#li-near .over{color:#e8b45a;font-style:normal;font-size:11px;opacity:.95;text-decoration:none}
#li-bag .l .over{flex-basis:100%;line-height:1.3}
#li-bag .row.over{opacity:.55;border-color:#e8b45a33}
#li-bag .row.dis b{color:#7d8592;font-weight:700}
#li-bag .all.dis{background:#ffffff12;border:1px solid #ffffff1f;color:#7d8592}
#li-bag i,#li-near i{text-decoration:none}
#li-bag .q{font-style:normal;opacity:.8;font-size:12px}
#li-bag .all{width:100%;min-height:40px;border:0;border-radius:11px;background:linear-gradient(180deg,#f0d68c,#d8b45a);
  color:#151a22;font-weight:800;font-family:inherit;font-size:14px}
#li-med{position:absolute;right:3vmin;bottom:calc(78vmin + 15vmin);width:12vmin;height:12vmin;border-radius:15px;background:#0b0b0bd9;
  border:1px solid #ffffff38;color:#fff;pointer-events:auto;touch-action:none;user-select:none;
  display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;gap:1px}
#li-med span{font-size:20px;font-weight:800;line-height:1}
#li-med .cap{font-size:9.5px;opacity:.8;font-weight:400;font-style:normal;line-height:1}
#li-med.act,#ph-aux .ab.ab-reg.act{border-color:#f0d68c;background:#2a2410e6}
/* في العرضي العمود بياخد 34..78vmin من ارتفاع قصير، فمفيش مكان فوقه — ننزل تحته */
@media (orientation:landscape){
  #li-btn{bottom:2vmin}
  #li-med{bottom:15vmin}
}
#li-wheel{position:fixed;left:31%;top:62%;width:108px;height:108px;margin:-54px 0 0 -54px;display:none;pointer-events:none;z-index:30}
#li-wheel.on{display:block}
#li-wheel .bd{position:fixed;inset:0;pointer-events:auto;background:#0000004d}
#li-wheel .hub{position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;
  /* مطوي: بدون دايرة خالص — الدايرة الفاضية كانت بتبان زي خرم في الشاشة */
  background:none;border:0;box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:2px;text-align:center;font-size:11px;padding:6px}
#li-wheel .hub b{font-size:12px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000c;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#li-wheel .hub i{font-style:normal;font-size:9.5px;color:#e9e2cf;text-shadow:0 1px 2px #000b;line-height:1.25}
#li-wheel .sl{position:absolute;transform:translate(-50%,-50%);min-width:66px;padding:5px 8px;border-radius:12px;pointer-events:auto;
  background:rgba(17,21,27,.94);border:1px solid #ffffff33;text-align:center;white-space:nowrap;font-size:11.5px;color:#fff}
#li-wheel .sl b{display:block;font-size:12px;font-weight:800}
#li-wheel .sl i{font-style:normal;font-size:10px;opacity:.7}
#li-wheel .sl.on{border-color:#f0d68c;background:#3b3012f5;box-shadow:0 0 0 2px #f0d68c33}
#li-wheel .sl.no{opacity:1;border-style:dashed;border-color:#ffffff40}
#li-wheel .sl.no b{color:#f2e2b6}
#li-wheel .sl.no i{opacity:1;color:#ffd27a;font-weight:700}
#li-wheel.sticky .sl,#li-wheel.sticky .hub{pointer-events:auto}

/* ---- حالتين: مطوية 108px (حرف واحد) / مفتوحة 175px (النص) ----
   قيد تصميمي: أي عجلة 7 سلوتات *مكتوبة* محتاجة >=165px (0.37*165=61px عن المركز،
   hub r=42، نص ارتفاع السلوت 22 → 61-22=39). النص هو اللي بيكبّرها مش التصميم.
   مطوية: 0.37*108=40px عن المركز، hub r=22، سلوت 28 (نصفه 14) → 40-14=26 > 22 مفيش تداخل. */
#li-wheel{width:108px;height:108px;margin:-54px 0 0 -54px;
  transition:width 160ms ease,height 160ms ease,margin 160ms ease}
#li-wheel.big{width:180px;height:180px;margin:-90px 0 0 -90px}
#li-wheel .hub{box-sizing:border-box;width:44px;height:44px;margin:-22px 0 0 -22px;
  transition:width 160ms ease,height 160ms ease,margin 160ms ease;padding:2px;gap:0}
#li-wheel.big .hub{box-sizing:border-box;width:84px;height:84px;margin:-42px 0 0 -42px;padding:6px;gap:2px;
  background:rgba(8,10,14,.55);border:1px solid #ffffff55;box-shadow:0 2px 10px #0006}
#li-wheel .hub b,#li-wheel .hub i{display:none}
#li-wheel.big .hub b{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#li-wheel.big .hub i{display:none}
/* السلوت دايرة مضغوطة: حرف + بادج الكمية. الاسم الكامل في الـhub مش في السلوت —
   مستطيل ٩٥px بسطرين كان بيخرم دايرة الـhub من الزوايا. */
#li-wheel .sl{box-sizing:border-box;width:34px;height:34px;min-width:0;padding:0;border-radius:50%;font-size:14px;font-weight:800;
  display:flex;align-items:center;justify-content:center;position:absolute;
  transition:width 160ms ease,height 160ms ease}
#li-wheel.big .sl{width:44px;height:44px;font-size:15px}
#li-wheel .sl .ic{display:block;line-height:1}
#li-wheel .sl b{display:none}
#li-wheel .sl i.q{display:block;position:absolute;right:-4px;bottom:-4px;min-width:16px;height:16px;line-height:16px;
  border-radius:8px;background:#0b0e13;border:1px solid #ffffff40;font-size:9.5px;font-style:normal;font-weight:700;
  text-align:center;padding:0 3px;color:#fff}
#li-wheel .sl.no .ic{color:#ffd27a}
#li-wheel .sl.no i.q{color:#ffd27a;border-color:#ffd27a66}
#li-dmg{position:absolute;inset:0;overflow:hidden}
#li-dmg .d{position:absolute;font-weight:800;font-size:15px;color:#ffd75e;text-shadow:0 1px 3px #000;
  animation:liUp .75s ease-out forwards}
#li-dmg .d.kill{color:#ff5a4d;font-size:17px}
@keyframes liUp{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-34px)}}
#li-hit{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;display:none}
#li-hit:before,#li-hit:after{content:'';position:absolute;background:#fff;box-shadow:0 0 3px #000}
#li-hit:before{left:0;right:0;top:10px;height:2px}
#li-hit:after{top:0;bottom:0;left:10px;width:2px}
#li-hit.kill:before,#li-hit.kill:after{background:#ff5a4d}
`;

const UI = { root: null, near: null, inv: null, slots: null, eq: null, cap: null, wt: null, eqt: null, bagEl: null, dmg: null, hit: null, bag: null, open: false, drag: null, nearKey: '' };

// لافتة عالم مخفية مؤقتاً — بترجع تظهر لما اللوحة تتقفل
const hiddenLabels = [];
function hideWorldLabel(it) {
  try {
    const sp = it && it.label;
    if (!sp) return;
    if (hiddenLabels.indexOf(sp) < 0) { hiddenLabels.push(sp); sp.visible = false; }
  } catch (e) {}
}
function restoreWorldLabels() {
  while (hiddenLabels.length) { const sp = hiddenLabels.pop(); try { sp.visible = true; } catch (e) {} }
}

function el(tag, cls, parent) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (parent) parent.appendChild(e);
  return e;
}

/* ===== ٧٦٠: الزراير على عمود hud.js الرسمي (registerAction) بدل إحداثيات خاصة بنا ===== */
const ICON_BAG = '<svg class="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 7.4V5.6a1.9 1.9 0 0 1 1.9-1.9h2.8a1.9 1.9 0 0 1 1.9 1.9v1.8"/><path d="M6.7 7.4h10.6a1.9 1.9 0 0 1 1.9 1.9v9a1.9 1.9 0 0 1-1.9 1.9H6.7a1.9 1.9 0 0 1-1.9-1.9v-9a1.9 1.9 0 0 1 1.9-1.9z"/><path d="M8.7 7.4v2.2M15.3 7.4v2.2"/><path d="M7.6 12.4h8.8"/><path d="M8.2 15.2h7.6v3.4H8.2z"/></svg>';
const ICON_MED = '<svg class="hud-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M10.4 5h3.2v5.4H19v3.2h-5.4V19h-3.2v-5.4H5v-3.2h5.4z"/></svg>';

// بيرجّع true لو الزراير اتنقلت لعمود الـHUD. أي بيلد مفيهوش registerAction بيفضل على الـCSS بتاعنا.
export function hookHudActions(reg) {
  if (!reg || typeof reg.registerAction !== 'function') return false;
  if (UI.hudReg === reg && UI.hudMed && UI.hudBag) return true;
  UI.hudReg = reg;
  if (UI.btn && UI.btn.style) {
    // نوقف شيم hud.js (هو بيدوّر على #li-btn ويحوّله بنفسه) — إحنا أولى بيه
    UI.btn.dataset.saqrShim = '1';
    UI.btn.style.visibility = 'hidden';
    UI.btn.style.pointerEvents = 'none';
  }
  UI.hudBag = reg.registerAction('inventory', ICON_BAG, () => { try { UI.btn.click(); } catch (e) {} }, 'aux');
  if (UI.med && UI.med.style) {
    UI.med.style.visibility = 'hidden';
    UI.med.style.pointerEvents = 'none';
  }
  UI.hudMed = reg.registerAction('med', ICON_MED, null, 'aux');
  wireMedGestures(UI.hudMed);      // عجلة الدوا بتتفتح بالسحب مش بالكليك
  placeAux(UI.hudBag); placeAux(UI.hudMed);
  return true;
}
/* ٧٦٠: registerAction المصدَّر من hud.js بيضيّع الوسيط الرابع (where) — hud.js:117
   بينادي _el.registerAction(id, icon, cb) بس، فالزر بينزل في عمود الحركة.
   لحد ما يتصلح عندهم، بننقل الزرار لصندوق aux بنفسنا (نفس اللي hud.js بيعمله بالشيم). */
function placeAux(btn) {
  if (!btn) return false;
  try {
    const box = auxBox();
    if (!box) return false;
    if (btn.parentElement !== box) box.appendChild(btn);
    return true;
  } catch (e) { return false; }
}
/* ٧٦٠: hud.js بيعمل #ph-aux عند الطلب بس (لما where='aux' بيوصل، والـwrapper بيرميه).
   فلو مش موجود بنعمله بنفس مقاسات hud ونحط فيه زرايرنا — بدل ما تنزل فوق «قفز» في عمود الحركة. */
function auxBox() {
  let box = document.querySelector('#ph-aux');
  if (box) return box;
  const ph = document.querySelector('#ph');
  if (!ph) return null;
  box = document.querySelector('#li-aux');
  if (!box) {
    box = document.createElement('div');
    box.id = 'li-aux';
    box.style.cssText = 'position:absolute;right:37.1vmin;top:61.2vmin;display:flex;flex-direction:column;gap:2.4vmin;align-items:flex-end;pointer-events:auto';
    if (!document.getElementById('li-aux-css')) {
      const st = document.createElement('style');
      st.id = 'li-aux-css';
      st.textContent = '#li-aux .ab.ab-reg{position:relative;right:auto;top:auto;width:11.6vmin;height:11.6vmin;font-size:0}';
      document.head.appendChild(st);
    }
    ph.appendChild(box);
  }
  return box;
}
function mountHudActions() {
  if (UI.hudMed && UI.hudBag) return true;
  try {
    import('../ui/hud.js').then(m => hookHudActions(m)).catch(() => {});
  } catch (e) {}
  return false;
}

function buildUI() {
  if (UI.root || typeof document === 'undefined' || !document.body) return UI.root;
  const st = document.createElement('style'); st.id = 'li-css'; st.textContent = CSS;
  document.head.appendChild(st);
  const root = el('div', '', document.body); root.id = 'li-root';
  UI.root = root;

  UI.near = el('div', '', root); UI.near.id = 'li-near';

  const btn = el('button', '', root); btn.id = 'li-btn'; btn.type = 'button';
  btn.innerHTML = ICO.bag + '<span class="cap"></span>';
  btn.addEventListener('click', e => { e.preventDefault(); toggleInv(); });
  UI.btn = btn;          // ٧٦٠: محتاجينه عشان نقلبه على عمود hud.js ونخفيه

  const inv = el('div', '', root); inv.id = 'li-inv';
  const h = el('h4', '', inv);
  h.innerHTML = '<span>الشنطة والعتاد</span>';
  const x = el('button', 'x', h); x.type = 'button'; x.textContent = ''; x.style.display='grid'; x.style.placeItems='center'; x.appendChild(xMark());
  x.addEventListener('click', e => { e.preventDefault(); toggleInv(false); });
  UI.cap = el('div', '', inv); UI.cap.id = 'li-cap'; UI.cap.innerHTML = '<i></i>';
  UI.wt = el('div', '', inv); UI.wt.id = 'li-wt';          // 145: الوزن
  UI.eqt = el('div', '', inv); UI.eqt.id = 'li-eqt';       // 779: وقت لبس الدرع
  UI.eqt.innerHTML = '<span></span><div class="b"><i></i></div>';
  UI.eq = el('div', '', inv); UI.eq.id = 'li-eq';
  UI.filter = el('div', '', inv); UI.filter.id = 'li-filter';
  UI.slots = el('div', '', inv); UI.slots.id = 'li-slots';
  UI.inv = inv;

  UI.armor = el('div', '', root); UI.armor.id = 'li-armor';
  UI.armor.innerHTML = '<span></span><div class="b"><i></i></div>';
  UI.bagEl = el('div', '', root); UI.bagEl.id = 'li-bag';
  UI.dmg = el('div', '', root); UI.dmg.id = 'li-dmg';
  UI.hit = el('div', '', root); UI.hit.id = 'li-hit';
  UI.boostEl = el('div', '', root); UI.boostEl.id = 'li-boost'; UI.boostEl.innerHTML = '<div class="b"><i></i></div>';
  UI.healEl = el('div', '', root); UI.healEl.id = 'li-heal';
  UI.healEl.innerHTML = '<div class="t"></div><div class="b"><i></i></div>';
  // 214: زرار الدوا وعجلة الأدوية
  UI.med = el('div', '', root); UI.med.id = 'li-med';
  UI.med.innerHTML = '<span>+</span><i class="cap">دوا</i>';
  UI.wheel = el('div', '', document.body); UI.wheel.id = 'li-wheel';   // ٧٦٠: طبقة فوق الـHUD — شريحة العجلة كانت بتغيب تحت عناصر hud
  wireMedButton();
  mountHudActions();
  return root;
}

function toast(msg) {
  try { const h = get('hud'); if (h && h.toast) return h.toast(msg); } catch (e) {}
  try { if (S.ctx && S.ctx.toast) S.ctx.toast(msg); } catch (e) {}
}

// 217: الشريط بيتحدّث كل فريم من غير DOM جديد
// 194: تنبيه لحظة ما الزميل يتسقط — بنقارن حالة الفريق باللي شفناه آخر مرة
let teamSeen = {};
export function teamDownedEvents(list, prev) {
  const out = [];
  for (const m of (list || [])) {
    if (!m || m.me || !m.name) continue;
    const was = prev && prev[m.name];
    const now = m.dead ? 'dead' : m.downed ? 'downed' : 'up';
    if (now === 'downed' && was !== 'downed' && was !== 'dead') out.push({ name: m.name, kind: 'downed' });
    if (now === 'dead' && was !== 'dead') out.push({ name: m.name, kind: 'dead' });
  }
  return out;
}
function watchTeamDowned() {
  try {
    const sq = get('squad');
    const st = sq && sq.state ? sq.state() : null;
    const list = (st && st.squad) || [];
    if (!list.length) return 0;
    const ev = teamDownedEvents(list, teamSeen);
    const next = {};
    for (const m of list) if (m && m.name) next[m.name] = m.dead ? 'dead' : m.downed ? 'downed' : 'up';
    teamSeen = next;
    for (const e of ev) toast(e.kind === 'downed' ? e.name + ' اتسقط — محتاج إحياء' : e.name + ' مات');
    return ev.length;
  } catch (e) { return 0; }
}

export function renderArmor() {
  const el2 = UI.armor; if (!el2) return 0;
  const v = INV.equip.vest;
  const show = !!(v && !v.broken);
  el2.classList.toggle('on', show);
  if (!show) return 0;
  const bar = el2.querySelector('.b i'), txt = el2.querySelector('span');
  if (bar) bar.style.width = Math.round(armorPct() * 100) + '%';
  if (txt) txt.textContent = armorText();
  return 1;
}

export function toggleInv(force) {
  buildUI(); if (!UI.inv) return false;
  UI.open = force == null ? !UI.open : !!force;
  UI.inv.classList.toggle('on', UI.open);
  if (UI.open) renderInv();
  return UI.open;
}

function eqCell(label, txt, pct, broken) {
  const d = document.createElement('div');
  d.className = 'e' + (broken ? ' broken' : '');
  d.innerHTML = '<b>' + label + '</b><s>' + txt + '</s>' +
    (pct != null ? '<div class="bar"><i style="width:' + Math.round(pct * 100) + '%"></i></div>' : '');
  return d;
}

export function renderInv() {
  if (!UI.inv || !UI.open) return;
  // 495: فلتر اللقط — كل زر بيفتح/يقفل نوع
  if (UI.filter) {
    UI.filter.innerHTML = '';
    for (const a of autoList()) {
      const b = el('button', a.on ? 'on' : '', UI.filter); b.type = 'button';
      b.textContent = a.ar;
      b.addEventListener('click', e => { e.preventDefault(); toggleAuto(a.kind); });
    }
  }
  const cap = capacity(), u = used();
  const bar = UI.cap.querySelector('i'); if (bar) bar.style.width = Math.min(100, (u / Math.max(1, cap)) * 100) + '%';
  UI.cap.title = u + '/' + cap;
  // 145: الوزن بالكيلو جنب الخانات
  if (UI.wt) {
    const w = weightUsed(), wc = weightCap();
    UI.wt.textContent = 'الوزن ' + w.toFixed(1) + ' من ' + wc + ' كجم';
    UI.wt.classList.toggle('over', w > wc + 0.001);
  }
  // 779: شريط وقت لبس الدرع
  if (UI.eqt) {
    const q = INV.equipTask;
    UI.eqt.classList.toggle('on', !!q);
    if (q) {
      const t = UI.eqt.querySelector('span'); if (t) t.textContent = (q.kind === 'vest' ? 'بيلبس السترة' : 'بيلبس الخوذة') + '…';
      const b = UI.eqt.querySelector('i'); if (b) b.style.width = Math.min(100, (q.t / q.dur) * 100) + '%';
    }
  }
  const eq = INV.equip;
  UI.eq.innerHTML = '';
  const helm = eq.helmet, vest = eq.vest;
  UI.eq.appendChild(eqCell('خوذة', helm ? ('مستوى ' + helm.lvl + ' · ' + Math.round(helm.dur) + '/' + helm.max) : 'مفيش', helm ? helm.dur / helm.max : null, helm && helm.broken));
  UI.eq.appendChild(eqCell('سترة', vest ? ('مستوى ' + vest.lvl + ' · ' + Math.round(vest.dur) + '/' + vest.max) : 'مفيش', vest ? vest.dur / vest.max : null, vest && vest.broken));
  UI.eq.appendChild(eqCell('شنطة', eq.backpack ? ('مستوى ' + eq.backpack + ' · ' + cap + ' خانة') : ('مفيش · ' + cap + ' خانة'), null, false));
  const extras = [];
  if (eq.pan) extras.push('طاسة');
  if (eq.ghillie) extras.push('تمويه');
  if (eq.ballistic) extras.push('درع بالستي');
  if (eq.tactical) extras.push('حزام تكتيكي');
  UI.eq.appendChild(eqCell('إضافات', extras.length ? extras.join(' · ') : 'مفيش', null, false));

  // الخانات مرتبة بالنوع (771): ذخيرة، علاج، طاقة، مرفقات/عتاد
  const order = { ammo: 0, med: 1, boost: 2, gear: 3 };
  const list = INV.slots.slice().sort((a, b) => {
    const A = ITEMS[a.id] || {}, B = ITEMS[b.id] || {};
    return (order[A.kind] != null ? order[A.kind] : 4) - (order[B.kind] != null ? order[B.kind] : 4);
  });
  UI.slots.innerHTML = '';
  for (let i = 0; i < cap; i++) {
    const s = list[i];
    const d = document.createElement('div');
    d.className = 's' + (s ? '' : ' empty');
    d.dataset.i = i;
    if (s) {
      const def = ITEMS[s.id] || { ar: s.id };
      const nm = el('div', 'n', d); nm.textContent = (def.ar || s.id) + ((s.n || 1) > 1 ? ' ×' + s.n : '');
      if ((s.n || 1) >= CFG.splitMin && def.kind === 'ammo') {
        // 765: تقسيم الذخيرة لخانتين
        const b = el('button', 'u', d); b.type = 'button'; b.textContent = 'قسّم';
        b.addEventListener('click', e => { e.preventDefault(); if (splitStack(INV.slots.indexOf(s))) renderInv(); });
      }
      if (def.kind === 'med' || def.kind === 'boost') {
        const b = el('button', 'u', d); b.type = 'button'; b.textContent = 'استخدم';
        b.addEventListener('click', e => { e.preventDefault(); startUse(s.id); });
      } else if (def.kind === 'gear' && def.repairs) {
        const b = el('button', 'u', d); b.type = 'button'; b.textContent = 'إصلاح';
        b.addEventListener('click', e => { e.preventDefault(); repairBoth(); });
      }
    }
    UI.slots.appendChild(d);
  }
}

export function repairBoth() {
  let n = 0;
  if (INV.equip.vest) n += repairArmor('vest');
  if (INV.equip.helmet) n += repairArmor('helmet');
  toast(n ? 'الدرع اتصلّح' : 'مفيش حاجة تتصلح');
  renderInv();
  return n;
}

export function startUse(id) {
  const dur = useItem(id, S.ctx && S.ctx.P ? S.ctx.P.hp : INV.hp);
  if (!dur) { toast('مينفعش تستخدمه دلوقتي'); return 0; }
  try { const a = get('audio'); } catch (e) {}
  try { import('../audio.js').then(m => m.play && m.play('ui/ui_click.ogg', { vol: .5 })).catch(() => {}); } catch (e) {}
  return dur;
}

/* ============================ 214: عجلة الأدوية ============================ */
// العجلة بتفتح بالضغط على زرار «دوا»: اسحب في أي اتجاه وسيب على الخانة.
// السحب مش ضغط، فاللاعب يقدر يختار وهو بيتحرك. ضغطة مطوّلة من غير سحب بتسيب العجلة مفتوحة للاختيار بالضغط.
export const WHEEL_MAX = 8;
const WHEEL_ORDER = ['bandage', 'firstaid', 'medkit', 'injection', 'energy', 'painkiller', 'adrenaline'];

export function wheelWhyNot(id) {
  const it = ITEMS[id];
  if (!it) return 'مش معروف';
  if (count(id) <= 0) return 'خلص';
  if (INV.heal) return 'بتتعالج دلوقتي';
  if (it.kind === 'med') {
    if (INV.hp >= 100) return 'صحتك مليانة';
    if (INV.hp >= (it.heal.cap || 100)) return 'صحتك فوق الحد';
  }
  if (it.kind === 'boost' && INV.boost >= 100) return 'الطاقة مليانة';
  return '';
}

// خانات العجلة: اللي معاك بس، العلاج الأول وبعده الطاقة
export function wheelSlots() {
  const out = [];
  for (const id of WHEEL_ORDER) {
    const it = ITEMS[id];
    if (!it || count(id) <= 0) continue;
    const why = wheelWhyNot(id);
    out.push({ id, name: it.ar, n: count(id), kind: it.kind, ok: !why, why });
    if (out.length >= WHEEL_MAX) break;
  }
  return out;
}

// اتجاه السحب: ٠ فوق وبعدها مع عقارب الساعة. قريب من المركز = إلغاء (-1)
export function wheelPick(dx, dy, n, minDist) {
  const md = minDist == null ? 16 : minDist;
  if (!n || n < 1) return -1;
  if (!(Math.hypot(dx, dy) >= md)) return -1;
  let a = Math.atan2(dx, -dy) * 180 / Math.PI;
  if (a < 0) a += 360;
  const step = 360 / n;
  return Math.floor(((a + step / 2) % 360) / step) % n;
}

const W = { open: false, slots: [], idx: -1, sticky: false, sx: 0, sy: 0, pid: null, longT: 0, slotEls: null, hub: null };

export function wheelState() {
  return { open: W.open, idx: W.idx, sticky: W.sticky, n: W.slots.length,
    id: (W.idx >= 0 && W.slots[W.idx]) ? W.slots[W.idx].id : '' };
}

export function wheelOpen(sticky) {
  buildUI();
  const slots = wheelSlots();
  if (!slots.length) { toast('مفيش دوا في الشنطة'); return 0; }
  W.open = true; W.sticky = !!sticky; W.slots = slots; W.idx = -1;
  renderWheel();
  return slots.length;
}

export function wheelClose() {
  W.open = false; W.idx = -1; W.sticky = false;
  if (UI.wheel) { UI.wheel.classList.remove('on', 'sticky'); UI.wheel.innerHTML = ''; }
  if (UI.med) UI.med.classList.remove('act');
  return true;
}

function wheelHighlight(idx) {
  W.idx = idx;
  if (W.slotEls) W.slotEls.forEach((d, i) => d.classList.toggle('on', i === idx));
  if (!W.hub) return;
  const s = idx >= 0 ? W.slots[idx] : null;
  W.hub.innerHTML = '';
  const b = el('b', '', W.hub);
  const i2 = el('i', '', W.hub);
  if (s) { b.textContent = s.name; i2.textContent = s.ok ? ('سيب = خد ×' + s.n) : (s.why || 'مينفعش'); }
  else { b.textContent = W.sticky ? 'اختار' : 'اسحب'; i2.textContent = W.sticky ? 'دوس على اللي عايزه' : 'وبره = إلغاء'; }
}

export function renderWheel() {
  if (!UI.wheel) return;
  const w = UI.wheel;
  w.innerHTML = '';
  w.classList.add('on', 'big');
  /* ٢ ثانية مفتوحة بالنص وبعدها ترجع مطوية — علي قال «مغطية الشاشة» */
  try { clearTimeout(W.bigT); } catch (e) {}
  W.bigT = setTimeout(() => { try { w.classList.remove('big'); } catch (e) {} }, 2000);
  w.classList.toggle('sticky', W.sticky);
  if (W.sticky) {
    // ضغطة بره العجلة بتقفلها
    const bd = el('div', 'bd', w);
    bd.addEventListener('pointerdown', e => { e.preventDefault(); wheelClose(); });
  }
  W.slotEls = [];
  const n = W.slots.length || 1;
  W.slots.forEach((s, i) => {
    const a = ((n === 1 ? 90 : i * 360 / n)) * Math.PI / 180;   // ٧٦٠: سلوت واحد على يمين المركز — فوق كان بيقع تحت بانر الدايرة
    const d = el('div', 'sl' + (s.ok ? '' : ' no'), w);
    /* ٣٩٪: على ١٨٠ = ٧٠px عن المركز (hub r=٤٢ + سلوت r=٢٣ = ٦٥ → فاصل ٥)
       وعلى ١٠٨ = ٤٢px (hub r=٢٢ + سلوت r=١٨ = ٤٠ → فاصل ٢) */
    d.style.left = (50 + Math.sin(a) * 42) + '%';
    d.style.top = (50 - Math.cos(a) * 42) + '%';
    const ic = el('span', 'ic', d); ic.textContent = (s.name || '?').slice(0, 1);   // مطوي: حرف واحد
    const b = el('b', '', d); b.textContent = s.name;
    /* البادج = الكمية دايمًا. سبب عدم الاستخدام في title بس —
       كان بيتطبع تحت كل سلوت، ولو السبب واحد (صحتك مليانة) بيبان ٣ مرات كأنه غلط */
    const q = el('i', 'q', d); q.textContent = '×' + s.n;
    if (!s.ok) { d.title = s.why || ''; }
    d.addEventListener('pointerdown', e => {
      if (!W.sticky) return;
      e.preventDefault(); e.stopPropagation(); wheelUse(i);
    });
    W.slotEls.push(d);
  });
  W.hub = el('div', 'hub', w);
  W.hub.addEventListener('pointerdown', e => { if (W.sticky) { e.preventDefault(); wheelClose(); } });
  wheelHighlight(W.idx);
}

export function wheelDrag(dx, dy) {
  wheelHighlight(wheelPick(dx, dy, W.slots.length));
  return W.idx;
}

export function wheelUse(i) {
  // لو العجلة مش مفتوحة بنقرا الخانات من الجرد مباشرة
  const list = (W.open && W.slots.length) ? W.slots : wheelSlots();
  const s = list[i];
  if (!s) return 0;
  if (!s.ok) { toast(s.why || 'مينفعش دلوقتي'); return 0; }
  const dur = startUse(s.id);
  wheelClose();
  return dur;
}

function wireMedButton() { return wireMedGestures(UI.med); }

/* ٧٦٠: نفس الإيماءات على أي زرار (بتاعنا المخفي أو الزرار المسجّل في عمود hud.js) */
function wireMedGestures(b) {
  if (!b || b.dataset.medWire === '1') return b;
  b.dataset.medWire = '1';
  b.addEventListener('pointerdown', e => {
    e.preventDefault();
    try { b.setPointerCapture(e.pointerId); } catch (er) {}
    W.pid = e.pointerId; W.sx = e.clientX; W.sy = e.clientY;
    b.classList.add('act');
    wheelOpen(false);
    clearTimeout(W.longT);
    // مطوّلة من غير سحب: العجلة تفضل مفتوحة
    W.longT = setTimeout(() => { if (W.open && W.idx < 0 && !W.sticky) { W.sticky = true; renderWheel(); } }, 420);
  });
  b.addEventListener('pointermove', e => {
    if (!W.open || W.pid !== e.pointerId || W.sticky) return;
    e.preventDefault();
    wheelDrag(e.clientX - W.sx, e.clientY - W.sy);
  });
  const end = e => {
    if (W.pid != null && e.pointerId !== W.pid) return;
    clearTimeout(W.longT); W.pid = null;
    b.classList.remove('act');
    if (!W.open || W.sticky) return;
    if (W.idx >= 0) wheelUse(W.idx); else wheelClose();
  };
  b.addEventListener('pointerup', end);
  b.addEventListener('pointercancel', end);
  return b;
}

function renderNear() {
  if (!UI.near) return;
  const ctx = S.ctx, loot = S.loot || (ctx && ctx.loot);
  if (!ctx || !ctx.P || !loot) return;
  const r2 = CFG.panelRadius * CFG.panelRadius;
  const near = [];
  for (const it of loot) {
    if (it.kind === 'box' && !it.items) continue;
    const dx = it.m.position.x - ctx.P.x, dz = it.m.position.z - ctx.P.z;
    const d2 = dx * dx + dz * dz;
    if (d2 > r2) continue;
    near.push({ it, d: Math.sqrt(d2) });
  }
  near.sort((a, b) => a.d - b.d);
  const top = near.slice(0, 5);
  const key = top.map(o => o.it.m.uuid + ':' + o.it.kind).join('|');
  if (key === UI.nearKey) return;
  UI.nearKey = key;
  if (!top.length) { UI.near.style.display = 'none'; UI.near.innerHTML = ''; return; }
  UI.near.style.display = 'block';
  UI.near.innerHTML = '';
  for (const { it, d } of top) {
    const row = el('div', 'row', UI.near);
    const l = el('div', 'l', row);
    const dot = el('div', 'dot', l); dot.style.background = '#' + mute(COLOR[it.kind] || 0x9a9a9a).toString(16).padStart(6, '0');
    const sp = el('span', '', l);
    const np = itemParts(it);
    sp.textContent = np.name;
    if (np.qty) { const q = el('i', 'q', l); q.textContent = np.qty; }
    // 145: قبل ما تضغط — العلامة بتقول إن العنصر هيعدّي سقف الوزن وليه
    const ov = (it.kind === 'bag' || it.kind === 'drop' || it.kind === 'box') ? '' : overflowTag(it.id, it.n || 1);
    if (ov) { const w = el('i', 'over', l); w.textContent = ov; row.classList.add('over'); }
    const dd = el('b', '', row); dd.textContent = AD(Math.round(d * 10) / 10) + ' م';
    const grab = e => { e.preventDefault(); e.stopPropagation(); if (it.kind === 'box') { openBox(it); return; } if (takeWorld(it)) { UI.nearKey = ''; renderNear(); renderInv(); } };
    row.addEventListener('touchstart', grab, { passive: false });
    row.addEventListener('mousedown', grab);
  }
}

export function openBox(it) {
  if (!it) return 0;
  // الصندوق بيفتح ويبان محتواه (135)
  if (!it.items) return 0;
  it.open = true;
  INV.stats.boxes++;
  for (const sub of it.items) { if (!sub.taken) sub.highlight = true; }
  /* اللوحة لازم تتعلّق بالصندوق نفسه: كان بيفتح برسالة «الصندوق اتفتح» بس
     والـUI.bag فاضل، فمفيش قايمة تظهر ومفيش حاجة تتسحب
     (اتقاس في تشغيل حقيقي: الصندوق فيه ٣ عناصر، السحب رجّع ٠). */
  UI.bag = it;
  try { hideWorldLabel(it); } catch (e) {}
  try { renderBag(); } catch (e) {}
  toast('الصندوق اتفتح');
  return it.items.length;
}

// 425: توزيع العتاد بين الفريق — الأرقام واضحة عشان تتوزّعوا لوحدكم
export function teamNeeds() {
  try {
    const sq = get('squad');
    const st = sq && sq.state ? sq.state() : null;
    const list = (st && st.squad) || [];
    const mates = list.filter(m => m && !m.me && !m.dead);
    const downed = mates.filter(m => m.downed).length;
    const hurt = mates.filter(m => m.downed || (m.hp || 0) < 55).length;
    return { count: mates.length, hurt, downed };
  } catch (e) { return { count: 0, hurt: 0, downed: 0 }; }
}

// كل سطر في الشنطة بيقول حالته وليه: زرار شغال، ولا معطّل وسببه مكتوب
export function bagRowState(r) {
  if (!r) return { disabled: false, label: 'خد', reason: '' };
  if (r.kind === 'weapon') {
    let ok = false;
    try { const wm = get('weapons'); ok = !!(wm && wm.takeWeapon); } catch (e) { ok = false; }
    if (!ok) return { disabled: true, label: 'مفيش سلاح', reason: 'وحدة الأسلحة مش متاحة' };
  }
  if ((r.kind === 'helmet' || r.kind === 'vest') && INV.equipTask && INV.equipTask.kind === r.kind) {
    return { disabled: true, label: 'مشغول', reason: 'بتلبس واحدة تانية دلوقتي' };
  }
  const ov = overflowTag(r.id, r.n || 1);
  if (ov) return { disabled: true, label: 'تقيل', reason: ov };
  return { disabled: false, label: 'خد', reason: '' };
}

export function renderBag() {
  if (!UI.bagEl) return;
  const it = UI.bag;
  if (!it) { UI.bagEl.style.display = 'none'; UI.bagEl.innerHTML = ''; restoreWorldLabels(); return; }
  const list = bagList(it);
  UI.bagEl.style.display = 'block';
  UI.bagEl.innerHTML = '';
  const h = el('h5', '', UI.bagEl);
  h.textContent = it.kind === 'drop' ? 'صندوق الرعاية' : (it.kind === 'box' ? 'الصندوق' : 'شنطة');
  // 425: سطر بيقولك فريقك محتاج إيه قبل ما تاخد لنفسك
  const needs = teamNeeds();
  if (needs.hurt > 0) {
    const tip = el('div', 'need', UI.bagEl);
    tip.textContent = needs.downed > 0
      ? 'فريقك فيه ' + needs.downed + ' مصاب — العلاج أولى بيه'
      : 'فريقك محتاج علاج (' + needs.hurt + ')';
  }
  list.forEach((r, i) => {
    const row = el('div', 'row', UI.bagEl);
    const lp = el('div', 'l', row);
    const rp = itemParts({ kind: r.kind, id: r.id, n: r.n });
    const sp = el('span', '', lp);
    sp.textContent = rp.name;
    if (rp.qty) { const q = el('i', 'q', lp); q.textContent = rp.qty; }
    if (needs.hurt > 0 && (r.kind === 'med' || r.kind === 'boost' || r.kind === 'vest' || r.kind === 'helmet')) {
      const tag = el('i', 'team', row); tag.textContent = 'لفريقك';
    }
    const st = bagRowState(r);
    if (st.reason) { const w = el('i', 'over', lp); w.textContent = st.reason; row.classList.add('over'); }
    const b = el('b', '', row); b.textContent = st.label;
    // المعطّل: السطر أغمق والزرار رمادي ومفيش عليه مستمع — وسببه مكتوب فوق
    if (st.disabled) row.classList.add('dis');
    else row.addEventListener('click', e => { e.preventDefault(); takeBagItem(i); });
  });
  const all = el('button', 'all', UI.bagEl); all.type = 'button';
  // لو كل السطور معطّلة، «خد الكل» معطّل كمان — مش زرار شكله شغال ومبيعملش حاجة
  const anyOk = list.some(r => !bagRowState(r).disabled);
  if (anyOk) {
    all.textContent = 'خد الكل';
    all.addEventListener('click', e => { e.preventDefault(); takeAllBag(); });
  } else {
    all.textContent = 'مفيش حاجة تاخدها';
    all.classList.add('dis');
    all.setAttribute('disabled', '');
  }
}

// أرقام الضرر على الشاشة (58)
export function damageNumber(worldPos, amount, kill) {
  buildUI();
  if (!UI.dmg || typeof document === 'undefined') return;
  let x = 50, y = 50;
  try {
    const cam = S.ctx.camera;
    const v = worldPos.clone().project(cam);
    x = (v.x * 0.5 + 0.5) * 100; y = (-v.y * 0.5 + 0.5) * 100;
  } catch (e) {}
  const d = document.createElement('div');
  d.className = 'd' + (kill ? ' kill' : '');
  d.textContent = AD(amount | 0);
  // بعيد شوية عن مركز الشاشة عشان رقم الضرر ما يغطّيش علامة الإصابة
  d.style.left = clamp(x + 2, 4, 96) + '%';
  d.style.top = clamp(y + 2, 4, 92) + '%';
  UI.dmg.appendChild(d);
  setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 800);
}

export function hitMarker(kill) {
  buildUI();
  if (!UI.hit) return;
  UI.hit.style.display = 'block';
  UI.hit.classList.toggle('kill', !!kill);
  clearTimeout(UI.hit._t);
  UI.hit._t = setTimeout(() => { UI.hit.style.display = 'none'; }, kill ? 260 : 120);
}

/* ============================ التحديث ============================ */
let dropSpawned = false, dropClock = 0, gearClock = 0, medDropDone = false;

export function resetMatch() {
  defaultInv();
  dropSpawned = false; dropClock = 0; medDropDone = false;
  if (S.drop) { removeWorld(S.drop); S.drop = null; }
  /* ٧٦٠: كان بيصفّر الجرد بس. عناصر اللوت بتاعة الماتش اللي فات كانت بتفضل
     في المشهد، فالماتش الجديد بيضيف نسخة تانية فوقها — بوكسين في نفس النقطة
     بنفس المقاس (اتقاس حي: أزواج ٨٨/٨٩ · ٩٠/٩١ · ٩٢/٩٣ ...). */
  try {
    const loot = S.loot || (S.ctx && S.ctx.loot);
    if (loot && loot.length) {
      for (const it of loot.slice()) { try { removeWorld(it); } catch (e) {} }
      if (loot.length) loot.length = 0;
    }
  } catch (e) {}
  UI.bag = null; renderBag();
}

// 427: لافتة العتاد بتكبر مع المسافة عشان تفضل مقروءة (نفس حجم الشاشة تقريبًا)
export function tickLabels(P) {
  const loot = S.loot || (S.ctx && S.ctx.loot);
  if (!loot || !P) return 0;
  let n = 0;
  for (const it of loot) {
    const sp = it && it.label;
    if (!sp || !sp.isSprite) continue;
    const dx = it.m.position.x - P.x, dz = it.m.position.z - P.z;
    const d = Math.hypot(dx, dz);
    const k = clamp(d / 9, 1, 2.4);
    sp.scale.set(1.5 * k, 0.4 * k, 1);
    sp.visible = d < 70;
    n++;
  }
  return n;
}

function updateDrops(dt, now) {
  const ctx = S.ctx;
  const P = ctx && ctx.P;
  // الصندوق بينزل بالبراشوت (723) وبعد ما يوصل بيدخّن أحمر (721)
  for (const it of (S.loot || []).slice()) {
    if (it.kind !== 'drop') continue;
    if (it.falling) {
      it.y += it.vy * dt;
      it.m.position.y = it.y;
      const groundY = it.groundY != null ? it.groundY : 0.6;
      if (it.y <= groundY) { it.y = groundY; it.falling = false; it.m.position.y = groundY; }
    } else if (!it.smoke) {
      // دخان أحمر واضح من بعيد
      try {
        const tex = smokeTexture();
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xd83030, transparent: true, opacity: .55, depthWrite: false }));
        sp.position.set(0, 1.6, 0); sp.scale.setScalar(2.4);
        it.m.add(sp); it.smoke = sp;
      } catch (e) {}
    } else {
      it.smoke.scale.setScalar(2.2 + Math.sin(now / 300) * 0.25);
    }
  }
}

let SMOKE = null;
function smokeTexture() {
  if (SMOKE) return SMOKE;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.5, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  SMOKE = new THREE.CanvasTexture(c);
  return SMOKE;
}

function watchBotDeaths() {
  const ctx = S.ctx; if (!ctx || !ctx.bots) return;
  for (const b of ctx.bots) {
    if (!b || !b.m) continue;
    if (b.m.visible) continue;
    if (b._liBag) continue;
    b._liBag = 1;
    try { deathBag(b); } catch (e) {}
  }
}

export function tick(dt, now) {
  // ٧٦٠: لو حجم الخريطة اتغير بعد التوليد (عدد البوتات) — اللوت بيتولّد من جديد على الحجم الجديد
  if (S.lastMap && now - (S.scaleCheckAt || 0) > 1000) {
    S.scaleCheckAt = now;
    const sc = mapScaleNow();
    if (Math.abs(sc - (S.spawnScale == null ? 1 : S.spawnScale)) > 1e-6) { try { respawnMapLoot(); } catch (e) {} }
  }
  const ctx = S.ctx; if (!ctx) return;
  const P = ctx.P;
  if (!P) return;
  INV.hp = P.hp;
  // العلاج: قفل الحركة (419) + تقدّم
  if (INV.heal) {
    const r = tickHeal(dt, P.hp);
    P.speedMul = CFG.healMoveMul;
    if (r && r.done) { applyHeal(P, INV.hp); toast('خلصت العلاج'); renderInv(); }
    if (!INV.heal) P.speedMul = 1;
  } else {
    tickHeal(dt, P.hp);
    if (INV.boost > 0) P.speedMul = boostSpeed(); else P.speedMul = 1;
  }
  if (INV.hp > P.hp) applyHeal(P, INV.hp);
  // السعة الزايدة بتبطّأ الحركة شوية (768)
  if (used() >= capacity() * 0.9) P.speedMul *= CFG.overfullSlow;
  // 145: فوق سقف الوزن كمان
  if (overweight()) P.speedMul *= 0.88;
  // 779: وقت لبس الدرع
  tickEquip(dt, P);
  // 414: تحديث شكل العتاد على الموديل (بعد ما الموديل يبقى موجود)
  if (INV.gearDirty) {
    gearClock += dt;
    if (gearClock > 0.5) { gearClock = 0; if (syncGearVisual()) INV.gearDirty = false; }
  }

  renderArmor();
  watchTeamDowned();
  autoPickup(now);
  watchBotDeaths();
  updateDrops(dt, now);
  tickLabels(P);
  try { tickCrates(dt, P); } catch (e) {}

  // الصندوق: بينزل في نص الماتش وآخر واحد قبل المرحلة الأخيرة (721، 740)
  let phase = null, t = 0;
  try { const md = get('modes'); const st = md && md.state ? md.state() : null; phase = st && st.phase; t = st && st.t || 0; } catch (e) {}
  // 720: علاج مضمون قبل آخر دايرة — بينزل جوه الدايرة الحالية
  try {
    const md2 = get('modes');
    const zs = md2 && md2.state ? (md2.state() || {}).zone : null;
    if (zs && medDropDue(zs, medDropDone)) {
      medDropDone = true;
      const ang = Math.random() * Math.PI * 2;
      const rr = Math.max(4, (zs.r || 30) * 0.45);
      const bag = callDrop('med', (zs.cx || 0) + Math.cos(ang) * rr, (zs.cz || 0) + Math.sin(ang) * rr, { y0: 100 });
      if (bag) bag.groundY = 0.6;
    }
  } catch (e) {}
  if (phase === 'live') {
    dropClock += dt;
    if (!dropSpawned && dropClock > 55) {
      dropSpawned = true;
      const j = ctx.MAPJSON || (ctx.mapJson) || null;
      const spot = j ? dropSpot(j, Math.random) : { x: (Math.random() * 2 - 1) * 80, z: (Math.random() * 2 - 1) * 80, y: 0 };
      S.drop = airdropAt(spot.x, spot.z, { y0: 110 });
      if (S.drop) { S.drop.groundY = spot.y + 0.6; toast('صندوق رعاية بينزل'); }
    }
  }

  // الواجهة
  if (UI.root) {
    renderNear();
    if (UI.open) renderInv();
    if (UI.boostEl) {
      UI.boostEl.style.display = INV.boost > 0 ? 'block' : 'none';
      const i = UI.boostEl.querySelector('i'); if (i) i.style.width = INV.boost + '%';
    }
    if (UI.healEl) {
      const h = INV.heal;
      UI.healEl.style.display = h ? 'block' : 'none';
      if (h) {
        const k = Math.min(1, h.t / h.dur);
        UI.healEl.querySelector('.t').textContent = (ITEMS[h.id] || {}).ar || '';
        UI.healEl.querySelector('.b i').style.width = (k * 100) + '%';
      }
    }
    const capEl = UI.root.querySelector('#li-btn .cap');
    if (capEl) capEl.textContent = capText();
    if (UI.hudBag) {
      let c2 = UI.hudBag.querySelector('.cap2');
      if (!c2) { c2 = document.createElement('span'); c2.className = 'cap2'; UI.hudBag.appendChild(c2); }
      c2.textContent = capText();
    }
    if (UI.hudMed) {
      UI.hudMed.classList.toggle('act', !!(UI.med && UI.med.classList.contains('act')));
      if (!UI.auxPlaced) {
        placeAux(UI.hudBag); placeAux(UI.hudMed);
        UI.auxPlaced = !!(UI.hudMed.parentElement && UI.hudMed.parentElement.id === 'ph-aux');
      }
      // ٧٦٠: لو زرار العمود موجود، الأصلي لازم يختفي — مفيش زرارين للشنطة
      if (UI.hudBag && UI.btn && !UI.btnHidden) {
        UI.btn.style.visibility = 'hidden';
        UI.btn.style.pointerEvents = 'none';
        UI.btnHidden = 1;
      }
    }
  }
}

/* ============================ التسجيل ============================ */
export const api = {
  ITEMS, INV, CFG, AUTO, AUTO_USED_AMMO_ONLY,
  capacity, used, free, addItem, removeItem, count, setBackpack, equipArmor, absorb, repairArmor,
  kgOf, weightUsed, weightCap, overweight, wouldOverflow, overflowTag, splitStack, armorPct, armorText, armorState, healing, healTaskLeft, toggleAuto, autoList, renderArmor, tickEquip, levelColor, tickLabels, syncGearVisual, teamNeeds,
  callDrop, flareAt, medDropDue, makeMedDropContents, makeArmorDropContents,
  useItem, tickHeal, boostSpeed, canUse, itemLabel, buildingKind, rollItem,
  spawnMapLoot, addWorld, removeWorld, deathBag, airdropAt, dropSpot, makeDropContents,
  takeWorld, pickupNearby, autoPickup, openBag, openDrop, takeAllBag, takeBagItem,
  damageNumber, hitMarker, toggleInv, renderInv, resetMatch, tick, worldLoot, dbg: () => S.dbg, mapScaleNow,
  startUse, renderNear, openBox, repairBoth, saveLocal, loadLocal,
  wheelSlots, wheelPick, wheelOpen, wheelClose, wheelDrag, wheelUse, wheelState, wheelWhyNot, renderWheel, WHEEL_MAX,
};

register('lootinv', {
  ...api,
  init(ctx) {
    S.ctx = ctx; S.scene = ctx.scene; S.loot = ctx.loot;
    loadLocal();
    buildUI();
    if (typeof window !== 'undefined') window.__LI = api;
    /* ٧٦٠: الترتيب في main.js: spawnMapLoot(j) وبعده emit(MAP_LOADED) — فالتصفير
       لوحده كان بيمسح اللوت اللي اتولد قبل الحدث بكام ميلي (اتقاس حي: ٠ عنصر).
       بنصفّر وبعدين نعيد نفس الخريطة. */
    /* main بيرمي MAP_LOADED قبل applyMapScale(1+bots) بكام سطر متزامن — فبنعيد
       التوليد بعد ما المهمة المتزامنة تخلص (timeout ٠) وكمان بعد ٣٠٠ مللي احتياطي. */
    const redo = () => {
      const go = () => { try { respawnMapLoot(); } catch (e) { console.warn('[loot] respawn', e && e.message); } };
      go(); try { for (const t of [0, 300, 1200, 2500]) setTimeout(go, t); } catch (e) {}
    };
    try { on(EV.MAP_LOADED, redo); } catch (e) {}
    try { on(EV.MATCH_START, redo); } catch (e) {}
    // 732/733: سلاح الفلير (فريق الأسلحة) بيبعت الحدث ده بدل ما يعمل import
    try {
      if (typeof window !== 'undefined') window.addEventListener('saqr:flare', e => {
        const d = (e && e.detail) || {};
        const P2 = S.ctx && S.ctx.P;
        try { flareAt(d.x != null ? d.x : (P2 ? P2.x : 0), d.z != null ? d.z : (P2 ? P2.z : 0), d.type); } catch (err) {}
      });
    } catch (e) {}
    try {
      on(EV.PLAYER_DEATH, () => { if (INV.heal) INV.heal = null; INV.boost = 0; });
    } catch (e) {}
  },
  update(dt, now) { try { tick(dt, now || performance.now()); } catch (e) { console.warn('[lootinv]', e); } },
});

/* ٧٦٠: هوك تست — يوصّل سياق وهمي (مشهد + لوت) من غير init الكامل */
export const __test = {
  cover: () => ({ err: S.coverErr, picks: S.cover }),
  setCtx(ctx) { S.ctx = ctx; S.scene = ctx.scene; S.loot = ctx.loot; return true; },
  state() { return S; }
};
