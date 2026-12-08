// كل سلاح في قائمة WEAPONS لازم يكون له موديل 3D حقيقي في www/assets/wpn/manifest.json.
// السبب: السلاح اللي مش في المانيفست بيتحطّ عليه الموديل الإجرائي المكعّب بدل الـGLB،
// وده اللي خلّى السلاح يبان «بلوك» من غير ما حد ياخد باله.
// شغّله من جذر الريبو: node tests/wpnmodels.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';


const ROOT = new URL('../', import.meta.url);
const { WEAPONS } = await import('../src/data.js');   // بعد registerLoader عشان الـjson
const MAN = JSON.parse(fs.readFileSync(new URL('www/assets/wpn/manifest.json', ROOT), 'utf8'));

test('كل سلاح في WEAPONS له موديل في المانيفست', () => {
  const missing = Object.keys(WEAPONS).filter(id => !MAN[id] || !MAN[id].file);
  assert.deepEqual(missing, [], 'أسلحة بدون موديل 3D: ' + missing.join(', '));
});

test('الـAKM في القائمة والمانيفست وملفه موجود', () => {
  assert.ok(WEAPONS.akm, 'akm مش في WEAPONS');
  assert.equal(WEAPONS.akm.ammo, '7.62');
  assert.ok(MAN.akm && MAN.akm.file, 'akm مش في المانيفست');
  assert.ok(fs.existsSync(new URL('www/assets/wpn/' + MAN.akm.file, ROOT)), 'ملف الـAKM مش موجود');
});

test('كل موديل في المانيفست ملفه موجود على القرص', () => {
  const bad = Object.keys(MAN).filter(id => MAN[id] && MAN[id].file &&
    !fs.existsSync(new URL('www/assets/wpn/' + MAN[id].file, ROOT)));
  assert.deepEqual(bad, [], 'ملفات ناقصة: ' + bad.join(', '));
});
