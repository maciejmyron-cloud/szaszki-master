// Sala klubu: tło z Blendera (8 stanów świateł, wieczór i słoneczny dzień), deszcz na szybach, kurz w świetle, stoły 1100..1800.
import * as T from 'three';import {pakiet} from './pakiety.js';
export const STOLY=[1100,1200,1300,1400,1500,1600,1700,1800];
export const nrStolu=e=>Math.max(0,Math.min(7,Math.floor((e-1100)/100)));
export function szum(x,y){const h=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=h(i,j),b=h(i+1,j),c=h(i,j+1),d=h(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
export function kolo(c){const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32),q=new T.Color(c).getStyle().replace('rgb','rgba');g.addColorStop(0,q.replace(')',',1)'));g.addColorStop(.35,q.replace(')',',.55)'));g.addColorStop(1,q.replace(')',',0)'));x.fillStyle=g;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t}
export class Sala{
  constructor(poz){
    this.poz=poz;this.s=new T.Scene;this.kam=new T.OrthographicCamera(-1,1,1,-1,0,2);this.kam.position.z=1;this.cache={};this.gra=0;this.celG=0;this.mix=1;this.px=this.py=0;
    const pust=new T.DataTexture(new Uint8Array([8,5,4,255]),1,1);pust.colorSpace=T.SRGBColorSpace;pust.needsUpdate=true;
    {const s=ZASOBY.strefy,m=this.str=new Uint8Array(s.w*s.h);let k=0;for(const p of s.r.split(' ')){const [a,n]=p.split('.'),e=k+parseInt(n,36);m.fill(+a,k,e);k=e}m.w=s.w;m.h=s.h}
    this.sl=[0,1,2].map(()=>({i:-1,w:0,cel:0}));this.wsk=null;this.przy=1;this.lam={};
    this.m=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{D:{value:pust},L0:{value:pust},L1:{value:pust},L2:{value:pust},lw:{value:new T.Vector3},przy:{value:1},A:{value:pust},B:{value:pust},G:{value:pust},M:{value:pust},mx:{value:1},jas:{value:1.25},desz:{value:1},g:{value:0},t:{value:0},sk:{value:new T.Vector2(1,1)},skg:{value:new T.Vector2(1,1)},pr:{value:new T.Vector2},prz:{value:new T.Vector2},zc:{value:new T.Vector2},zf:{value:new T.Vector2},zz:{value:1}},
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 v;uniform sampler2D A,B,G,M,D,L0,L1,L2;uniform vec3 lw;uniform float przy;uniform float mx,g,t,jas,desz;uniform vec2 sk,skg,pr,prz,zc,zf;uniform float zz;
      vec3 N13(float p){vec3 q=fract(vec3(p)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract(vec3((q.x+q.y)*q.z,(q.x+q.z)*q.y,(q.y+q.z)*q.x));}
      vec2 krople(vec2 u,float T){vec2 a=vec2(6.,1.),gr=a*2.;u.y+=T*.75;vec2 id=floor(u*gr);float cs=fract(sin(id.x*12.345)*7658.76);u.y+=cs;id=floor(u*gr);vec3 n=N13(id.x*35.2+id.y*2376.1);vec2 st=fract(u*gr)-vec2(.5,0.);float x=n.x-.5;float y=v.y*20.;float w=sin(y+sin(y));x+=w*(.5-abs(x))*(n.z-.5);x*=.7;float ti=fract(T+n.z);y=(smoothstep(0.,.85,ti)*smoothstep(1.,.85,ti)-.5)*.9+.5;vec2 p=vec2(x,y);float d=length((st-p)*a.yx);float dr=smoothstep(.4,.0,d);float r=sqrt(smoothstep(1.,y,st.y));float cd=abs(st.x-x);float tr=smoothstep(.23*r,.15*r*r,cd)*smoothstep(-.02,.02,st.y-y)*r*r;return vec2(dr,tr);}
      float sz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5),d=fract(sin(dot(i+1.,vec2(127.1,311.7)))*43758.5);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
      void main(){vec2 u=(v-.5)*sk+.5+prz;u=zc+(u-zf)/zz;vec2 uh=u+pr*.006;float m=texture2D(M,uh).r*desz;vec2 of=vec2(0.);float bl=0.;
        if(m>.05){vec2 q=uh*vec2(16.,9.);vec2 k=krople(q*.62,t*.16)+krople(q*1.15+3.7,t*.21)*.7;vec2 k2=krople(q*.62+vec2(.01,0.),t*.16)+krople(q*1.15+3.71,t*.21)*.7;of=vec2(k2.x-k.x,k.x*.12)*.05;bl=k.y*.25+k.x*.35;}
        vec3 a=texture2D(A,uh+of*m).rgb,b=texture2D(B,uh+of*m).rgb;vec3 h=mix(a,b,mx);
        // lampa pod kursorem: do sali dochodzi samo jej światło (obraz z tą lampą minus obraz bez lamp), reszta lamp przygasa
        if(lw.x+lw.y+lw.z>.002||przy<.998){vec2 w=uh+of*m;vec3 d=texture2D(D,w).rgb;h=d+(h-d)*przy;vec3 l=(texture2D(L0,w).rgb-d)*lw.x+(texture2D(L1,w).rgb-d)*lw.y+(texture2D(L2,w).rgb-d)*lw.z;h=max(h,0.);h+=clamp(l,0.,1.)*(1.-h*.5);}
        h+=m*bl*vec3(.05,.08,.13);
        vec3 gg=texture2D(G,(v-.5)*skg*vec2(.94)+vec2(.5,.52)+pr*.012).rgb;vec3 c=mix(h,gg,g);
        // migotanie światła, bardzo delikatne
        c*=1.+.012*sin(t*2.3)+.008*sin(t*7.1);// lekkie rozjaśnienie i odwrócenie „neutral” tone mappingu, który ścina cienie
        c=pow(c*jas,vec3(.92));float y=min(c.r,min(c.g,c.b));c+=y<.04?sqrt(max(y,0.)/6.25)-y:.04;gl_FragColor=vec4(c,1.);}`});
    this.q=new T.Mesh(new T.PlaneGeometry(2,2),this.m);this.q.frustumCulled=false;this.s.add(this.q);
    const N=130,p=new Float32Array(N*3);this.k=[];for(let i=0;i<N;i++){this.k.push([Math.random()*2-1,Math.random()*2-1,.3+Math.random(),Math.random()*6.28])}
    this.kg=new T.BufferGeometry;this.kg.setAttribute('position',new T.BufferAttribute(p,3));this.kurz=new T.Points(this.kg,new T.PointsMaterial({size:3.4,sizeAttenuation:false,map:kolo('#ffd9a0'),transparent:true,opacity:.3,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));this.kurz.frustumCulled=false;this.s.add(this.kurz)}
  async tex(n){return this.cache[n]||=new T.TextureLoader().loadAsync(ZASOBY[n]).then(t=>{t.colorSpace=n=='maska'?T.NoColorSpace:T.SRGBColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t})}
  // zestaw obrazów na daną porę dochodzi z osobnego pliku
  async wez(d,n){await pakiet(d?'dzien':'wieczor');const p=d?'d':'',l=await Promise.all([this.tex(p+'sala'+n),this.tex(p+'gra'),d?null:this.tex('maska')]);return l}
  swiatlo(d){const u=this.m.uniforms;u.jas.value=d?1.12:1.25;u.desz.value=d?0:1;this.kurz.material.color.set(d?'#fff4d8':'#ffffff')}
  async start(e,d){this.d=d;const u=this.m.uniforms,[a,g,m]=await this.wez(d,this.st=nrStolu(e));u.A.value=u.B.value=a;u.G.value=g;if(m)u.M.value=m;this.swiatlo(d)}
  async pora(d,e){if(d===this.d)return;this.d=d;const u=this.m.uniforms,[a,g,m]=await this.wez(d,this.st=nrStolu(e));if(this.d!==d)return;if(m)u.M.value=m;u.A.value=u.B.value;u.B.value=a;u.G.value=g;this.mix=0;this.swiatlo(d);this.gasLampy()}
  async ustawRanking(e){const n=nrStolu(e);if(n===this.st)return;this.st=n;const t=await this.tex((this.d?'d':'')+'sala'+n),u=this.m.uniforms;u.A.value=u.B.value;u.B.value=t;this.mix=0}
  // światła pojedynczych lamp dochodzą po starcie i tylko tam, gdzie jest kursor
  async lampy(r){const d=this.d,k=d?'d':'n';if(this.lam[k])return;this.lam[k]='czeka';try{await pakiet(d?'dlampy':'lampy');const l=[];for(const n of ['ciemno',0,1,2,3,4,5,6,7]){const o=new Image;o.src=ZASOBY[(d?'d':'')+(n==='ciemno'?n:'lampa'+n)];await o.decode();const t=new T.Texture(await createImageBitmap(o,{imageOrientation:'flipY'}));t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;r.initTexture(t);l.push(t);await new Promise(f=>setTimeout(f,30))}this.lam[k]={D:l[0],L:l.slice(1)}}catch(e){this.lam[k]='brak';setTimeout(()=>this.lam[k]=null,30000);console.warn('lampy',e.message)}if(this.d===d){const i=this.wsk;this.wsk=null;this.wskaz(i)}}
  wskaz(i){if(i===this.wsk)return;this.wsk=i;for(const s of this.sl)s.cel=0;this.przyC=1;const l=this.lam[this.d?'d':'n'],u=this.m.uniforms;if(i==null||!l?.L)return;
    const pali=i<=this.st||i==7,k=this.d?1:.14;this.przyC=k;const s=this.sl.find(s=>s.i==i)||this.sl.reduce((a,b)=>b.w<a.w?b:a);if(s.i!=i){s.i=i;s.w=0}u.D.value=l.D;u['L'+this.sl.indexOf(s)].value=l.L[i];s.cel=pali?this.d?.45:1-k:1}
  gasLampy(){for(const s of this.sl)s.i=-1,s.w=s.cel=0;this.przy=this.przyC=1;const i=this.wsk;this.wsk=null;this.wskaz(i)}
  // który stół jest w tym miejscu ekranu (null = żaden)
  strefa(px,py,w,h){const p=this.m.uniforms.pr.value,x=(px/w-.5)*this.sk[0]+.5+this.pz+p.x*.006,y=(py/h-.5)*this.sk[1]+.5+this.py0-p.y*.006;if(x<0||y<0||x>=1||y>=1)return null;const s=this.str[(y*this.str.h|0)*this.str.w+(x*this.str.w|0)];return s?s-1:null}
  kadr(gra,od){this.celG=gra?1:0;if(od)this.gra=this.celG}
  uklad(w,h,x0,x1,hr=h){ // cover + przesunięcie kompozycji w wolny obszar; hr = wysokość widoczna nad panelem (telefon)
    const ai=16/9,cov=ar=>ar>ai?[1,ai/ar]:[ar/ai,1],s=cov(w/hr);this.m.uniforms.skg.value.set(...cov(w/h));this.sy=s[1];this.py0=s[1]*.5*(h/hr-1);s[1]*=h/hr;this.sk=s;this.m.uniforms.sk.value.set(...s);const cel=(x0+x1)/2/w,mx=(1-s[0])/2;this.pz=Math.max(-mx,Math.min(mx,.39-((cel-.5)*s[0]+.5)));this.m.uniforms.prz.value.set(this.pz,-this.py0)}
  naEkran([x,y],w,h){const u=this.m.uniforms;return[((x-.5-this.pz-u.pr.value.x*.006)/this.sk[0]+.5)*w,((y-.5-this.py0+u.pr.value.y*.006)/this.sk[1]+.5)*h]}
  // podjazd kamery do stołu; powrót do pełnego kadru dopiero, gdy salę zasłoni widok partii
  podejdz(i,ms=1150){const {s,d}=this.poz[i];return new Promise(r=>this.zo={x:s[0],y:1-s[1],z:Math.min(3.8,1.9+(d-6.5)*.14),t:0,d:ms/1000,r})}
  zblizenie(dt){const o=this.zo,u=this.m.uniforms;if(!o)return;o.t=Math.min(1,o.t+dt/o.d);const e=o.t*o.t*(3-2*o.t),z=Math.exp(Math.log(o.z)*e),a=this.sk[0],b=this.sy,fx=-.08*a+.5+this.pz,fy=-.05*b+.5,kr=(c,f,s,p)=>{const lo=.5-s/2+p,hi=.5+s/2+p;return Math.max((f-lo)/z,Math.min(1-(hi-f)/z,c))};u.zf.value.set(fx,fy);u.zc.value.set(kr(fx+(o.x-fx)*e,fx,a,this.pz),kr(fy+(o.y-fy)*e,fy,b,0));u.zz.value=z;if(o.t==1&&o.r){o.r();o.r=null}if(o.t==1&&(this.gra>.98||!this.celG&&!o.r&&(o.k=(o.k||0)+dt)>.5)){this.zo=null;u.zf.value.set(0,0);u.zc.value.set(0,0);u.zz.value=1}}
  krok(dt,mx,my){this.zblizenie(dt);const u=this.m.uniforms;const pl=(a,c)=>a+(c-a)*(1-Math.exp(-dt*(c>a?13:7)));for(const s of this.sl)s.w=Math.abs(s.cel-s.w)<.004?s.cel:pl(s.w,s.cel);this.przy=pl(this.przy,this.przyC??1);u.lw.value.set(...this.sl.map(s=>s.w));u.przy.value=this.przy;u.t.value+=dt;this.gra+=(this.celG-this.gra)*(1-Math.exp(-dt*4));u.g.value=this.gra<.002?0:this.gra>.998?1:this.gra;if(this.mix<1){this.mix=Math.min(1,this.mix+dt/1.6)}u.mx.value=this.mix;this.px+=(mx-this.px)*dt*2;this.py+=(-my-this.py)*dt*2;u.pr.value.set(this.px,this.py);
    const a=this.kg.attributes.position,t=u.t.value;this.k.forEach(([x,y,v,f],i)=>a.setXYZ(i,((x+t*.006*v+1)%2+2)%2-1+Math.sin(t*.3+f)*.02,((y-t*.009*v+1)%2+2)%2-1,0));a.needsUpdate=true;this.kurz.material.opacity=.3*(1-this.gra*.5)}
}
