// ٩١٦: الهيكل لازم يلبّس كل بيوت البلدة، مش خمسة.
// الترتيب: interiors بيبني قبل ما world.js يحط ctx.townHouses، فبيروح للـfallback (أقرب ٥
// مبانٍ). وworld.js بيشيل تفاصيل الواجهة من الأربعين كلهم. يعني ٣٥ بيت خسروا شبابيكهم
// وأبوابهم وحيطانهم ومالهمش بديل.
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);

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
globalThis.addEventListener = () => { };

const { registry } = await import('../src/shared.js');
await import('../src/modules/interiors.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const boxes = [];
for (let i = 0; i < 12; i++) boxes.push({ x: (i % 4) * 60 - 90, z: Math.floor(i / 4) * 60 - 60, w: 12, d: 12, r: 0, h: 4, k: 'concrete' });
const worldMeshes = [];
for (let i = 0; i < 4; i++) { const mm = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2)); worldMeshes.push(mm); scene.add(mm); }
const ctx = { scene, boxes, worldMeshes, P: { x: 0, z: 0, y: 1.7, yaw: 0 }, camera: new THREE.PerspectiveCamera(70, 1, .1, 500), renderer: null };

const mod = registry.get('interiors');
mod.init(ctx);
const I = globalThis.__INTER;

const before = I.info().townDressed;
ok(before === 5, 'قبل: الهيكل لبّس ٥ بس (الـfallback) — ده عرض العطل: ' + before);

ctx.townHouses = [];
for (let i = 0; i < 40; i++) {
  ctx.townHouses.push({
    id: 'h' + i, x: (i % 8) * 18 - 63, z: Math.floor(i / 8) * 18 - 36,
    w: 7 + (i % 4), d: 6 + (i % 3), h: 3.6 + (i % 4) * 0.7, r: 0, mat: 'concrete',
  });
}
mod.update(0.016, 16);
mod.update(0.016, 32);
mod.update(0.016, 48);
const after = I.info().townDressed;
ok(after === 40, 'بعد ما townHouses وصلت: الأربعين اتلبّسوا (كان ' + before + '): ' + after);
ok(ctx.townHouses.every(t => t.dressed === true), 'كل بيت في الأربعين اتعلّم dressed: ' +
  ctx.townHouses.filter(t => t.dressed).length + '/40');
ok(I.townParts().length === 40, '٤٠ هيكل مبني مش ٥: ' + I.townParts().length);

ok(new Set(worldMeshes).size === worldMeshes.length, 'مفيش ميش مسجّل مرتين: ' +
  (worldMeshes.length - new Set(worldMeshes).size) + ' مكرر');

const wmAfter = worldMeshes.length;
mod.update(0.016, 64);
ok(worldMeshes.length === wmAfter, 'نداء تالي ما بيعيدش البناء: ' + worldMeshes.length + ' = ' + wmAfter);

console.log('');
console.log(fail === 0 ? 'TOWN SHELLS OK (' + pass + ' passed)' : 'TOWN SHELLS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
