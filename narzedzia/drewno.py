# Tekstury: szachownice (orzech włoski i inne) oraz blat stołu. numpy w Blenderze.
import bpy, sys, os, numpy as np
OUT=sys.argv[sys.argv.index('--')+1]; os.makedirs(OUT,exist_ok=True); R=np.random.default_rng(12)
TAB=R.random((256,256)).astype(np.float32)
def vn(x,y):
    i=np.floor(x).astype(int); j=np.floor(y).astype(int); u=x-i; v=y-j; u=u*u*(3-2*u); v=v*v*(3-2*v); a=TAB[i&255,j&255]; b=TAB[(i+1)&255,j&255]; c=TAB[i&255,(j+1)&255]; d=TAB[(i+1)&255,(j+1)&255]
    return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v
def fbm(x,y,o=4):
    s=0; a=.5
    for k in range(o): s=s+a*vn(x,y); x=x*2.07+13.1; y=y*2.07+7.7; a*=.5
    return s
def hx(h): return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)],np.float32)
def drewno(w,h,kol,seed,skala=1.,kontrast=1.,pory=1.):
    # włókna wzdłuż x; kol: [jasny, sredni, ciemny]
    y,x=np.mgrid[0:h,0:w].astype(np.float32)/220*skala; ox,oy=seed*17.3%200,seed*31.7%200
    warp=fbm(x*.32+ox,y*.9+oy,3)*2.6+fbm(x*.09+oy,y*.28+ox,2)*3.4
    sl=np.abs(((y*1.55+warp*1.45)%1.)*2-1); sl=sl*sl*(3-2*sl)                     # słoje
    szer=fbm(x*.16+oy+40,y*.75+ox+9,3)                                          # szerokie smugi
    wl=vn(x*2.2+ox,y*46+oy)*.55+vn(x*5+oy,y*96+ox)*.45                           # drobne włókna
    t=np.clip(.5+((sl-.5)*.42+(szer-.47)*1.5+(wl-.5)*.36)*kontrast,0,1)[...,None]
    c=np.where(t<.5,kol[2]+(kol[1]-kol[2])*t*2,kol[1]+(kol[0]-kol[1])*(t*2-1))
    p=vn(x*3.4+oy,y*70+ox+3); p2=vn(x*1.1+3,y*9+oy); por=np.clip((p-.8)*6,0,1)*np.clip((p2-.35)*2,0,1)*.42*pory
    return c*(1-por[...,None])
def zapisz(a,n,q=90):
    h,w,_=a.shape; im=bpy.data.images.new(n,w,h); px=np.ones((h,w,4),np.float32); px[...,:3]=np.clip(a[::-1],0,1); im.pixels.foreach_set(px.ravel()); im.filepath_raw=f'{OUT}/{n}.jpg'; im.file_format='JPEG'; bpy.context.scene.render.image_settings.quality=q; im.save(quality=q)
ORZ=[hx('8f6442'),hx('6a4429'),hx('3b2417')]; ORZC=[hx('5d3d28'),hx('432a1c'),hx('26170f')]; JAW=[hx('e6c795'),hx('d9b47f'),hx('bf935f')]
ZES={'orzech':(JAW,ORZ,ORZC,.62,1.),'ciemny':([hx('b98d5f'),hx('a37548'),hx('83582f')],ORZC,[hx('38241a'),hx('281811'),hx('160d09')],.7,.9),'turniej':([hx('efe6cf'),hx('e8dcc0'),hx('dccdab')],[hx('5f8a63'),hx('4f7a55'),hx('3f6747')],ORZC,.4,.45)}
N=1864; F=.66; U=N/(8+2*F); f0=F*U
for n,(ja,ci,ra,kj,kc) in ZES.items():
    A=np.zeros((N,N,3),np.float32); f=int(round(f0))
    g=drewno(N,f+2,ra,3,1.,.9); A[:f+2]=g; A[N-f-2:]=drewno(N,f+2,ra,4,1.,.9)
    L=drewno(N,f+2,ra,5,1.,.9).transpose(1,0,2); P=drewno(N,f+2,ra,6,1.,.9).transpose(1,0,2)
    yy,xx=np.mgrid[0:N,0:f+2]; m=((yy>xx)&(N-1-yy>xx))[...,None]; A[:,:f+2]=np.where(m,L,A[:,:f+2]); A[:,N-f-2:]=np.where(m[:,::-1],P,A[:,N-f-2:])   # skos w narożniku
    for r in range(8):
        for k in range(8):
            y0,y1=int(round(f0+r*U)),int(round(f0+(r+1)*U)); x0,x1=int(round(f0+k*U)),int(round(f0+(k+1)*U)); d=(r+k)%2; q=drewno(x1-x0,y1-y0,ci if d else ja,10+r*8+k,1.05,kc if d else kj,1. if d else .3)
            q=q*(1+R.uniform(-.045,.045)); e=np.ones(q.shape[:2],np.float32); e[:1]=e[-1:]=.8; e[:,:1]=np.minimum(e[:,:1],.8); e[:,-1:]=np.minimum(e[:,-1:],.8); A[y0:y1,x0:x1]=q*e[...,None]
    # jasna żyłka intarsji wokół pól
    z=JAW[1]; a,b=int(f0-9),int(f0-4)
    for s0,s1 in((a,b),(N-b,N-a)): A[s0:s1,a:N-a]=z; A[a:N-a,s0:s1]=z
    A[int(f0)-3:int(f0),int(f0)-3:N-int(f0)+3]*=.5; A[N-int(f0):N-int(f0)+3,int(f0)-3:N-int(f0)+3]*=.5; A[int(f0)-3:N-int(f0)+3,int(f0)-3:int(f0)]*=.5; A[int(f0)-3:N-int(f0)+3,N-int(f0):N-int(f0)+3]*=.5
    zapisz(A,'plansza-'+n,88)
T=np.concatenate([drewno(2048,256,[hx('5a3a25'),hx('422818'),hx('27160d')],60+i,.62,1.05)*(1+R.uniform(-.06,.06)) for i in range(5)],0); 
for i in range(1,5): T[i*256-1:i*256+1]*=.45
zapisz(T,'blat',86)
