// ٩٨٨: الكونتينرات كانت كلها بنفس اللون (كاش المادة بالملف) وأملس من غير تفاصيل.
// القاعدة: كلون لكل ستاك (٦ ستاكات = ٦ كولات زيادة)، لون ثابت مربوط بالمكان، وتكستشر كانفاس
// للخطوط الرأسية والإطار والباب — على نفس الـUV، يعني صفر تراينجل زيادة.
import { readFileSync } from 'node:fs';
const W = readFileSync(new URL('../src/modules/worldart.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const pal = W.match(/const CONT_COLORS = \[([^\]]+)\]/);
const cols = pal ? pal[1].split(',').map(s => s.trim()).filter(Boolean) : [];
ok(cols.length >= 5, 'بالِت الكونتينرات فيه ٥ ألوان أو أكتر: ' + cols.length + ' → ' + cols.join(' '));

ok(/function containerMats\(mats, w, d, h, seed\)/.test(W), 'containerMats بتاخد بذرة المكان (seed)');
ok(/const _mats = \/container\/i\.test\(file\) \? containerMats\(mats, w, d, h, \(e\.x \|\| 0\) \* 11 \+ \(e\.z \|\| 0\) \* 17\) : mats;/.test(W),
  'المواد المستنسخة للكونتينر بس، والبذرة من مكان الستاك');
ok(/mats\.map\(\(mm\) => \{/.test(W) && /mm\.clone\(\)/.test(W), 'كلون لكل مادة — لكل ستاك مرة واحدة');
ok(!/_contIdx\+\+/.test(W), 'مفيش عدّاد ترتيب تحميل (كان بيخلّي اللون يتغيّر من تشغيل لتشغيل)');
ok(/_h % CONT_COLORS\.length/.test(W), 'اللون من هاش المكان');
ok(/new THREE\.CanvasTexture\(cv\)/.test(W), 'التكستشر كانفاس (صفر أصول جديدة)');
ok(/tex\.repeat\.set\(1, 1\)/.test(W), 'التكرار ١×١ — الـUV نفسه بيتكرر كل ENV_UV_TILE');
ok(/g\.fillRect\(116, 96, 8, 26\); g\.fillRect\(132, 96, 8, 26\);/.test(W), 'مقبضين الباب في التكستشر');
ok(/const n1 = new THREE\.Mesh\(g1, _mats\), n2 = new THREE\.Mesh\(g2, _mats\)/.test(W), 'مستويات الـLOD بتاخد نفس مواد الكونتينر الملوّنة');

console.log('\n' + pass + ' pass, ' + fail + ' fail');
if (fail) process.exit(1);
