// ٩٦٣: ميزانية السما — sky.hdr كان ٣٫٩٥ ميجا (٢٨٪ من حمل الفتح). نزّلناه 1k.
import { readFileSync, statSync } from 'node:fs';
const P = new URL('../www/assets/env/hdri/sky.hdr', import.meta.url).pathname;
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const st = statSync(P);
ok(st.size <= 1_600_000, 'sky.hdr ≤ ١٫٦ ميجا (كان ٤٫٠٥ ميجا): ' + (st.size / 1048576).toFixed(2) + ' ميجا');
const head = readFileSync(P).subarray(0, 400).toString('latin1');
ok(head.startsWith('#?RADIANCE'), 'الملف Radiance HDR صحيح (مش صورة عادية متسمّية .hdr)');
const m = head.match(/-Y\s+(\d+)\s+\+X\s+(\d+)/);
ok(!!m, 'فيه سطر أبعاد في الهيدر: ' + (m ? m[0] : 'مفيش'));
if (m) {
  const w = +m[2], h = +m[1];
  ok(w <= 1024 && h <= 512, 'أقصى دقة ١٠٢٤×٥١٢ (المقاس: ' + w + '×' + h + ')');
  ok(w >= 512, 'مش أصغر من ٥١٢ بكسل عرضاً (' + w + ')');
}
console.log(fail ? 'HDR BUDGET FAILED ' + fail : 'HDR BUDGET OK ' + pass);
process.exit(fail ? 1 : 0);
