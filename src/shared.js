// shared.js — المشترك بين كل الوحدات. الملف ده بيتعدل من المهندس الرئيسي بس.
// أي وحدة بتسجّل نفسها هنا، وmain.js بينادي init/update بالترتيب. مفيش وحدة بتلمس ملف وحدة تانية.

// ---------- registry ----------
// DEV: كاشف الوصول لدوال مش موجودة. true في التطوير، false في الباندل (build.sh).
/* الافتراضي true في التطوير. build.sh بينزّله بـ --define:__DEV__=false.
   الـProxy بيلوّج 'is not provided' — ده اللي مسك character.init. */
export const DEV = typeof __DEV__ !== 'undefined' ? __DEV__ : true;

const RAW = new Map();
const CACHE = new WeakMap();

function wrap(name, mod) {
  if (!DEV || !mod || typeof mod !== 'object') return mod;
  if (CACHE.has(mod)) return CACHE.get(mod);
  const p = new Proxy(mod, {
    get(t, prop) {
      if (typeof prop === 'string' && !(prop in t) && !prop.startsWith('__')) {
        console.error("registry: '" + name + '.' + prop + "' is not provided");
      }
      return t[prop];
    },
  });
  CACHE.set(mod, p);
  return p;
}

export const registry = new Proxy(RAW, {
  get(t, prop) {
    if (prop === 'get') {
      return (name) => {
        const m = t.get(name);
        if (!m) { if (DEV) console.error("registry.get: no module '" + name + "'"); return undefined; }
        return wrap(name, m);
      };
    }
    if (prop === 'set' || prop === 'has' || prop === 'delete' || prop === 'clear' || prop === 'keys') {
      return t[prop].bind(t);
    }
    if (prop === 'values') return () => [...t.values()];
    if (prop === 'size') return t.size;
    const v = t[prop];
    return typeof v === 'function' ? v.bind(t) : v;
  },
});

export function register(name, mod) {
  if (!name || typeof name !== 'string') throw new Error('register: name مطلوب');
  if (RAW.has(name)) console.warn('[shared] register: ' + name + ' مسجّلة قبل كده، استبدال');
  // الـProxy بيتحط وقت التسجيل مش وقت القراءة: كده أي مرجع محتفظ بيه من برّه
  // (const m = get('x') في أعلى الملف) بيترصد برضه.
  RAW.set(name, wrap(name, mod || {}));
  return registry.get(name);
}
export function get(name) { return registry.get(name); }
// هوك تشخيص: بيخلي الهارنيس يلفّ registry.get بـProxy ويطبع كل دالة مستهلكة مش موجودة.
// مرجع بس، مفيش تغيير سلوك.
if (typeof window !== 'undefined') window.__REG = registry;
export function initAll(ctx) {
  const order = [...RAW.keys()];
  for (const k of order) { const m = registry.get(k); if (m && typeof m.init === 'function') m.init(ctx); }
  return order;
}
export function updateAll(dt, now) {
  for (const m of registry.values()) if (m && typeof m.update === 'function') m.update(dt, now);
}

// ---------- حالة اللعبة المشتركة ----------
// main.js بيملا الحقول دي مرة واحدة بعد ما يجهّز المشهد. الوحدات بتقرا منها بس.
export const game = {
  scene: null, camera: null, renderer: null, sun: null, sky: null,
  P: null, W: null, keys: null, boxes: null, worldMeshes: null,
  bots: null, loot: null, ray: null, audio: null, strings: null,
};

// ---------- أدوات ----------
export const AD = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export const dist2 = (ax, az, bx, bz) => { const dx = ax - bx, dz = az - bz; return dx * dx + dz * dz; };
export function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

// ---------- ناقل أحداث صغير ----------
const listeners = new Map();
export function on(ev, fn) { if (!listeners.has(ev)) listeners.set(ev, new Set()); listeners.get(ev).add(fn); return () => listeners.get(ev).delete(fn); }
export function emit(ev, data) { const s = listeners.get(ev); if (s) for (const fn of [...s]) { try { fn(data); } catch (e) { console.warn('[shared] listener error on ' + ev, e); } } }

// ---------- أسماء الأحداث المتاحة بين الوحدات ----------
export const EV = {
  SHOT: 'shot',            // {origin, dir, weapon, hit}
  HIT: 'hit',              // {target, damage, point, head}
  KILL: 'kill',            // {target, by}
  PLAYER_HIT: 'player_hit',// {damage, from}
  PLAYER_DEATH: 'player_death',
  RELOAD_START: 'reload_start', RELOAD_END: 'reload_end',
  WEAPON_SWITCH: 'weapon_switch',
  LOOT_TAKE: 'loot_take',
  MAP_LOADED: 'map_loaded',
  MATCH_START: 'match_start', MATCH_END: 'match_end',
};

// ---------- مساعد السطوح (الخريطة بتحدد الأرضية) ----------
export function surfaceAt(boxes, fallback, x, z) {
  for (const b of boxes) {
    const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r), s = Math.sin(b.r);
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 && Math.abs(lz) < b.d / 2) return b.k || fallback;
  }
  return fallback;
}
