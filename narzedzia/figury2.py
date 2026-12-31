# Blender: trzy dodatkowe komplety figur 3D (królewskie, rycerskie, nowoczesne) -> f-<nazwa>.glb + miniatury do Ustawień.
# Użycie: blender -b -P narzedzia/figury2.py -- KATALOG [nazwa,nazwa] [szybko]   (szybko = tylko podgląd, bez AO i GLB)
# Wszystkie postacie patrzą w +X. Kształty bazowe i głowa konia pochodzą z figury.py.
import os,sys
TU=os.path.dirname(os.path.abspath(__file__)); exec(open(TU+'/figury.py',encoding='utf8').read().split('# ścięcia krawędzi')[0])
A=sys.argv[sys.argv.index('--')+1:]; KTORE=A[1].split(',') if len(A)>1 and A[1] else ['krolewskie','rycerskie','nowoczesne']; SZYBKO='szybko' in A
GOLD=mat('gold',(.85,.6,.25),.3,1)
KLAS=dict(P=P,N=N,B=B,R=R,Q=Q,K=K)
kon=bpy.data.objects.new('kon2',N.data.copy()); sc.collection.objects.link(kon)      # sama głowa konia: część siatki nad podstawą
bm=bmesh.new(); bm.from_mesh(kon.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<.256 and abs(v.co.x**2+v.co.y**2-0)>=0 and v.co.z<.21],context='VERTS'); bm.to_mesh(kon.data); bm.free(); kon.hide_render=True
def zm(o,m):
    o.data.materials.clear(); o.data.materials.append(m)
    for p in o.data.polygons: p.material_index=0
    return o
_cut=cut
def cut(o,c):  # materiał przecięcia taki jak bryły, bez pustych slotów
    c.data.materials.clear(); c.data.materials.append(BODY); _cut(o,c)
    if len(o.data.materials)>1 and all(m in(None,BODY) for m in o.data.materials): zm(o,BODY)
def L(prof,m=BODY,seg=48): return zm(lathe('cz',prof,seg=seg),m)
def lin(r0,z0,r1,z1,n=9): return [(r0+(r1-r0)*i/n,z0+(z1-z0)*i/n) for i in range(n+1)]
def kula(r,loc,m=BODY,sk=(1,1,1),rot=(0,0,0),s=20):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=s,ring_count=max(8,s//2+2),location=loc,rotation=rot); o=bpy.context.object; o.scale=sk; bpy.ops.object.transform_apply(location=False); return zm(o,m)
def skos(sx,sy,sz,loc,m=BODY,rot=(0,0,0),bev=.012): return zm(box(sx,sy,sz,loc,rot,bev),m)
def walec(r,h,loc,m=BODY,rot=(0,0,0),r2=None,s=28):
    bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r if r2 is None else r2,depth=h,vertices=s,location=loc,rotation=rot); return zm(bpy.context.object,m)
def torus(R,r,loc,m=BODY,rot=(0,0,0),sk=(1,1,1),s=40):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=s,minor_segments=10,location=loc,rotation=rot); o=bpy.context.object; o.scale=sk; bpy.ops.object.transform_apply(location=False); return zm(o,m)
def rura(pts,r,m=BODY,r2=None,n=10,s=12):
    # gładka rurka po punktach (Catmull-Rom), grubość r -> r2
    p=[Vector(q) for q in pts]; p=[p[0]*2-p[1]]+p+[p[-1]*2-p[-2]]; T=[]
    for i in range(1,len(p)-2):
        a,b,c,d=p[i-1:i+3]
        for k in range(n): t=k/n; T.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    T.append(p[-2]); bm=bmesh.new(); rows=[]; up=Vector((0,0,1))
    for i,q in enumerate(T):
        d=(T[min(i+1,len(T)-1)]-T[max(i-1,0)]).normalized(); x=d.cross(up if abs(d.z)<.95 else Vector((1,0,0))).normalized(); y=x.cross(d); g=r+((r if r2 is None else r2)-r)*i/(len(T)-1)
        rows.append([bm.verts.new(q+(x*math.cos(2*math.pi*j/s)+y*math.sin(2*math.pi*j/s))*g) for j in range(s)])
    for a,b in zip(rows,rows[1:]):
        for j in range(s): bm.faces.new([a[j],a[(j+1)%s],b[(j+1)%s],b[j]])
    for w in (rows[0],rows[-1]): bm.faces.new(w)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('r',me); sc.collection.objects.link(o); return zm(o,m)
