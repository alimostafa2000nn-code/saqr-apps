// ٩٠٨: applyGroundTextures في worldart.js بيكتب على المادة نفسها (m.material.color.setHex و
// m.material.map = ...) بدل ما يكتب على نسخة. أي مادة مشتركة بين ميشين كانت بتتغيّر للاتنين
// مرة واحدة — نفس شكل الباج اللي بنحاربه (قرار جماعي بيغلب قرار فردي).
// التيست ده اتكتب **قبل** الإصلاح وبيفشل عليه.
globalThis.window = globalThis;
const THREE = await import('three');
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const m0 = src.match(/export function ownMaterial\(m\) \{[\s\S]*?\n\}/);
ok(!!m0, 'ownMaterial موجودة في worldart.js');
const ownMaterial = m0 ? new Function(m0[0].replace('export ', '') + '; return ownMaterial;')() : () => null;

const shared = new THREE.MeshLambertMaterial({ color: 0x8a6a45 });
const a = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), shared);
const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), shared);
ok(a.material === b.material, 'قبل: المادتين واحدة (نفس الكائن)');

ownMaterial(a); ownMaterial(b);
ok(a.material !== b.material, 'بعد: كل ميش بقى له مادة خاصة');
ok(a.material !== shared && b.material !== shared, 'بعد: مفيش ميش لسه على المادة المشتركة');

a.material.color.setHex(0x00ff00);
ok(b.material.color.getHex() === 0x8a6a45, 'تغيير لون ميش مش بيغيّر لون التاني (b فضل 0x8a6a45)');
ok(shared.color.getHex() === 0x8a6a45, 'المادة الأصلية ما اتغيّرتش');

const first = a.material;
ownMaterial(a); ownMaterial(a);
ok(a.material === first, 'النداء المتكرر ما بيعملش نسخ زيادة');

const i = src.indexOf('function applyGroundTextures(j)');
const j = src.indexOf('\n}', i);
const body = src.slice(i, j);
const callAt = body.indexOf('ownMaterial(m)');
const writeAt = body.search(/m\.material\.(color|map)\s*[.=]/);
ok(callAt > 0, 'applyGroundTextures بتنادي ownMaterial');
ok(writeAt > 0 && callAt < writeAt, 'النداء قبل أول كتابة على m.material.color / m.material.map');

console.log('\n' + pass + ' نجح، ' + fail + ' فشل');
if (fail) process.exit(1);
