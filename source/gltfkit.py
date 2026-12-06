"""Minimal glTF 2.0 / GLB writer + parametric mesh primitives.

Conventions used by every asset in this pack:
  units      : metres (models are authored in millimetres, scaled on export)
  axes       : +Y up, -Z forward (muzzle direction), +X right
  origin     : the part's mounting interface point (rail top surface for rail
               items, thread shoulder on bore axis for muzzle devices, etc.)
  materials  : PBR metallic-roughness, solid colours only, no textures,
               no emissive, no baked lighting.
"""
import json
import struct

import numpy as np

# ---------------------------------------------------------------- part object


class Part:
    __slots__ = ("name", "pos", "nrm", "idx", "mat")

    def __init__(self, name, pos, nrm, idx, mat):
        self.name = name
        self.pos = np.asarray(pos, dtype=np.float64).reshape(-1, 3)
        self.nrm = np.asarray(nrm, dtype=np.float64).reshape(-1, 3)
        self.idx = np.asarray(idx, dtype=np.int64).reshape(-1, 3)
        self.mat = mat

    @property
    def tris(self):
        return int(self.idx.shape[0])


def _fix_winding(part):
    """Make every triangle wind counter-clockwise seen from outside."""
    p = part.pos[part.idx]                       # (M,3,3)
    n = part.nrm[part.idx].mean(axis=1)          # (M,3)
    fn = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    flip = np.einsum("ij,ij->i", fn, n) < 0
    if flip.any():
        idx = part.idx.copy()
        idx[flip] = idx[flip][:, [0, 2, 1]]
        part.idx = idx
    return part


def norm_rows(v):
    ln = np.linalg.norm(v, axis=-1, keepdims=True)
    ln[ln == 0] = 1.0
    return v / ln


# ------------------------------------------------------------------- builders


def lathe(profile, seg=16, mat="mat", name="part",
          close_start=True, close_end=True, phase=0.0):
    """Revolve a (radius, z) profile around the Z axis.

    profile runs from the rear (+Z) toward the front (-Z); radii must be >= 0.
    """
    prof = [(float(r), float(z)) for r, z in profile]
    n = len(prof)
    # profile tangent -> surface normal in the (r, z) plane
    nrm2 = []
    for i in range(n):
        if i == 0:
            dr, dz = prof[1][0] - prof[0][0], prof[1][1] - prof[0][1]
        elif i == n - 1:
            dr, dz = prof[-1][0] - prof[-2][0], prof[-1][1] - prof[-2][1]
        else:
            dr, dz = prof[i + 1][0] - prof[i - 1][0], prof[i + 1][1] - prof[i - 1][1]
        v = np.array([-dz, dr], dtype=np.float64)
        ln = np.linalg.norm(v)
        if ln == 0:
            v = np.array([1.0, 0.0])
            ln = 1.0
        nrm2.append(v / ln)

    ang = phase + np.arange(seg) * (2 * np.pi / seg)
    ca, sa = np.cos(ang), np.sin(ang)

    pos, nrm = [], []
    for i, (r, z) in enumerate(prof):
        nr, nz = nrm2[i]
        for j in range(seg):
            pos.append([r * ca[j], r * sa[j], z])
            nrm.append([nr * ca[j], nr * sa[j], nz])

    idx = []
    for i in range(n - 1):
        for j in range(seg):
            a = i * seg + j
            b = i * seg + (j + 1) % seg
            c = (i + 1) * seg + (j + 1) % seg
            d = (i + 1) * seg + j
            idx.append([a, b, c])
            idx.append([a, c, d])

    # flat end caps
    if close_start:
        base = len(pos)
        pos.append([0.0, 0.0, prof[0][1]])
        nrm.append([0.0, 0.0, 1.0])
        for j in range(seg):
            idx.append([base, (j + 1) % seg, j])
    if close_end:
        base = len(pos)
        pos.append([0.0, 0.0, prof[-1][1]])
        nrm.append([0.0, 0.0, -1.0])
        off = (n - 1) * seg
        for j in range(seg):
            idx.append([base, off + j, off + (j + 1) % seg])

    return _fix_winding(Part(name, pos, nrm, idx, mat))


