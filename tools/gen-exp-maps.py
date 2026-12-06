import json, copy, math
src=json.load(open('www/assets/maps/map_control_fort.json'))
base=src['bounds']['max'][0]   # 210
def tile(n):
    j=copy.deepcopy(src)
    j['meta']=dict(j.get('meta',{})); j['meta']['name_ar']='exp %dx'%n
    span=base*2
    for key in ['buildings','walls','cover','trees','tall_grass','loot_points','control_flags']:
        items=[]
        for i in range(n):
            for k in range(n):
                dx=(i-(n-1)/2)*span; dz=(k-(n-1)/2)*span
                for o in src.get(key,[]):
                    c=copy.deepcopy(o)
                    c['position']=[o['position'][0]+dx, o['position'][1], o['position'][2]+dz]
                    if 'id' in c: c['id']=c['id']+'_%d_%d'%(i,k)
                    items.append(c)
        j[key]=items
    # الأرض: كبّر البلاطة الرئيسية
    for g in j['ground']:
        if g.get('id')=='ground_main':
            g['size']=[g['size'][0]*n, g['size'][1], g['size'][2]*n]
        else:
            pass
    j['ground']=[g for g in j['ground'] if g.get('id')=='ground_main']
    j['bounds']={'min':[-base*n,-base*n],'max':[base*n,base*n]}
    for sk in j.get('spawns',{}):
        for s in j['spawns'][sk]:
            s['position']=[s['position'][0]*(1 if s['position'][0]>=0 else 1), 0, s['position'][2]]
    return j
for n,name in [(2,'exp_840'),(3,'exp_1260')]:
    j=tile(n)
    json.dump(j,open('www/assets/maps/%s.json'%name,'w'))
    print(name,'bounds',j['bounds'],'counts',{k:len(j[k]) for k in ['buildings','walls','cover','trees','loot_points']})
