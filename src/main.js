import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {Sala} from './sala.js';import {Plansza} from './plansza.js';import {Silnik} from './silnik.js';import {url,znakD} from './ikony.js';
import {A,$,globalne,modal,toast,btn} from './ui.js';import {S,zapisz,wysokosc} from './pamiec.js';import {ustawDzwiek} from './dzwiek.js';import {ustawMowe,cisza,stanMowy} from './mowa.js';
import {widokGra,zapomnij} from './gra.js';import {widokOnline,onlineTrwa} from './online.js';import {startChmury,WEB,STRONA} from './chmura.js';import {startKonta} from './konto.js';import {widokZadania,klawisz} from './zadania.js';import {widokOtwarcia,widokNauka,widokLekcje,dalejL} from './nauka.js';import {widokKursy,dalejK,stanK} from './kurs.js';import {startCzasu} from './czas.js';import {widokAnaliza,krok,ccRanking} from './analiza.js';import {pakiet} from './pakiety.js';import {pora,jestDzien,przelacz} from './pora.js';import {widokSzlak,widokPostepy,widokUstawienia,etykiety,sluchaj} from './szlak.js';
const WID={klub:['Klub',widokSzlak],gra:['Partia',widokGra],online:['Online',widokOnline],zadania:['Zadania',widokZadania],lekcje:['Lekcje',widokLekcje],kursy:['Kursy',widokKursy],otwarcia:['Otwarcia',widokOtwarcia],nauka:['Końcówki',widokNauka],analiza:['Analiza',widokAnaliza],postepy:['Postępy',widokPostepy],ustawienia:['Ustawienia',widokUstawienia]};
const b64=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer};
const obraz=s=>new Promise((r,x)=>{const i=new Image;i.onload=()=>r(i);i.onerror=x;i.src=s});
A.akcja=(n,f)=>globalne[n]=f;
const DOD=['kursy','otwarcia','nauka','analiza','postepy','ustawienia'];
export const waski=()=>innerWidth<=900&&innerHeight>innerWidth||innerWidth<=640;
function uklad(){const W=innerWidth,H=innerHeight,m=waski(),p=$('#panel').getBoundingClientRect();if(m){const oc=/gra|analiza/.test(A.widok)?12:0;A.pl.ustawWolne({x:6+oc,y:6,w:W-12-oc,h:Math.max(120,p.top-12)});A.sw.uklad(W,H,0,W,p.top+18)}else{const l=$('#nav').getBoundingClientRect().right,n=H<560,z=$('#pora').offsetWidth;A.pl.ustawWolne({x:l+(n?30:48),y:n?4:16,w:p.left-l-(n?38:66),w2:p.left-l-(n?38:72+z),h:H-(n?8:32)});A.sw.uklad(W,H,l,p.left)}
  $('#pora').style.right=W-(m?W:p.left)+(m?8:16)+'px';const o=$('#ocena'),w=A.pl.wolne;o.style.left=(m?4:w.x-(H<560?24:30))+'px';o.style.top=w.y+(m?4:24)+'px';o.style.height=w.h-(m?8:48)+'px'}
