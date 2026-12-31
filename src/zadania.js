// Zadania: ranking, motywy, powtórki, zryw 3 min, błędy z własnych partii.
import {Chess} from 'chess.js';
import {A,$,esc,panel,toast,trener,btn,naglowek,plyta,zwin,pasek,ocenaPasek,wolno,pokaz,wykonaj,promocja,czekaj,fig,czasT,modal,werdykt,pasekW} from './ui.js';
import {S,zapisz,dzien,eloNowe,data,powtorka,zalegle} from './pamiec.js';import {dzw} from './dzwiek.js';import {cisza} from './mowa.js';import {MOTYWY} from './lekcje.js';
import {uci,zUci,wyjasnij,strata,sanUci,wariant} from './trener.js';import {trwaT,gotowyT,dalejT,idzT,wstepT,bezPowt,ileZ} from './trening.js';import {film} from './film.js';
const Z=ZADANIA.lista,M=ZADANIA.motywy,poId=new Map(Z.map(z=>[z[0],z]));export const LISTA_M=Object.keys(MOTYWY).slice(0,28);
let z=null;export const stanZ=()=>z;const ran=l=>l[Math.random()*l.length|0];
export const motywStan=m=>{const x=S.motywy[m]||{n:0,ok:0,o:[]};const o=x.o||[];return{n:x.n,ok:x.ok,p:o.length?o.reduce((a,b)=>a+b)/o.length:0}};
export const najslabszy=()=>{const l=LISTA_M.map(m=>[m,motywStan(m)]).filter(x=>x[1].n>=5).sort((a,b)=>a[1].p-b[1].p);return l[0]&&l[0][1].p<.8?l[0][0]:null};
export function widokZadania(arg){
  if(arg=='rank'&&z&&z.tryb=='rank'&&!z.kon&&!z.zaj)return wznow();
  if(arg?.startsWith('m-'))return nowe('motyw',arg.slice(2));if(arg=='powtorki')return nowe('powt');if(arg=='rank')return nowe('rank');if(arg=='wlasne')return nowe('wlasne');
  if(z&&!arg&&!z.stop){z.kon?menu():wznow();return}menu()}
function wznow(){z.film=null;A.pl.czysc();A.pl.obroc(z.ja);pokaz(z.ch,{czas:0});if(!z.kon){wolno(z.ch,z.ja);A.pl.naRuch=ruch}rys()}
function menu(){cisza();
  z=null;zryw=null;A.pl.czysc();pokaz(new Chess,{czas:0});wolno(null);ocenaPasek(0,false);const pw=zalegle(S.powt).length,wl=S.wlasne.filter(x=>!x.ok).length,sl=najslabszy();
  panel(naglowek('Zadania')+
   plyta('Ranking '+S.eloZad,'Rozwiązuj','rank')+`<div class="lista">${pw?kaf('Powtórki',pw,'powt'):''}${wl?kaf('Z moich partii',wl,'wlasne'):''}${sl?kaf('Słaby punkt',MOTYWY[sl][0],'m:'+sl):''}${kaf('Zryw 3 minuty',S.zryw?'rekord '+S.zryw:'','zryw')}${zwin('mot','Motywy',LISTA_M.map(m=>{const s=motywStan(m);return kaf(MOTYWY[m][0],s.n?Math.round(s.p*100)+'%':'','m:'+m)}).join(''))}</div>`,
   {rank:()=>nowe('rank'),powt:()=>nowe('powt'),wlasne:()=>nowe('wlasne'),zryw:startZryw,m:m=>nowe('motyw',m)})}
