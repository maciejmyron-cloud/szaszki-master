// Plansza 3D (i widok 2D z tych samych figur). Interakcja, animacje, strzałki.
import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {szum,kolo} from './sala.js';
import {dzw} from './dzwiek.js';
const PI=Math.PI,L='PNBRQK',KROJ='Szyld, sans-serif';
// nazwa, kolor ramy 3D, pola jasne i ciemne w 2D
// nazwa, rama, jasne i ciemne pole w 2D, przyciemnienie pól w 3D (kość słoniowa pod lampą wychodziła biała i świeciła)
export const PLANSZE={orzech:['Orzech włoski','#2a180e','#ecd3a8','#a8744a'],ciemny:['Ciemny orzech','#1c110a','#dfc095','#7d4f31'],turniej:['Turniejowa','#2a180e','#efe4c8','#5d8a66','#b3b3b3']};
const xy=s=>[s.charCodeAt(0)-97-3.5,3.5-(+s[1]-1)], sq=(x,z)=>{const f=Math.round(x+3.5),r=Math.round(3.5-z);return f<0||f>7||r<0||r>7?null:String.fromCharCode(97+f)+(r+1)};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export function fenMapa(fen){const m={};fen.split(' ')[0].split('/').forEach((w,i)=>{let f=0;for(const c of w){if(+c)f+=+c;else m[String.fromCharCode(97+f++)+(8-i)]=c}});return m}

