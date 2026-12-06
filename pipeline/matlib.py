# -*- coding: utf-8 -*-
"""Procedural PBR sets (texgen.py) as glb-ready material dicts."""
import os
ROOT = '/downloads/maydan-characters/out_base/textures'
TILE = {'skin': 0.15, 'cotton': 0.25, 'canvas': 0.25, 'denim': 0.25,
        'leather': 0.15, 'leather_black': 0.15, 'kevlar': 0.15, 'shemagh': 0.25}
ROUGH = {'skin': 0.52, 'cotton': 0.86, 'canvas': 0.88, 'denim': 0.84,
         'leather': 0.62, 'leather_black': 0.58, 'kevlar': 0.88, 'shemagh': 0.78}
_c = {}


def get(name):
    if name in _c:
        return _c[name]
    d = os.path.join(ROOT, name)
    out = {'tile': TILE.get(name, 0.2), 'rough': ROUGH.get(name, 0.85), 'color': None}
    for key, fn in (('base', 'base.png'), ('normal', 'normal.png'), ('orm', 'orm.png')):
        p = os.path.join(d, fn)
        out[key] = open(p, 'rb').read() if os.path.exists(p) else None
    _c[name] = out
    return out
