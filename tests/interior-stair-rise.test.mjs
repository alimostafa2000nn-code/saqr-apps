// ٩٠٥: السلم الداخلي كان ١٠ درجات ثابتة، فالقايمة = (ارتفاع السقف − ٠٫١٦)/١٠.
// البرج (٦٫٦م، أطول مبنى في القرية وفيه سلم فعلي) بيطلع ٠٫٦٦٤ مقابل خطوة المحرك ٠٫٤٥ —
// يعني سلمه مستحيل يتطلع. العدد بقى مشتق من ارتفاع السقف، والسلم بيخلص جوه فتحة السقف.
globalThis.window = globalThis;
const { VARIANTS, stairSpec, STEP_MAX } = await import('../src/modules/interiors.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };
const HOLE = { z1: 3.0, z0: -1.5 };     // فتحة السلم في السقف (hz1..hz0) — ثابتة في parts()

console.log('نوع        ارتفاع  درجات  قايمة   نائمة   امتداد  قبل');
for (const V of VARIANTS) {
  const st = stairSpec(V);
  const run = st.n * st.tread;
  const oldRise = (V.h + 0.2 - 0.16) / 10;          // الصيغة القديمة: ١٠ درجات ثابتة
  console.log(V.id.padEnd(10) + String(V.h).padEnd(8) + String(st.n).padEnd(8) +
    st.rise.toFixed(4).padEnd(8) + st.tread.toFixed(3).padEnd(8) + run.toFixed(2).padEnd(8) + oldRise.toFixed(4));
  ok(st.rise < STEP_MAX, V.id + ': القايمة ' + st.rise.toFixed(4) + ' < ' + STEP_MAX + ' (قبل: ' + oldRise.toFixed(4) + ')');
  ok(HOLE.z1 - run >= HOLE.z0 - 1e-9, V.id + ': السلم بيخلص جوه الفتحة (آخر درجة عند z=' + (HOLE.z1 - run).toFixed(2) + '، الفتحة لـ' + HOLE.z0 + ')');
  ok(st.n >= 2 && st.tread > 0.2, V.id + ': ' + st.n + ' درجة بنائمة ' + st.tread.toFixed(3) + 'م (مش سلم رأسي)');
}

/* البرج بالتحديد: الرقم اللي كان مستحيل */
const tower = VARIANTS.find(v => v.id === 'tower');
const st = stairSpec(tower);
console.log('   البرج: ' + st.n + ' درجة × ' + st.rise.toFixed(4) + 'م = ' + (st.n * st.rise + 0.16).toFixed(2) + 'م');
ok(Math.abs(st.rise - 0.4427) < 0.001, 'البرج: القايمة ٠٫٤٤٢٧ مش ٠٫٦٦٤ — ' + st.rise.toFixed(4));
ok(st.rise < 0.45, 'البرج بقى يتطلع: ٠٫٤٤٢٧ < ٠٫٤٥');
ok(st.n === 15, 'البرج ١٥ درجة (٦٫٦٤ ÷ ٠٫٤٥ = ١٤٫٧٥ → ١٥): ' + st.n);

/* الثابت STEPS القديم لسه موجود لكن مش هو اللي بيبني السلم */
const { readFileSync } = await import('node:fs');
const src = readFileSync(new URL('../src/modules/interiors.js', import.meta.url), 'utf8');
ok(/const ST = stairSpec\(V\)/.test(src), 'الدالة بتستخدم stairSpec مش STEPS الثابت');
ok(!/for \(let i = 0; i < STEPS; i\+\+\)/.test(src), 'مفيش حلقة على STEPS الثابت في بناء السلم');

if (fail) process.exitCode = 1;
console.log(fail ? ('\nSTAIR RISE FAILED (' + pass + ' passed, ' + fail + ' failed)') : ('\nSTAIR RISE OK (' + pass + ' passed)'));
