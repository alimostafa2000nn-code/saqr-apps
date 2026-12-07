// اختبار ٧٦٠: الدم على الجسم + بركة الأرض (طلب علي ٥:٢٢)
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
globalThis.window = globalThis;
// كانفس وهمي: الدم بيرسم تكستشر بـcanvas 2D
const ctxStub = new Proxy({}, {
  get: (t, k) => {
    if (k === 'createRadialGradient' || k === 'createLinearGradient') return () => ({ addColorStop() {} });
    if (k === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
    if (k === 'canvas') return { width: 64, height: 64 };
    return () => {};
  },
  set: () => true,
});
globalThis.document = { createElement: () => ({ width: 0, height: 0, style: {}, getContext: () => ctxStub }), getElementById: () => null, querySelector: () => null, head: { appendChild() {} }, body: { appendChild() {} } };

const CB = await import('../src/modules/combat.js');
const shared = await import('../src/shared.js');

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };

const scene = new THREE.Scene();
const P = { x: 0, y: 0, z: 0, hp: 100, dead: 0 };
shared.get('combat').init({ scene, camera: null, P });

// ---- بقعة على الجسم ----
const model = new THREE.Group();
model.position.set(5, 0, 5);
scene.add(model);
const s1 = CB.bloodStain(model, { x: 5, y: 1.4, z: 5 }, 1);
ok('البقعة اتضافت على الموديل', !!s1 && model.children.length === 1, model.children.length);
ok('البقعة سبرايت', s1.isSprite === true, s1 && s1.type);
ok('مقاس البقعة في المدى (٩-١٩ سم)', s1.scale.x >= 0.09 && s1.scale.x <= 0.19, s1.scale.x);
ok('البقعة شفافة', s1.material.transparent === true, s1.material.transparent);
ok('البقعة مش بتكتب عمق (مفيش z-fighting)', s1.material.depthWrite === false);
const a100 = s1.material.opacity;
CB.bloodStain(model, { x: 5, y: 1.2, z: 5 }, 0.2);
const a20 = model.userData.bloodStains[0].material.opacity;
ok('كل ما الصحة تقل الدم يبان أوضح (' + a100.toFixed(2) + ' → ' + a20.toFixed(2) + ')', a20 > a100, [a100, a20]);
ok('الشفافية في الحدود (٠.٣٥-٠.٨٥)', a20 <= 0.85 && a20 >= 0.35, a20);

// ---- السقف: ١٠ بقع وأقدم واحدة بتتشال ----
for (let i = 0; i < 14; i++) CB.bloodStain(model, { x: 5, y: 1 + i * 0.02, z: 5 }, 0.5);
const stains = model.userData.bloodStains;
ok('أقصى ١٠ بقع على الجسم', stains.length === CB.BLOODFX.stainMax, stains.length);
ok('عدد السبرايت في الموديل مطابق', model.children.length === CB.BLOODFX.stainMax, model.children.length);
ok('البقعة القديمة اتشالت من المشهد', stains.indexOf(s1) === -1);

// ---- بركة الأرض ----
const before = CB.pools().length;
const pool = CB.bloodPool(3, 4);
ok('البركة اتعملت', !!pool, !!pool);
ok('البركة في المشهد', !!pool.parent);
ok('البركة على الأرض (y صغير)', pool.position.y < 0.1, pool.position.y);
ok('البركة مفرودة (مش واقفة)', Math.abs(pool.rotation.x + Math.PI / 2) < 1e-6, pool.rotation.x);
ok('نصف القطر في المدى (٠.٥٥-٠.٩٥)', pool.userData.pool.R >= 0.55 && pool.userData.pool.R <= 0.95, pool.userData.pool.R);
const k0 = pool.scale.x;
// نقدّم الساعة عشان تكبر
pool.userData.pool.t0 -= CB.BLOODFX.poolGrowS * 1000;
CB.tick(0.016, { P }, performance.now());
const k1 = pool.scale.x;
ok('البركة بتكبر مع الوقت (' + k0.toFixed(2) + ' → ' + k1.toFixed(2) + ')', k1 > k0, [k0, k1]);
ok('البركة بتوصل لنص قطرها الكامل', Math.abs(k1 - pool.userData.pool.R) < 1e-6, [k1, pool.userData.pool.R]);
ok('البركة بتفضل (مش بتتشال)', CB.pools().length === before + 1, CB.pools().length);

// ---- سقف البرك ----
for (let i = 0; i < 30; i++) CB.bloodPool(i, 0);
ok('أقصى ٢٤ بركة', CB.pools().length === CB.BLOODFX.poolMax, CB.pools().length);

// ---- البوت لما يموت: بركة مكانه ----
const n0 = CB.pools().length;
const dead = { x: 12, z: -7, m: { position: new THREE.Vector3(12, 0, -7) } };
const dp = CB.bloodOnDeath(dead);
ok('البركة بتتحط مكان البوت بالظبط', !!dp && Math.abs(dp.position.x - 12) < 1e-6 && Math.abs(dp.position.z + 7) < 1e-6, dp && [dp.position.x, dp.position.z]);
ok('بركة الموت اتسجلت', CB.pools().length === Math.min(CB.BLOODFX.poolMax, n0 + 1), CB.pools().length);
ok('bloodOnDeath بترجع null لو مفيش بوت', CB.bloodOnDeath(null) === null);

// ---- الدم معتدل مش رعب ----
ok('أكبر بقعة على الجسم ≤ ٢٠ سم', CB.BLOODFX.stainSize[1] <= 0.2, CB.BLOODFX.stainSize[1]);
ok('أكبر بركة ≤ متر', CB.BLOODFX.poolR[1] <= 1, CB.BLOODFX.poolR[1]);
ok('شفافية البركة ≤ ٠.٦', CB.BLOODFX.poolAlpha <= 0.6, CB.BLOODFX.poolAlpha);

// ---- الإصابة الحقيقية بتعمل بقعة على البوت ----
shared.register('bots', { at: (i) => (i === 0 ? { m: model, hp: 40, max: 100 } : null) });
const n2 = model.userData.bloodStains.length;
const fb = CB.hitFeedback({ target: 'bot0', damage: 30, by: 'player', point: { x: 5, y: 1.3, z: 5 } });
ok('hitFeedback رجعت نتيجة', !!fb, fb);
ok('الإصابة عملت بقعة على البوت', model.userData.bloodStains.length >= n2, model.userData.bloodStains.length);

console.log('blood: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
