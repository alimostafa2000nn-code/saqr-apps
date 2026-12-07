import json,sys,subprocess,os
def owner(sel):
    key=sel.split('.')[0] if sel.startswith('#') else ('.'+sel.split('.')[1] if sel.count('.')>1 else sel)
    if key.startswith('#'): pat='id="'+key[1:]+'"'
    else: pat=key[1:]
    try:
        out=subprocess.run(['grep','-rl','--include=*.js','--include=*.html',pat,'src','www/index.html'],capture_output=True,text=True).stdout.strip().split('\n')
    except Exception: return '?'
    out=[o for o in out if o]
    return os.path.basename(out[0]) if out else '?'
def inter(a,b):
    x=max(a['x'],b['x']); y=max(a['y'],b['y'])
    x2=min(a['x']+a['w'],b['x']+b['w']); y2=min(a['y']+a['h'],b['y']+b['h'])
    return max(0,x2-x)*max(0,y2-y)
for tag in sys.argv[1:]:
    d=json.load(open(f'/tmp/{tag}.json')); rows=d['rows']
    print(f"===== {tag} {d['vw']}x{d['vh']}  ({len(rows)} عنصر)")
    for r in sorted(rows,key=lambda r:(r['y'],r['x'])):
        print(f"{r['sel'][:34]:34s} x{r['x']:6.0f} y{r['y']:6.0f} {r['w']:5.0f}x{r['h']:<5.0f} {owner(r['sel']):18s} {r['txt'][:18]}")
    print('--- تراكبات:')
    seen=set()
    for i in range(len(rows)):
        for j in range(i+1,len(rows)):
            a,b=rows[i],rows[j]
            ar=inter(a,b)
            if ar<200: continue
            small=min(a['w']*a['h'],b['w']*b['h'])
            if ar>=0.95*small: continue  # containment
            k=tuple(sorted([a['sel'],b['sel']]))+(round(ar),)
            if k in seen: continue
            seen.add(k)
            print(f"  {a['sel'][:26]:26s} × {b['sel'][:26]:26s}  {ar:7.0f}px²  ({owner(a['sel'])} / {owner(b['sel'])})")
