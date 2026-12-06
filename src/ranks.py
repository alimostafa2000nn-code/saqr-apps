"""Rank ladder (20 ranks, order given by the user) -> badge SVG."""
import badges as B

RANKS = [
    ("rank_01", "مجند",        dict(k="steel",  plate=74, chev=1)),
    ("rank_02", "جندي",        dict(k="steel",  plate=77, chev=2)),
    ("rank_03", "جندي أول",    dict(k="steel",  plate=80, chev=3)),
    ("rank_04", "عريف",        dict(k="steel",  plate=82, chev=3, stars=1)),
    ("rank_05", "رقيب",        dict(k="steel",  plate=84, chev=3, stars=2)),
    ("rank_06", "رقيب أول",    dict(k="steel",  plate=86, chev=3, stars=3)),
    ("rank_07", "مساعد",       dict(k="brass",  plate=88, chev=3, bar=1, laurel="half")),
    ("rank_08", "ملازم",       dict(k="brass",  plate=88, bars=1, stars=1)),
    ("rank_09", "ملازم أول",   dict(k="brass",  plate=90, bars=2, stars=1)),
    ("rank_10", "نقيب",        dict(k="brass",  plate=92, bars=3, stars=1)),
    ("rank_11", "رائد",        dict(k="brass",  plate=92, shield=True, stars=1)),
    ("rank_12", "مقدم",        dict(k="brass",  plate=94, shield=True, stars=2)),
    ("rank_13", "عقيد",        dict(k="brass",  plate=96, shield=True, stars=3)),
    ("rank_14", "عميد",        dict(k="gold",   plate=96, shield=True, stars=1, laurel="half")),
    ("rank_15", "لواء",        dict(k="gold",   plate=98, shield=True, stars=2, laurel="full")),
    ("rank_16", "فريق",        dict(k="gold",   plate=100, shield=True, stars=3, laurel="full")),
    ("rank_17", "صقر برونزي",  dict(k="bronze", plate=98, falcon=True)),
    ("rank_18", "صقر فضي",     dict(k="silver", plate=100, falcon=True, laurel="half")),
    ("rank_19", "صقر ذهبي",    dict(k="gold",   plate=104, falcon=True, wings=True)),
    ("rank_20", "صقر الميدان", dict(k="gold",   plate=108, falcon=True, wings=True,
                                    laurel="full", stars=1, crown=True)),
]

CX, CY = 128, 128


def build(spec):
    k = spec["k"]
    pr = spec["plate"]
    e = [B.plate(CX, CY, pr, k, 3.4)]

    if spec.get("laurel") == "full":
        e.append(B.laurel(CX, CY, pr - 4, B.metal(k, True), 1.6, 6, 120, 240, 1))
        e.append(B.laurel(CX, CY, pr - 4, B.metal(k, True), 1.6, 6, 120, 240, -1))
    elif spec.get("laurel") == "half":
        e.append(B.laurel(CX, CY, pr - 4, B.metal(k, True), 1.6, 5, 118, 200, -1))
        e.append(B.laurel(CX, CY, pr - 4, B.metal(k, True), 1.6, 5, 118, 200, 1))

    m = B.metal(k)
    mi = B.metal(k, True)

    if spec.get("falcon"):
        if spec.get("wings"):
            e.append(B.wings(CX, CY - 6, 74, mi, 1.8))
        e.append(B.falcon(CX - 2, CY - 2, 1.42 if pr > 100 else 1.2, m))
        if spec.get("stars"):
            e.append(B.star(CX, CY - pr * 0.62, 13, mi))
        if spec.get("crown"):
            e.append(B.chevron(CX, CY - pr * 0.60, 34, 13, 6, mi))
            e.append(B.star(CX, CY - pr * 0.60 - 3, 9, m))
    elif spec.get("shield"):
        sw, sh = pr * 0.92, pr * 1.02
        e.append(B.shield(CX, CY + 2, sw, sh, k))
        n = spec.get("stars", 1)
        for i in range(n):
            dx = (i - (n - 1) / 2) * 26
            e.append(B.star(CX + dx, CY + (8 if n > 1 else 0), 12, mi))
    elif spec.get("bars"):
        n = spec.get("bars", 1)
        for i in range(n):
            e.append(B.bar(CX, CY - 16 + i * 24, pr * 0.86, 13, m))
        if spec.get("stars"):
            e.append(B.star(CX, CY + 44, 12, mi))
    else:
        n = spec.get("chev", 1)
        top = CY - (n - 1) * 17
        for i in range(n):
            e.append(B.chevron(CX, top + i * 34, pr * 0.98, 28, 11, m))
        if spec.get("bar"):
            e.append(B.bar(CX, CY + (n - 1) * 17 + 30, pr * 0.9, 11, mi))
        if spec.get("stars"):
            ns = spec["stars"]
            for i in range(ns):
                dx = (i - (ns - 1) / 2) * 26
                e.append(B.star(CX + dx, CY + (n - 1) * 17 + 34, 11, mi))
    return e


def svg(spec):
    body = "".join(build(spec))
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" '
            'viewBox="0 0 256 256">%s%s</svg>' % (B.defs(), body))
