"""Weapon specs — ids copied verbatim from maydan-saqr-weapons-and-badges."""
import wlib

# id -> (builder, options)
SPECS = {
    # ---------------- assault rifles
    "m416": ("long", dict(stock="fixed", stock_len=56, rec_len=64, hg_len=56,
                          barrel_len=46, mag="curved", muzzle="flash", optic="iron")),
    "akm": ("long", dict(stock="wood", stock_len=58, rec_len=62, hg_len=54, wood=True,
                         barrel_len=48, mag="curved", muzzle="slant", optic="iron")),
    "scar_l": ("long", dict(stock="fixed", stock_len=54, rec_len=60, hg_len=62,
                            barrel_len=50, mag="straight", muzzle="flash", optic="reddot")),
    "m16a4": ("long", dict(stock="fixed", stock_len=60, rec_len=66, hg_len=58,
                           barrel_len=58, mag="straight", muzzle="flash", optic="handle")),
    "g36c": ("long", dict(stock="skeleton", stock_len=52, rec_len=58, hg_len=44,
                          barrel_len=30, mag="curved", muzzle="none", optic="reddot",
                          rail=False, vent=True)),
    "beryl_m762": ("long", dict(stock="fixed", stock_len=56, rec_len=60, hg_len=50,
                                barrel_len=48, mag="curved", muzzle="brake", optic="iron")),
    "qbz95": ("long", dict(stock="fixed", stock_len=50, rec_len=78, hg_len=40,
                           barrel_len=40, mag="curved", muzzle="flash", optic="handle",
                           bullpup=True)),
    "groza": ("long", dict(stock="skeleton", stock_len=46, rec_len=70, hg_len=34,
                           barrel_len=28, mag="curved", muzzle="brake", optic="reddot",
                           bullpup=True)),

    # ---------------- sniper rifles
    "kar98k": ("long", dict(stock="wood", stock_len=64, rec_len=52, hg_len=40, wood=True,
                            barrel_len=76, mag="none", bolt=True, optic="none", rail=False)),
    "m24": ("long", dict(stock="fixed", stock_len=58, rec_len=54, hg_len=36,
                         barrel_len=72, mag="none", bolt=True, optic="scope")),
    "awm": ("long", dict(stock="fixed", stock_len=62, rec_len=56, hg_len=40,
                         barrel_len=80, mag="none", bolt=True, optic="scopeL", muzzle="brake")),
    "mosin": ("long", dict(stock="wood", stock_len=66, rec_len=52, hg_len=46, wood=True,
                           barrel_len=86, mag="none", bolt=True, optic="none", rail=False)),

    # ---------------- SMGs
    "ump45": ("long", dict(stock="folding", stock_len=46, rec_len=56, hg_len=36,
                           barrel_len=26, mag="straight", muzzle="none", optic="reddot")),
    "vector": ("long", dict(stock="folding", stock_len=40, rec_len=54, hg_len=26,
                            barrel_len=20, mag="straight", muzzle="none", optic="reddot")),
    "micro_uzi": ("long", dict(stock="folding", stock_len=32, rec_len=46, hg_len=18,
                               barrel_len=14, mag="straight", muzzle="none", optic="iron",
                               vent=False)),
    "tommy_gun": ("long", dict(stock="wood", stock_len=54, rec_len=54, hg_len=30, wood=True,
                               barrel_len=42, mag="drum", muzzle="none", optic="iron")),
    "mp5k": ("long", dict(stock="none", rec_len=50, hg_len=24, barrel_len=16,
                          mag="curved", muzzle="none", optic="iron", vent=False)),

    # ---------------- DMR
    "mini14": ("long", dict(stock="wood", stock_len=56, rec_len=52, hg_len=44, wood=True,
                            barrel_len=56, mag="straight", muzzle="flash", optic="scope")),
    "sks": ("long", dict(stock="wood", stock_len=58, rec_len=54, hg_len=46, wood=True,
                         barrel_len=58, mag="straight", muzzle="none", optic="scope")),
    "slr": ("long", dict(stock="fixed", stock_len=54, rec_len=58, hg_len=50,
                         barrel_len=58, mag="box", muzzle="brake", optic="scopeL")),
    "vss": ("long", dict(stock="skeleton", stock_len=48, rec_len=56, hg_len=40, wood=True,
                         barrel_len=26, mag="box", muzzle="none", optic="scopeL", supp=True)),
    "mk14": ("long", dict(stock="fixed", stock_len=56, rec_len=58, hg_len=52,
                          barrel_len=56, mag="box", muzzle="flash", optic="scope")),

    # ---------------- LMG
    "m249": ("long", dict(stock="fixed", stock_len=54, rec_len=66, hg_len=56,
                          barrel_len=56, mag="box", bipod=True, muzzle="flash", optic="iron")),
    "dp28": ("long", dict(stock="wood", stock_len=58, rec_len=58, hg_len=44, wood=True,
                          barrel_len=62, mag="pan", bipod=True, muzzle="none", optic="none")),
    "mg3": ("long", dict(stock="fixed", stock_len=56, rec_len=62, hg_len=54,
                         barrel_len=66, mag="box", bipod=True, muzzle="flash", optic="iron")),

    # ---------------- shotguns
    "s12k": ("long", dict(stock="fixed", stock_len=50, rec_len=56, hg_len=40,
                          barrel_len=34, mag="box", muzzle="brake", optic="reddot")),
    "s686": ("double", dict(stock_len=58, rec_len=44, hg_len=28, barrel_len=68)),
    "s1897": ("long", dict(stock="wood", stock_len=58, rec_len=50, hg_len=40, wood=True,
                           barrel_len=62, mag="none", tube=True, pump=True,
                           muzzle="none", optic="none", rail=False)),
    "dbs": ("double", dict(stock_len=46, rec_len=40, hg_len=24, barrel_len=52)),

    # ---------------- pistols
    "m1911": ("pistol", dict(slide=72)),
    "p92": ("pistol", dict(slide=76)),
    "p18c": ("pistol", dict(slide=78, ext_mag=True)),
    "r1895": ("revolver", dict()),
}


def build(wid):
    kind, o = SPECS[wid]
    if kind == "long":
        body, x0, x1 = wlib.long_gun(o)
    elif kind == "double":
        body, x0, x1 = wlib.double_barrel(o)
    elif kind == "pistol":
        body, x0, x1 = wlib.pistol(o)
    else:
        body, x0, x1 = wlib.revolver(o)
    return wlib.svg(body, x0, x1, wid)
