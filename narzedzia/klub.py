# Sala klubu szachowego: 8 stołów (1100..1800), lampy zapalane z postępem. Cycles.
# użycie: blender -b -P klub.py -- wyjscie figury.glb katalog_drewna tryb   (tryb: test | sala:0,1,2 | gra | maska | lampy (każda lampa osobno i sala bez lamp) | strefy (który piksel należy do którego stołu); to samo w słońcu: dtest | dsala:0,1,2 | dgra | dlampy)
import bpy, bmesh, math, sys, os, json, random
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view as w2c
OUT,FIG,DR,TRYB=sys.argv[sys.argv.index('--')+1:][:4]; os.makedirs(OUT,exist_ok=True); rn=random.Random(4)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def hx(h): h=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return (*[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in h],1)
def mat(n,c,r=.5,m=0,e=0,coat=0):
    x=bpy.data.materials.new(n); x.use_nodes=True; b=x.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=hx(c); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; b.inputs['Coat Weight'].default_value=coat
    if e: b.inputs['Emission Color'].default_value=hx(c); b.inputs['Emission Strength'].default_value=e
    return x
def drewno(n,a,b_,r=.35,sk=(1,1,1),coat=.2):
    m=mat(n,a,r,coat=coat); t=m.node_tree; N=t.nodes; c=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=sk; no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=3; no.inputs['Detail'].default_value=8; no.inputs['Distortion'].default_value=.9; cr=N.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.33; e[1].position=.68; e[0].color=hx(a); e[1].color=hx(b_)
    t.links.new(c.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],no.inputs['Vector']); t.links.new(no.outputs[0],cr.inputs[0]); t.links.new(cr.outputs[0],N['Principled BSDF'].inputs['Base Color']); return m
def obr(n,f,r=.35):
    m=mat(n,'ffffff',r,coat=.2); t=m.node_tree; i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(f); t.links.new(i.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color']); return m
ORZ=drewno('orz','2a170d','5b3822',.32,(1,6,6)); ORZV=drewno('orzv','24140c','4c2d1b',.38,(6,6,.8)); CIE=drewno('cie','170d08','2c1a10',.4,(6,6,.8)); ZIE=mat('zielen','173a2e',.75); ZIEL=mat('lampa','0f4a35',.16,coat=1); BIA=mat('biel','e9dfc8',.6); MOS=mat('mos','c8923f',.22,1); SKO=mat('skora','4a1e14',.42); ZIEL1=mat('lampa1','137048',.16,0,1.15,1); ZAR0=mat('zar0','6b5f4a',.4); ZAR1=mat('zar1','ffc987',.4,0,26); BOI=mat('ivory','e8cf9d',.35,coat=.3); HEB=mat('heban','1b100b',.28,coat=.5); CZA=mat('czarny','0a0706',.6); SZN=mat('sznur','0c0a09',.6)
class Siatka:
    def __init__(s,n,m): s.n=n; s.m=m; s.b=bmesh.new()
    def box(s,x,y,z,a,b,c,rz=0,rx=0,ry=0):
        bmesh.ops.create_cube(s.b,size=1,matrix=Matrix.Translation((x,y,z))@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Diagonal((a,b,c,1))); return s
    def cyl(s,x,y,z,r1,r2,h,n=32,caps=True): bmesh.ops.create_cone(s.b,cap_ends=caps,segments=n,radius1=r1,radius2=r2,depth=h,matrix=Matrix.Translation((x,y,z))); return s
    def lat(s,x,y,z,p,n=40):
        pr=None
        for r,h in p:
            w=[s.b.verts.new((x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z+h)) for i in range(n)]
            if pr: [s.b.faces.new((pr[i],pr[(i+1)%n],w[(i+1)%n],w[i])) for i in range(n)]
            pr=w
        return s
    def ob(s,bev=0,gl=0):
        me=bpy.data.meshes.new(s.n); s.b.to_mesh(me); s.b.free(); o=bpy.data.objects.new(s.n,me); me.materials.append(s.m); sc.collection.objects.link(o)
        if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=2; m.limit_method='ANGLE'
        if gl: [setattr(p,'use_smooth',True) for p in me.polygons]
        return o
X,Y0,Y1,H=5.4,-11.5,11,4.5
STO=[(-1.75,-4.9),(1.65,-3.5),(-2.05,-1.3),(1.85,.5),(-2.0,2.7),(1.9,4.4),(-1.7,6.3),(.35,8.7)]
# parkiet w jodełkę
A=[]; pb=bmesh.new(); cl=pb.loops.layers.color.new('Col'); a,b=.62,.11
import itertools
n1=int((X*2+3)/(a*.7071))+4; k=0; st=b*math.sqrt(2)
for i in range(-16,17):
    for j in range(-110,110):
        for q in(0,1):
            cx=i*a*math.sqrt(2)+q*a*.7071; cy=j*st+ (0 if not q else b*.7071)
            if abs(cx)>X+.5 or not(Y0-.5<cy<Y1+.5): continue
            an=math.pi/4*(1 if q else -1); M=Matrix.Translation((cx,cy,0))@Matrix.Rotation(an,4,'Z'); v=[pb.verts.new(M@Vector((sx*(a/2-.0015),sy*(b/2-.0015),0))) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))]; f=pb.faces.new(v); t=rn.random(); c0,c1=(.27,.155,.085),(.46,.285,.165); col=(*[c0[u]+(c1[u]-c0[u])*t for u in range(3)],1)
            for l in f.loops: l[cl]=col
