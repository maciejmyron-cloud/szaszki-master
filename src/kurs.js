// Dział „Kursy”: lista rozdziałów i silnik kroków (linia do zagrania, partia z komentarzem, zadanie, pola, wybór, dogrywka z silnikiem).
import {Chess} from 'chess.js';
import {A,panel,trener,btn,naglowek,plyta,zwin,pasek,ocenaPasek,wolno,pokaz,wykonaj,promocja,czekaj,fig,werdykt,pasekW} from './ui.js';
import {S,zapisz,dzien,powtorka,zalegle,przerwij,skonczone,otworz,ostatnie} from './pamiec.js';import {dzw} from './dzwiek.js';import {cisza} from './mowa.js';
import {KURSY,ROZDZ,nastR,zrobR} from './kursy.js';import {ZK} from './kursy/zadania.js';import {rozbij,idKw} from './kursy/klocki.js';
import {uci,zUci,strata,sanUci,mat,W} from './trener.js';import {trwaT,dalejT,idzT,wiersz,polaZ} from './trening.js';import {film} from './film.js';
let st=null,licz=0,mapa=null;const ran=l=>l[Math.random()*l.length|0];
// pozycja do powtórki po identyfikatorze
const poId=()=>mapa||=new Map(ROZDZ.flatMap(x=>x.r.k.map(k=>[idKw(k),{k,x}])));
const doPowt=()=>zalegle(S.kpow).filter(i=>poId().has(i));
export function widokKursy(arg){if(arg=='powt'&&doPowt().length)return powt();const id=arg?.startsWith('c-')?arg.slice(2):arg?null:S.toku.ost.c;ROZDZ.some(x=>x.id==id)?rozdzial(id):menu()}
function menu(){cisza();st=null;licz++;otworz('c',null);A.pl.czysc();pokaz(new Chess,{czas:0});wolno(null);ocenaPasek(0,false);
  const t=ostatnie('c').find(x=>ROZDZ.some(r=>r.id==x.id)),n=t?ROZDZ.find(r=>r.id==t.id):nastR(),zr=ROZDZ.filter(x=>S.kursy[x.id]).length,pw=doPowt().length;
  panel(naglowek('Kursy',zr?`${zr} z ${ROZDZ.length} rozdziałów`:'')+(n?plyta(t?'Dokończ':zr?'Następny rozdział':'Zacznij',n.r.n,'r:'+n.id,t?`pozycja ${t.i+1} z ${n.r.k.length}`:''):'')+
   `<div class="lista">${pw?`<button class="lin" data-a="powt"><span>Powtórka</span><small>${pw}</small></button>`:''}${KURSY.map(c=>{const z=zrobR(c);return zwin('c-'+c.id,c.n,`<p class="opis">${c.o}</p>`+ROZDZ.filter(x=>x.c==c).map(x=>{const w=S.kursy[x.id],k=S.toku.c[x.id];return`<button class="lin" data-a="r:${x.id}"><span>${x.nr}. ${x.r.n}</span>${k?`<small class="tok">${k.i+1} z ${x.r.k.length}</small>`:w&&w.ok<w.z?`<small>${w.ok} z ${w.z}</small>`:''}<em class="ptak ${w?'on':''}">${w?'✓':''}</em></button>`}).join(''),`${z?z+' z ':''}${c.r.length}`,'kurs')}).join('')}</div>`,{r:id=>rozdzial(id),powt})}
