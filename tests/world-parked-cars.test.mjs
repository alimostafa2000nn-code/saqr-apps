// اختبار ربط عربيات الخريطة المركونة: الخريطة بتسجّل أماكن، ومفيش صناديق عربيات قديمة.
// شغّله من جذر الريبو: node --test tests/world-parked-cars.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCoastMap, buildValleyMap } from '../src/modules/world.js';

const mkJson = () => ({
  walls: [], cover: [], trees: [], buildings: [], loot_points: [], catwalk: [], areas: [],
  spawns: { team_a: [], team_b: [] }, bounds: { min: [-450, 0, -450], max: [450, 0, 450] },
});

test('الساحل: ٦ أماكن عربيات مركونة في j.parked_cars', () => {
  const j = mkJson();
  buildCoastMap(j, 0.2222);
  assert.equal((j.parked_cars || []).length, 6, 'عدد العربيات');
  for (const c of j.parked_cars) {
    assert.ok(Number.isFinite(c.x) && Number.isFinite(c.z), 'إحداثيات رقمية: ' + JSON.stringify(c));
    assert.ok(Number.isFinite(c.ry), 'زاوية رقمية');
  }
});

test('الساحل: مفيش أي جدار على أماكن العربيات (الصناديق القديمة اتشالت)', () => {
  const j = mkJson();
  buildCoastMap(j, 0.2222);
  const isBody = (w) => w && w.size && Math.abs(w.size[0] - 1.85) < 0.05 && Math.abs(w.size[2] - 4.3) < 0.05;
  const isCabin = (w) => w && w.size && Math.abs(w.size[0] - 1.66) < 0.05 && Math.abs(w.size[2] - 2.0) < 0.05;
  const boxy = (j.walls || []).filter((w) => isBody(w) || isCabin(w));
  assert.equal(boxy.length, 0, 'صناديق عربيات قديمة باقية: ' + boxy.length + ' ' + JSON.stringify(boxy.slice(0, 2)));
});

test('الوادي: ٦ أماكن عربيات مركونة', () => {
  const j = mkJson();
  buildValleyMap(j, 0.2222);
  assert.equal((j.parked_cars || []).length, 6, 'عدد العربيات');
  for (const c of j.parked_cars) assert.ok(Number.isFinite(c.x) && Number.isFinite(c.z), 'إحداثيات رقمية');
});

test('الوادي: مفيش أي جدار على أماكن العربيات', () => {
  const j = mkJson();
  buildValleyMap(j, 0.2222);
  const slab = (w) => w && w.size && Math.abs(w.size[0] - 2.0) < 0.05 && Math.abs(w.size[1] - 1.5) < 0.05 && Math.abs(w.size[2] - 4.4) < 0.05;
  const boxy = (j.walls || []).filter(slab);
  assert.equal(boxy.length, 0, 'مسلات عربيات قديمة باقية: ' + boxy.length);
});