def box(size, center=(0, 0, 0), mat="mat", name="part"):
    """Axis-aligned box, flat shaded."""
    sx, sy, sz = (s * 0.5 for s in size)
    cx, cy, cz = center
    faces = [
        ((1, 0, 0), [(sx, -sy, -sz), (sx, sy, -sz), (sx, sy, sz), (sx, -sy, sz)]),
        ((-1, 0, 0), [(-sx, -sy, sz), (-sx, sy, sz), (-sx, sy, -sz), (-sx, -sy, -sz)]),
        ((0, 1, 0), [(-sx, sy, -sz), (-sx, sy, sz), (sx, sy, sz), (sx, sy, -sz)]),
        ((0, -1, 0), [(-sx, -sy, sz), (-sx, -sy, -sz), (sx, -sy, -sz), (sx, -sy, sz)]),
        ((0, 0, 1), [(sx, -sy, sz), (sx, sy, sz), (-sx, sy, sz), (-sx, -sy, sz)]),
        ((0, 0, -1), [(-sx, -sy, -sz), (-sx, sy, -sz), (sx, sy, -sz), (sx, -sy, -sz)]),
    ]
    pos, nrm, idx = [], [], []
    for nv, quad in faces:
        b = len(pos)
        for v in quad:
            pos.append([v[0] + cx, v[1] + cy, v[2] + cz])
            nrm.append(list(nv))
        idx += [[b, b + 1, b + 2], [b, b + 2, b + 3]]
    return _fix_winding(Part(name, pos, nrm, idx, mat))


def extrude_poly(poly2d, axis="y", a0=-1.0, a1=1.0, mat="mat", name="part",
                 taper=1.0, center=(0.0, 0.0)):
    """Extrude a 2D polygon across an axis with optional end taper.

    axis 'y': poly points are (x, z)     axis 'x': poly points are (y, z)
    taper scales the far cap about `center` (u, v) for a slightly tapered body.
    """
    pts = np.asarray(poly2d, dtype=np.float64)
    m = len(pts)
    cu, cv = center

    def to3d(u, v, a):
        if axis == "y":
            return [u, a, v]
        return [a, u, v]

    pos, idx = [], []
    # two rings
    for a, s in ((a0, 1.0), (a1, taper)):
        for u, v in pts:
            uu = cu + (u - cu) * s
            vv = cv + (v - cv) * s
            pos.append(to3d(uu, vv, a))

    for j in range(m):
        a = j
        b = (j + 1) % m
        c = m + (j + 1) % m
        d = m + j
        idx.append([a, b, c])
        idx.append([a, c, d])

    # caps as centroid fans
    for ring, a in ((0, a0), (m, a1)):
        ci = len(pos)
        s = 1.0 if ring == 0 else taper
        cuv = pts.mean(axis=0)
        pos.append(to3d(cu + (cuv[0] - cu) * s, cv + (cuv[1] - cv) * s, a))
        for j in range(m):
            idx.append([ci, ring + j, ring + (j + 1) % m])

    part = Part(name, pos, np.zeros((len(pos), 3)), idx, mat)
    # compute vertex normals from faces
    vn = np.zeros_like(part.pos)
    p = part.pos[part.idx]
    fn = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    for k in range(part.idx.shape[0]):
        for v in part.idx[k]:
            vn[v] += fn[k]
    part.nrm = norm_rows(vn)
    return _fix_winding(part)


def loft(rings, mat="mat", name="part", close_start=True, close_end=True):
    """Skin a sequence of equal-length closed rings of 3D points."""
    rings = [np.asarray(r, dtype=np.float64) for r in rings]
    m = len(rings[0])
    pos = np.vstack(rings)
    idx = []
    for i in range(len(rings) - 1):
        for j in range(m):
            a = i * m + j
            b = i * m + (j + 1) % m
            c = (i + 1) * m + (j + 1) % m
            d = (i + 1) * m + j
            idx.append([a, b, c])
            idx.append([a, c, d])
    if close_start:
        ci = len(pos)
        pos = np.vstack([pos, rings[0].mean(axis=0, keepdims=True)])
        for j in range(m):
            idx.append([ci, j, (j + 1) % m])
    if close_end:
        ci = len(pos)
        pos = np.vstack([pos, rings[-1].mean(axis=0, keepdims=True)])
        off = (len(rings) - 1) * m
        for j in range(m):
            idx.append([ci, off + (j + 1) % m, off + j])
    part = Part(name, pos, np.zeros((len(pos), 3)), idx, mat)
    vn = np.zeros_like(part.pos)
    p = part.pos[part.idx]
    fn = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    for k in range(part.idx.shape[0]):
        for v in part.idx[k]:
            vn[v] += fn[k]
    part.nrm = norm_rows(vn)
    return _fix_winding(part)


# --------------------------------------------------------------- transforms


def rot(axis, deg):
    a = np.radians(deg)
    c, s = np.cos(a), np.sin(a)
    if axis == "x":
        return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], dtype=np.float64)
    if axis == "y":
        return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], dtype=np.float64)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], dtype=np.float64)


def xform(part, R=None, t=None, name=None):
    if R is not None:
        part.pos = part.pos @ np.asarray(R, dtype=np.float64).T
        part.nrm = norm_rows(part.nrm @ np.asarray(R, dtype=np.float64).T)
    if t is not None:
        part.pos = part.pos + np.asarray(t, dtype=np.float64)
    if name:
        part.name = name
    return part


