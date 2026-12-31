# Popiersia trenera i rywali: rzeźbione w drewnie, jak figury szachowe.
import bpy, math, sys, os
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:]; OUT=A[0]; TYLKO=A[1].split(',') if len(A)>1 else None; os.makedirs(OUT,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def hx(h): h=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return (*[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in h],1)
def drewno(n,a,b,r,sk=1):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; N=t.nodes; p=N['Principled BSDF']; p.inputs['Roughness'].default_value=r; p.inputs['Coat Weight'].default_value=.25; p.inputs['Coat Roughness'].default_value=.3
    c=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(5*sk,5*sk,.8*sk); no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=2.6; no.inputs['Detail'].default_value=7; no.inputs['Distortion'].default_value=1.1; cr=N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.32; cr.color_ramp.elements[1].position=.7; cr.color_ramp.elements[0].color=hx(a); cr.color_ramp.elements[1].color=hx(b)
    t.links.new(c.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],no.inputs['Vector']); t.links.new(no.outputs[0],cr.inputs[0]); t.links.new(cr.outputs[0],p.inputs['Base Color']); return m
JAS=drewno('jasne','c99a63','e6c48f',.42); ORZ=drewno('orzech','2f1a10','5e3a24',.4); SRE=drewno('srednie','6e452a','93633d',.45); HEB=drewno('heban','120b08','241712',.35)
MOS=bpy.data.materials.new('mosiadz'); MOS.use_nodes=True; q=MOS.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value=hx('d8a24a'); q.inputs['Metallic'].default_value=1; q.inputs['Roughness'].default_value=.24
class B:  # bryła z kul i rur zlana w jedną
    def __init__(s): s.o=[]
    def k(s,x,y,z,a,b=None,c=None,r=(0,0,0)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x,y,z),rotation=[math.radians(q) for q in r]); o=bpy.context.object; o.scale=(a,b or a,c or a); s.o.append(o); return s
    def kk(s,x,*a,r=(0,0,0)): s.k(x,*a,r=r); s.k(-x,*a,r=(r[0],-r[1],-r[2])); return s
    def t(s,pts,rad,tp=None): s.o.append(rura(pts,rad,tp)); return s
    def tt(s,pts,rad,tp=None): s.t(pts,rad,tp); s.t([(-x,y,z) for x,y,z in pts],rad,tp); return s
    def gotowe(s,m,vox=.022,gl=8,fala=None):
        bpy.ops.object.select_all(action='DESELECT')
        for o in s.o: o.select_set(True)
        bpy.context.view_layer.objects.active=s.o[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o=bpy.context.object; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
        for t,kw in(('REMESH',dict(mode='VOXEL',voxel_size=vox)),('SMOOTH',dict(factor=.6,iterations=gl))):
            d=o.modifiers.new('m',t); [setattr(d,k,v) for k,v in kw.items()]; bpy.ops.object.modifier_apply(modifier='m')
        if fala:   # żłobienia włosów
            for v in o.data.vertices:
                c=v.co; a=math.atan2(c.x,-c.y+.1); w=math.sin(a*fala[0]+c.z*fala[2]+math.sin(c.z*4)*.8); v.co=c+v.normal*fala[1]*w
        o.data.materials.clear(); o.data.materials.append(m); [setattr(p,'use_smooth',True) for p in o.data.polygons]; return o
def rura(pts,rad,tp=None,m=None):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=rad; cu.bevel_resolution=6; cu.use_fill_caps=True; s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for i,(b,p) in enumerate(zip(s.bezier_points,pts)): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=tp[i] if tp else 1
    o=bpy.data.objects.new('t',cu); sc.collection.objects.link(o)
    if m: cu.materials.append(m)
    return o
def kula(x,y,z,r,m,sy=1,sz=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x,y,z)); o=bpy.context.object; o.scale=(r,r*sy,r*sz); o.data.materials.append(m); [setattr(p,'use_smooth',True) for p in o.data.polygons]; return o
def glowa(w=1.,szcz=1.,nos=1.,stary=0.,bar=1.,kob=0,mina=0.):
    b=B(); b.k(0,.06,.18,.6*w,.68,.64); b.k(0,-.1,-.18,.5*w,.52,.5); b.k(0,-.2,-.5,.33*szcz*w,.36,.25); b.k(0,-.42,-.62,.15*szcz,.13,.11)       # czaszka, twarz, żuchwa, broda
    b.kk(.27*w,-.36,-.12,.2,.17,.18)                                                         # kości policzkowe
    b.tt([(.06,-.64,.215),(.24*w,-.62,.255),(.43*w,-.46,.2)],.062-.012*kob,[.9,1.05,.7])           # łuk brwiowy
    b.t([(0,-.64,.2),(0,-.75,.02),(0,-.86*nos,-.15)],.072,[.85,.9,1.2]); b.kk(.078,-.72*nos,-.17,.062,.075,.055)          # nos
    b.t([(-.17,-.6,-.375+mina*.05),(-.06,-.665,-.355),(0,-.665,-.365),(.06,-.665,-.355),(.17,-.6,-.375+mina*.05)],.036+.008*kob,[.4,1,1,1,.4]); b.t([(-.13,-.6,-.425),(0,-.655,-.44),(.13,-.6,-.425)],.042+.008*kob,[.5,1.1,.5])
    b.kk(.6*w,.06,.0,.07,.13,.19,r=(12,0,14))                                                   # uszy
    b.k(0,.12,-.75,.3-.05*kob,.31,.5); b.k(0,.2,-1.55,1.02*bar,.5,.5); b.kk(.62*bar,.16,-1.42,.42,.42,.36)                # szyja, barki
    b.gotowe(JAS,.02,13)
    # oczy: powieki jak w rzeźbie
    for s in(1,-1):
        x=.235*w*s; kula(x,-.505,.085,.118,JAS,.9,.82); rura([(x-.115,-.575,.085),(x,-.632,.142),(x+.115,-.565,.08)],.017,[.5,1.1,.5],SRE); rura([(x-.1,-.578,.055),(x,-.612,.018),(x+.1,-.568,.05)],.01,[.5,1,.5],SRE); kula(x,-.6,.082,.042,ORZ,.42)
