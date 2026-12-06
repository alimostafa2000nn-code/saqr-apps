"""Assemble the pack: build everything, write manifest.json + README, zip it."""
import datetime
import json
import os
import zipfile

import attachments as AT
import render as R
import reticles as RT
import scopes as SC
from PIL import Image

BASE = "/downloads/meidan_saqr_optics"
SCOPE_RETICLE = {
    "scope_red_dot": "reticle_red_dot",
    "scope_holo": "reticle_holo",
    "scope_2x": "reticle_2x",
    "scope_3x": "reticle_3x",
    "scope_4x": "reticle_4x",
    "scope_6x": "reticle_6x",
    "scope_8x": "reticle_8x",
}

CONVENTIONS = {
    "scale": "1:1 real world. 1 glTF unit = 1 metre. Every model is authored in millimetres "
             "and exported in metres.",
    "up": "+Y",
    "forward": "-Z (muzzle direction)",
    "right": "+X",
    "origin": "The mounting interface of the part is at (0,0,0). Every file also carries an "
              "empty node named 'rail_mount' at (0,0,0) so the game can attach by node name. "
              "For rail-mounted parts that point is the rail top surface, centred.",
    "mount_interfaces": {
        "rail": "Picatinny top, 21.2 mm wide, surface at y=0",
        "muzzle_thread": "thread shoulder on the bore axis",
        "magwell": "magwell opening plane",
        "receiver_rear": "rear face of the receiver",
    },
    "materials": "PBR metallic-roughness with solid base colours only. No textures, no "
                 "emissive, no baked lighting, no vertex colours, no lights or cameras in "
                 "the files. Metalness is kept moderate (0.28-0.62) so parts still read "
                 "under simple mobile lighting without an environment map.",
    "naming": "lowercase english, underscores. Files, ids and material names all follow it.",
    "triangles": "triangles as counted in the exported GLB (each quad split in two).",
    "reticle": "512x512 RGBA PNG, transparent background, aim point at pixel (256,256). "
               "Latin digits only, no Arabic text.",
}


