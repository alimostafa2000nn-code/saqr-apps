import os, sys, json, subprocess
SHEM = [(235,232,222), (214,196,158), (110,112,84), (52,52,54), (52,64,92)]
OUT = [((94,100,74),(128,116,92)), ((150,132,98),(128,116,92)),
       ((110,112,114),(104,106,108)), ((56,56,58),(96,80,64))]
a, b = int(sys.argv[1]), int(sys.argv[2])
for i in range(a, b):
    sh = SHEM[i % 5]
    jk, pn = OUT[i // 5]
    cfg = {"colors": {"shemagh": list(sh), "canvas": list(jk), "denim": list(pn)},
           "litham": i % 3}
    env = dict(os.environ)
    env.update({"VAR": json.dumps(cfg), "FACE": "1", "LOD": "1.0",
                "OUT_GLB": "/downloads/maydan-characters/variants/char_%02d.glb" % (i + 1),
                "OUT_PNG": "/tmp/var_%02d.png" % (i + 1)})
    r = subprocess.run([sys.executable, "build_all.py"], env=env, capture_output=True, text=True)
    print(i + 1, "ok" if r.returncode == 0 else "FAIL", sh, jk, pn, cfg["litham"])
    if r.returncode:
        print(r.stdout[-500:], r.stderr[-500:])
