// Trening dnia: sześć kroków jednym ciągiem. Każdy dział dostaje pasek z postępem i przycisk „Dalej”. Do tego seria dni z rzędu.
import {A,btn,modal,toast,globalne} from './ui.js';
import {S,zapisz,dzien,data,zalegle,ostatnie,wysokosc,seria,rekord,zaliczony,naDzien} from './pamiec.js';
import {ETAPY,LEKCJE,MOTYWY} from './lekcje.js';import {KONCOWKI} from './koncowki.js';import {OTWARCIA} from './otwarcia.js';import {kursDnia} from './kursy.js';import {linie,linieDebiutu,opisToku} from './nauka.js';import {motywStan,stanZ,mmss} from './zadania.js';import {znakD} from './ikony.js';import {przyStole} from './boty.js';import {nrStolu} from './sala.js';import {zegar} from './czas.js';import {dzw} from './dzwiek.js';import {TT} from './kwestie.js';
export const etapTeraz=()=>Math.max(0,Math.min(6,Math.floor((wysokosc()-1100)/100)));
// wymagania etapu i
export const zad=i=>{const e=ETAPY[i],r=[];
  for(const m of e.motywy){const s=motywStan(m);r.push({t:`${MOTYWY[m][0]}: 25 zadań, skuteczność 75%`,p:Math.min(1,s.n/25)*.5+Math.min(1,s.p/.75)*(s.n?Math.min(1,s.n/25)*.5:0),a:'zadania/m-'+m})}
  for(const l of LEKCJE.filter(l=>l.etap==i))r.push({t:'Lekcja: '+l.nazwa,p:S.lekcje[l.id]?1:0,a:'lekcje/l-'+l.id});
  for(const k of KONCOWKI.filter(k=>k.etap==i))r.push({t:'Końcówka: '+k.nazwa,p:S.konc[k.id]?1:0,a:'nauka/k-'+k.id});
  for(const s of i==6?[6,7]:[i])r.push({t:`Stół nr ${8-s}: wygraj z ${przyStole(s).z}`,p:S.stoly[s]?.w?1:0,a:'stol/'+s});
  if(e.otw){const o=OTWARCIA.find(o=>o.id==e.otw),l=linieDebiutu(e.otw);r.push({t:`Otwarcie: ${o.nazwa}, każda linia bez błędu`,p:l.filter(x=>S.otw[x.id]?.b>=2).length/l.length,a:'otwarcia/'+(l.find(x=>!(S.otw[x.id]?.b>=2))||l[0]).id})}return r};
