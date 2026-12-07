import * as mm from './src/modules/minimap.js';
window.__MM = mm;
window.__draw = async (size) => {
  const j = await fetch('assets/maps/map_arena_yard.json').then(r => r.json());
  const c = document.getElementById('c');
  const s = size || 360;
  c.width = s; c.height = s;
  c.style.width = s + 'px'; c.style.height = s + 'px';
  const g = c.getContext('2d');
  const bots = [];
  for (let i = 0; i < 14; i++) bots.push({ team: i % 2, x: -60 + (i * 17) % 120, z: -55 + (i * 29) % 110, alive: true });
  const st = mm.draw(g, c.width, c.height, { mapJson: j, bots, P: { x: -20, z: 0, yaw: 0.6 }, boxes: [], points: [], loot: [] });
  return st;
};
