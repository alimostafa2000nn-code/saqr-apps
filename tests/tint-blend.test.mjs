// ٩٢٤: السقف والحيطة ماياخدوش نفس وزن المزج.
// ٠٫٣٠ كان صح للحيطة (طوب كامل على حيطة بيبان غلط)، وبعدين نفس الدالة استخدمت للسقف،
// فالسقف ورث تخفيف الحيطة: لون طوب (125,70,54) بيتلخبط ٣٠٪ بس مع قاعدة (214,208,196)
// فيطلع ١٨٧ — مقابل حيطة ١٨٥–٢٠٠. يعني غير مرئي. الرقم مش المهم، الفرق هو المهم.
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

let mod = null;
try { mod = await import('../src/modules/tintweights.js'); }
catch (e) { console.log('IMPORT FAIL', String(e.message).slice(0, 200)); }

if (mod && mod.blendFor) {
  const wall = mod.blendFor('wall'), roof = mod.blendFor('roof');
  ok(roof !== wall, 'السقف والحيطة مش نفس الوزن (حيطة ' + wall + ' / سقف ' + roof + ')');
  ok(roof > wall, 'السقف بياخد لونه أكتر من الحيطة');
  ok(wall === 0.30, 'الحيطة فضلت ٠٫٣٠ زي ما كانت');
  ok(roof >= 0.80 && roof <= 0.95, 'السقف في النطاق المتفق عليه ٠٫٨٠–٠٫٩٥: ' + roof);
  ok(mod.blendFor('slab') === 0.30, 'أي دور تاني بيرجع للحيطة، مش للسقف');
  ok(mod.blendFor('nonsense') === 0.30, 'دور مجهول بيرجع للافتراضي');
  // الحساب اللي اتقال في التقرير: طوب ١٢٥ على قاعدة ٢١٤
  const mix = (w) => Math.round(0.7 * 214 * 0 + (1 - w) * 214 + w * 125);
  const oldV = mix(0.30), newV = mix(roof);
  ok(oldV === 187, 'الرقم القديم ١٨٧ (طلع ' + oldV + ')');
  ok(newV <= 145, 'الرقم الجديد تحت ١٤٥ (طلع ' + newV + ')');
} else {
  ok(false, 'tintweights.js مش موجود أو blendFor مش متصدّر');
}
console.log((fail ? 'RED ' : 'GREEN ') + pass + '/' + (pass + fail));
process.exit(fail ? 1 : 0);
