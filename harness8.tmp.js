// هارنس الكثافة البصرية: world + interiors + worldart (البروبس) — نفس كاميرا القياس
import * as THREE from 'three';
import { registry } from './src/shared.js';
import { buildMapGeometry, applyMapScale, scaleMapJson, rescaleMap } from './src/modules/world.js';
import './src/modules/interiors.js';
import './src/modules/worldart.js';
import * as PLAYER from './src/modules/player.js';

const W = 900, H = 520;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
// ٨٧٠: ريج اللعبة نفسه من src/main.js:84-101 — كان الهارنس بيحط شمس ٥١° وhemi ١٫٢،
// فكل كادر كان بإضاءة تانية غير اللعبة. دلوقتي: سماء shader + شمس ٢٥° + hemi ١٫٠٥ + fill ٠٫٤٥.
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
scene.background = new THREE.Color(0x9fc4e8);
scene.fog = new THREE.FogExp2(0xe4cda4, 0.0025);
const camera = new THREE.PerspectiveCamera(70, W / H, 0.05, 2000);
{
  const skyGeo = new THREE.SphereGeometry(500, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color(0x5f9ad6) }, mid: { value: new THREE.Color(0xbcd6ee) }, bot: { value: new THREE.Color(0xe8dcc0) } },
    vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying float h;void main(){float t=clamp(h,-1.0,1.0);vec3 c=t>0.0?mix(mid,top,pow(t,0.7)):mix(mid,bot,pow(-t,0.6));gl_FragColor=vec4(c,1.0);}'
  });
  const sky = new THREE.Mesh(skyGeo, skyMat); sky.frustumCulled = false; scene.add(sky);
}
const hemi = new THREE.HemisphereLight(0xcfe3ff, 0xb08a5a, 1.05); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2d6, 1.7);
{ const az = { x: 0.826, z: 0.565 }, el = 25 * Math.PI / 180, R = 100;
  sun.position.set(az.x * Math.cos(el) * R, Math.sin(el) * R, az.z * Math.cos(el) * R); }
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -42; sun.shadow.camera.right = 42;
sun.shadow.camera.top = 42; sun.shadow.camera.bottom = -42;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 240;
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
scene.add(sun); scene.add(sun.target);
const fill = new THREE.DirectionalLight(0x9db8d8, 0.45); fill.position.set(-40, 30, -30); scene.add(fill);