// ---------- kroki dnia ----------
const ILE=15,POWT=12,GDZIE={zad:['zadania'],powt:['zadania'],otw:['otwarcia'],lek:['lekcje','nauka','kursy'],par:['gra'],ana:['analiza']},KR={zad:'zadania',powt:'powtórka błędów',otw:'otwarcie',lek:'lekcja',par:'partia',ana:'analiza'};
export const ZNAK={zad:'zadania',powt:'powt',otw:'otwarcia',lek:'lekcje',par:'gra',ana:'analiza'};const NAZ={zad:'Zadania',powt:'Powtórka błędów',otw:'Otwarcie',lek:'Lekcja',par:'Partia',ana:'Analiza'};
// czas treningu: jeden krok albo razem
export const czT=A.czT=k=>{const t=dzien().tc||{};return k?t[k]||0:Object.values(t).reduce((a,b)=>a+b,0)};
A.krokT=()=>trwaT()&&GDZIE[S.tr.k]?.includes(A.widok)?S.tr.k:null;
// debiut, którego ostatnio się uczyłeś, prowadzimy do końca, zanim wrócimy do debiutu z etapu
const ciag=()=>{const l=linie.find(l=>l.o.id==S.toku.ost.os&&!S.otw[l.id]);return l&&{t:'Otwarcie: '+l.o.nazwa,a:'otwarcia/'+l.id}};
const naj=(l,f)=>[...l].sort((a,b)=>f(a)-f(b))[0];
export function kroki(){
  const d=dzien(),z=zad(etapTeraz()),brak=w=>z.find(x=>x.p<1&&w.test(x.t)),pw=zalegle(S.powt).length,po=zalegle(S.otw).length,pl=zalegle(S.lekcje).length,x=ostatnie(),lk=x.find(q=>q.t!='o'),oo=x.find(q=>q.t=='o'),ol=lk&&opisToku(lk),oz=oo&&opisToku(oo),ot=ciag()||brak(/^Otw/),nk=brak(/^(Lek|Koń)/),pom=S.tr.d==data()?S.tr.pom:{},ile=pw&&d.powt<POWT?Math.min(pw,POWT-d.powt):0;
  const kon=naj(KONCOWKI,k=>S.konc[k.id]||0),ks=kursDnia(),ksT=ks&&(!nk||new Date().getDate()%2==0);
  return[
    {id:'zad',t:ILE+' zadań',p:d.zad/ILE,n:`${Math.min(ILE,d.zad)} z ${ILE}`,a:'zadania/rank'},
    {id:'powt',t:'Powtórka błędów',p:ile?d.powt/(d.powt+ile)*.99:d.zad>=ILE||d.powt||S.tr.d==data()&&S.tr.bez?1:0,n:ile?ile:'',a:'zadania/powtorki'},
    {id:'otw',p:d.otw?1:0,n:!d.otw&&oz?oz.m:'',...(d.otw?{t:'Otwarcie'}:oz?{t:'Dokończ: '+oz.t}:po?{t:'Powtórka otwarcia'}:ot?{t:ot.t.replace(/, każda.*$/,'')}:{t:'Otwarcie z pamięci'}),a:oz?oz.a:po?'otwarcia/powt':ot?ot.a:'otwarcia/'+naj(linie,l=>S.otw[l.id]?.b||0).id},
    {id:'lek',p:!pl&&d.konc?1:0,n:pl>1?pl:pl||d.konc||!ol?'':ol.m,...(pl?{t:'Powtórka lekcji',a:'lekcje/powt'}:d.konc?{t:'Lekcja albo końcówka',a:'lekcje'}:ol?{t:'Dokończ: '+ol.t.replace(/^(Lek|Koń|Kur)/,m=>m.toLowerCase()),a:ol.a}:ksT?ks:nk?{t:nk.t,a:nk.a}:{t:'Końcówka: '+kon.nazwa,a:'nauka/k-'+kon.id})},
    {id:'par',p:d.partie?1:0,n:d.partie||S.trwa?'':przyStole(nrStolu(wysokosc())).n,t:S.trwa&&!d.partie?'Dokończ partię':'Partia 10 minut',a:S.trwa?'gra':'gra/dzis'},
    {id:'ana',p:d.ana?1:0,n:'',t:'Analiza partii',a:'analiza/ost'}].map(k=>({...k,p:Math.min(1,k.p),pom:!!pom[k.id]}))}