def korona(r0,z0,r1,z1,n,hs,m=GOLD,th=.022,wyg=1.6,ostre=1.5,lev=9,obr=0):
    # otwarta korona: rozchylona ścianka z n zębami, wyg = jak mocno się rozchyla ku górze
    seg=n*12; bm=bmesh.new(); out=[];inn=[]
    for i in range(seg):
        a=2*math.pi*i/seg+obr; k=abs(math.cos(n*(a-obr)/2))**ostre; zt=z1+hs*k; ro=[];ri=[]
        for j in range(lev+1):
            z=z0+(zt-z0)*j/lev; t=(z-z0)/(z1+hs-z0); r=r0+(r1-r0)*t**wyg; g=th*(1-.45*t)
            ro.append(bm.verts.new((r*math.cos(a),r*math.sin(a),z))); ri.append(bm.verts.new(((r-g)*math.cos(a),(r-g)*math.sin(a),z)))
        out.append(ro); inn.append(ri)
    for i in range(seg):
        j=(i+1)%seg
        for k in range(lev): bm.faces.new([out[i][k],out[j][k],out[j][k+1],out[i][k+1]]); bm.faces.new([inn[j][k],inn[i][k],inn[i][k+1],inn[j][k+1]])
        bm.faces.new([out[i][lev],out[j][lev],inn[j][lev],inn[i][lev]]); bm.faces.new([out[j][0],out[i][0],inn[i][0],inn[j][0]])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('kor'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('kor',me); sc.collection.objects.link(o); return zm(o,m)
def kulki(n,r,z,g,m=GOLD,obr=0): return [kula(g,(r*math.cos(2*math.pi*i/n+obr),r*math.sin(2*math.pi*i/n+obr),z),m,s=14) for i in range(n)]
def krzyz(z,h,g,m=GOLD,w=.72): # krzyż widoczny od przodu i z tyłu (ramiona w osi Y), końce lekko szersze
    b=g*.5; return [skos(b*1.7,g,h,(0,0,z+h/2),m,bev=g*.22),skos(b*1.75,h*w,g,(0,0,z+h*.6),m,bev=g*.22)]
def zlacz(n,*l):
    l=[x for q in l for x in (q if isinstance(q,(list,tuple)) else [q])]; o=l[0]; join(o,*l[1:]); o.name=n
    # po złączeniu Blender dokłada sloty materiałów; zostają tylko różne
    return o
def bryla(l,vox=.011,wyg=6,dec=.3):
    # kilka brył w jedną organiczną całość (szaty, twarze)
    o=zlacz('b',l); bpy.context.view_layer.objects.active=o
    for t,kw in(('REMESH',dict(mode='VOXEL',voxel_size=vox)),('SMOOTH',dict(factor=.5,iterations=wyg)),('DECIMATE',dict(ratio=dec))):
        m=o.modifiers.new('m',t)
        for k,v in kw.items(): setattr(m,k,v)
        bpy.ops.object.modifier_apply(modifier='m')
    return zm(o,BODY)
def glowaKonia(sk=1,dz=0):
    o=kon.copy(); o.data=kon.data.copy(); o.hide_render=False; sc.collection.objects.link(o); o.scale=(sk,)*3; o.location.z=dz
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.transform_apply(location=True,scale=True); return zm(o,BODY)
def uzda(m,g=.014): # ogłowie: pasek na pysku, pasek za policzkiem i wodze
    return [torus(.128,g,(.232,0,.7),m,(0,math.radians(-46),0),(1,.92,1)),torus(.24,g,(.055,0,.805),m,(0,math.radians(79),0),(1,.66,1)),*[rura([(.232,s*.12,.7),(.15,s*.15,.735),(.06,s*.158,.77)],g*.8,m) for s in(-1,1)],*[kula(g*1.9,(.232,s*.122,.7),m,s=12) for s in(-1,1)]]
def pioropusz(m,z=1.03,x=.03,sk=1): # pióra z czubka głowy konia do tyłu
    r=[]
    for k,(dy,h) in enumerate([(0,.27),(-.045,.22),(.045,.22)]):
        r.append(rura([(x,dy*.4,z),(x-.02*sk,dy,z+h*.62*sk),(x-.13*sk,dy*1.4,z+h*sk),(x-.27*sk,dy*1.7,z+h*.62*sk),(x-.33*sk,dy*1.9,z+h*.12*sk)],.026*sk,m,.05*sk,8,10))
    return r+[walec(.045*sk,.05,(x,0,z),GOLD)]
# ---------- 1. Królewskie: strojne toczenie, złoto i wielkie korony ----------
def krolewskie():
    pod=lambda R:base(R)+ring(R*.72,.21,.25,.018)
    def zl(r,z,g=.02): return torus(r,g,(0,0,z),GOLD)
    P=zlacz('P',L(pod(.3)+cur(.2,.255,.1,.3,.09,.43)+[(.085,.46)]+ball(.165,.6,-62)),zl(.125,.44,.024),zl(.25,.228,.013),kula(.036,(0,0,.785),GOLD))
    tr=L(pod(.33)+cur(.235,.255,.16,.33,.165,.55)+cur(.17,.57,.19,.62,.27,.66,8)+[(.285,.68),(.285,.93),(.275,.94),(.2,.94),(.195,.93),(.195,.76),(0,.76)])
    for k in range(3): cut(tr,box(.8,.105,.3,(0,0,.98),(0,0,k*math.pi/3)))
    for k in range(4): cut(tr,box(.12,.055,.17,(.185*math.cos(k*math.pi/2+.785),.185*math.sin(k*math.pi/2+.785),.43),(0,0,k*math.pi/2+.785),.02))
    R=zlacz('R',tr,zl(.178,.565,.024),zl(.275,.228,.013),zl(.287,.72,.013))
    N=zlacz('N',L(pod(.335)+[(.24,.26),(0,.26)]),glowaKonia(1,.02),zl(.255,.262,.024),uzda(GOLD),pioropusz(ACC,1.045,.035,.8))
    mi=L(cur(.125,.62,.27,.72,.2,.93,14)+cur(.2,.93,.14,1.1,.02,1.19,10)+[(0,1.19)]); cut(mi,box(.06,.6,.3,(0,0,1.18))) # mitra: przedni i tylny szczyt
    B=zlacz('B',L(pod(.33)+cur(.225,.255,.11,.33,.1,.58)+[(.09,.62)]),mi,torus(.15,.024,(0,0,.6),GOLD),zl(.27,.228,.013),torus(.196,.018,(0,0,.715),GOLD),*[skos(.034,a,b,(s*(.203-.0),0,.9+c),GOLD,(0,-s*.2,0),.008) for s in(-1,1) for a,b,c in((.034,.19,0),(.125,.034,.03))])
    n=8; Q=zlacz('Q',L(pod(.36)+cur(.255,.255,.12,.36,.105,.72)+ring(.12,.72,.76,.02)+cur(.1,.77,.11,.86,.175,.92,8)+cur(.17,.93,.22,1.0,.2,1.08,8)+cur(.2,1.08,.14,1.18,0,1.2,8)),zl(.155,.74,.03),zl(.297,.228,.014),
        korona(.182,.9,.385,1.24,n,.24),torus(.186,.022,(0,0,.915),GOLD),torus(.214,.011,(0,0,1.0),GOLD),kulki(n,.378,1.5,.045),kulki(n,.2,.957,.02,ACC,math.pi/n),kula(.066,(0,0,1.245),GOLD))
    ar=[]
    for k in range(4):
        a=k*math.pi/2+math.pi/4; ar.append(rura([(.262*math.cos(a),.262*math.sin(a),1.08),(.3*math.cos(a),.3*math.sin(a),1.24),(.2*math.cos(a),.2*math.sin(a),1.39),(.0,.0,1.42)],.021,GOLD))
    K=zlacz('K',L(pod(.37)+cur(.265,.255,.13,.37,.12,.78)+ring(.135,.78,.82,.022)+cur(.115,.83,.13,.92,.21,.98,8)+cur(.21,.99,.3,1.14,.22,1.3,10)+cur(.22,1.3,.12,1.4,0,1.4,8)),zl(.17,.8,.032),zl(.305,.228,.014),
        korona(.222,.97,.29,1.08,8,.12,ostre=1.1,wyg=1),torus(.226,.024,(0,0,.985),GOLD),torus(.247,.011,(0,0,1.06),GOLD),kulki(8,.236,1.022,.021,ACC,math.pi/8),ar,kula(.058,(0,0,1.45),GOLD),krzyz(1.49,.25,.066))
    return dict(P=P,N=N,B=B,R=R,Q=Q,K=K)
# ---------- 2. Rycerskie: postacie w płaszczach, hełmach i koronach, zamek jako wieża ----------
def rycerskie():
    cok=lambda R:L([(0,0),(R*.96,0),(R,.02)]+ring(R*.97,.03,.1,.025)+[(R*.88,.11),(0,.11)])
    def twarz(z,r,x=0):
        t=[kula(r,(x,0,z),sk=(1,.95,1.12)),kula(r*.2,(x+r*1.0,0,z-r*.05),sk=(1,.8,1.5)),kula(r*.3,(x+r*.68,r*.42,z-r*.28)),kula(r*.3,(x+r*.68,-r*.42,z-r*.28)),kula(r*.62,(x+r*.72,0,z+r*.42),sk=(.5,1.35,.28))]
        return t
    def broda(z,r,d,x=0): # broda i wąsy z ciemniejszego drewna
        return [bryla([kula(r*.66,(x+r*.55,0,z-r*(.62+d*.3)),sk=(.72,1.12,.7+d)),kula(r*.5,(x+r*.62,0,z-r*(.9+d)),sk=(.6,.7,1.1)),*[kula(r*.42,(x+r*.42,s*r*.62,z-r*.35),sk=(.8,.6,1.3)) for s in(-1,1)]],.009,4,.4),*[kula(r*.25,(x+r*1.03,s*r*.25,z-r*.38),ACC,(.7,1.5,.55),(s*.35,0,0)) for s in(-1,1)]]
    def oczy(z,r,x=0): return [kula(r*.13,(x+r*.93,s*r*.36,z+r*.14),ACC,s=10) for s in(-1,1)]
    def rece(zs,ys,xd,zd,g=.055): return [rura([(0,s*ys,zs),(.08,s*(ys+.055),zs-(zs-zd)*.55),(xd*.75,s*ys*.62,zd-.01),(xd,s*.03,zd)],g,BODY,g*.8) for s in(-1,1)]
    # pion: piechur w kapalinie z okrągłą tarczą
    P=zlacz('P',cok(.29),bryla([L([(0,.09)]+cur(.25,.1,.2,.3,.17,.42,12)+cur(.17,.42,.13,.5,0,.52,8))]+twarz(.6,.122)),L([(.09,.665),(.215,.655),(.225,.67),(.205,.688)]+cur(.145,.705,.135,.81,.03,.835,10)+[(0,.835)]),torus(.216,.013,(0,0,.671),GOLD),torus(.147,.009,(0,0,.705),GOLD),kula(.028,(0,0,.845),GOLD),oczy(.6,.122),torus(.262,.013,(0,0,.125),GOLD),
        walec(.135,.035,(.235,.0,.3),ACC,(0,math.radians(78),0)),torus(.135,.016,(.237,0,.3),GOLD,(0,math.radians(78),0)),kula(.04,(.255,0,.305),GOLD,s=14))
    # skoczek: koń w ogłowiu, z naczółkiem i pióropuszem
    N=zlacz('N',cok(.335),L([(0,.1),(.29,.1)]+cur(.29,.11,.27,.2,.2,.24,8)+[(0,.24)],ACC),glowaKonia(1.04,-.02),uzda(GOLD,.016),pioropusz(ACC,1.06,.03,1.0),torus(.268,.02,(0,0,.18),GOLD),
        kula(.075,(.165,0,.86),GOLD,(.45,1,2.1),(0,math.radians(-38),0),18))
    # goniec: biskup w mitrze z pastorałem
    mi=L(cur(.135,.86,.2,.98,.15,1.12,12)+cur(.15,1.12,.09,1.24,.015,1.27,8)+[(0,1.27)]); cut(mi,box(.05,.6,.26,(0,0,1.26)))
    B=zlacz('B',cok(.32),bryla([L([(0,.09)]+cur(.27,.1,.2,.4,.185,.6,12)+cur(.185,.6,.15,.72,0,.74,8))]+twarz(.8,.12)+rece(.62,.16,.21,.46,.05)),[zm(b,ACC) for b in broda(.8,.12,.35)],torus(.283,.013,(0,0,.125),GOLD),torus(.186,.012,(0,0,.6),GOLD),mi,torus(.142,.02,(0,0,.885),GOLD),oczy(.8,.12),*[skos(.034,a,b,(s*.166,0,1.05+c),GOLD,(0,-s*.24,0),.008) for s in(-1,1) for a,b,c in((.032,.17,0),(.115,.032,.025))],
        rura([(.2,.13,.11),(.2,.13,.6),(.2,.13,.98),(.215,.13,1.1),(.27,.13,1.14),(.31,.13,1.08),(.27,.13,1.03)],.017,GOLD),skos(.02,.075,.27,(.243,0,.28),ACC,(0,-.2,0),.008),kula(.034,(.232,0,.45),GOLD))
    # wieża: zamek z cegły, brama, okna, blanki
    tr=L([(0,0),(.325,0),(.33,.02),(.32,.12),(.285,.15)]+lin(.275,.16,.235,.62,12)+cur(.235,.63,.24,.67,.3,.71,8)+[(.305,.72),(.305,.93),(.295,.94),(.22,.94),(.215,.93),(.215,.8),(0,.8)],seg=56)
    for k in range(4): cut(tr,box(.9,.11,.26,(0,0,.97),(0,0,k*math.pi/4)))
    for z in(.25,.34,.43,.52,.6): cut(tr,torus(.283-(z-.16)*.087,.009,(0,0,z),BODY,s=56))
    for i,(z,o) in enumerate([(.205,0),(.295,1),(.385,0),(.475,1),(.56,0)]):
        for k in range(10):
            a=2*math.pi*(k+.5*o)/10; r=.281-(z-.16)*.087; cut(tr,box(.024,.014,.078,(r*math.cos(a),r*math.sin(a),z),(0,0,a)))
    br=[]
    for s in(0,math.pi): br+=[skos(.03,.15,.2,(.268*math.cos(s),0,.24),ACC,(0,(-.09 if s==0 else .09),0),.01),walec(.075,.03,(.259*math.cos(s),0,.34),ACC,(0,math.pi/2,0)),torus(.082,.013,(.262*math.cos(s),0,.34),GOLD,(0,math.pi/2,0))]
    ok=[skos(.03,.04,.12,(.245*math.cos(a),.245*math.sin(a),.52),ACC,(0,0,a),.012) for a in(.0,math.pi/2,math.pi,-math.pi/2)]
    R=zlacz('R',tr,br,ok,torus(.302,.014,(0,0,.735),GOLD))
    # hetman: królowa z długimi włosami i wielką otwartą koroną
    n=8; Q=zlacz('Q',cok(.35),bryla([L([(0,.09)]+cur(.31,.1,.24,.36,.115,.6,14)+cur(.115,.6,.15,.68,.15,.78,10)+cur(.15,.78,.1,.86,.055,.88,6)+[(.055,.93),(0,.93)])]+twarz(.99,.118)+rece(.78,.14,.17,.58,.04)),torus(.32,.014,(0,0,.125),GOLD),oczy(.99,.118),
        rura([(-.03,0,1.1),(-.12,0,1.0),(-.15,0,.82),(-.17,0,.6),(-.2,0,.42)],.105,ACC,.06),*[rura([(-.02,s*.1,1.08),(-.03,s*.135,.96),(-.02,s*.15,.82),(.03,s*.15,.68),(.05,s*.13,.58)],.045,ACC,.024) for s in(-1,1)],
        torus(.128,.022,(0,0,.6),GOLD),L(cur(.145,1.06,.17,1.12,.14,1.2,8)+cur(.14,1.2,.08,1.25,0,1.26,6),ACC),korona(.142,1.05,.31,1.27,n,.2),torus(.146,.022,(0,0,1.065),GOLD),kulki(n,.305,1.49,.04),kula(.05,(0,0,1.3),GOLD),kula(.03,(.215,0,.585),GOLD))
    # król: broda, płaszcz z gronostajem, miecz i korona z krzyżem
    K=zlacz('K',cok(.37),bryla([L([(0,.09)]+cur(.33,.1,.27,.5,.25,.74,14)+cur(.25,.74,.23,.88,.07,.93,10)+[(.07,.98),(0,.98)])]+twarz(1.06,.138)+rece(.8,.22,.29,.56,.06)),oczy(1.06,.138),[zm(b,ACC) for b in broda(1.06,.138,.75)],torus(.345,.015,(0,0,.125),GOLD),
        torus(.215,.034,(.0,0,.85),GOLD,(0,.1,0),(1,1.08,.8)),L(cur(.165,1.14,.24,1.24,.19,1.36,10)+cur(.19,1.36,.1,1.43,0,1.43,6),ACC),korona(.168,1.13,.245,1.24,8,.13,ostre=1.1,wyg=1.1),torus(.173,.024,(0,0,1.145),GOLD),[rura([(.235*math.cos(a),.235*math.sin(a),1.26),(.225*math.cos(a),.225*math.sin(a),1.38),(.1*math.cos(a),.1*math.sin(a),1.455),(0,0,1.46)],.017,GOLD) for a in [k*math.pi/2 for k in range(4)]],kula(.045,(0,0,1.48),GOLD),krzyz(1.51,.21,.058),
        skos(.022,.06,.44,(.335,0,.33),GOLD,bev=.008),skos(.04,.24,.04,(.335,0,.555),GOLD),walec(.022,.14,(.335,0,.63),ACC),kula(.036,(.335,0,.715),GOLD))
    return dict(P=P,N=N,B=B,R=R,Q=Q,K=K)
# ---------- 3. Nowoczesne: proste bryły, ostre cięcia, cienkie szczeliny ----------
def nowoczesne():
    st=lambda R:[(0,0),(R-.01,0),(R,.01),(R,.085),(R-.01,.095)]
    P=zlacz('P',L(st(.27)+lin(.25,.1,.085,.42)+[(0,.42)]),walec(.07,.05,(0,0,.44),GOLD),L([(0,.455)]+ball(.175,.62,-70)))
    tr=L(st(.29)+lin(.22,.1,.22,.56)+[(0,.56)]); gl=L([(0,.6)]+lin(.27,.6,.27,.86,6)+[(.26,.87),(0,.87)])
    for k in(0,1): cut(gl,box(.8,.12,.36,(0,0,.92),(0,0,k*math.pi/2)))
    R=zlacz('R',tr,walec(.19,.05,(0,0,.58),GOLD),gl)
    pts=[(-.19,.1),(.15,.1),(.06,.47),(.09,.53),(.27,.5),(.34,.6),(.31,.7),(.12,.93),(.07,1.06),(-.02,.95),(-.15,.86),(-.24,.62)]
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,-.115,z)) for x,z in pts]); g=bmesh.ops.extrude_face_region(bm,geom=[f]); [setattr(v,'co',v.co+Vector((0,.23,0))) for v in g['geom'] if isinstance(v,bmesh.types.BMVert)]
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('n'); bm.to_mesh(me); bm.free(); h=bpy.data.objects.new('n',me); sc.collection.objects.link(h); zm(h,BODY)
    for s in(-1,1): cut(h,box(.8,.2,1.3,(.2,s*.2,.78),(math.radians(-9*s),0,math.radians(-9*s))))
    cut(h,box(.3,.5,.022,(.31,0,.575),(0,math.radians(14),0)))
    m=h.modifiers.new('v','BEVEL'); m.width=.014; m.segments=3; m.limit_method='ANGLE'; bpy.context.view_layer.objects.active=h; bpy.ops.object.modifier_apply(modifier='v')
    N=zlacz('N',L(st(.3)+[(0,.095)]),walec(.235,.03,(0,0,.1),GOLD),h,walec(.026,.26,(.1,0,.79),GOLD,(math.pi/2,0,0),s=20))
    b=L([(0,.6)]+cur(.12,.6,.24,.74,.17,.92,12)+cur(.17,.92,.1,1.1,.012,1.17,10)+[(0,1.17)]); cut(b,box(.5,.6,.05,(.17,0,1.0),(0,math.radians(-48),0)))
    B=zlacz('B',L(st(.29)+lin(.24,.1,.085,.56)+[(0,.56)]),walec(.075,.05,(0,0,.58),GOLD),b,kula(.045,(0,0,1.205),GOLD))
    q=L([(0,.84)]+lin(.105,.84,.33,1.3,8)+[(.322,1.31),(.3,1.305)]+lin(.28,1.27,.12,.98,4)+[(0,.98)],seg=64)
    for k in range(8):
        a=2*math.pi*k/8; bpy.ops.mesh.primitive_cylinder_add(radius=.13,depth=.5,vertices=4,location=(.33*math.cos(a),.33*math.sin(a),1.335),rotation=(0,math.pi/2,a)); cut(q,bpy.context.object)
    Q=zlacz('Q',L(st(.32)+lin(.27,.1,.09,.8,12)+[(0,.8)]),walec(.075,.05,(0,0,.82),GOLD),q,kula(.12,(0,0,1.21),GOLD,s=28))
    k=L([(0,.94)]+lin(.115,.94,.27,1.2,7)+[(.262,1.21),(0,1.21)])
    K=zlacz('K',L(st(.34)+lin(.28,.1,.1,.9,12)+[(0,.9)]),walec(.082,.05,(0,0,.92),GOLD),k,walec(.17,.03,(0,0,1.222),GOLD),skos(.1,.11,.4,(0,0,1.43),bev=.012),skos(.088,.32,.11,(0,0,1.47),bev=.012))
    return dict(P=P,N=N,B=B,R=R,Q=Q,K=K)
