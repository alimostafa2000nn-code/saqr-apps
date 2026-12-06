import bpy
def strip(c):
    for o in bpy.data.collections[c].objects:
        for m in list(o.modifiers): o.modifiers.remove(m)
def exp(colname, path):
    bpy.ops.object.select_all(action='DESELECT')
    for o in bpy.data.collections[colname].objects:
        o.hide_set(False); o.hide_viewport=False; o.select_set(True)
    bpy.context.view_layer.objects.active = bpy.data.collections[colname].objects[0]
    bpy.ops.export_scene.gltf(filepath=path, use_selection=True, export_apply=True, export_materials='NONE', export_cameras=False, export_lights=False, export_yup=True, export_format='GLB')
strip("Body Male - Realistic"); strip("Head (Animation) - Realistic")
for cn in ("Body Male - Realistic","Head (Animation) - Realistic"):
    for o in bpy.data.collections[cn].objects:
        if o.parent is None: o.location = (0.0, 0.0, 0.0) if "head" not in o.name else (0.0, 0.0, 0.0)
exp('Body Male - Realistic', '/downloads/body_male_realistic.glb')
exp('Head (Animation) - Realistic', '/downloads/head_realistic.glb')
