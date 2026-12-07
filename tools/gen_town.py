#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد خرايط البلدة المتجمّعة — ميدان صقر.

بياخد عناصر البلدة القديمة (نفس الأعداد ونفس الأحجام ونفس الأسماء) وبيرصّها من
جديد في **٥ تجمعات × ١٢ بيت** قريبة من بعض، وحواليهم حلقة بنايات ومحلات على
الساحة وجبل صخور بيقفل الأفق — من غير ما ينقص عدد أي حاجة.

  python3 tools/gen_town.py            # يكتب map_classic_falcon.json + _b + map_mini_yard.json
  python3 tools/gen_town.py --check    # فحص بس (تداخل / خارج الحدود / عدد)
"""
import json, math, random, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, 'www', 'assets', 'maps')
AR = '٠١٢٣٤٥٦٧٨٩'


def ad(n):
    return ''.join(AR[int(c)] if c.isdigit() else c for c in str(n))


def rot(lx, lz, ry_deg):
    """نفس تحويل اللعبة: x = cx + lx*c + lz*s , z = cz - lx*s + lz*c"""
    r = math.radians(ry_deg)
    c, s = math.cos(r), math.sin(r)
    return lx * c + lz * s, -lx * s + lz * c


def aabb(w, d, ry):
    r = math.radians(ry)
    c, s = abs(math.cos(r)), abs(math.sin(r))
    return (w * c + d * s) / 2, (w * s + d * c) / 2


def obb_overlap(ax, az, aw, ad_, ary, bx, bz, bw, bd, bry, tol=0.05):
    """تداخل حقيقي بين مستطيلين مدوّرين (SAT)."""
    ra, rb = math.radians(ary), math.radians(bry)
    ca, sa, cb, sb = math.cos(ra), math.sin(ra), math.cos(rb), math.sin(rb)
    axes = ((ca, -sa), (sa, ca), (cb, -sb), (sb, cb))
    dx, dz = bx - ax, bz - az
    for ux, uz in axes:
        pa = (aw / 2) * abs(ca * ux - sa * uz) + (ad_ / 2) * abs(sa * ux + ca * uz)
        pb = (bw / 2) * abs(cb * ux - sb * uz) + (bd / 2) * abs(sb * ux + cb * uz)
        if abs(dx * ux + dz * uz) > pa + pb - tol:
            return False
    return True


class Plan:
    """قايمة العناصر اللي اتحطت + فحص تراكب OBB قبل أي إضافة."""

    def __init__(self, half):
        self.half = half
        self.items = []          # (x, z, w, d, ry, tag)

    def fits(self, x, z, w, d, ry, pad=0.6, outside_ok=False):
        ex, ez = aabb(w + 2 * pad, d + 2 * pad, ry)
        if not outside_ok and (abs(x) + ex > self.half - 1 or abs(z) + ez > self.half - 1):
            return False
        for (ix, iz, iw, idp, iry, tag) in self.items:
            if obb_overlap(x, z, w + 2 * pad, d + 2 * pad, ry, ix, iz, iw, idp, iry, tol=0.02):
                return False
        return True

    def add(self, x, z, w, d, ry, tag=''):
        self.items.append((x, z, w, d, ry, tag))


def box(x, z, w, d, ry, h, material=None, y=0.0):
    o = {'position': [round(x, 2), round(y, 3), round(z, 2)],
         'size': [round(w, 2), round(h, 2), round(d, 2)],
         'rotation_y': round(ry, 1)}
    if material:
        o['material'] = material
    return o


# ============================================================ البلدة
def build_town(src, seed, kind='classic'):
    rnd = random.Random(seed)
    j = json.loads(json.dumps(src))
    mini = (kind == 'mini')

    arena = (kind == 'arena')
    HALF = 52 if arena else (72 if mini else 150)          # الساحة ١٠٤×١٠٤م
    CLUSTERS = 4 if arena else (3 if mini else 5)
    COLS, ROWS = (2, 2) if arena else ((4, 2) if mini else (3, 4))
    COL_P, ROW_P = (17.0, 17.0) if arena else (13.4, 13.0)
    HOUSE_W, HOUSE_D = 10.4, 8.4
    CR = 30 if arena else (52 if mini else 88)             # نصف قطر مراكز التجمعات
    TOWN_R = HALF - 2 if arena else (CR + 40 if not mini else 62)
    PLAZA = (26, 22) if arena else ((34, 28) if mini else (46, 38))
    if arena:
        # ساحة مكثفة: نفس طابع البيوت بس بعدد يناسب ١٠٤م — مفيش متر فاضي
        j['buildings'] = j['buildings'][:134]
        j['walls'] = j['walls'][:104]
        j['cover'] = j['cover'][:164]
        j['trees'] = j['trees'][:46]
        j['loot_points'] = j['loot_points'][:72]

    plan = Plan(HALF)
    # الساحة فاضية في النص — بنحجزها
    plan.add(0, 0, PLAZA[0], PLAZA[1], 0, 'plaza')

    # ---------- ١) تصنيف المباني ----------
    def enterable_ok(b):
        w, h, d = b['size']
        return 6.2 <= w <= 11.4 and 6.0 <= d <= 9.4 and h >= 3.0

    ent = [b for b in j['buildings'] if enterable_ok(b)]
    fac = [b for b in j['buildings'] if not enterable_ok(b)]
    need = CLUSTERS * COLS * ROWS
    if len(ent) < need:
        fac.sort(key=lambda b: abs(b['size'][0] - 9) + abs(b['size'][2] - 7.5))
        ent += fac[:need - len(ent)]
        fac = fac[need - len(ent):]
    houses = ent[:need]
    facades = fac + ent[need:]

    # ---------- ٢) التجمعات ----------
    centers = []
    for i in range(CLUSTERS):
        a = math.radians(90 + i * (360 / CLUSTERS))
        centers.append((math.cos(a) * CR, math.sin(a) * CR, 90 + i * (360 / CLUSTERS)))

    # ---------- ٢ب) طابع كل منطقة (شبه ببجي: مناطق مختلفة مش رملة واحدة) ----------
    # كل تجمع ليه مادة أرض ومادة مباني ونوع غطا وكثافة نخل مختلفة
    THEMES = [
        # 0 شمال: مصنع/محطة
        dict(name='factory', ground='concrete', bmat='metal', wall='concrete',
             cov=['barrel', 'crate', 'concrete', 'crate', 'concrete'], tree=0.15,
             gsize=(62, 54)),
        # 1 غرب: مدينة كثيفة
        dict(name='city', ground='paving', bmat='mud_brick', wall='mud_brick',
             cov=['sandbag', 'crate', 'barrel', 'concrete'], tree=0.5, gsize=(58, 52)),
        # 2 جنوب غرب: مزارع
        dict(name='farm', ground='dirt_road', bmat='wood', wall='wood',
             cov=['crate', 'stone', 'crate', 'sandbag'], tree=1.8, gsize=(66, 58)),
        # 3 جنوب شرق: صخور/محجر
        dict(name='quarry', ground='rock', bmat='rock', wall='rock',
             cov=['stone', 'stone', 'concrete', 'stone'], tree=0.35, gsize=(64, 56)),
        # 4 شرق: حارة سكنية
        dict(name='village', ground='sand', bmat='mud_brick', wall='mud_brick',
             cov=['sandbag', 'crate', 'barrel', 'concrete'], tree=1.2, gsize=(58, 52)),
    ]
    themes = [THEMES[i % len(THEMES)] for i in range(CLUSTERS)]
    # أرضية كل منطقة بلون مختلف — من فوق المناطق تبان مختلفة
    zone_ground = []
    for i, (cx, cz, ry) in enumerate(centers):
        th = themes[i]
        zone_ground.append({
            'id': 'ground_zone_%d_%s' % (i, th['name']),
            'material': th['ground'],
            'size': [th['gsize'][0], 0.2, th['gsize'][1]],
            'position': [round(cx, 2), 0.0, round(cz, 2)]
        })

    new_b = []
    used = 0
    for ci, (cx, cz, ry) in enumerate(centers):
        for r in range(ROWS):
            for c in range(COLS):
                if used >= len(houses):
                    break
                lz = (c - (COLS - 1) / 2) * COL_P          # الطول على محيط التجمع
                lx = ((ROWS - 1) / 2 - r) * ROW_P          # الصفوف من الساحة للبره
                dx, dz = rot(lx, lz, ry)
                x, z = cx + dx, cz + dz
                b = houses[used]
                w, h, d = b['size']
                w2, d2 = min(w, HOUSE_W), min(d, HOUSE_D)
                if not plan.fits(x, z, w2, d2, ry, pad=0.9):
                    print('   !! تجمع %d: مكان مش فاضي (بيت %s)' % (ci, b.get('id')))
                    continue
                plan.add(x, z, w2, d2, ry, 'house')
                th = themes[ci]
                if arena:
                    h = min(h, 4.2)
                nb = box(x, z, w2, d2, ry, h, th['bmat'])
                nb['zone'] = th['name']
                nb['id'] = b.get('id', 'town_b_%03d' % used)
                nb['floors'] = b.get('floors', 1)
                nb['roof'] = True
                nb['enterable'] = True
                nb['cluster'] = ci
                new_b.append(nb)
                used += 1

    # ---------- ٣) محلات على وش الساحة ----------
    rest = facades[:] + houses[used:]      # أي بيت مالقيش مكان في تجمع بيتحط في الحلقة
    leftover = []
    shops = min(len(rest), 0 if arena else (8 if not mini else 6))
    for i in range(shops):
        b = rest[i]
        w, h, d = b['size']
        w2, d2 = (min(w, HOUSE_W), min(d, HOUSE_D)) if arena else (min(w, 13), min(d, 9.5))
        for attempt in range(3):
            a = math.radians(-90 + i * (360 / max(1, shops)) + attempt * 11)
            r = (PLAZA[0] / 2) + 9 + attempt * 3
            x, z = math.cos(a) * r, math.sin(a) * r
            ry = math.degrees(a) + 90
            if plan.fits(x, z, w2, d2, ry, pad=1.0):
                break
        if not plan.fits(x, z, w2, d2, ry, pad=1.0):
            leftover.append(b)
            continue
        plan.add(x, z, w2, d2, ry, 'shop')
        nb = box(x, z, w2, d2, ry, h, b.get('material', 'concrete'))
        nb['id'] = b.get('id', 'shop_%03d' % i)
        nb['floors'] = b.get('floors', 1)
        nb['roof'] = True
        if arena:
            nb['enterable'] = True
            nb['zone'] = 'arena_plaza'
        new_b.append(nb)
    rest = rest[shops:] + leftover

    # ---------- ٤) حلقة بنايات حوالين البلدة ----------
    rings = ([] if arena else ([60, 68] if mini else [112, 128, 143]))
    ri = 0
    for r in rings:
        n = max(4, int(round(2 * math.pi * r / 15.5)))
        for k in range(n):
            if ri >= len(rest):
                break
            a = math.radians(k * 360 / n + (7 if r != rings[0] else 0))
            x, z = math.cos(a) * r, math.sin(a) * r
            ry = math.degrees(a) + 90
            b = rest[ri]
            w, h, d = b['size']
            w2, d2 = min(w, 15), min(d, 11)
            if not plan.fits(x, z, w2, d2, ry, pad=1.0, outside_ok=(r > TOWN_R)):
                continue
            plan.add(x, z, w2, d2, ry, 'ring')
            nb = box(x, z, w2, d2, ry, h, b.get('material', 'concrete'))
            nb['id'] = b.get('id', 'ring_%03d' % ri)
            nb['floors'] = b.get('floors', 1)
            nb['roof'] = True
            new_b.append(nb)
            ri += 1

    # ---------- ٤ب) شريط مباني ملزوق في السور (اتشال — ٢٧ مبنى بس) ----------
    if False:
        edge_slots = []
        step = 11.0
        span = HALF - 9
        for side in range(4):
            n = int((2 * span) // step)
            for k in range(n + 1):
                t = -span + k * step
                if side == 0:   edge_slots.append((t, HALF - 6.5, 0))
                elif side == 1: edge_slots.append((t, -HALF + 6.5, 0))
                elif side == 2: edge_slots.append((-HALF + 6.5, t, 90))
                else:           edge_slots.append((HALF - 6.5, t, 90))
        rnd.shuffle(edge_slots)
        for (x, z, ry) in edge_slots:
            if ri >= len(rest):
                break
            b = rest[ri]
            w, h, d = b['size']
            w2, d2 = min(w, 10), min(d, 8)
            if not plan.fits(x, z, w2, d2, ry, pad=0.5):
                continue
            plan.add(x, z, w2, d2, ry, 'edge')
            nb = box(x, z, w2, d2, ry, h, themes[0]['bmat'] if not mini else 'concrete')
            nb['id'] = b.get('id', 'edge_%03d' % ri)
            nb['floors'] = b.get('floors', 1)
            nb['roof'] = True
            nb['zone'] = 'arena_edge'
            new_b.append(nb)
            ri += 1

    # ---------- ٥) أي مبنى فاضل: أي فجوة فاضية (العدد ما ينقصش) ----------
    for b in ([] if arena else rest[ri:]):
        w, h, d = b['size']
        w2, d2 = (min(w, 11), min(d, 8.5)) if arena else (min(w, 14), min(d, 10))
        done = False
        for _ in range(3000 if arena else 900):
            a = rnd.uniform(0, 2 * math.pi)
            r = rnd.uniform(PLAZA[0] / 2 + 6, TOWN_R + 10)
            x, z = math.cos(a) * r, math.sin(a) * r
            ry = math.degrees(a) + 90 + rnd.choice([0, 90])
            if plan.fits(x, z, w2, d2, ry, pad=(0.5 if arena else 0.8), outside_ok=False):
                plan.add(x, z, w2, d2, ry, 'out')
                nb = box(x, z, w2, d2, ry, h, b.get('material', 'concrete'))
                nb['id'] = b.get('id', 'out_%03d' % ri)
                nb['floors'] = b.get('floors', 1)
                nb['roof'] = True
                new_b.append(nb)
                done = True
                break
        if not done:
            print('   !! مبنى مالقيش مكان:', b.get('id'), b['size'])

    if arena:
        # ---------- البيت الكبير في نص الساحة (مستشفى/مصنع بطرق جوّه) ----------
        cb = box(0, 0, 26, 20, 0, 6.6, 'concrete')
        cb['id'] = 'arena_big_house'
        cb['enterable'] = True
        cb['floors'] = 2
        cb['roof'] = True
        cb['zone'] = 'arena_big'
        plan.add(0, 0, 26, 20, 0, 'big')
        new_b.append(cb)
        # بيتين على الأقطار — يقفلوا الفجوة بين التجمعات (الإجمالي ٢٧)
        diag_pool = (houses[used:] + rest)[:3]
        for k2, (dx2, dz2) in enumerate(((-27.0, 27.0), (27.0, -27.0), (-27.0, -27.0))):
            if k2 >= len(diag_pool):
                break
            b2 = diag_pool[k2]
            w2, h2, d2 = b2['size']
            w2, d2 = min(w2, HOUSE_W), min(d2, HOUSE_D)
            h2 = max(min(h2, 4.2), 3.4)
            ry2 = 45 if dx2 > 0 else 45
            if plan.fits(dx2, dz2, w2, d2, ry2, pad=0.9):
                plan.add(dx2, dz2, w2, d2, ry2, 'diag')
                nb2 = box(dx2, dz2, w2, d2, ry2, h2, themes[1]['bmat'])
                nb2['id'] = b2.get('id', 'diag_%d' % k2)
                nb2['floors'] = b2.get('floors', 1)
                nb2['roof'] = True
                nb2['enterable'] = True
                nb2['zone'] = 'arena_plaza'
                nb2['cluster'] = -1
                new_b.append(nb2)
            else:
                print('   !! بيت قطري مالقيش مكان', k2)
        # حشو الساحة حوالين البيت الكبير: غطا كثيف (صناديق/عربيات/حيطان قصيرة)
        fill = []
        for k in range(64):
            a = rnd.uniform(0, 6.28)
            rr = rnd.uniform(14.0, 27)
            x, z = math.cos(a) * rr, math.sin(a) * rr
            kind = rnd.random()
            if kind < 0.22:        # حيطة قصيرة
                w2, d2, h2, typ = rnd.uniform(3.4, 5.2), 0.45, rnd.choice([1.6, 2.0, 2.4]), 'concrete'
            elif kind < 0.38:      # عربية محروقة
                w2, d2, h2, typ = 4.3, 1.9, 1.45, 'crate'
            elif kind < 0.55:      # كوم رمل
                w2, d2, h2, typ = rnd.uniform(2.6, 3.8), rnd.uniform(2.0, 2.8), 0.75, 'sandbag'
            else:
                w2, d2, h2, typ = rnd.choice([2.2, 3.0, 3.8, 4.6]), rnd.choice([1.0, 1.4, 1.8]), rnd.choice([0.9, 1.2, 1.6, 2.2]), rnd.choice(['sandbag', 'crate', 'concrete', 'barrel', 'stone'])
            fill.append((x, z, w2, d2, math.degrees(a) + 90, h2, typ))
        j['_arena_fill'] = fill

    if arena:
        # علي (٥:٢٣): ٢٧ مبنى بس — نسيب اللي بيدخله اللاعب (البيت الكبير + بيوت التجمعات)
        # ونشيل المحلات/الحلقة/الشريط الملزوق في السور. الغطا والحيطان والنخل زي ما هم.
        new_b = [b for b in new_b if b.get('enterable')]
        # أدوار مختلفة: ١٠ دور واحد، ٦ دورين، ٣ تلات أدوار (+ البيت الكبير دورين = ٧ دورين)
        smalls = [b for b in new_b if b.get('id') != 'arena_big_house']
        smalls.sort(key=lambda b: (round(math.hypot(b['position'][0], b['position'][2]), 1),
                                   round(b['position'][0], 1), round(b['position'][2], 1)))
        for i, b in enumerate(smalls):
            fh = 3.6 if i < 10 else (6.9 if i < 16 else 10.2)
            b['size'][1] = fh
            b['floors'] = 1 if fh < 5 else (2 if fh < 9 else 3)
        for b in new_b:
            if b.get('id') == 'arena_big_house':
                b['size'][1] = 6.9
                b['floors'] = 2
        # ألوان مختلفة: طوب أحمر / طوب رملي / أبيض مطلي / حجر رمادي / خرسانة / رمل
        PAL_MAT = ['brick', 'mud_brick', 'sand', 'white', 'stone', 'concrete', 'brick', 'white']
        for i, b in enumerate(new_b):
            b['material'] = PAL_MAT[i % len(PAL_MAT)]
        # سور صغير حوالين بيتين — شكل مختلف من فوق
        gaps = []
        for b in new_b:
            best = 99
            for c in new_b:
                if c is b:
                    continue
                best = min(best, math.hypot(c['position'][0] - b['position'][0], c['position'][2] - b['position'][2]))
            gaps.append((best, b))
        gaps.sort(key=lambda t: -t[0])
        for _, b in gaps[:2]:
            if b['size'][1] <= 4.5:
                b['yard'] = True

    new_b.sort(key=lambda b: (0 if b.get('enterable') else 1,
                              math.hypot(b['position'][0], b['position'][2])))
    j['buildings'] = new_b
    if zone_ground:
        j['ground'] = list(j['ground']) + zone_ground

    # ---------- ٦) الحيطان ----------
    src_walls = j['walls']
    walls = []

    def W(x, z, w, d, ry, h, material, pad=0.3, outside_ok=False):
        if len(walls) >= len(src_walls):
            return False
        if not plan.fits(x, z, w, d, ry, pad=pad, outside_ok=outside_ok):
            return False
        plan.add(x, z, w, d, ry, 'wall')
        o = box(x, z, w, d, ry, h, material)
        o['id'] = 'perim_%03d' % (len(walls) + 1)
        walls.append(o)
        return True

    # أ) سور حوالين كل تجمع + بوابة ناحية الساحة
    hw = (ROWS - 1) / 2 * ROW_P + HOUSE_D / 2 + 2.0      # نص العمق (ناحية البره)
    hd = (COLS - 1) / 2 * COL_P + HOUSE_W / 2 + 2.0      # نص العرض (على المحيط)
    for ci2, (cx, cz, ry) in enumerate(centers):
        wm = themes[ci2]['wall']
        dx, dz = rot(-hw, 0, ry)
        W(cx + dx, cz + dz, 0.45, 2 * hd, ry, 3.0, wm)                   # خلفي (بره)
        for sgn in (-1, 1):
            dx, dz = rot(0, sgn * hd, ry)
            W(cx + dx, cz + dz, 2 * hw, 0.45, ry, 3.0, wm)               # جانبي
        for sgn in (-1, 1):                                              # قدّام (ناحية الساحة): بوابة ٦م
            seg = hd - 3.2
            dx, dz = rot(hw, sgn * (3.2 + seg / 2), ry)
            W(cx + dx, cz + dz, 0.45, seg, ry, 3.0, wm)

    # ب) سور البلدة بحلقات + بوابات
    ring_r = TOWN_R - 2
    seg_n = 20 if arena else (24 if not mini else 14)
    for k in range(seg_n):
        deg = k * 360 / seg_n
        if min(abs(((deg - g + 180) % 360) - 180) for g in (0, 90, 180, 270)) < 9:
            continue                                   # بوابة
        a = math.radians(deg)
        x, z = math.cos(a) * ring_r, math.sin(a) * ring_r
        W(x, z, 2 * math.pi * ring_r / seg_n - 2.4, 0.55, deg + 90, 3.4, 'mud_brick')

    # ج) حوائط حواصل/حارات جوه البلدة
    for k in range(14 if not mini else 8):
        a = math.radians(k * (360 / (14 if not mini else 8)) + 13)
        r = rnd.uniform(PLAZA[0] / 2 + 8, CR - 22)
        x, z = math.cos(a) * r, math.sin(a) * r
        W(x, z, rnd.uniform(6, 10), 0.4, math.degrees(a) + 90, 2.6, 'mud_brick')

    # د) جبل الصخور اللي بيقفل الأفق — بره حدود اللعب (شكل + حائط)
    k = 0
    while len(walls) < len(src_walls) and k < 4000:
        k += 1
        deg = k * 5.3
        a = math.radians(deg)
        r = HALF + rnd.uniform(6, 26)
        x, z = math.cos(a) * r, math.sin(a) * r
        W(x, z, rnd.uniform(20, 38), rnd.uniform(7, 14), deg + 90 + rnd.uniform(-8, 8),
          rnd.uniform(9, 17), 'rock', pad=0.5, outside_ok=True)
    # هـ) لو لسه ناقص: حوائط ساحة قصيرة
    k = 0
    while len(walls) < len(src_walls) and k < 800:
        k += 1
        a = rnd.uniform(0, 6.28)
        r = rnd.uniform(PLAZA[0] / 2 + 2, PLAZA[0] / 2 + 12)
        x, z = math.cos(a) * r, math.sin(a) * r
        W(x, z, rnd.uniform(4, 7), 0.35, math.degrees(a), 1.2, 'mud_brick')
    if len(walls) < len(src_walls):
        print('   !! حيطان ناقصة:', len(src_walls) - len(walls))
    j['walls'] = walls

    # ---------- ٧) الغطا ----------
    src_cover = j['cover']
    cover = []

    def COV(x, z, w, d, ry, h, typ):
        if len(cover) >= len(src_cover):
            return False
        if not plan.fits(x, z, w, d, ry, pad=0.45):
            return False
        plan.add(x, z, w, d, ry, 'cover')
        o = box(x, z, w, d, ry, h, 'concrete')
        o['id'] = src_cover[len(cover) % len(src_cover)].get('id', 'lane_cover_%03d' % (len(cover) + 1))
        o['type'] = typ
        cover.append(o)
        return True

    types = ['sandbag', 'crate', 'concrete', 'barrel', 'stone']
    # في الحارات بين البيوت جوه كل تجمع
    for ci3, (cx, cz, ry) in enumerate(centers):
        pal = themes[ci3]['cov']
        for r in range(ROWS):
            lz = ((ROWS - 1) / 2 - r) * ROW_P
            for c in range(COLS + 1):
                lx = (c - COLS / 2) * COL_P
                dx, dz = rot(lx, lz, ry)
                x, z = cx + dx + rnd.uniform(-1, 1), cz + dz + rnd.uniform(-1, 1)
                if themes[ci3]['name'] == 'quarry':      # صخور كبيرة = غطا طبيعي
                    w, d, h = rnd.uniform(2.6, 4.6), rnd.uniform(2.0, 3.6), rnd.uniform(1.8, 3.4)
                elif themes[ci3]['name'] == 'factory':   # حاويات وبراميل
                    w, d, h = rnd.choice([2.4, 3.2, 4.0]), rnd.choice([0.9, 1.1, 1.3]), rnd.choice([1.1, 1.5, 2.2])
                else:
                    w, d, h = rnd.choice([1.5, 2.2, 3.0]), rnd.choice([0.8, 1.0, 1.4]), rnd.choice([0.9, 1.1, 1.4])
                COV(x, z, w, d, ry, h, rnd.choice(pal))
    # حشو نص الساحة (غطا كثيف حوالين البيت الكبير)
    for (x, z, w2, d2, ry2, h2, typ2) in (j.get('_arena_fill') or []):
        COV(x, z, w2, d2, ry2, h2, typ2)
    # صخور جوّه منطقة المحجر (شكل جبل) + حاويات حوّل المصنع
    for ci4, (cx, cz, ry) in enumerate(centers):
        nm = themes[ci4]['name']
        if nm not in ('quarry', 'factory', 'farm'):
            continue
        for k2 in range(26):
            a = rnd.uniform(0, 6.28)
            r = rnd.uniform(16, 40)
            x, z = cx + math.cos(a) * r, cz + math.sin(a) * r
            if nm == 'quarry':
                COV(x, z, rnd.uniform(2.2, 5.0), rnd.uniform(1.8, 4.0), math.degrees(a), rnd.uniform(1.6, 3.6), 'stone')
            elif nm == 'factory':
                COV(x, z, rnd.choice([2.4, 3.0, 3.6]), rnd.choice([0.9, 1.2]), math.degrees(a), rnd.choice([1.0, 1.4, 2.0]), rnd.choice(['barrel', 'crate']))
            else:                                  # مزارع: حزم قش/صناديق
                COV(x, z, rnd.uniform(1.4, 2.2), rnd.uniform(1.2, 1.8), math.degrees(a), rnd.uniform(0.8, 1.2), 'crate')
    # على الساحة وحواليها والشوارع
    k = 0
    while len(cover) < len(src_cover) and k < 6000:
        k += 1
        a = rnd.uniform(0, 6.28)
        r = rnd.uniform(4, TOWN_R + 4)
        x, z = math.cos(a) * r, math.sin(a) * r
        w, d, h = rnd.choice([1.4, 1.8, 2.4, 3.2]), rnd.choice([0.8, 1.0, 1.2]), rnd.choice([0.9, 1.1, 1.5])
        COV(x, z, w, d, math.degrees(a), h, rnd.choice(types))
    if len(cover) < len(src_cover):
        print('   !! غطا ناقص:', len(src_cover) - len(cover))
    j['cover'] = cover

    # ---------- ٨) النخل ----------
    src_trees = j['trees']
    trees = []
    groves = []
    for k in range(CLUSTERS):
        a = math.radians(90 + (k + 0.5) * (360 / CLUSTERS))
        groves.append((math.cos(a) * (CR + 16), math.sin(a) * (CR + 16)))

    def TR(x, z):
        if len(trees) >= len(src_trees):
            return False
        if not plan.fits(x, z, 1.2, 1.2, 0, pad=0.55):
            return False
        plan.add(x, z, 1.2, 1.2, 0, 'tree')
        t = json.loads(json.dumps(src_trees[len(trees) % len(src_trees)]))
        t['id'] = 'palm_%03d' % (len(trees) + 1)
        t['position'] = [round(x, 2), 0, round(z, 2)]
        trees.append(t)
        return True

    k = 0
    while len(trees) < len(src_trees) and k < 20000:
        k += 1
        if k % 4 == 1 and groves:
            gx, gz = groves[k % len(groves)]
            TR(gx + rnd.uniform(-10, 10), gz + rnd.uniform(-10, 10))
        elif k % 5 == 0:
            a = rnd.uniform(0, 6.28)
            r = rnd.uniform(5, PLAZA[0] / 2 + 4)
            TR(math.cos(a) * r, math.sin(a) * r)
        else:
            a = rnd.uniform(0, 6.28)
            r = rnd.uniform(PLAZA[0] / 2 + 4, TOWN_R + 8)
            TR(math.cos(a) * r, math.sin(a) * r)
    if len(trees) < len(src_trees):
        print('   !! نخل ناقص:', len(src_trees) - len(trees))
    j['trees'] = trees

    # ---------- ٩) اللوت ----------
    src_loot = j['loot_points']
    loot = []

    def LO(x, z, tier=None, inside=False):
        if len(loot) >= len(src_loot):
            return False
        if not inside and not plan.fits(x, z, 1.0, 1.0, 0, pad=0.35):
            return False
        if not inside:
            plan.add(x, z, 1.0, 1.0, 0, 'loot')
        o = json.loads(json.dumps(src_loot[len(loot) % len(src_loot)]))
        o['id'] = 'loot_%03d' % (len(loot) + 1)
        o['position'] = [round(x, 2), 0, round(z, 2)]
        o['tier'] = tier or ('rare' if len(loot) % 9 == 8 else 'common')
        loot.append(o)
        return True

    for b in j['buildings']:                 # جوه كل بيت يدخله اللاعب
        if not b.get('enterable'):
            continue
        LO(b['position'][0] + rnd.uniform(-1.5, 1.5), b['position'][2] + rnd.uniform(-1.5, 1.5), inside=True)
    k = 0
    while len(loot) < len(src_loot) and k < 6000:
        k += 1
        a = rnd.uniform(0, 6.28)
        r = rnd.uniform(3, TOWN_R + 6)
        LO(math.cos(a) * r, math.sin(a) * r)
    if len(loot) < len(src_loot):
        print('   !! لوت ناقص:', len(src_loot) - len(loot))
    j['loot_points'] = loot

    # ---------- ١٠) السبونات ----------
    def spawn_grid(cx, cz, n, face):
        out, k = [], 0
        for r in range(3):
            for c in range(3):
                if k >= n:
                    break
                out.append({'id': 'spawn_%d' % k,
                            'position': [round(cx + (c - 1) * 4.5, 2), 0, round(cz + (r - 1) * 4.5, 2)],
                            'rotation_y': face})
                k += 1
        return out

    if mini:
        j['spawns']['team_a'] = spawn_grid(-HALF + 10, 0, 6, 90)
        j['spawns']['team_b'] = spawn_grid(HALF - 10, 0, 6, 270)
    else:
        j['spawns']['team_a'] = spawn_grid(-HALF + 14, -HALF + 14, 8, 45)
        j['spawns']['team_b'] = spawn_grid(HALF - 14, HALF - 14, 8, 225)
    dz = []
    for k in range(4 if mini else 8):
        if k < CLUSTERS:
            cx, cz, _ = centers[k]
        else:
            a = math.radians(k * 45)
            cx, cz = math.cos(a) * 16, math.sin(a) * 16
        dz.append({'id': 'drop_%d' % k, 'position': [round(cx, 1), 320, round(cz, 1)], 'radius_m': 24})
    j['spawns']['solo_drop_zones'] = dz

    # ---------- ١١) العربيات والمسارات ----------
    if mini:
        j['vehicle_spawns'] = []
    else:
        vs = []
        for k in range(len(j['vehicle_spawns'])):
            a = math.radians(k * (360 / max(1, len(j['vehicle_spawns']))) + 12)
            r = TOWN_R - 8
            vs.append({'id': 'veh_%d' % k,
                       'type': 'buggy' if k % 3 == 2 else 'pickup',
                       'position': [round(math.cos(a) * r, 1), 0, round(math.sin(a) * r, 1)],
                       'rotation_y': round(math.degrees(a) + 90, 1)})
        j['vehicle_spawns'] = vs

    routes = []
    rr = CR + 22
    pts = [[round(math.cos(math.radians(a)) * rr, 1), round(math.sin(math.radians(a)) * rr, 1)]
           for a in range(0, 360, 45)]
    pts.append(pts[0])
    routes.append({'id': 'route_ring', 'name_ar': 'الطريق الدائري', 'name_en': 'Ring Road', 'points': pts})
    routes.append({'id': 'route_market', 'name_ar': 'شارع السوق', 'name_en': 'Market Street',
                   'points': [[-TOWN_R, 0], [TOWN_R, 0]]})
    j['routes'] = routes

    # ---------- ١٢) المناطق ----------
    areas = [{'id': 'zone_market', 'name_ar': 'ساحة السوق', 'name_en': 'Market Square', 'kind': 'zone',
              'center': [0, 0], 'size': [PLAZA[0] + 8, PLAZA[1] + 8]}]
    # اسم كل منطقة على طابعها (نفس ترتيب THEMES) — المينيماب بيقرا الأسماء دي
    ZNAMES = ([('المصنع', 'Factory'), ('المدينة', 'Old Town'),
               ('المزارع', 'Farms'), ('المحجر', 'Quarry')] if arena else
              [('المصنع', 'Factory'), ('المدينة', 'Old Town'), ('المزارع', 'Farms'),
               ('المحجر', 'Quarry'), ('الحارة', 'Village')])
    for k, (cx, cz, _) in enumerate(centers):
        na, ne = ZNAMES[k % len(ZNAMES)]
        th = themes[k]
        areas.append({'id': 'zone_q%d_%s' % (k, th['name']), 'name_ar': na, 'name_en': ne, 'kind': 'zone',
                      'center': [round(cx, 1), round(cz, 1)],
                      'size': [th['gsize'][0] + 8, th['gsize'][1] + 8]})
    if not arena:
        areas.append({'id': 'zone_ridge', 'name_ar': 'جبل الوادي', 'name_en': 'Valley Ridge', 'kind': 'zone',
                      'center': [0, round((HALF + 14) * 0.85, 1)], 'size': [round(HALF * 1.5, 1), 34]})
    else:
        # الساحة: مفيش "ساحة السوق" في النص، والبيت الكبير له اسمه على مكانه
        areas = [a for a in areas if a['id'] != 'zone_market']
        areas.append({'id': 'zone_big_house', 'name_ar': 'البيت الكبير', 'name_en': 'Big House',
                      'kind': 'zone', 'center': [0, 0], 'size': [30, 24]})
    j['areas'] = areas

    # ---------- ١٣) الأرض والحدود ----------
    ground = [{'id': 'ground_main', 'position': [0, 0, 0], 'size': [900, 0.4, 900], 'rotation_y': 0,
               'type': 'ground', 'material': 'sand'},
              {'id': 'ground_plaza', 'position': [0, 0, 0], 'size': [PLAZA[0], 0.4, PLAZA[1]], 'rotation_y': 0,
               'type': 'ground', 'material': 'paving'}]
    # أرض كل منطقة بمادتها — من فوق المناطق بتبان مختلفة (مدينة/مصنع/مزارع/صخور)
    for k, (cx, cz, ry) in enumerate(centers):
        th = themes[k]
        ground.append({'id': 'ground_q%d_%s' % (k, th['name']), 'position': [round(cx, 1), 0, round(cz, 1)],
                       'size': [th['gsize'][0], 0.4, th['gsize'][1]], 'rotation_y': round(ry, 1),
                       'type': 'ground', 'material': th['ground']})
    # طريق دائري بين المناطق: ٤ شرايح مش مربع كبير (عشان ألوان المناطق تبان)
    rr = (HALF - 5) if arena else (CR + 24)
    for k in range(4):
        a = k * 90
        rad = math.radians(a)
        cx2, cz2 = math.cos(rad) * rr, math.sin(rad) * rr
        ground.append({'id': 'ground_road_%d' % k, 'position': [round(cx2, 1), 0, round(cz2, 1)],
                       'size': [2 * rr + 9, 0.4, 9], 'rotation_y': round(a, 1),
                       'type': 'ground', 'material': 'dirt_road'})
    if arena:
        # بقع أرض بألوان مختلفة (مش رمل واحد) + مسارات ترابية بين المباني
        rndg = random.Random(4242)
        GMATS = ['dirt_road', 'stone', 'rock', 'sand', 'paving', 'concrete']
        for i in range(22):
            sw = round(rndg.uniform(9, 19), 1)
            sd = round(rndg.uniform(8, 17), 1)
            lim = HALF - max(sw, sd) / 2 - 2.5
            px = rndg.uniform(-lim, lim)
            pz = rndg.uniform(-lim, lim)
            ground.append({'id': 'ground_patch_%02d' % i, 'material': GMATS[i % len(GMATS)],
                           'size': [sw, 0.4, sd],
                           'position': [round(px, 1), round(0.022 + i * 0.003, 3), round(pz, 1)],
                           'rotation_y': round(rndg.uniform(0, 90), 1), 'type': 'ground'})
        for i, (cx, cz, _) in enumerate(centers):
            L = math.hypot(cx, cz)
            ang = math.degrees(math.atan2(cz, cx))
            ground.append({'id': 'ground_path_c%d' % i, 'material': 'dirt_road',
                           'size': [round(L, 1), 0.4, 3.4],
                           'position': [round(cx / 2, 1), 0.02, round(cz / 2, 1)],
                           'rotation_y': round(ang, 1), 'type': 'ground'})
        ground.append({'id': 'ground_path_plaza', 'material': 'stone',
                       'size': [30, 0.4, 3.0], 'position': [0, 0.021, 14], 'rotation_y': 0, 'type': 'ground'})
        ground.append({'id': 'ground_path_plaza2', 'material': 'stone',
                       'size': [30, 0.4, 3.0], 'position': [0, 0.021, -14], 'rotation_y': 0, 'type': 'ground'})
        # حدود صلبة: سور صخري عالي حوالين الساحة — اللاعب مش بيطلع برّه
        pwr = []
        for (px, pz, pw2, pd2, pry) in [(0, HALF - 1.2, 2 * HALF, 1.6, 0), (0, -HALF + 1.2, 2 * HALF, 1.6, 0),
                                        (HALF - 1.2, 0, 1.6, 2 * HALF, 0), (-HALF + 1.2, 0, 1.6, 2 * HALF, 0)]:
            o = box(px, pz, pw2, pd2, pry, 9.0, 'rock')
            o['id'] = 'arena_wall_%d' % len(pwr)
            pwr.append(o)
        j['walls'] = list(j['walls']) + pwr
        ground[0]['size'] = [2 * HALF, 0.4, 2 * HALF]
    j['ground'] = ground
    j['bounds'] = {'size_m': [2 * HALF, 2 * HALF], 'min': [-HALF, -HALF], 'max': [HALF, HALF],
                   'hard_wall': True, 'ceiling_m': 120}
    j['safe_zones'] = [
        {'id': 'safe_map_edge', 'type': 'safe', 'center': [0, 0], 'radius_m': HALF - 2},
        {'id': 'safe_spawn_a', 'type': 'safe',
         'center': j['spawns']['team_a'][0]['position'][:1] + [j['spawns']['team_a'][0]['position'][2]],
         'radius_m': 20},
        {'id': 'safe_spawn_b', 'type': 'safe',
         'center': j['spawns']['team_b'][0]['position'][:1] + [j['spawns']['team_b'][0]['position'][2]],
         'radius_m': 20}]
    j['control_flags'] = []

    # ---------- ١٤) الميتا ----------
    j['meta']['version'] = '3.0'
    j['meta']['fixed_size'] = True
    j['meta']['town_radius_m'] = TOWN_R
    j['meta']['clusters'] = CLUSTERS
    j['meta']['enterable_houses'] = sum(1 for b in j['buildings'] if b.get('enterable'))
    j['meta']['description_ar'] = (
        '%s: %s مبنى بس، متجمّعين في %s تجمع قريبين من بعض، شوارع ٣-٦ متر جوه التجمع '
        'و١٥-٢٥ متر بينهم، وحواليهم حلقة بنايات ومحلات على الساحة، وجبل صخور بيقفل الأفق. '
        'المساحة %s في %s متر ثابتة.' % (j['meta'].get('name_ar', ''),
                                          ad(sum(1 for b in j['buildings'] if b.get('enterable'))),
                                          ad(CLUSTERS), ad(2 * HALF), ad(2 * HALF)))
    j['notes'] = [
        '%s مبنى، كلهم بيدخلهم اللاعب، متجمّعين في %s تجمع والحارة بين البيوت ٤-٨ متر.' % (
            ad(sum(1 for b in j['buildings'] if b.get('enterable'))), ad(CLUSTERS)),
        'كل بيت في التجمعات ليه باب بيفتح، سلم للسطح، وشبابيك فتحات حقيقية.',
        'الساحة في النص: محلات وغطا ونخل، وشوارع بتوصل للتجمعات.',
        'حلقة بنايات حوالين البلدة + جبل صخور بره الحدود بيقفل الأفق — مفيش صحرا فاضية.',
        'الحجم ثابت %s في %s متر، مش بيتصغّر مع عدد اللاعبين.' % (ad(2 * HALF), ad(2 * HALF)),
    ]
    return j


# ============================================================ فحص
def check(j, name, verbose=True):
    bad, tight = [], 0
    half = j['bounds']['max'][0]
    ids = {}
    for k in ('buildings', 'walls', 'cover'):
        for o in j[k]:
            i = o.get('id')
            ids[i] = ids.get(i, 0) + 1
            if k == 'walls' and o.get('material') == 'rock':
                continue
            ex, ez = aabb(o['size'][0], o['size'][2], o.get('rotation_y', 0))
            if abs(o['position'][0]) + ex > half + 2 or abs(o['position'][2]) + ez > half + 2:
                bad.append('خارج الحدود %s %s' % (k, i))
    B = j['buildings']
    for i in range(len(B)):
        a = B[i]
        for k in range(i + 1, len(B)):
            b = B[k]
            if obb_overlap(a['position'][0], a['position'][2], a['size'][0], a['size'][2], a.get('rotation_y', 0),
                           b['position'][0], b['position'][2], b['size'][0], b['size'][2], b.get('rotation_y', 0)):
                bad.append('تداخل %s / %s' % (a.get('id'), b.get('id')))
    for b in B:
        if not b.get('enterable'):
            continue
        best = 0
        for ang in (0, 90, 180, 270):
            hwv = b['size'][2] / 2 if ang in (0, 180) else b['size'][0] / 2
            ry = b.get('rotation_y', 0) + ang
            ux, uz = math.sin(math.radians(ry)), math.cos(math.radians(ry))
            free = 0
            for t in range(1, 18):
                px, pz = b['position'][0] + ux * (hwv + t * 0.5), b['position'][2] + uz * (hwv + t * 0.5)
                hit = any(obb_overlap(px, pz, 1.0, 1.0, 0, o['position'][0], o['position'][2],
                                      o['size'][0], o['size'][2], o.get('rotation_y', 0))
                          for o in B if o is not b)
                if hit:
                    break
                free = t * 0.5
            best = max(best, free)
        if best < 3.0:
            tight += 1
    ent = sum(1 for b in B if b.get('enterable'))
    dup = [i for i, c in ids.items() if c > 1]
    if verbose:
        print('%-24s مباني %3d (%2d يدخل) حيطان %3d غطا %3d نخل %3d لوت %3d | مشاكل %d | مداخل ضيقة %d%s'
              % (name, len(B), ent, len(j['walls']), len(j['cover']), len(j['trees']),
                 len(j['loot_points']), len(bad), tight, (' — ' + '; '.join(bad[:3])) if bad else ''))
        if dup:
            print('   !! ids مكررة:', dup[:5])
    return len(bad) + tight


def main():
    src = json.load(open(os.path.join(MAPS, 'map_classic_falcon.json'), encoding='utf-8'))
    src_b = json.load(open(os.path.join(MAPS, 'map_classic_falcon_b.json'), encoding='utf-8'))
    src_mini = json.load(open(os.path.join(MAPS, 'map_arena_yard.json'), encoding='utf-8'))
    print('الأصل: مباني %d حيطان %d غطا %d نخل %d لوت %d' %
          (len(src['buildings']), len(src['walls']), len(src['cover']), len(src['trees']), len(src['loot_points'])))

    out = {'map_classic_falcon': build_town(src, 20261207, 'classic'),
           'map_classic_falcon_b': build_town(src_b, 77021, 'classic'),
           'map_mini_yard': build_town(src_mini, 5150, 'mini'),
           'map_arena_saqr': build_town(src, 90210, 'arena')}
    a = out['map_arena_saqr']
    a['meta']['map_id'] = 'map_arena_saqr'
    a['meta']['mode_id'] = 'mode_arena'
    a['meta']['name_ar'] = 'ساحة الصقر'
    a['meta']['name_en'] = 'Falcon Arena'
    a['meta']['fixed_size'] = True
    a['meta']['town_radius_m'] = 50
    a['meta']['description_ar'] = (
        'ساحة الصقر: ٢٠ مبنى بس، كلهم بيدخلهم اللاعب — ٤ تجمعات × ٤ بيوت + البيت الكبير في النص '
        '+ ٣ بيوت على الأقطار. مسافات ٦-١٢ متر بين البيت والبيت، والفراغ بينهم غطا ونخل ومسارات ترابية. '
        'كل بيت: باب واحد واضح، شبابيك تنط منها وتبص وتضرب، سلم مستقيم للسطح. الحجم ١٠٤ في ١٠٤ متر ثابت.')
    a['notes'] = [
        '٢٠ مبنى، كلهم بيدخلهم اللاعب — مفيش مباني ديكور.',
        'كل بيت: باب واحد واضح من بره، شبابيك فتحات حقيقية تنط منها وتضرب منها، سلم مستقيم للسطح.',
        'دور واحد للبيوت (٣.٤-٤.٢م) والبيت الكبير دورين — مفيش ممرات ملتوية ولا أدوار مخفية.',
        'مسافات فاضية بين المباني، والسور الصخري ٩م بيقفل الحدود.',
        'الحجم ثابت ١٠٤ في ١٠٤ متر، مش بيتصغّر مع عدد اللاعبين.']
    m = out['map_mini_yard']
    m['meta']['map_id'] = 'map_mini_yard'
    m['meta']['mode_id'] = 'mode_mini'
    m['meta']['name_ar'] = 'حوش الميدان'
    m['meta']['name_en'] = 'Maydan Yard'

    bad = 0
    for k, v in out.items():
        bad += check(v, k)
        if '--check' not in sys.argv:
            json.dump(v, open(os.path.join(MAPS, k + '.json'), 'w', encoding='utf-8'),
                      ensure_ascii=False, separators=(',', ':'))
    if '--check' not in sys.argv:
        print('اتكتبوا:', ', '.join(out.keys()))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