function rozdzial(id,od0){const x=ROZDZ.find(r=>r.id==id),w=od0?null:S.toku.c[id];if(od0)skonczone('c',id);otworz('c',id);const ok=w&&w.i<x.r.k.length;st={x,kr:x.r.k,i:ok?w.i:0,wyn:ok?[...w.w]:[]};krok()}
function powt(){const l=doPowt().slice(0,8).map(i=>poId().get(i));if(!l.length)return menu();otworz('c',null);st={pw:1,l,kr:l.map(q=>q.k),x:l[0].x,i:0,wyn:[]};krok()}
// ---------- krok: przygotowanie pozycji ----------
const mnoga={1:'jednym ruchu',2:'dwóch ruchach',3:'trzech ruchach',4:'czterech ruchach',5:'pięciu ruchach'};
function krok(){const s=st;licz++;A.an.przerwij();cisza();if(s.i>=s.kr.length)return koniecR();const k=s.k=s.kr[s.i];if(s.pw)s.x=s.l[s.i].x;
  Object.assign(s,{blad:0,pod:0,kon:false,fin:false,zaj:false,stoi:false,zl:null,film:null,wer:null,lin:null,p:0,zn:[],zle:[],odp:null,n:0});let fen=k.f;
  if(k.t=='z'){const [f,u]=ZK[k.id];fen=f;s.lin=linia(f,u.split(' ').map((u,i)=>({u,moj:i%2==1})))}else if(k.t=='k')s.lin=linia(fen,k.l.split(' ').map((san,i)=>({san,moj:i%2==0})));else if(k.t=='p')s.lin=linia(fen,rozbij(k.l));
  s.ch=new Chess(fen);s.ja=k.t=='p'?k.ja:k.t=='z'?s.ch.turn()=='w'?'b':'w':s.ch.turn();if(k.t=='w')s.odp=k.w.map((_,i)=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const bi=s.ja=='w'?'Białe':'Czarne';s.msg=['mysli',k.q||(s.x.c.id=='maty'?`${bi} dają mata w ${mnoga[s.lin.length>>1]}.`:`${bi} na ruchu. Znajdź najlepszy ruch.`)];
  A.pl.czysc();if(A.pl.bok!=s.ja)A.pl.obroc(s.ja);pokaz(s.ch,{czas:s.byl?260:0});s.byl=1;ocenaPasek(0,false);A.pl.naRuch=s.lin?ruch:k.t=='g'?ruchG:null;A.pl.naPole=k.t=='o'?pole:null;wolno(null);
  if(!s.pw&&s.i)przerwij('c',s.x.id,{i:s.i,w:s.wyn});rys();if(s.lin)graj();else if(k.t=='g')wolno(s.ch,s.ja)}
const linia=(f,l)=>{const c=new Chess(f);return l.map(x=>{const m=c.move(x.u?zUci(x.u):x.san);return{...x,u:uci(m),san:m.san,bij:m.captured,pr:m.promotion}})};
const tu=(s,q)=>st===s&&q==licz&&A.widok=='kursy';
// ruchy rywala (i te, których się nie zgaduje) idą same; komentarz zatrzymuje partię, chyba że zaraz po nim zgadujesz ty
async function graj(){const s=st,q=licz;s.stoi=false;
  for(;;){const m=s.lin[s.p];if(!m)return gotowe(s.lin.at(-1).u.slice(2,4));if(m.moj){s.zaj=false;wolno(s.ch,s.ja);return rys()}
    s.zaj=true;wolno(null);await czekaj(s.k.t=='p'?620:s.p?480:700);if(!tu(s,q))return;wykonaj(s.ch,zUci(m.u));s.p++;if(m.kom){s.msg=['mysli',m.kom];if(s.lin[s.p]&&!s.lin[s.p].moj)return stan()}}}
const stan=()=>{st.stoi=true;rys()};
async function ruch(a,b,przec){const s=st,q=licz;if(!s||s.kon||s.zaj||s.film)return false;const pr=await promocja(s.ch,a,b);if(pr===null||!tu(s,q))return false;
  const u=a+b+(pr||''),m=s.lin[s.p],fen=s.ch.fen(),t=new Chess(fen);t.move(zUci(u));
  if(u==m.u)return dobry(b,przec);if(t.isCheckmate()){wykonaj(s.ch,zUci(u),przec);s.p=s.lin.length;return gotowe(b)}
  if(s.k.t=='z'||/#/.test(m.san)){zly(fen,u,b);A.pl.wstrzas(a);A.an.go({fen:t.fen(),depth:13}).then(po=>{if(!po||!tu(s,q)||s.ch.fen()!=fen||s.kon||s.film)return;opisz(fen,u,po)});return false}
  // linia i partia: inny dobry ruch też się liczy, a na planszę wraca ten z kursu
  s.zaj=true;s.wer=null;s.zl=null;A.pl.strzalki([]);wykonaj(s.ch,zUci(u),przec);wolno(null);s.msg=['mysli','Sprawdzam...'];rys();const w=new Chess(fen);w.move(zUci(m.u));
  const [x,po,ks]=await Promise.all([A.an.go({fen,depth:14,mpv:2}),A.an.go({fen:t.fen(),depth:14}),A.an.go({fen:w.fen(),depth:14})]);if(!tu(s,q)||!x||!po||!ks)return;const bi=s.ja=='w',ok=strata(x.v,po.v,bi)<1.5||strata(ks.v,po.v,bi)<.5;
  if(!ok)zly(fen,u,b);else{s.wer=[1,'Też dobrze'];s.msg=['radosc',`Też dobrze. Tu gramy <b>${fig(m.san)}</b>.`];dzw('dobrze');werdykt(true,b);rys()}
  await czekaj(ok?1250:950);if(!tu(s,q))return;s.ch.undo();A.pl.zdejmij();pokaz(s.ch,{czas:200});await czekaj(240);if(!tu(s,q))return;s.zaj=false;if(ok)return dobry(m.u.slice(2,4),false,1);wolno(s.ch,s.ja);opisz(fen,u,po)}
function dobry(b,przec,inny){const s=st,m=s.lin[s.p];s.zl=null;A.pl.strzalki([]);A.pl.poloz('podp',[]);wykonaj(s.ch,zUci(m.u),przec);s.p++;s.pod1=0;const os=s.p>=s.lin.length;werdykt(true,b,{zostaw:os,blysk:!inny});if(!inny)s.wer=[1,'Dobry ruch',os?'':'graj dalej'];if(os)return gotowe(b);
  if(m.kom){s.msg=[s.k.t=='p'?'radosc':'mysli',m.kom];if(!s.lin[s.p].moj&&s.lin.slice(s.p).some(x=>x.moj||x.kom)){s.zaj=true;wolno(null);return stan()}}else if(s.k.t=='p')s.msg=['mysli','Co dalej?'];rys();graj()}
function zly(fen,u,b){const s=st;s.blad++;s.zl=null;dzw('zle');werdykt(false,b);s.wer=[0,'Zły ruch','szukaj dalej'];s.msg=['troska',`<b>${fig(sanUci(fen,u))}</b> to nie to.`];rys()}
// co na ten ruch rywal: krótko w dymku, a całość w filmie pod „Pokaż dlaczego”
function opisz(fen,u,po){const s=st,t=new Chess(fen);t.move(zUci(u));const o=po.linie?.[0]?.pv[0];s.msg=['troska',`<b>${fig(sanUci(fen,u))}</b> nie działa.${o?` Rywal odpowiada <b>${fig(sanUci(t.fen(),o))}</b>.`:''} Szukaj dalej.`];s.zl={fen,u,po,msg:s.msg};rys()}
// ---------- koniec kroku ----------
function zysk(s){const c=s.lin.length>>1,i0=s.lin.findIndex(x=>x.moj);if(s.ch.isCheckmate())return s.x.c.id=='maty'?ran(['Mat.','Pięknie.','Tak jest.','Czysta robota.']):`Mat w ${mnoga[Math.max(1,c)]||c+' ruchach'}.`;if(s.ch.isStalemate())return'Pat i remis.';
  let n=0;s.lin.slice(i0).forEach((x,i)=>n+=(i%2?-1:1)*((x.bij?W[x.bij]:0)+(x.pr?W[x.pr]-1:0)));const k=s.lin.at(-1).u.slice(2,4);if(s.ch.moves({verbose:true}).some(m=>m.to==k&&m.captured))n-=W[s.ch.get(k).type];return n>=1?`Zyskujesz ${n==2?'materiał':mat(n)}.`:'Dobrze policzone.'}
function gotowe(b,t){const s=st,k=s.k,id=idKw(k),czy=!s.blad&&!s.pod;s.kon=true;s.zaj=false;s.stoi=false;s.zl=null;wolno(null);A.pl.naPole=null;s.wyn[s.i]=czy?1:0;
  if(k.t!='p'||s.lin.length<16){if(!czy)powtorka(S.kpow,id,false);else if(S.kpow[id]&&S.kpow[id].b<5)powtorka(S.kpow,id,true)}
  if(!s.pw&&s.i+1<s.kr.length)przerwij('c',s.x.id,{i:s.i+1,w:s.wyn});else zapisz();dzw('dobrze');if(b)werdykt(true,b,{zostaw:true});s.wer=[1,czy?'Dobrze':'Zrobione',czy?'':'wróci w powtórkach'];
  s.msg=[czy?'radosc':'spokoj',t||k.a||zysk(s)];rys()}
function koniecR(){const s=st,ok=s.wyn.filter(Boolean).length,z=s.kr.length,c=s.x.c;s.fin=true;s.kon=true;s.k=null;s.wer=[1,'Zrobione',ok<z?`${ok} z ${z} bez błędu`:'bez błędu'];wolno(null);A.pl.naRuch=A.pl.naPole=null;
  if(!s.pw){const w=S.kursy[s.x.id],nowy=!w;S.kursy[s.x.id]={ok:Math.max(ok,w?.ok||0),z,c:Date.now()};skonczone('c',s.x.id);S.toku.ost.c=null;s.caly=nowy&&zrobR(c)==c.r.length}
  dzien().konc++;zapisz();dzw('wygrana');if(ok==z||s.caly)A.pl.fajerwerki();s.msg=s.caly?['radosc',`Cały kurs „${c.n}” za tobą.`]:ok<z?['spokoj',`Pozycje z potknięciem ${z-ok==1?'wróci':'wrócą'} w powtórkach.`.replace('Pozycje z potknięciem wróci','Pozycja z potknięciem wróci')]:['radosc',s.pw?'Wszystko pamiętasz.':'Wszystko bez błędu.'];rys()}
// ---------- pola i wybór ----------
function pole(a,b){const s=st;if(!s||s.kon||s.k.t!='o')return;const p=[b,a].find(x=>x&&s.k.p.includes(x));if(!p){s.blad++;dzw('zle');werdykt(false,b||a);s.wer=[0,'Nie to pole','szukaj dalej'];return rys()}if(s.zn.includes(p))return;s.zn.push(p);A.pl.poloz('podp',[]);A.pl.poloz('dob',s.zn);if(s.zn.length==s.k.p.length)return gotowe();dzw('ruch');s.wer=[1,'Dobrze',`jeszcze ${s.k.p.length-s.zn.length}`];rys()}
function odp(i){const s=st;if(s.kon)return;if(!+i)return gotowe();s.zle.push(+i);s.blad++;dzw('zle');werdykt(false);s.wer=[0,'Nie to','spróbuj jeszcze raz'];rys()}
// ---------- dogrywka z silnikiem ----------
async function ruchG(a,b,przec){const s=st,q=licz;if(!s||s.kon||s.zaj||s.film)return false;const pr=await promocja(s.ch,a,b);if(pr===null||!tu(s,q))return false;const fen=s.ch.fen(),u=a+b+(pr||''),cel=s.k.cel,z=s.ja=='w'?1:-1;s.zaj=true;s.zl=null;s.wer=null;A.pl.strzalki([]);A.pl.poloz('podp',[]);wykonaj(s.ch,zUci(u),przec);s.n++;wolno(null);
  const cofnij=async(po,t)=>{s.blad++;dzw('zle');werdykt(false,b);s.wer=[0,'Zły ruch',cel=='podst'?'to podstawka':cel=='remis'?'remis przepadł':'wygrana uciekła'];s.msg=['troska',t];rys();await czekaj(1100);if(!tu(s,q))return;s.ch.undo();s.n--;A.pl.zdejmij();pokaz(s.ch,{czas:200});s.zaj=false;wolno(s.ch,s.ja);if(po)s.zl={fen,u,po,msg:s.msg};rys()};
  if(s.ch.isGameOver()){if(s.ch.isCheckmate())return gotowe(b,'Mat. '+s.k.a);if(cel=='remis'||cel=='podst')return gotowe(b);return cofnij({linie:[]},s.ch.isStalemate()?'To jest pat, czyli remis. Zostaw rywalowi jakiś ruch.':'To jest remis. Spróbuj inaczej.')}
  // „bez podstawki”: ruch nie może oddać materiału, a rywal gra jeden z kilku rozsądnych ruchów, nie zawsze najlepszy
  if(cel=='podst'){const [x,r]=await Promise.all([A.an.go({fen,depth:14}),A.an.go({fen:s.ch.fen(),depth:14,mpv:4})]);if(!tu(s,q)||!x||!r)return;const o=v=>Math.max(-1200,Math.min(1200,v*z)),n=s.k.n;
   if(o(x.v)-o(r.v)>=150)return cofnij(r,`Po <b>${fig(sanUci(fen,u))}</b> coś tracisz. Rywal odpowiada <b>${fig(sanUci(s.ch.fen(),r.linie[0].pv[0]))}</b>.`);
   if(s.n>=n)return gotowe(b);await czekaj(260);if(!tu(s,q))return;wykonaj(s.ch,zUci(ran(r.linie.filter(w=>Math.abs(o(w.v)-o(r.v))<60)).pv[0]));s.zaj=false;if(s.ch.isGameOver())return gotowe();s.wer=[1,'Bez straty',`${s.n} z ${n}`];wolno(s.ch,s.ja);return rys()}
  let r=await A.an.go({fen:s.ch.fen(),depth:18});if(!tu(s,q)||!r)return;const zle=()=>cel=='remis'?r.v*z<-450:r.v*z<130;if(zle()){r=await A.an.go({fen:s.ch.fen(),depth:24});if(!tu(s,q)||!r)return;if(zle())return cofnij(r,`Po <b>${fig(sanUci(fen,u))}</b> ${cel=='remis'?'rywal już wygrywa':'rywal się ratuje'}. Spróbuj inaczej.`)}
  await czekaj(260);if(!tu(s,q))return;wykonaj(s.ch,zUci(r.linie[0].pv[0]));s.zaj=false;const f=s.ch.board().flat().filter(Boolean),moj=f.filter(x=>x.color==s.ja).map(x=>x.type).join('');
  if(s.ch.isGameOver()){if(cel=='remis'&&!s.ch.isCheckmate())return gotowe();s.ch.undo();return cofnij(null,'Koniec partii. Spróbuj inaczej.')}
  if(cel=='pion'&&/q/.test(moj)&&r.v*z>600||cel=='mat'&&/[qr]/.test(moj)&&f.every(x=>x.color==s.ja||x.type=='k')&&r.v*z>400||cel=='remis'&&s.n>=(s.k.n||10))return gotowe();
  s.msg=['mysli',s.k.q];wolno(s.ch,s.ja);rys()}
// ---------- podpowiedzi i film ----------
async function podp(){const s=st,q=licz,k=s.k;if(s.zaj)return;s.pod++;
  if(k.t=='o')return A.pl.poloz('podp',[k.p.find(p=>!s.zn.includes(p))]);let u=s.lin?.[s.p]?.u;
  if(k.t=='g'){const fen=s.ch.fen(),r=await A.an.go({fen,depth:20});if(!r||!tu(s,q)||s.ch.fen()!=fen||s.zaj)return;u=r.linie[0].pv[0]}
  if(s.pod1==s.ch.fen()||k.t=='g'){A.pl.strzalki([[u.slice(0,2),u.slice(2,4)]]);s.msg=['mysli',`<b>${fig(sanUci(s.ch.fen(),u))}</b>. Zagraj to.`]}else{s.pod1=s.ch.fen();A.pl.poloz('podp',[u.slice(0,2)]);s.msg=['mysli','Ta figura rusza.']}rys()}
async function dlaczego(){const s=st,x=s.zl;if(!x)return;const F=s.film={};cisza();await film(x,(t,kon)=>{if(st!==s||s.film!==F||A.widok!='kursy')return false;if(t!=null){s.msg=['mysli',t];F.kon=kon;rys()}return true})}
function poFilmie(){const s=st;s.film=null;A.pl.zdejmij();A.pl.strzalki([]);pokaz(s.ch,{czas:220});wolno(s.ch,s.ja);s.msg=s.zl.msg;rys()}
// spacja i przycisk „Dalej”
function dalej(){const s=st;if(s.stoi){s.wer=null;s.stoi=false;rys();return graj()}if(!s.kon||s.fin)return;s.i++;krok()}
export const dalejK=()=>{const s=st;if(A.widok!='kursy'||!s||s.film)return;if(s.stoi||s.kon&&!s.fin){dalej();return true}if(s.fin&&trwaT()){idzT();return true}};
function rys(){if(A.widok!='kursy'||!st)return;const s=st,k=s.k,n=s.kr.length,T=trwaT(),x=s.x,nl=s.fin&&!s.pw&&nastR(x.id),zr=s.wyn.length,F=s.film;
  panel(naglowek(s.pw?'Powtórka':x.r.n,s.pw&&!s.fin?x.r.n:s.pw?'':x.c.n)+(n<2?'':`<div class="calosc">${wiersz(s.fin?`${n} z ${n}`:`Pozycja ${s.i+1} z ${n}`,zr<n?`zostało ${n-zr}`:'zrobione')+polaZ(s.kr.map((_,j)=>[(j in s.wyn?s.wyn[j]?'ok':'zle':'')+(j==s.i&&!s.kon?' ter':''),'Pozycja '+(j+1)]))}</div>`)+
   (s.fin&&!s.pw?`<div class="tekst"><p>Do zapamiętania</p><p class="zasada">${x.r.z}</p></div>`:!s.pw&&!s.i&&!F&&k.t!='p'?`<div class="zasada">${x.r.z}</div>`:'')+(k?.t=='p'&&s.lin.length>16?pasek(s.p/s.lin.length):'')+(F?'':pasekW(s.wer))+trener(...s.msg)+
   (k?.t=='w'?`<div class="odp">${s.odp.map(i=>`<button data-a="odp:${i}" class="${s.kon&&!i?'ok':s.zle.includes(i)?'zle':''}" ${s.kon||s.zle.includes(i)?'disabled':''}>${k.w[i]}</button>`).join('')}</div>`:'')+
   `<div class="rzad narz">${F?btn('Wracam','wrF','duzy')+(F.kon?btn('Jeszcze raz','dlacz'):''):s.fin?(T?dalejT():nl?btn('Następny rozdział','nl','duzy'):''):s.kon||s.stoi?btn('Dalej','dal','duzy'):(s.zl&&s.msg==s.zl.msg?btn('Pokaż dlaczego','dlacz'):'')+(k.t!='w'?btn('Podpowiedź','podp'):'')}${T||F?'':btn('Lista','menu',s.fin&&!nl?'duzy':'cichy')}</div>`,
   {dal:dalej,nl:()=>rozdzial(nl.id),menu,odp,podp,dlacz:dlaczego,wrF:poFilmie})}
export const stanK=()=>st; // do testów