me=bpy.data.meshes.new('pod'); pb.to_mesh(me); fo=bpy.data.objects.new('pod',me); sc.collection.objects.link(fo); PO=mat('pod','ffffff',.24,coat=.35); nt=PO.node_tree; vc=nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name='Col'; no=nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=30; mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.45; nt.links.new(vc.outputs[0],mx.inputs[6]); nt.links.new(no.outputs[0],mx.inputs[7]); nt.links.new(mx.outputs[2],nt.nodes['Principled BSDF'].inputs['Base Color']); me.materials.append(PO)
Siatka('pod2',CZA).box(0,(Y0+Y1)/2,-.03,X*2+.4,Y1-Y0+.4,.04).ob()
# ściany, boazeria, sufit z belkami
Siatka('sc',ZIE).box(-X-.1,(Y0+Y1)/2,H/2,.2,Y1-Y0,H).box(X+.1,(Y0+Y1)/2,H/2,.2,Y1-Y0,H).box(0,Y0-.1,H/2,X*2,.2,H).ob(); Siatka('suf',mat('sufit','2b2019',.8)).box(0,(Y0+Y1)/2,H+.05,X*2,Y1-Y0,.1).ob()
be=Siatka('belki',CIE)
for i in range(9): be.box(0,Y0+1.4+i*2.55,H-.14,X*2,.24,.28)
for x in(-X+.12,0,X-.12): be.box(x,(Y0+Y1)/2,H-.1,.24,Y1-Y0,.2)
be.ob(.02)
bo=Siatka('boaz',ORZV)
bo.box(X-.03,(Y0+Y1)/2,.65,.06,Y1-Y0,1.3).box(X-.06,(Y0+Y1)/2,1.32,.14,Y1-Y0,.07).box(X-.05,(Y0+Y1)/2,.08,.1,Y1-Y0,.16)
for i in range(18):
    y=Y0+.7+i*1.25
    for dy,dz,sy,sz in((0,.42,.98,.05),(0,-.42,.98,.05),(-.47,0,.05,.84),(.47,0,.05,.84)): bo.box(X-.075,y+dy,.72+dz,.05,sy,sz)
bo.ob(.008)
# ściana z oknami
W=[(-3.35,1.9),(0,2.3),(3.35,1.9)]; z0,z1=.95,3.85; sk=Siatka('okna',ORZV); sz=Siatka('szyby',mat('szyba','ffffff',.02)); wl=Siatka('mur',ZIE); xs=[-X]+[v for c,w in W for v in(c-w/2,c+w/2)]+[X]
for i in range(0,len(xs),2): wl.box((xs[i]+xs[i+1])/2,Y1+.1,H/2,xs[i+1]-xs[i],.2,H)
for c,w in W:
    wl.box(c,Y1+.1,z0/2,w,.2,z0).box(c,Y1+.1,(z1+H)/2,w,.2,H-z1)
    for s in(-1,1): sk.box(c+s*w/2,Y1-.02,(z0+z1)/2,.13,.2,z1-z0+.2)
    for z in(z0,z1): sk.box(c,Y1-.02,z,w+.24,.24,.13)
    sk.box(c,Y1+.03,(z0+z1)/2,.06,.08,z1-z0).box(c,Y1+.03,z1-.75,w,.08,.06); sk.box(c,Y1-.1,z0-.03,w+.4,.36,.06); sz.box(c,Y1+.07,(z0+z1)/2,w,.01,z1-z0)
    for s in(-1,1): sk.box(c+s*w/4,Y1+.03,(z0+z1)/2,.03,.05,z1-z0)
