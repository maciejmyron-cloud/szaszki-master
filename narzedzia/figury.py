# Blender: figury szachowe -> figury.glb + podgląd + ikony do widoku 2D
import bpy, bmesh, math, sys, os, numpy as np
from mathutils import Vector
OUT=sys.argv[sys.argv.index('--')+1]; os.makedirs(OUT,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def mat(n,c,r=.4,m=0):
    x=bpy.data.materials.new(n); x.use_nodes=True; b=x.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    return x
BODY=mat('body',(.8,.78,.7)); ACC=mat('accent',(.7,.08,.06),.3)
def ring(r,z0,z1,b,n=9):
    return [(r+b*math.sin(math.pi*i/n),z0+(z1-z0)*(.5-.5*math.cos(math.pi*i/n))) for i in range(n+1)]
def cur(r0,z0,rc,zc,r1,z1,n=14):
    return [((1-t)**2*r0+2*t*(1-t)*rc+t*t*r1,(1-t)**2*z0+2*t*(1-t)*zc+t*t*z1) for t in [i/n for i in range(n+1)]]
def ball(r,zc,a0=-60,a1=90,n=16,sz=1):
    return [(r*math.cos(math.radians(a0+(a1-a0)*i/n)),zc+sz*r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def base(R):
    return [(0,0),(R*.94,0),(R,.015)]+ring(R*.97,.03,.12,.03)+[(R*.9,.135)]+ring(R*.8,.15,.205,.03)
def lathe(name,prof,acc=(9,9),seg=48):
    p=[]
    for q in prof:
        if not p or (abs(q[0]-p[-1][0])+abs(q[1]-p[-1][1]))>1e-4: p.append((max(q[0],0),q[1]))
    bm=bmesh.new(); rows=[]
    for r,z in p:
        rows.append([bm.verts.new((0,0,z))] if r<1e-4 else [bm.verts.new((r*math.cos(2*math.pi*i/seg),r*math.sin(2*math.pi*i/seg),z)) for i in range(seg)])
    for k in range(len(rows)-1):
        a,b=rows[k],rows[k+1]; zc=(p[k][1]+p[k+1][1])/2
        for i in range(seg):
            j=(i+1)%seg
            if len(a)==1 and len(b)==1: continue
            f=bm.faces.new([a[0],b[j],b[i]] if len(a)==1 else [a[i],a[j],b[0]] if len(b)==1 else [a[i],a[j],b[j],b[i]])
            f.material_index=1 if acc[0]<zc<acc[1] else 0
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); me.materials.append(BODY); me.materials.append(ACC); return o
def cut(o,c):
    m=o.modifiers.new('b','BOOLEAN'); m.object=c; m.operation='DIFFERENCE'; m.solver='EXACT'
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c)
def box(sx,sy,sz,loc,rot=(0,0,0),bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(sx,sy,sz)
    bpy.ops.object.transform_apply(location=False)
    if bev:
        m=o.modifiers.new('v','BEVEL'); m.width=bev; m.segments=3; bpy.ops.object.modifier_apply(modifier='v')
    return o
def join(o,*ps):
    bpy.ops.object.select_all(action='DESELECT')
    for q in ps:
        if not q.data.materials: q.data.materials.append(BODY)
        q.select_set(True)
    o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.join(); return o

P=lathe('P',base(.3)+cur(.215,.215,.12,.26,.115,.4)+ring(.14,.4,.455,.05)+[(.1,.465)]+ball(.18,.61,-55),(.395,.46))
R=lathe('R',base(.33)+cur(.25,.215,.185,.3,.185,.5)+ring(.2,.5,.555,.045)+cur(.19,.565,.2,.62,.285,.64,8)+[(.29,.65),(.29,.87),(.28,.88),(.195,.88),(.19,.87),(.19,.74),(0,.74)],(.495,.56))
for k in range(3): cut(R,box(.8,.1,.24,(0,0,.92),(0,0,k*math.pi/3)))
B=lathe('B',base(.33)+cur(.235,.215,.12,.3,.115,.58)+ring(.145,.58,.635,.06)+[(.12,.645)]+ring(.13,.65,.685,.02)+cur(.11,.695,.29,.79,.185,.97,14)+cur(.185,.97,.115,1.08,.04,1.12,8)+ball(.062,1.165,-50),(.575,.64))
cut(B,box(.42,.5,.055,(.2,0,.965),(0,math.radians(-50),0)))
Q=lathe('Q',base(.36)+cur(.265,.215,.135,.33,.13,.74)+ring(.155,.74,.8,.07)+[(.135,.81)]+ring(.145,.815,.855,.025)+cur(.125,.865,.14,1.02,.285,1.15,14)+[(.295,1.17),(.275,1.185),(.215,1.12)]+cur(.21,1.12,.17,1.2,.07,1.215,8)+ball(.085,1.27,-55),(.735,.805))
for k in range(8):
    a=2*math.pi*k/8; bpy.ops.mesh.primitive_cylinder_add(radius=.072,depth=.3,vertices=24,location=(.3*math.cos(a),.3*math.sin(a),1.205),rotation=(0,math.pi/2,a)); cut(Q,bpy.context.object)
K=lathe('K',base(.37)+cur(.275,.215,.145,.35,.14,.8)+ring(.165,.8,.865,.075)+[(.145,.875)]+ring(.155,.88,.925,.025)+cur(.135,.935,.15,1.08,.26,1.19,12)+ring(.255,1.19,1.225,.014)+cur(.245,1.23,.17,1.31,.05,1.32,8)+[(0,1.32)],(.795,.87))
join(K,box(.1,.085,.32,(0,0,1.46),bev=.018),box(.27,.093,.1,(0,0,1.49),bev=.018))
# skoczek: sylwetka z boku "nadmuchana" w bryłę
pts=[(-.2,.2),(.2,.2),(.215,.27),(.19,.36),(.12,.46),(.085,.53),(.1,.575),(.16,.575),(.235,.545),(.29,.55),(.325,.595),(.33,.65),(.3,.71),(.235,.785),(.17,.875),(.125,.94),(.115,1.0),(.09,1.055),(.055,.985),(.02,.99),(-.02,1.045),(-.045,.965),(-.12,.91),(-.19,.8),(-.225,.67),(-.23,.52),(-.215,.36),(-.215,.27)]
def smooth(p,n=6):
    o=[];L=len(p)
    for i in range(L):
        a,b,c,d=[np.array(p[(i+k)%L]) for k in(-1,0,1,2)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
poly=smooth(pts); h=.009
xs=np.arange(-.3,.4,h); zs=np.arange(.14,1.1,h); X,Z=np.meshgrid(xs,zs,indexing='ij')
def sdf(X,Z):
    d=np.full(X.shape,9.); ins=np.zeros(X.shape,bool); n=len(poly)
    for i in range(n):
        a=poly[i]; b=poly[(i+1)%n]; e=b-a
        t=np.clip(((X-a[0])*e[0]+(Z-a[1])*e[1])/(e@e),0,1); d=np.minimum(d,np.hypot(X-a[0]-t*e[0],Z-a[1]-t*e[1]))
        c=(a[1]>Z)!=(b[1]>Z)
        with np.errstate(divide='ignore',invalid='ignore'): c&=X<(b[0]-a[0])*(Z-a[1])/(b[1]-a[1])+a[0]
        ins^=c
    return np.where(ins,d,-d)
D=sdf(X,Z)
W=np.interp(Z,[.2,.35,.5,.62,.75,.9,1.0,1.06],[.2,.165,.135,.135,.125,.1,.07,.04])
W*=np.interp(X,[-.2,.1,.2,.33],[1,1,.82,.68])
rad=np.interp(Z,[.2,.9,1.05],[.13,.12,.05])
u=np.clip(D/rad,0,1); T=W*np.sqrt(np.clip(1-(1-u)**2,0,1))
def groove(x0,z0,x1,z1,w,dep):
    global T
    ex,ez=x1-x0,z1-z0; t=np.clip(((X-x0)*ex+(Z-z0)*ez)/(ex*ex+ez*ez),0,1); d=np.hypot(X-x0-t*ex,Z-z0-t*ez); T=T-dep*np.exp(-(d/w)**2)
def bump(x,z,w,dep):
    global T
    T=T+dep*np.exp(-(((X-x)**2+(Z-z)**2)/w**2))
for i in range(7):
    a=.36+.085*i; groove(-.26+.012*i,a-.03,-.1+.012*i,a+.05,.011,.026)
groove(-.085,.35,-.06,.62,.012,.02); groove(-.06,.62,.02,.9,.012,.02)
bump(.135,.8,.04,.022); groove(.115,.812,.165,.788,.011,.022)      # oko
bump(.02,.66,.09,.02)                                             # policzek
groove(.33,.6,.215,.625,.009,.03); groove(.29,.665,.3,.68,.013,.022) # pysk, nozdrze
T=np.where(D>0,np.maximum(T,.006),0)
bm=bmesh.new(); vid={}
def V(i,j,s):
    if (i,j,s) not in vid:
        vid[(i,j,s)]=bm.verts.new((X[i,j],s*T[i,j],Z[i,j]))
    return vid[(i,j,s)]
I=D>0; cells=I[:-1,:-1]&I[1:,:-1]&I[1:,1:]&I[:-1,1:]
for i,j in zip(*np.where(cells)):
    c=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
    bm.faces.new([V(*q,-1) for q in c]); bm.faces.new([V(*q,1) for q in reversed(c)])
be=[e for e in bm.edges if e.is_boundary]
seen=set()
for e in be:
    k=[next(k for k,v in vid.items() if v is w) for w in e.verts] if False else None
key={v:k for k,v in vid.items()}
for e in be:
    a,b=e.verts; ka,kb=key[a],key[b]
    if ka[2]==1:
        try: bm.faces.new([a,b,vid[(kb[0],kb[1],-1)],vid[(ka[0],ka[1],-1)]])
        except ValueError: pass
bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
me=bpy.data.meshes.new('kon'); bm.to_mesh(me); bm.free(); head=bpy.data.objects.new('kon',me); sc.collection.objects.link(head); me.materials.append(BODY)
bpy.context.view_layer.objects.active=head
for t,kw in(('REMESH',dict(mode='VOXEL',voxel_size=.0085)),('SMOOTH',dict(factor=.5,iterations=5)),('DECIMATE',dict(ratio=.22))):
    m=head.modifiers.new('m',t)
    for k,v in kw.items(): setattr(m,k,v)
    bpy.ops.object.modifier_apply(modifier='m')
head.scale=(1.1,1.22,1.06); head.location.z=-.012; bpy.context.view_layer.objects.active=head; bpy.ops.object.select_all(action='DESELECT'); head.select_set(True); bpy.ops.object.transform_apply(location=True,scale=True)
N=lathe('N',base(.335)+ring(.255,.21,.255,.02)+[(0,.255)],(.205,.26)); join(N,head)

# ścięcia krawędzi, gładkie normalne, AO w kolorach wierzchołków
objs=[P,N,B,R,Q,K]
sc.render.engine='CYCLES'; sc.cycles.samples=48
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=True
    sc.cycles.device='GPU'
except Exception as e: print('gpu',e)
sc.world=bpy.data.worlds.new('w')
for o in objs:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    if o in(R,Q,B):
        m=o.modifiers.new('v','BEVEL'); m.width=.006; m.segments=2; m.limit_method='ANGLE'; m.angle_limit=math.radians(50); m.use_clamp_overlap=True; bpy.ops.object.modifier_apply(modifier='v')
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38))
    a=o.data.color_attributes.new('Col','BYTE_COLOR','POINT'); o.data.color_attributes.active_color=a
    for q in objs: q.hide_render=(q is not o)
    bpy.ops.mesh.primitive_plane_add(size=1.2); pl=bpy.context.object
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    try: bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    except Exception as e: print('AO',e)
    bpy.data.objects.remove(pl); print(o.name,len(o.data.vertices),len(o.data.polygons))
for q in objs: q.hide_render=False
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'/figury.glb',export_format='GLB',use_selection=True,export_vertex_color='ACTIVE',export_yup=True,export_apply=True,export_texcoords=False)
# rendery: światła
def area(loc,e,s,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=s; l.color=c; o=bpy.data.objects.new('a',l); o.location=loc; sc.collection.objects.link(o); o.rotation_euler=(Vector((0,0,.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-2.5,-3,3.5),190,2); area((3,-1.5,2),60,2,(.8,.9,1)); area((1,3,3),160,2,(1,.9,.75))
bg=sc.world; bg.use_nodes=True; bg.node_tree.nodes['Background'].inputs[0].default_value=(.75,.8,.85,1); bg.node_tree.nodes['Background'].inputs[1].default_value=.45
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam
sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.cycles.use_denoising=True; sc.cycles.samples=64
def setc(m,c,r):
    b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r
cam.data.type='ORTHO'
N.rotation_euler=(0,0,math.pi)  # w ikonie patrzy w lewo
for side,(c,a) in {'w':((.90,.80,.60),(.42,.2,.08)),'b':((.022,.014,.011),(.72,.46,.2))}.items():
    setc(BODY,c,.38); setc(ACC,a,.3)
    for o in objs:
        for q in objs: q.hide_render=(q is not o)
        H0=max(v.co.z for v in o.data.vertices); H=dict(P=.74,N=.96,B=.98,R=.84,Q=1.04,K=1.07)[o.name]; o.scale=(1.06,1.06,H/H0)
        s=1.22; cam.data.ortho_scale=s
        cam.location=(0,-5,.5+1.0); cam.rotation_euler=(math.radians(90-11.3),0,0)
        sc.render.resolution_x=sc.render.resolution_y=192; sc.render.filepath=f'{OUT}/{side}{o.name}.png'; bpy.ops.render.render(write_still=True)
for q in objs: q.hide_render=False
for i,o in enumerate(objs): o.scale=(1,1,1); o.location.x=(i-2.5)*.85
setc(BODY,(.86,.82,.72),.38); setc(ACC,(.62,.05,.04),.3)
cam.data.ortho_scale=5.4; cam.location=(0,-5,2.2); cam.rotation_euler=(math.radians(72),0,0)
sc.render.resolution_x=1500; sc.render.resolution_y=600; sc.render.film_transparent=False; sc.render.filepath=OUT+'/podglad.png'; bpy.ops.render.render(write_still=True)
