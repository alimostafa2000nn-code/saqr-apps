// فئة باج: export مش هو registry.
// أي دالة بيستهلكها حد بـ get('اسم').fn() لازم تكون موجودة على الكائن اللي بيتبعت لـregister().
// الاختبار بيقرا المصدر (مفيش دوم ولا متصفح) وبيقارن قايمة المستهلكين بمفاتيح الـMOD.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..', 'src', 'modules');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

// نداءات حقيقية موجودة في src: get('موديول').دالة
const CONSUMED = [
  ['weapons', 'takeWeapon', 'src/modules/lootinv.js:928'],
  ['grenades', 'throwAt', 'src/main.js:1100'],
  ['loadout', 'weapon', 'src/main.js:1328'],
  ['attach', 'isSuppressed', 'src/main.js:667'],
  ['attach', 'mods', 'src/modules/weapons.js:283'],
  ['wpnmesh', 'build', 'src/modules/bots.js:326'],
];

function keysOfBlock(body) {
  const keys = new Set();
  for (const line of body.split('\n')) {
    if (!/^\s{2}\S/.test(line)) continue;
    if (/^\s{2}\}/.test(line)) continue;
    for (const part of line.trim().split(',')) {
      const m = part.trim().match(/^([a-zA-Z_$][\w$]*)\s*(?:[:(]|$)/);
      if (m) keys.add(m[1]);
    }
  }
  return keys;
}

function modKeys(file, name) {
  const s = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const at = s.indexOf("register('" + name + "'");
  if (at < 0) return null;
  const line = s.slice(at, s.indexOf('\n', at));
  const inline = line.match(/register\('[^']+'[^)]*\{([^}]*)\}/);
  if (inline) return new Set(inline[1].split(',').map(x => x.trim()).filter(Boolean));
  const named = s.match(new RegExp("register\\('" + name + "'\\s*,\\s*([A-Za-z_$][\\w$]*)\\s*\\)"));
  let body = null;
  if (named) {
    const i = s.search(new RegExp('(?:const|let|var)\\s+' + named[1] + '\\s*=\\s*\\{'));
    if (i < 0) return null;
    body = s.slice(i, s.indexOf('\n};', i));
  } else {
    body = s.slice(at, s.indexOf('\n});', at));
  }
  return keysOfBlock(body);
}

for (const [mod, fn, where] of CONSUMED) {
  const keys = modKeys(mod + '.js', mod);
  if (!keys) { ok(false, mod + ': مفيش register() خالص (مستهلك من ' + where + ')'); continue; }
  ok(keys.has(fn), mod + '.' + fn + ' على الـMOD (مستهلكة من ' + where + ')');
}

// موديولات دورة الحياة: لازم init على الأقل. والباقي: لازم كائن مش فاضي
const LIFECYCLE = ['weapons.js', 'attach.js', 'grenades.js', 'loadout.js'];
for (const f of LIFECYCLE) {
  const name = f.replace('.js', '');
  const keys = modKeys(f, name);
  ok(!!keys && keys.has('init'), name + ': register() فيه init (' + (keys ? [...keys].length : 0) + ' مفتاح)');
}
for (const f of ['wpnmesh.js', 'impactfx.js', 'weaponsscreen.js']) {
  const name = f.replace('.js', '');
  const keys = modKeys(f, name);
  ok(!!keys && keys.size >= 1, name + ': register() مش فاضي (' + (keys ? [...keys].length : 0) + ' مفتاح)');
}

console.log('\n' + (fail ? 'REGISTRY SURFACE FAILED' : 'ALL REGISTRY SURFACE TESTS PASSED') + ' (' + pass + ' passed' + (fail ? ', ' + fail + ' failed' : '') + ')');
process.exit(fail ? 1 : 0);