def brwi(m=ORZ,g=.03,uk=0.):
    for s in(1,-1): rura([(s*.09,-.7,.25-uk),(s*.25,-.7,.3),(s*.42,-.54,.25)],g,[.8,1.2,.4],m)
def ubranie(m,typ,bar=1.):
    b=B(); b.k(0,.22,-1.5,1.12*bar,.62,.6); b.kk(.6*bar,.17,-1.42,.56,.54,.5); b.k(0,.3,-1.12,.5*bar,.36,.3); b.gotowe(m,.03,8)
    if typ=='marynarka':
        k=B(); k.k(0,-.2,-1.36,.27,.2,.36); k.gotowe(JAS,.02,5)
        for s in(1,-1): rura([(s*.3,.1,-.98),(s*.3,-.26,-1.13),(s*.17,-.42,-1.45),(s*.03,-.42,-1.85)],.11,[.7,1,1.15,.7],m); rura([(s*.29,.05,-.96),(s*.17,-.3,-1.04),(s*.05,-.42,-1.17)],.05,[.7,1.1,.6],JAS)
    if typ=='golf': rura([(.3*math.cos(a),.12+.31*math.sin(a),-.98-.03*math.sin(a)) for a in [i*math.pi/6 for i in range(13)]],.1,None,m)
    if typ=='okragly': rura([(.36*math.cos(a),.1+.36*math.sin(a),-1.1+.05*math.sin(a)) for a in [i*math.pi/6 for i in range(13)]],.05,None,JAS)
def krawat(m): 
    kula(0,-.44,-1.17,.085,m,.6,.8); rura([(0,-.44,-1.22),(0,-.47,-1.5),(0,-.42,-1.95)],.1,[.6,1,1.2],m)
def mucha(m): 
    kula(0,-.46,-1.13,.055,m); [rura([(s*.03,-.45,-1.13),(s*.13,-.43,-1.12),(s*.24,-.38,-1.13)],.085,[.4,.9,1.15],m) for s in(1,-1)]
def okulary(r=.165,m=MOS,kw=0):
    for s in(1,-1):
        pts=[(s*.235+r*math.cos(a)*(1.12 if kw else 1),-.715+.05*abs(math.cos(a)) if s*math.cos(a)>0 else -.715,.075+r*math.sin(a)*(.82 if kw else 1)) for a in [i*math.pi/8 for i in range(17)]]; rura(pts,.017,None,m); rura([(s*(.235+r),-.66,.1),(s*.6,-.3,.12),(s*.64,.08,.08)],.015,None,m)
    rura([(-.08,-.72,.1),(0,-.76,.125),(.08,-.72,.1)],.015,None,m)