def rot_about(part, R, pivot):
    """Rotate a part around a pivot point instead of the world origin."""
    piv = np.asarray(pivot, dtype=np.float64)
    part.pos = (part.pos - piv) @ np.asarray(R, dtype=np.float64).T + piv
    part.nrm = norm_rows(part.nrm @ np.asarray(R, dtype=np.float64).T)
    return part


def mirror_x(part, name=None):
    p = Part(part.name, part.pos * np.array([-1, 1, 1]), part.nrm * np.array([-1, 1, 1]),
             part.idx.copy(), part.mat)
    if name:
        p.name = name
    return p


# ------------------------------------------------------------------ exporter


def _gltf_material(name, spec):
    """Accept a loose spec dict and emit a valid glTF 2.0 material."""
    spec = dict(spec)
    pbr = {"baseColorFactor": [float(v) for v in spec.pop("baseColorFactor", [0.5, 0.5, 0.5, 1.0])],
           "metallicFactor": float(spec.pop("metallicFactor", 0.0)),
           "roughnessFactor": float(spec.pop("roughnessFactor", 0.5))}
    mat = {"name": name, "pbrMetallicRoughness": pbr}
    if spec.pop("doubleSided", False):
        mat["doubleSided"] = True
    alpha = spec.pop("alphaMode", None)
    if alpha:
        mat["alphaMode"] = alpha
    emissive = spec.pop("emissiveFactor", None)
    if emissive:
        mat["emissiveFactor"] = [float(v) for v in emissive]
    assert not spec, "unknown material keys: %s" % list(spec)
    return mat


def export_glb(path, parts, materials, root_name, scale=0.001, extras=None):
    """Write parts (list of Part) as a single-mesh, multi-primitive GLB."""
    parts = [p for p in parts if p.tris > 0]
    mat_names, mat_list = [], []
    for p in parts:
        if p.mat not in mat_names:
            mat_names.append(p.mat)
            mat_list.append(_gltf_material(p.mat, materials[p.mat]))

    bin_parts, accessors, buffer_views, primitives = [], [], [], []
    offset = 0

    def push(data, target=None, byte_len=None):
        nonlocal offset
        blob = data.tobytes()
        pad = (-len(blob)) % 4
        bin_parts.append(blob + b"\x00" * pad)
        bv = {"buffer": 0, "byteOffset": offset, "byteLength": len(blob)}
        if target:
            bv["target"] = target
        buffer_views.append(bv)
        offset += len(blob) + pad
        return len(buffer_views) - 1

    for p in parts:
        pos = (p.pos * scale).astype(np.float32)
        nrm = norm_rows(p.nrm).astype(np.float32)
        pv = push(pos, 34962)
        accessors.append({
            "bufferView": pv, "componentType": 5126, "count": int(pos.shape[0]),
            "type": "VEC3", "min": pos.min(axis=0).tolist(), "max": pos.max(axis=0).tolist(),
        })
        pa = len(accessors) - 1
        nv = push(nrm, 34962)
        accessors.append({
            "bufferView": nv, "componentType": 5126, "count": int(nrm.shape[0]),
            "type": "VEC3",
        })
        na = len(accessors) - 1
        if p.pos.shape[0] < 65536:
            ind = p.idx.astype(np.uint16)
            ct = 5123
        else:
            ind = p.idx.astype(np.uint32)
            ct = 5125
        iv = push(ind.reshape(-1), 34963)
        accessors.append({
            "bufferView": iv, "componentType": ct, "count": int(ind.size), "type": "SCALAR",
        })
        ia = len(accessors) - 1
        primitives.append({
            "attributes": {"POSITION": pa, "NORMAL": na},
            "indices": ia,
            "material": mat_names.index(p.mat),
            "mode": 4,
        })

    binary = b"".join(bin_parts)

    gltf = {
        "asset": {"version": "2.0", "generator": "meidan_saqr asset pipeline"},
        "scene": 0,
        "scenes": [{"name": root_name, "nodes": [0]}],
        "nodes": [
            {"name": root_name, "children": [1, 2]},
            {"name": "rail_mount", "translation": [0.0, 0.0, 0.0]},
            {"name": root_name + "_geo", "mesh": 0},
        ],
        "meshes": [{"name": root_name + "_mesh", "primitives": primitives}],
        "materials": mat_list,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(binary)}],
    }
    if extras:
        gltf["extras"] = extras

    js = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    js += b" " * ((-len(js)) % 4)
    total = 12 + 8 + len(js) + 8 + len(binary)
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total))
        f.write(struct.pack("<II", len(js), 0x4E4F534A))
        f.write(js)
        f.write(struct.pack("<II", len(binary), 0x004E4942))
        f.write(binary)
    return {"parts": len(parts), "tris": sum(p.tris for p in parts),
            "materials": mat_names, "bytes": total}