const kaf=(t,o,a)=>`<button class="lin" data-a="${a}"><span>${t}</span><small>${o}</small></button>`;
function wybor(cel,m){const wid=S.zad.widziane,ok=x=>!wid[x[0]]&&(!m||x[4].includes(M.indexOf(m)));for(const d of[60,120,220,400,900]){const l=Z.filter(x=>Math.abs(x[3]-cel)<d&&ok(x));if(l.length>=(d<900?4:1))return ran(l)}for(const x of Z)if(!m||x[4].includes(M.indexOf(m)))delete wid[x[0]];return ran(Z.filter(x=>!m||x[4].includes(M.indexOf(m))))}
let nr=0;
async function nowe(tryb,m){
  A.an.przerwij();if(tryb!='zryw')cisza();let p,wl;if(tryb=='rank')p=wybor(S.eloZad);else if(tryb=='motyw')p=wybor(S.eloZad-60+(motywStan(m).p-.7)*200,m);else if(tryb=='powt'){const l=zalegle(S.powt).filter(i=>poId.has(i));if(!l.length){if(trwaT())return bezPowt();toast('Powtórki na dziś zrobione.');return menu()}p=poId.get(ran(l))}
  else if(tryb=='zryw')p=wybor(700+zryw.ok*42+Math.random()*60);else{const l=S.wlasne.filter(x=>!x.ok);if(!l.length){toast('Wszystkie pozycje z partii poprawione.');return menu()}wl=ran(l)}
  const id=++nr;const ch=new Chess(wl?wl.fen:p[1]);z={tryb,m,p,wl,ch,i:0,ruchy:wl?[]:p[2].split(' '),blad:0,podp:0,kon:false,msg:trwaT()?wstepT(tryb=='rank'?'zad':tryb):null,wer:null,od:null,ja:wl?ch.turn():ch.turn()=='w'?'b':'w'};
  A.pl.czysc();if(A.pl.bok!=z.ja)A.pl.obroc(z.ja);pokaz(ch,{czas:0});wolno(null);ocenaPasek(0,false);rys();
  if(!wl){await czekaj(tryb=='zryw'?250:650);if(id!=nr||A.widok!='zadania')return;wykonaj(ch,zUci(z.ruchy[0]));z.i=1}
  else{z.msg=['mysli',`To twoja pozycja z partii „${esc(wl.tyt)}”. Zagrałeś <b>${fig(sanUci(wl.fen,wl.u))}</b>. Znajdź coś lepszego.`];rys()}
  z.od=performance.now();wolno(ch,z.ja);A.pl.naRuch=ruch}
async function ruch(a,b,przec){
  const q=z,id=nr;if(z.kon||z.zaj)return false;const pr=await promocja(z.ch,a,b);if(pr===null||q!==z)return false;const u=a+b+(pr||'');
  if(z.wl)return ruchWl(u,przec);
  const cel=z.ruchy[z.i];const t=new Chess(z.ch.fen());t.move(zUci(u));const ok=u==cel||t.isCheckmate();
  if(!ok){
    z.blad++;z.zl=null;dzw('zle');A.pl.wstrzas(a);werdykt(false,b);z.wer=[0,'Zły ruch','szukaj dalej'];if(z.tryb=='zryw'){zapiszWynik(0);zryw.zle++;A.pl.strzalki([[cel.slice(0,2),cel.slice(2,4),'#2f8a3e']]);wolno(null);z.kon=true;rysZryw();setTimeout(()=>{if(zryw&&q===z)zryw.zle>=3?koniecZryw():nowe('zryw')},900);return false}
    if(z.blad==1)zapiszWynik(0);const fen=z.ch.fen();z.msg=['troska',`<b>${fig(sanUci(fen,u))}</b> to nie to. Sprawdzam, co na to rywal...`];rys();
    A.an.przerwij();Promise.all([A.an.go({fen,depth:12,mpv:2}),A.an.go({fen:t.fen(),depth:12})]).then(([l,po])=>{if(q!==z||z.ch.fen()!=fen||z.kon||!l||!po||z.podp>1)return;const o=po.linie[0]?.pv[0];z.msg=['troska',`<b>${fig(sanUci(fen,u))}</b> nie działa.${o?` Rywal odpowiada <b>${fig(sanUci(t.fen(),o))}</b> i ciosu nie ma.`:''} Szukaj dalej: szachy, bicia, groźby.`];z.zl={fen,u,po,msg:z.msg};rys()});return false}
  z.zaj=true;z.zl=null;wykonaj(z.ch,zUci(u),przec);z.i++;A.pl.strzalki([]);A.pl.poloz('podp',[]);const os=z.i>=z.ruchy.length||z.ch.isCheckmate();werdykt(true,b,{zostaw:os&&z.tryb!='zryw'});z.wer=[1,'Dobry ruch','graj dalej'];wolno(null);
  if(z.i>=z.ruchy.length||z.ch.isCheckmate()){koniec();return}
  z.msg=null;rys();await czekaj(520);if(id!=nr)return;wykonaj(z.ch,zUci(z.ruchy[z.i++]));z.zaj=false;if(z.i>=z.ruchy.length)return koniec();wolno(z.ch,z.ja);rys()}
