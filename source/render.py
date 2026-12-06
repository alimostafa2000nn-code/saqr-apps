"""Software rasteriser: verifies the exported GLB files by rendering them.

Reads the .glb back (not the source geometry), so what you see is what ships.
"""
import json
import struct

import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONTB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def load_glb(path):
    with open(path, "rb") as f:
        data = f.read()
    magic, ver, total = struct.unpack("<III", data[:12])
    assert magic == 0x46546C67, "not a glb"
    off = 12
    js, bin_ = None, None
    while off < total:
        clen, ctype = struct.unpack("<II", data[off:off + 8])
        chunk = data[off + 8:off + 8 + clen]
        if ctype == 0x4E4F534A:
            js = json.loads(chunk.decode("utf-8"))
        elif ctype == 0x004E4942:
            bin_ = chunk
        off += 8 + clen
    out = []
    for mesh in js["meshes"]:
        for prim in mesh["primitives"]:
            acc = js["accessors"][prim["attributes"]["POSITION"]]
            bv = js["bufferViews"][acc["bufferView"]]
            start = bv.get("byteOffset", 0)
            pos = np.frombuffer(bin_, dtype=np.float32, count=acc["count"] * 3,
                                offset=start).reshape(-1, 3).astype(np.float64)
            nacc = js["accessors"][prim["attributes"]["NORMAL"]]
            nbv = js["bufferViews"][nacc["bufferView"]]
            nrm = np.frombuffer(bin_, dtype=np.float32, count=nacc["count"] * 3,
                                offset=nbv.get("byteOffset", 0)).reshape(-1, 3).astype(np.float64)
            iacc = js["accessors"][prim["indices"]]
            ibv = js["bufferViews"][iacc["bufferView"]]
            dt = np.uint16 if iacc["componentType"] == 5123 else np.uint32
            idx = np.frombuffer(bin_, dtype=dt, count=iacc["count"],
                                offset=ibv.get("byteOffset", 0)).reshape(-1, 3).astype(np.int64)
            mat = js["materials"][prim["material"]]
            col = np.array(mat["pbrMetallicRoughness"]["baseColorFactor"][:3])
            rough = mat["pbrMetallicRoughness"].get("roughnessFactor", 0.5)
            metal = mat["pbrMetallicRoughness"].get("metallicFactor", 1.0)
            out.append(dict(pos=pos, nrm=nrm, idx=idx, col=col, rough=rough,
                            metal=metal, name=mat.get("name", "")))
    return out, js


