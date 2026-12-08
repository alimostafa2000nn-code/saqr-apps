// لون الضباب: لازم يكون أغمق من السما عند منسوب الجبال، مش أفتح منها
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/modules/lighting.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const lers = [...src.matchAll(/uBase\.value\)\.lerp\(atmU\.(uBaseZen|uHaze)\.value, ([\d.]+)\)/g)].map(m => [m[1], +m[2]]);
ok(lers.length >= 2, 'الضباب مربوط بـuBase في مكانين (hazeLock + applyAtmos): ' + lers.length);
ok(lers.every(l => l[0] === 'uBaseZen'), 'الاتنين بيروحوا ناحية uBaseZen مش uHaze الدافي: ' + lers.map(l => l[0]).join(','));
ok(lers.every(l => Math.abs(l[1] - 0.55) < 1e-9), 'النسبة 0.55 في الاتنين: ' + lers.map(l => l[1]).join(','));

// الحساب: اللون الناتج لازم يطلع أغمق من لون الأفق القديم
const s2l = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const L = t => 0.2126 * s2l(t[0]) + 0.7152 * s2l(t[1]) + 0.0722 * s2l(t[2]);
const base = [0xA6, 0xD6, 0xF6], zen = [0x0A, 0x3F, 0x8F], hazeWarm = [204, 187, 157];
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const oldFog = mix(base, hazeWarm, 0.35), newFog = mix(base, zen, 0.55);
ok(L(oldFog) > L(newFog), 'الضباب الجديد أغمق: L ' + L(oldFog).toFixed(0) + ' → ' + L(newFog).toFixed(0));
const skyM = [102, 140, 186];
const lw = t => 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2];   // معانٍ وزني على sRGB للمقارنة
const drop = 1 - lw(newFog) / lw(skyM);
ok(drop > 0.04 && drop < 0.20, 'الضباب أغمق من السما المقاسة (102,140,186) بنسبة ' + (drop * 100).toFixed(1) + '٪ — أغمق يبان فصل، مش أفتح يبان شريط');
ok(lw(newFog) > 60, 'الضباب مش غامق لدرجة خط أسود: L=' + lw(newFog).toFixed(0));
console.log('');
console.log(fail === 0 ? 'FOG COLOUR OK (' + pass + ' passed)' : 'FOG COLOUR FAILED (' + pass + ' passed, ' + fail + ' failed)');
if (fail) process.exitCode = 1;
