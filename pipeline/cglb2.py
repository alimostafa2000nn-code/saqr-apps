# -*- coding: utf-8 -*-
"""Multi-material glb export.

One skinned mesh, one primitive per material, so tiling PBR materials from the
delivered packs can sit next to the dedicated face UV. The rig is written
exactly as before: 22 joints, same names/order, local translations, same
inverse bind matrices, feet on y=0, facing +Z.

UV rule (from the material team): tiled materials get world-unit UVs
(uv = world / tile_m) so pores and weave keep a constant size on the body;
the face primitive keeps the UV the head builder produced (0..1 over the
1024 face texture).
"""
import struct, json, math, sys
sys.path.insert(0, '/downloads/chars')
from cglb import vertex_normals

C45 = 0.70710678

def world_uv(p, tile):
    """constant-density projection with no seam: 45 degrees in xz, y up"""
    return (((p[0] * C45 + p[2] * C45) / tile), (p[1] / tile))


EXTERNAL_DIR = None


def export_multi(path, parts, sk, name, height, generator='saqr-chars-v4'):
    """parts: list of dict(mesh=Mesh, mat=dict(name=..., base=bytes|None, normal=bytes|None,
    orm=bytes|None, tile=float|None, color=(r,g,b)|None, rough=0.9, metal=0.0, wrap='repeat'))
    """
    jn = [j[0] for j in sk]
    jpos = {j[0]: j[2] for j in sk}
    jidx = {nm: i for i, nm in enumerate(jn)}
    nj = len(jn)
    nodes = [{"name": name + "_root", "children": [1, 2]}, {"name": name + "_mesh", "mesh": 0, "skin": 0}]
    for (n, par, p) in sk:
        pp = jpos[par] if par else (0.0, 0.0, 0.0)
        nodes.append({"name": n, "translation": [round(p[0] - pp[0], 6), round(p[1] - pp[1], 6), round(p[2] - pp[2], 6)]})
    for (n, par, p) in sk:
        if par:
            nodes[2 + jidx[par]].setdefault("children", []).append(2 + jidx[n])

    bin_ = bytearray(); views = []; accs = []
    def align(n=4):
        while len(bin_) % n:
            bin_.append(0)
    def view(data, target=None):
        align(4)
        v = {"buffer": 0, "byteOffset": len(bin_), "byteLength": len(data)}
        if target:
            v["target"] = target
        views.append(v); bin_.extend(data); return len(views) - 1

    images = []; textures = []; materials = []; prims = []
    img_index = {}
    def image_ref(png, name=None):
        if png is None:
            return None
        key = hash(png)
        if key in img_index:
            return img_index[key]
        if EXTERNAL_DIR:
            import os
            fn = (name or ('tex_%08x' % (key & 0xffffffff))) + '.png'
            p = os.path.join(EXTERNAL_DIR, fn)
            d = os.path.dirname(p)
            if d and not os.path.isdir(d):
                os.makedirs(d, exist_ok=True)
            if not os.path.exists(p):
                with open(p, 'wb') as f:
                    f.write(png)
            images.append({"uri": fn})
        else:
            vi = view(png)
            images.append({"bufferView": vi, "mimeType": "image/png"})
        textures.append({"sampler": 0, "source": len(images) - 1})
        img_index[key] = len(textures) - 1
        return img_index[key]

    for part in parts:
        m = part['mesh']; mt = part['mat']
        idx = bytearray()
        for (a, b, c) in m.t:
            idx += struct.pack('<3H', a, b, c)
        vi = view(bytes(idx), 34963)
        accs.append({"bufferView": vi, "componentType": 5123, "count": len(m.t) * 3, "type": "SCALAR"})
        a_idx = len(accs) - 1

        pos = bytearray(); mn = [1e9] * 3; mx = [-1e9] * 3
        for p in m.p:
            pos += struct.pack('<3f', *p)
            for k in range(3):
                mn[k] = min(mn[k], p[k]); mx[k] = max(mx[k], p[k])
        vp = view(bytes(pos), 34962)
        accs.append({"bufferView": vp, "componentType": 5126, "count": len(m.p), "type": "VEC3",
                     "min": [round(v, 5) for v in mn], "max": [round(v, 5) for v in mx]})
        a_pos = len(accs) - 1

        nb = bytearray()
        for n in vertex_normals(m):
            nb += struct.pack('<3b', *[max(-127, min(127, int(round(v * 127)))) for v in n])
        vn = view(bytes(nb), 34962)
        accs.append({"bufferView": vn, "componentType": 5121, "normalized": True, "count": len(m.p), "type": "VEC3"})
        a_nrm = len(accs) - 1

        tile = mt.get('tile')
        uvb = bytearray()
        for k, (u, v) in enumerate(m.uv):
            if tile:
                u, v = world_uv(m.p[k], tile)
            uvb += struct.pack('<2f', u, v)
        vu = view(bytes(uvb), 34962)
        accs.append({"bufferView": vu, "componentType": 5126, "count": len(m.uv), "type": "VEC2"})
        a_uv = len(accs) - 1

        jb = bytearray(); wb = bytearray()
        for w in m.w:
            items = sorted(w.items(), key=lambda kv: -kv[1])[:4]
            tot = sum(x[1] for x in items) or 1.0
            js = [jidx[k] for k, _ in items] + [0] * (4 - len(items))
            ws = [int(round(v / tot * 255)) for _, v in items] + [0] * (4 - len(items))
            d = 255 - sum(ws)
            if d:
                ws[0] = max(0, min(255, ws[0] + d))
            jb += struct.pack('<4B', *js); wb += struct.pack('<4B', *ws)
        vj = view(bytes(jb), 34962); accs.append({"bufferView": vj, "componentType": 5121, "count": len(m.w), "type": "VEC4"}); a_j = len(accs) - 1
        vw = view(bytes(wb), 34962); accs.append({"bufferView": vw, "componentType": 5121, "normalized": True, "count": len(m.w), "type": "VEC4"}); a_w = len(accs) - 1

        mat = {"name": mt.get('name', 'mat')}
        pbr = {"metallicFactor": float(mt.get('metal', 0.0)), "roughnessFactor": float(mt.get('rough', 0.9))}
        if mt.get('color'):
            pbr["baseColorFactor"] = [round(c / 255.0, 4) for c in mt['color']] + [1.0]
        bt = image_ref(mt.get('base'), (mt.get('texname') or mt.get('name','mat')) + '_base')
        if bt is not None:
            pbr["baseColorTexture"] = {"index": bt}
        nt = image_ref(mt.get('normal'), (mt.get('texname') or mt.get('name','mat')) + '_n')
        if nt is not None:
            mat["normalTexture"] = {"index": nt, "scale": 1.0}
            pbr["metallicFactor"] = 1.0
        ot = image_ref(mt.get('orm'), (mt.get('texname') or mt.get('name','mat')) + '_orm')
        if ot is not None:
            pbr["metallicRoughnessTexture"] = {"index": ot}
            pbr["metallicFactor"] = 1.0
            pbr["roughnessFactor"] = 1.0
        mat["pbrMetallicRoughness"] = pbr
        mat["doubleSided"] = bool(mt.get('double', False))
        materials.append(mat)
        prims.append({"attributes": {"POSITION": a_pos, "NORMAL": a_nrm, "TEXCOORD_0": a_uv,
                                     "JOINTS_0": a_j, "WEIGHTS_0": a_w},
                      "indices": a_idx, "material": len(materials) - 1})

    ibm = bytearray()
    for (n, par, p) in sk:
        ibm += struct.pack('<16f', 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -p[0], -p[1], -p[2], 1)
    vb = view(bytes(ibm))
    accs.append({"bufferView": vb, "componentType": 5126, "count": nj, "type": "MAT4"})
    a_ibm = len(accs) - 1

    G = {"asset": {"version": "2.0", "generator": generator},
         "scene": 0, "scenes": [{"nodes": [0]}],
         "nodes": nodes,
         "meshes": [{"name": name, "primitives": prims}],
         "materials": materials,
         "textures": textures,
         "images": images,
         "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 10497}],
         "skins": [{"joints": [2 + i for i in range(nj)], "inverseBindMatrices": a_ibm, "skeleton": 2}],
         "accessors": accs, "bufferViews": views,
         "buffers": [{"byteLength": len(bin_)}]}
    js = json.dumps(G, separators=(',', ':')).encode()
    while len(js) % 4:
        js += b' '
    while len(bin_) % 4:
        bin_.append(0)
    out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_)) + \
        struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(bin_), 0x004E4942) + bytes(bin_)
    open(path, 'wb').write(out)
    return {"bytes": len(out), "json_bytes": len(js), "bin_bytes": len(bin_),
            "verts": sum(len(p['mesh'].p) for p in parts),
            "tris": sum(len(p['mesh'].t) for p in parts),
            "primitives": len(prims), "materials": len(materials), "images": len(images)}
