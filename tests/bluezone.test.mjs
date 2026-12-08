// اختبار ٧٦٠: المنطقة الزرقاء — بتقتل (طلب علي ٨:٤٨: «في ببجي الدايرة بتقتل»)
import * as THREE from 'three';
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
globalThis.window = globalThis;
globalThis.document = { createElement: () => ({ style: {}, getContext: () => null }), getElementById: () => null, querySelector: () => null, head: { appendChild() {} }, body: { appendChild() {} } };

const combat = await import('../src/modules/combat.js');
const { zoneAt, zoneOutside, zoneDamageStep, ZONE } = combat;

let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };

const HALF = 125;
const R0 = ZONE.radii[0] * HALF, R1 = ZONE.radii[1] * HALF, R2 = ZONE.radii[2] * HALF, R3 = ZONE.radii[3] * HALF;

// ---- التوقيت: أول قفل بعد ٩٠ ثانية ----
ok('قبل ٩٠ ثانية مفيش منطقة', zoneAt(0, HALF).active === false && zoneAt(89, HALF).active === false, zoneAt(89, HALF));
ok('عند ٩٠ ثانية بتبدأ', zoneAt(90, HALF).active === true, zoneAt(90, HALF));
ok('نصف القطر الأول = ٠.٩٢ من نص الخريطة', Math.abs(zoneAt(90, HALF).r - R0) < 1e-6, zoneAt(90, HALF).r);

// ---- كل قفل بياخد ٤٠ ثانية ----
const s1 = ZONE.startS + ZONE.shrinkS;         // ١٣٠
ok('بعد ٤٠ ثانية القفل الأول خلص', Math.abs(zoneAt(s1, HALF).r - R1) < 1e-6, zoneAt(s1, HALF).r);
ok('نص القفل: بين الاتنين', (() => { const m = zoneAt(ZONE.startS + ZONE.shrinkS / 2, HALF).r; return m < R0 && m > R1; })(), zoneAt(ZONE.startS + 20, HALF).r);
ok('القفل مش بينزل تحت التاني في نص الطريق', zoneAt(ZONE.startS + 20, HALF).r > R1, zoneAt(ZONE.startS + 20, HALF).r);

// ---- راحة ٤٥ ثانية بعد كل قفل ----
ok('وقت الراحة القطر ثابت', Math.abs(zoneAt(s1 + 40, HALF).r - R1) < 1e-6, zoneAt(s1 + 40, HALF).r);
ok('الراحة ٤٥ ثانية بالظبط', Math.abs(zoneAt(s1 + ZONE.holdS - 1, HALF).r - R1) < 1e-6 && zoneAt(s1 + ZONE.holdS, HALF).shrinking === true, zoneAt(s1 + ZONE.holdS, HALF));

// ---- ثلاث مراحل وبعدها بتفضل صغيرة ----
const per = ZONE.shrinkS + ZONE.holdS;
ok('المرحلة التانية بتقفل لـ ٠.٤٠', Math.abs(zoneAt(ZONE.startS + per + ZONE.shrinkS, HALF).r - R2) < 1e-6, zoneAt(ZONE.startS + per + ZONE.shrinkS, HALF).r);
ok('المرحلة التالتة بتقفل لـ ٠.١٨', Math.abs(zoneAt(ZONE.startS + 2 * per + ZONE.shrinkS, HALF).r - R3) < 1e-6, zoneAt(ZONE.startS + 2 * per + ZONE.shrinkS, HALF).r);
ok('بعد ٥ دقايق بتفضل ٠.١٨ (مش بتقفل لصفر)', Math.abs(zoneAt(600, HALF).r - R3) < 1e-6, zoneAt(600, HALF).r);

// ---- الضرر خفيف: اللاعب عنده وقت يرجع ----
const dps = ZONE.dps;
ok('ضرر المرحلة الأولى ٢ في الثانية', dps[0] === 2, dps[0]);
ok('أقصى ضرر ≥ ٢٥ في الثانية (الدايرة بتقتل)', Math.max(...dps) >= 25, Math.max(...dps));
const surviveS = 100 / Math.max(...dps);
ok('أقصى ضرر يقتل في أقل من ٥ ثواني (' + surviveS.toFixed(1) + ' ثانية)', surviveS < 5, surviveS);
ok('أول مرحلة بتديك وقت تتحرك (أكتر من ٣٠ ثانية)', 100 / dps[0] > 30, 100 / dps[0]);
ok('الضرر بيكبر مع المراحل', dps[0] < dps[1] && dps[1] < dps[2] && dps[2] < dps[3], dps);
/* الضرر بيزيد جوه المرحلة نفسها مع الوقت */
const early = zoneAt(ZONE.startS + 5, HALF).dps, late = zoneAt(ZONE.startS + 35, HALF).dps;
ok('الضرر بيزيد مع الوقت جوه المرحلة (' + early + ' → ' + late + ')', late > early, [early, late]);
/* واللي بره الدايرة في المرحلة الأخيرة بيموت فعلاً: ٣٠ ضرر/ث × ٤ ثواني = ١٢٠ */
ok('٤ ثواني بره في المرحلة الأخيرة = موت', zoneDamageStep({ active: true, dps: dps[3] }, 4, true) >= 100, zoneDamageStep({ active: true, dps: dps[3] }, 4, true));

