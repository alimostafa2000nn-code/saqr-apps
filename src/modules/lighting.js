// src/modules/lighting.js — إضاءة وجو ميدان صقر: سماء حقيقية، شمس وظلال، ضباب،
// تكستشرات أرض إجرائية بـ normal map، درجة ألوان ACES، و٣ مستويات جودة.
//
// العقد: register('lighting', { init(ctx), update(dt, now) })
//   ctx = { scene, camera, renderer, sun, sky, P, worldMeshes, boxes }  — كلهم اختياريّين.
//
// مفيش أي طلب خارجي ومفيش ملفات أصول جديدة: كل التكستشرات بتتولّد بـ canvas.
// مفيش تعديل على main.js ولا shared.js ولا أي وحدة تانية.
//
// API عام (اختياري، للاختبار وللوحدات التانية):
//   window.__LIGHT.setTimeOfDay(h)        الساعة 0..24 (الافتراضي ١٣:٣٠ = نهار مشمس، الشمس ٥٧.٣°)
//   window.__LIGHT.setCycle(minutes)      دورة نهار كاملة كل N دقيقة (0 = ثابت)
//   window.__LIGHT.setQuality('low'|'mid'|'high')
//   window.__LIGHT.stats()                {quality, hour, sunEl, fps, meshes, textures}

import { fogMixFor, SAND_HAZE, mapIdFromGlobals } from './mapterrain.js';
import { shadowCaster } from './shadowrule.js';
import * as THREE from 'three';
import { register, clamp, lerp, on, EV } from '../shared.js';
import { sandGround } from './grounddetail.js';
// ٩٠٨: نفس تعريف world.js بالظبط — الـpassين (PBR وlighting) لازم يتفقوا على مين بيملك أي نوع.
import { FLAT_KINDS, pbrOwnsMesh, geomHasColors } from './world.js';
const _sandHazeC = new THREE.Color(SAND_HAZE);   // ٩٣٧: هوا الصحرا في الساحة
/* ٩٥٩: هوا الساحة الحمرا — مشتق من أرض v5 [156,108,69] ومفتوح شوية عشان الجو يبان بعيد. */
const _sahaHazeC = new THREE.Color(0x9a7351);

// معامل التعريض: main.js بيحطه لما سماء HDRI تشتغل (بيئة HDRI بتحسب إضاءة زيادة)
// ٨٦٩: التعريض بقى من مصدر واحد. كان فيه رقمين مختلفين لنفس الحاجة: ١٫٠٦ عند إنشاء الريندرer
// و٠٫٨٥ عند كل تحديث — يعني أول فريم كان أفتح ٢٥٪ من باقي الفريمات، والـ١٫٠٦ كان كود ميت.
// ٠٫٨٥ ← ١٫٠٠: الشمس نزلت لـ٢٥° والمحيط اتقلّم في vis-65/68، فالمشهد محتاج التعريض اللي كان
// بيتغطى بالضوء الزيادة. (٠٫٨٤٢ ← ~٠٫٩٩ مقاس)
const EXPO_K = 1.00;
function expoK() {
  // ٧٨٥: main.js بيحط __EXPO_K=0.72 لما HDRI السما يتحمل — يعني المشهد أغمق ٢٨٪.
  // مع الظل والهيمي الهادي كان بيطلع زي المغرب. أرضية ٠٫٨٨ بدل ما نلمس main.js.
  try {
    const k = (typeof window !== 'undefined' && window.__EXPO_K) ? window.__EXPO_K : 1;
    return Math.max(0.88, k);
  } catch (e) { return 1; }
}

// ---------- ١. مستويات الجودة ----------
// الموبايل الهدف ٣٠ إطار: 'mid' هو الافتراضي.
const PRESETS = {
  // ٧٨٠: الظل اتقفل على low — وperf بينزّل low لوحده لما الـfps يقل، فالظل كان بيختفي في اللعب
  // الحقيقي بعد ثواني (ده اللي علي بيشوفه). الظل أهم من أي حاجة تانية، فبقى شغال على low بـ512.
  // ٧٨٤: low كان أغمق وأضباب أكتر من mid — المشهد بيبان زي المغرب. نفس تعريض mid وضباب أقل.
  low:  { shadow: 1, shadowSize: 1024,  tex: 256,  aniso: 1, pbr: false, dust: 120, exposure: 1.05, nScale: 0.0, cloud: 0.0 },
  mid:  { shadow: 1, shadowSize: 2048, tex: 512,  aniso: 2, pbr: false, dust: 180, exposure: 1.05, nScale: 1.0, cloud: 0.90 },
  high: { shadow: 1, shadowSize: 2048, tex: 1024, aniso: 4, pbr: true,  dust: 420, exposure: 1.10, nScale: 1.0, cloud: 0.95 },
};

// ---------- ٢. طاولة وقت اليوم ----------
// كل صف: ساعة، لون الشمس، شدة الشمس، لون السماء فوق، لون الأفق، لون الأرض تحت الأفق،
// نصف كرة (سما/أرض) وشدته، تعريض الريندر، ولون الضباب.
const TOD = [
  { h: 4.4,  sun: 0x1a2a48, sunI: 0.00, zen: 0x060a12, hor: 0x101a2a, gnd: 0x080a0e, hemiSky: 0x1a2540, hemiGnd: 0x0b0d12, fog: 0.0038, hemiI: 0.30, exp: 0.85 },
  { h: 6.0,  sun: 0xffb070, sunI: 1.30, zen: 0x2a4877, hor: 0xe6a678, gnd: 0x2a2018, hemiSky: 0x6a86b0, hemiGnd: 0x4a3a2a, fog: 0.0034, hemiI: 0.75, exp: 1.00 },
  // ٧٩٥: لوحة علي من فيديو ببجي — سماء رمادي وردي باهت #8E8282، فوقها #A8ACB8، هيز، تشبّع قليل
  { h: 8.0,  sun: 0xfff3e6, sunI: 1.44, zen: 0x0A3F8F, hor: 0x9FDCFA, gnd: 0x6f6a66, hemiSky: 0x9FB0C6, hemiGnd: 0x9C7F5E, fog: 0.0042, hemiI: 1.15, exp: 0.95 },
  { h: 12.0, sun: 0xfff6ea, sunI: 1.52, zen: 0x0E4394, hor: 0x9FDCFA, gnd: 0x6f6a66, hemiSky: 0xA2B4CA, hemiGnd: 0x9E8160, fog: 0.0038, hemiI: 1.10, exp: 0.94 },
  // ٧٧٢: الشمس كانت برتقالي فاقع (#ffc07a) فكل حاجة بتبان صفرا. أبيض دافي، وسماء وأرض محايدين.
  { h: 16.6, sun: 0xfff2e4, sunI: 1.56, zen: 0x14488E, hor: 0x9FDCFA, gnd: 0x6b6660, hemiSky: 0x9EAFC4, hemiGnd: 0x977C5C, fog: 0.0038, hemiI: 1.15, exp: 0.95 },
  { h: 18.3, sun: 0xff9c52, sunI: 1.85, zen: 0x2f5890, hor: 0xf0a862, gnd: 0x342418, hemiSky: 0x8aa4cc, hemiGnd: 0x8a5c34, fog: 0.0028, hemiI: 0.92, exp: 0.98 },
  { h: 19.4, sun: 0xff6a3a, sunI: 0.55, zen: 0x1c2c4c, hor: 0x9a5c44, gnd: 0x1e1610, hemiSky: 0x44567a, hemiGnd: 0x34281e, fog: 0.0034, hemiI: 0.55, exp: 1.00 },
  { h: 20.6, sun: 0x22304a, sunI: 0.05, zen: 0x080d16, hor: 0x141c2a, gnd: 0x0a0c10, hemiSky: 0x1c2842, hemiGnd: 0x0c0e14, fog: 0.0038, hemiI: 0.35, exp: 0.90 },
  { h: 24.0, sun: 0x1a2a48, sunI: 0.00, zen: 0x060a12, hor: 0x101a2a, gnd: 0x080a0e, hemiSky: 0x1a2540, hemiGnd: 0x0b0d12, fog: 0.0038, hemiI: 0.30, exp: 0.85 },
];

const _cA = new THREE.Color(), _cB = new THREE.Color(), _cOut = new THREE.Color();
function todAt(h) {
  const t = ((h % 24) + 24) % 24;
  let i = 0;
  while (i < TOD.length - 2 && TOD[i + 1].h <= t) i++;
  const a = TOD[i], b = TOD[i + 1];
  const k = clamp((t - a.h) / Math.max(1e-4, b.h - a.h), 0, 1);
  const col = (ka, kb) => _cOut.copy(_cA.setHex(ka)).lerp(_cB.setHex(kb), k).clone();
  return {
    sun: col(a.sun, b.sun), sunI: lerp(a.sunI, b.sunI, k), fog: lerp(a.fog, b.fog, k),
    zen: col(a.zen, b.zen), hor: col(a.hor, b.hor), gnd: col(a.gnd, b.gnd),
    hemiSky: col(a.hemiSky, b.hemiSky), hemiGnd: col(a.hemiGnd, b.hemiGnd),
    hemiI: lerp(a.hemiI, b.hemiI, k), exp: lerp(a.exp, b.exp, k),
  };
}
// اتجاه الشمس من الساعة: تشرق ٦، تغرب ١٨، أقصى ارتفاع ٦٢ درجة.
function sunDir(h, out) {
  const t = ((h % 24) + 24) % 24;
  const el = 62 * Math.sin(Math.PI * (t - 6) / 12) * Math.PI / 180;
  const az = (90 + (t - 6) / 12 * 180) * Math.PI / 180;
  const ce = Math.cos(el);
  return out.set(ce * Math.sin(az), Math.sin(el), ce * Math.cos(az)).normalize();
}

// ---------- ٣. تكستشرات إجرائية (canvas، tileable) ----------
// دالة عشوائية ثابتة (نفس النتيجة كل مرة) — مفيش Math.random عشان الخرايط تبان زي بعضها.
// جدول عشوائي ثابت — أسرع بكتير من Math.sin لكل بكسل
const RANDT = (() => { const a = new Uint8Array(65536); let seed = 20261206;
  for (let i = 0; i < a.length; i++) { seed = (seed * 1664525 + 1013904223) >>> 0; a[i] = (seed >>> 16) & 255; }
  return a; })();
function h2(x, y, s) {
  const i = (((x | 0) * 73856093) ^ ((y | 0) * 19349663) ^ ((s | 0) * 83492791)) & 65535;
  return RANDT[i] / 255;
}
function vnoise(x, y, per, s) {
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const P = Math.max(1, Math.round(per));
  const w = (i, j) => h2(((i % P) + P) % P, ((j % P) + P) % P, s);
  const a = w(x0, y0), b = w(x0 + 1, y0), c = w(x0, y0 + 1), d = w(x0 + 1, y0 + 1);
  return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
}
function fbm(u, v, per, oct, s) {
  let val = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { val += vnoise(u * f, v * f, per * f, s + i * 17) * amp; amp *= 0.5; f *= 2; }
  return val;
}
function canvasOf(S) { const c = document.createElement('canvas'); c.width = c.height = S; return c; }

