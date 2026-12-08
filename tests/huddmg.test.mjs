// tests/huddmg.test.mjs — قسم damage feedback في hud.js (vignette + قوس الاتجاه + عدّاد القتلات)
// المواصفات من ببجي: #6E1B1B، fade ~٢ث، قوس ~٩٠px، عدّاد برتقالي #E0662A ٢٦px.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hudArcAngle, HURT_SPEC } from '../src/ui/hud.js';

const CSS_SRC = readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8');

test('زاوية القوس: اللي قدامك = ٠', () => {
  const P = { x: 0, z: 0 };
  assert.equal(Math.round(hudArcAngle({ x: 0, z: -10 }, P, 0)), 0);   // قدام (كاميرا على -z)
});
test('زاوية القوس: على يمينك = +٩٠', () => {
  assert.equal(Math.round(hudArcAngle({ x: 10, z: 0 }, { x: 0, z: 0 }, 0)), 90);
});
test('زاوية القوس: على شمالك = -٩٠', () => {
  assert.equal(Math.round(hudArcAngle({ x: -10, z: 0 }, { x: 0, z: 0 }, 0)), -90);
});
test('زاوية القوس: وراك = ١٨٠', () => {
  assert.equal(Math.abs(Math.round(hudArcAngle({ x: 0, z: 10 }, { x: 0, z: 0 }, 0))), 180);
});
test('زاوية القوس: بتلف مع الكاميرا (yaw ٩٠° → الكاميرا بتبص على -x)', () => {
  assert.equal(Math.round(hudArcAngle({ x: -10, z: 0 }, { x: 0, z: 0 }, Math.PI / 2)) + 0, 0);
  assert.equal(Math.abs(Math.round(hudArcAngle({ x: 10, z: 0 }, { x: 0, z: 0 }, Math.PI / 2))), 180);
});
test('زاوية القوس: من غير مصدر أو من غير لاعب = null', () => {
  assert.equal(hudArcAngle(null, { x: 0, z: 0 }, 0), null);
  assert.equal(hudArcAngle({ x: 1, z: 1 }, null, 0), null);
  assert.equal(hudArcAngle({ x: 0, z: 0 }, { x: 0, z: 0 }, 0), null);   // نفس المكان
});
test('مواصفات: طبقة الدم ٢ث، القوس ٠.٥ث و٧٠px، أبيض فوق #6E1B1B', () => {
  assert.equal(HURT_SPEC.fadeMs, 2000);
  assert.equal(HURT_SPEC.arcFadeMs, 500);
  assert.equal(HURT_SPEC.radiusPx, 70);
  assert.equal(HURT_SPEC.color, '#6E1B1B');
  assert.equal(HURT_SPEC.arcColor, '#ffffff');
});
test('CSS: طبقة الدم والقوس وعدّاد القتلات موجودين', () => {
  for (const sel of ['#ph-dmg{', '#ph-arc{', '#ph-arc i{', '#ph-kfcnt{']) {
    assert.ok(CSS_SRC.includes(sel), 'ناقص ' + sel);
  }
  assert.ok(/#ph-dmg\{[^}]*#6E1B1B/.test(CSS_SRC), 'الدم لازم من عيلة #6E1B1B');
  assert.ok(/#ph-kfcnt\{[^}]*#E0662A/.test(CSS_SRC), 'عدّاد القتلات برتقالي #E0662A');
  assert.ok(/#ph-kfcnt\{[^}]*26px/.test(CSS_SRC), 'عدّاد القتلات ٢٦px');
});
test('CSS: سجل القتل على مواصفات ببجي (٧٠٪ أسود، عرض ٣٩–٦١٪، على ٦٨–٧٢٪ من الطول، نص ١٣px)', () => {
  assert.ok(/#ph-kf\{[^}]*left:39%/.test(CSS_SRC), 'بداية الشريط ٣٩٪');
  assert.ok(/#ph-kf\{[^}]*width:22%/.test(CSS_SRC), 'عرض ٢٢٪ (٣٩→٦١)');
  assert.ok(/#ph-kf\{[^}]*top:68%/.test(CSS_SRC), 'على ٦٨٪ من الطول');
  assert.ok(/#ph-kf \.row\{[^}]*#000000b3/.test(CSS_SRC), 'أسود شفاف ٧٠٪');
  assert.ok(/#ph-kf \.row\{[^}]*13px/.test(CSS_SRC), 'نص ١٣px');
});
test('CSS: شريط الصحة #7CC24A', () => {
  assert.ok(/#ph-hpfill\{[^}]*#7CC24A/.test(CSS_SRC), 'تعبئة الصحة #7CC24A');
  assert.ok(CSS_SRC.includes("'#7CC24A'"), 'updateHud بيستخدم نفس اللون');
});
test('EV.PLAYER_HIT متسمّع في hud + دالة __PHHURT مكشوفة', () => {
  assert.ok(CSS_SRC.includes('on(EV.PLAYER_HIT'), 'لازم يسمع PLAYER_HIT');
  assert.ok(CSS_SRC.includes('window.__PHHURT ='), 'لازم __PHHURT للتجربة');
  assert.ok(CSS_SRC.includes('window.__PHHURTSTATS'), 'لازم __PHHURTSTATS');
});
test('الشاشة الحمرا: الحواف بس — التدرّج يبدأ من ٦٥٪ وشدة مخفّضة ٤٠٪', () => {
  const m = CSS_SRC.match(/#ph-dmg\{[^}]*radial-gradient\(([^)]*)\)/);
  assert.ok(m, 'مفيش تدرّج في #ph-dmg');
  const g = m[1];
  assert.ok(g.includes('#0000 65%'), 'النص لازم يفضل نضيف لحد ٦٥٪ من القطر: ' + g);
  assert.ok(!/#0000 40%/.test(g), 'التدرّج القديم (٤٠٪) كان بيغطي الشاشة كلها');
  assert.ok(g.includes('#6E1B1B5c'), 'الشدة اتهدّت ٤٠٪ (99 → 5c)');
  assert.ok(g.includes('#6E1B1B8a'), 'أعلى شدة اتهدّت ٤٠٪ (e6 → 8a)');
});