wl.ob(); sk.ob(.01); szy=sz.ob(); g=szy.data.materials[0].node_tree.nodes['Principled BSDF']; g.inputs['Transmission Weight'].default_value=1; g.inputs['IOR'].default_value=1.02
bo=Siatka('boaz2',ORZV).box(0,Y1-.03,.45,X*2,.06,.9); [bo.box(-X+.5+i*1.0,Y1-.07,.45,.05,.05,.7) for i in range(11)]; bo.ob(.008)
# miasto za oknem
sky=mat('niebo','0b1626',1); n=sky.node_tree; em=n.nodes['Principled BSDF']; em.inputs['Emission Color'].default_value=hx('35608f'); em.inputs['Emission Strength'].default_value=1.0; Siatka('niebo',sky).box(0,60,14,160,.1,70).ob()
bu=Siatka('domy',mat('dom','10192a',.9)); sw=[Siatka('sw%d'%i,mat('sw%d'%i,c,1,0,e)) for i,(c,e) in enumerate((('ffc47a',5),('ffe3b0',4),('9fc4ff',3),('ff8a4a',6)))]
for i in range(60):
    d=rn.uniform(17,48); x=rn.uniform(-.95,.95)*d*.8; w=rn.uniform(2,5.5); h=rn.uniform(1.7,4.7); bu.box(x,d,h/2-3,w,2,h+6)
    for u in range(int(w/.34)):
        for v in range(int((h+1)/.4)):
            if rn.random()<.24: rn.choice(sw).box(x-w/2+.2+u*.34,d-1.02,-.8+v*.4,.12,.02,.18)
bu.ob(); [q.ob() for q in sw]
# regał z książkami po lewej
re=Siatka('regal',ORZV); KS=[Siatka('ks%d'%i,mat('ks%d'%i,c,.6)) for i,c in enumerate(('6b1f1a','1f3b33','2b2f4a','7a5a2c','3a2418','8c7a58','4a1530','23272b'))]; ZL=Siatka('zlo',MOS)
for i in range(7):
    y=Y0+2.6+i*2.75
    if y>Y1-1.6: break
    for s in(-1,1): re.box(-X+.2,y+s*1.3,1.6,.42,.07,3.2)
    re.box(-X+.2,y,3.22,.5,2.75,.1).box(-X+.02,y,1.6,.03,2.6,3.2)
    for k_ in range(8):
        z=.12+k_*.43; re.box(-X+.2,y,z,.4,2.56,.035)
        if k_==7: continue
        p=y-1.23
        while p<y+1.2:
            t=rn.uniform(.025,.065); h=rn.uniform(.24,.36)
            if rn.random()<.06: p+=rn.uniform(.05,.25); continue
            if p+t>y+1.24: break
            rn.choice(KS).box(-X+.2+rn.uniform(-.02,.03),p+t/2,z+.02+h/2,.26,t*.94,h)
            if rn.random()<.3: ZL.box(-X+.335,p+t/2,z+h*.75,.004,t*.6,.012)
            p+=t
re.ob(.006); [q.ob() for q in KS]; ZL.ob()
# plansze demonstracyjne na prawej ścianie
DEM=obr('demo',DR+'/plansza-turniej.jpg',.5)
for y in(-6.2,-1.6,3.0,7.4):
    bpy.ops.mesh.primitive_plane_add(size=1.5,location=(X-.06,y,2.45),rotation=(math.pi/2,0,-math.pi/2)); bpy.context.object.data.materials.append(DEM)
    f=Siatka('ram',CIE); [f.box(X-.05,y+dy,2.45+dz,.09,a_,b_) for dy,dz,a_,b_ in((0,.79,1.66,.09),(0,-.79,1.66,.09),(.79,0,.09,1.66),(-.79,0,.09,1.66))]; f.ob(.01)
