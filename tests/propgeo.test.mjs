// ٩٨٣: الصناديق والبراميل والطبالي نماذج 3D حقيقية مدموجة (مش box+تكستشر) وبميزانية تراينجل محدودة.
import { crateGeometry, barrelGeometry, palletGeometry, sandbagGeometry, triCount } from '../src/modules/propgeo.js';
import { readFileSync } from 'node:fs';
let fail = 0; const ok = (c, m) => { if (!c) fail++; console.log(c ? 'PASS' : 'FAIL', m); };
const c = crateGeometry(), b = barrelGeometry(), p = palletGeometry();
ok(triCount(c) > 300 && triCount(c) < 700, 'الصندوق شرائح وقوايم وحديد: ' + triCount(c));
ok(triCount(b) > 250 && triCount(b) < 600, 'البرميل بضلوع وحلقتين: ' + triCount(b));
ok(triCount(p) > 100 && triCount(p) < 300, 'الطبلية ألواح متباعدة: ' + triCount(p));
for (const [n, g] of [['crate', c], ['barrel', b], ['pallet', p]]) ok(['position', 'normal', 'uv', 'color'].every(k => g.attributes[k]), n + ' عنده position/normal/uv/color');
const props = readFileSync(new URL('../src/modules/props.js', import.meta.url), 'utf8');
ok(/batch\('crate', crateGeometry\(\)/.test(props) && /batch\('barrel', barrelGeometry\(\)/.test(props), 'props بيستخدم النماذج');
const cover = readFileSync(new URL('../src/modules/cover.js', import.meta.url), 'utf8');
ok(/'pallet'\]/.test(cover) && /'barrel'\]/.test(cover), 'cover فيه طبلية وبراميل');
const sb = sandbagGeometry();
ok(triCount(sb) > 60 && triCount(sb) < 1500 && sb.attributes.color && sb.attributes.uv, 'كيس الرمل مخدّة مش مكعب: ' + triCount(sb));
process.exit(fail ? 1 : 0);
