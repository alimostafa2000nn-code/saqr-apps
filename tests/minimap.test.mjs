// اختبارات الميني ماب — node tests/minimap.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const mm = await import('../src/modules/minimap.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

/* كانفاس مزيّف بيسجّل النداءات */
function fakeCtx() {
  const calls = [];
  const rec = (n) => (...a) => { calls.push([n, ...a]); };
  const g = {
    calls,
    clearRect: rec('clearRect'), fillRect: rec('fillRect'), strokeRect: rec('strokeRect'),
    save: rec('save'), restore: rec('restore'), beginPath: rec('beginPath'), rect: rec('rect'),
    clip: rec('clip'), moveTo: rec('moveTo'), lineTo: rec('lineTo'), stroke: rec('stroke'),
    fill: rec('fill'), arc: rec('arc'), closePath: rec('closePath'), setLineDash: rec('setLineDash'),
    translate: rec('translate'), rotate: rec('rotate'), quadraticCurveTo: rec('quadraticCurveTo'),
    fillText: rec('fillText'),
    measureText: (t) => ({ width: String(t || '').length * 6 }),
    createLinearGradient: () => ({ addColorStop() {} })
  };
  return g;
}

const mapJson = {
  meta: { map_id: 'map_test', mode_id: 'mode_arena', name_ar: 'اختبار' },
  bounds: { min: [-125, -125], max: [125, 125] },
  areas: [{ id: 'z1', name_ar: 'الساحة', center: [0, 0], size: [90, 80] }],
  buildings: [
    { position: [-100, 0, -100], size: [10, 6, 10], rotation_y: 0 },
    { position: [100, 0, 100], size: [10, 6, 10], rotation_y: 90 }
  ],
  walls: [
    { position: [-124, 0, 0], size: [2, 3, 240], rotation_y: 0 },
    { position: [124, 0, 0], size: [2, 3, 240], rotation_y: 0 }
  ],
  cover: [{ position: [10, 0, 10], size: [2, 1, 1], rotation_y: 0 }],
  control_flags: []
};

const bots = [
  { team: 0, x: -5, z: 0, alive: true }, { team: 0, x: 5, z: 5, alive: true },
  { team: 1, x: 20, z: 0, alive: true }, { team: 1, x: 25, z: 5, alive: true },
  { team: 1, x: 30, z: 9, alive: false }
];

const g = fakeCtx();
const st = mm.draw(g, 360, 360, { mapJson, bots, P: { x: 0, z: 0, yaw: 0.3 }, boxes: [], points: [], loot: [] });

ok(st.map === 'map_test', 'الماب: بيتعرف على الخريطة من الماب-جسون');
ok(st.buildings === 2 && st.walls === 2, 'الماب: المباني والسور بتترسم من بيانات الخريطة');
ok(st.mates === 2 && st.foes === 2, 'الماب: الزمايل والأعداء الاتنين بيظهروا (والميت مش بيتحسب)');
ok(st.friends === 4, 'الماب: إجمالي النقط الظاهرة ٤');
ok(Array.isArray(st.play) && st.play[0] > -140 && st.play[2] < 140, 'الماب: الحدود من مساحة اللعب مش من ٢٥٠م');
ok(st.play[2] - st.play[0] > 200, 'الماب: العرض بيغطي السور (±١٢٤م)');
ok(g.calls.filter(c => c[0] === 'fillRect').length > 5, 'الماب: الكتل بتترسم فعلاً (fillRect)');
ok(st.ms >= 0, 'الماب: الرسم بيرجّع زمن');

/* خريطة بدون بيانات مباني: لازم تشتغل بالحدود القديمة */
const st2 = mm.draw(fakeCtx(), 200, 200, { mapJson: { meta: { map_id: 'x' }, bounds: { min: [-50, -50], max: [50, 50] } }, bots: [], P: null });
ok(st2.buildings === 0 && st2.play[2] === 50, 'الماب: خريطة فاضية بترجع للحدود');

console.log((fail ? 'MINIMAP TESTS FAILED' : 'ALL MINIMAP TESTS PASSED') + ` (${pass} passed, ${fail} failed)`);
if (fail) process.exit(1);
