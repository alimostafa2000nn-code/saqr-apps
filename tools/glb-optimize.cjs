const { NodeIO } = require('@gltf-transform/core');
const { ALL_EXTENSIONS } = require('@gltf-transform/extensions');
const { prune, dedup, weld, quantize } = require('@gltf-transform/functions');
const fs = require('fs'), path = require('path');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
(async () => {
  const [indir, outdir] = process.argv.slice(2);
  fs.mkdirSync(outdir, { recursive: true });
  let tin = 0, tout = 0;
  for (const f of fs.readdirSync(indir).filter(f => f.endsWith('.glb'))) {
    const doc = await io.read(path.join(indir, f));
    const root = doc.getRoot();
    // 1) شيل TANGENT: مفيش normal map في المشروع كله، فالتانجنت بيانات ميتة
    for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) prim.setAttribute('TANGENT', null);
    // 2) شيل UV الزايد لو مفيش تكستشر على الماتيريال
    for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) {
      const mat = prim.getMaterial();
      const hasTex = mat && (mat.getBaseColorTexture() || mat.getNormalTexture() || mat.getEmissiveTexture() || mat.getMetallicRoughnessTexture());
      if (!hasTex) prim.setAttribute('TEXCOORD_0', null);
    }
    await doc.transform(prune(), weld({ tolerance: 0.0001 }), quantize({ pattern: /^(POSITION|NORMAL)$/ }));
    const out = path.join(outdir, f);
    await io.write(out, doc);
    const a = fs.statSync(path.join(indir, f)).size, b = fs.statSync(out).size;
    tin += a; tout += b;
    console.log(f, (a/1024).toFixed(0)+'K ->', (b/1024).toFixed(0)+'K');
  }
  console.log('TOTAL', (tin/1048576).toFixed(1)+'MB ->', (tout/1048576).toFixed(1)+'MB');
})();
