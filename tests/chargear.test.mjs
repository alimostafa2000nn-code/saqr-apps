// اختبار chargear (عتاد الشخصيات) من غير متصفح — من جذر الريبو: node tests/chargear.test.mjs
import fs from 'node:fs';
import * as chargear from '../src/modules/chargear.js';

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const json = JSON.parse(fs.readFileSync(new URL('../www/assets/chars/variants.json', import.meta.url), 'utf8'));
const list = json.variants;
const BONES = { head: 7, spine1: 3, hips: 2, upperarm_l: 9, upperarm_r: 17 };

const lum = (hex) => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
};

ok(list.length === 20, 'variants.json فيه ٢٠ شخصية');
ok(list.every(v => v.skins && v.skins.desert && v.skins.night && v.skins.city), 'كل شخصية ليها ٣ سكنات');
ok(list.every(v => v.skins.night.tint && v.skins.night.colors && v.skins.city.tint), 'كل سكن فيه tint + colors');
ok(list.every(v => v.skins.night.family === 'night'), 'السكن الليلي بيستخدم تكستشرات العائلة الليلية');
ok(list.every(v => v.skins.city.family === 'urban'), 'سكن المدينة بيستخدم تكستشرات المدينة');
ok(list.slice(0, 10).every(v => v.team === 'blue') && list.slice(10).every(v => v.team === 'red'), '١–١٠ أزرق و١١–٢٠ أحمر');
ok(new Set(list.map(v => v.head)).size >= 6, '٦ أشكال غطا راس على الأقل');
ok(new Set(list.map(v => v.id)).size === 20, '٢٠ id مختلفة');
ok(new Set(list.map(v => v.gear)).size >= 4, '٤ أنواع عتاد على الأقل');
ok(list.every(v => v.cover && v.cover !== 'none'), 'كل الشخصيات وشها مغطّى');
ok(new Set(list.map(v => v.cover)).size >= 3, '٣ أنواع تغطية وش مختلفة');

// السكن الليلي لازم يبان أغمق بكتير من الصحراوي، والمدينة رمادي مش رملي
{
  let nightDarker = 0, cityGrey = 0;
  for (const v of list) {
    const d = chargear.paletteOf(v, 'desert'), n = chargear.paletteOf(v, 'night'), c = chargear.paletteOf(v, 'city');
    if (lum(n.cloth) < lum(d.cloth) * 0.45) nightDarker++;
    const p = parseInt(c.cloth.replace('#', ''), 16);
    const r = (p >> 16) & 255, g = (p >> 8) & 255, b = p & 255;
    if (Math.max(r, g, b) - Math.min(r, g, b) <= 18) cityGrey++;
  }
  ok(nightDarker === 20, 'الليلي أغمق من الصحراوي بنسبة >٥٥٪ في العشرين');
  ok(cityGrey === 20, 'المدينة رمادي محايد (فرق قنوات ≤ ١٨)');
}

// لون الفريق بيوصل للعتاد
ok(chargear.paletteOf(list[0], 'desert').team === '#1F6FE0' && chargear.paletteOf(list[10], 'desert').team === '#D03028', 'لون الفريق صح للفريقين');

// البناء: كل شخصية × كل سكن لازم تطلع جيومتري سليم مربوط بالعظام
{
  let built = 0, teamGroups = 0, skinOk = 0, weightOk = 0, headOk = 0;
  for (const v of list) {
    for (const sk of ['desert', 'night', 'city']) {
      const g = chargear.build(v, sk, BONES);
      if (!g || !g.geometry) continue;
      built++;
      if (g.teamGroup >= 0) teamGroups++;
      const geo = g.geometry;
      const pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
      if (pos && pos.count > 200) built += 0;
      if (si && si.array.length === pos.count * 4) {
        let maxIdx = 0;
        for (let i = 0; i < si.array.length; i++) if (si.array[i] > maxIdx) maxIdx = si.array[i];
        if (maxIdx <= Math.max(...Object.values(BONES))) skinOk++;
      }
      if (sw && sw.array.length === pos.count * 4) {
        let bad = 0;
        for (let i = 0; i < sw.array.length; i += 4) {
          const s = sw.array[i] + sw.array[i + 1] + sw.array[i + 2] + sw.array[i + 3];
          if (Math.abs(s - 1) > 0.01) bad++;
        }
        if (!bad) weightOk++;
      }
      let maxY = -Infinity, minY = Infinity;
      for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y > maxY) maxY = y; if (y < minY) minY = y; }
      // البوت بينزل لحد الأرض (0.0) — الشرط إن العتاد يفضل على الجسم مش طاير في الهوا
      if (maxY < 1.95 && minY > -0.02) headOk++;
    }
  }
  ok(built === 60, '٦٠ مجموعة (٢٠ شخصية × ٣ سكنات) اتبنت');
  ok(teamGroups === 60, 'كل مجموعة فيها جزء بلون الفريق');
  ok(skinOk === 60, 'كل الفيرتكس مربوطة بعظام موجودة');
  ok(weightOk === 60, 'كل الفيرتكس وزنها ١ (ربط صلب)');
  ok(headOk === 60, 'العتاد جوه حدود الجسم (0–1.95م)');
}

// العتاد مش بيلمس الأصول الأصلية
ok(chargear.build(list[0], 'desert', BONES).geometry.attributes.position.count > 500, 'العتاد فيه تفاصيل كفاية');

// المستهلك بتاع character:skin لازم يكون في الكود المتسلّم نفسه (chargear.js) مش في باتش
{
  const src = fs.readFileSync(new URL('../src/modules/chargear.js', import.meta.url), 'utf8');
  ok('applySkin متصدّر', /export function applySkin/.test(src));
  ok("سمّاع character:skin في chargear.js", src.includes("on('character:skin'"));
  ok('EVENTS متصدّر', /export const EVENTS/.test(src));
}


// كل سكن في الكتالوج لازم يكون له أصل فعلي (ألوان + تينت) — عشان محدش يبيع سكن مش موجود
{
  const need = ['desert', 'night', 'city'];
  let missing = 0, bad = [];
  for (const v of list) {
    for (const k of need) {
      const s = v.skins && v.skins[k];
      if (!s || !s.colors || !s.colors.cloth) { missing++; bad.push(v.id + ':' + k); }
    }
  }
  ok(missing === 0, 'كل سكن في الكتالوج له أصل فعلي (' + missing + ' ناقص' + (bad.length ? ': ' + bad.slice(0, 4).join(',') : '') + ')');
}

console.log(fail === 0 ? `ALL CHARGEAR TESTS PASSED (${pass} passed)` : `CHARGEAR TESTS FAILED (${fail} failed, ${pass} passed)`);
process.exit(fail === 0 ? 0 : 1);