def stefan():
    glowa(1.02,1.05,1.06,1); brwi(SRE,.045,.02); ubranie(ORZ,'marynarka'); mucha(HEB); okulary()
    h=B(); h.kk(.55,.16,.12,.15,.36,.28); h.k(0,.5,.05,.52,.26,.42); h.gotowe(SRE,.022,5,(26,.012,3))
    z=B(); z.tt([(0,-.72,-.27),(.16,-.72,-.32),(.33,-.58,-.42)],.08,[1,1.15,.5]); z.k(0,-.42,-.68,.3,.24,.27); z.kk(.36,-.2,-.42,.15,.22,.3); z.k(0,-.4,-.9,.17,.15,.2); z.gotowe(SRE,.02,4,(30,.011,5))
def kuba():
    glowa(1.06,.92,.86,bar=.8,mina=.8); brwi(ORZ,.024); ubranie(SRE,'okragly',.82)
    h=B(); h.k(0,.14,.42,.62,.64,.48); h.t([(-.42,-.42,.5),(0,-.6,.56),(.42,-.42,.52)],.13,[.9,1.2,1]); h.kk(.52,.05,.22,.12,.3,.2); h.gotowe(ORZ,.022,4,(17,.02,5))
def hela():
    glowa(.98,.9,.92,1,.86,1,.5); brwi(SRE,.02); ubranie(ORZ,'golf',.88); okulary(.15,MOS,1)
    h=B(); h.k(0,.16,.36,.64,.62,.52); h.kk(.5,-.08,.26,.17,.32,.3); h.t([(-.4,-.4,.46),(0,-.52,.62),(.4,-.4,.46)],.13); h.k(0,.3,.98,.3,.3,.25); h.gotowe(JAS,.022,5,(24,.014,8))
    for i in range(15): a=math.pi*(1.08+.84*i/14); kula(.42*math.cos(a),.02+.5*math.sin(a),-1.13+.09*math.sin(a),.052,JAS)
def marek():
    glowa(1.06,1.18,1.1,bar=1.08); brwi(ORZ,.042,.02); ubranie(SRE,'marynarka',1.06); z=B(); z.tt([(0,-.74,-.27),(.15,-.74,-.31),(.3,-.62,-.36)],.075,[1.1,1.1,.5]); z.gotowe(ORZ,.018,3,(34,.009,4))
    h=B(); h.kk(.56,.12,.12,.11,.34,.26); h.k(0,.46,.05,.5,.24,.36); h.gotowe(ORZ,.022,4,(26,.01,3))
    c=B(); c.k(0,.04,.6,.76,.82,.25,(-9,0,0)); c.k(0,.12,.5,.68,.7,.2); c.gotowe(HEB,.025,9); d=B(); d.k(0,-.62,.46,.44,.32,.05,(14,0,0)); d.gotowe(HEB,.016,4); kula(0,.0,.85,.05,HEB)
def zosia():
    glowa(.97,.82,.84,bar=.82,kob=1,mina=.4); brwi(ORZ,.022); ubranie(HEB,'golf',.84); okulary(.18,HEB)
    h=B(); h.k(0,.18,.36,.66,.64,.54); h.tt([(.1,-.5,.66),(.42,-.42,.44),(.6,-.14,.0),(.6,-.02,-.5),(.55,-.04,-.86)],.16,[.8,1,1.1,1.15,.7]); h.k(0,.45,-.35,.6,.3,.65); h.gotowe(ORZ,.022,5,(22,.016,2))
def doktor():
    glowa(.98,1.05,1.05,mina=-.2); brwi(HEB,.032,.02); ubranie(HEB,'marynarka'); krawat(ORZ)
    h=B(); h.k(0,.17,.42,.61,.62,.45); h.kk(.52,.06,.2,.11,.3,.26); h.t([(-.36,-.36,.56),(.05,-.46,.66),(.4,-.32,.5)],.12); h.gotowe(HEB,.02,6,(20,.012,9))
    z=B(); z.tt([(0,-.725,-.28),(.12,-.715,-.31),(.2,-.65,-.4),(.16,-.62,-.52)],.036,[1,1,.8,.7]); z.k(0,-.53,-.62,.15,.12,.15); z.gotowe(HEB,.014,3,(40,.006,4))
