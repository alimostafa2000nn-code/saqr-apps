// موديلات الـGLB الحقيقية معاها خرائط PBR. قبل كده preload وstyleGun كانوا بيستبدلوا
// الخامة بلون فلات، فالموديل يطلع بلاستيك. التيستات دي بتحمي إن الخرائط بتعدّي،
// وإن السلاح الإجرائي اللي مش معاه خرائط لسه بياخد ستايل السلاح زي الأول.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { styleGun, isPBRMaterial } from '../src/modules/wpnmesh.js';

test('خامة PBR بخرائط بتفضل زي ما هي بعد styleGun', () => {
  const map = new THREE.Texture(), nm = new THREE.Texture(), rm = new THREE.Texture(), mm = new THREE.Texture();
  const mat = new THREE.MeshStandardMaterial({ map, normalMap: nm, roughnessMap: rm, metalnessMap: mm });
  mat.name = 'wpn_metal';
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(), mat);
  const root = new THREE.Group(); root.add(mesh);
  styleGun(root, null);
  /* الخامة بقت نسخة لكل ميش (عشان الخشونة تتغيّر بالجزء) — المهم الخرائط نفسها */
  assert.equal(mesh.material.map, map, 'خريطة اللون ضاعت');
  assert.equal(mesh.material.map, map);
  assert.equal(mesh.material.map.colorSpace, THREE.SRGBColorSpace, 'map لازم sRGB');
  assert.equal(mesh.material.normalMap, nm);
  assert.notEqual(mesh.material.normalMap.colorSpace, THREE.SRGBColorSpace, 'normalMap لازم linear');
});

test('خامة من غير خرائط بتاخد ستايل السلاح (fallback)', () => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshPhongMaterial({ color: 0x333333 }));
  mesh.material.name = 'wpn_gunmetal';
  const root = new THREE.Group(); root.add(mesh);
  styleGun(root, null);
  assert.ok(mesh.material.isMeshStandardMaterial, 'السلاح الإجرائي لازم ياخد MeshStandardMaterial');
  assert.equal(mesh.material.color.getHex(), 0x5b6268, 'لون الخامة الإجرائية لازم ييجي من WSTYLE');
  assert.ok(mesh.material.roughness > 0 && mesh.material.metalness > 0.5, 'اللمعة والخشونة من WSTYLE');
});

test('isPBRMaterial بتفرّق بين PBR والمسطّح', () => {
  assert.equal(isPBRMaterial(new THREE.MeshStandardMaterial({ map: new THREE.Texture() })), true);
  assert.equal(isPBRMaterial(new THREE.MeshStandardMaterial()), false);
  assert.equal(isPBRMaterial(new THREE.MeshPhongMaterial()), false);
  assert.equal(isPBRMaterial(null), false);
});
