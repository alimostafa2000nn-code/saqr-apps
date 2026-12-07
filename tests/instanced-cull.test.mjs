// قاعدة الـInstancedMesh: الكرة بتتحسب من الجيومتري (حول الأصل) مش من مواقع النسخ.
// فلو النسخ منشرة على الخريطة، الميش كله بيتشال بالـfrustum وهو موجود — والعدّاد بيقول موجود.
// الحل: computeBoundingSphere() بعد ما المصفوفات تتكتب، أو frustumCulled = false.
// node tests/instanced-cull.test.mjs
import fs from 'fs'; import path from 'path';

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const root = path.resolve('src');
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (e.name.endsWith('.js')) files.push(p);
} };
walk(root);
files.sort();

const WINDOW = 40;
const sites = [];

for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!/new THREE\.InstancedMesh/.test(l)) continue;
    if (/^\s*(\/\/|\*)/.test(l)) continue;                    // تعليق
    const win = lines.slice(i, i + WINDOW).join('\n');
    const guarded = /computeBoundingSphere/.test(win) || /\.frustumCulled\s*=\s*false/.test(win);
    sites.push({ where: path.relative(path.resolve('.'), f) + ':' + (i + 1), guarded });
  }
}

console.log('— مواقع InstancedMesh (' + sites.length + ') —');
for (const s of sites) console.log((s.guarded ? '  ok   ' : '  FAIL ') + s.where);
console.log('');

ok(sites.length > 0, 'لقى مواقع InstancedMesh في src (' + sites.length + ')');
const bad = sites.filter(s => !s.guarded);
ok(bad.length === 0,
  bad.length === 0
    ? 'كل InstancedMesh محصّن (computeBoundingSphere أو frustumCulled=false)'
    : 'InstancedMesh من غير حماية: ' + bad.map(b => b.where).join(', '));

console.log(`\n${pass} pass · ${fail} fail`);
process.exit(fail ? 1 : 0);
