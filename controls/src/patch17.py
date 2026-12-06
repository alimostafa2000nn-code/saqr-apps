import pathlib
p = pathlib.Path('/downloads/saqr-midan-controls/src/ctl.py')
s = p.read_text()

new = '''
def ic_aim():
    e = [f'<circle cx="64" cy="64" r="30" fill="none" stroke="{OUT}" stroke-width="10"/>',
         f'<circle cx="64" cy="64" r="30" fill="none" stroke="#D3DCE1" stroke-width="5.5"/>']
    for a in (0, 90, 180, 270):
        c, sn = math.cos(math.radians(a)), math.sin(math.radians(a))
        q = [(64 + 30 * c, 64 + 30 * sn), (64 + 44 * c, 64 + 44 * sn)]
        e.append(line(q, OUT, 9)); e.append(line(q, BRASS, 5))
    e.append(circ(64, 64, 4, BRASS, 1.5))
    return "".join(e)

def ic_switch():
    e = []
    for d in ("M36,52 L86,52", "M92,76 L42,76"):
        e.append(f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="16" stroke-linecap="round"/>')
    e.append(line([(34, 52), (84, 52)], "#D3DCE1", 8)); e.append(line([(94, 76), (44, 76)], "#D3DCE1", 8))
    e.append(poly([(80, 36), (104, 52), (80, 68)], BRASS, 2.5))
    e.append(poly([(48, 60), (24, 76), (48, 92)], BRASS, 2.5))
    return "".join(e)

def ic_use():
    e = [path("M44,70 L44,38 Q44,30 52,30 Q60,30 60,38 L60,56 L60,48 Q60,42 68,42 Q76,42 76,50 L76,54 Q76,48 84,48 Q92,48 92,56 L92,76 Q92,100 68,100 L62,100 Q48,100 40,86 L30,70 Q27,62 36,62 Q42,62 44,70 Z", STEEL, 3)]
    e.append(line([(60, 62), (60, 76)], "#4C5A62", 2)); e.append(line([(76, 58), (76, 76)], "#4C5A62", 2))
    for a in (-60, -90, -120):
        c, sn = math.cos(math.radians(a)), math.sin(math.radians(a))
        e.append(line([(52 + 24 * c, 36 + 24 * sn), (52 + 34 * c, 36 + 34 * sn)], BRASS, 4))
    return "".join(e)

def ic_drop():
    e = [poly([(34, 56), (94, 56), (88, 100), (40, 100)], STEEL, 3),
         poly([(34, 56), (94, 56), (90, 46), (38, 46)], STEEL_D, 3),
         line([(50, 72), (78, 72)], "#4C5A62", 3), line([(52, 84), (76, 84)], "#4C5A62", 3)]
    e.append(line([(64, 12), (64, 34)], OUT, 11)); e.append(line([(64, 12), (64, 34)], BRASS, 6))
    e.append(poly([(50, 28), (78, 28), (64, 44)], BRASS, 2.5))
    return "".join(e)
'''

if 'def ic_aim' not in s:
    s = s.replace("\nBTN = [", new + "\nBTN = [", 1)

old_btn = '("jammer", "تشويش", ic_jam), ("heal", "علاج", ic_heal), ("map", "خريطة", ic_map)]'
new_btn = ('("jammer", "تشويش", ic_jam), ("heal", "علاج", ic_heal), ("map", "خريطة", ic_map),\n'
           '       ("aim", "تصويب", ic_aim), ("switch_weapon", "تغيير السلاح", ic_switch),\n'
           '       ("use", "استخدام", ic_use), ("drop", "إسقاط", ic_drop),\n'
           '       ("reload", "تعبئة", ic_reload), ("bag", "الحقيبة", ic_bag),\n'
           '       ("pause", "إيقاف", ic_pause), ("view", "تبديل الكاميرا", ic_view)]')
if 'ic_reload)' not in s:
    s = s.replace(old_btn, new_btn, 1)

s = s.replace('    rows = 3\n', '    rows = 6\n')
p.write_text(s)
print('aim', s.count('def ic_aim'), 'reload', s.count('ic_reload)'), 'rows6', s.count('rows = 6'))