export const biez=()=>kroki().find(k=>k.p<1&&!k.pom);
export const trwaT=()=>S.tr.wl&&S.tr.d==data();
const ten=()=>kroki().find(k=>k.id==S.tr.k);
// czy krok, w którym właśnie jesteśmy, jest już zrobiony
export const gotowyT=()=>{if(!trwaT()||!GDZIE[S.tr.k]?.includes(A.widok))return false;const k=ten();return k.p>=1||k.pom};
export const dalejT=(c='duzy')=>{const n=biez();return btn(n?'Dalej: '+KR[n.id]:'Zakończ trening','trd',c)};
// nie ma dziś żadnych błędów do powtórki: krok zaliczony, idziemy dalej
export const bezPowt=()=>{S.tr.bez=1;toast('Nie masz dziś błędów do powtórki.');idzT()};
let wst=null;export const wstepT=id=>{if(wst!=id)return null;wst=null;return TT[id]?['spokoj',TT[id]]:null};
export function zacznij(id){if(S.tr.d!=data())S.tr={d:data(),wl:false,pom:{},k:null};if(id)delete S.tr.pom[id];S.tr.wl=true;S.tr.k=null;idzT(id)}
export function idzT(id){modal();const k=id?kroki().find(k=>k.id==id):biez();if(!k)return koniecT();if(S.tr.k!=k.id)wst=k.id;S.tr.k=k.id;zapisz();const [w,...r]=k.a.split('/');A.idz(w,r.join('/')||undefined)}
function koniecT(){const l=kroki(),pom=l.filter(k=>k.p<1).length,d=dzien(),n=seria(),cz=(d.lz||[]).map(x=>x[1]).filter(Boolean),sr=cz.length&&cz.reduce((a,b)=>a+b)/cz.length;S.tr.wl=false;if(!pom)d.pelny=1;zapisz();dzw('wygrana');A.idz('klub');
  modal(`${n?`<div class="fin">${PLOM}<b>${n}</b></div>`:''}<h3>${pom?'Na dziś wystarczy':'Trening dnia zrobiony'}</h3>${n>1&&n>=rekord()?'<p>Rekord serii.</p>':''}<div class="wyn">${l.map(k=>`<div>${znakD(ZNAK[k.id])}<span>${NAZ[k.id]}${k.id=='zad'&&d.zad?`<small>${d.ok} z ${d.zad} bez błędu${sr?`, średnio ${zegar(sr)}`:''}</small>`:''}</span><b>${k.p<1?'pominięte':czT(k.id)>=1?zegar(czT(k.id)):'✓'}</b></div>`).join('')}<div class="raz"><span>Razem</span><b>${zegar(czT())}</b></div></div><div class="rzad">${btn('Gotowe','zamknij','duzy')}</div>`)}
Object.assign(globalne,{trd:()=>idzT(),trw:()=>idzT(S.tr.k),trp:()=>{S.tr.pom[S.tr.k]=1;idzT()},trs:()=>{S.tr.wl=false;zapisz();A.idz('klub');toast('Przerwa. Trening czeka w klubie.')},tr:id=>zacznij(id||undefined)});
// „Zadanie 4 z 15, zostało 11” i pole na każde zadanie: złote = czysto, czerwone = z błędem, obwódka = teraz
export const wiersz=(t,r)=>`<div class="ile"><b>${t}</b><span>${r}</span></div>`,polaZ=l=>`<div class="pola" aria-hidden="true">${l.map(([k,t,p])=>`<i class="${k}" title="${t}">${p?`<u style="width:${p}%"></u>`:''}</i>`).join('')}</div>`;
export function ileZ(id){const d=dzien(),z=stanZ();
  if(id=='powt'){const n=d.powt+(+kroki()[1].n||0),i=Math.min(n-1,d.powt-(z?.kon&&z.wpis?.[0]?1:0));return n<1?'':wiersz(`Powtórka ${Math.max(0,i)+1} z ${n}`,n>d.powt?`zostało ${n-d.powt}`:'zrobione')+polaZ([...Array(n).keys()].map(j=>[j<d.powt?'ok':j==i?'ter':'','Powtórka '+(j+1)]))}
  const l=d.lz||[],od=d.zad-l.length,zap=z?.zap,i=zap?d.zad-1:d.zad,zr=d.zad-(zap&&!z.kon?1:0),wol=!trwaT();if(zr>ILE||zr==ILE&&!zap)return wol?'':wiersz(`${ILE} z ${ILE}`,'zrobione');
  return wiersz(`${wol?'Dziś zadanie':'Zadanie'} ${i+1} z ${ILE}`,zr<ILE?`zostało ${ILE-zr}`:'zrobione')+polaZ([...Array(ILE).keys()].map(j=>{const w=l[j-od];return[(j<d.zad?w&&!w[0]?'zle':'ok':'')+(j==i&&!z?.kon?' ter':''),`Zadanie ${j+1}${w?.[1]?': '+zegar(w[1]):''}`]}))}