# stoły
bpy.ops.import_scene.gltf(filepath=FIG); FM={o.name:o.data for o in bpy.context.selected_objects if o.type=='MESH'}; [bpy.data.objects.remove(o) for o in list(bpy.context.selected_objects)]
FW={}
for n_,d in FM.items():
    for kol,m in(('w',BOI),('b',HEB)):
        e=d.copy(); [e.materials.__setitem__(i,m) for i in range(len(e.materials))]; FW[kol+n_]=e
DES=obr('deska',DR+'/plansza-orzech.jpg',.3); LAM=[]; START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'; POZ=[START,'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R','rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR','r2q1rk1/pp2bppp/2n1bn2/3p4/3N4/2N1B1P1/PP2PPBP/R2Q1RK1','r4rk1/1pp1qppp/p1np1n2/4p3/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1','2r3k1/5ppp/p3p3/1p1nP3/3N4/P5P1/1P3P1P/2R3K1','8/5pk1/6p1/3R4/7P/r5P1/5PK1/8',START]
st=Siatka('stoly',ORZ); no_=Siatka('nogi',ORZV); kr=Siatka('krz',ORZV); sie=Siatka('sied',SKO); szn=Siatka('sznury',SZN); mo=Siatka('mosi',MOS); PA=.72/9.32
Siatka('podium',ORZ).box(.35,8.9,.12,4.4,3.2,.24).ob(.02)
for i,(x,y) in enumerate(STO):
    zp=.24 if i==7 else 0; st.box(x,y,zp+.75,1.25,1.25,.055); no_.box(x,y,zp+.69,1.1,1.1,.07).lat(x,y,zp,[(.02,.66),(.1,.66),(.075,.5),(.055,.4),(.09,.28),(.11,.2),(.06,.14),(.06,.02)]); [no_.box(x+dx*.2,y+dy*.2,zp+.05,.46 if dx else .08,.46 if dy else .08,.07) for dx,dy in((1,0),(-1,0),(0,1),(0,-1))]
    bpy.ops.mesh.primitive_plane_add(size=.72,location=(x,y,zp+.803),rotation=(0,0,.0)); bpy.context.object.data.materials.append(DES); st.box(x,y,zp+.789,.722,.722,.025)
    for r,w in enumerate(POZ[i].split('/')):
        f=0
        for c in w:
            if c.isdigit(): f+=int(c); continue
            o=bpy.data.objects.new('f',FW[('w' if c.isupper() else 'b')+c.upper()]); o.location=(x+(f-3.5)*PA,y+(3.5-r)*PA,zp+.804); o.scale=(PA,)*3; o.rotation_euler=(0,0,(math.pi/2 if c.isupper() else -math.pi/2)+.7); sc.collection.objects.link(o); f+=1
    for s in(-1,1):
        a_=rn.uniform(-.12,.12) if i<7 else 0; cy=y+s*(1.0+rn.uniform(0,.12)); M=lambda dx,dy:(x+dx*math.cos(a_)-dy*math.sin(a_),cy+dx*math.sin(a_)+dy*math.cos(a_))
        sie.box(*M(0,0),zp+.47,.44,.42,.07,a_); kr.box(*M(0,0),zp+.42,.46,.44,.05,a_)
        for dx in(-1,1):
            kr.box(*M(dx*.2,-s*.19),zp+.21,.045,.045,.42,a_); kr.box(*M(dx*.2,s*.2),zp+.5,.045,.045,1.0,a_)
        for z in(.68,.82,.96): kr.box(*M(0,s*.2),zp+z,.42,.03,.07,a_)
    zl=zp+2.02; szn.cyl(x,y,(zl+.3+H)/2,.008,.008,H-zl-.3,8); mo.cyl(x,y,zl+.28,.035,.06,.1).cyl(x,y,H-.3,.07,.04,.05)
    k2=Siatka('klosz%d'%i,ZIEL).lat(x,y,zl,[(.34,0),(.335,.02),(.27,.12),(.15,.2),(.06,.24)]).ob(0,1); so=k2.modifiers.new('s','SOLIDIFY'); so.thickness=.008; k3=Siatka('wn%d'%i,BIA).lat(x,y,zl-.001,[(.325,.004),(.26,.108),(.145,.185),(.05,.225)]).ob(0,1); mo.lat(x,y,zl,[(.345,-.008),(.35,.0),(.345,.008)])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.062,location=(x,y,zl+.09)); z_=bpy.context.object; z_.data.materials.append(ZAR0); l=bpy.data.lights.new('l%d'%i,'POINT'); l.color=(1,.72,.42); l.shadow_soft_size=.06; l.energy=0; lo=bpy.data.objects.new('l%d'%i,l); lo.location=(x,y,zl+.02); sc.collection.objects.link(lo); LAM.append((z_,l))