// ---- بره / جوّه ----
const z = { active: true, cx: 0, cz: 0, r: 50, dps: 1 };
ok('جوّه الدايرة مفيش ضرر', zoneOutside(z, 10, 10) === false, zoneOutside(z, 10, 10));
ok('بره الدايرة فيه ضرر', zoneOutside(z, 60, 0) === true, zoneOutside(z, 60, 0));
ok('على الحد بالظبط = جوّه', zoneOutside(z, 50, 0) === false, zoneOutside(z, 50, 0));
ok('منطقة مش شغالة = مفيش ضرر', zoneOutside({ active: false, r: 50, cx: 0, cz: 0 }, 999, 999) === false);

// ---- خطوة الضرر ----
ok('ثانية واحدة × ١ = ١ ضرر', Math.abs(zoneDamageStep(z, 1, true) - 1) < 1e-9, zoneDamageStep(z, 1, true));
ok('٥ ثواني × ٢.٤ = ١٢', Math.abs(zoneDamageStep({ active: true, dps: 2.4 }, 5, true) - 12) < 1e-9, zoneDamageStep({ active: true, dps: 2.4 }, 5, true));
ok('جوّه مفيش ضرر', zoneDamageStep(z, 5, false) === 0);
ok('dt سالب مايضرش', zoneDamageStep(z, -3, true) === 0);

// ---- الهوكس اللي الميني ماب بيقراها ----
ok('blueZone بترجع كائن', typeof combat.blueZone === 'function' && typeof combat.blueZone() === 'object', typeof combat.blueZone);
const bz = combat.blueZone();
ok('blueZone فيها active و r', 'active' in bz && 'r' in bz && 'cx' in bz && 'cz' in bz, bz);
ok('resetZone بتشتغل', (() => { combat.resetZone(); const b = combat.blueZone(); return b.active === false && b.r === 0; })(), combat.blueZone());

/* ٤:٤٨ (طلب علي): من برّه الزون مفيش جسم ومفيش تنت خالص — الكادر يبقى طبيعي.
   من جوّه: الحاجز بيبان (BackSide = طبقة واحدة على الحيطة البعيدة)،
   ولازق فيه: مفيش جسم، تنت شاشة بداله. */
const Z = { active: true, cx: 0, cz: 0, r: 50 };
const far = combat.zoneWallVisual(80, 0, Z);
ok('بعيد برّه: مفيش حاجز خالص', far.wallVisible === false && far.wallOpacity === 0, far);
ok('بعيد برّه: مفيش تنت', far.tint === 0, far.tint);
ok('بعيد برّه: inside = false', far.inside === false, far);
const midIn = combat.zoneWallVisual(0, 0, Z);
ok('جوّه في النص: الحاجز بيتشاف في البعد', midIn.wallVisible === true && Math.abs(midIn.wallOpacity - combat.ZONE.wallAlpha) < 0.001, midIn);
ok('جوّه في النص: مفيش تنت', midIn.tint === 0, midIn.tint);
ok('جوّه في النص: inside = true', midIn.inside === true);
const edge = combat.zoneWallVisual(50, 0, Z);
ok('لازق في الحاجز من جوّه: مفيش جسم', edge.wallVisible === false && edge.inside === true, edge);
ok('لازق في الحاجز: تنت شغال', edge.tint >= combat.ZONE_VIEW.tintMax * 0.9, edge.tint);
const edgeOut = combat.zoneWallVisual(51, 0, Z);
ok('لازق فيه من برّه: مفيش جسم ومفيش تنت', edgeOut.wallVisible === false && edgeOut.tint === 0 && edgeOut.inside === false, edgeOut);
const bandOut = combat.zoneWallVisual(50 + 2.5 + 3, 0, Z);
ok('برّه على ٥.٥ م: مفيش حاجز ومفيش تنت', bandOut.wallVisible === false && bandOut.tint === 0, bandOut);
const bandIn = combat.zoneWallVisual(50 - 2.5 - 3, 0, Z);
ok('جوّه على ٥.٥ م من الحاجز: حاجز نص شفافية', bandIn.wallVisible === true && bandIn.wallOpacity > 0.01 && bandIn.wallOpacity < combat.ZONE.wallAlpha, bandIn);
/* الميش نفسه: BackSide على الحاجز والحلقة، ومفيش DoubleSide في الوحدة كلها */
{
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../src/modules/combat.js', import.meta.url), 'utf8');
  ok('الحاجز والحلقة BackSide', (src.match(/THREE\.BackSide/g) || []).length >= 2, (src.match(/THREE\.BackSide/g) || []).length);
  ok('مفيش DoubleSide في combat.js (كان بيدي ٤ طبقات)', (src.match(/THREE\.DoubleSide/g) || []).length === 0);
}
const off = combat.zoneWallVisual(0, 0, { active: false, r: 0 });
ok('الزون مقفول: مفيش حاجز ولا تنت', off.wallVisible === false && off.tint === 0);

console.log('bluezone: ' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