let wctx0_raw = null;
async function main() {
  try { localStorage.setItem('maydan_match_cfg_v1', JSON.stringify({ map: 'map_classic_falcon' })); } catch (e) {}
  const boxes = [], worldMeshes = [];
  const j = await (await fetch('/map.json')).json();
  wctx0_raw = JSON.parse(JSON.stringify(j));
  const qs = new URLSearchParams(location.search);
  const sz = qs.get('size') || '';
  const mp = +(qs.get('players') || 0) || undefined;
  const wctx = { scene, worldMeshes, boxes, maxPlayers: mp, mapSize: sz || undefined, mapVariant: +(qs.get('variant') || 1) || 1 };
  applyMapScale(wctx);
  scaleMapJson(j, wctx.mapScale, wctx.mapVariant);
  globalThis.__SCALE = wctx.mapScale;
  globalThis.__BOUNDS = (j.bounds && j.bounds.max && j.bounds.max[0]) || 0;
  globalThis.__NB = (j.buildings || []).length;
  buildMapGeometry(wctx, j);
  globalThis.__TOWN = wctx.townHouses || [];
  const P = { x: 0, z: 0, y: 1.7, yaw: 0 };
  const ctx = { scene, boxes, worldMeshes, P, camera, renderer, townHouses: wctx.townHouses, townFacades: wctx.townFacades };
  const tInt0 = performance.now();
  registry.get('interiors').init(ctx);
  const tInt1 = performance.now();
  for (let i = 0; i < 3; i++) registry.get('interiors').update(1 / 30, performance.now());
  const tInt2 = performance.now();
  globalThis.__T_INTERIORS = +(tInt1 - tInt0).toFixed(1);
  globalThis.__T_UPD = +(tInt2 - tInt1).toFixed(1);
  if (!qs.get('noart')) registry.get('worldart').init(ctx);   // noart=1: ساحة بس من غير بروبس worldart (لقياس/لقطات نظيفة)
  await new Promise(r => setTimeout(r, 3200));
  window.THREE = THREE; window.__SCENE = scene;
  globalThis.__BOXES = boxes;
  wctx.mapJsonRaw = wctx0_raw;
  globalThis.__REINIT = () => { try { registry.get('interiors').init(ctx); } catch(e){} try { registry.get('worldart').init(ctx); } catch(e){} return 1; };
  globalThis.__TICK = (n) => { for (let i=0;i<(n||1);i++) { try { registry.get('worldart').update(0.016, performance.now()); } catch(e){} try { registry.get('interiors').update(0.016, performance.now()); } catch(e){} } return 1; };
  globalThis.__RESCALE = (n) => { const s = rescaleMap(wctx, n); return { s, variantGlobal: (typeof window !== 'undefined' ? (window.__MAP_VARIANT || null) : null), nb: (window.__SCALED_MAP && (window.__SCALED_MAP.buildings || []).length) || 0, half: (window.__SCALED_MAP && window.__SCALED_MAP.bounds && window.__SCALED_MAP.bounds.max) ? window.__SCALED_MAP.bounds.max[0] : null }; };
  window.__A = {
    town: () => (wctx.townHouses || []).length,
    doors: () => (wctx.townDoorSpecs || []).map(d => ({ x: d.x, z: d.z, ry: d.ry, cx: d.cx, cz: d.cz })),
    diag: () => ({ bounds: j.bounds && j.bounds.max, ground: (j.ground || []).map(g => ({ id: g.id, p: g.position, s: g.size, m: g.material })), walls: (j.walls || []).map(w => ({ p: w.position, s: w.size, m: w.material })), cover: (j.cover || []).length, trees: (j.trees || []).length, cat: (j.catwalk || []).length }),
    srcOf: (x, z) => {
      const out = {};
      for (const k of ['walls', 'cover', 'props', 'buildings', 'catwalk']) {
        const arr = j[k] || [];
        const hit = arr.find(o => o && o.position && Math.hypot(o.position[0] - x, o.position[2] - z) < 2.0);
        out[k] = hit ? { pos: hit.position, size: hit.size, mat: hit.material, type: hit.type, id: hit.id } : null;
      }
      out.__counts = { walls: (j.walls || []).length, cover: (j.cover || []).length, props: (j.props || []).length, buildings: (j.buildings || []).length };
      return out;
    },
    mapJson: () => j,
    mapStats: () => ({ trees: (j.trees || []).length, cover: (j.cover || []).length, pruned: j.__spawnPruned || null }),
    types: () => { const c = {}; (wctx.townHouses || []).forEach(b => { const k = b.__arch || 'none'; c[k] = (c[k] || 0) + 1; }); return c; },
    houses: () => (wctx.townHouses || []).map(b => ({ x: b.x, z: b.z, w: b.w, d: b.d, h: b.h, r: b.r || 0, arch: b.__arch || 'none' })),
    scale: () => globalThis.__SCALE,
    tInteriors: () => globalThis.__T_INTERIORS,
    tUpd: () => globalThis.__T_UPD,
    bounds: () => globalThis.__BOUNDS,
    nb: () => globalThis.__NB,
    art: () => (window.__WORLDART ? window.__WORLDART.stats() : null),
    breakdown: () => {
      const rows = [];
      const count = (o) => { let m = 0, t = 0; o.traverse(n => { if (n.isMesh || n.isInstancedMesh) { m++; const g = n.geometry; const tri = g && g.index ? g.index.count / 3 : (g && g.attributes.position ? g.attributes.position.count / 3 : 0); t += tri * (n.isInstancedMesh ? n.count : 1); } }); return { m, t: Math.round(t) }; };
      for (const c of scene.children) { if (c.isLight || c.isCamera) continue; const r = count(c); if (r.m) rows.push({ name: c.name || c.type, meshes: r.m, tris: r.t }); }
      return rows.sort((a, b) => b.tris - a.tris);
    },
    scene: () => scene,
    meshStats: () => { const c = { meshes: 0, inst: 0, box: 0, plane: 0, lam: 0, basic: 0, unnamed: 0, roots: scene.children.length };
      scene.traverse(n => { if (n.isInstancedMesh) c.inst++; else if (n.isMesh) { c.meshes++; const t = n.geometry && n.geometry.type; if (t === 'BoxGeometry') c.box++; if (t === 'PlaneGeometry') c.plane++; const m = n.material; if (m && m.type === 'MeshLambertMaterial') c.lam++; if (m && m.type === 'MeshBasicMaterial') c.basic++; } if (!n.name && n.parent === scene) c.unnamed++; });
      return c; },
    boxdims: () => {
      const out = [];
      scene.traverse(n => {
        if (!n.isMesh || n.isInstancedMesh) return;
        const g = n.geometry;
        if (!g || g.type !== 'BoxGeometry') return;
        const p = g.parameters || {};
        out.push({ w: p.width, h: p.height, d: p.depth, mat: n.material && n.material.type, name: n.name || '', root: n.parent === scene ? 'root' : 'nested' });
      });
      return out;
    },
    dupes: () => {
      const g = new Map();
      scene.traverse(n => {
        if (!n.isMesh || n.isInstancedMesh) return;
        const geo = n.geometry, mat = n.material;
        const k = (geo ? geo.uuid : 'x') + '|' + (mat ? (Array.isArray(mat) ? mat.map(m => m.uuid).join(',') : mat.uuid) : 'x');
        const e = g.get(k) || { n: 0, tris: 0, name: (n.name || '') };
        e.n++;
        const gg = n.geometry;
        e.tris += gg && gg.index ? gg.index.count / 3 : (gg && gg.attributes.position ? gg.attributes.position.count / 3 : 0);
        g.set(k, e);
      });
      return [...g.values()].filter(e => e.n > 1).sort((a, b) => b.n - a.n).slice(0, 12);
    },
    ray: (px, py, pz) => {
      const rc = new THREE.Raycaster(new THREE.Vector3(px, py, pz), new THREE.Vector3(0, -1, 0), 0, 40);
      const hits = rc.intersectObjects(scene.children, true).filter(h => h.object.type !== 'Line');
      return hits.slice(0, 3).map(h => ({ y: +h.point.y.toFixed(2), n: (h.object.name || h.object.type) }));
    },
    unproject: (px, py) => {
      const r = renderer.domElement.getBoundingClientRect();
      const nx = (px / r.width) * 2 - 1, ny = -(py / r.height) * 2 + 1;
      const rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const pt = new THREE.Vector3();
      const hit = rc.ray.intersectPlane(pl, pt);
      return hit ? { x: +pt.x.toFixed(2), z: +pt.z.toFixed(2) } : null;
    },
    cam: () => ({ x: camera.position.x, y: camera.position.y, z: camera.position.z, fov: camera.fov, w: renderer.domElement.width, h: renderer.domElement.height }),
    trace: (x, z, yaw, keys, secs) => {
      const P = PLAYER.P;
      P.x = x; P.z = z; P.yaw = yaw; P.dead = 0; P.vy = 0; P.grounded = 1; P.y = 1.7; P.floorY = 0; P.crouch = 0; P.prone = 0; P.ads = 0;
      const dt = 1 / 60, steps = Math.round(secs / dt); const out = [];
      for (let i = 0; i < steps; i++) { const d = PLAYER.move(dt, { keys, boxes, BND: globalThis.__BOUNDS }); if (i % 15 === 0 || i === steps - 1) out.push({ i, x: +P.x.toFixed(2), z: +P.z.toFixed(2), y: +P.y.toFixed(2), d: +d.toFixed(3), g: P.grounded, floor: +(P.y - 1.7).toFixed(2) }); }
      return out;
    },
    floors: () => (window.__FLOORS || []).map(f => ({ x: f.x, z: f.z, w: f.w, d: f.d, y: f.y })),
    boxes: () => boxes.map(b => ({ x: +b.x.toFixed(2), z: +b.z.toFixed(2), w: +b.w.toFixed(2), d: +b.d.toFixed(2), r: +(b.r || 0).toFixed(3), h: +(b.h || 0).toFixed(2), k: b.k, s: b.solid })),
    spawns: () => { const s = (j.spawns || {}); const out = []; for (const t of Object.keys(s)) for (const p of (s[t] || [])) out.push({ team: t, x: +(p.position ? p.position[0] : p[0]).toFixed(2), z: +(p.position ? p.position[2] : p[2]).toFixed(2) }); return out; },
    spawnMetrics: () => {
      let cx = 0, cz = 0; const bs = j.buildings || [];
      for (const b of bs) { cx += b.position[0]; cz += b.position[2]; }
      cx /= (bs.length || 1); cz /= (bs.length || 1);
      const out = []; const sm = j.__spawnMetrics || [];
      for (const t of Object.keys(j.spawns || {})) for (const p of (j.spawns[t] || [])) {
        const px = p.position ? p.position[0] : p[0], pz = p.position ? p.position[2] : p[2];
        let best = 1e9;
        for (const b of bs) {
          const ex = Math.max(0, Math.abs(px - b.position[0]) - b.size[0] / 2), ez = Math.max(0, Math.abs(pz - b.position[2]) - b.size[2] / 2);
          best = Math.min(best, Math.hypot(ex, ez));
        }
        const m2 = sm[out.length] || {};
        out.push({ team: t, x: +px.toFixed(1), z: +pz.toFixed(1), near: +best.toFixed(1), town: +Math.hypot(px - cx, pz - cz).toFixed(1), rot: p.rotation_y, prop: m2.prop, sight: m2.sight });
      }
      return { townCenter: [+cx.toFixed(1), +cz.toFixed(1)], spawns: out };
    },
    kinds: () => {
      const m = {};
      scene.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        const k = (o.userData && o.userData.kind) || '(none)';
        const g = o.geometry; if (!g || !g.attributes.position) return;
        const t = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
        m[k] = m[k] || { meshes: 0, tris: 0 };
        m[k].meshes++; m[k].tris += Math.round(t);
      });
      return m;
    },
    meshStats: (top) => {
      const rows = [];
      scene.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        const g = o.geometry; if (!g || !g.attributes.position) return;
        const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
        const n = o.isInstancedMesh ? o.count : 1;
        rows.push({ t: Math.round(t), n, tot: Math.round(t * n), vis: o.visible, kind: o.userData && o.userData.kind || '', col: o.material && o.material.color ? o.material.color.getHexString() : '' });
      });
      rows.sort((a, b) => b.tot - a.tot);
      return rows.slice(0, top || 12);
    },
    povShot: (w, h, x, y, z, tx, ty, tz, fov) => {
      const cam3 = new THREE.PerspectiveCamera(fov || 70, w / h, 0.05, 2000);
      cam3.position.set(x, y, z); cam3.lookAt(tx, ty, tz);
      const el = renderer.domElement; const ow = el.width, oh = el.height;
      renderer.setSize(w, h, false);
      let rerr = null;
      try { renderer.render(scene, cam3); } catch (e) { rerr = e && e.message; }
      const info = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, err: rerr };
      const url = el.toDataURL('image/png');
      renderer.setSize(ow, oh, false); renderer.render(scene, camera);
      return { d: url, a: info };
    },
    ortho: (px) => {
      const B = globalThis.__BOUNDS || 100;
      const cam2 = new THREE.OrthographicCamera(-B, B, B, -B, 1, 3000);
      cam2.position.set(0, 500, 0); cam2.up.set(0, 0, -1); cam2.lookAt(0, 0, 0);
      const el = renderer.domElement; const ow = el.width, oh = el.height;
      const fog0 = scene.fog, bg0 = scene.background;
      scene.fog = null; scene.background = new THREE.Color(0x000000);
      renderer.setSize(px, px, false); renderer.render(scene, cam2);
      const url = el.toDataURL('image/png');
      scene.fog = fog0; scene.background = bg0;
      renderer.setSize(ow, oh, false); renderer.render(scene, camera);
      return { d: url, px };
    },
    orthoFit: (pxW) => {
      const mx = (j.bounds && j.bounds.max && j.bounds.max[0]) || 22.5;
      const mz = (j.bounds && j.bounds.max && j.bounds.max[2]) || 39;
      const pxH = Math.round(pxW * mz / mx);
      const cam2 = new THREE.OrthographicCamera(-mx, mx, mz, -mz, 1, 3000);
      cam2.position.set(0, 500, 0); cam2.up.set(0, 0, -1); cam2.lookAt(0, 0, 0);
      const el = renderer.domElement; const ow = el.width, oh = el.height;
      const fog0 = scene.fog, bg0 = scene.background;
      scene.fog = null; scene.background = new THREE.Color(0x000000);
      renderer.setSize(pxW, pxH, false); renderer.render(scene, cam2);
      const url = el.toDataURL('image/png');
      scene.fog = fog0; scene.background = bg0;
      renderer.setSize(ow, oh, false); renderer.render(scene, camera);
      return { d: url, px: pxW, py: pxH, mx, mz };
    },
    aabbs: () => {
      const out = [];
      const push = (arr, tag) => { for (const o of (arr || [])) {
        const p = o.position, sz = o.size || [0.5, 0.5, 0.5], r = ((o.rotation_y || 0) * Math.PI / 180);
        const c = Math.abs(Math.cos(r)), sn = Math.abs(Math.sin(r));
        const ex = (sz[0] * c + sz[2] * sn) / 2, ez = (sz[0] * sn + sz[2] * c) / 2;
        out.push({ tag, id: o.id || '', x: p[0], z: p[2], y0: p[1] || 0, y1: (p[1] || 0) + (sz[1] || 0.5), ex, ez, solid: o.solid !== false });
      } };
      push(j.walls, 'wall'); push(j.cover, 'cover'); push(j.catwalk, 'catwalk');
      return out;
    },
    overlaps: (m) => {
      const a = window.__A.aabbs().filter(o => o.solid), mm = m == null ? 0.2 : m, bad = [];
      for (let i = 0; i < a.length; i++) for (let k = i + 1; k < a.length; k++) {
        const p = a[i], q = a[k];
        const oy = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0);
        if (oy <= 0.05) continue;
        const ox = (p.ex + q.ex) - Math.abs(p.x - q.x), oz = (p.ez + q.ez) - Math.abs(p.z - q.z);
        if (ox > mm && oz > mm) bad.push([p.id || p.tag, q.id || q.tag, +ox.toFixed(2), +oz.toFixed(2), +oy.toFixed(2)]);
      }
      return bad;
    },
    freeSpots: (w, d, x0, x1, z0, z1, mg) => {
      const a = window.__A.aabbs().filter(o => o.solid), m = mg == null ? 0.35 : mg, out = [];
      for (let x = x0; x <= x1 + 1e-9; x += 0.5) for (let z = z0; z <= z1 + 1e-9; z += 0.5) {
        let ok = true;
        for (const o of a) {
          if (Math.abs(x - o.x) < w / 2 + o.ex + m && Math.abs(z - o.z) < d / 2 + o.ez + m) { ok = false; break; }
        }
        if (ok) out.push([+x.toFixed(1), +z.toFixed(1)]);
      }
      return out;
    },
    mirrorCheck: () => {
      const all = [];
      for (const o of (j.cover || [])) all.push({ t: 'cover', x: o.position[0], z: o.position[2], w: o.size[0], h: o.size[1], d: o.size[2] });
      for (const o of (j.walls || [])) all.push({ t: 'wall', x: o.position[0], z: o.position[2], w: o.size[0], h: o.size[1], d: o.size[2] });
      const key = (a) => [a.w.toFixed(2), a.h.toFixed(2), a.d.toFixed(2)].join('|');
      const bag = new Map();
      for (const a of all) { const k = key(a); if (!bag.has(k)) bag.set(k, []); bag.get(k).push(a); }
      const used = new Set(), bad = [];
      for (const a of all) {
        if (used.has(a)) continue;
        const cands = bag.get(key(a)) || [];
        if (Math.abs(a.x) < 0.02 && Math.abs(a.z) < 0.02) { used.add(a); continue; }   // على المحور = متماثل مع نفسه
        const m = cands.find(b => b !== a && !used.has(b) && Math.abs(b.x + a.x) < 0.02 && Math.abs(b.z + a.z) < 0.02);
        if (m) { used.add(a); used.add(m); } else bad.push([a.t, +a.x.toFixed(2), +a.z.toFixed(2), a.w, a.h, a.d]);
      }
      return { total: all.length, unmatched: bad.length, sample: bad.slice(0, 12) };
    },
    spawnClear: () => {
      const out = [];
      const near = (px, pz, h) => {
        let best = null, bd = 1e9;
        for (const b of boxes) {
          if (!((b.h || 0) > h)) continue;
          const dx = Math.max(0, Math.abs(px - b.x) - b.w / 2);
          const dz = Math.max(0, Math.abs(pz - b.z) - b.d / 2);
          const d = Math.hypot(dx, dz);
          if (d < bd) { bd = d; best = b; }
        }
        return best ? { d: +bd.toFixed(2), k: best.k || 'x', h: +(best.h || 0).toFixed(2), x: +best.x.toFixed(1), z: +best.z.toFixed(1) } : null;
      };
      for (const t of Object.keys(j.spawns || {})) for (const p of (j.spawns[t] || [])) {
        const px = p.position[0], pz = p.position[2];
        out.push({ team: t, x: +px.toFixed(1), z: +pz.toFixed(1), over05: near(px, pz, 0.5), over20: near(px, pz, 2.0) });
      }
      return out;
    },
    spawnCheck: () => {
      const out = [];
      const trees = (j.trees || []);
      const eye = (b) => ((b.y0 || 0) < 1.6 && (b.y0 || 0) + (b.h || 1) > 1.0);
      for (const t of Object.keys(j.spawns || {})) for (const p of (j.spawns[t] || [])) {
        const px = p.position[0], pz = p.position[2];
        const yr = (p.rotation_y || 0) * Math.PI / 180;
        const fx = -Math.sin(yr), fz = -Math.cos(yr);
        let hit = null, hitK = null;
        for (let d = 0; d <= 5.0001; d += 0.1) {
          const x = px + fx * d, z = pz + fz * d;
          for (const b of boxes) {
            if (!eye(b)) continue;
            if (Math.abs(x - b.x) < b.w / 2 + 0.25 && Math.abs(z - b.z) < b.d / 2 + 0.25) { hit = +d.toFixed(1); hitK = b.k || 'x'; break; }
          }
          if (hit != null) break;
        }
        let nt = 1e9;
        for (const tr of trees) { const d = Math.hypot(tr.position[0] - px, tr.position[2] - pz); if (d < nt) nt = d; }
        const inside = boxes.filter(b => (b.y0 || 0) < 1.7 && Math.abs(px - b.x) < b.w / 2 + 0.35 && Math.abs(pz - b.z) < b.d / 2 + 0.35).map(b => [b.k || 'x', +(b.h || 0).toFixed(2), +b.x.toFixed(1), +b.z.toFixed(1)]);
        out.push({ team: t, x: +px.toFixed(1), z: +pz.toFixed(1), yaw: p.rotation_y, sight: [+fx.toFixed(2), +fz.toFixed(2)], eyeHit: hit, eyeHitK: hitK, nearestTree: +nt.toFixed(1), inside });
      }
      return out;
    },
    spawnAudit: () => {
      const out = [];
      for (const t of Object.keys(j.spawns || {})) for (const p of (j.spawns[t] || [])) {
        const px = p.position ? p.position[0] : p[0], pz = p.position ? p.position[2] : p[2];
        let best = 1e9, bb = null;
        for (const b of (j.buildings || [])) {
          const dx = px - b.position[0], dz = pz - b.position[2];
          const c = Math.cos((b.rotation_y || 0) * Math.PI / 180), sn = Math.sin((b.rotation_y || 0) * Math.PI / 180);
          const lx = dx * c - dz * sn, lz = dx * sn + dz * c;
          const ex = Math.max(0, Math.abs(lx) - b.size[0] / 2), ez = Math.max(0, Math.abs(lz) - b.size[2] / 2);
          const d = Math.hypot(ex, ez);
          if (d < best) { best = d; bb = { x: b.position[0], z: b.position[2], w: b.size[0], d: b.size[2] }; }
        }
        out.push({ team: t, x: +px.toFixed(1), z: +pz.toFixed(1), d: +best.toFixed(1), rot: p.rotation_y });
      }
      return out;
    },
    inside: (x, z) => { const hits = []; for (const b of boxes) { const dx = x - b.x, dz = z - b.z, c = Math.cos(b.r || 0), sn = Math.sin(b.r || 0); const lx = dx * c - dz * sn, lz = dx * sn + dz * c; if (Math.abs(lx) < b.w / 2 + 0.35 && Math.abs(lz) < b.d / 2 + 0.35) hits.push({ k: b.k, w: +b.w.toFixed(1), d: +b.d.toFixed(1), h: +(b.h || 0).toFixed(1) }); } return hits; },
    pos: () => ({ x: PLAYER.P.x, z: PLAYER.P.z, y: PLAYER.P.y }),
    walk: (x, z, yaw, keys, secs) => {
      const P = PLAYER.P;
      P.x = x; P.z = z; P.yaw = yaw; P.dead = 0; P.vy = 0; P.grounded = 1; P.y = 1.7; P.floorY = 0; P.crouch = 0; P.prone = 0; P.ads = 0;
      const dt = 1 / 60, steps = Math.round(secs / dt);
      const x0 = x, z0 = z; let stuck = 0;
      for (let i = 0; i < steps; i++) { const d = PLAYER.move(dt, { keys, boxes, BND: globalThis.__BOUNDS }); if (!(d > 0.001)) stuck++; }
      return { dx: +(P.x - x0).toFixed(2), dz: +(P.z - z0).toFixed(2), dist: +Math.hypot(P.x - x0, P.z - z0).toFixed(2), stuckSteps: stuck, steps, y: +P.y.toFixed(2), floor: +(P.y - 1.7).toFixed(2) };
    },
    audit: () => {
      const hist = {};
      for (const b of boxes) { const k = b.h == null ? 'null' : b.h < 0.5 ? '<0.5' : b.h < 1.0 ? '0.5-1' : b.h < 2 ? '1-2' : b.h < 4 ? '2-4' : '>4'; hist[k] = (hist[k] || 0) + 1; }
      // تداخل بين الكولايدرات (مستطيلات مُدارة)
      const cor = (b) => [[-b.w / 2, -b.d / 2], [b.w / 2, -b.d / 2], [b.w / 2, b.d / 2], [-b.w / 2, b.d / 2]].map(([lx, lz]) => { const c = Math.cos(b.r || 0), s = Math.sin(b.r || 0); return [b.x + lx * c + lz * s, b.z - lx * s + lz * c]; });
      const sep = (A, B) => { for (const P of [A, B]) for (let i = 0; i < 4; i++) { const p1 = P[i], p2 = P[(i + 1) % 4]; const ax = -(p2[1] - p1[1]), az = p2[0] - p1[0]; let mn1 = 1e9, mx1 = -1e9, mn2 = 1e9, mx2 = -1e9; for (const q of A) { const d = q[0] * ax + q[1] * az; mn1 = Math.min(mn1, d); mx1 = Math.max(mx1, d); } for (const q of B) { const d = q[0] * ax + q[1] * az; mn2 = Math.min(mn2, d); mx2 = Math.max(mx2, d); } if (mx1 < mn2 || mx2 < mn1) return true; } return false; };
      const BLD = new Set(['mud_brick', 'concrete', 'stone', 'rock', 'metal', 'wood', 'default']);
      const polys = boxes.map(cor);
      let overlaps = 0, ovBuild = 0; const ex = [];
      for (let i = 0; i < boxes.length; i++) for (let k = i + 1; k < boxes.length; k++) {
        const a = boxes[i], b = boxes[k];
        if (Math.hypot(a.x - b.x, a.z - b.z) > (Math.max(a.w, a.d) + Math.max(b.w, b.d)) / 2 + 1) continue;
        if (!sep(polys[i], polys[k])) {
          overlaps++;
          if (a.k !== 'townwall' && b.k !== 'townwall' && a.k !== 'cover' && b.k !== 'cover') { ovBuild++; if (ex.length < 8) ex.push({ a: a.k, b: b.k, at: [+a.x.toFixed(1), +a.z.toFixed(1)], sizes: [[+a.w.toFixed(1), +a.d.toFixed(1)], [+b.w.toFixed(1), +b.d.toFixed(1)]] }); }
        }
      }
      return { n: boxes.length, hist, overlaps, ovBuild, ex };
    },
    instances: () => { const o = []; scene.traverse(m => { if (m.isInstancedMesh) o.push({ n: m.name || m.type, c: m.count }); }); return o; },
    names: () => { const a = []; scene.traverse(o => { if (o.name) a.push(o.name + '|' + o.type); }); return a; },
    hideByName: (sub, on) => { let n = 0; scene.traverse(o => { if (o.name && o.name.indexOf(sub) >= 0) { o.visible = !!on; n++; } }); return n; },
    probe: (pts) => {
      const out = [];
      for (const p of pts) {
        const rc = new THREE.Raycaster(new THREE.Vector3(p[0], 8, p[1]), new THREE.Vector3(0, -1, 0), 0, 12);
        const h = rc.intersectObjects(scene.children, true).filter(x => x.object.type !== 'Line')[0];
        out.push(h ? { x: p[0], z: p[1], y: +h.point.y.toFixed(2), n: h.object.name || h.object.type } : { x: p[0], z: p[1], y: null, n: null });
      }
      return out;
    },
    measure: (px, py, pz, tx, ty, tz) => {
      camera.position.set(px, py, pz); camera.lookAt(tx, ty, tz);
      renderer.render(scene, camera);
      const a = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles };
      return { a, d: renderer.domElement.toDataURL('image/png') };
    },
  };
  window.__READY = true;
}
main().catch(e => { window.__ERR = String(e && e.message || e); });
