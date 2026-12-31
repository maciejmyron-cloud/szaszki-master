# Figury do widoku 2D: te same bryły co w 3D (figury.glb), wyrenderowane z przodu na przezroczystym tle.
# blender -b -P figury2d.py -- <figury.glb> <folder wyjściowy> [rozmiar]
import bpy,sys,math
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:];GLB,OUT=A[:2];N=int(A[2]) if len(A)>2 else 288
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;bpy.ops.import_scene.gltf(filepath=GLB)
lin=lambda h:[(lambda c:c/12.92 if c<.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)]+[1]
ob={}
for t in 'PNBRQK':
    o=bpy.data.objects[t];ob[t]=[q for q in [o,*o.children_recursive] if q.type=='MESH']
MT={}
def mt(n,kol,r,cc):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(kol);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=cc;b.inputs['Coat Roughness'].default_value=.25;return m
MT['w']=dict(body=mt('wb','#f7e8cb',.42,.3),accent=mt('wa','#9a6236',.4,.3));MT['b']=dict(body=mt('bb','#1d110b',.34,.55),accent=mt('ba','#d9a860',.32,.3))
for q in bpy.data.objects:
    if q.type=='MESH':q['sl']=','.join('accent' if 'acc' in (s.material.name.lower() if s.material else '') else 'body' for s in q.material_slots)
W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1)
def swiatlo(loc,e,s,c):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=s;l.color=c;o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler();return l
KL=swiatlo((-2.6,-4,4.2),260,2.2,(1,.95,.86));WY=swiatlo((3.4,-3,1.6),60,2.4,(1,.9,.78));KR1=swiatlo((-3.2,3,2.6),0,1.4,(1,.88,.7));KR2=swiatlo((3.2,3,2.6),0,1.4,(1,.88,.7))
cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.samples=96;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.render.resolution_x=sc.render.resolution_y=N;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
try:
    pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='OPTIX';pr.get_devices();[setattr(d,'use',True) for d in pr.devices];sc.cycles.device='GPU'
except Exception as e:print(e)
WYS=dict(P=.74,N=.88,B=.90,R=.80,Q=.93,K=.96)   # wysokość figury w polu
SZER=dict(P=1.12,N=1.16,B=1.30,R=1.08,Q=1.30,K=1.34)   # w 2D smukłe figury są szersze niż na desce, dla czytelności
EL=math.radians(9)
for t in 'PNBRQK':
    for q in bpy.data.objects:
        if q.type=='MESH':q.hide_render=q not in ob[t]
    root=bpy.data.objects[t];root.rotation_mode='XYZ'
    root.scale=(SZER[t],SZER[t],1)
    if t=='N':root.rotation_euler=(0,0,math.pi)   # skoczek patrzy w lewo, jak na diagramach
    for k in 'wb':
        for q in ob[t]:
            for i,s in enumerate(q.material_slots):s.material=MT[k][q['sl'].split(',')[i]]
        KR1.energy=230 if k=='b' else 40;KR2.energy=230 if k=='b' else 40;KL.energy=270 if k=='b' else 215;W.node_tree.nodes['Background'].inputs[1].default_value=.55 if k=='b' else .5
        d=Vector((0,-math.cos(EL),math.sin(EL)))*8;bpy.context.view_layer.update()
        co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();R=co.rotation_euler.to_matrix().inverted()
        P=[R@(q.matrix_world@v.co) for q in ob[t] for v in q.data.vertices];x0,x1,y0,y1=min(p.x for p in P),max(p.x for p in P),min(p.y for p in P),max(p.y for p in P)
        sk=max((y1-y0)/WYS[t],(x1-x0)/.86);cam.ortho_scale=sk
        # figura stoi na wspólnej linii 5% od dołu kadru
        co.location=co.rotation_euler.to_matrix()@Vector(((x0+x1)/2,y0+sk*(.5-.05),0))+d
        sc.render.filepath=f'{OUT}/f-{k}{t}.png';bpy.ops.render.render(write_still=True)