def irena():
    glowa(.95,.88,.95,bar=.86,kob=1); brwi(HEB,.021,-.01); ubranie(ORZ,'marynarka',.88)
    h=B(); h.k(0,.16,.36,.68,.66,.55); h.kk(.55,.0,-.02,.18,.36,.46); h.t([(-.18,-.52,.66),(.22,-.5,.52),(.52,-.28,.2)],.15,[.8,1.1,1]); h.t([(-.18,-.5,.68),(-.42,-.4,.44),(-.56,-.24,.12)],.13); h.k(0,.45,-.1,.55,.28,.5); h.gotowe(HEB,.022,6,(18,.014,3))
    for s in(1,-1): kula(s*.6,-.2,-.42,.05,MOS); 
def profesor():
    glowa(1.,1.,1.12,1); brwi(JAS,.05,.02); ubranie(SRE,'marynarka'); krawat(HEB); okulary(.15,HEB)
    h=B(); [h.k(.62*math.cos(a)*(1.05),.22+.1*math.sin(i*2.3),.25+.5*math.sin(a),.24+.05*(i%3),.3,.22) for i,a in enumerate([-.3+j*(math.pi+.6)/9 for j in range(10)])]; h.k(0,.45,.2,.58,.3,.5); h.gotowe(JAS,.022,3,(23,.03,9))
    z=B(); z.tt([(0,-.74,-.27),(.15,-.74,-.31),(.31,-.6,-.4)],.085,[1.1,1.1,.4]); z.gotowe(JAS,.018,3,(34,.012,4))
def maszyna():
    b=B(); b.k(0,.05,.15,.58,.64,.66); b.k(0,-.08,-.25,.46,.5,.5); b.k(0,.1,-.8,.27,.27,.5); b.gotowe(HEB,.02,8); b=B(); b.k(0,.2,-1.6,1.0,.5,.45); b.kk(.62,.16,-1.45,.42,.42,.36); b.gotowe(HEB,.03,8)
    rura([(.56*math.cos(a),.02+.63*math.sin(a),.1) for a in [math.pi*(1.08+.84*i/10) for i in range(11)]],.03,None,MOS); rura([(0,-.62,.1),(0,-.7,-.05),(0,-.6,-.6)],.012,None,MOS)
    for z in(-.62,-.74,-.86,-.98): rura([(.3*math.cos(a),.1+.3*math.sin(a),z) for a in [i*math.pi/8 for i in range(17)]],.022,None,MOS)
    kula(0,.05,.86,.07,MOS); rura([(0,.05,.9),(0,.05,1.16)],.035,None,MOS); rura([(-.1,.05,1.07),(.1,.05,1.07)],.035,None,MOS)
def leszek():
    glowa(1.1,1.12,1.02,1,1.1,mina=.2); brwi(SRE,.05,.015); ubranie(HEB,'golf',1.1)
    h=B(); h.kk(.6,.18,.06,.13,.34,.26); h.k(0,.54,-.02,.52,.22,.34); h.gotowe(SRE,.022,5,(26,.012,3))
    z=B(); z.tt([(0,-.76,-.28),(.18,-.77,-.33),(.36,-.6,-.46),(.42,-.5,-.62)],.095,[1,1.25,.9,.45]); z.gotowe(SRE,.018,4,(30,.012,5))
def ola():
    glowa(.96,.84,.86,bar=.84,kob=1,mina=.7); brwi(ORZ,.022); ubranie(SRE,'okragly',.86)
    h=B(); h.k(0,.18,.36,.67,.65,.54); h.t([(.2,-.5,.62),(-.12,-.54,.56),(-.42,-.4,.4),(-.58,-.2,.12)],.13,[.7,1.1,1.1,.8]); h.t([(.2,-.5,.64),(.46,-.4,.44),(.6,-.18,.08),(.62,-.04,-.42)],.14,[.7,1.1,1.1,.8]); h.t([(-.6,-.1,.1),(-.62,.0,-.42)],.14); h.t([(.4,.45,-.3),(.6,.12,-.85),(.52,-.3,-1.2),(.42,-.46,-1.62),(.38,-.44,-1.95)],.2,[1,1.15,1.1,.9,.35]); h.k(0,.45,-.1,.54,.28,.5); h.gotowe(SRE,.022,5,(18,.015,4)); kula(.55,-.2,-1.08,.13,MOS,1.2,.5); kula(-.6,-.2,-.4,.05,MOS)