st.ob(.008); no_.ob(.006,0); kr.ob(.006); sie.ob(.02); szn.ob(); mo.ob(0,1)
# rywale: siedzą po drugiej stronie stołu, twarzą do wolnego krzesła (ludzie.blend z popiersia.py -- katalog eksport)
LU=os.path.join(OUT,'ludzie.blend'); KTO=['hela','marek','leszek','zosia','ola','doktor','mecenas','irena']
if os.path.exists(LU):
    with bpy.data.libraries.load(LU) as (z,do): do.objects=['os_'+k for k in KTO]
    for i,o in enumerate(do.objects):
        x,y=STO[i]; o.scale=(.2,)*3; o.location=(x,y+.98,(.24 if i==7 else 0)+1.25); o.rotation_euler=(math.radians(7),0,math.radians((.55-x)*(3 if i<7 else 0))); sc.collection.objects.link(o)
# puchar przy stole nr 1
Siatka('puchar',MOS).lat(1.75,9.5,1.02,[(.001,0),(.14,0),(.14,.03),(.05,.07),(.03,.2),(.05,.24),(.15,.32),(.19,.48),(.2,.6),(.185,.6),(.17,.48),(.13,.36),(.001,.3)]).ob(0,1); Siatka('post',ORZV).box(1.75,9.5,.62,.36,.36,.78).box(1.75,9.5,1.0,.44,.44,.05).ob(.01)
mr=Siatka('ucha',MOS)
mr.ob()
# światło z okien i lekkie wypełnienie
def area(loc,rot,sx,sy,e,c):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=c; o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=rot; o.visible_camera=False; o.visible_glossy=False; sc.collection.objects.link(o)
for c,w in W: area((c,Y1-.2,2.4),(-math.pi/2,0,0),w,2.8,150,(.42,.6,1))
area((0,-3,H-.35),(0,0,0),8,14,120,(1,.8,.6)); area((0,Y0+.6,2.6),(math.pi/2,0,0),6,3,60,(.6,.72,1))
sc.world=bpy.data.worlds.new('w'); sc.world.use_nodes=True; sc.world.node_tree.nodes['Background'].inputs[1].default_value=0
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',True) for d in pr.devices]; sc.cycles.device='GPU'; sc.cycles.use_denoising=True; sc.cycles.max_bounces=7; sc.cycles.sample_clamp_indirect=6; sc.render.use_persistent_data=True
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.75
cam=bpy.data.objects.new('CAM',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam
def patrz(p,c): cam.location=p; cam.rotation_euler=(Vector(c)-Vector(p)).to_track_quat('-Z','Y').to_euler()
def swiec(on,E=300):
    for i,(z_,l) in enumerate(LAM): bpy.data.objects['klosz%d'%i].data.materials[0]=ZIEL1 if i in on else ZIEL; z_.data.materials[0]=ZAR1 if i in on else ZAR0; l.energy=(E*(1.25 if i==7 else 1)) if i in on else 0
def rend(n,w,h,s,q=88,png=False):
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.cycles.samples=s; f=sc.render.image_settings; f.file_format='PNG' if png else 'JPEG'; f.quality=q; sc.render.filepath=f'{OUT}/{n}'; bpy.ops.render.render(write_still=True)
# dzień: słońce wpada przez okna na parkiet, niebo z chmurami, jasne domy; zapalone lampy dalej pokazują postęp
def slonce():
    N=sky.node_tree; b=N.nodes['Principled BSDF']; tc=N.nodes.new('ShaderNodeTexCoord'); mp=N.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.05,1,.13); no=N.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1.6; no.inputs['Detail'].default_value=9; no.inputs['Roughness'].default_value=.58; cr=N.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.47; e[1].position=.66; e[0].color=hx('5ea4e6'); e[1].color=hx('ffffff')
    N.links.new(tc.outputs['Object'],mp.inputs[0]); N.links.new(mp.outputs[0],no.inputs['Vector']); N.links.new(no.outputs[0],cr.inputs[0]); N.links.new(cr.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=3.4; b.inputs['Base Color'].default_value=(0,0,0,1)
    d=bpy.data.materials['dom'].node_tree.nodes['Principled BSDF']; d.inputs['Base Color'].default_value=hx('c9b79c'); d.inputs['Emission Color'].default_value=hx('b9a68c'); d.inputs['Emission Strength'].default_value=1.1
    for i in range(4): m=bpy.data.materials['sw%d'%i].node_tree.nodes['Principled BSDF']; m.inputs['Base Color'].default_value=hx('46586a'); m.inputs['Emission Color'].default_value=hx(('6f8ba6','7f97ad','5d7890','8aa3b8')[i]); m.inputs['Emission Strength'].default_value=.8; m.inputs['Roughness'].default_value=.2
    for o in sc.objects:
        if o.type=='MESH' and (o.name.startswith(('niebo','domy','szyby')) or o.name[:3] in('sw0','sw1','sw2','sw3')): o.visible_shadow=False
        if o.name.startswith(('domy','sw0','sw1','sw2','sw3')): o.location.z-=2.6
        if o.type=='LIGHT' and o.data.type=='AREA':
            if o.location.y>Y1-1: o.data.energy=500; o.data.color=(.9,.95,1)
            else: o.data.energy*=8; o.data.color=(1,.93,.84)
    l=bpy.data.lights.new('slonce','SUN'); l.energy=130; l.angle=.012; l.color=(1,.84,.6); o=bpy.data.objects.new('slonce',l); o.rotation_euler=Vector((-.3,-1,-.4)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
    b=sc.world.node_tree.nodes['Background']; b.inputs[0].default_value=(.75,.87,1,1); b.inputs[1].default_value=.4; sc.view_settings.exposure=.3;
    for n,c in(('zielen','35705a'),('sufit','a88d69')): bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=hx(c)
DZ=TRYB.startswith('d'); TRYB=TRYB[1:] if DZ else TRYB
if DZ: slonce()
def sala(): patrz((.55,-10.6,3.05),(.15,1.0,1.02)); cam.data.lens=27; cam.data.shift_x=.055
if TRYB.startswith('sala') or TRYB in('test','maska'):
    sala(); sc.render.resolution_x=2560; sc.render.resolution_y=1440; bpy.context.view_layer.update(); json.dump([(lambda P,E:{'p':P(x,y-.63,.72+E),'s':P(x,y,.8+E),'r':[f(P(x+a,y+b,c+E)[k] for a in(-.62,.62) for b in(-1.25,1.2) for c in(0,1.62)) for f,k in((min,0),(min,1),(max,0),(max,1))],'d':round((Vector((x,y,.8))-cam.location).length,2)})(lambda a,b,c:(lambda q:[round(q.x,4),round(1-q.y,4)])(w2c(sc,cam,Vector((a,b,c)))),.24 if i==7 else 0) for i,(x,y) in enumerate(STO)],open(OUT+'/stoly.json','w'))
if TRYB=='test': swiec({0,1,2,7}); rend('dtest' if DZ else 'test',1280,720,48)
elif TRYB.startswith('sala'):
    for i in TRYB.split(':')[1].split(','): i=int(i); swiec(set(range(i+1))|{7},230 if DZ else 300); rend(('dsala%d' if DZ else 'sala%d')%i,2560,1440,140,86)
elif TRYB=='lampy': # światło idzie za kursorem: gra dodaje do sali różnicę „sama lampa i” minus „bez lamp”
    sala(); W_=(1280,720,140,84) if DZ else (2560,1440,140,84)
    for i in [-1,*range(8)]: swiec({i}-{-1},230 if DZ else 300); rend(('d' if DZ else '')+('ciemno' if i<0 else 'lampa%d'%i),*W_)
elif TRYB=='strefy': # mapa: blat, nogi, krzesła, lampa i postać każdego stołu mają swój numer; dookoła margines ok. 35 cm
    import numpy as np
    def em(n,v): m=bpy.data.materials.new(n); m.use_nodes=True; N=m.node_tree; N.nodes.clear(); e=N.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(v,v,v,1); o=N.nodes.new('ShaderNodeOutputMaterial'); N.links.new(e.outputs[0],o.inputs[0]); return m
    EM=[em('s%d'%i,i*28/255) for i in range(9)]; MOJE=('stoly','nogi','krz','sied','mosi','klosz','wn','os_')
    blisko=lambda q:1+min(range(8),key=lambda i:(q.x-STO[i][0])**2+(q.y-STO[i][1])**2)
    for o in list(sc.objects):
        if o.type=='LIGHT' or o.name.split('.')[0]=='f': o.hide_render=True; continue
        if o.type!='MESH': continue
        d=o.data=o.data.copy(); d.materials.clear(); [d.materials.append(m) for m in EM]; mo_=o.name.startswith(MOJE); caly=blisko(o.location) if o.name.startswith('os_') else None
        for p in d.polygons: q=o.matrix_world@p.center; p.material_index=0 if not mo_ or q.z>2.7 else caly or blisko(q)
    sc.view_settings.view_transform='Raw'; sc.view_settings.look='None'; sc.view_settings.exposure=0; sc.cycles.use_denoising=False; sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; sala(); rend('strefy',480,270,1,png=True)
    im=bpy.data.images.load(OUT+'/strefy.png'); im.colorspace_settings.name='Non-Color'; a=np.array(im.pixels[:]).reshape(270,480,4)[::-1,:,0]; L=np.rint(a*255/28).astype(int); print('piksele stołów',[int((L==i).sum()) for i in range(9)])
    Y,X_=np.mgrid[0:270,0:480]; naj=np.full(L.shape,1.); wy=L.copy()
    for i in range(1,9):
        ys,xs=np.nonzero(L==i); x,y=STO[i-1]; R=.35*480/(36/27*(Vector((x,y,.8))-cam.location).length)
        D=np.full(L.shape,1e9); [np.minimum(D,((Y[...,None]-ys[k:k+200])**2+(X_[...,None]-xs[k:k+200])**2).min(-1),out=D) for k in range(0,len(ys),200)]
        q=np.sqrt(D)/R; z=(L==0)&(q<naj); naj[z]=q[z]; wy[z]=i
    s=[]; pl=wy.ravel(); k=0
    while k<len(pl):
        j=k
        while j<len(pl) and pl[j]==pl[k]: j+=1
        s.append('%d.%s'%(pl[k],np.base_repr(j-k,36).lower())); k=j
    json.dump({'w':480,'h':270,'r':' '.join(s)},open(OUT+'/strefy.json','w')); np.save(OUT+'/strefy.npy',wy); print('strefy',len(' '.join(s)),'znaków')
elif TRYB=='gra':
    swiec(set(range(8))); patrz((-.3,2.0,1.95),(.1,9,1.75)); cam.data.lens=34; cam.data.dof.use_dof=True; cam.data.dof.focus_distance=.75; cam.data.dof.aperture_fstop=.55; cam.data.dof.aperture_blades=0; rend('dgra' if DZ else 'gra',1920,1080,220,84)
elif TRYB=='maska':
    CZ=mat('cz','000000',1); CZ.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0; BI=mat('bi','ffffff',1,0,1)
    for m in bpy.data.meshes: [m.materials.__setitem__(i,BI if m.name=='szyby' else CZ) for i in range(len(m.materials))]
    for l in bpy.data.lights: l.energy=0
    sc.view_settings.view_transform='Raw'; sc.view_settings.look='None'; sc.view_settings.exposure=0; sc.cycles.use_denoising=False; sala(); rend('maska',1280,720,16,85)