async function ruchWl(u,przec){
  const q=z,fen=z.ch.fen(),bi=z.ja=='w';z.zaj=true;z.zl=null;wykonaj(z.ch,zUci(u),przec);wolno(null);z.msg=['mysli','Sprawdzam...'];rys();const [l,po]=await Promise.all([A.an.go({fen,depth:14,mpv:2}),A.an.go({fen:z.ch.fen(),depth:14})]);if(q!==z||!l||!po)return;const s=l.linie[0].pv[0]==u?0:strata(l.v,po.v,bi);z.zaj=false;
  if(s<4.5){z.kon=true;stopCzas();werdykt(true,u.slice(2,4),{zostaw:true});z.wer=[1,'Dobry ruch','lepiej niż w partii'];z.wl.ok=z.blad?0:1;z.wl.r=(z.wl.r||0)+1;if(z.wl.r>3)z.wl.ok=1;dzien().powt++;zapisz();dzw('dobrze');z.msg=['radosc',`Tak! ${fig(sanUci(fen,u))} jest dużo lepsze niż to, co było w partii.${z.wl.ok?'':' Wrócimy do tej pozycji jeszcze raz.'}`]}
  else{z.blad++;dzw('zle');werdykt(false,u.slice(2,4));z.wer=[0,'Zły ruch','szukaj dalej'];z.msg=['troska',wyjasnij({fen,zagrany:u,linie:l.linie,v0:l.v,po}).tekst.replace(/Lepsze było.*$/,'Spróbuj jeszcze raz.')];rys();await czekaj(1000);if(q!==z)return;z.ch.undo();A.pl.zdejmij();pokaz(z.ch,{czas:200});wolno(z.ch,z.ja);z.zl={fen,u,po,msg:z.msg}}rys()}
function zapiszWynik(w){
  const p=z.p;if(z.zap)return;z.zap=true;const ran=z.tryb!='powt';if(ran){S.zad.n++;S.zad.ok+=w;S.zad.widziane[p[0]]=1;if(z.tryb!='zryw'){const st=S.eloZad;S.eloZad=eloNowe(st,p[3],w,S.zad.n<30?44:S.zad.n<100?28:18);z.zm=S.eloZad-st;S.hist.push(['z',data(),S.eloZad]);if(S.hist.length>4000)S.hist.splice(0,500)}}
  for(const i of p[4]){const m=M[i],x=S.motywy[m]||={n:0,ok:0,o:[]};x.n++;x.ok+=w;x.o.push(w);if(x.o.length>25)x.o.shift()}
  const d=dzien();d.zad++;d.ok+=w;(d.lz||=[]).push([w,0]);z.wpis=d.lz.at(-1);if(!w)powtorka(S.powt,p[0],false);else if(S.powt[p[0]]){powtorka(S.powt,p[0],true);d.powt++}zapisz()}