export class Plansza{
  constructor(cv,figury,ikony,swiat,ust,tex){
    Object.assign(this,{cv,sw:swiat,ust,ikony,tex,fig:{},an:[],dests:new Map,kolor:null,bok:'w',plaska:false,wolne:{x:0,y:0,w:1,h:1},mx:0,my:0,dT:0,dP:0,zoom:1,widoczna:true,strz:[],userStrz:[],pol:[]});
    const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1;r.info.autoReset=true;
    this.s=new T.Scene;this.kam=new T.PerspectiveCamera(34,1,.5,200);this.v={phi:.76,th:0,r:20,fov:32,sx:0,sy:0};this.vc={...this.v};
    // lampa nad stołem: ciepły stożek światła i miękkie cienie, chłodne odbicie od okien
    this.sl=new T.SpotLight('#ffead0',900,60,.6,.9,2);this.sl.position.set(-4.6,14.2,-1.2);this.sl.target.position.set(0,0,-.3);this.sl.castShadow=true;this.sl.shadow.mapSize.set(2048,2048);this.sl.shadow.camera.near=5;this.sl.shadow.camera.far=26;this.sl.shadow.radius=4;this.sl.shadow.normalBias=.03;this.sl.shadow.bias=-.0004;
    this.okno=new T.DirectionalLight('#8fb0e4',.7);this.okno.position.set(4,6,-12);this.bok2=new T.DirectionalLight('#ffcf9a',.5);this.bok2.position.set(6,7,9);this.hem=new T.HemisphereLight('#ffeedb','#4a3020',.6);this.s.add(this.sl,this.sl.target,this.okno,this.bok2,this.hem);
    this.gr=new T.Group;this.s.add(this.gr);
    const M=(c,ro,e={})=>new T.MeshPhysicalMaterial({color:c,roughness:ro,vertexColors:true,...e});
    this.mat={w:{body:M('#fbeccd',.46,{clearcoat:.25,clearcoatRoughness:.35}),accent:M('#8a5a34',.4,{clearcoat:.4}),gold:M('#f2b64c',.3,{metalness:.82,envMapIntensity:1.7})},b:{body:M('#241812',.42,{clearcoat:.3,clearcoatRoughness:.4}),accent:M('#e2bd84',.35,{clearcoat:.4}),gold:M('#e8a640',.32,{metalness:.82,envMapIntensity:1.6})}};
    this.komplet(...figury);this.budujPlansze();this.stol();this.znaki();this.iskryInit();
    this.odbicia();this.kompozytor();this.mysz();addEventListener('resize',()=>this.rozmiar());this.zegar=performance.now();
  }
  kompozytor(){
    this.comp?.dispose();const w=innerWidth,h=innerHeight,pr=Math.min(devicePixelRatio,this.ust.jakosc=='niska'?1:2);this.r.setPixelRatio(pr);this.r.setSize(w,h,false);
    this.comp=new EffectComposer(this.r,new T.WebGLRenderTarget(w*pr,h*pr,{type:T.HalfFloatType,samples:this.ust.jakosc=='niska'?0:4}));this.comp.setPixelRatio(pr);this.comp.setSize(w,h);
    const a=new RenderPass(this.sw.s,this.sw.kam),b=this.pB=new RenderPass(this.s,this.kam);b.clear=false;b.clearDepth=true;this.comp.addPass(a);this.comp.addPass(b);
    if(this.ust.jakosc!='niska')this.comp.addPass(this.bl=new UnrealBloomPass(new T.Vector2(w/2,h/2),this.dz?.03:.16,.55,1.05));this.comp.addPass(new OutputPass)}
  // słońce zza okien w dzień, lampa nad stołem wieczorem
  pora(d){const s=(l,c,i)=>{l.color.set(c);l.intensity=i};s(this.sl,d?'#fff3e0':'#ffead0',d?930:900);this.sl.position.set(...(d?[-6.6,12.2,-4.6]:[-4.6,14.2,-1.2]));s(this.okno,d?'#d4e6ff':'#8fb0e4',d?1.15:.7);s(this.bok2,d?'#fff2dc':'#ffcf9a',d?.75:.5);s(this.hem,d?'#ffffff':'#ffeedb',d?1.05:.6);this.hem.groundColor.set(d?'#a98a68':'#4a3020');this.s.environmentIntensity=d?.75:.55;this.blat.material[2].color.setScalar(d?1.75:1);this.dz=d;if(this.bl)this.bl.strength=d?.03:.16;this.sukno.material.map=this.tSukno(d);this.sukno.material.needsUpdate=true}
  tSukno(d){return this['ts'+d]||=(()=>{const k=d?['#4d9a77','#357c5e','#215843']:['#1f5a43','#123a2b','#081a13'],c=document.createElement('canvas');c.width=1536;c.height=864;const g=c.getContext('2d'),r=g.createRadialGradient(768,400,60,768,432,860);r.addColorStop(0,k[0]);r.addColorStop(.55,k[1]);r.addColorStop(1,k[2]);g.fillStyle=r;g.fillRect(0,0,1536,864);for(let i=0;i<60000;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.06)':'rgba(190,255,220,.03)';g.fillRect(Math.random()*1536,Math.random()*864,1.7,1.7)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()}
  // inny komplet figur 2D: podmiana obrazków na stojących figurach
  ikony2(i){this.ikony=i;for(const s in this.fig){const u=this.fig[s].userData;u.sp.material.map=i[u.k+u.t];u.sp.material.needsUpdate=true}}
  // inny komplet figur 3D: te same pozycje, nowe bryły
  komplet(geo,n){this.geo=geo;this.kom=n;const kl=n=='klasyczne';this.mat.w.accent.color.set(kl?'#8a5a34':'#b8743c');this.mat.b.accent.color.set(kl?'#e2bd84':'#9c4329');this.wys={};for(const t in geo){let h=0;for(const q of geo[t]){q.geometry.computeBoundingBox();h=Math.max(h,q.geometry.boundingBox.max.y)}this.wys[t]=h}for(const t in geo)this['hb'+t]=null;this.koniecAnim();for(const s in this.fig){const o=this.fig[s];this.gr.remove(o);this.fig[s]=this.nowa(o.userData.c,s)}}
  rozmiar(){this.kompozytor();this.dopasuj()}
  ustawWolne(o){this.wolne=o;this.dopasuj()}
  // dobierz odległość kamery tak, żeby plansza wypełniała wolny prostokąt
  dopasuj(){
    const W=innerWidth,H=innerHeight,o={...this.wolne};if(this.plaska&&o.w2)o.w=o.w2;if(o.w<20||o.h<20)return;const v=this.v;v.phi=this.plaska?.0005:(o.w<o.h*.8?.46:.6);v.fov=this.plaska?22:32;
    const k=new T.PerspectiveCamera(v.fov,W/H,.5,300),p=new T.Vector3,b=this.plaska?4.17:4.66;const pts=[];for(const x of[-b,b])for(const z of[-b,b])for(const y of this.plaska?[0]:z<0?[-.1,1.15]:[-.3])pts.push([x,y,z]);
    const miara=r=>{k.position.set(0,Math.cos(v.phi)*r,Math.sin(v.phi)*r);k.lookAt(0,0,0);k.updateMatrixWorld();let a=1e9,c=-1e9,d=1e9,e=-1e9;for(const q of pts){p.set(...q).project(k);const X=(p.x+1)/2*W,Y=(1-p.y)/2*H;a=Math.min(a,X);c=Math.max(c,X);d=Math.min(d,Y);e=Math.max(e,Y)}return [c-a,e-d,(a+c)/2,(d+e)/2]};
    let lo=8,hi=140;for(let i=0;i<26;i++){const m=(lo+hi)/2,q=miara(m);if(q[0]>o.w*.985||q[1]>o.h*.975)lo=m;else hi=m}
    const q=miara(hi);v.r=hi;v.sx=q[2]-(o.x+o.w/2);v.sy=q[3]-(o.y+o.h/2)}
  tekstura(odw){
    const im=this.tex['plansza-'+this.ust.plansza]||this.tex['plansza-orzech'],N=im.width,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),F=.66,U=N/(8+2*F),f0=F*U,sc=PLANSZE[this.ust.plansza]?.[4];g.drawImage(im,0,0);if(sc){g.globalCompositeOperation='multiply';g.fillStyle=sc;g.fillRect(f0,f0,8*U,8*U);g.globalCompositeOperation='source-over'}
    g.fillStyle='rgba(243,214,160,.95)';g.font=`700 ${f0*.52}px ${KROJ}`;g.textAlign='center';g.textBaseline='middle';
    for(let i=0;i<8;i++){const p=f0+(i+.5)*U,l='abcdefgh'[i],n=''+(8-i);const pis=(t,x,y)=>{g.save();g.translate(x,y);if(odw)g.rotate(PI);g.fillText(t,0,0);g.restore()};if(!odw){pis(l,p,N-f0*.5);pis(n,f0*.46,p)}else{pis(l,p,f0*.5);pis(n,N-f0*.46,p)}}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t}
  // 2D: spokojne pola z lekkim słojem, cienki brzeg, współrzędne w rogach pól jak na chess.com
  tekstura2(odw){
    const [,,L,D]=PLANSZE[this.ust.plansza2]||PLANSZE.orzech,im=this.tex['plansza-'+this.ust.plansza2]||this.tex['plansza-orzech'],n=im.width,FF=.66,u=n/(8+2*FF),f0=FF*u,U=150,M=68,c=document.createElement('canvas');c.width=c.height=8*U+2*M;const g=c.getContext('2d');
    g.shadowColor='rgba(0,0,0,.62)';g.shadowBlur=46;g.shadowOffsetY=odw?-14:14;g.fillStyle='#3a2215';g.beginPath();g.roundRect(M-17,M-17,8*U+34,8*U+34,13);g.fill();g.shadowColor='transparent';
    for(let r=0;r<8;r++)for(let f=0;f<8;f++){g.globalAlpha=1;g.fillStyle=(r+f)%2?D:L;g.fillRect(M+f*U,M+r*U,U,U);g.globalAlpha=.34;g.drawImage(im,f0+f*u+2,f0+r*u+2,u-4,u-4,M+f*U,M+r*U,U,U)}g.globalAlpha=1;
    const cl=T.MathUtils?new T.Color(D).multiplyScalar(.62).getStyle():D,tx=(t,x,y,j,al,bl)=>{g.fillStyle=j?cl:L;g.textAlign=al;g.textBaseline=bl;g.save();g.translate(x,y);if(odw)g.rotate(PI);g.fillText(t,0,0);g.restore()};g.font=`700 27px ${KROJ}`;
    for(let i=0;i<8;i++){const l='abcdefgh'[i],n=''+(8-i);if(!odw){tx(l,M+(i+1)*U-8,M+8*U-9,(i+7)%2==0,'right','alphabetic');tx(n,M+8,M+i*U+7,i%2==0,'left','top')}else{tx(l,M+i*U+8,M+9,i%2==0,'right','alphabetic');tx(n,M+8*U-8,M+(i+1)*U-7,(i+7)%2==0,'left','top')}}
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
  budujPlansze(){
    this.top2=new T.Mesh(new T.PlaneGeometry(8+136/150,8+136/150).rotateX(-PI/2),this.mPl=new T.MeshBasicMaterial({transparent:true,depthWrite:false}));this.top2.renderOrder=-1;this.top2.visible=false;this.gr.add(this.top2);
    this.sukno=new T.Mesh(new T.PlaneGeometry(23,12.94).rotateX(-PI/2),new T.MeshBasicMaterial({map:this.tSukno(false)}));this.sukno.position.y=-.2;this.sukno.visible=false;this.s.add(this.sukno);
    this.top=new T.Mesh(new T.PlaneGeometry(9.32,9.32).rotateX(-PI/2),this.mTop=new T.MeshStandardMaterial({roughness:.62,envMapIntensity:.6}));this.top.receiveShadow=true;
    this.rama=new T.Mesh(new T.BoxGeometry(9.32,.42,9.32),new T.MeshStandardMaterial({roughness:.7}));this.rama.position.y=-.215;this.rama.castShadow=this.rama.receiveShadow=true;this.gr.add(this.top,this.rama);this.kolorPlanszy()}
  kolorPlanszy(){this.tx={w:this.tekstura(false),b:this.tekstura(true)};this.tx2={w:this.tekstura2(false),b:this.tekstura2(true)};this.mapa();this.rama.material.color.set((PLANSZE[this.ust.plansza]||PLANSZE.orzech)[1])}
  mapa(){for(const [m,t] of[[this.mTop,this.tx],[this.mPl,this.tx2]]){m.map=t[this.bok];m.needsUpdate=true}}
  stol(){
    const tx=new T.CanvasTexture(this.tex.blat);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.MirroredRepeatWrapping;tx.repeat.set(1.75,1.8);tx.anisotropy=16;
    this.blat=new T.Mesh(new T.BoxGeometry(44,.6,36),[0,1,2,3,4,5].map(i=>new T.MeshPhysicalMaterial(i==2?{map:tx,roughness:.6,envMapIntensity:.6}:{color:'#2a180e',roughness:.5})));this.blat.position.set(0,-.73,-2);this.blat.receiveShadow=true;this.s.add(this.blat);
    const D=this.deko=new T.Group;this.s.add(D);const m=(g,c,r=.4,e={})=>{const o=new T.Mesh(g,new T.MeshPhysicalMaterial({color:c,roughness:r,...e}));o.castShadow=o.receiveShadow=true;return o},Y=-.43;
    // zegar turniejowy z dwiema tarczami
    const z=new T.Group,ks=m(new T.BoxGeometry(3.3,1.45,.8),'#5a3520',.35,{clearcoat:.5});ks.position.y=.78;const pd=m(new T.BoxGeometry(3.5,.14,1),'#2a180e');pd.position.y=.07;z.add(ks,pd);const tar=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#f7ead0';g.fillRect(0,0,256,256);g.translate(128,128);g.fillStyle='#2a180e';for(let i=0;i<60;i++){g.save();g.rotate(i*PI/30);g.fillRect(-1.5,-118,i%5?2:5,i%5?8:18);g.restore()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};const tt=tar();this.wsk=[];
    for(const x of[-.82,.82]){const t=new T.Mesh(new T.CircleGeometry(.54,40),new T.MeshStandardMaterial({map:tt,roughness:.5}));t.position.set(x,.8,.405);const o=m(new T.TorusGeometry(.55,.045,12,48),'#d8a24a',.25,{metalness:1});o.position.copy(t.position);z.add(t,o);[.3,.45].forEach((d,i)=>{const w=new T.Mesh(new T.PlaneGeometry(.045-.012*i,d).translate(0,d/2-.04,0),new T.MeshBasicMaterial({color:'#1b100b'}));w.position.set(x,.8,.415+.004*i);w.rotation.z=x<0?[1.05,.2][i]:[1.3,.9][i];z.add(w);this.wsk.push(w)});const k=m(new T.CylinderGeometry(.09,.09,.2,20),'#d8a24a',.25,{metalness:1});k.position.set(x,1.58+(x<0?.04:-.03),0);z.add(k)}
    z.position.set(3.3,Y,-6.6);z.rotation.y=-.12;D.add(z);
    // szklanka herbaty w koszyczku
    const h=new T.Group,Sz={transmission:0,transparent:true,opacity:.28,clearcoat:1};const sp=m(new T.CylinderGeometry(.85,.6,.12,40),'#efe2c8',.3);sp.position.y=.06;const na=m(new T.CylinderGeometry(.42,.36,.95,32),'#8a3b12',.15,{transparent:true,opacity:.86,emissive:'#5a1e05',emissiveIntensity:.35});na.position.y=.66;const sk=m(new T.CylinderGeometry(.47,.4,1.25,32,1,true),'#ffffff',.05,{...Sz,side:T.DoubleSide});sk.castShadow=false;sk.position.y=.77;const ko=m(new T.CylinderGeometry(.485,.43,.5,32,1,true),'#c9a25a',.3,{metalness:1,side:T.DoubleSide});ko.position.y=.42;const uc=m(new T.TorusGeometry(.24,.045,10,28),'#c9a25a',.3,{metalness:1});uc.position.set(.66,.55,0);h.add(sp,ko,na,sk,uc);h.position.set(-3.7,Y,-6.4);h.rotation.y=-.5;D.add(h);
    // zapis partii i ołówek
    const kc=document.createElement('canvas');kc.width=300;kc.height=420;{const g=kc.getContext('2d');g.fillStyle='#f3e8cf';g.fillRect(0,0,300,420);g.strokeStyle='#7f9a86';g.lineWidth=1.5;for(let i=0;i<17;i++){g.beginPath();g.moveTo(20,70+i*20);g.lineTo(280,70+i*20);g.stroke()}for(const x of[20,55,167,280]){g.beginPath();g.moveTo(x,70);g.lineTo(x,390);g.stroke()}g.fillStyle='#26364a';g.font='italic 15px Georgia';'e4 e5 Sf3 Sc6 Gc4 Gc5 c3 Sf6 d3 d6 O-O O-O We1 a6 Gb3 Ga7'.split(' ').forEach((t,i)=>g.fillText(t,65+(i%2)*112,85+(i>>1)*20));g.fillStyle='#2a180e';g.font='22px Georgia';g.fillText('Zapis partii',22,45)}const kt=new T.CanvasTexture(kc);kt.colorSpace=T.SRGBColorSpace;kt.anisotropy=8;
    const ka=new T.Mesh(new T.PlaneGeometry(3.1,4.3).rotateX(-PI/2),new T.MeshStandardMaterial({map:kt,roughness:.8}));ka.position.set(7.1,Y+.015,-1.2);ka.rotation.y=-.16;ka.receiveShadow=true;const ol=m(new T.CylinderGeometry(.07,.07,2.6,6),'#1f4d3a',.35);ol.rotation.set(PI/2,0,.5);ol.position.set(7.4,Y+.09,.4);D.add(ka,ol)}
  odbicia(){const p=new T.PMREMGenerator(this.r),s=new T.Scene,B=(w,h,x,y,z,c,i)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));o.position.set(x,y,z);o.lookAt(0,0,0);s.add(o)};s.background=new T.Color('#1d130d');B(9,9,-4,11,3,'#ffd9a6',5);for(const x of[-9,0,9])B(5,8,x,6,-15,'#8db4f0',1.6);B(16,5,0,5,16,'#ffb877',1.1);B(5,12,-16,5,0,'#7a4a28',1);B(5,12,16,5,0,'#3f7a5c',.8);this.s.environment=p.fromScene(s,.02).texture;this.s.environmentIntensity=.55}
  znaki(){
    const pl=(w,m)=>{const o=new T.Mesh(w,m);o.rotation.x=-PI/2;o.visible=false;this.gr.add(o);return o};const B=(c,o,e={})=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,...e});
    const kw=new T.PlaneGeometry(1,1),pool=(n,g,m)=>Array.from({length:n},()=>pl(g,m));
    this.zn={ost:pool(2,kw,B('#f2c230',.46)),wyb:pool(1,kw,B('#ffe07a',.62)),kr:pool(28,new T.CircleGeometry(.15,24),B('#0f5a3c',.72)),bi:pool(16,new T.RingGeometry(.4,.49,40),B('#c9331f',.85)),nad:pool(1,new T.RingGeometry(.44,.5,4,1,PI/4),B('#ffffff',.9)),podp:pool(2,kw,B('#2a8cff',.72)),zle:pool(2,kw,B('#d3202f',.62)),dob:pool(2,kw,B('#2f9e4f',.68)),szach:pool(1,new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:kolo('#ff2020'),transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}))};
    this.zn.nad[0].geometry=ramka();this.gs=new T.Group;this.gr.add(this.gs)}
  poloz(k,ls){this.zn[k].forEach((o,i)=>{const s=ls[i];o.visible=!!s;if(s){const [x,z]=xy(s);o.position.set(x,.006+.002*Object.keys(this.zn).indexOf(k),z)}})}
  // wskazanie figury: niebieskie pole, które pulsuje, i dwa podskoki
  wskaz(s){this.poloz('podp',[s]);const o=this.fig[s];if(o&&!this.plaska)this.tween(950,t=>{o.position.y=Math.abs(Math.sin(t*PI*2))*.42*(1-t*.5)},()=>{o.position.y=0});else if(o){const b=o.userData.sp;this.tween(950,t=>b.scale.setScalar(1+Math.abs(Math.sin(t*PI*2))*.16),()=>b.scale.setScalar(1))}}
  // duży znaczek ✓ / ✗ w rogu pola i kolor całego pola
  plakietka(s,ok,zostaw){
    const tx=this.tPl||={ok:znaczek('#1f8f54','M19 34l10 10 19-22'),zle:znaczek('#cf2a1c','M22 22l20 20M42 22l-20 20')};this.zdejmij();const [x,z]=xy(s),d=this.bok=='b'?-1:1;
    const o=this.plk=new T.Sprite(new T.SpriteMaterial({map:ok?tx.ok:tx.zle,depthTest:false,depthWrite:false,transparent:true,toneMapped:false}));o.renderOrder=20;o.position.set(x+.4*d,.12,z-.42*d);this.gr.add(o);const R=.66;o.scale.setScalar(.01);
    this.tween(260,t=>o.scale.setScalar(R*Math.max(.01,ease(t)+.35*Math.sin(t*PI))));this.poloz(ok?'dob':'zle',[s]);if(!zostaw)this.plkT=setTimeout(()=>this.zdejmij(),ok?1100:1700)}
  zdejmij(){clearTimeout(this.plkT);if(this.plk){this.gr.remove(this.plk);this.plk=null}this.poloz('dob',[]);this.poloz('zle',[])}
  czysc(){this.zdejmij();for(const k in this.zn)this.poloz(k,[]);this.strzalki([]);this.userStrz=[];this.odznacz()}
  strzalki(l){this.strz=l;this.rysujStrz()}
  rysujStrz(){
    this.gs.clear();for(const [a,b,c='#1f7ae0'] of [...this.strz,...this.userStrz]){const [x0,z0]=xy(a);const m=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.86,depthWrite:false,toneMapped:false,side:T.DoubleSide});let g;
      if(a==b)g=new T.RingGeometry(.4,.48,40).rotateX(-PI/2);else{const [x1,z1]=xy(b),D=Math.hypot(x1-x0,z1-z0),s=new T.Shape,w=.085,h=.24;s.moveTo(.28,-w);s.lineTo(D-.42,-w);s.lineTo(D-.42,-h);s.lineTo(D-.03,0);s.lineTo(D-.42,h);s.lineTo(D-.42,w);s.lineTo(.28,w);g=new T.ShapeGeometry(s);g.rotateX(-PI/2);g.rotateY(-Math.atan2(z1-z0,x1-x0))}
      const o=new T.Mesh(g,m);o.position.set(x0,.035,z0);o.renderOrder=5;this.gs.add(o)}}
  nowa(c,s){
    const k=c==c.toUpperCase()?'w':'b',t=c.toUpperCase(),o=new T.Group,b=new T.Group;for(const q of this.geo[t]){const m=new T.Mesh(q.geometry,this.mat[k][q.n]);m.castShadow=m.receiveShadow=true;b.add(m)}
    b.rotation.y=(k=='w'?PI/2:-PI/2)+(t=='N'?(k=='w'?.95:-.95):0);if(this.kom=='klasyczne'&&(t=='B'||t=='K'))b.rotation.y+=PI/2;b.scale.setScalar(.98);
    const sp=new T.Mesh(this.gSp||=new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:this.ikony[k+t],transparent:true,toneMapped:false,depthWrite:false}));sp.position.y=.05;sp.renderOrder=4;o.add(b,sp);
    const hb=new T.Mesh(this['hb'+t]||=new T.CylinderGeometry(.3,.38,this.wys[t],10).translate(0,this.wys[t]/2,0),this.niew||=new T.MeshBasicMaterial({visible:false}));o.add(hb);
    o.userData={c,k,t,b,sp,hb};const [x,z]=xy(s);o.position.set(x,0,z);this.gr.add(o);this.trybFig(o);return o}
  trybFig(o){const u=o.userData;u.b.visible=!this.plaska;u.sp.visible=this.plaska;u.sp.rotation.y=this.bok=='b'?PI:0}
  tween(d,f,k){const a={t:0,d:d/1000,f,k};if(d<=0){f(1);k?.();return Promise.resolve()}this.an.push(a);return new Promise(r=>a.r=r)}
  koniecAnim(){const l=this.an;this.an=[];l.forEach(a=>{a.f(1);a.k?.();a.r?.()})}
  // ustaw pozycję; ruch={from,to} pomaga dobrać animację
  ustaw(fen,{ruch,czas=230,dzwiek=true,szach}={}){
    this.koniecAnim();const m=fenMapa(fen),st=this.fig,nw={};for(const s in st)if(st[s].userData.mat){const o=st[s];o.userData.mat=false;o.rotation.z=0;o.position.y=0;this.trybFig(o)}const wolne=[],brak=[];
    for(const s in st)if(m[s]===st[s].userData.c&&!(ruch&&s==ruch.to&&st[ruch.from]?.userData.c==m[s]&&m[ruch.from]!==m[s])){nw[s]=st[s];const [x,z]=xy(s);st[s].position.set(x,0,z)}else wolne.push(s);
    for(const s in m)if(!nw[s])brak.push(s);
    let bicie=false;const r=[];brak.sort((a,b)=>(b==ruch?.to)-(a==ruch?.to));
    for(const s of brak){let i=-1;if(ruch&&s==ruch.to&&st[ruch.from])i=wolne.indexOf(ruch.from);if(i<0){const [x,z]=xy(s);let bd=99;wolne.forEach((q,j)=>{if(st[q].userData.c==m[s]&&q!=ruch?.from){const [a,b]=xy(q),d=Math.hypot(a-x,b-z);if(d<bd){bd=d;i=j}}})}
      if(i>=0){const q=wolne.splice(i,1)[0],o=st[q];nw[s]=o;r.push([o,s,m[s]])}else{const o=nw[s]=this.nowa(m[s],s);if(czas>0){o.scale.setScalar(.01);this.tween(260,t=>o.scale.setScalar(Math.max(.01,1+.12*Math.sin(t*PI)-(1-t))))}}}
    for(const q of wolne){bicie=true;const o=st[q];if(czas<=0||!ruch){this.gr.remove(o);continue}const v=[(Math.random()-.5)*2.2,(Math.random()-.5)*2.2];setTimeout(()=>{if(ruch)this.pyl(o.position,o.userData.k=='w'?'#f0e8d6':'#6a5a48',14);this.tween(300,t=>{o.position.y=Math.sin(t*PI)*.8;o.rotation.x=v[0]*t;o.rotation.z=v[1]*t;o.scale.setScalar(1-t*t)},()=>this.gr.remove(o))},czas*.6)}
    this.fig=nw;const [prom]=r.filter(([o,,c])=>o.userData.c!=c);
    for(const [o,s,c] of r){const [x1,z1]=xy(s),x0=o.position.x,z0=o.position.z,y0=o.position.y,D=Math.hypot(x1-x0,z1-z0),t=o.userData.t,hop=this.plaska?0:t=='N'?.9:Math.min(.35,.12+D*.05);
      this.tween(D<.02&&y0<.02?0:czas*(1+Math.min(.5,D*.06)),q=>{const e=ease(q);o.position.set(x0+(x1-x0)*e,y0*(1-e)+Math.sin(e*PI)*hop,z0+(z1-z0)*e)},()=>{if(o.userData.c!=c&&nw[s]===o){this.gr.remove(o);const n=nw[s]=this.nowa(c,s);this.pyl(n.position,'#ffd23c',30);this.tween(300,t=>n.scale.setScalar(.6+.4*t+.2*Math.sin(t*PI)))}else if(!this.plaska)this.tween(130,t=>o.scale.y=1-.08*Math.sin(t*PI))})}
    if(dzwiek&&ruch)setTimeout(()=>dzw(szach?'szach':prom?'przemiana':bicie?'bicie':'ruch'),czas*.75)
    this.poloz('ost',ruch?[ruch.from,ruch.to]:[]);return new Promise(q=>setTimeout(q,czas*1.35))}
  szach(s){this.poloz('szach',s?[s]:[])}
  matuj(s){const o=this.fig[s];if(!o)return;o.userData.mat=true;const d=Math.random()<.5?1:-1;this.tween(900,t=>{const e=t<.7?Math.pow(t/.7,2):1-Math.sin((t-.7)/.3*PI)*.08;if(!this.plaska){o.rotation.z=d*e*1.42;o.position.y=.24*e}else o.userData.sp.rotation.y=(this.bok=='b'?PI:0)+d*e*1.4})}
  fajerwerki(){let n=0;const f=()=>{for(let j=0;j<2;j++)this.pyl({x:(Math.random()-.5)*8,y:1.5+Math.random()*2.5,z:(Math.random()-.5)*6},['#ffd98a','#e2a94f','#fff3d6','#2f8a62','#c9732f'][n%5],46,3.6);if(++n<9)setTimeout(f,230)};f()}
  wstrzas(s){const o=this.fig[s];if(o){const [x]=xy(s);this.tween(320,t=>o.position.x=x+Math.sin(t*PI*5)*.1*(1-t))}}
  iskryInit(){const N=this.iN=900;this.iG=new T.BufferGeometry;this.iP=new Float32Array(N*3).fill(-99);this.iC=new Float32Array(N*3);this.iV=new Float32Array(N*3);this.iL=new Float32Array(N);this.iG.setAttribute('position',new T.BufferAttribute(this.iP,3));this.iG.setAttribute('color',new T.BufferAttribute(this.iC,3));this.iK=0;const p=new T.Points(this.iG,new T.PointsMaterial({size:.13,vertexColors:true,map:kolo('#fff'),transparent:true,depthWrite:false}));p.frustumCulled=false;this.gr.add(p)}
  pyl(p,c,n,v=1.7){const k=new T.Color(c);for(let j=0;j<n;j++){const i=this.iK=(this.iK+1)%this.iN,a=Math.random()*6.28,b=Math.random();this.iP.set([p.x,(p.y||0)+.15,p.z],i*3);this.iC.set([k.r,k.g,k.b],i*3);this.iV.set([Math.cos(a)*v*b,(.6+Math.random())*v,Math.sin(a)*v*b],i*3);this.iL[i]=.7+Math.random()*.7}}
  obroc(b){if(b)this.bok=b;else this.bok=this.bok=='w'?'b':'w';this.odznacz();this.mapa();const a=this.gr.rotation.y,c=this.bok=='b'?PI:0;this.dT=this.dP=0;if(Math.abs(a-c)>.01)this.tween(600,t=>this.gr.rotation.y=a+(c-a)*ease(t));Object.values(this.fig).forEach(o=>this.trybFig(o))}
  tryb2D(p){this.plaska=p;for(const o of[this.top,this.rama,this.blat])o.visible=!p;this.top2.visible=this.sukno.visible=p;this.dT=this.dP=0;this.zoom=1;this.deko.visible=!p;Object.values(this.fig).forEach(o=>this.trybFig(o));this.dopasuj()}
  // --- mysz ---
  mysz(){
    const ray=new T.Raycaster,n=new T.Vector2,pl=new T.Plane(new T.Vector3(0,1,0),0),v=new T.Vector3;
    const poz=(e,h=0)=>{n.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(n,this.kam);pl.constant=-h;return ray.ray.intersectPlane(pl,v)?this.gr.worldToLocal(v.clone()):null};
    const pole=e=>{const p=poz(e);return p?sq(p.x,p.z):null},fig=e=>{poz(e);if(this.plaska)return pole(e);const h=ray.intersectObjects(Object.values(this.fig).map(o=>o.userData.hb))[0];return h?Object.keys(this.fig).find(s=>this.fig[s]===h.object.parent):null};
    let dr=null,orb=null,pr=null,bezK=false;const c=this.cv;
    // prawy przycisk w trakcie przeciągania anuluje ruch (przy wciśniętym lewym przeglądarka nie wysyła pointerdown, tylko mousedown)
    c.addEventListener('mousedown',e=>{if(e.button!=2||!dr)return;const d=dr;dr=null;pr=null;d.o.userData.sp.renderOrder=4;this.odznacz();c.style.cursor='default';addEventListener('contextmenu',e=>e.preventDefault(),{once:true,capture:true});const [x,z]=xy(d.s),a=d.o.position.clone();this.tween(140,t=>d.o.position.set(a.x+(x-a.x)*t,a.y*(1-t),a.z+(z-a.z)*t))});c.addEventListener('contextmenu',e=>e.preventDefault());
    c.addEventListener('pointerdown',e=>{if(!this.widoczna)return;const a=pole(e),b=fig(e);
      if(e.button==2){pr=a;bezK=!!this.wyb;if(bezK)this.odznacz();return}if(e.button)return;c.setPointerCapture(e.pointerId);if(this.userStrz.length){this.userStrz=[];this.rysujStrz()}
      if(this.naPole){if(a||b)this.naPole(a,b);return}
      if(this.wyb){const d=this.dests.get(this.wyb)||[],t=[b,a].find(q=>q&&q!=this.wyb&&d.includes(q));if(t){this.probuj(this.wyb,t);return}}
      const w=[b,a].find(q=>q&&this.dests.has(q));if(w){const by=this.wyb==w;this.zaznacz(w);dr={s:w,o:this.fig[w],x:e.clientX,y:e.clientY,by,r:false};return}
      this.odznacz();if(!a&&!b)orb={x:e.clientX,y:e.clientY}});
    c.addEventListener('pointermove',e=>{this.mx=e.clientX/innerWidth*2-1;this.my=e.clientY/innerHeight*2-1;if(!this.widoczna)return;
      if(dr){if(!dr.r&&Math.hypot(e.clientX-dr.x,e.clientY-dr.y)>5)dr.r=true;if(dr.r){const h=this.plaska?0:.42,p=poz(e,h);if(p){dr.o.position.set(p.x,h,p.z);dr.o.userData.sp.renderOrder=9;const q=pole(e);this.poloz('nad',q&&this.dests.get(dr.s)?.includes(q)?[q]:[])}}return}
      if(orb&&!this.plaska){this.dT-=(e.clientX-orb.x)*.004;this.dP=Math.max(-.5,Math.min(.55,this.dP-(e.clientY-orb.y)*.003));orb={x:e.clientX,y:e.clientY};return}
      if(this.naPole){const q=fig(e)||pole(e);this.poloz('nad',q?[q]:[]);c.style.cursor=q?'pointer':'default';return}
      const q=[fig(e),pole(e)].find(q=>q&&(this.dests.has(q)||this.wyb&&this.dests.get(this.wyb)?.includes(q)));c.style.cursor=q?'pointer':'default'});
    const pu=e=>{if(e.button==2&&pr){const a=pole(e);if(a&&!(bezK&&a==pr)){const i=this.userStrz.findIndex(s=>s[0]==pr&&s[1]==a);i>=0?this.userStrz.splice(i,1):this.userStrz.push([pr,a,'#f0a500']);this.rysujStrz()}pr=null;return}
      if(dr){const d=dr;dr=null;this.poloz('nad',[]);d.o.userData.sp.renderOrder=4;if(d.r){const q=pole(e);if(q&&q!=d.s&&this.dests.get(d.s)?.includes(q)){this.probuj(d.s,q,true);return}const [x,z]=xy(d.s),a=d.o.position.clone();this.tween(140,t=>d.o.position.set(a.x+(x-a.x)*t,a.y*(1-t),a.z+(z-a.z)*t))}else if(d.by)this.odznacz()}orb=null};
    c.addEventListener('pointerup',pu);c.addEventListener('pointercancel',pu);c.addEventListener('dblclick',e=>{if(!pole(e)){this.dT=this.dP=0;this.zoom=1}});c.addEventListener('wheel',e=>{if(this.widoczna&&!this.plaska)this.zoom=Math.max(.65,Math.min(1.35,this.zoom*(1+e.deltaY*.0006)))},{passive:true})}
  // wjazd kamery po dosiadnięciu się do stołu
  wjazd(){const c=this.vc,v=this.v;c.r=v.r*(this.plaska?1.35:2.1);if(!this.plaska)c.phi=v.phi+.35}
  zaznacz(s){this.wyb=s;this.poloz('wyb',[s]);if(this.ust.podpowiedziRuchow!==false){const d=this.dests.get(s)||[];this.poloz('kr',d.filter(q=>!this.fig[q]));this.poloz('bi',d.filter(q=>this.fig[q]))}}
  odznacz(){this.wyb=null;['wyb','kr','bi','nad'].forEach(k=>this.poloz(k,[]))}
  probuj(a,b,przec){this.odznacz();const o=this.fig[a];const wroc=()=>{const [x,z]=xy(a);if(o&&this.fig[a]===o)o.position.set(x,0,z)};Promise.resolve(this.naRuch?.(a,b,przec)).then(ok=>{if(ok===false)wroc()})}
  klatka(ts){
    this.r.toneMapping=this.plaska&&this.widoczna?T.NoToneMapping:T.NeutralToneMapping;const dt=Math.min(.05,(ts-this.zegar)/1000);this.zegar=ts;const l=this.an;for(const a of [...l]){a.t+=dt/a.d;a.f(Math.min(1,a.t));if(a.t>=1){const i=this.an.indexOf(a);if(i>=0)this.an.splice(i,1);a.k?.();a.r?.()}}
    const k=1-Math.exp(-dt*7),c=this.vc,v=this.v;c.phi+=(v.phi+(this.plaska?0:this.dP)-c.phi)*k;c.th+=(this.dT-c.th)*k;for(const q of['r','fov','sx','sy'])c[q]+=(v[q]-c[q])*k;const r=c.r*this.zoom,p=Math.max(.0005,c.phi);
    this.kam.fov=c.fov;this.kam.aspect=innerWidth/innerHeight;this.kam.position.set(Math.sin(p)*Math.sin(c.th)*r,Math.cos(p)*r,Math.sin(p)*Math.cos(c.th)*r);this.kam.lookAt(0,0,0);this.kam.setViewOffset(innerWidth,innerHeight,c.sx,c.sy,innerWidth,innerHeight);
    this.sw.krok(dt,this.mx,this.my);
    if(this.zn.podp[0].visible)this.zn.podp[0].material.opacity=.6+.24*Math.sin(ts*.005);
    if(this.zn.szach[0].visible)this.zn.szach[0].material.opacity=.75+.25*Math.sin(ts*.006);
    for(let i=0;i<this.iN;i++)if(this.iL[i]>0){this.iL[i]-=dt;const j=i*3;this.iV[j+1]-=6*dt;for(let q=0;q<3;q++)this.iP[j+q]+=this.iV[j+q]*dt;if(this.iP[j+1]<.05){this.iP[j+1]=.05;this.iV[j]*=.8;this.iV[j+2]*=.8}if(this.iL[i]<=0)this.iP[j+1]=-99}this.iG.attributes.position.needsUpdate=true;this.iG.attributes.color.needsUpdate=true;
    this.pB.enabled=this.widoczna;this.comp.render(dt)}
}
function znaczek(tlo,d){const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');g.scale(3,3);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=9;g.fillStyle='#fff';g.beginPath();g.arc(32,32,27,0,7);g.fill();g.shadowBlur=0;g.fillStyle=tlo;g.beginPath();g.arc(32,32,24,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function ramka(){const s=new T.Shape([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(p=>new T.Vector2(...p)));s.holes.push(new T.Path([[-.44,-.44],[-.44,.44],[.44,.44],[.44,-.44]].map(p=>new T.Vector2(...p))));return new T.ShapeGeometry(s)}
