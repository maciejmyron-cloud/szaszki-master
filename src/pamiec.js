// Postęp zapisany w przeglądarce (localStorage).
const KEY='szaszki-master-1';
const D=()=>({v:1,eloZad:1200,eloGra:1100,cc:{user:'',rapid:null,reczny:1100},ust:{widok:typeof innerWidth!='undefined'&&innerWidth<700?'2d':'3d',plansza:'orzech',jakosc:'wysoka',glos:.7,dzwiek:true,deszcz:true,mowa:true,muzyka:1,podpowiedziRuchow:true,figury:'klasyczne',figury2d:'staunton',pora:'auto',termometr:true},hist:[],zad:{n:0,ok:0,widziane:{}},motywy:{},powt:{},otw:{},konc:{},lekcje:{},kursy:{},kpow:{},partie:[],wlasne:[],bledy:{},dni:{},zryw:0,trwa:null,toku:{l:{},k:{},o:{},c:{},ost:{}},stoly:{},tr:{d:'',wl:false,pom:{},k:null},wyb:{tc:'600+0'},wybO:{}});
const mer=(a,b)=>{for(const k in b)if(b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=='object')mer(a[k],b[k]);else a[k]=b[k];return a};
export let S=D();try{const x=localStorage.getItem(KEY);if(x)S=mer(D(),JSON.parse(x))}catch{}S.ust.plansza2||=S.ust.plansza;
let poZapisie=null;export const naZapis=f=>poZapisie=f;
// cicho = sam licznik czasu, nie wywołuje wysyłki do bazy
let poDniu=null;export const naDzien=f=>poDniu=f;
export function zapisz(cicho){const d=S.dni[data()];if(d&&!d.zal&&zaliczony(d)){d.zal=1;poDniu?.()}if(!cicho){S.c=Date.now();poZapisie?.()}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){console.warn('zapis',e)}}
export function wczytaj(t){const x=JSON.parse(t);if(!x||x.v!=1||!x.ust)throw Error('To nie jest plik postępu.');x.c=Date.now();localStorage.setItem(KEY,JSON.stringify(x));localStorage.setItem(KEY+'-chmura',x.c)}
// postęp z drugiego urządzenia: zastępuje bieżący (ustawienia ekranu i dźwięku zostają), poprzedni ląduje w kopii
export function zastosuj(x,c){try{localStorage.setItem(KEY+'-kopia',JSON.stringify(S))}catch{}const n=mer(D(),x),u=S.ust;for(const k in S)delete S[k];Object.assign(S,n,{ust:u,c});zapisz(true)}
let zn=0;export const znacznik=v=>{if(v!=null)zn=v;try{if(v!=null)localStorage.setItem(KEY+'-chmura',v);return Math.max(zn,+localStorage.getItem(KEY+'-chmura')||0)}catch{return zn}};
export function zerujZnacznik(){zn=0;try{localStorage.removeItem(KEY+'-chmura')}catch{}}
export const eksport=()=>JSON.stringify(S);export function reset(){localStorage.removeItem(KEY)}
export const data=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const zaDni=n=>{const d=new Date;d.setDate(d.getDate()+n);return data(d)};
export const dzien=()=>S.dni[data()]||={zad:0,ok:0,partie:0,otw:0,konc:0,powt:0,ana:0};
// przerwane lekcje, końcówki i linie: t = l/k/o/c (lekcja, końcówka, otwarcie, rozdział kursu); ost = to, co otworzyć od razu po wejściu w dział
export const przerwij=(t,id,x)=>{S.toku[t][id]={...x,c:Date.now()};zapisz()};
export const skonczone=(t,id)=>{delete S.toku[t][id];if(S.toku.ost[t]==id)S.toku.ost[t]=null;zapisz()};
export const otworz=(t,id)=>{S.toku.ost[t]=id;zapisz()};
export const ostatnie=t=>Object.entries(t?{[t]:S.toku[t]}:{l:S.toku.l,k:S.toku.k,o:S.toku.o,c:S.toku.c}).flatMap(([t,o])=>Object.entries(o).map(([id,x])=>({t,id,...x}))).sort((a,b)=>b.c-a.c);
export const wysokosc=()=>Math.round(S.cc.rapid??S.cc.reczny??1100);
// dzień liczy się do serii: 5 zadań albo partia, linia otwarcia, lekcja, końcówka
export const zaliczony=x=>!!x&&!!(x.zad>=5||x.partie||x.otw||x.konc);
export function rekord(){let n=0,m=0,p=null;for(const k of Object.keys(S.dni).sort()){if(!zaliczony(S.dni[k]))continue;if(p){const d=new Date(p+'T12:00');d.setDate(d.getDate()+1);n=data(d)==k?n+1:1}else n=1;p=k;m=Math.max(m,n)}return m}
export function seria(){let n=0;const d=new Date;const ok=k=>zaliczony(S.dni[k]);if(!ok(data(d)))d.setDate(d.getDate()-1);while(ok(data(d))){n++;d.setDate(d.getDate()-1)}return n}
// lz = zadania dnia po kolei [czysto, sekundy], tc = sekundy w krokach treningu; lista zadań potrzebna tylko dziś
for(const k in S.dni)if(k!=data())delete S.dni[k].lz;
// powtórki: pudełka 1,3,7,16,35 dni
const PUD=[0,1,3,7,16,35];export function powtorka(o,id,dobrze){const x=o[id]||{b:0};x.b=dobrze?Math.min(5,x.b+1):1;x.d=zaDni(dobrze?PUD[x.b]:0);x.n=(x.n||0)+1;o[id]=x}
export const zalegle=o=>Object.keys(o).filter(k=>o[k].d<=data()&&o[k].b<5);
export const eloNowe=(e,o,w,k)=>Math.max(400,Math.round(e+k*(w-1/(1+10**((o-e)/400)))));

for(const k in S.lekcje)if(S.lekcje[k]===1)S.lekcje[k]={b:1,d:data(),n:1}; // stary zapis lekcji: od razu do powtórki