const stopCzas=()=>{z.ile=(z.ile||0)+(z.od?performance.now()-z.od:0);z.od=null};
// czas zadania stoi, gdy karta jest schowana
addEventListener('visibilitychange',()=>{if(document.hidden){if(z?.od){stopCzas();z.pau=1}}else if(z?.pau){z.pau=0;z.od=performance.now()}});
// „Pokaż dlaczego”: film na planszy, potem powrót do tej samej pozycji
async function dlaczego(){const q=z,x=z.zl;if(!x)return;const F=q.film={};cisza();await film(x,(t,kon)=>{if(z!==q||q.film!==F||A.widok!='zadania')return false;if(t!=null){q.msg=['mysli',t];F.kon=kon;rys()}return true})}
function poFilmie(){z.film=null;A.pl.zdejmij();A.pl.strzalki([]);pokaz(z.ch,{czas:220});const h=z.ch.history({verbose:true}).at(-1);if(h)A.pl.poloz('ost',[h.from,h.to]);wolno(z.ch,z.ja);z.msg=z.zl.msg;rys()}
const OGOLNE=['sacrifice','advancedPawn','exposedKing','kingsideAttack','pawnEndgame','rookEndgame','defensiveMove','quietMove'];
let rada=0; // stała rada Stefana pada raz, przy pierwszym zadaniu
function koniec(){
  rada=1;  z.kon=true;stopCzas();const czy=!z.blad&&!z.podp;z.wer=czy?[1,'Rozwiązane','bez błędu']:[1,'Rozwiązane',z.podp?'z pomocą':'z błędem'];zapiszWynik(czy?1:0);if(z.wpis){z.wpis[1]=Math.max(1,Math.round(z.ile/1000));zapisz()}dzw('dobrze');if(z.tryb=='zryw'){zryw.ok++;rysZryw();setTimeout(()=>zryw&&nowe('zryw'),260);return}
  const l=z.p[4].map(i=>M[i]).filter(m=>LISTA_M.includes(m)&&MOTYWY[m][1]).sort((a,b)=>(b==z.m)-(a==z.m)||OGOLNE.includes(a)-OGOLNE.includes(b));z.msg=[czy?'radosc':'spokoj',(czy?ran(['Pięknie.','Tak jest!','Dokładnie to.','Czysto policzone.']):'Znalezione, ale z potknięciem. Wróci w powtórkach.')+(l.length?' '+l.slice(0,2).map(m=>`<br><b>${MOTYWY[m][0]}:</b> ${MOTYWY[m][1]}`).join(''):'')];if(czy)A.pl.pyl(A.pl.fig[z.ruchy.at(-1).slice(2,4)]?.position||{x:0,z:0},'#ffd23c',26);rys()}
function podpowiedz(){const u=z.wl?null:z.ruchy[z.i];z.podp++;if(!u){z.msg=['mysli','Zacznij od szachów i bić. Potem sprawdź, co wisi.'];return rys()}if(!z.zap)zapiszWynik(0);
  if(z.podp==1){const l=z.p[4].map(i=>M[i]).filter(m=>LISTA_M.includes(m));z.msg=['mysli',l.length?`Motyw: <b>${MOTYWY[l[0]][0]}</b>. ${MOTYWY[l[0]][1]}`:'Zacznij od szachów i bić.']}else if(z.podp==2){A.pl.poloz('podp',[u.slice(0,2)]);z.msg=['mysli','Ta figura rusza.']}else{A.pl.strzalki([[u.slice(0,2),u.slice(2,4)]]);z.msg=['mysli',`<b>${fig(sanUci(z.ch.fen(),u))}</b>. Zagraj to i zobacz dlaczego.`]}rys()}