A.idz=(w,arg)=>{modal();if(!WID[w])w='klub';if(w=='analiza'&&onlineTrwa()){toast('W trakcie partii online analiza jest wyłączona.');w='online'}A.an.przerwij();if(A.widok!=w||arg)cisza();A.widok=w;document.body.dataset.w=w;zaznaczM();A.pl.widoczna=w!='klub';A.pl.naRuch=A.pl.naPole=null;A.pl.odznacz();A.sw.kadr(w!='klub');WID[w][1](arg);uklad()};
// menu: orzechowa deska ze znakami działów; przełącznik dnia wisi w rogu sali (#pora)
const SLO='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>',KSI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.500 14.800A9 9 0 0 1 9.200 3.500a9 9 0 1 0 11.300 11.300z"/></svg>';
function menu(){$('#pora').innerHTML=SLO+'<u></u>'+KSI;$('#nav').innerHTML=Object.entries(WID).filter(([k])=>k!='postepy'&&k!='ustawienia').map(([k,v])=>`<button data-a="nav:${k}" class="${DOD.includes(k)?'dod':''}">${znakD(k)}<span>${v[0]}</span></button>`).join('')+`<button data-a="wiecej" class="wiec">${znakD('ustawienia')}<span>Więcej</span></button><button data-a="nav:postepy" class="ust">${znakD('postepy')}<span>Postępy</span></button><button data-a="nav:ustawienia" class="ust">${znakD('ustawienia')}<span>Ustawienia</span></button>`;zaznaczM()}
const zaznaczM=()=>document.querySelectorAll('#nav [data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a=='nav:'+A.widok||b.dataset.a=='wiecej'&&DOD.includes(A.widok)));A.menu=menu;
globalne.dn=()=>{modal();przelacz(!jestDzien());if(A.widok=='ustawienia')widokUstawienia()};
globalne.nav=w=>A.idz(w);globalne.wiecej=()=>modal(`<div class="wiecej">${DOD.map(k=>btn(WID[k][0],'nav:'+k)).join('')}${btn(jestDzien()?'Włącz wieczór':'Włącz dzień','dn')}</div>`);
A.odswiezRanking=()=>A.sw.ustawRanking(wysokosc());
// komplet figur 3D: klasyczny jest od razu, pozostałe dochodzą z osobnych plików
const kompl={};const figury=async n=>kompl[n]||=await(async()=>{if(n!='klasyczne')await pakiet(n);const f=await new Promise((r,x)=>new GLTFLoader().parse(b64(n=='klasyczne'?ZASOBY.figury:ZASOBY['f-'+n]),'',r,x)),o={};for(const t of 'PNBRQK'){o[t]=[];f.scene.getObjectByName(t).traverse(m=>{if(m.isMesh)o[t].push({geometry:m.geometry,n:m.material.name})})}return o})();
A.komplet=async n=>{try{const g=await figury(n);if(S.ust.figury==n)A.pl.komplet(g,n)}catch(e){console.warn(e.message);toast('Nie udało się wczytać tych figur.')}};
// komplet figur 2D: SVG na teksturę, bez cieni i poświaty
const ik2={};const figury2=async n=>ik2[n]||=await(async()=>{const o={};await Promise.all([...'wb'].flatMap(k=>[...'PNBRQK'].map(async t=>{const i=await obraz(url(k,t,n)),c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(i,0,0,512,512);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;o[k+t]=x})));return o})();
A.komplet2=async n=>{A.pl.ikony2(await figury2(n))};
(async()=>{
  try{
    document.body.classList.toggle('dzien',jestDzien());
    await Promise.all(['600 20px Szyld','700 20px Szyld','500 20px Druk','700 20px Druk'].map(f=>document.fonts.load(f,'Łąka 123')));
    let nf=S.ust.figury,fig;try{fig=await figury(nf)}catch(e){console.warn(e.message);fig=await figury(nf='klasyczne')}
    const ik=await figury2(S.ust.figury2d),tx={};await Promise.all([...['plansza-orzech','plansza-ciemny','plansza-turniej','blat'].map(async n=>tx[n]=await obraz(ZASOBY[n]))]);
    A.sw=new Sala(ZASOBY.stoly);await A.sw.start(wysokosc(),jestDzien());A.pl=new Plansza($('#gl'),[fig,nf],ik,A.sw,S.ust,tx);A.bot=new Silnik;A.an=new Silnik;ustawDzwiek({glos:S.ust.glos,wl:S.ust.dzwiek,deszcz:S.ust.deszcz});ustawMowe(S.ust);pora();
    menu();startCzasu();sluchaj();
    A.pl.plaska=S.ust.widok=='2d';const [w,...r]=location.hash.slice(1).split('/');A.idz(w||'klub',r.join('/')||undefined);A.sw.kadr(A.widok!='klub',true);A.pl.tryb2D(A.pl.plaska);Object.assign(A.pl.vc,A.pl.v);
    let bl=0;const petla=t=>{requestAnimationFrame(petla);try{A.pl.klatka(t);etykiety()}catch(e){if(!bl++)console.error(e)}};requestAnimationFrame(petla);
    addEventListener('resize',uklad);new ResizeObserver(uklad).observe($('#panel'));requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('gotowe')));
    addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key=='ArrowLeft')krok(-1);else if(e.key=='ArrowRight')krok(1);else if(e.key=='f'||e.key=='F')A.pl.obroc();else if(e.key=='v'||e.key=='V'){S.ust.widok=A.pl.plaska?'3d':'2d';zapisz();A.pl.tryb2D(!A.pl.plaska);if(A.widok=='ustawienia')widokUstawienia()}else if(e.key=='m'||e.key=='M'){S.ust.muzyka=+S.ust.muzyka?0:1;zapisz();ustawMowe(S.ust);toast(S.ust.muzyka?'Muzyka włączona.':'Muzyka wyłączona.');if(A.widok=='ustawienia')widokUstawienia()}else if(e.key==' '){e.preventDefault();dalejL()||dalejK()||klawisz(' ')}else if(e.key=='Escape'){globalne.zamknij();A.pl.odznacz()}});
    Promise.all([A.bot.gotowy,A.an.gotowy]).catch(()=>toast('Silnik szachowy nie wystartował. Otwórz grę w Chrome albo Edge.'));
    if(S.cc.user&&(!WEB||STRONA))ccRanking(S.cc.user).then(()=>{A.odswiezRanking();if(A.widok=='klub')widokSzlak()}).catch(()=>{});
    startChmury(()=>{zapomnij();A.odswiezRanking();toast('Wczytany postęp z drugiego urządzenia.');if(!onlineTrwa())A.idz(A.widok=='ustawienia'?'ustawienia':'klub')}).then(startKonta);
    window.SM=A;A.stanMowy=stanMowy;A.S=S;A.kurs=stanK;
  }catch(e){console.error(e);$('#start p').textContent='Nie udało się uruchomić grafiki 3D. Włącz akcelerację sprzętową w przeglądarce. ('+e.message+')'}
})();