# ---------- światła, AO, eksport, obrazki ----------
sc.render.engine='CYCLES'
try:
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=True
    sc.cycles.device='GPU'
except Exception as e: print('gpu',e)
sc.render.image_settings.file_format='JPEG'; sc.render.image_settings.quality=88; sc.world=bpy.data.worlds.new('w')
def area(loc,e,s,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=s; l.color=c; o=bpy.data.objects.new('a',l); o.location=loc; sc.collection.objects.link(o); o.rotation_euler=(Vector((0,0,.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.hide_render=True; return o
SW=[area((3.2,-2.5,4),260,2,(1,.93,.82)),area((3,3,2),80,2,(.8,.9,1)),area((-3,1,3.4),240,2,(1,.9,.75))]
bg=sc.world; bg.use_nodes=True
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.type='ORTHO'
def setc(m,c,r):
    b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r
for o in KLAS.values(): o.hide_render=True
wsz=dict(klasyczne=KLAS); 
for n in KTORE:
    F=globals()[n](); wsz[n]=F
    for t,o in F.items():
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(36)); print(n,t,len(o.data.vertices),'wys',round(max(v.co.z for v in o.data.vertices),2),[m.name for m in o.data.materials])
    for o in F.values(): o.hide_render=True
    if SZYBKO: continue
    sc.cycles.samples=48; bg.node_tree.nodes['Background'].inputs[1].default_value=1
    for t,o in F.items():
        o.hide_render=False; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        a=o.data.color_attributes.new('Col','BYTE_COLOR','POINT'); o.data.color_attributes.active_color=a
        bpy.ops.mesh.primitive_plane_add(size=1.2); pl=bpy.context.object; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        try: bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        except Exception as e: print('AO',e)
        bpy.data.objects.remove(pl); o.hide_render=True
    stare={t:o.name for t,o in KLAS.items()}
    for t,o in KLAS.items(): o.name='stary'+t
    for t,o in F.items(): o.name=t
    bpy.ops.object.select_all(action='DESELECT')
    for o in F.values(): o.hide_render=False; o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/f-{n}.glb',export_format='GLB',use_selection=True,export_vertex_color='ACTIVE',export_yup=True,export_apply=True,export_texcoords=False)
    for t,o in F.items(): o.hide_render=True; o.name=n+t
bg.node_tree.nodes['Background'].inputs[0].default_value=(.75,.8,.85,1); bg.node_tree.nodes['Background'].inputs[1].default_value=.4
for o in SW: o.hide_render=False
sc.view_settings.view_transform='Standard'; sc.cycles.use_denoising=True; sc.cycles.samples=64; setc(GOLD,(.8,.52,.17),.28)
bpy.ops.mesh.primitive_plane_add(size=40); pod=bpy.context.object; pm=mat('pod',(.09,.045,.022),.5); pod.data.materials.append(pm); bpy.ops.mesh.primitive_plane_add(size=40,location=(-9,0,0),rotation=(0,math.pi/2,0)); tl=bpy.context.object; tl.data.materials.append(pm)
cam.rotation_euler=(math.radians(74),0,math.radians(90))
JAS=((.86,.72,.5),(.36,.16,.06)); CIEM=((.03,.017,.011),(.55,.3,.12))
# podgląd całych kompletów: jasne z przodu patrzą w kamerę, ciemne z tyłu
for n,F in wsz.items():
    if n=='klasyczne' and not SZYBKO: pass
    for i,t in enumerate('PNBRQK'):
        F[t].hide_render=False; F[t].location=(0,(i-2.5)*.86,0); F[t].rotation_euler=(0,0,.5 if t=='N' and n!='klasyczne' else math.pi/2+math.pi+.0 if t=='N' else math.pi/2 if n=='klasyczne' else .22)
    if n!='klasyczne':
        setc(BODY,JAS[0],.38); setc(ACC,JAS[1],.35); cam.data.ortho_scale=5.4; cam.location=(8,0,2.95); sc.render.resolution_x=1600; sc.render.resolution_y=620; sc.render.filepath=f'{OUT}/pod-{n}.jpg'; bpy.ops.render.render(write_still=True)
    # miniatura do Ustawień: król, hetman, koń
    for t in 'PBR': F[t].hide_render=True
    for t,y,x in(('N',-.72,.25),('Q',.0,0),('K',.78,-.1)): F[t].location=(x,y,0)
    setc(BODY,JAS[0],.38); setc(ACC,JAS[1],.35); cam.data.ortho_scale=2.85; cam.location=(8,.02,3.13); sc.render.resolution_x=440; sc.render.resolution_y=320; sc.render.filepath=f'{OUT}/kom-{n}.jpg'; bpy.ops.render.render(write_still=True)
    for o in F.values(): o.hide_render=True
print('GOTOWE')