// w klubie: pole na każdy krok, wypełnione na tyle, ile zrobione
export const ileK=()=>{const l=kroki(),n=l.filter(k=>k.p>=1).length,t=czT();return l.some(k=>k.p>0)&&n<6||t?wiersz(n<6?`Krok ${l.findIndex(k=>k.p<1&&!k.pom)+1||6} z 6`:'6 z 6',t?`trening <i class="cz-t">${zegar(t)}</i>`:`zostało ${6-n}`)+polaZ(l.map(k=>[k.p>=1?'ok':k.pom?'pom':'',NAZ[k.id],k.p<1?Math.round(k.p*100):0])):''};
// pasek nad panelem w każdym dziale, który bierze udział w treningu
A.pasekT=()=>{if(!trwaT()||!Object.values(GDZIE).flat().includes(A.widok))return'';const l=kroki(),i=l.findIndex(k=>k.id==S.tr.k),k=l[i];if(!k)return'';const tu=GDZIE[k.id].includes(A.widok);
  const zd=k.id=='zad'||k.id=='powt',naz=k.id=='lek'&&{nauka:'Końcówka',kursy:'Kurs'}[A.widok]||NAZ[k.id];
  return`<section class="tren"><div class="gora"><div class="kr6">${l.map((x,j)=>`<i class="${j==i?'ter':x.p>=1?'ok':x.pom?'pom':''}" title="${NAZ[x.id]}">${x.p>=1&&j!=i?'✓':znakD(ZNAK[x.id])}</i>`).join('')}</div>${tu?k.p<1?'<button data-a="trp">Pomiń</button>':'':'<button data-a="trw">Wracam</button>'}<button data-a="trs" class="x" title="Przerwa" aria-label="Przerwa">✕</button></div>${tu?`${zd&&ileZ(k.id)||wiersz(naz,`krok ${i+1} z 6`)}<div class="czs"><span>${zd?`to zadanie <b id="zt">${mmss()}</b>`:`ten krok <b class="cz-k">${zegar(czT(k.id))}</b>`}</span><span>trening <b class="cz-t">${zegar(czT())}</b></span></div>`:''}</section>`};
// ---------- seria dni ----------
export const PLOM='<svg class="plom" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1c1 4-1.500 6-3.500 8.500C6 12.500 4 15 4 18.500 4 23.500 7.600 27 12 27s8-3.500 8-8.500c0-3-1.300-5.300-2.600-7-.5 1.700-1.400 2.700-2.600 3.300C15.300 10 14.500 4.500 12 1z"/><path d="M12 26c-2.600 0-4.400-1.800-4.400-4.200 0-2.300 1.700-3.700 3-5.400.6 1.400 1.500 1.900 2.400 2.700 1.500 1.300 3.400 2.200 3.400 3.900 0 1.900-1.800 3-4.400 3z"/></svg>';
const PROGI=[3,7,14,21,30,50,75,100,150,200,300,365,500,1000];
export function seriaHtml(){const n=seria(),z=zaliczony(dzien()),d=new Date,dz=(d.getDay()+6)%7;d.setDate(d.getDate()-dz);let t='';
  for(let i=0;i<7;i++){const x=S.dni[data(d)];t+=`<i class="${zaliczony(x)?x.pelny?'ok pel':'ok':''} ${i==dz?'dzis':''}"></i>`;d.setDate(d.getDate()+1)}
  return`<section class="seria ${z?'on':''}" title="Dzień zalicza 5 zadań albo jedna partia">${PLOM}<div><b>${n} ${n==1?'dzień':'dni'}</b><span>dziś <i class="cz-d">${zegar(dzien().czas)}</i></span></div><div class="tydz" aria-hidden="true">${t}</div></section>`}
naDzien(()=>{const n=seria();setTimeout(()=>{dzw('przemiana');toast(`${PLOM}<span><b>${PROGI.includes(n)?`Kamień milowy: ${n} dni z rzędu!`:'Dzień zaliczony!'}</b> ${n==1?'Seria się zaczyna.':PROGI.includes(n)?'':`${n} dni z rzędu.`}</span>`,5200)},1100)});
export const slowoT=zr=>zr==6?TT.koniec:zaliczony(dzien())&&TT['s'+seria()]||(zr?null:seria()?TT.seria:TT.start);
