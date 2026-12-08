/* ٩٦٢: الباج المسموع — كل خطوة كانت بتطلع مرتين ونصها صوت مشي وإنت بتجري.
   السبب: عدّاد خطو مكرر في main.js بينادي _ss.step() من غير باراميتر، وفوق عدّاد
   surfacesfx.update اللي بينادي step(surface, running, 1, floor) صح.
   الحارسة دي بتمنع رجوع العدّاد التاني. */
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';

const main = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const ss = fs.readFileSync(new URL('../src/modules/surfacesfx.js', import.meta.url), 'utf8');

test('main.js مالوش عدّاد خطو خاص بيه', () => {
  assert.equal(/stepAcc/.test(main), false, 'main.js فيه stepAcc تاني — العدّاد المكرر رجع');
});

test('main.js مش بينادي step() من غير باراميتر', () => {
  assert.equal(/_ss\.step\(\s*\)/.test(main), false, 'main.js بينادي _ss.step() من غير surface/running');
  assert.equal(/sfx\.step\(/.test(main), false, 'main.js فيه مسار صوت خطو تاني');
  assert.ok(/step\(currentSurface\(/.test(ss), 'surfacesfx لازم يفضل هو المسار الوحيد اللي بينادي step');
});
