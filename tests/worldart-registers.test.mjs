// ٩١٤: كل ميش worldart بينزل في ctx.worldMeshes وقت بنائه.
// القايمة دي هي اللي نظام المواد كله متفق عليه (pass الـPBR + rescan في lighting). أي ميش
// برّاها مش موجود بالنسبة للاتنين — وده اللي خلّى ١٢ ميش (بير/صومعة/برميل/صخر/نبات) يفضلوا
// بلا تكستشر مهما اتحسّنت قواعد الملكية.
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
/* ٩٢٩: worldart بياخد هوية الخريطة من __MAPLOADED (اللي world.js بيكتبه وقت التحميل)،
   ومابيرجعش اسم خريطة مخترع لما مفيش. التست ده بيهيّئ المشهد بنفسه، فبيحط الهوية بنفسه. */
globalThis.__MAPLOADED = { id: 'map_classic_falcon', variant: 4, houses: 3 };

const MAP = {
  bounds: { max: [80, 80] },
  spawns: { team_a: [{ position: [12, 0, 12] }] },
  buildings: [
    { id: 'b1', position: [0, 0, 0], size: [10, 4, 8], rotation_y: 0, material: 'concrete' },
    { id: 'b2', position: [26, 0, -18], size: [8, 3.6, 7], rotation_y: 20, material: 'mud_brick' },
    { id: 'b3', position: [-24, 0, 16], size: [12, 5.2, 9], rotation_y: 45, material: 'stone' },
  ],
  walls: [],
};
globalThis.fetch = async () => ({ ok: true, json: async () => JSON.parse(JSON.stringify(MAP)) });

const { registry } = await import('../src/shared.js');
await import('../src/modules/worldart.js');
const wa = registry.get('worldart');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const scene = new THREE.Scene();
const ctx = { scene, worldMeshes: [], boxes: [] };
try { wa.init(ctx); } catch (e) { console.log('FAIL init رمى: ' + (e && e.message)); }
await new Promise(r => setTimeout(r, 400));

// ---- ١) الميشات اللي worldart بناها موجودة في worldMeshes ----
const reg = ctx.worldMeshes;
const waNames = reg.map(m => m && m.name).filter(n => typeof n === 'string' && n.indexOf('wa_') === 0);
ok(reg.length > 0, 'worldMeshes مش فاضية بعد البناء: ' + reg.length);
ok(waNames.length === reg.length, 'كل اللي worldart سجّله اسمه wa_*: ' + waNames.length + '/' + reg.length);
ok(new Set(waNames).size >= 6, '٦ أنواع على الأقل مسجّلة (مش نوع واحد): ' + new Set(waNames).size);
console.log('   الأسماء: ' + [...new Set(waNames)].sort().join(', '));

// ---- ٢) الثابت الحقيقي: كل ميش في المشهد شايل kind لازم يكون في القايمة ----
const inScene = [];
scene.traverse(o => { if (o && o.isMesh && o.userData && o.userData.kind) inScene.push(o); });
const missing = inScene.filter(o => reg.indexOf(o) < 0);
ok(inScene.length >= 6, 'المشهد فيه ميشات شايلة kind: ' + inScene.length);
ok(missing.length === 0, 'ولا واحد منهم برّه worldMeshes (كان ١٢ برّه): ' + missing.length +
  (missing.length ? ' → ' + missing.map(o => o.name).join(', ') : ''));

// ---- ٣) إعادة البناء ما بتكرّرش التسجيل (والميشات القديمة بتتشال لأنها بتتدمر) ----
const before = reg.length;
try { globalThis.__WORLDART.rebuild(); } catch (e) { console.log('FAIL rebuild رمى: ' + (e && e.message)); }
await new Promise(r => setTimeout(r, 400));
ok(reg.length === before, 'بعد rebuild: نفس العدد مش متضاعف: ' + reg.length + ' (كان ' + before + ')');
ok(new Set(reg).size === reg.length, 'مفيش ميش مسجّل مرتين: ' + (reg.length - new Set(reg).size) + ' مكرر');
const inScene2 = [];
scene.traverse(o => { if (o && o.isMesh && o.userData && o.userData.kind) inScene2.push(o); });
ok(inScene2.filter(o => reg.indexOf(o) < 0).length === 0, 'بعد rebuild برضه: مفيش ميش شايل kind برّه القايمة');

console.log('');
console.log(fail === 0 ? 'WORLDART REGISTERS OK (' + pass + ' passed)' : 'WORLDART REGISTERS FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
