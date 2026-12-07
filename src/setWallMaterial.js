/**
 * setWallMaterial.js — PBR wall materials for ميدان صقر (three.js, ES module)
 *
 * WHY THIS EXISTS
 * The buildings are built from BoxGeometry, whose UVs always run 0..1 per face
 * no matter how big that face is. The Poly Haven wall textures have a fixed
 * real-world size (2.00 m; concrete_wall_007 is 2.16 m). So a 6 m wall would
 * stretch one tile across 6 m and read as blurred mud. These helpers set
 * texture.repeat from the face size in metres, so the brick stays the same size
 * on every building.
 *
 * MAPS (Poly Haven 1k set, shipped in walls/<name>/)
 *   <name>_diff_1k.jpg    colour  -> map            (sRGB)
 *   <name>_nor_gl_1k.jpg  normal  -> normalMap      (linear, OpenGL green-up)
 *   <name>_arm_1k.jpg     packed  -> aoMap(R) + roughnessMap(G) + metalnessMap(B)
 * three.js reads roughness from the G channel and metalness from the B channel,
 * so one ARM file fills all three slots. aoMap needs a second UV set — the
 * helpers copy uv -> uv1/uv2 for you (the attribute is named uv2 in r149 and
 * uv1 from r152 on, so both are written).
 *
 * USAGE
 *   import { loadWallMaps, applyBoxWall, WALL_TILE_METERS } from './setWallMaterial.js';
 *   const maps = loadWallMaps(new THREE.TextureLoader(), 'assets/walls/', 'clay_block_wall');
 *   applyBoxWall(buildingMesh, maps, WALL_TILE_METERS.clay_block_wall);
 */

import * as THREE from 'three';

/** Real-world size of one texture tile, in metres. */
export const WALL_TILE_METERS = {
  clay_block_wall: 2.0,     // mud brick
  clay_plaster: 2.0,        // mud render / محارة
  concrete_wall_007: 2.16,  // cement
};

function finish(tex, srgb) {
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  } else {
    tex.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
  }
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;          // cheap on mobile, kills shimmer at grazing angles
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

/** Load the three maps of one wall material. Load once, reuse for every building. */
export function loadWallMaps(loader, basePath, name) {
  const load = (kind, srgb) => finish(loader.load(`${basePath}${name}_${kind}_1k.jpg`), srgb);
  return { map: load('diff', true), normalMap: load('nor_gl', false), arm: load('arm', false) };
}

/**
 * One material sized for a wall of widthM x heightM.
 * Textures are cloned per distinct repeat because three.js keeps `repeat` on
 * the texture, not the material — sharing one texture across different wall
 * sizes would make every wall snap to the last repeat that was set.
 */
export function makeWallMaterial(maps, widthM, heightM, tileM = 2.0, opts = {}) {
  const { normalScale = 1.0, aoIntensity = 1.0, color = 0xffffff } = opts;
  const rep = (t) => {
    const c = t.clone();
    c.needsUpdate = true;
    c.repeat.set(widthM / tileM, heightM / tileM);
    return c;
  };
  const arm = rep(maps.arm);
  const mat = new THREE.MeshStandardMaterial({
    map: rep(maps.map),
    normalMap: rep(maps.normalMap),
    normalScale: new THREE.Vector2(normalScale, normalScale),
    roughnessMap: arm,
    metalnessMap: arm,
    aoMap: arm,
    aoMapIntensity: aoIntensity,
    roughness: 1.0,   // multiplied by the G channel
    metalness: 1.0,   // multiplied by the B channel
    color,
  });
  mat.userData.wallTileMeters = tileM;
  return mat;
}

/**
 * Apply a wall material to every face of a BoxGeometry mesh, each face sized
 * from its own dimensions so no face is stretched. BoxGeometry face order:
 * +x, -x, +y, -y, +z, -z.
 */
export function applyBoxWall(mesh, maps, tileM = 2.0, opts = {}) {
  const g = mesh.geometry;
  const p = g.parameters || {};
  const W = p.width, H = p.height, D = p.depth;
  if (!W || !H || !D) throw new Error('applyBoxWall needs a BoxGeometry');

  // aoMap needs a second UV set; reuse the first one (boxes have no unique unwrap).
  const uv = g.getAttribute('uv');
  if (!g.getAttribute('uv2')) g.setAttribute('uv2', uv);
  if (!g.getAttribute('uv1')) g.setAttribute('uv1', uv);

  const face = (w, h) => makeWallMaterial(maps, w, h, tileM, opts);
  const mats = [face(D, H), face(D, H), face(W, D), face(W, D), face(W, H), face(W, H)];
  mesh.material = mats;
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mats;
}

/**
 * Turn one loaded prop (glTF) into a single InstancedMesh — one geometry, one
 * draw call, N copies. This is the requirement for the 85 loot boxes: without
 * it each box is its own draw call.
 *
 * placements: [{ x, y, z, rotY = 0, scale = 1 }, ...]
 * Returns an array of InstancedMesh (one per mesh inside the glTF; most props
 * are a single mesh, so it is usually one).
 */
export function makeInstancedFromGLTF(gltf, placements) {
  const out = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((node) => {
    if (!node.isMesh) return;
    const inst = new THREE.InstancedMesh(node.geometry, node.material, placements.length);
    /* لازم computeBoundingSphere بعد ما الحدود تتظبط — من غيره الـfrustum culling
       بيرمي الـInstancedMesh كله لما الكاميرا تخرج عن حدود الهندسة الأصلية. */
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    placements.forEach((pl, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), pl.rotY || 0);
      const k = pl.scale ?? 1;
      s.set(k, k, k);
      m.compose(new THREE.Vector3(pl.x || 0, pl.y || 0, pl.z || 0), q, s);
      // keep the mesh's own transform inside the glTF (it is often not identity)
      m.multiply(node.matrixWorld);
      inst.setMatrixAt(i, m);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = true;
    inst.receiveShadow = true;
    out.push(inst);
  });
  return out;
}
