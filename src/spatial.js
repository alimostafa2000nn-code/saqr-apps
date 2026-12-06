// spatial.js — فهرس مكاني (شبكة) على مصفوفة صناديق التصادم.
// الهدف: مسح الصناديق يبقى O(1) بدل O(n) — من 189µs لـ ~1µs عند 2646 صندوق.
// مهم: الفهرس بيرجّع **مرشحين زيادة** بس، والفلتر الأصلي (blocked / losClear) هو اللي بيقرر،
// فالنتيجة مطابقة للمسح الخطي بالظبط. شبكة واحدة لكل مصفوفة صناديق (WeakMap) وبتتبني مرة واحدة،
// وبتتبني تاني لو المصفوفة اتغيّرت (موديول ضاف صناديق، أو خريطة جديدة اتحمّلت).
const CELL = 24;          // مقاس الخلية بالمتر
const PAD = 1.6;          // أكبر هامش بيستخدمه أي حد في اللعبة (bots.js بيستخدم 1.5)
const cache = new WeakMap();
const EMPTY = [];

function key(ix, iz) { return (ix + 4096) * 8192 + (iz + 4096); }

function signature(arr) {
  const n = arr.length;
  if (!n) return '0';
  const a = arr[0], z = arr[n - 1];
  return n + '|' + (a && a.x) + '|' + (z && z.z) + '|' + (a && a.w);
}

function build(arr) {
  const cells = new Map();
  for (let i = 0; i < arr.length; i++) {
    const b = arr[i];
    if (!b) continue;
    const hw = (b.w || 1) / 2, hd = (b.d || 1) / 2;
    const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0);
    // نصف أقطار الـ AABB بعد الدوران
    const ex = Math.abs(hw * c) + Math.abs(hd * s) + PAD;
    const ez = Math.abs(hw * s) + Math.abs(hd * c) + PAD;
    const ix0 = Math.floor((b.x - ex) / CELL), ix1 = Math.floor((b.x + ex) / CELL);
    const iz0 = Math.floor((b.z - ez) / CELL), iz1 = Math.floor((b.z + ez) / CELL);
    for (let ix = ix0; ix <= ix1; ix++) {
      for (let iz = iz0; iz <= iz1; iz++) {
        const k = key(ix, iz);
        let list = cells.get(k);
        if (!list) { list = []; cells.set(k, list); }
        list.push(b);
      }
    }
  }
  return { cells, sig: signature(arr), stamp: 0, out: [], marks: new Map() };
}

function index(arr) {
  if (!arr || !arr.length) return null;
  let idx = cache.get(arr);
  const sg = signature(arr);
  if (!idx || idx.sig !== sg) { idx = build(arr); cache.set(arr, idx); }
  return idx;
}

// مرشحين لنقطة (نفس نتيجة المسح الخطي بعد الفلترة)
export function pointBoxes(arr, x, z) {
  const idx = index(arr);
  if (!idx) return EMPTY;
  return idx.cells.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) || EMPTY;
}

// مرشحين لقطعة مستقيمة (خط نظر) — بيمشي على خلايا الـ AABB بتاع القطعة
export function segmentBoxes(arr, x0, z0, x1, z1) {
  const idx = index(arr);
  if (!idx) return EMPTY;
  const out = idx.out;
  out.length = 0;
  const stamp = ++idx.stamp;
  const ix0 = Math.floor((Math.min(x0, x1) - PAD) / CELL), ix1 = Math.floor((Math.max(x0, x1) + PAD) / CELL);
  const iz0 = Math.floor((Math.min(z0, z1) - PAD) / CELL), iz1 = Math.floor((Math.max(z0, z1) + PAD) / CELL);
  for (let ix = ix0; ix <= ix1; ix++) {
    for (let iz = iz0; iz <= iz1; iz++) {
      const list = idx.cells.get(key(ix, iz));
      if (!list) continue;
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (b.__sp === stamp) continue;      // منع التكرار
        b.__sp = stamp;
        out.push(b);
      }
    }
  }
  return out;
}

// للتشخيص/القياس بس
export function stats(arr) {
  const idx = index(arr);
  if (!idx) return { cells: 0, boxes: 0 };
  let n = 0;
  for (const v of idx.cells.values()) n += v.length;
  return { cells: idx.cells.size, entries: n, boxes: arr.length, cell: CELL, pad: PAD };
}
