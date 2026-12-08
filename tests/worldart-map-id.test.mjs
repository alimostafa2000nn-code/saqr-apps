// ٩٢٩: worldart بيبني على هوية الخريطة المحمّلة، مش على اختيار المنيو في localStorage.
// العطل اللي التست ده بيقفله: mapIdNow() رجّع null (بعد ٩٢٧)، فـloadAndBuild عمل fetch على
// assets/maps/null.json، خد ٤٠٤، رجع ٠، وworldart عمره ما اتبنى: built false، ولا بروبس
// ولا مناطق ولا POI — على أي جهاز مامعاهوش خريطة محفوظة.
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

/* ---------- شيم DOM ---------- */
const ctx2d = () => ({
  fillStyle: '', strokeStyle: '', lineWidth: 1, canvas: { width: 128, height: 128 },
  fillRect() { }, strokeRect() { }, clearRect() { }, beginPath() { }, moveTo() { }, lineTo() { },
  arc() { }, ellipse() { }, stroke() { }, fill() { }, setLineDash() { }, save() { }, restore() { }, translate() { }, rotate() { },
  createLinearGradient: () => ({ addColorStop() { } }), createRadialGradient: () => ({ addColorStop() { } }),
  getImageData: () => ({ data: new Uint8ClampedArray(4) }), putImageData() { }, drawImage() { }, closePath() { },
  bezierCurveTo() { }, quadraticCurveTo() { }, rect() { }, clip() { }, scale() { },
  measureText: () => ({ width: 10 }), fillText() { }, strokeText() { }, createPattern: () => null,
});
const mkEl = () => ({
  style: {}, width: 128, height: 128, children: [], textContent: '', innerHTML: '',
  appendChild() { }, addEventListener() { }, getContext: () => ctx2d(),
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 128, height: 128 }), querySelector: () => mkEl(),
});
globalThis.document = {
  createElement: () => mkEl(), createElementNS: () => mkEl(),
  body: { appendChild() { } }, head: { appendChild() { } },
  getElementById: () => null, querySelector: () => null, addEventListener() { },
};
globalThis.window = globalThis;


const store = (obj) => ({ getItem: (k) => (k in obj ? obj[k] : null), setItem: (k, v) => { obj[k] = String(v); }, removeItem: (k) => { delete obj[k]; } });
const CFG = 'maydan_match_cfg_v1';

const { mapIdNow, loadAndBuild } = await import('../src/modules/worldart.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// ١: الخريطة المحمّلة تغلب اختيار المنيو المحفوظ
globalThis.__MAPLOADED = { id: 'map_classic_falcon', variant: 4, houses: 39 };
globalThis.localStorage = store({ [CFG]: JSON.stringify({ map: 'map_arena_yard' }) });
ok(mapIdNow() === 'map_classic_falcon', 'mapIdNow = __MAPLOADED.id (مش المحفوظ map_arena_yard): ' + mapIdNow());

// ٢: مفيش __MAPLOADED → الاختيار المحفوظ
delete globalThis.__MAPLOADED;
globalThis.localStorage = store({ [CFG]: JSON.stringify({ map: 'map_classic_falcon' }) });
ok(mapIdNow() === 'map_classic_falcon', 'fallback للاختيار المحفوظ: ' + mapIdNow());

// ٣: مفيش حاجة → null، مش اسم خريطة مخترع
globalThis.localStorage = store({});
ok(mapIdNow() === null, 'مفيش خريطة = null (مش map_arena_yard): ' + mapIdNow());

// ٤: مفيش خريطة = مفيش fetch خالص
let calls = 0;
globalThis.fetch = async (u) => { calls++; return { ok: true, json: async () => ({}) }; };
const r0 = await loadAndBuild();
ok(r0 === 0, 'loadAndBuild رجع ٠ من غير خريطة: ' + r0);
ok(calls === 0, 'مفيش fetch على assets/maps/null.json (نداءات: ' + calls + ')');

// ٥: فيه خريطة → بيطلب ملفها بالمسار الصح
globalThis.__MAPLOADED = { id: 'map_classic_falcon' };
const urls = [];
globalThis.fetch = async (u) => { urls.push(String(u)); return { ok: false, status: 404 }; };
await loadAndBuild();
ok(urls.length === 1 && urls[0] === 'assets/maps/map_classic_falcon.json', 'المسار: ' + JSON.stringify(urls));

console.log('');
console.log(fail === 0 ? 'MAPID OK (' + pass + ' passed)' : 'MAPID FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