// أرضية رمل: حبيبات + تموّجات ريح + حصى صغير
function sandAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const big = fbm(u * 3, v * 3, 3, 3, 11);
    const rip = Math.sin((u * 9 + big * 1.6) * Math.PI * 2) * 0.5 + 0.5;
    const grain = h2(x, y, 3) - 0.5;
    const peb = fbm(u * 26, v * 26, 26, 1, 29);
    let r = 212 + (big - 0.5) * 30 + (rip - 0.5) * 8 + grain * 10;
    let gg = 182 + (big - 0.5) * 28 + (rip - 0.5) * 7 + grain * 10;
    let b = 138 + (big - 0.5) * 22 + (rip - 0.5) * 6 + grain * 9;
    if (peb > 0.87) { const k = Math.min(1, (peb - 0.87) * 7); r -= 46 * k; gg -= 44 * k; b -= 40 * k; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
// بلاط حوش: ٤×٤ بلاطة مع فواصل غامقة وشقوق
function pavingAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  const N = 4, T = S / N;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const tx = Math.floor(x / T), ty = Math.floor(y / T);
    const fx = (x % T) / T, fy = (y % T) / T;
    const tile = h2(tx, ty, 5);
    const edge = Math.min(fx, 1 - fx, fy, 1 - fy);
    const grout = edge < 0.009 ? 1 : 0;
    const speck = (h2(x, y, 7) - 0.5) * 12;
    const stain = fbm(u * 2, v * 2, 2, 3, 13);
    const dust = fbm(u * 4 + 0.3, v * 4, 4, 3, 17);
    let r = 176 + tile * 26 + speck, gg = 168 + tile * 24 + speck, b = 150 + tile * 22 + speck;
    r -= stain * 30; gg -= stain * 30; b -= stain * 26;
    const dm = Math.max(0, (dust - 0.52)) * 2.6;          // غبار رمل فاتح
    r = r * (1 - dm) + 214 * dm; gg = gg * (1 - dm) + 194 * dm; b = b * (1 - dm) + 160 * dm;
    if (grout) { r = 163; gg = 157; b = 143; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
// تراب طريق: خطوط عجل + حصى
function dirtAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const n = fbm(u * 5, v * 5, 5, 3, 21);
    const rut = Math.exp(-Math.pow((u - 0.28) / 0.09, 2)) + Math.exp(-Math.pow((u - 0.72) / 0.09, 2));
    const grain = h2(x, y, 31) - 0.5;
    let r = 176 + (n - 0.5) * 40 - rut * 26 + grain * 12;
    let gg = 146 + (n - 0.5) * 36 - rut * 24 + grain * 11;
    let b = 106 + (n - 0.5) * 30 - rut * 20 + grain * 10;
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
// طوب طيني / حجر / خشب: ألوان مع فواصل
function brickAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  const rows = 8, cols = 4, bh = S / rows, bw = S / cols;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const row = Math.floor(y / bh);
    const off = (row % 2) * bw * 0.5;
    const col = Math.floor(((x + off) % S) / bw);
    const fx = ((x + off) % bw) / bw, fy = (y % bh) / bh;
    const mortar = (fx < 0.035 || fy < 0.09) ? 1 : 0;
    const v = h2(col, row, 3) * 26 - 13;
    const n = (fbm(x / S * 10, y / S * 10, 10, 2, 41) - 0.5) * 18;
    let r = 176 + v + n, gg = 146 + v * 0.9 + n, b = 108 + v * 0.8 + n * 0.9;
    if (mortar) { r = 138; gg = 126; b = 106; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
function woodAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const plank = Math.floor(u * 4);
    const gap = (u * 4) % 1 < 0.03 ? 1 : 0;
    const grain = Math.sin((v * 26 + fbm(u * 4, v * 3, 4, 2, 9) * 6) * Math.PI) * 0.5 + 0.5;
    const v2 = h2(plank, 0, 5) * 18 - 9;
    let r = 150 + v2 + grain * 26, gg = 108 + v2 + grain * 20, b = 68 + v2 + grain * 14;
    if (gap) { r *= 0.55; gg *= 0.55; b *= 0.55; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
function stoneAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const n = fbm(u * 5, v * 5, 5, 4, 51);
    const crack = Math.abs(fbm(u * 3 + 0.3, v * 3, 3, 2, 61) - 0.5) < 0.006 ? 1 : 0;
    const grain = h2(x, y, 71) - 0.5;
    let r = 186 + (n - 0.5) * 44 + grain * 10;
    let gg = 172 + (n - 0.5) * 40 + grain * 10;
    let b = 148 + (n - 0.5) * 34 + grain * 9;
    if (crack) { r -= 18; gg -= 17; b -= 15; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
function concreteAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const n = fbm(u * 6, v * 6, 6, 3, 81);
    const grain = h2(x, y, 91) - 0.5;
    const pit = fbm(u * 34, v * 34, 34, 1, 93) > 0.88 ? 1 : 0;
    let base = 182 + (n - 0.5) * 26 + grain * 10 - pit * 34;
    const i = (y * S + x) * 4; d[i] = base + 4; d[i + 1] = base + 2; d[i + 2] = base - 4; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
function metalAlbedo(S) {
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const streak = (h2(0, y, 101) - 0.5) * 26 + Math.sin(v * 90) * 4;
    const rust = fbm(u * 7, v * 7, 7, 3, 103) > 0.62 ? 1 : 0;
    let base = 142 + streak + (h2(x, y, 107) - 0.5) * 8;
    let r = base, gg = base + 2, b = base + 4;
    if (rust) { r = base + 26; gg = base - 10; b = base - 34; }
    const i = (y * S + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}

// خريطة normal من حقل ارتفاع (مع لفّ دوري = tileable)
function normalFromHeight(S, fn, strength) {
  const H = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) H[y * S + x] = fn(x / S, y / S, x, y);
  const c = canvasOf(S), g = c.getContext('2d'), img = g.createImageData(S, S), d = img.data;
  const at = (x, y) => H[((y + S) % S) * S + ((x + S) % S)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
    const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
    const len = Math.sqrt(dx * dx + dy * dy + 1);
    const i = (y * S + x) * 4;
    d[i] = (-dx / len * 0.5 + 0.5) * 255;
    d[i + 1] = (dy / len * 0.5 + 0.5) * 255;
    d[i + 2] = (1 / len * 0.5 + 0.5) * 255;
    d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}

// ارتفاع لكل نوع: التموّجات والحبيبات اللي الـnormal بيشتق منها
const HEIGHT = {
  sand: (u, v, x, y) => {
    const big = fbm(u * 3, v * 3, 3, 4, 11);
    const warp = fbm(u * 6 + 0.2, v * 6, 6, 3, 19);
    const rip = Math.sin((u * 15 + big * 2.4) * Math.PI * 2) * 0.20
              + Math.sin((v * 11 + warp * 3.1) * Math.PI * 2) * 0.13;
    return rip + (h2(x, y, 3) - 0.5) * 0.34 + big * 0.55;
  },
  paving: (u, v, x, y) => {
    const N = 4, fx = (u * N) % 1, fy = (v * N) % 1;
    const edge = Math.min(fx, 1 - fx, fy, 1 - fy);
    return (edge < 0.022 ? -1 : 0.15) + (h2(x, y, 7) - 0.5) * 0.08;
  },
  dirt_road: (u, v, x, y) => {
    const rut = Math.exp(-Math.pow((u - 0.28) / 0.09, 2)) + Math.exp(-Math.pow((u - 0.72) / 0.09, 2));
    return -rut * 0.9 + fbm(u * 5, v * 5, 5, 3, 21) * 0.5 + (h2(x, y, 31) - 0.5) * 0.2;
  },
  mud_brick: (u, v) => {
    const rows = 8, cols = 4, row = Math.floor(v * rows);
    const off = (row % 2) * 0.5;
    const fx = ((u * cols + off) % 1), fy = (v * rows) % 1;
    return (fx < 0.035 || fy < 0.09) ? -0.8 : 0.2;
  },
  stone: (u, v, x, y) => fbm(u * 5, v * 5, 5, 4, 51) * 1.1 + (h2(x, y, 71) - 0.5) * 0.3,
  concrete: (u, v, x, y) => fbm(u * 6, v * 6, 6, 3, 81) * 0.6 + (h2(x, y, 91) - 0.5) * 0.15,
  wood: (u, v) => {
    const gap = (u * 4) % 1 < 0.03 ? 1 : 0;
    const grain = Math.sin((v * 26 + fbm(u * 4, v * 3, 4, 2, 9) * 6) * Math.PI) * 0.5 + 0.5;
    return gap ? -1.2 : grain * 0.35;
  },
  metal: (u, v, x, y) => (h2(0, y, 101) - 0.5) * 0.35 + (h2(x, y, 107) - 0.5) * 0.1,
  default: (u, v, x, y) => fbm(u * 6, v * 6, 6, 3, 111) * 0.8 + (h2(x, y, 113) - 0.5) * 0.3,
};
const ALBEDO = {
  sand: sandAlbedo, paving: pavingAlbedo, dirt_road: dirtAlbedo, mud_brick: brickAlbedo,
  stone: stoneAlbedo, concrete: concreteAlbedo, wood: woodAlbedo, metal: metalAlbedo, default: stoneAlbedo,
};
// خشونة ومعدنية لكل نوع
const SURF = {
  sand: { r: 0.97, m: 0.0, ns: 0.5 }, paving: { r: 0.88, m: 0.0, ns: 1.0 },
  dirt_road: { r: 0.95, m: 0.0, ns: 0.9 }, mud_brick: { r: 0.90, m: 0.0, ns: 1.2 },
  stone: { r: 0.86, m: 0.0, ns: 1.0 }, concrete: { r: 0.90, m: 0.0, ns: 0.8 },
  wood: { r: 0.82, m: 0.0, ns: 0.9 }, metal: { r: 0.42, m: 0.65, ns: 0.7 },
  default: { r: 0.93, m: 0.0, ns: 0.9 },
};

// ---------- ٤. سماء بـshader: تدرّج + ضباب أفق + قرص شمس وهالة ----------
const SKY_VERT = `
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`;
const SKY_FRAG = `
uniform vec3 uTop, uHor, uGnd, uSunCol, uHazeCol;
uniform vec3 uSunDir;
uniform float uHaze, uCloud;
uniform vec2 uCloudOff;
uniform sampler2D uCloudTex;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  // ١) تدرّج: أزرق فاتح فوق ← رملي دافي عند الأفق
  float t = pow(clamp(h, 0.0, 1.0), 0.45);
  vec3 col = mix(uHor, uTop, t);
  vec3 below = mix(uHor, uGnd, clamp(-h * 2.5, 0.0, 1.0));
  col = (h >= 0.0) ? col : below;
  // ٢) ضباب أفق: طبقة رملية فاتحة حوالين خط الأفق
  float band = exp(-abs(h) * 9.0);
  col = mix(col, uHazeCol, band * uHaze);
  // ٣) شمس: قرص + هالة
  float sd = max(dot(d, uSunDir), 0.0);
  float up = smoothstep(-0.02, 0.06, h);
  float disc = smoothstep(0.99990, 0.99997, sd) * up;
  float halo = pow(sd, 900.0) * 1.30 + pow(sd, 60.0) * 0.30 + pow(sd, 8.0) * 0.10;
  col += uSunCol * (disc * 1.5 + halo * up);
  // ٤) سحاب رقيق (لين بتكستشر ناعم)
  if (uCloud > 0.001) {
    float cu = atan(d.z, d.x) * 0.15915494 + 0.5;
    vec2 uv = vec2(cu * 2.2 + uCloudOff.x, clamp(h, 0.0, 1.0) * 1.15 + uCloudOff.y);
    float cl = texture2D(uCloudTex, uv).a;
    cl = smoothstep(0.10, 0.55, cl);
    cl *= smoothstep(-0.01, 0.10, h) * (1.0 - smoothstep(0.62, 0.98, h));
    vec3 cc = mix(vec3(1.0, 0.99, 0.97), uSunCol * 1.25, pow(sd, 3.0) * 0.7);
    col = mix(col, cc, cl * uCloud);
  }
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (dither - 0.5) * 0.0025;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
// سحاب إجرائي: ألفا ناعمة (fbm) على ٢٥٦×٢٥٦ — رخيصة على الموبايل
function cloudCanvas(size) {
  const c = canvasOf(size), g = c.getContext('2d'), img = g.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    let n = fbm(u * 4, v * 4, 4, 4, 201) * 0.65 + fbm(u * 9 + 0.3, v * 9, 9, 3, 211) * 0.35;
    n = Math.max(0, n - 0.34) * 3.6;
    const a = Math.min(1, Math.pow(n, 0.95)) * 255;
    const i = (y * size + x) * 4;
    d[i] = 255; d[i + 1] = 253; d[i + 2] = 248; d[i + 3] = a;
  }
  g.putImageData(img, 0, 0); return c;
}
let cloudTex = null;
function ensureCloudTexture() {
  if (cloudTex) return cloudTex;
  const t = new THREE.CanvasTexture(cloudCanvas(256));
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  cloudTex = t;
  return t;
}
const skyUniforms = {
  uTop: { value: new THREE.Color(0x4a80c0) },
  uHor: { value: new THREE.Color(0xe4cda4) },
  uGnd: { value: new THREE.Color(0x3a2c1e) },
  uSunCol: { value: new THREE.Color(0xffcf8e) },
  uHazeCol: { value: new THREE.Color(0xe8d3ae) },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uHaze: { value: 0.55 },
  uCloud: { value: 0.0 },
  uCloudOff: { value: new THREE.Vector2(0, 0) },
  uCloudTex: { value: null },
};

// ---------- ٥. حالة الوحدة ----------
const SHADOW_EXT = 45;   // متر: نصف مدى كاميرا الظل حوالين اللاعب (٩٨٠)
const S = {
  ready: false, scene: null, renderer: null, cam: null, sun: null, sky: null, hemi: null, fill: null, P: null,
  preset: PRESETS.mid, quality: 'mid',
  // ٨٦٥: كانت ١٠٫٥ = الشمس على ٥٧٫٣° (ضهر). دلوقتي ١٦٫٤ = ٢٥٫٢° (عصر) — ظل أطول ٣٫٣×
  // وفرق أوضح بين النور والضل. القوس نفسه (sunDir) متغيّرش.
  // ٩١٩: ١٦:٢٤ ← ١٣:٣٠. عند ٢٥.٢° حيطة ٦.٨م كانت بترمي ١٤.٤م والشارع ٨.٥م — كل شارع في البلدة
  // كان في الضل بعد الظهر، والبلدة بتقرا داكنة ومسطحة رغم إن المباني بقت حقيقية. عند ٥٧.٣°
  // الظل ٤.٣٧م (٦٤٪ من ارتفاع الحيطة) وفيه ٤.١٣م مضيئة في نص الشارع: كتلة وشكل، وشارع يتشاف.
  hour: 8.68, cycleMin: 0, hour0: 8.68, hdriSign: 1,
  sunDir: new THREE.Vector3(0, 1, 0),
  queue: [], processed: new WeakSet(),
  meshes: 0, texCount: 0,
  floor: null, dunes: null, dust: null, dustGeo: null, stars: null, starsGeo: null, rim: null, rimI: 0.35,   // ٨٦٨: ١٫٢ ← ٠٫٣٥ — كان ٣٧٪ من الشمس بلا ظل على الوش المظلوم = بيمسح الكونتراست
  fps: 0, frames: 0, acc: 0, lastSync: 0, frame: 0,
  shadowExt: 90, canvThisFrame: 0, lastWorldLen: -1,
  // عدّادات الأداء: كل ماتيريال/تكستشر جديد بيتولد وقت اللعب = خطر تجميد، فبنعدّهم
  live: false, frameMs: 0, deferred: [], idlePending: false,
  newMats: 0, matReuse: 0, upgradesLive: 0, prewarmMs: 0, prewarmMeshes: 0,
};

// كاش التكستشرات: canvas واحد لكل (نوع، مقاس) + texture لكل (نوع، مقاس، تكرار)
const canvCache = new Map();
const texCache = new Map();
const matCache = new Map();   // ماتيريال مشتركة لكل (جودة|نوع|تكرار|صبغة)
const BUCKETS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 320];
function bucketOf(rep) {
  const r = Math.max(1, rep || 1);
  let best = BUCKETS[0];
  for (const b of BUCKETS) if (Math.abs(b - r) < Math.abs(best - r)) best = b;
  return best;
}
function canvasFor(kind, size, which) {
  const key = kind + '|' + size + '|' + which;
  if (canvCache.has(key)) return canvCache.get(key);
  let cv;
  if (which === 'a') cv = (ALBEDO[kind] || ALBEDO.default)(size);
  else cv = normalFromHeight(size, HEIGHT[kind] || HEIGHT.default, kind === 'sand' ? 2.2 : 2.6);
  canvCache.set(key, cv);
  return cv;
}
// ٧٦١: تدرّج لوني على الألبيو نفسه — مش فلتر CSS على الكانفس (ده بيغسل الصورة على موبايل).
// تشبيع ١٢٪ + تباين ٩٪ + دفء بسيط في الفواتح. مرة واحدة لكل تكستشر وقت البناء.
function gradeCanvas(c, sat, con, warm) {
  try {
    const g = c.getContext('2d');
    const img = g.getImageData(0, 0, c.width, c.height), d = img.data;
    const s = sat == null ? 1.12 : sat, k = con == null ? 1.09 : con, w = warm == null ? 1.02 : warm;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i] / 255, gg = d[i + 1] / 255, b = d[i + 2] / 255;
      const lum = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
      r = lum + (r - lum) * s; gg = lum + (gg - lum) * s; b = lum + (b - lum) * s;
      r = (r - 0.5) * k + 0.5; gg = (gg - 0.5) * k + 0.5; b = (b - 0.5) * k + 0.5;
      r *= w; b /= w;
      d[i] = r < 0 ? 0 : r > 1 ? 255 : r * 255;
      d[i + 1] = gg < 0 ? 0 : gg > 1 ? 255 : gg * 255;
      d[i + 2] = b < 0 ? 0 : b > 1 ? 255 : b * 255;
    }
    g.putImageData(img, 0, 0);
  } catch (e) { /* ignore */ }
  return c;
}

function texFor(kind, size, which, repeat, aniso) {
  const key = kind + '|' + size + '|' + which + '|' + repeat;
  if (texCache.has(key)) return texCache.get(key);
  const cv = canvasFor(kind, size, which);
  if (which === 'a') gradeCanvas(cv);
  const t = new THREE.CanvasTexture(cv);
  if (which === 'a') t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = aniso;
  t.needsUpdate = true;
  texCache.set(key, t);
  S.texCount++;
  return t;
}
// ٩٠٨: علم ألوان الفيرتكس بقى جزء من المفتاح — ميشين من نفس النوع وجيومتري مختلف
// (واحد عنده color attribute والتاني لأ) مينفعش يتشاركوا مادة واحدة، لأن اللي بيوصل الأول بياخد الكاش.
function matKeyOf(kind, rep, tint, vc) { return S.quality + '|' + kind + '|' + rep + '|' + tint + '|' + (vc ? 1 : 0); }

// مادة واحدة بتتشارك بين كل الميشات اللي ليها نفس (النوع، التكرار، الصبغة).
// قبل كده كل ميش كان بياخد مادة خاصة بيه = مئات المواد = تبديل حالة في كل draw call.
function buildMat(kind, rep, surf, tint, vc) {
  const size = S.preset.tex, aniso = S.preset.aniso;
  const map = texFor(kind, size, 'a', rep, aniso);
  let mat;
  if (S.preset.pbr) {                       // 'high': PBR كامل
    mat = new THREE.MeshStandardMaterial({
      color: 0xffffff, map, roughness: surf.r, metalness: surf.m,
      normalMap: texFor(kind, size, 'n', rep, aniso),
      normalScale: new THREE.Vector2(surf.ns * S.preset.nScale, surf.ns * S.preset.nScale),
    });
  } else if (S.preset.nScale > 0) {         // 'mid': Lambert + normal map — أخف على الموبايل
    mat = new THREE.MeshLambertMaterial({
      color: 0xffffff, map,
      normalMap: texFor(kind, size, 'n', rep, aniso),
      normalScale: new THREE.Vector2(surf.ns * S.preset.nScale, surf.ns * S.preset.nScale),
    });
  } else {                                   // 'low': Lambert بسيط
    mat = new THREE.MeshLambertMaterial({ color: 0xffffff, map });
  }
  // ٩٠٨: قبل كده buildMat ما كانش بيلمس vertexColors خالص، فكل ميش بيدخل هنا بيخسر تظليل
  // التلامس اللي الـbatcher حطّه في الفيرتكس → ألابيدو مسطّح = شكل ورقي. العلم من الجيومتري نفسه.
  mat.vertexColors = !!vc;
  if (tint) mat.color = new THREE.Color(tint);
  return mat;
}
function matFor(kind, rep, surf, tint, vc) {
  const key = matKeyOf(kind, rep, tint, vc);
  const hit = matCache.get(key);
  if (hit) { S.matReuse++; return hit; }
  const m = buildMat(kind, rep, surf, tint, vc);
  matCache.set(key, m);
  S.newMats++;
  return m;
}
function clearMats() {
  for (const m of matCache.values()) { try { m.dispose(); } catch (e) {} }
  matCache.clear();
}
// البديل الجاهز دايماً: مادة 'default' — بتتسخّن في init وبتستعمل وقت الماتش بدل ما نولّد في الفريم
function fallbackMat() { return matFor('default', 1, SURF.default, null, false); }
function nowMs() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
function scheduleIdle(fn) {
  if (typeof requestIdleCallback === 'function') requestIdleCallback(() => { try { fn(); } catch (e) {} }, { timeout: 900 });
  else setTimeout(() => { try { fn(); } catch (e) {} }, 60);
}

const kindWarned = new Set();
export function kindWarns() { return [...kindWarned]; }
export function resetKindWarns() { kindWarned.clear(); }
// ملخّص كل لايتات المشهد: بيجمع كل AmbientLight وكل HemisphereLight، مش آخر واحد بس.
export function summarizeLights(scene) {
  const out = { ambTotal: 0, ambLights: [], hemiTotal: 0, hemiLights: [], sun: null, sunCast: null, env: null };
  if (!scene || typeof scene.traverse !== 'function') return out;
  scene.traverse(o => {
    if (!o) return;
    if (o.isAmbientLight) { const v = o.intensity || 0; out.ambTotal += v; out.ambLights.push(+v.toFixed(3)); }
    if (o.isHemisphereLight) { const v = o.intensity || 0; out.hemiTotal += v; out.hemiLights.push(+v.toFixed(3)); }
    if (o.isDirectionalLight && o.castShadow) { out.sun = +(o.intensity || 0).toFixed(3); out.sunCast = true; }
  });
  if (scene.environmentIntensity != null) out.env = +scene.environmentIntensity.toFixed(3);
  out.ambTotal = +out.ambTotal.toFixed(3);
  out.hemiTotal = +out.hemiTotal.toFixed(3);
  return out;
}
export function normKind(k, mesh) {
  // ٩١٩ج: النوع غير المسجّل كان بيقع على 'default' في صمت — ده اللي خلى كل جزء جديد
  // يطلع حجر باهت من غير ما حد يعرف. دلوقتي بيصرخ مرة واحدة لكل نوع، ويفضل يرجع default.
  if (k && !SURF[k] && !kindWarned.has(k)) {
    kindWarned.add(k);
    try { console.warn('[mats] unregistered kind "' + k + '" -> default (pale stone). Register it in SURF or FLAT_KINDS.'); } catch (e) {}
  }
  let kind = (k && SURF[k]) ? k : 'default';
  const old = mesh && mesh.material;
  if (old && old.color && old.color.isColor && kind === 'wood') {
    const r = old.color.r, g = old.color.g, b = old.color.b;
    if (g > r * 1.08 && g > b * 1.15) kind = 'foliage';
  }
  return kind;
}

// ---------- ٦. ترقية مادة شبكة: تكستشر + normal + ظل ----------
// 970: أرضية الضل للميشات اللي lighting مش بتعمل لها ترقية (ملك PBR أو نوع مسطّح أو أصل GLB).
// من غيرها بتفضل بألابيدو غامق + metalness عالي فبتقع سودة صريحة في الضل (p5 نزل ٣١ → ٨).
const SHADOW_FLOOR_EMIT = 0.18;
function _shadowFloor(m) {
  const mat = m && m.material;
  if (!mat || Array.isArray(mat) || !mat.isMeshStandardMaterial) return;
  if (mat.userData && mat.userData._shFloor) return;
  mat.userData._shFloor = 1;
  if (typeof mat.metalness === 'number') mat.metalness = Math.min(mat.metalness, 0.10);
  if (typeof mat.envMapIntensity === 'number') mat.envMapIntensity = Math.max(mat.envMapIntensity, 1.3);
  // 971: المادة الغامقة اللي ملهاش تكستشر (الكونتينرات: 0x3d4a63) بتفضل كتلة سودة مهما رفعنا المحيط،
  // فبتتفتح هي نفسها شوية + أرضية emissive أعلى. اللي له تكستشر مابيتلمسش لونه.
  // 973: الأرضية كانت بلون المادة كامل، فالمباني البيضا (color=0xffffff) كانت بتاخد emissive ٠٫١٨ أبيض
  // = +46 مستوى → كل حاجة مغسولة. الأرضية بقت متدرجة حسب سطوع المادة.
  // والكونتينرات الغامقة كانت بتتفتح ناحية الأبيض فتطلع زرقا مشبعة: بقت تتقفل ناحية الرمادي (صاج مستعمل).
  let emit = SHADOW_FLOOR_EMIT;
  if (mat.color && mat.color.isColor) {
    const lum = 0.299 * mat.color.r + 0.587 * mat.color.g + 0.114 * mat.color.b;
    if (lum > 0.55) emit = 0.05;
    else if (lum > 0.35) emit = 0.10;
    if (!mat.map && lum < 0.35) {
      const grey = new THREE.Color(lum, lum, lum);
      mat.color.copy(mat.color.clone().lerp(grey, 0.45).lerp(_ASSET_WHITE, 0.16));
      emit = 0.30;
    }
  }
  if (mat.emissive && mat.color && mat.color.isColor && !mat.emissiveMap) {
    mat.emissive.copy(mat.color).multiplyScalar(emit);
  }
  mat.needsUpdate = true;
}
// 970: معاملات أرضية ضل الأصول — التكستشر بيفضل زي ما هو، الألوان بتتفتح والظل ميبقاش أسود صريح
const ASSET_LIFT = 0.30;
const ASSET_EMIT = 0.05;
const _ASSET_WHITE = new THREE.Color(0xffffff);
function isAssetMesh(m) {
  const mat = m.material;
  if (!mat || Array.isArray(mat)) return true;
  if (mat.isMeshStandardMaterial && mat.map && !mat.map.isCanvasTexture) return true;   // GLB من assets-env
  return false;
}
function upgradeMesh(m) {
  if (!m || !m.isMesh || S.processed.has(m)) return;
  S.processed.add(m);
  /* ٩٩١: ميشات الشيدر (قبة السما والأتموسفير) مش بتاخد ظل ولا بترميه */
  if (m.material && m.material.isShaderMaterial) { m.castShadow = false; m.receiveShadow = false; return; }
  m.castShadow = true;
  m.receiveShadow = true;
  if (m.userData && m.userData.ground) return;      // الأرض: مادتها ملك worldart/envar — بنقراها ومش بنكتبها
  /* ٩٠٨: الميش المدمج (userData.batched من حلقة الدمج في world.js) والميش اللي مادته مكتوبة
     ومقصودة (userData.kindOwned من interiors) — ممنوع lighting تستبدل موادهم.
     قبل كده rescan() كان بيدفع كل worldMeshes، وupgradeMesh كان بيحطّ matFor(normKind(kind)) عليهم،
     وnormKind بيرجّع 'default' لأي نوع مش في SURF (٩ أنواع بس). فالمظلة (awning_wood) والزجاج
     والقماش وميش من غير نوع كانوا كلهم بياخدوا **نفس المادة** من الكاش: لون 0xffffff + كانفس
     ALBEDO.default الحجري، وvertexColors مش متظبطة (false) — يعني ألابيدو باهت وتظليل التلامس
     بيروح. ده كان «شكل كرتون». والـPBR pass بيتخطى FLAT_KINDS فمفيش حاجة بترجّع 0x8A6A45. */
  if (m.userData && m.userData.kindOwned) return;   // مادة مكتوبة ومقصودة من موقع النداء (make() في interiors)
  /* ٩٠٨: نفس قاعدة pass الـPBR (world.js:2743): الأنواع اللي في FLAT_KINDS ليها لون مسطّح
     مقصود (المظلة، الزجاج، باب الخشب) وPBR بيتخطاها. lighting ما كانتش عارفة كده، فكانت
     بتاخد awning_wood (بنّي 0x8A6A45) وتحوّلها 'default' حجري باهت بمادة مشتركة. */
  {
    const rawKind = m.userData && m.userData.kind;
    if (rawKind && FLAT_KINDS[rawKind] != null) { _shadowFloor(m); return; }
    /* ٩٠٩: النوع اللي في PBR_FOR ملك pass الـPBR (تكستشر حقيقي + نرمال + روغنيس).
       lighting كانت بتستبدله بكانفس ٢٥٦ بلا حبيبات — ده اللي خلّى الحيطة «كرتون مرسوم».
       القاعدة: lighting بتملك بس الأنواع اللي الـPBR مش بيملكها. الفحص على النوع الخام
       قبل normKind، لأن normKind هي اللي كانت بتحوّل كل حاجة مش في SURF لـ'default'. */
    /* ٩١٠: الملك بالعضوية في نفس القايمة اللي pass الـPBR بيلفّ عليها، مش بالنوع لوحده —
       الميش اللي نوعه من أنواع الـPBR بس بره القايمة (١٢ ميش: ٣ default، ٤ metal، ٢ stone،
       ٣ foliage) كان بيقع في الفراغ ويقعد على مادة الباني من غير تكستشر. */
    if (pbrOwnsMesh(m, S.ctx && S.ctx.worldMeshes)) { _shadowFloor(m); return; }
  }
  /* 970: أصول GLB كانت معفية تمامًا من الترقية، فبقت بألابيدو غامق وroughness عالي وبتقع سودة في الضل
     (قياس: p5 نزل ٣١ → ٨ والأرض اللي تحت ١٦ بقت ١٨٫٨٪ من الكادر). مش بنستبدل تكستشرها — بنرفع أرضية
     الضل بس: تفتيح لون المادة ناحية الأبيض + سقف للروغنيس والميتال + emissive صغير بلون المادة نفسها. */
  if (isAssetMesh(m)) {
    const mat = m.material;
    if (mat && !Array.isArray(mat) && mat.isMeshStandardMaterial && !mat.userData._shAsset) {
      mat.userData._shAsset = 1;
      // 972: ممنوع نلمس color على أصل عنده خريطة ألبيدو — اللون بيتضرب في الخريطة فبيغسلها رمادي فلات.
      // ده نفس باج keepPBRMaps في wpnmesh. الأصول اللي لها map بتاخد أرضية emissive ثابتة بس.
      if (mat.color && mat.color.isColor && !mat.map) mat.color.lerp(_ASSET_WHITE, ASSET_LIFT);
      if (typeof mat.roughness === 'number') mat.roughness = Math.min(mat.roughness, 0.9);
      if (typeof mat.metalness === 'number') mat.metalness = Math.min(mat.metalness, 0.15);
      if (mat.emissive) {
        if (mat.map) mat.emissive.setScalar(ASSET_EMIT * 0.6);
        else if (mat.color && mat.color.isColor) mat.emissive.copy(mat.color).multiplyScalar(ASSET_EMIT);
      }
      mat.needsUpdate = true;
      S.assetLifted = (S.assetLifted || 0) + 1;
      _shadowFloor(m);
    }
    return;
  }
  const kind = normKind(m.userData && m.userData.kind, m);
  const old = m.material;
  const rep0 = old && old.map && old.map.repeat ? old.map.repeat.x : 1;
  const rep = bucketOf(rep0);
  const size = S.preset.tex;
  const aniso = S.preset.aniso;
  const surf = SURF[kind] || SURF.default;
  let tint = null;
  // الخشب: نحافظ على درجة اللون الأصلية بس مخفّفة (زي الأول، بس بقت جزء من مفتاح الكاش)
  if (kind === 'wood' && old && old.color && old.color.isColor) {
    tint = '#' + old.color.clone().lerp(new THREE.Color(0xffffff), 0.55).getHexString();
  }
  // وقت الماتش ممنوع كانفس جديد ولا مادة جديدة على الفريم: بنحط البديل المسخّن
  // وبنأجل الترقية لوقت فراغ. ده كان سبب تجميد لحظة القتل (ميش جديد بيظهر فجأة).
  const vc = geomHasColors(m.geometry);
  const hasCanvas = canvCache.has(kind + '|' + S.preset.tex + '|a') &&
    (S.preset.nScale <= 0 || canvCache.has(kind + '|' + S.preset.tex + '|n'));
  if (S.live && (!hasCanvas || !matCache.has(matKeyOf(kind, rep, tint, vc)))) {
    m.material = fallbackMat();
    S.deferred.push(m);
    S.upgradesLive++;
    S.meshes++;
    return;
  }
  const mat = matFor(kind, rep, surf, tint, vc);
  m.material = mat;
  S.meshes++;
}

// ---------- ٧. أرض الصحرا الممتدة + حلقة الكثبان ----------
function buildFloor() {
  if (S.floor || !S.scene) return;
  /* ٩٥٧: الساحة عندها أرضية حقيقية (حجر cracked_red من الماب). المستوي ٢٤٠٠×٢٤٠٠ ده كان
     بيعمل «صحرا مفتوحة» حوالين ساحة ٦٤×٦٤ = طبق طاير في صحرا، ولونه بيغطي الحجر.
     الساحة بس ممنوعة منه؛ البلدة زي ما هي بالحرف. الإزالة بتتكرر في update لو الخريطة
     ما كانتش معروفة وقت البناء (initAll بينده قبل تحميل الخريطة). */
  if (litKFor(mapIdFromGlobals(typeof window !== 'undefined' ? window : null)).saha) { S.floorSkipped = true; return; }
  // أرضية الصحرا: مادة تفاصيل من grounddetail (حبيبات ٤م + تباين لوني ٢٤٠م + ريبل في النرمال).
  // الكانفس القديم (sand بـrepeat ٦٠٠ على ٢٤٠٠م = بلاطة ٤م بمقاس ٥١٢) كان بيطلع لون واحد
  // مفلطح من قريب؛ ده بديله. البعد بيتحسب من مقاس المستوى نفسه (٢٤٠٠م).
  // ٨٥٧: لون الرمل النهائي كان جاي من صورة ground_sand_color.jpg نفسها (متوسطها 172,151,107
  // أي B−R −65) مش من أي لون في الكود — والمادة لونها أبيض. عشان كده vis-53/54 (اللي غيّروا
  // لون lighting_dunes) ما غيّروش الأرضية خالص، والبكسل فضل #996c39.
  // الحل: الخريطة تتقرا لومينانس (sat) وتتلوّن بهدف باهت (tint) — التفاصيل بتفضل، التشبّع البني بيروح.
  // الأرقام محسوبة في الفضاء الخطّي: L(الخريطة) ≈ 0.320، الهدف (0.76,0.73,0.66) sRGB = (0.538,0.484,0.393)
  // → tint = الهدف/اللومينانس = (1.68, 1.51, 1.23). أي تغيير هنا لازم يتقاس بالبكسل.
  const mat = sandGround({ sizeM: 2400, nearTile: 4.0, farTile: 26.47, macroTile: 240.0,
    fade0: 45, fade1: 170, normalScale: 1.0, roughness: 0.97,
    sat: 0.15, tint: [1.68, 1.51, 1.23] });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400, 16, 16), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = -0.45;
  m.receiveShadow = false; m.castShadow = false;
  m.name = 'lighting_desert_floor';
  S.scene.add(m);
  S.floor = m;
}
// نصف قطر اللعب الفعلي: أبعد حرف في صناديق التصادم.
// حلقة الكثبان كانت مثبّتة على ٢٣٠–٤٧٠م، ودي كانت بتدخل جوه خرايط ٩٠٠م وتطلع في السما
// كشرايط رمل طويلة (الخريطة القديمة كانت ٢٥٠م فكانت بره اللعب). بقت بتتحرك مع حجم الخريطة.
function duneRadius() {
  const bx = S.ctx && S.ctx.boxes;
  let m = 0;
  if (bx) for (let i = 0; i < bx.length; i++) {
    const b = bx[i]; if (!b) continue;
    const e = Math.max(Math.abs(b.x) + (b.w || 0) / 2, Math.abs(b.z) + (b.d || 0) / 2);
    if (e > m) m = e;
  }
  // صناديق التصادم بتقف عند الحيطة، والخريطة نفسها أوسع (٩٠٠م). الحلقة كانت بتعدّي فوق
  // اللاعب في الأركان فيبان وش الرملة من تحت غامق — بنقرا أكبر أرضية كمان.
  const gm = (S.ctx && S.ctx.worldMeshes) || [];
  for (let i = 0; i < gm.length; i++) {
    const o = gm[i];
    if (!o || !o.userData || !o.userData.ground || !o.geometry || !o.geometry.parameters) continue;
    const e = Math.max(Math.abs(o.position.x) + (o.geometry.parameters.width || 0) / 2,
      Math.abs(o.position.z) + (o.geometry.parameters.depth || 0) / 2);
    if (e > m) m = e;
  }
  return m > 40 ? m : 230;
}

function buildDunes() {
  if (S.dunes || !S.scene) return;
  const AN = 96, R0 = duneRadius();
  // أول صف بره قطر الخريطة (الركن ≈ R0×١.٤٢) عشان الرملة متعديش فوق اللاعب
  const IN = Math.max(R0 + 90, R0 * 1.42 + 30);
  const rows = [IN, IN + 80, IN + 180, IN + 290];
  const pos = [], idx = [];
  const ridge = a => 0.5 + (Math.sin(a * 3.1) * 0.5 + Math.sin(a * 7.3 + 1.7) * 0.28 + Math.sin(a * 13.7 + 4.1) * 0.16) * 0.5;
  for (let r = 0; r < rows.length; r++) {
    for (let i = 0; i < AN; i++) {
      const a = i / AN * Math.PI * 2;
      const h = r === 0 ? 0 : (r === 1 ? 6 + ridge(a) * 10 : r === 2 ? 10 + ridge(a + 0.7) * 22 : 16 + ridge(a + 1.9) * 30);
      pos.push(Math.sin(a) * rows[r], h, Math.cos(a) * rows[r]);
    }
  }
  for (let r = 0; r < rows.length - 1; r++) {
    for (let i = 0; i < AN; i++) {
      const a = r * AN + i, b = r * AN + (i + 1) % AN, c = (r + 1) * AN + i, d = (r + 1) * AN + (i + 1) % AN;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  // ٨٥٤: تدرّج قاعدة — الرمل عند الأرض أغمق (تلامس) وبيفتح مع الارتفاع، عشان السطح مايبقاش لوح مسطح
  {
    const shade = [0.70, 0.84, 0.93, 1.0], col = [];
    for (let r = 0; r < rows.length; r++) for (let i = 0; i < AN; i++) {
      const j = 0.97 + 0.06 * Math.sin(i * 1.7 + r * 2.3);
      const v = shade[r] * j;
      col.push(v, v, v * 0.996);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    // ٨٥٣: الرمل كان 0xd8bd90 (B−R −72) وبيقرا برتقالي زي صندوق لعبة. بقى باهت ممحي (B−R ≈ −22)
    // ٨٥٧: الخريطة الإجرائية (212,182,138 → B−R −74) كانت بتضرب في اللون الباهت فترجّعه بنّي.
    // الكثبان بعيدة (٥٤٠م+) وتفاصيلها مش بتتشاف؛ اللون + تدرّج الرؤوس هو اللي بيوصل للعين.
    color: 0xc2b9a8, roughness: 1.0, metalness: 0, vertexColors: true,
  });
  const m = new THREE.Mesh(geo, mat);
  m.name = 'lighting_dunes';
  m.receiveShadow = false; m.castShadow = false;
  S.scene.add(m);
  S.dunes = m;
}

// ---------- ٨. غبار في الهوا ----------
function buildDust() {
  const n = S.preset.dust;
  if (S.dust) { S.scene.remove(S.dust); S.dust.geometry.dispose(); S.dust.material.dispose(); S.dust = null; }
  if (!n || !S.scene) return;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 70;
    pos[i * 3 + 1] = Math.random() * 16;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 70;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffe6c0, size: 0.16, sizeAttenuation: true, map: dotTex(), alphaTest: 0.04,
    transparent: true, opacity: 0.28, depthWrite: false, fog: true,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.name = 'lighting_dust';
  S.scene.add(pts);
  S.dust = pts;
  S.dustGeo = geo;
}


// ---------- ٨أ. ضوء فصل اللاعب عن الرمل ----------
// اللاعب ألوانه غامقة والرمل أسطع منه بكتير، فبيطلع سيلويت. الحل مش رفع الرمل ولا تفتيح
// الماتيريال: ضوءين بس بيشتغلوا على اللاعب —
// rim: ضوء دافي واطي من ضهر اللاعب (١٠ درجات) بيدّي حرف فاتح حوالين الشكل وبيوصل
// للأوجه الرأسية بس، فالأرض (أفقية) بتاخد منه أقل من ٣٪.
function buildCharLights() {
  if (!S.scene) return;
  if (!S.rim) {
    S.rim = new THREE.DirectionalLight(0xffe0b0, 0);
    S.rim.castShadow = false; S.rim.name = 'lighting_rim'; S.rim.intensity = S.rimI;
    S.scene.add(S.rim); S.scene.add(S.rim.target);
  }
}

// ---------- ٨ب. نجوم ----------
// نجوم الـHDRI مطبوخة في التكستشر، ومفيش طريقة نطفّيها بالشيدر. بنشيلها من البكسلات مرة
// واحدة عند التحميل، وبعدين نرسم طبقة نجوم ليها كثافة بتتبع انخفاض الشمس: صفر طول
// النهار وعند الغروب، كاملة بالليل. (نجوم الصبح كانت بتعدّي من فوق قبة النهار.)
function dotTex() {
  const c = canvasOf(32), g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function buildStars() {
  if (S.stars) { S.scene.remove(S.stars); S.stars.geometry.dispose(); S.stars.material.dispose(); S.stars = null; }
  if (!S.scene) return;
  const N = 900, R = 460;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    // فوق الأفق بشوية (مش في الشريط اللي الدونات البعيدة بتمسحه)، وكثافة أعلى فوق
    const y = 0.09 + Math.pow(Math.random(), 0.8) * 0.90;
    const r = Math.sqrt(Math.max(0, 1 - y * y)), a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r * R; pos[i * 3 + 1] = y * R; pos[i * 3 + 2] = Math.sin(a) * r * R;
    const b = 0.30 + Math.random() * 0.70;               // سطوع متفاوت عشان مش شبكة نقط متساوية
    col[i * 3] = b; col[i * 3 + 1] = b; col[i * 3 + 2] = Math.min(1, b * 1.06);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 2.1, sizeAttenuation: false, map: dotTex(), vertexColors: true,
    transparent: true, opacity: 0, depthWrite: false, depthTest: true,
    fog: false, blending: THREE.AdditiveBlending,
  });
  mat.toneMapped = false;
  const pts = new THREE.Points(geo, mat);
  pts.name = 'lighting_stars'; pts.frustumCulled = false; pts.renderOrder = 4; pts.visible = false;
  S.scene.add(pts); S.stars = pts;
}

// ---------- ٩. ورق النخل (foliage) — بدل الكورة الخضرا الناعمة ----------
function foliageAlbedo(size) {
  const c = canvasOf(size), g = c.getContext('2d'), img = g.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    const leaf = fbm(u * 9, v * 9, 9, 3, 121);
    const vein = Math.abs(Math.sin((u * 7 + v * 3 + leaf) * Math.PI * 3)) < 0.12 ? 1 : 0;
    const shade = (h2(x, y, 123) - 0.5) * 16;
    let r = 92 + leaf * 50 + shade, gg = 132 + leaf * 62 + shade, b = 64 + leaf * 34 + shade;
    if (vein) { r *= 0.72; gg *= 0.8; b *= 0.7; }
    const i = (y * size + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
ALBEDO.foliage = foliageAlbedo;
HEIGHT.foliage = (u, v, x, y) => fbm(u * 9, v * 9, 9, 3, 121) * 1.0 + (h2(x, y, 123) - 0.5) * 0.4;
SURF.foliage = { r: 0.84, m: 0.0, ns: 0.85 };

// ---------- ١٠. تطبيق الجودة ----------
function disposeTexCache() {
  for (const t of texCache.values()) t.dispose();
  texCache.clear(); canvCache.clear();
  S.texCount = 0;
}
function applyQuality(q) {
  if (!PRESETS[q]) q = 'mid';
  S.quality = q;
  S.preset = PRESETS[q];
  const R = S.renderer, sun = S.sun, scene = S.scene;
  if (R) {
    R.toneMapping = THREE.ACESFilmicToneMapping;
    R.toneMappingExposure = S.preset.exposure * (S.tod ? S.tod.exp : 1) * EXPO_K * expoK();   // ٨٦٩
    R.shadowMap.enabled = !!S.preset.shadow;
    R.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  if (sun) {
    sun.castShadow = !!S.preset.shadow;
    if (sun.shadow.mapSize.x !== S.preset.shadowSize) {
      sun.shadow.mapSize.set(S.preset.shadowSize, S.preset.shadowSize);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    // ٩١٩: المِلكية الوحيدة للـbias بقت هنا. كان main.js:100-101 بيكتب bias=-0.0006 و
    // normalBias=0.02 وقت الإنشاء، والملف ده بيكتب -0.00035 و0.02/0.035 في applyQuality —
    // فالقراءة بتاعة نفس الهيد بتطلع رقمين حسب مين اتنفّذ آخر مرة. اتشالوا من main.js.
    // المدى بيفضل ±٩٠ على mid/high (بيتبع اللاعب، ومدى أضيق = ظلال بتختفي)، و±٦٠ على low
    // لأن ١٠٢٤ على ±٩٠ = ٠.١٧٦م/تكسيل وده اللي بيعمل الـacne. الأرقام:
    //   mid/high: ٢٠٤٨ على ±٩٠ = ٠.٠٨٨م/تكسيل → normalBias ٠.١٣٢
    //   low:      ١٠٢٤ على ±٦٠ = ٠.١١٧م/تكسيل → normalBias ٠.١٧٦
    S.shadowExt = q === 'low' ? 60 : 90;
    // ٩٦٦: الـtexel من مقاس الماب الفعلي مش من الـpreset. الماب كانت بتتعمل ١٠٢٤ والـbias
    // محسوب على ٢٠٤٨ → نص القيمة → acne على الأرض (شريط عريض عند منتصف المسافة).
    const _msz = (sun.shadow.mapSize && sun.shadow.mapSize.x) || S.preset.shadowSize;
    const texel = (2 * S.shadowExt) / _msz;
    sun.shadow.camera.left = -S.shadowExt; sun.shadow.camera.right = S.shadowExt;
    sun.shadow.camera.top = S.shadowExt; sun.shadow.camera.bottom = -S.shadowExt;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 400;
    sun.shadow.bias = -0.00035;
    sun.shadow.radius = q === 'low' ? 2 : 6;   // الظل بقى ناعم الحافة (PCF بقطر أكبر) — زي ظل الشمس الحقيقي
    sun.shadow.normalBias = +(texel * 1.5).toFixed(3);   // ٩١٩: من مقاس التكسيل مش رقم محفوظ
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.needsUpdate = true;
  }
  if (scene && scene.fog) {
    scene.fog = new THREE.FogExp2(scene.fog.color ? scene.fog.color.clone() : new THREE.Color(0xe4cda4), (S.tod ? S.tod.fog : 0.0025) * fogQ());
  }
  // سحاب: يتفعّل حسب الجودة
  if (S.preset.cloud > 0) {
    skyUniforms.uCloudTex.value = ensureCloudTexture();
    skyUniforms.uCloud.value = S.preset.cloud;
  } else {
    skyUniforms.uCloud.value = 0;
  }
  if (S.sky && S.sky.material) S.sky.material.needsUpdate = true;
  // إعادة بناء المواد بالمقاس الجديد
  disposeTexCache();
  clearMats();
  S.deferred.length = 0;
  S.processed = new WeakSet();
  S.meshes = 0;
  S.queue = [];
  if (S.floor) { if (S.floor.material) S.floor.material.dispose(); S.scene.remove(S.floor); S.floor.geometry.dispose(); S.floor = null; }
  if (S.dunes) { if (S.dunes.material) S.dunes.material.dispose(); S.scene.remove(S.dunes); S.dunes.geometry.dispose(); S.dunes = null; }
  buildFloor();
  buildDunes();
  buildDust();
  buildStars();
  if (S.tod) applyTOD(S.hour);
  rescan();
}

// كثافة الضباب بتيجي من جدول وقت اليوم (مش من قيمة ثابتة). الجودة الواطية بتزوّد شوية
// عشان تخفي ظهور الأجسام البعيد.
function fogQ() { return 1.0; }   // ٧٩٥: الهيز بقى من لون السماء مش من كثافة الضباب   // ٧٨٤: low مكانش ياخد ضباب أكتر من mid   // ٧٧٩: الضباب كان تقيل (0.0071) فبياكل تفاصيل البعيد   // ٧٦٠: عمق أعمق — البعيد ياخد لون الأفق   // ٧٤٢: عمق جوي أقوى — الساحة ١٠٤م محتاجة ضباب يقرّب البعيد

// ---------- ١١. وقت اليوم ----------
/* ٩٥١: معاملات الإضاءة حسب الخريطة. الساحة بس (نفس قاعدة التنت): المحيط ×٠٫١٩ والشمس ×١٫١٥،
   وأي خريطة تانية (البلدة) ×١ بالحرف. دالة نقية عشان تتختبر من غير متصفح. */
export function litKFor(mapId) {
  const saha = /arena_saha/.test(String(mapId || ''));
  /* ٩٥٤: ٠٫١٩ خلّى الوشوش الرأسية اللي مش في الشمس تترندر ~٥/٢٥٥ (سودة مش رمادي).
     الرفع موزّع: محيط ٠٫٤٠ (أرضية)، هيمي ٠٫٧٥ (سما/أرض = تدرّج مش مسطّح)،
     والفيل الاتجاهي (S.fill، مش بياخد ظل) ×٦ عشان الوشوش الرأسية يبقى فيها شكل مش فلات.
     الإجمالي مع المالئ ~١٫٠٧ — لسه أقل من ١٫٩٧٨ اللي كان مسطّح. */
  return { saha, ambK: saha ? 0.34 : 1, hemiK: saha ? 0.60 : 1, sunK: saha ? 1.15 : 1, fillK: saha ? 4.2 : 1, sky: saha };
}
function applyTOD(h) {
  S.hour = h;
  const p = todAt(h);
  S.tod = p;
  sunDir(h, S.sunDir);
  skyUniforms.uTop.value.copy(p.zen);
  skyUniforms.uHor.value.copy(p.hor);
  skyUniforms.uGnd.value.copy(p.gnd);
  skyUniforms.uSunCol.value.copy(p.sun);
  skyUniforms.uHazeCol.value.copy(p.hor).lerp(p.sun, 0.45);
  skyUniforms.uHaze.value = 0.20 + clamp(1 - Math.abs(p.sunI) * 0.28, 0, 1) * 0.18;   // ٨٢٧: أقل عشان التدرّج يبان
  skyUniforms.uSunDir.value.copy(S.sunDir);
  /* ٩٥١: الوالد قرا من الفريم إن الإضاءة مسطحة: amb 1.978 ≈ ضعف الشمس، فالظل بيختفي.
     الساحة بس (البلدة زي ما هي — نفس قاعدة التنت): المحيط ×٠٫١٩ (١٫٣٠٨+٠٫٦٧ → ~٠٫٤٤، مع ٠٫٠٨ مالئ مش بتاعي)
     والشمس ×١٫١٥. التعريض ما اتلمسش.
     ٩٥٢: التعريف لازم يبقى في نطاق applyTOD نفسه — كان جوّه بلوك if (S.sun) والاستخدام تحت البلوك
     (S.amb / S.hemi) بيرمي ReferenceError: _ambK is not defined ويوقف الإضاءة كلها. */
  /* ٩٥٣: القرار بقى في litKFor(معرّف الخريطة). applyTOD بيتنده مرة واحدة من initAll قبل ما
     الخريطة تتحمّل، فقراءة الخريطة هنا كانت بترجع فاضي والساحة كانت بتاخد أرقام البلدة
     (__LIGHTS قاس 1.308 على الساحة بعد التعديل = ×١). update بيعيد النداء أول ما الـmap id يتغيّر. */
  const _lit = litKFor(mapIdFromGlobals(typeof window !== 'undefined' ? window : null));
  const _ambK = _lit.ambK;
  const _sunK = _lit.sunK;
  const _hemiK = _lit.hemiK;
  const _fillK = _lit.fillK;
  if (S.sun) {
    // ٨٦٥: الشمس أدفأ ١٦٪ ناحية #ffd2a0 — كانت أبيض تقريباً (#fff5e9) فكل حاجة نفس القيمة
    S.sun.color.copy(p.sun).lerp(_cA.setHex(0xffd2a0), 0.16);
    // جدول الأوقات كان مكتوب والساعة متثبّتة على ١٠.٥، فصفوف بعد ١٨:٠٠ كانت لسه بتنوّر
    // الأرض بقوة والشمس تحت الأفق أصلاً (الأرض نهار والسما ليل). الضوء دلوقتي بيتبع القوس:
    // منحدر ناعم بين ٧° تحت الأفق و٣° فوقه، وصفر لما الشمس تغرب فعلاً.
    const f = clamp((S.sunDir.y + 0.12) / 0.18, 0, 1);
    const sunF = f * f * (3 - 2 * f);
    S.sun.intensity = p.sunI * 3.40 * sunF * _sunK;   // ٩١٩: ٢٫١٠ ← ٢٫٦٠ (مع رفع المحيط، عشان الشمس تفضل >١٨٠)
    S.sun.castShadow = !!S.preset.shadow && p.sunI * sunF > 0.25;
  }
  // ٧٤٢: نص الـambient — ده كان سبب «الإضاءة المسطحة»
  if (!S.amb && S.scene) { S.amb = new THREE.AmbientLight(0x9fb2c6, 0.0); S.scene.add(S.amb); }
  // ٨٤٢: تشبّع ٠٫٦٥ على ألوان الإضاءة (كان فلتر على الكانفس بيغسل السما كمان)
  try { desat(p.hemiSky, 0.35); desat(p.hemiGnd, 0.35); desat(p.sun, 0.65); desat(p.gnd, 0.65); } catch (e) {}
  // ٩١٩: ٠٫١٥ ← ١٫١٠. الهدف مقاس على نفس البكسلات: أبيض خرساني بلا ظل ٣٨ ← ٩٠–١٢٠، وبالظل ٢١ ← >٤٠،
  // وفي الشمس >١٨٠. المقاس من فريم ١٣:٣٠ عند ٠٫٣٤: p95 = ١٢٥ (شمس) وp25 = ٣٩ (ضل) — يعني التمن
  // محتاج ~٣× في الخطي والنهار ~١.٥×، فالاتنين اتحركوا. التعريض زي ما هو ٠.٩٩٧ (ماتلمسش).
  if (S.amb) { S.amb.color.setHex(0x8A7E6C); S.amb.intensity = 1.10 * (p.hemiI || 1) * _ambK; }   // ٨٦٥: ٠٫٢٢ ← ٠٫١٥   // ٨٤٦: كان ٠٫٥٩ × hemiI بلون بارد  // ٧٩٦: الظل يبقى رمادي مزرق مش أسود
  // ٩١٩: ٠.٢٠ ← ٠.٦٠. القياس: إطفاء الظل كله حرّك الضل ١٢ نقطة بس، والمحيط اترفع ٧.٣× وحرّك الـmean ١٦٪ —
  // يعني الضل بيتغذى من الهيمي والبيئة مش من S.amb. الهدف: أبيض في الضل ٩٠–١٢٠.
  if (S.hemi) { S.hemi.color.copy(p.hemiSky); S.hemi.groundColor.copy(p.hemiGnd); S.hemi.intensity = p.hemiI * 0.60 * _hemiK; }
  // ٩١٩و: المحيط ممكن يكون أكتر من لايت واحد (S.amb هنا + FILL_AMBIENT في main.js:1575)،
  // وأي قياس بياخد آخر واحد بيطلع رقم غلط (تقرير ٠٩:٢٢ طبع ٠.٠٨ بدل ١.٣١). الملخّص بيجمعهم.
  if (S.scene && !window.__LIGHTS) window.__LIGHTS = () => summarizeLights(S.scene);   // ٨٦٥: ٠٫٣٠ ← ٠٫٢٠   // ٨٤٦: ٠٫٤٨ ← ٠٫٣٠   // ٧٦٠: ظل أغمق = كونتراست
  // أرضية للوش المظلوم: ضوء مالئ بارد من ناحية عكس الشمس، عشان الحيطة اللي في الضل تفضل حيطة مش فاضي
  if (S.fill) { S.fill.intensity = (0.06 + p.hemiI * 0.05) * _fillK; try { S.fill.color.setHex(0xC8CFD8); } catch (e) {} }   // ٨٤٦: كان 0x8fb0d8 بقوة ٠٫٣١
  if (S.scene) {
    // ٨٧٦: الضباب بقى ملك hazeLock وحده (FogExp2 + كثافة ٠٫٠٠٣٢ + لون أفق السما).
    // السطرين اللي كانوا هنا بيعملوا Fog خطي (40, 520) كل فريم، وhazeLock بعدهم كان بيرجّع
    // FogExp2 — يعني كل فريم كان بيتبني كائن ضباب جديد، وكانت التلات أنظمة بتتناوب.
    if (S.scene.background && S.scene.background.isTexture) { /* سماء HDRI هي المسؤولة */ }
    else if (S.scene.background && S.scene.background.isColor) S.scene.background.copy(p.hor);
    else S.scene.background = p.hor.clone();
  }
  if (S.renderer) S.renderer.toneMappingExposure = S.preset.exposure * p.exp * EXPO_K * expoK();   // ٨٦٩
  // ٧٩٦: تشبّع المشهد −٣٥٪ (ببجي باهتة) — فلتر على الكانفس، الـHUD مش متأثر
  // ٨٤٢: الفلتر كان بيمسح لون السما والأفق كمان. التشبّع بقى على ألوان الإضاءة بس
  try { const cv = S.renderer && S.renderer.domElement; if (cv && cv.style.filter) cv.style.filter = ''; } catch (e) {}
  try { applyAtmos(p); } catch (e) { console.warn('[lighting] atmos', e && e.message || e); }
  hazeLock();
}


// ---------- ١١ب. باس الجو (golden hour) ----------
// سماء الـHDRI بتتلف عشان شمسها تطابق اتجاه ضوء الشمس الحقيقي، وفوقها قبة شفافة
// بتضيف: ضباب أفق بلون الضباب نفسه (فالسما والأرض يذوبوا في بعض)، تدفئة ناحية الشمس، وهالة.
const HDRI_SUN = { u: 0.5996, el: 18.46 };   // اتقاست من ملف sky_desert_2k.hdr (أسطع بكسل)
const ATM_VERT = `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; }`;
const ATM_FRAG = `
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir, uHaze, uWarm, uGlow, uBase, uBaseZen, uGndCol, uHor;
uniform float uBaseA, uHazeA, uHazeK, uTint, uGlowA;
void main(){
  vec3 d = normalize(vDir);
  float e = d.y;
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  float ah = e < 0.0 ? 1.0 : uHazeA * exp(-e * uHazeK);
  // ٨٩١: تحت خط الأفق ah = ١ بالظبط، فالدوم كان بيرسم لون واحد ثابت على نصف الكرة السفلي
  // (شريط كريمي ١٠٠+ بكسل بحرف حاد في كل لقطة). الضباب بقى بيتحوّل للون الضباب الجوي
  // كل ما ننزل تحت الخط: الهالة تفضل عند اللحام، والفرشة المسطحة تبقى تدرّج.
  vec3 hz = mix(uHaze, uGndCol, clamp(-e * 6.0, 0.0, 1.0));
  float at = uTint * pow(sd, 6.0) * (1.0 - smoothstep(0.0, 0.5, e));
  // من غير قرص حاد عند الشمس: الـHDRI هو اللي بيرسم قرص الشمس، والدوم كان بيرسم دايرة
  // برتقالي فوقه/جنبه (الشبح) — بنسيب هالة واسعة بس، وأقصى ألفا ٠.٨٥ عشان تفضل شفافة.
  float ag = clamp(uGlowA * (0.16 * pow(sd, 12.0) + 0.22 * pow(sd, 160.0)), 0.0, 0.85);
  // تدرّج رأسي: قريب من الأبيض عند الأفق ← أزرق مفكوك عند الزنيت (بيبان بس لما uBaseA > 0)
  // الأزرق بيمسك لحد ٢٠° فوق الأفق، والغسيل بيبدأ في آخر ٢٠° بس
  // ٨٩٧: لون الأفق = لون الضباب نفسه (uHor) مش uBase الفاتح. قبل كده الأفق كان بيقعد على
  // (178,182,187) L≈182 — أفتح من أي جبل قدامه، فبيتقري ورقة مرسومة. دلوقتي الأفق = الضباب بالتعريف.
  vec3 base = mix(uHor, uBaseZen, smoothstep(0.0, 0.95, e));   // ٨٦٧: ٠٫٥٢ ← ٠٫٩٥ — الأزرق الغامق يوصل الزنيت مش ٣١°
  float ab = uBaseA * (1.0 - 0.5 * sd);
  float a = 1.0 - (1.0 - ab) * (1.0 - ah) * (1.0 - at) * (1.0 - ag);
  vec3 c = (base * ab + hz * ah * (1.0 - ab) + uWarm * at * (1.0 - ah) * (1.0 - ab) + uGlow * ag * (1.0 - ah) * (1.0 - at) * (1.0 - ab)) / max(a, 1e-4);
  // 971: خليط الأزرق بالبيج كان بيمرّ بلون زيتوني/تركوازي (شريط عند الأفق). الأخضر ممنوع يعدي
  // أكبر القناتين — الأزرق يفضل أزرق والبيج يفضل بيج، من غير لون تالت في النص.
  c.g = min(c.g, max(c.r, c.b) * 0.99);
  gl_FragColor = vec4(c, a);
}`;
const atmU = {
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uHaze: { value: new THREE.Color(0xe0b985) }, uWarm: { value: new THREE.Color(0xff9a4a) }, uGlow: { value: new THREE.Color(0xffc27a) },
  uBase: { value: new THREE.Color(0x4a8fe6) }, uBaseZen: { value: new THREE.Color(0x6f9ac8) }, uGndCol: { value: new THREE.Color(0x5e95d6) }, uHor: { value: new THREE.Color(0x6f9ac8) }, uBaseA: { value: 0.0 },
  uHazeA: { value: 0.92 }, uHazeK: { value: 7.5 }, uTint: { value: 0.30 }, uGlowA: { value: 0.75 },
};
function buildAtmos() {
  if (S.atmos || !S.scene) return;
  const m = new THREE.Mesh(new THREE.SphereGeometry(580, 32, 16), new THREE.ShaderMaterial({
    uniforms: atmU, vertexShader: ATM_VERT, fragmentShader: ATM_FRAG,
    side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: true, fog: false,
  }));
  m.name = 'lighting_atmos'; m.frustumCulled = false; m.renderOrder = 5;
  m.castShadow = false; m.receiveShadow = false;   // ٩٩١: قبة ٥٨٠م مش بترمي ظل
  S.scene.add(m); S.atmos = m;
}
const _cOr = new THREE.Color(), _cWh = new THREE.Color();
const _hd = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _eu = new THREE.Euler();
function alignHdri(sd, p) {
  const sc = S.scene; if (!sc || !sc.background || !sc.background.isTexture) return;
  // اتجاه شمس الـHDRI الأصلي
  const a0 = (HDRI_SUN.u - 0.5) * 2 * Math.PI, e0 = HDRI_SUN.el * Math.PI / 180;
  _hd.set(Math.cos(a0) * Math.cos(e0), Math.sin(e0), Math.sin(a0) * Math.cos(e0));
  const at = Math.atan2(sd.z, sd.x), et = Math.asin(clamp(sd.y, -1, 1));
  // ميل: نغيّر ارتفاع الشمس حوالين محور أفقي عمودي على اتجاهها، ثم لف حوالين Y لمطابقة الاتجاه
  const ax = new THREE.Vector3(-Math.sin(a0), 0, Math.cos(a0));
  _q1.setFromAxisAngle(ax, -(et - e0));
  _q2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a0 - at);
  const q = _q2.multiply(_q1);
  if (S.hdriSign < 0) q.invert();
  _eu.setFromQuaternion(q, 'YXZ');
  if (sc.backgroundRotation) sc.backgroundRotation.copy(_eu);
  if (sc.environmentRotation) sc.environmentRotation.copy(_eu);
}

// قرص شمس الـHDRI قيمه ٦٤٠ ألف فبيطلع بقعة بيضا كبيرة: بنقص أعلى القيم حوالين الشمس مرة واحدة (الخلفية بس، البيئة اتحسبت قبل كده)
function clampSunDisc(tex) {
  if (!tex || tex.userData.__clamped || !tex.image || !tex.image.data) return;
  tex.userData.__clamped = true;
  const d = tex.image.data, w = tex.image.width, h = tex.image.height;
  const half = d instanceof Uint16Array;
  const cx = Math.round(HDRI_SUN.u * w), cy = Math.round((0.5 - HDRI_SUN.el / 180) * h);
  const rx = Math.round(w * 0.05), ry = Math.round(h * 0.12);
  const DM = THREE.DataUtils;
  const MAXV = 6.0;
  for (let y = Math.max(0, cy - ry); y < Math.min(h, cy + ry); y++) {
    for (let x = Math.max(0, cx - rx); x < Math.min(w, cx + rx); x++) {
      const i = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const v = half ? DM.fromHalfFloat(d[i + c]) : d[i + c];
        if (v > MAXV) d[i + c] = half ? DM.toHalfFloat(MAXV) : MAXV;
      }
    }
  }
  tex.needsUpdate = true;
}
// شيل النجوم المطبوخة من صورة الـHDRI: نجمة = بكسل أسطع بكتير من متوسط مربّعه.
// مرة واحدة على نصف الكرة العلوي، ومفيش لمس لحوالين قرص الشمس.
function stripStars(tex) {
  if (!tex || tex.userData.__nostars || !tex.image || !tex.image.data) return;
  tex.userData.__nostars = true;
  const d = tex.image.data, w = tex.image.width, h = tex.image.height;
  const half = d instanceof Uint16Array, DM = THREE.DataUtils;
  const val = (i) => half ? DM.fromHalfFloat(d[i]) : d[i];
  const set = (i, v) => { d[i] = half ? DM.toHalfFloat(v) : v; };
  const B = 4, bw = Math.ceil(w / B), bh = Math.ceil((h / 2) / B);
  const avg = new Float32Array(bw * bh);
  const lum = new Float32Array(w * (h >> 1));
  for (let y = 0; y < (h >> 1); y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const L = 0.2126 * val(i) + 0.7152 * val(i + 1) + 0.0722 * val(i + 2);
      lum[y * w + x] = L;
      avg[((y / B) | 0) * bw + ((x / B) | 0)] += L;
    }
  }
  for (let i = 0; i < avg.length; i++) avg[i] /= (B * B);
  const cx = Math.round(HDRI_SUN.u * w), cy = Math.round((0.5 - HDRI_SUN.el / 180) * h);
  const ex = Math.round(w * 0.16), ey = Math.round(h * 0.16);
  let n = 0;
  for (let y = 0; y < (h >> 1); y++) {
    for (let x = 0; x < w; x++) {
      if (Math.abs(x - cx) < ex && Math.abs(y - cy) < ey) continue;   // قرص الشمس
      const L = lum[y * w + x], b = avg[((y / B) | 0) * bw + ((x / B) | 0)];
      if (L > b * 3 + 0.03) {
        const i = (y * w + x) * 4, k = b / Math.max(L, 1e-6);
        set(i, val(i) * k); set(i + 1, val(i + 1) * k); set(i + 2, val(i + 2) * k);
        n++;
      }
    }
  }
  tex.needsUpdate = true;
  if (n) console.log('[lighting] stars stripped from HDRI:', n, 'px');
}
// ٧٩٥: قفل الهيز — لون الضباب والسماء رمادي وردي باهت #8E8282 زي لوحة علي
function hazeLock() {
  if (!S.scene) return;
  // ٨٦٦: الضباب كان لون ثابت #93A6B5 (رمادي) ومدى ٤٠–٣٢٠م — والأرضية ٢٤٠٠م والكاميرا بتقص
  // عند ٦٠٠م، فكل حاجة بعد ٣٢٠م كانت بتتشبع بالرمادي بدل لون السما، والأرض كانت بتخلص في
  // خط حاد عند ٦٠٠. دلوقتي: لون الضباب = **نفس لون السما عند الأفق** اللي الشيدر بيرسمه
  // (atmU.uBase) — فالضباب والأفق بيمشوا سوا بالتعريف مش بالعين. والمدى ٦٠–٦٢٠م: أطول من
  // cam.far (٦٠٠) بشوية، فالأرض بتختفي في لون السما بدل ما تتقطع.
  const haze = new THREE.Color();
  // ٨٨١: لون الضباب بقى لون السما عند **منسوب الجبال** مش عند الأفق. السبب مقاس: لون الأفق
  // (0xA6D6F6) بيتخلط مع uHaze الدافي ٣٥٪ فيطلع (179,205,215) L=200، والسما فوق الجبال
  // في الفريم بتقرا L=135 — يعني الجبال كانت **أفتح من السما اللي وراها** فبقت شريط باهت.
  // دلوقتي: uBase ← uBaseZen بنسبة 0.45 = (96,146,200) L=139، أغمق من السما بـ٨٪ تقريبًا،
  // فالجبال بتقرا كتلة أغمق شوية من السما (فصل) بدل شريط أفتح (حرف).
  try { haze.copy(atmU.uBase.value).lerp(atmU.uBaseZen.value, 0.55); } catch (e) { haze.setHex(0x6092C8); }
  // ٨٧١: ٦٢٠ ← ٥٦٠. عند حد القص ٦٠٠م كان الضباب بيغطي ٩٦٫٤٪ بس ((600−60)/(620−60))
  // فـ٣٫٦٪ من لون الأرض كان لسه باين = الحرف المستقيم عند الأفق. بـ٥٦٠ التغطية ١٠٨٪ (بتتقصّ عند ١٠٠٪).
  // ٨٧٦: الضباب كان ليه نظامين في نفس الملف: FogExp2 بكثافة ٠٫٠٠٢٥ في سطر ٧٩٠،
  // وFog خطي هنا — وأي واحد بيشتغل بيوقف على مين اتنفّذ آخر مرة. دلوقتي واحد بس:
  // FogExp2 بكثافة واحدة، والكثافة هي الرافعة الوحيدة.
  // حلقات الجبال على ٢٨٠/٣١٠/٣٤٠م (camera.far ٦٠٠ × farMul) — الأرقام اللي وصلتني ٥٦٠/٦٢٠/٦٨٠
  // دي القطر مش نصف القطر. عند ٠٫٠٠٣٢: ضباب ٥٥٪ / ٦٢٪ / ٦٩٪ على التلات حلقات.
  const FOG_D = 0.0032;
  const _sandHaze = _sandHazeC;
  const _sahaHaze = _sahaHazeC;   // ٩٥٩: هوا ترابي أحمر للساحة بدل الرملي الباهت
  try {
    /* ٩٨٥: ضباب خطّي مش أُسّي. FogExp2 بيبدأ يضبّب من الصفر، فالشريط الجبلي على ٢٨٠-٣٤٠م
       بيوصل بحافة حادة؛ Fog(near, far) بيسيب ٦٠م الأول نضيفين وبعدها يتدرّج لحد ٤٢٠م
       (الكاميرا far ٦٠٠) — فخط الأفق بيدوب بدل ما يتقص بالسكينة. */
    const FOG_NEAR = 60, FOG_FAR = 420;
    if (!S.scene.fog || !S.scene.fog.isFog) S.scene.fog = new THREE.Fog(haze.getHex(), FOG_NEAR, FOG_FAR);
    S.scene.fog.near = FOG_NEAR; S.scene.fog.far = FOG_FAR;
    S.scene.fog.color.copy(haze);
    /* ٩٣٧: في الساحة الضباب بيتحوّل لهوا ترابي دافي — الأزرق (0x749bc6) كان بيصبغ كل
       البعيد موف. البلدة زي ما هي بالظبط. اللون ده على الضباب بس، والسما بتفضل زي ما هي. */
    const _mid = mapIdFromGlobals(window);
    const _mix = fogMixFor(_mid);
    /* ٩٥٩: الساحة أرضها حجر/تراب أحمر [156,108,69] (v5) — ضباب رملي باهت (0xc9b08a) كان بيخلّي
       كل اللي برّه الميش (٦٤م) يقرا رمل لآخر الأفق، لأن قبة السما تحت الأفق بتاخد لون الضباب نفسه
       (applyAtmos → uGndCol). القياس قبل: شريط الأرض (240,206,158) والسماء (124,125,96).
       البلدة (fogMixFor = 0) زي ما هي بالحرف. */
    if (_mix > 0) S.scene.fog.color.lerp(litKFor(_mid).saha ? _sahaHazeC : _sandHaze, _mix);

  } catch (e) {}
  if (S.scene.background && S.scene.background.isColor) S.scene.background.copy(haze);
}
function applyAtmos(p) {
  buildAtmos();
  /* ٩٥٥: سما الساحة — كانت رملية من فوق لتحت لأن قبة الأزرق (uBaseA) كانت بتشتغل
     بس لما الشمس تعدّي ٢٠° (dayK من ٠٫٣٥ لـ٠٫٧)، وساعتها ٦١٪ من الكادر كان HDRI رملي.
     الساحة بس: القبة الزرقا من أول ~٥° فوق الأفق، والأفق دافي دايماً (warmW ≥ ٠٫٣) مش أبيض.
     البلدة على نفس الأرقام القديمة بالحرف — السما مشتركة، فأي تغيير هنا per-map. */
  const _skySaha = litKFor(mapIdFromGlobals(typeof window !== 'undefined' ? window : null)).sky === true;
  const sd = S.sunDir;
  atmU.uSunDir.value.copy(sd);
  const k = clamp(1 - sd.y * 2.6, 0, 1);            // ١ = الشمس على الأفق
  // شريط أفق برتقالي رفيع (مش غطا على السما)
  // ٨٩٧: الهالة بقت بتتحسب تحت بعد ما uBase/uBaseZen يتحدّدوا — الدفء بيتحكم فيه k مش رقم ثابت
  atmU.uWarm.value.set(0xffa860);
  atmU.uGlow.value.copy(p.sun).lerp(_cWh.setHex(0xfff4e0), 0.5);
  atmU.uTint.value = 0.10 + 0.12 * k;
  atmU.uGlowA.value = 0.8;
  atmU.uHazeA.value = 0.88;
  atmU.uHazeK.value = 24;
  // شمس عالية = خلفية الـHDRI (سما ليل + نجوم) مش مناسبة للنهار. الدوم بيغطيها بلون السما
  // النهاري لما الشمس تعدي ٢٠°، وصفر عند golden hour فالشكل المعتمد مش بيتغير.
  const dayK = _skySaha ? clamp((sd.y - 0.08) / 0.20, 0, 1) : clamp((sd.y - 0.35) / 0.35, 0, 1);
  // ٨٢٩: كان ٠٫٩٦ = طبقة شبه معتمة بتغطي تدرّج السما بالكامل (عشان كده السما كانت لون واحد)
  atmU.uBaseA.value = dayK * 0.92;   // ٨٦٧: ٠٫٥٥ ← ٠٫٩٢ — كان ٤٥٪ من الـHDRI المسطح بيبان من تحت التدرّج
  // ٨٩١: سما تحت الأفق بتاخد لون الضباب الحقيقي (نفس لون S.scene.fog) بدل ما تفضل لون واحد
  try { atmU.uGndCol.value.copy(S.scene.fog && S.scene.fog.color ? S.scene.fog.color : _cWh.setHex(0x5e95d6)); } catch (e) {}
  if (dayK > 0.001) {
    // نهار: أفق شبه أبيض دافي ← أزرق مفكوك في الزنيت، وضباب عريض من غير حرف ظاهر
    // ٨٢٨: الأفق والسما كانوا رماديين ثابتين (0x9aa3a8 / 0x6e7f8c) — ده اللي كان بيمسح
    // تدرّج الـpreset خالص. دلوقتي بيمشوا مع p.hor / p.zen
    // ٨٣٤: شريط الأفق كان (110,126,143) والهدف ~(105,145,170) — رحنا ناحية السيان
    atmU.uBase.value.setHex(_skySaha ? 0x8FB8E8 : 0xA6D6F6);   // 975: الساحة أزرق أقل سيان — A6D6F6 (١٦٦,٢١٤,٢٤٦) مع الهوا الدافي بيدّي رمادي زيتوني
    atmU.uBaseZen.value.setHex(0x0A3F8F);   // ٨٣٤: زنيت غامق جدًا عشان يعدّي الفلتر
    atmU.uHazeK.value = (_skySaha ? 40 : 26) - 8.0 * dayK;   // 975: الساحة ٤٠ — الهوا يلزق في الأفق مش يفرش شريط
    atmU.uHazeA.value = _skySaha ? (0.44 - 0.11 * dayK) : (0.40 - 0.12 * dayK);   // 973: ٠٫٥٨ ← ٠٫٤٤  // ٨٣٠: كان ٠٫٧٠ = طبقة معتمة فوق التدرّج
    atmU.uWarm.value.copy(p.hor).lerp(_cWh.setHex(0xfff2e0), 0.0);   // ٨٤٥: وقفنا سحب الأفق ناحية أبيض الشمس — كان بياكل السيان
  }
  /* ٨٩٧: لون الأفق/الهالة — منسوب الشمس هو اللي بيحدد دفء الغروب.
     قبل كده كان `p.hor.lerp(0xf0a050, 0.55)` ثابت: برتقالي غروب في سما الظهر، والأفق بيطلع
     (178,182,187) L≈182 — أفتح من الحلقة البعيدة المضبّبة (94,136,174) L≈130، فالسما بتقرا
     أقرب من الجبال. دلوقتي: نهار = لون الضباب نفسه (uHor = uBase ← uBaseZen ٠٫٥٥، نفس وصفة
     hazeLock بالظبط)، والدفء (0.08 → 0.55) بيتحرّك مع k اللي معمول بنفس منحنى باقي الجدول.
     النتيجة بالحساب (ACES + grade): الظهر (103,137,176) L=133، والغروب (179,138,127) L=146. */
  const warmK = clamp(1 - sd.y * 2.6, 0, 1);
  const warmW = _skySaha ? (0.30 + 0.30 * warmK) : (0.08 + 0.47 * warmK);
  if (dayK > 0.001) atmU.uHor.value.copy(atmU.uBase.value).lerp(atmU.uBaseZen.value, 0.55);
  else atmU.uHor.value.copy(p.hor);
  // 974: في الساحة uHaze كان = ٣٠٪ برتقالي فوق أزرق الأفق → خليط زيتوني (الشريط الباهت عند الأفق).
  if (_skySaha) atmU.uHaze.value.setHex(0xe8c08a).lerp(_cOr.setHex(0xf0a050), clamp(warmK * 0.6, 0, 1));
  else atmU.uHaze.value.copy(atmU.uHor.value).lerp(_cOr.setHex(0xf0a050), warmW);

  // لون الضباب = لون السما عند الأفق بالظبط، عشان مفيش خط فاصل بين الأرض والسما
  if (S.scene && S.scene.fog) {
    // ٨٨١: كان uBase ← uHaze الدافي ٠٫٣٥ (L=200) — أفتح من السما اللي ورا الجبال (L=135)،
    // فالجبل المكتمل ضباب كان بيطلع شريط لبن. دلوقتي ← uBaseZen ٠٫٤٥ (L=139).
    if (dayK > 0.001) S.scene.fog.color.copy(atmU.uBase.value).lerp(atmU.uBaseZen.value, 0.55);
    else S.scene.fog.color.copy(atmU.uHaze.value);
    /* ٩٦٠: applyTOD بتحسب هوا الساحة الحمرا (٩٥٩) وبعدين applyAtmos بتكتب لون الضباب تاني
       من uBase/uBaseZen — الكتابة الأخيرة هي اللي بتفوز، والهوا الأحمر مكان بيوصل للشادر
       (قياس: S54 وS58 نفس الأرقام بالحرف). بنخلط هنا، في آخر كاتب، وقبة ما تحت الأفق
       (uGndCol) بتاخد نفس اللون فيبقى الفاضي حوالين البلاطة تراب أحمر مش رمل. */
    if (litKFor(mapIdFromGlobals(window)).saha) {
      S.scene.fog.color.lerp(_sahaHazeC, 0.8);
      try { atmU.uGndCol.value.copy(S.scene.fog.color); } catch (e) {}
    }
  }
  // نجوم: صفر طول النهار (الشمس فوق الأفق أو لسه قريبة منه) وكاملة لما تغرق ١٧°،
  // عشان مفيش نجوم في سما نهار ولا عند الغروب.
  const st0 = clamp((-0.12 - sd.y) / 0.18, 0, 1), starF = st0 * st0 * (3 - 2 * st0);
  if (S.stars) { S.stars.material.opacity = 0.95 * starF; S.stars.visible = starF > 0.01; }
  // غبار الرمل حاجة نهارية. بعد الغروب بيبان نقط فاتحة على الرمل الأسود، فبيتقفل مع الشمس.
  if (S.dust) {
    const du0 = clamp((sd.y + 0.05) / 0.15, 0, 1), dustF = du0 * du0 * (3 - 2 * du0);
    S.dust.material.opacity = 0.28 * dustF;
    S.dust.visible = dustF > 0.01;
  }
  const sc = S.scene;
  if (sc && sc.background && sc.background.isTexture) {
    // خريطة البيئة (IBL) صورة سما نهار. لو سبناها بكثافة ثابتة بتبقى بتنوّر الأرض
    // نهار كامل الساعة ٨ مساءً. بنخفّضها مع غروب الشمس، و١ عند golden hour فالشكل المعتمد زي ما هو.
    const sf0 = clamp((sd.y + 0.15) / 0.22, 0, 1), skyF = sf0 * sf0 * (3 - 2 * sf0);
    sc.backgroundIntensity = 0.56 * (0.15 + 0.85 * skyF);
    sc.environmentIntensity = 0.60 * (0.10 + 0.90 * skyF);   // 919
    clampSunDisc(sc.background);
    stripStars(sc.background);
    // نجوم الـHDRI مطبوعة في التكستشر نفسه، مفيش ترم في الشيدر يطفيها. بنغبّش الخلفية
    // لما الشمس تطلع (صفر عند golden hour فالشكل المعتمد زي ما هو) عشان النجوم تختفي في النهار.
    sc.backgroundBlurriness = clamp((sd.y - 0.30) * 3, 0, 0.4);
  }
  alignHdri(sd, p);
}


// main.js بيرجّع الشمس لـ(+38,+70,+26) حوالين اللاعب كل فريم (سطر 138 و901) فكان اتجاه الشمس ثابت ٥٨° وظل قصير.
// بنلف position.set بتاع الشمس بحيث أي كتابة من بره تطلع باتجاه الشمس الحقيقي.
// 966: ظل تلامس ناعم تحت اللاعب
let _blob = null;
function ensureBlobShadow() {
  if (_blob || !S.scene) return;
  try {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const g2 = cv.getContext('2d');
    const gr = g2.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(0,0,0,0.85)');
    gr.addColorStop(0.55, 'rgba(0,0,0,0.42)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
    const mat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, opacity: 0.62 });
    mat.polygonOffset = true; mat.polygonOffsetFactor = -4; mat.polygonOffsetUnits = -4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), mat);
    m.rotation.x = -Math.PI / 2; m.renderOrder = 2; m.frustumCulled = false;
    S.scene.add(m); _blob = m;
  } catch (e) {}
}

function placeSun() {
  const sun = S.sun, P = S.P, d = S.sunDir;
  if (!sun || !P) return;
  const R = 150;
  const dy = Math.max(d.y, 0.14), horiz = Math.sqrt(Math.max(0, 1 - dy * dy));
  const hl = Math.hypot(d.x, d.z) || 1;
  S.sunRaw(P.x + (d.x / hl) * horiz * R, dy * R, P.z + (d.z / hl) * horiz * R);
  if (sun.target) sun.target.position.set(P.x, 0, P.z);
}
function lockSun() {
  const sun = S.sun; if (!sun || S.sunRaw) return;
  const pos = sun.position, raw = pos.set.bind(pos);
  S.sunRaw = raw;
  pos.set = function () { if (S.P && S.sunDir) placeSun(); else raw.apply(null, arguments); return pos; };
}

// ---------- ١٢. مسح العالم ----------
function rescan() {
  if (!S.ctx) return;
  const list = S.ctx.worldMeshes || [];
  for (const m of list) if (m && !S.processed.has(m)) S.queue.push(m);
  if (S.scene) {
    for (const o of S.scene.children) {
      if (o.isMesh && o.userData && o.userData.kind && o.name !== 'lighting_desert_floor' && !S.processed.has(o)) S.queue.push(o);
    }
  }
}
// ميزانية زمنية مش عدد: كان ٢٦ ميش في الفريم، وده لوحده كان بياكل الفريم لو كل واحد
// محتاج تكستشر. دلوقتي: ٢ مللي كحد أقصى، وكانفس واحد جديد في الفريم، وبطلنا خالص
// لو الفريم أصلاً بطيء.
function pumpQueue(max) {
  const t0 = nowMs();
  let n = 0;
  while (S.queue.length && n < max) {
    if (nowMs() - t0 > 2) break;
    if (S.frameMs > 20 && n >= 1) break;
    const m = S.queue[0];
    const kind = normKind(m && m.userData && m.userData.kind, m);
    const needA = !canvCache.has(kind + '|' + S.preset.tex + '|a');
    if (needA && S.canvThisFrame >= 1) break;
    if (needA) S.canvThisFrame++;
    S.queue.shift();
    upgradeMesh(m);
    n++;
  }
}

// الترقيات المؤجلة: ميش واحد كل وقت فراغ — بره فريم الريندر
function flushDeferred() {
  if (!S.deferred.length || S.idlePending) return;
  S.idlePending = true;
  scheduleIdle(() => {
    S.idlePending = false;
    if (!S.deferred.length) return;
    const m = S.deferred.shift();
    S.processed.delete(m);
    const live = S.live; S.live = false;
    try { upgradeMesh(m); } catch (e) {} finally { S.live = live; }
  });
}

// تسخين في init (تحت شاشة التحميل): كل الميشات الموجودة بتترقى دلوقتي، وكل الكانفسات
// والماتيريالات بتتولد هنا. بعد كده مفيش توليد في اللعب إلا لميش جديد فعلاً.
function prewarm() {
  const t0 = nowMs();
  rescan();
  let n = 0;
  const live = S.live; S.live = false;
  try {
    while (S.queue.length) {
      const m = S.queue.shift();
      try { upgradeMesh(m); } catch (e) {}
      n++;
      if (n > 8000) break;
    }
  } finally { S.live = live; }
  S.prewarmedOnce = true;
  S.prewarmMeshes = n;
  S.prewarmMs = Math.round(nowMs() - t0);
}

// ---------- ١٣. init / update ----------
// ---------------- تقليم ميشات الظل ----------------
// pass الظل بيكلّف لوحده ~٢٠٣٣ draw call و٢.٥٨ مليون مثلث عند ١٦ بوت (قياس حي)،
// لأن كل ميش في المشهد بيترسم مرتين. مش كل حاجة محتاجة ترمي ظل:
// اللاعبين والبوتات والعربيات والمباني الكبيرة بس. النخل والحشيش واللوت والديكالز لأ.
// ٧٧٩: النخل والشجر كانوا مستثنيين من الظل — ده سبب «مفيش ظل تحت النخل». الظل هو أكبر فرق
// بصري في ببجي، فالنخل والبروبس بقت بتعمل ظل. المستثنى بس: الديكال واللوت والجزيئات.
/* ٩٨٧: القاعدة نفسها اتنقلت لـshadowrule.js عشان تتختبر في node — الظل للأجسام الكبيرة بس. */
function shouldCast(o) {
  if (!o || !o.isMesh) return false;
  const g = o.geometry;
  if (!g) return false;
  if (!g.boundingBox && g.computeBoundingBox) g.computeBoundingBox();
  const bb = g.boundingBox;
  const sy = Math.abs((o.scale && o.scale.y) || 1) || 1;
  const sx = Math.abs((o.scale && o.scale.x) || 1) || 1;
  const sz = Math.abs((o.scale && o.scale.z) || 1) || 1;
  const h = bb ? (bb.max.y - bb.min.y) * sy : 0;
  const w = bb ? Math.max((bb.max.x - bb.min.x) * sx, (bb.max.z - bb.min.z) * sz) : 0;
  return shadowCaster({
    name: (o.name || '') + '|' + ((o.material && o.material.name) || '') + '|' + ((o.parent && o.parent.name) || ''),
    h, w,
    /* ٩٧٦: أي ميش أوسع من كاميرا الظل نفسها (٢×المدى) ميتحسبش caster — التضاريس والكثبان
       والديكالات الأرضية كانت بترمي ظل حروفها على رمل الساحة كخطوط داكنة عريضة. */
    noShadow: !!(o.userData && (o.userData.noShadow || o.userData.ground)) || w > 2 * (S.shadowExt || 45),
  });
}
function trimCasters() {
  if (!S.scene) return { on: 0, off: 0 };
  let on = 0, off = 0;
  S.scene.traverse(o => {
    if (!o.isMesh) return;
    const keep = shouldCast(o);
    if (o.castShadow !== keep) o.castShadow = keep;
    keep ? on++ : off++;
  });
  if (S.sun && S.sun.shadow) S.sun.shadow.needsUpdate = true;
  S.casters = { on, off };
  return S.casters;
}

// ٧٩٠: معدن مصقول = أسود في لعبة موبايل. أي ماتيريال metalness>0.45 بيتحوّل «معدن مصبوغ»:
// metalness 0.30 و roughness 0.70 على الأقل. بيشتغل على المشهد كله (مش ماتيريالاتي بس).
export function clampMetals() {
  if (!S.scene) return 0;
  let n = 0; const seen = S._clamped || (S._clamped = new Set());
  S.scene.traverse(o => {
    if (!o.isMesh && !o.isInstancedMesh) return;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of ms) {
      if (!m || seen.has(m) || m.metalness == null) continue;
      if (m.metalness > 0.45) {
        m.metalness = 0.30;
        m.roughness = Math.max(m.roughness == null ? 0.5 : m.roughness, 0.70);
        m.needsUpdate = true; n++;
      }
      seen.add(m);
    }
  });
  S.metalClamped = (S.metalClamped || 0) + n;
  return n;
}

function init(ctx) {
  if (!ctx || !ctx.scene || !ctx.renderer) { console.warn('[lighting] ctx ناقص — الوحدة واقفة'); return; }
  S.ctx = ctx; S.scene = ctx.scene; S.renderer = ctx.renderer; S.cam = ctx.camera || null;
  try { if (S.cam) window.__CAMOBJ = S.cam; if (S.renderer) window.__REN = S.renderer; } catch (e) {}
  S.sun = ctx.sun || null; S.sky = ctx.sky || null; S.P = ctx.P || null;
  S.tod = todAt(S.hour);
  // إضاءة محيطة: نلاقي الـhemisphere والـfill اللي main عملهم
  S.scene.traverse(o => {
    if (o.isHemisphereLight) S.hemi = o;
    else if (o.isDirectionalLight && o !== S.sun) S.fill = o;
  });
  // ٧٨٩: environment بسيط — أي MeshStandard بـmetalness>0 من غير env map بيطلع أسود
  // (ده سبب السقوف السودا). PMREM من سماء+أرض بسيطة مرة واحدة، شدة هادية ٠٫٤٥.
  try {
    if (!S.scene.environment && THREE.PMREMGenerator) {
      const pm = new THREE.PMREMGenerator(S.renderer);
      const g = new THREE.Scene();
      const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 12, 8),
        new THREE.MeshBasicMaterial({ color: 0x8fb4d8, side: THREE.BackSide, fog: false }));
      g.add(dome);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(58, 20),
        new THREE.MeshBasicMaterial({ color: 0xb59d78, fog: false }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -6; g.add(floor);
      S.scene.environment = pm.fromScene(g, 0.06).texture;
      S.envMade = true;
      if ('environmentIntensity' in S.scene) S.scene.environmentIntensity = 1.0;   // ٩١٩: ٠.٤٥ ← ١.٠ (رافعة الضل التانية)
      dome.geometry.dispose(); floor.geometry.dispose(); pm.dispose();
    }
  } catch (e) { try { console.warn('[lighting] env map فشل:', e && e.message); } catch (e2) {} }

  // كل ما المشهد يكبر، نمرة على المعادن المصقولة
  clampMetals();
  // المشهد بيكبر بعد الـinit (بروبس وميشات بتتعمل متأخر) — نمرة كل ١٫٥ث لمدة ٣٠ث
  try { let _n = 0; const _t = setInterval(() => { clampMetals(); if (++_n > 20) clearInterval(_t); }, 1500); } catch (e) {}

  // سماء
  if (S.sky) {
    S.sky.material = new THREE.ShaderMaterial({
      uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    S.sky.material.needsUpdate = true;
  }
  lockSun();
  buildCharLights();
  applyQuality(S.quality);
  applyTOD(S.hour);
  rescan();
  try { trimCasters(); } catch (e) { S.lastErr = String(e && e.message || e); }
  prewarm();          // التسخين تحت شاشة التحميل: مفيش كانفس ولا مادة جديدة بعد كده
  S.ready = true;
  if (typeof window !== 'undefined') {
    window.__LIGHT = {
      sunVec: () => S.sunDir.toArray(),
      setHdriSign: (v) => { S.hdriSign = v < 0 ? -1 : 1; applyAtmos(S.tod); return S.hdriSign; },
      setTimeOfDay: (h) => { applyTOD(clamp(+h || 0, 0, 24)); return S.hour; },
      setCycle: (m) => { S.cycleMin = Math.max(0, +m || 0); S.hour0 = S.hour; return S.cycleMin; },
      setQuality: (q) => { applyQuality(q); return S.quality; },
      trimShadows: () => trimCasters(),
      clampMetals: () => clampMetals(),
      metalClamped: () => S.metalClamped || 0,
      setRim: (i) => { S.rimI = +i || 0; if (S.rim) S.rim.intensity = S.rimI; return S.rimI; },
      stats: () => ({
        ready: S.ready, quality: S.quality, hour: +S.hour.toFixed(2),
        sunEl: +(Math.asin(clamp(S.sunDir.y, -1, 1)) * 180 / Math.PI).toFixed(1),
        fps: +S.fps.toFixed(1), meshes: S.meshes, textures: S.texCount,
        shadow: !!S.preset.shadow, shadowSize: S.preset.shadowSize, tex: S.preset.tex,
        occ: (_occHidden.length + _occFaded.length), casters: S.casters || null,
        fog: S.scene && S.scene.fog ? +(((S.scene.fog.density == null ? 0 : S.scene.fog.density)).toFixed(4)) : null, dust: S.preset.dust, queued: S.queue.length,
        live: S.live, frameMs: +S.frameMs.toFixed(1), newMats: S.newMats, matReuse: S.matReuse,
        upgradesLive: S.upgradesLive, deferred: S.deferred.length,
        prewarmMeshes: S.prewarmMeshes, prewarmMs: S.prewarmMs, upd: S.upd || 0, pumpCalls: S.pumpCalls || 0, lastErr: S.lastErr || null,
      }),
      get hour() { return S.hour; },
      dbg: () => {
        const R = S.renderer, sun = S.sun;
        let cast = 0, recv = 0;
        if (S.scene) S.scene.traverse(o => { if (o.isMesh) { if (o.castShadow) cast++; if (o.receiveShadow) recv++; } });
        return {
          shadowEnabled: R ? R.shadowMap.enabled : null, sunCast: sun ? sun.castShadow : null,
          mapSize: sun && sun.shadow.map ? sun.shadow.map.width : null,
          sunPos: sun ? sun.position.toArray().map(v => +v.toFixed(1)) : null,
          target: sun && sun.target ? sun.target.position.toArray().map(v => +v.toFixed(1)) : null,
          cast, recv, exposure: R ? +R.toneMappingExposure.toFixed(2) : null,
          tone: R ? R.toneMapping : null, hemiI: S.hemi ? +S.hemi.intensity.toFixed(2) : null,
        };
      },
    };
  }
}

// ٨١٢: أي حاجة بين الكاميرا واللاعب بتتشال من الكادر (instanced: المثيل نفسه)
const _occRay = new THREE.Raycaster();
const _occHidden = [], _occFaded = [];
let _occT = 0;
function occlusionPass(dt) {
  _occT += (dt || 0.016);
  if (_occT < 0.12) return;
  _occT = 0;
  const W = (typeof window !== 'undefined') ? window : null;
  const P = W && W.__PLAYER && W.__PLAYER.P;
  const cam = (S && S.camera && S.camera.isCamera) ? S.camera : ((S.cam && S.cam.isCamera) ? S.cam : (W && W.__CAMOBJ)), scene = S.scene;
  if (!P || !cam || !scene) return;
  for (const h of _occHidden) { try { h.im.setMatrixAt(h.id, h.mat); h.im.instanceMatrix.needsUpdate = true; } catch (e) {} }
  _occHidden.length = 0;
  for (const m of _occFaded) { try { m.opacity = 1; m.transparent = !!m.__t0; m.__occ = 0; } catch (e) {} }
  _occFaded.length = 0;
  // ٨١٩: camera collision — من راس اللاعب ناحية الكاميرا، ولو فيه عائق نقصّر مسافة الكاميرا
  const head = new THREE.Vector3(P.x, (P.y || 0) + 1.55, P.z);
  const dir = cam.position.clone().sub(head);
  const dist = dir.length();
  if (dist < 0.4) return;
  dir.normalize();
  _occRay.set(head, dir);
  _occRay.far = dist;
  const _skip = /wa_ground_overlay|wa_dirt_paths|wa_mtn|wa_mountains|lighting_|wa_sky/;
  let cand = [];
  try {
    scene.traverse(o => {
      if (!(o.isMesh || o.isInstancedMesh)) return;
      if (!o.geometry || !o.material || !o.visible) return;
      if (_skip.test(o.name || '')) return;
      cand.push(o);
    });
  } catch (e) { return; }
  let hits = [];
  try { hits = _occRay.intersectObjects(cand, false); } catch (e) { try { W && W.__OCCDBG && (W.__OCCDBG.err = String(e).slice(0, 160)); } catch (_) {} return; }
  try {
    const h0 = hits[0];
    let chain = [];
    if (h0) { let o = h0.object; for (let k = 0; k < 4 && o; k++) { chain.push((o.name || o.type || '?') + (o.isInstancedMesh ? '[inst]' : '')); o = o.parent; } }
    W && (W.__OCCDBG = { camIs: !!cam.isCamera, dist: +dist.toFixed(2), hits: hits.length,
      first: h0 ? { chain: chain.join('<'), d: +h0.distance.toFixed(2), geo: h0.object.geometry && h0.object.geometry.type,
        params: h0.object.geometry && h0.object.geometry.parameters ? JSON.stringify(h0.object.geometry.parameters).slice(0, 120) : null,
        mat: h0.object.material && h0.object.material.type } : null });
  } catch (e) {}
  // العائق الأول قدام الكاميرا: نقرّبها منه بدل ما نشفّف الشجر
  // ٨٢٢: نطنّش الإصابات القريبة جدًا (جسم اللاعب) — والحد الأدنى ١٫٤م عشان اللاعب يفضل باين
  const hFar = hits.filter(h => h.distance > 1.5 && !(h.object && h.object.isSkinnedMesh));
  if (hFar.length) {
    const h0 = hFar[0];
    const d = Math.max(1.4, h0.distance - 0.25);
    if (d < dist - 0.05) {
      cam.position.copy(head).addScaledVector(dir, d);
      try { W && W.__OCCDBG && (W.__OCCDBG.pulled = +d.toFixed(2), W.__OCCDBG.by = h0.object.name || '?'); } catch (e) {}
    }
  }
}

// ٨٤٢: تنزيل تشبّع لون (٠٫٦٥ = زي فلتر الكانفس القديم) — على الإضاءة بس، مش على السما
function desat(c, k) {
  const l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  c.r = l + (c.r - l) * k; c.g = l + (c.g - l) * k; c.b = l + (c.b - l) * k;
  return c;
}

function update(dt, now) {
  if (!S.ready) return;
  try { occlusionPass(dt); } catch (e) {}
  S.frame++;
  const ms = (dt || 0) * 1000;
  S.frameMs = S.frameMs ? S.frameMs * 0.9 + ms * 0.1 : ms;
  S.canvThisFrame = 0;
  if (S.ctx && S.ctx.worldMeshes && S.ctx.worldMeshes.length !== S.lastWorldLen) {
    S.lastWorldLen = S.ctx.worldMeshes.length;
    rescan();
    // خريطة جديدة = حلقة كثبان بمقاس جديد
    if (S.dunes) {
      try { S.dunes.material.dispose(); S.scene.remove(S.dunes); S.dunes.geometry.dispose(); } catch (e) {}
      S.dunes = null;
    }
    buildDunes();
  }
  // ٩٥٣: الإضاءة per-map — applyTOD بيتنده من initAll قبل تحميل الخريطة، فالساحة كانت بتاخد
  // أرقام البلدة. أول ما الـmap id يتغيّر (بلدة ← ساحة) بنعيد نفس الساعة على المعاملات الصح.
  {
    const _mid = (typeof window !== 'undefined' ? mapIdFromGlobals(window) : '') || '';
    if (_mid && _mid !== S.litMapId) {
      S.litMapId = _mid;
      applyTOD(S.hour);
      // ٩٥٧: لو الخريطة ساحة، أرضية الصحرا ٢٤٠٠م بتتشال مهما كان اتبنت في init.
      if (litKFor(_mid).saha && S.floor) {
        try { S.scene.remove(S.floor); S.floor.geometry.dispose(); if (S.floor.material) S.floor.material.dispose(); } catch (e) {}
        S.floor = null; S.floorSkipped = true;
      }
    }
  }
  // ٩٦٦: الظل — main.js:1509 بيصفّر castShadow على ميشات العالم بعد بدء الماتش، فتطبيق الأعلام
  // لازم يتكرر مع حدث «الخريطة اتبنت» ومع أي تغيّر في عدد الميشات (مش بعدّاد فريمات)،
  // ومقاس ماب الظل بيترجع للـpreset لو حد غيّره (اتقاس: ١٠٢٤ مع quality=mid).
  if (S.ctx && S.ctx.worldMeshes && S.ctx.worldMeshes.length) {
    const _wm = S.ctx.worldMeshes;
    if (_wm.length !== S.shadowPassLen) {
      S.shadowPassLen = _wm.length;
      let cc = 0, rr = 0;
      for (let i = 0; i < _wm.length; i++) {
        const o = _wm[i];
        if (!o || !o.isMesh || !o.geometry) continue;
        const g = o.geometry;
        if (!g.boundingSphere) { try { g.computeBoundingSphere(); } catch (e) { continue; } }
        const rad = (g.boundingSphere ? g.boundingSphere.radius : 0) * Math.max(o.scale.x || 1, o.scale.y || 1, o.scale.z || 1);
        const tri = g.index ? (g.index.count / 3) : ((g.attributes && g.attributes.position) ? (g.attributes.position.count / 3) : 0);
        o.userData._shRad = rad;
        // 966c: الـcasters = الميشات الكبيرة بس (≥٢م و≥٥٠٠ مثلث). كل caster = draw call في باس الظل،
        // والبروب الصغيرة والقمامة مش اللاعب بياخد باله من ظلها.
        const big = rad >= 2.0 && tri >= 3000;   /* ٩٨٠: العتبة قرار أداء (كانت ٥٠٠) */
        /* ٩٨٢ (قرار المالك): ميشات ظلها مش بيتشاف — الإنترير جوه مباني مقفولة، سلاح اللاعب،
           وشنطة الشخصية. كانت ~٩٥ ألف تراينجل ظل على صقر مقابل صفر فايدة بصرية. */
        const _nm = (o.name || '') + '|' + ((o.material && o.material.name) || '');
        /* ٩٨٤: char_rocketbox اتشال من القائمة — ده موديل الشخصية كله (بودي/راس/قناع/خوذة)،
           ومشيل ظله بيسيب الجسم طاير على الأرض. اللي يتشال: الإنترير والسلاح في الإيد. */
        const noCast = /^in_|assault-rifle|^wpn_|^fp_hands/.test(_nm);
        if (big && !noCast) { o.castShadow = true; cc++; } else { o.castShadow = false; }
        o.receiveShadow = true; rr++;
      }
      S.shadowStats = { casters: cc, receivers: rr };
      // 966: مدى كاميرا الظل من مقاس الساحة نفسها مش رقم ثابت
      try {
        let _minX = 1e9, _maxX = -1e9, _minZ = 1e9, _maxZ = -1e9;
        for (let i = 0; i < _wm.length; i++) {
          const o = _wm[i];
          if (!o || !o.userData || !o.userData.ground || !o.geometry) continue;
          o.updateWorldMatrix(true, false);
          const g = o.geometry;
          if (!g.boundingBox) { try { g.computeBoundingBox(); } catch (e) { continue; } }
          const bx = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
          if (bx.min.x < _minX) _minX = bx.min.x;
          if (bx.max.x > _maxX) _maxX = bx.max.x;
          if (bx.min.z < _minZ) _minZ = bx.min.z;
          if (bx.max.z > _maxZ) _maxZ = bx.max.z;
        }
        if (_maxX > _minX && _maxZ > _minZ) {
          const half = Math.max(_maxX - _minX, _maxZ - _minZ) / 2;
          S.arenaHalf = +half.toFixed(1);
          S.shadowExtBase = clamp(Math.ceil(half + 6), 60, 170);
          /* ٩٨٠ (قرار المالك): مدى الظل ثابت ٤٥ متر حوالين اللاعب — زي ببجي. */
          S.shadowExt = SHADOW_EXT;
          S.shadowExtEl = 0;
          if (S.sun && S.sun.shadow) {
            const c2 = S.sun.shadow.camera;
            c2.left = -S.shadowExt; c2.right = S.shadowExt;
            c2.top = S.shadowExt; c2.bottom = -S.shadowExt;
            c2.updateProjectionMatrix();
            const ms = (S.sun.shadow.mapSize && S.sun.shadow.mapSize.x) || 2048;
            S.sun.shadow.normalBias = +(((2 * S.shadowExt) / ms) * 1.5).toFixed(3);
            S.sun.shadow.needsUpdate = true;
          }
        }
      } catch (e) {}
      try { ensureBlobShadow(); } catch (e) {}
    }
    if (S.sun && S.sun.shadow && S.preset) {
      const want = S.preset.shadowSize;
      if (want && S.sun.shadow.mapSize.x !== want) {
        S.sun.shadow.mapSize.set(want, want);
        if (S.sun.shadow.map) { S.sun.shadow.map.dispose(); S.sun.shadow.map = null; }
        S.sun.shadow.needsUpdate = true;
      }
    }
  }
  S.acc += dt; S.frames++;
  if (S.acc >= 0.5) { S.fps = S.frames / S.acc; S.acc = 0; S.frames = 0; }
  if (S.cycleMin > 0) {
    S.hour = (S.hour + (dt / (S.cycleMin * 60)) * 24) % 24;
    applyTOD(S.hour);
  }
  // الشمس بتتحرك مع اللاعب — main بيحطها في مكان ثابت كل فريم، إحنا بنصحح بعده
  const P = S.P;
  if (S.sun && P) {
    placeSun();
  }
  if (P && _blob) _blob.position.set(P.x, 0.03, P.z);
  // 966b: مدى كاميرا الظل بيتبع زاوية الشمس — الظل بيطول ١/tan(el) ولو المدى ثابت بيتقص
  if (S.sun && S.sun.shadow && S.shadowExtBase && S.sunDir) {
    const el = clamp(S.sunDir.y, 0.25, 0.99);
    if (!(Math.abs(el - (S.shadowExtEl || 0)) < 0.02)) {
      S.shadowExtEl = el;
      const tanEl = el / Math.sqrt(Math.max(1e-4, 1 - el * el));
      const k = 1;   /* ٩٨٠: المعامل اتشال — الظل مش بيتمدد مع الشمس الواطية */
      S.shadowExt = SHADOW_EXT;
      const c2 = S.sun.shadow.camera;
      c2.left = -S.shadowExt; c2.right = S.shadowExt;
      c2.top = S.shadowExt; c2.bottom = -S.shadowExt;
      c2.updateProjectionMatrix();
      const ms = (S.sun.shadow.mapSize && S.sun.shadow.mapSize.x) || 2048;
      S.sun.shadow.normalBias = +(((2 * S.shadowExt) / ms) * 1.5).toFixed(3);
      S.sun.shadow.needsUpdate = true;
    }
  }
  // ضوءين اللاعب: الاتجاه بيتحسب من الكاميرا كل فريم، فالحرف والفيل بيفضلوا معاه في أي وضع
  if (P && S.cam && S.rim) {
    const c = S.cam.position;
    const ax = P.x - c.x, az = P.z - c.z;
    const al = Math.hypot(ax, az) || 1;
    const ux = ax / al, uz = az / al;                 // من الكاميرا للاعب
    if (S.rim) {
      // ٩١٩: ١١ ← ٣٠. الاتجاه مش المِرساة: ده DirectionalLight فمِرساته مش بتأثر على الإضاءة،
      // اللي بيأثر هو زاوية الارتفاع. عند atan(11/60)=١٠.٤° الحيطة الرأسية تاخد وبالسقف لأ،
      // فالسقوف بتقرا مسطحة من فوق. عند atan(30/60)=٢٦.٦° السقف ياخد ٠.٤٥ من الضوء.
      S.rim.position.set(P.x + ux * 60, P.y + 30, P.z + uz * 60);
      S.rim.target.position.set(P.x, P.y + 1.0, P.z);
      S.rim.target.updateMatrixWorld();
    }
  }
  if (false) {
    const d = S.sunDir, R = 150;
    // لو الشمس تحت الأفق، الضوء بيفضل بزاوية ٨ درجات عشان الظل يبقى معقول مش لا نهائي
    const dy = Math.max(d.y, 0.14), horiz = Math.sqrt(Math.max(0, 1 - dy * dy));
    const hx = Math.abs(d.x) + Math.abs(d.z) > 1e-4 ? d.x / Math.hypot(d.x, d.z) : 0;
    const hz = Math.abs(d.x) + Math.abs(d.z) > 1e-4 ? d.z / Math.hypot(d.x, d.z) : -1;
    S.sun.position.set(P.x + hx * horiz * R, dy * R, P.z + hz * horiz * R);
    if (S.sun.target) S.sun.target.position.set(P.x, 0, P.z);
  }
  if (S.atmos && P) S.atmos.position.set(P.x, 0, P.z);
  if (S.stars && S.cam) S.stars.position.copy(S.cam.position);
  if (S.dust && S.dustGeo && P) {
    S.dust.position.set(P.x, 0, P.z);
    const a = S.dustGeo.attributes.position, arr = a.array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] += dt * 0.35; arr[i + 2] += dt * 0.12;
      arr[i + 1] += Math.sin(now * 0.0004 + i) * dt * 0.12;
      if (arr[i] > 35) arr[i] -= 70;
      if (arr[i + 2] > 35) arr[i + 2] -= 70;
      if (arr[i + 1] > 16) arr[i + 1] = 0;
    }
    a.needsUpdate = true;
  }
  if (skyUniforms.uCloud.value > 0.001) {
    skyUniforms.uCloudOff.value.x += dt * 0.0016;
    skyUniforms.uCloudOff.value.y += dt * 0.0004;
  }
  if (!S.prewarmedOnce && S.queue.length > 40) { S.prewarmedOnce = true; prewarm(); }
  S.upd = (S.upd || 0) + 1;
  if (S.queue.length) { S.pumpCalls = (S.pumpCalls || 0) + 1; try { pumpQueue(S.quality === 'high' ? 12 : 16); } catch (e) { S.lastErr = String(e && e.message || e); } }
  if (S.deferred.length) flushDeferred();
  if (S.frame % 45 === 0) rescan();
  // ٧٤١: بالوقت مش بالفريم — على ٠.٣ إطار/ثانية «كل ٩٠ فريم» يعني كل ٥ دقايق، والتقليم كان بيفضل قديم
  if (now - (S.trimAt || 0) > 2000) { S.trimAt = now; try { trimCasters(); } catch (e) { S.lastErr = String(e && e.message || e); } }
  if (S.frame % 30 === 0 && S.tod) { try { applyAtmos(S.tod); } catch (e) {} }
  if (S.frame % 20 === 0 && typeof document !== 'undefined') {
    const on = document.querySelector('#set .q.on');
    const q = on && on.dataset ? on.dataset.q : null;
    if (q && PRESETS[q] && q !== S.quality) applyQuality(q);
  }
}

// التسخين لازم يحصل بعد تحميل الخريطة (init بيسبق العالم). أول خريطة = prewarm مرة واحدة.
try {
  if (EV && EV.MAP_LOADED) on(EV.MAP_LOADED, () => { setTimeout(() => { try { prewarm(); } catch (e) {} }, 0); });
} catch (e) { /* ignore */ }

// علامة «الماتش شغال»: وقتها ممنوع أي توليد في الفريم
try {
  if (EV && EV.MATCH_START) on(EV.MATCH_START, () => { S.live = true; });
  if (EV && EV.MATCH_END) on(EV.MATCH_END, () => { S.live = false; });
} catch (e) { /* ignore */ }

register('lighting', { init, update });
