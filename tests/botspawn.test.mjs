// ٧٦٠: توزيع سبون البوتات على الخريطة — تست على الدالة نفسها من غير متصفح
globalThis.window = globalThis;
const bots = await import('../src/modules/bots.js');
bots.init({ boxes: [], bounds: 450, scene: null, spawns: null });
const T = bots.__test || (await import('../src/modules/bots.js')).__test;
const SS = T.sectorSpawn, EDGE = T.SPREAD_EDGE, MIN = T.SPREAD_MIN;
const B = 450;
let pass = 0, fail = 0;
const ok = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (extra === undefined ? '' : ' → ' + JSON.stringify(extra))); } };

const runs = [];
for (let r = 0; r < 100; r++) {
  const pts = [];
  for (let i = 0; i < 4; i++) { const p = SS(i, 4, B, pts); pts.push(p); }
  runs.push(pts);
}
// ١) مش كلهم في نفس المكان: الانحراف المعياري للمسافات من المركز مش صفر
const dists = runs.map(pts => pts.map(p => Math.hypot(p.x, p.z)));
const flat = dists.flat();
const mean = flat.reduce((a, b) => a + b, 0) / flat.length;
const sd = Math.sqrt(flat.reduce((a, b) => a + (b - mean) ** 2, 0) / flat.length);
ok('الانحراف المعياري للمسافات > ٠', sd > 5, Math.round(sd));
// ٢) مفيش بوتين أقرب من ٨٠م
let minPair = Infinity, minEdge = Infinity, worstSpread = 0;
for (const pts of runs) {
  for (let i = 0; i < pts.length; i++) {
    minEdge = Math.min(minEdge, B - Math.abs(pts[i].x), B - Math.abs(pts[i].z));
    for (let j = i + 1; j < pts.length; j++) minPair = Math.min(minPair, Math.hypot(pts[i].x - pts[j].x, pts[i].z - pts[j].z));
  }
  const xs = pts.map(p => p.x), zs = pts.map(p => p.z);
  worstSpread = Math.max(worstSpread, Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
}
ok('أقرب مسافة بين بوتين ≥ ٨٠م', minPair >= MIN, Math.round(minPair));
ok('أقرب بوت من الحرف ≥ ١٠٠م', minEdge >= EDGE, Math.round(minEdge));
ok('التوزيع مش في ركن: مدى الإحداثيات > ١٥٠م', worstSpread > 150, Math.round(worstSpread));
// ٣) ٨ بوتات برضه محترمة للقيود
let ok8 = true, mp8 = Infinity;
for (let r = 0; r < 40; r++) { const pts = []; for (let i = 0; i < 8; i++) pts.push(SS(i, 8, B, pts));
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = Math.hypot(pts[i].x - pts[j].x, pts[i].z - pts[j].z); mp8 = Math.min(mp8, d); if (d < MIN) ok8 = false; } }
ok('٨ بوتات: مفيش اتنين أقرب من ٨٠م', ok8, Math.round(mp8));
console.log(`BOTSPAWN: ${pass} passed, ${fail} failed · sd=${Math.round(sd)} · minPair=${Math.round(minPair)} · minEdge=${Math.round(minEdge)} · spread=${Math.round(worstSpread)} · min8=${Math.round(mp8)}`);
process.exit(fail ? 1 : 0);