def mecenas():
    glowa(.96,1.1,1.14,1,1.04,mina=-.3); brwi(HEB,.046,.03); ubranie(HEB,'marynarka',1.04); mucha(SRE)
    h=B(); h.k(0,.17,.42,.62,.64,.47); h.kk(.54,.02,.08,.1,.24,.34); h.kk(.53,-.12,-.24,.07,.14,.2); h.t([(-.34,-.34,.54),(.0,-.4,.68),(.38,-.3,.52)],.12,[.8,1.1,.9]); h.k(0,.5,-.05,.5,.24,.4); h.gotowe(SRE,.022,5,(14,.016,1))
UBR={'hela':(ORZ,.88,0),'marek':(SRE,1.06,1),'leszek':(HEB,1.1,0),'zosia':(HEB,.84,1),'ola':(SRE,.86,0),'doktor':(HEB,1,1),'mecenas':(HEB,1.04,0),'irena':(ORZ,.88,1)}
def cialo(m,bar,mysli):  # tułów i ręce na stole, do posadzenia w sali
    b=B(); b.k(0,.22,-2.2,.98*bar,.6,.95); b.k(0,.2,-3.0,.88*bar,.62,.85); b.gotowe(m,.04,6)
    for s in(1,-1):
        if mysli and s==1: l=(.98*bar,-1.75,-2.0); d=(.3,-.92,-1.02)
        else: l=(1.3*bar,-.75,-2.02); d=(s*.0+.42,-2.15,-2.08)
        rura([(s*.95*bar,.12,-1.45),(s*l[0],l[1],l[2]),(s*d[0],d[1],d[2])],.24,[1.15,1,.72],m); kula(s*d[0],d[1]-.05,d[2]+.04,.17,JAS,1.1,.8)
sc.render.engine='CYCLES'; sc.cycles.samples=96; sc.cycles.use_denoising=True
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',True) for d in pr.devices]; sc.cycles.device='GPU'
sc.world=bpy.data.worlds.new('w'); sc.world.use_nodes=True; bg=sc.world.node_tree.nodes['Background']; bg.inputs[0].default_value=(.35,.42,.55,1); bg.inputs[1].default_value=.35
def lgt(l,e,s,c):
    d=bpy.data.lights.new('l','AREA'); d.energy=e; d.size=s; d.color=c; o=bpy.data.objects.new('LGT',d); o.location=l; o.rotation_euler=(Vector((0,0,-.2))-Vector(l)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
lgt((-2.6,-3.2,3.6),260,1.6,(1,.86,.68)); lgt((3.6,-1.6,.6),45,2,(.6,.78,1)); lgt((2.2,3,2.6),260,1.4,(1,.78,.5))
cam=bpy.data.objects.new('CAM',bpy.data.cameras.new('c')); cam.data.lens=100; cam.location=(-1.5,-8,.1); cam.rotation_euler=(Vector((0,0,-.06))-cam.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(cam); sc.camera=cam
sc.render.film_transparent=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.35; sc.render.resolution_x=sc.render.resolution_y=360
if TYLKO==['eksport']:   # osoby do sali: po jednej bryle na postać, zapis do ludzie.blend
    for n,(m,bar,my) in UBR.items():
        przed=set(sc.collection.objects); globals()[n](); cialo(m,bar,my); ns=[o for o in sc.collection.objects if o not in przed]; bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in ns]; bpy.context.view_layer.objects.active=ns[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o=bpy.context.object; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); o.name='os_'+n; o.data.name='os_'+n
    bpy.data.libraries.write(OUT+'/ludzie.blend',{o for o in sc.collection.objects if o.name.startswith('os_')},compress=True); TYLKO=['-']
for g in(stefan,kuba,hela,marek,leszek,zosia,ola,doktor,mecenas,irena,profesor,maszyna):
    if TYLKO and g.__name__ not in TYLKO: continue
    for o in list(sc.collection.objects):
        if o.name[:3] not in('CAM','LGT'): bpy.data.objects.remove(o)
    g(); sc.render.filepath=f'{OUT}/{g.__name__}.png'; bpy.ops.render.render(write_still=True)