function rys(){
  if(A.widok!='zadania'||!z)return;if(z.tryb=='zryw')return rysZryw();const T=trwaT(),gt=z.kon&&gotowyT(),F=z.film,kto=(z.ja=='w'?'Białe':'Czarne')+' na ruchu',tyt={motyw:MOTYWY[z.m]?.[0],powt:'Powtórka',wlasne:'Z moich partii'}[z.tryb];
  panel(`<header class="nag"><h2 class="strona s${z.ja}">${kto}</h2>${tyt?`<p>${tyt}</p>`:''}</header>`+(x=>x&&`<div class="calosc">${x}</div>`)(!T&&z.tryb=='rank'?ileZ('zad'):'')+`<div class="stan"><b>${z.tryb=='wlasne'?S.wlasne.filter(x=>!x.ok).length:S.eloZad}</b>${z.zm?`<b class="${z.zm>0?'plus':'minus'}">${z.zm>0?'+':'−'}${Math.abs(z.zm)}</b>`:''}${T?'<span>ranking zadań</span>':`<b id="zt">${mmss()}</b>`}</div>`+(F?'':pasekW(z.wer))+
   (z.msg||!rada?trener(...(z.msg||['spokoj','Szachy, bicia, groźby. Policz do końca, zanim ruszysz.'])):'')+
   `<div class="rzad narz">${F?btn('Wracam','wrF','duzy')+(F.kon?btn('Jeszcze raz','dlacz'):''):z.kon?(gt?dalejT():btn('Następne','nast','duzy'))+(z.p?btn('Analiza','ana'):''):(z.zl&&z.msg==z.zl.msg?btn('Pokaż dlaczego','dlacz'):'')+btn('Podpowiedź','podp')}${T||F?'':btn('Lista','menu','cichy')}</div>`,
   {dlacz:dlaczego,wrF:poFilmie,nast:()=>nowe(z.tryb,z.m),podp:podpowiedz,menu,ana:()=>{const f=z.p[1];A.idz('analiza','fen:'+f)}})}
export const mmss=()=>{const s=(((z?.ile||0)+(z?.od?performance.now()-z.od:0))/1000)|0;return`${s/60|0}:${String(s%60).padStart(2,'0')}`};
setInterval(()=>{const e=$('#zt');if(e&&z?.od)e.textContent=mmss()},500);
export const klawisz=k=>{if(k==' '&&A.widok=='zadania'&&z?.kon&&z.tryb!='zryw')gotowyT()?idzT():nowe(z.tryb,z.m)};
let zryw=null;
function startZryw(){zryw={ok:0,zle:0,kon:performance.now()+180000};dzw('start');nowe('zryw')}
function rysZryw(){if(A.widok!='zadania'||!zryw)return;panel(`<header class="nag"><h2 class="strona s${z.ja}">${z.ja=='w'?'Białe':'Czarne'} na ruchu</h2></header>`+`<div class="licz wielki"><div><b>${zryw.ok}</b><span>punkty</span></div><div><b id="zz">${czasT(zryw.kon-performance.now())}</b><span>czas</span></div><div class="minus"><b>${'×'.repeat(zryw.zle)||'0'}</b><span>błędy</span></div></div>`+`<div class="rzad narz">${btn('Zakończ','kz','cichy')}</div>`,{kz:koniecZryw})}
function koniecZryw(){if(!zryw)return;const n=zryw.ok,r=n>S.zryw;if(r)S.zryw=n;zapisz();zryw=null;nr++;if(A.widok!='zadania'){z=null;return}wolno(null);dzw(r?'wygrana':'remis');menu();modal(`<h3>${n} ${n==1?'zadanie':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'zadania':'zadań'}</h3><p>${r?'Nowy rekord!':`Rekord: ${S.zryw}`}</p><div class="rzad">${btn('Jeszcze raz','zr2','duzy')}${btn('Zamknij','zamknij','cichy')}</div>`);A.akcja('zr2',()=>{modal();startZryw()})}
setInterval(()=>{if(!zryw)return;const t=zryw.kon-performance.now();const e=$('#zz');if(e)e.textContent=czasT(t);if(t<=0||A.widok!='zadania')koniecZryw()},100);
