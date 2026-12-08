// اختبارات تكبير السكوب: الزوم بالإصبع على ٦×/٨×/١٥× بس، والباقي ثابت.
// شغّله من جذر الريبو: node tests/scopezoom.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/modules/scopes.js';

const base = 60;                                  // FOVBASE(70) − ١٠ في وضع التصويب
const exp = z => 2 * Math.atan(Math.tan(base * Math.PI / 360) / z) * 180 / Math.PI;
const cam = { fov: base, updateProjectionMatrix() { } };
S.init({ camera: cam, weapon: null, opticBase: 'assets/' });
const settle = () => { for (let i = 0; i < 400; i++) S.update(1 / 60); };

test('كل عدسة: fov = 2·atan(tan(base/2)/z) بعد الفتح', () => {
  for (const [id, z] of [['red_dot',1],['holo',1],['2x',2],['3x',3],['4x',4],['6x',6],['8x',8],['15x',15]]) {
    S.open(id); settle();
    assert.ok(Math.abs(cam.fov - exp(z)) < 0.01, `${id}: ${cam.fov} != ${exp(z)}`);
    S.close(); settle();
  }
});

test('العدسات الثابتة بتتجاهل setZoom', () => {
  for (const id of ['red_dot','holo','2x','3x','4x']) {
    S.open(id); settle();
    const z0 = S.getZoom();
    S.setZoom(1); S.setZoom(99);
    assert.equal(S.getZoom(), z0, `${id} اتغيرت`);
    S.close(); settle();
  }
});

test('٦×/٨×/١٥× بتتغير ومحدودة بين zmin و zmax', () => {
  for (const [id, lo, hi] of [['6x',4.5,6],['8x',6,8],['15x',11,15]]) {
    S.open(id); settle();
    S.setZoom(0.1); settle();
    assert.equal(S.getZoom(), lo, `${id} تحت الحد`);
    assert.ok(Math.abs(cam.fov - exp(lo)) < 0.01);
    S.setZoom(99); settle();
    assert.equal(S.getZoom(), hi, `${id} فوق الحد`);
    assert.ok(Math.abs(cam.fov - exp(hi)) < 0.01);
    S.close(); settle();
  }
});

test('الـfov بيرجع للأساس بعد القفل', () => {
  S.open('8x'); S.setZoom(6); settle();
  S.close(); settle();
  assert.equal(+cam.fov.toFixed(3), base);
});

test('baseFov دالة: الزوم بيتقاس على الـFOV الحالي مش على ٦٠', () => {
  let base2 = 70 - 10;
  const cam2 = { fov: 60, updateProjectionMatrix() { } };
  S.init({ camera: cam2, weapon: null, opticBase: 'assets/', baseFov: () => base2 });
  S.open('4x'); for (let i = 0; i < 400; i++) S.update(1 / 60);
  const e4 = z => 2 * Math.atan(Math.tan(base2 * Math.PI / 360) / z) * 180 / Math.PI;
  assert.ok(Math.abs(cam2.fov - e4(4)) < 0.01, `60: ${cam2.fov} != ${e4(4)}`);
  S.close();
  base2 = 90 - 10;                       // اللاعب غيّر الـFOV من الإعدادات
  S.open('4x'); for (let i = 0; i < 400; i++) S.update(1 / 60);
  assert.ok(Math.abs(cam2.fov - e4(4)) < 0.01, `80: ${cam2.fov} != ${e4(4)}`);
  S.close();
});
