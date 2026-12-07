import * as mm from './src/modules/minimap.js';
window.__draw104 = (size) => {
  /* خريطة صناعية ١٠٤×١٠٤ زي map_arena_saqr: حدود ±٥٢، ٦٥ مبنى، سور حوالين */
  const buildings = [];
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let i = 0; i < 65; i++) {
    const x = -44 + rnd() * 88, z = -44 + rnd() * 88;
    buildings.push({ position: [x, 0, z], size: [3 + rnd() * 6, 5, 3 + rnd() * 6], rotation_y: 0 });
  }
  const walls = [
    { position: [0, 0, -52], size: [104, 3, 1] }, { position: [0, 0, 52], size: [104, 3, 1] },
    { position: [-52, 0, 0], size: [1, 3, 104] }, { position: [52, 0, 0], size: [1, 3, 104] }
  ];
  const areas = [{ id: 'z', name_ar: 'الساحة', center: [0, 0], size: [40, 36] }];
  const mapJson = { meta: { map_id: 'map_arena_saqr', mode_id: 'mode_arena', name_ar: 'ساحة صقر' },
    bounds: { size_m: [104, 104], min: [-52, -52], max: [52, 52] }, areas, buildings, walls, cover: [], control_flags: [] };
  const c = document.getElementById('c');
  const s = size || 360;
  c.width = s; c.height = s; c.style.width = s + 'px'; c.style.height = s + 'px';
  const g = c.getContext('2d');
  const bots = [];
  for (let i = 0; i < 8; i++) bots.push({ team: i < 4 ? 0 : 1, x: -30 + (i * 11) % 60, z: -25 + (i * 13) % 50, alive: true });
  return mm.draw(g, c.width, c.height, { mapJson, bots, P: { x: 0, z: 0, yaw: 0.4 }, boxes: [], points: [], loot: [] });
};
