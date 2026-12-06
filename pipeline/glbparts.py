# -*- coding: utf-8 -*-
"""Load every mesh of a glb with its node transform applied.

The Blender Studio files put the real size and placement on the nodes (the head
mesh node carries a 0.9 scale, each eyeball a translation + 0.71 scale), so the
raw POSITION accessors are not in model space. Ignoring that puts the eyeballs
inside the chest.
"""
import json, struct
import numpy as np


def _quat(q):
    x, y, z, w = q
    return np.array([
        [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
        [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
        [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def _trs(node):
    M = np.eye(4)
    if 'matrix' in node:
        return np.array(node['matrix'], float).reshape(4, 4).T
    R = _quat(node['rotation']) if 'rotation' in node else np.eye(3)
    S = np.diag(node.get('scale', [1, 1, 1]))
    T = np.array(node.get('translation', [0, 0, 0]), float)
    M[:3, :3] = R @ S
    M[:3, 3] = T
    return M


def load(path):
    b = open(path, 'rb').read()
    ln = struct.unpack('<I', b[12:16])[0]
    J = json.loads(b[20:20 + ln])
    off = 20 + ln
    blen = struct.unpack('<I', b[off:off + 4])[0]
    BIN = b[off + 8:off + 8 + blen]

    def acc(i):
        a = J['accessors'][i]
        bv = J['bufferViews'][a['bufferView']]
        start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
        ct = a['componentType']
        fmt = {5126: 'f', 5125: 'I', 5123: 'H', 5121: 'B'}[ct]
        comp = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
        sz = struct.calcsize(fmt)
        stride = bv.get('byteStride') or comp * sz
        return np.array([struct.unpack_from('<' + fmt * comp, BIN, start + k * stride)
                         for k in range(a['count'])], np.float64)

    world = {}

    def walk(i, parent):
        M = parent @ _trs(J['nodes'][i])
        world[i] = M
        for c in J['nodes'][i].get('children', ()):
            walk(c, M)
    for s in J['scenes']:
        for r in s['nodes']:
            walk(r, np.eye(4))
    out = {}
    for i, n in enumerate(J['nodes']):
        if 'mesh' not in n:
            continue
        M = world[i]
        name = J['meshes'][n['mesh']].get('name') or n.get('name')
        P = acc(J['meshes'][n['mesh']]['primitives'][0]['attributes']['POSITION'])
        I = acc(J['meshes'][n['mesh']]['primitives'][0]['indices']).reshape(-1, 3).astype(np.int64)
        P = (M[:3, :3] @ P.T).T + M[:3, 3]
        out[name] = (P, I)
    return out


if __name__ == '__main__':
    import sys
    for f in sys.argv[1:]:
        d = load(f)
        print('==', f)
        for k, (P, F) in d.items():
            print('  %-40s v=%5d t=%5d y %.3f..%.3f x %.3f..%.3f z %.3f..%.3f'
                  % (k, len(P), len(F), P[:, 1].min(), P[:, 1].max(),
                     P[:, 0].min(), P[:, 0].max(), P[:, 2].min(), P[:, 2].max()))