def build():
    scopes = SC.build_all(os.path.join(BASE, "scopes"))
    rets = RT.build_all(os.path.join(BASE, "reticles"))
    atts = AT.build_all(os.path.join(BASE, "attachments"))

    ret_by_id = {r["id"]: r for r in rets}
    for s in scopes:
        rid = SCOPE_RETICLE[s["id"]]
        s["reticle"] = "reticles/" + ret_by_id[rid]["file"]
        s["reticle_id"] = rid
        s["file"] = "scopes/" + s["file"]
        s["mount_interface"] = "rail"
        s["rail_mount"] = [0.0, 0.0, 0.0]
    for a in atts:
        a["file"] = "attachments/" + a["file"]
        a["rail_mount"] = [0.0, 0.0, 0.0]
    for r in rets:
        r["file"] = "reticles/" + r["file"]
        r["aim_point_px"] = [256, 256]

    manifest = {
        "pack": {
            "name": "meidan_saqr_weapon_optics",
            "version": "1.0.0",
            "generated": datetime.datetime.now().strftime("%Y-%m-%d"),
            "units": "meters",
            "game": "ميدان صقر",
        },
        "conventions": CONVENTIONS,
        "counts": {
            "scopes": len(scopes),
            "reticles": len(rets),
            "attachments": len(atts),
            "scope_triangles": sum(s["triangles"] for s in scopes),
            "attachment_triangles": sum(a["triangles"] for a in atts),
        },
        "scopes": scopes,
        "reticles": rets,
        "attachments": atts,
    }
    with open(os.path.join(BASE, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    return manifest


README = """# حزمة السكوبات والمرفقات — ميدان صقر (v1)

## اللي جوه
- `scopes/` سبع موديلات سكوب glTF/GLB: ريد دوت، هولو، ٢×، ٣×، ٤×، ٦×، ٨×.
- `reticles/` سبع صور تصويب PNG شفافة ٥١٢×٥١٢، واحدة لكل سكوب.
- `attachments/` ست مرفقات: كاتم صوت، كومبنسيتر، قبضة أمامية، قبضة مايلة، مخزن ممتد، أخمص.
- `manifest.json` بيانات كل عنصر: اسم الملف، عدد المثلثات، نقطة الربط، ومعامل التكبير للسكوبات.
- `previews/` صور معاينة للمراجعة بس، مش جزء من اللعبة.

## الاصطلاحات
- المقياس ١:١ حقيقي، الوحدة الواحدة = متر واحد.
- المحور +Y لفوق، والـ-Z لاتجاه الفوهة، والـ+X لليمين.
- أصل كل موديل هو نقطة الربط نفسها. وكمان فيه نود فاضي اسمه `rail_mount` عند (0,0,0) في كل ملف، تربط بيه من غير حسابات.
- للمرفقات اللي بتركب على الـrail: سطح الـrail عند y=0 وعرضه ٢١.٢ مم.
- المواد PBR بألوان صريحة بس: مفيش تكستشر مدمج، مفيش إضاءة محبوسة، مفيش انبعاث.

## حدود المثلثات
- كل سكوب أقل من ٨٠٠ مثلث (أكبر واحد ٧٧٦).
- كل مرفق أقل من ٤٠٠ مثلث (أكبر واحد ٣٣٦).

## ملاحظة واحدة مهمة
كاتم الصوت والكومبنسيتر مش بيركبوا على الـrail في الحقيقة، بيركبوا على سنّ الفوهة.
عشان كده نقطة الربط بتاعتهم على محور الفوهة، وموضح في المانيفست نوع الربط لكل قطعة
(`mount_interface`). القبضتين بس هما اللي على الـrail فعلاً.
"""


def overview(manifest):
    items_top = []
    for s in manifest["scopes"]:
        prims, _ = R.load_glb(os.path.join(BASE, s["file"]))
        im = R.render(prims, 760, 520, az=42, el=16)
        items_top.append((s["id"], im, "%d tris  |  zoom %gx" % (s["triangles"], s["zoom_factor"])))
    R.sheet(items_top, os.path.join(BASE, "previews", "scope_sheet.png"), cols=4,
            cell=(370, 258), title="Meidan Saqr - optics pack v1 - scopes (7)")

    items_att = []
    for a in manifest["attachments"]:
        prims, _ = R.load_glb(os.path.join(BASE, a["file"]))
        im = R.render(prims, 760, 520, az=52, el=14)
        items_att.append((a["id"], im, "%d tris  |  %s" % (a["triangles"], a["mount_interface"])))
    R.sheet(items_att, os.path.join(BASE, "previews", "attachment_sheet.png"), cols=3,
            cell=(380, 262), title="Meidan Saqr - optics pack v1 - attachments (6)")

    # reticles on a dark scene background
    tiles = []
    for r in manifest["reticles"]:
        bg = Image.new("RGBA", (300, 300), (44, 52, 40, 255))
        bg.alpha_composite(Image.open(os.path.join(BASE, r["file"])).resize((300, 300)))
        tiles.append((r["id"], bg.convert("RGB"), "zoom %gx" % r["zoom_factor"]))
    R.sheet(tiles, os.path.join(BASE, "previews", "reticle_sheet.png"), cols=4,
            cell=(300, 300), title="Meidan Saqr - optics pack v1 - reticles (512x512 RGBA)")


def zip_pack(manifest):
    path = "/downloads/meidan_saqr_optics_v1.zip"
    if os.path.exists(path):
        os.remove(path)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for root, _, files in os.walk(BASE):
            for fn in sorted(files):
                full = os.path.join(root, fn)
                rel = os.path.relpath(full, BASE)
                if rel.startswith("tools/"):
                    continue
                z.write(full, os.path.join("meidan_saqr_optics", rel))
    return path


if __name__ == "__main__":
    m = build()
    with open(os.path.join(BASE, "README.md"), "w", encoding="utf-8") as f:
        f.write(README)
    overview(m)
    z = zip_pack(m)
    print(json.dumps(m["counts"], indent=2))
    print("zip:", z, "%.1f KB" % (os.path.getsize(z) / 1024.0))
