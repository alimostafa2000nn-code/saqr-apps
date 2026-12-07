// الباندل لازم يكون مبني من نفس src اللي في الشجرة — وإلا كل تحقق بصري بيكذب.
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const root = path.resolve('.');
const info = path.join(root, 'www/bundle.info');
const bundle = path.join(root, 'www/game.bundle.js');

ok(fs.existsSync(bundle), 'الباندل موجود');
ok(fs.existsSync(info), 'www/bundle.info موجود (شغّل sh build.sh)');

if (fs.existsSync(info)) {
  const [srcSha] = fs.readFileSync(info, 'utf8').trim().split(/\s+/);
  const files = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.js')) files.push(p);
  } };
  walk(path.join(root, 'src'));
  files.sort();
  const h = crypto.createHash('sha256');
  for (const f of files) h.update(fs.readFileSync(f));
  const now = h.digest('hex');
  ok(srcSha === now, 'الباندل مبني من نفس src (src=' + now.slice(0, 12) + ' bundle=' + String(srcSha).slice(0, 12) + ')');
}
if (fail) {
  console.log('');
  console.log('ملاحظة: لو ده على فرع فيه تغييرات src ولسه متدمجش — ده متوقع، مش كسر.');
  console.log('التست بيحمي إن الباندل مطابق للـsrc. اعملي:  sh build.sh  وبعدين شغّل السويت تاني.');
}
console.log((fail ? 'BUNDLE FRESH TESTS FAILED' : 'bundle fresh ok') + ` (${pass} passed, ${fail} failed)`);
process.exit(fail ? 1 : 0);
