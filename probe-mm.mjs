import { register as registerLoader } from 'node:module';
import { readFileSync } from 'node:fs';
registerLoader('./tests/json-loader.mjs', import.meta.url);
const mm = await import('./src/modules/minimap.js');
const rec = () => () => {};
const g = new Proxy({}, { get: (t, k) => {
  if (k === 'measureText') return (s) => ({ width: String(s||'').length * 6 });
  if (k === 'createLinearGradient') return () => ({ addColorStop() {} });
  if (k === 'calls') return [];
  return rec();
}, set: () => true });
for (const f of ['map_arena_saqr.json', 'map_arena_yard.json', 'map_classic_falcon.json']) {
  let j;
  try { j = JSON.parse(readFileSync('./www/assets/maps/' + f, 'utf8')); } catch (e) { console.log(f, 'MISSING'); continue; }
  mm.draw(g, 300, 300, { mapJson: j });
  const st = mm.getStats();
  const p = st.play;
  const w = p ? +(p[2] - p[0]).toFixed(1) : null, d = p ? +(p[3] - p[1]).toFixed(1) : null;
  console.log(f, '| map_id:', st.map, '| bounds:', JSON.stringify(j.bounds && j.bounds.min), JSON.stringify(j.bounds && j.bounds.max),
    '| play:', JSON.stringify(p), '=> ' + w + '×' + d + ' م',
    '| buildings', st.buildings, 'walls', st.walls, 'boxes drawn', st.boxes);
}