def render(prims, W=720, H=520, az=32.0, el=20.0, ss=2, bg=(24, 27, 31),
           zoom=0.80, ground=True):
    W2, H2 = W * ss, H * ss
    allp = np.vstack([p["pos"] for p in prims])
    c = (allp.min(axis=0) + allp.max(axis=0)) / 2.0
    ext = float(np.linalg.norm(allp.max(axis=0) - allp.min(axis=0)))
    azr, elr = np.radians(az), np.radians(el)
    cam = np.array([np.cos(elr) * np.sin(azr), np.sin(elr), np.cos(elr) * np.cos(azr)])
    cam /= np.linalg.norm(cam)
    right = np.cross(np.array([0.0, 1.0, 0.0]), cam)
    right /= np.linalg.norm(right)
    upc = np.cross(cam, right)
    s = zoom * min(W2, H2) / ext

    img = np.zeros((H2, W2, 3), dtype=np.float64)
    yy = np.linspace(0, 1, H2)[:, None]
    img[:, :, 0] = bg[0] * (1 - 0.35 * yy)
    img[:, :, 1] = bg[1] * (1 - 0.35 * yy)
    img[:, :, 2] = bg[2] * (1 - 0.35 * yy)
    if ground:
        gy = int(np.clip(H2 * 0.5 + (c[1] - allp[:, 1].min()) * s * 0.85, 0, H2))
        if 0 < gy < H2:
            img[gy:, :, :] = img[gy:, :, :] * 0.86 + np.array([8.0, 9.0, 10.0])

    zbuf = np.full((H2, W2), -1e9)
    L1 = cam + np.array([0.45, 0.85, 0.0])
    L1 /= np.linalg.norm(L1)
    L2 = -right * 0.9 + np.array([0.0, 0.35, 0.0]) - cam * 0.5
    L2 /= np.linalg.norm(L2)

    for p in prims:
        pos = p["pos"] - c
        nrm = p["nrm"]
        sx = W2 / 2.0 + (pos @ right) * s
        sy = H2 / 2.0 - (pos @ upc) * s
        depth = pos @ cam
        for tri in p["idx"]:
            x = sx[tri]
            y = sy[tri]
            x0, x1 = int(np.floor(x.min())), int(np.ceil(x.max()))
            y0, y1 = int(np.floor(y.min())), int(np.ceil(y.max()))
            if x1 < 0 or y1 < 0 or x0 >= W2 or y0 >= H2:
                continue
            x0, y0 = max(0, x0), max(0, y0)
            x1, y1 = min(W2 - 1, x1), min(H2 - 1, y1)
            if x1 <= x0 or y1 <= y0:
                continue
            px = np.arange(x0, x1 + 1) + 0.5
            py = np.arange(y0, y1 + 1) + 0.5
            PX, PY = np.meshgrid(px, py)
            d = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
            if abs(d) < 1e-12:
                continue
            w0 = ((y[1] - y[2]) * (PX - x[2]) + (x[2] - x[1]) * (PY - y[2])) / d
            w1 = ((y[2] - y[0]) * (PX - x[2]) + (x[0] - x[2]) * (PY - y[2])) / d
            w2 = 1.0 - w0 - w1
            mask = (w0 >= -1e-6) & (w1 >= -1e-6) & (w2 >= -1e-6)
            if not mask.any():
                continue
            z = w0 * depth[tri[0]] + w1 * depth[tri[1]] + w2 * depth[tri[2]]
            sub = zbuf[y0:y1 + 1, x0:x1 + 1]
            m = mask & (z > sub)
            if not m.any():
                continue
            n = (w0[..., None] * nrm[tri[0]] + w1[..., None] * nrm[tri[1]]
                 + w2[..., None] * nrm[tri[2]])
            n /= np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9)
            ndl1 = np.clip(n @ L1, 0, 1)
            ndl2 = np.clip(n @ L2, 0, 1)
            h = L1 + cam
            h /= np.linalg.norm(h)
            spec = np.clip(n @ h, 0, 1) ** (8.0 + 40.0 * (1.0 - p["rough"]))
            base = p["col"]
            amb = 0.30
            shade = amb + 1.00 * ndl1 + 0.46 * ndl2
            col = base[None, None, :] * shade[..., None]
            col = col + (0.16 + 0.70 * p["metal"]) * spec[..., None] * (1.0 - p["rough"] * 0.6)
            rim = np.clip(1.0 - np.abs(n @ cam), 0, 1) ** 2.4 * 0.22
            col = col + rim[..., None]
            sub[m] = z[m]
            tgt = img[y0:y1 + 1, x0:x1 + 1]
            tgt[m] = np.clip(col[m], 0, 1)

    out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
    return out.resize((W, H), Image.LANCZOS)


def sheet(items, path, cols=4, cell=(360, 250), title=None):
    """items: list of (label, pil_image, subtitle)"""
    rows = (len(items) + cols - 1) // cols
    pad = 10
    W = cols * cell[0] + pad * (cols + 1)
    H = rows * (cell[1] + 26) + pad * (rows + 1) + (34 if title else 0)
    canvas = Image.new("RGB", (W, H), (16, 18, 21))
    dr = ImageDraw.Draw(canvas)
    f = ImageFont.truetype(FONT, 13)
    fb = ImageFont.truetype(FONTB, 16)
    y0 = pad + (34 if title else 0)
    if title:
        dr.text((pad, pad + 6), title, font=fb, fill=(225, 228, 232))
    for i, (label, im, sub) in enumerate(items):
        r, c = divmod(i, cols)
        x = pad + c * (cell[0] + pad)
        y = y0 + r * (cell[1] + 26 + pad)
        canvas.paste(im.resize(cell, Image.LANCZOS), (x, y))
        dr.text((x + 2, y + cell[1] + 4), label, font=f, fill=(190, 196, 204))
        if sub:
            dr.text((x + 2, y + cell[1] + 16), sub, font=f, fill=(120, 128, 138))
    canvas.save(path)
    return path
