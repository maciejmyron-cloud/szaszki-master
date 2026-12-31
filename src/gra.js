// Partia z przeciwnikiem: zegar, pełne zasady, trener na żywo.
import {Chess} from 'chess.js';
import {A,$,panel,dodajAkcje,modal,toast,trener,btn,naglowek,karta,listaR,odlicz,ocenaPasek,wolno,pokaz,wykonaj,promocja,czekaj,fig,akcje,esc} from './ui.js';
import {S,zapisz,dzien,eloNowe,data,wysokosc} from './pamiec.js';import {BOTY,wybierz,przyStole} from './boty.js';import {dzw} from './dzwiek.js';
import {url} from './ikony.js';import {uci,zUci,strata,wyjasnij,motyw,sanUci,podszepnij,wariant} from './trener.js';import {analizuj} from './analiza.js';import {linie as LINIE} from './nauka.js';import {trwaT,dalejT,biez} from './trening.js';import {nrStolu} from './sala.js';import {film} from './film.js';import {cisza} from './mowa.js';
// termometr (pasek oceny) w partii można wyłączyć; w analizie zostaje
const termo=v=>ocenaPasek(v,S.ust.termometr!==false);
const TC={'0':null,'600+0':[600,0],'900+10':[900,10],'1800+0':[1800,0],'300+3':[300,3]};
const TCN={'300+3':'5+3','600+0':'10 min','900+10':'15+10','1800+0':'30 min','0':'∞'};
let g=null,wyb={bot:null,kol:'los',tc:'600+0',tryb:'trening',...S.wyb};
export const trwa=()=>g&&!g.koniec;
export function widokGra(arg){
  if(arg=='dzis'&&!(g&&!g.koniec)&&!S.trwa){const i=nrStolu(wysokosc()),x=S.stoly[i]||={w:0,r:0,p:0};x.kol=x.kol?x.kol=='w'?'b':'w':Math.random()<.5?'w':'b';return start(przyStole(i),x.kol,['900+10','1800+0'].includes(wyb.tc)?wyb.tc:'600+0','ranking',undefined,i)}
  if(arg?.startsWith('stol-')&&przyStole(arg.slice(5))){const i=+arg.slice(5),x=S.stoly[i]||={w:0,r:0,p:0};x.kol=x.kol?x.kol=='w'?'b':'w':Math.random()<.5?'w':'b';return start(przyStole(i),x.kol,wyb.tc,'ranking',undefined,i)}
  if(g&&!g.koniec){wroc();return}
  if(S.trwa&&!g){try{wznow(S.trwa);return}catch{S.trwa=null}}
  wyb.bot||=[...BOTY].reverse().find(b=>b.elo<=S.eloGra+110)?.id||'hela';A.pl.czysc();pokaz(new Chess,{czas:0});wolno(null);ocenaPasek(0,false);menu()}
function menu(){
  const b=BOTY.find(x=>x.id==wyb.bot),i=BOTY.indexOf(b),ob=d=>BOTY[(i+d+BOTY.length)%BOTY.length].id,elo=x=>x.id=='maszyna'?'max':x.elo,sel=(k,et,o)=>`<div class="segs" role="group" aria-label="${et}">${Object.entries(o).map(([v,t])=>`<button class="seg ${wyb[k]==v?'on':''}" data-a="w:${k}:${v}" ${t=='∞'?'title="Bez zegara" aria-label="Bez zegara"':''}>${t}</button>`).join('')}</div>`;
  // jeden rywal na wierzchu, strzałki przewijają, klik w portret pokazuje wszystkich
  panel(naglowek('Partia')+`<div class="rywal"><button class="strz" data-a="w:bot:${ob(-1)}" aria-label="Słabszy rywal">‹</button><button class="por" data-a="wsz" title="Wszyscy rywale"><img src="${ZASOBY[b.id]}" alt=""></button><button class="strz" data-a="w:bot:${ob(1)}" aria-label="Mocniejszy rywal">›</button><h3>${b.n}, ${elo(b)}</h3><p>${b.o}</p></div>`+
  sel('kol','Kolor',{w:'Białe',los:'Losowo',b:'Czarne'})+sel('tc','Czas',TCN)+sel('tryb','Tryb',{trening:'Z trenerem',ranking:'Na ranking'})+btn('Graj','start','duzy'),
  {w:a=>{const [k,v]=a.split(/:(.*)/);modal();wyb[k]=v;S.wyb={...wyb};zapisz();menu()},wsz:()=>modal(`<div class="boty">${BOTY.map(x=>`<button class="bot ${x.id==wyb.bot?'on':''}" data-a="w:bot:${x.id}"><img src="${ZASOBY[x.id]}" alt=""><b>${x.n}</b><span>${elo(x)}</span></button>`).join('')}</div>`),start:()=>start(BOTY.find(x=>x.id==wyb.bot),wyb.kol=='los'?(Math.random()<.5?'w':'b'):wyb.kol,wyb.tc,wyb.tryb)})}
function start(bot,ja,tc,tryb,fen,stol){
  A.bot.przerwij();A.an.przerwij();const t=TC[tc];g={ch:new Chess(fen),bot,ja,tc,tryb,cz:t?{w:t[0]*1e3,b:t[0]*1e3}:null,inc:t?t[1]*1e3:0,kl:[],msg:null,rem:0,bledy:0,podp:0,koniec:false,id:Date.now(),stol};
  A.pl.czysc();A.pl.obroc(ja);pokaz(g.ch,{czas:0});dzw('start');g.msg=['spokoj',tryb=='trening'?`Grasz ${ja=='w'?'białymi':'czarnymi'}. Przed każdym ruchem: co grozi rywal, i czy mam szacha, bicie, groźbę?`:stol==null?'Partia na ranking. Ja tylko patrzę. Pogadamy po wszystkim.':bot.elo>S.eloGra+150?'Wysoko mierzysz. Dobrze. Graj spokojnie i pilnuj figur.':'Siadaj. Podajcie sobie ręce i gramy. Ja patrzę z boku.'];tura()}
function wznow(t){g={...t,ch:new Chess,bot:BOTY.find(b=>b.id==t.bot),msg:['spokoj','Wracamy do przerwanej partii.'],koniec:false};g.ch.loadPgn(t.pgn);A.pl.czysc();A.pl.obroc(g.ja);pokaz(g.ch,{czas:0});tura()}
function wroc(){A.pl.czysc();if(A.pl.bok!=g.ja)A.pl.obroc(g.ja);const h=g.ch.history({verbose:true}).at(-1);pokaz(g.ch,{czas:0});if(h)A.pl.poloz('ost',[h.from,h.to]);if(g.pauza){rys();wolno(null)}else if(g.ch.turn()==g.ja){wolno(g.ch,g.ja);A.pl.naRuch=moj;rys()}else{wolno(null);A.pl.naRuch=moj;rys()}}
const widac=()=>A.widok=='gra';
function zachowaj(){S.trwa=g.koniec?null:{pgn:g.ch.pgn(),bot:g.bot.id,ja:g.ja,tc:g.tc,tryb:g.tryb,cz:g.cz,inc:g.inc,kl:g.kl,rem:0,bledy:g.bledy,podp:g.podp,id:g.id,stol:g.stol};zapisz()}
function tura(){
  zachowaj();if(sprawdzKoniec())return;g.od=performance.now();
  if(g.ch.turn()==g.ja){const f=g.ch.fen(),q=g;if(widac()){wolno(g.ch,g.ja);A.pl.naRuch=moj}g.przed=null;if(g.tryb=='trening'){g.przed=A.an.go({fen:f,depth:14,mpv:2});g.przed.then(r=>{if(g===q&&r&&g.ch.fen()==f){g.v=r.v;if(widac())termo(r.v)}})}rys()}
  else{wolno(null);rys();bot()}}
// pierwsze ruchy z typowych otwarć, żeby rywale zaczynali jak ludzie (słabsi częściej improwizują)
let ksL;function ksiazka(h,elo){if(h.length>=10||Math.random()>(elo<1000?.75:.95))return null;ksL||=LINIE.map(l=>{const c=new Chess;return l.r.map(m=>uci(c.move(m.san)))});const n=ksL.filter(l=>l.length>h.length&&h.every((u,i)=>l[i]==u));return n.length?n[Math.random()*n.length|0][h.length]:null}
async function bot(){
  const q=g,f=g.ch.fen(),b=g.bot,t0=performance.now();const h=g.ch.history({verbose:true}).map(uci);
  const r=await A.bot.go({fen:new Chess().fen(),ruchy:h,depth:b.d,mpv:b.mp,ms:b.id=='maszyna'?1200:undefined});if(g!==q||g.koniec||!r||g.ch.fen()!=f)return;
  const u=ksiazka(h,b.elo)||wybierz(r.linie,b,g.ch.turn()=='w');const n=g.ch.moves().length;const ile=g.cz&&g.cz[g.ch.turn()]<20000?250:n<3?450:500+Math.random()*(h.length<12?700:1500);await czekaj(Math.max(0,ile-(performance.now()-t0)));if(g!==q||g.koniec||g.ch.fen()!=f)return;
  const vPrzed=g.v;zegarStop();const m=widac()?wykonaj(g.ch,zUci(u)):g.ch.move(zUci(u));g.kl.push(null);
  if(g.tryb=='trening'&&!g.ch.isGameOver()){const s=g.ch.fen();A.an.go({fen:s,depth:12}).then(x=>{if(!x||g!==q||g.ch.fen()!=s)return;const z=g.ja=='w'?1:-1;const zysk=vPrzed===undefined?0:strata(vPrzed,x.v,g.ja!='w');if(x.v*z>9000)g.msg=['mysli','Zatrzymaj się tutaj. Jest coś bardzo mocnego. Zacznij od szachów.'];else if(zysk>=14)g.msg=['mysli','Rywal się pomylił. Szachy, bicia, groźby: co się zmieniło po jego ruchu?'];else if(!g.lepszy)g.msg=null;rys()})}
  tura()}
function zegarStop(){if(!g.cz||!g.od)return;const t=g.ch.turn();g.cz[t]-=performance.now()-g.od;g.cz[t]+=g.inc;g.od=null}
async function moj(a,b,przec){
  if(!g||g.koniec||g.pauza||g.ch.turn()!=g.ja)return false;const q=g,fen=g.ch.fen(),p=await promocja(g.ch,a,b);if(p===null||g!==q||g.koniec||g.ch.fen()!=fen)return false;
  zegarStop();A.pl.strzalki([]);A.pl.poloz('podp',[]);const m=wykonaj(g.ch,{from:a,to:b,promotion:p},przec);wolno(null);g.podpSt=0;
  if(g.tryb!='trening'||g.ch.isGameOver()){g.kl.push(null);tura();return}
  g.msg=null;rys();let pr=await g.przed;if(!pr)pr=await A.an.go({fen,depth:12,mpv:2});const po=await A.an.go({fen:g.ch.fen(),depth:13});if(g!==q||!pr||!po)return;
  g.v=po.v;if(widac())termo(po.v);const s=pr.linie[0].pv[0]==uci(m)?0:strata(pr.v,po.v,g.ja=='w');
  if(s>=14&&!(Math.abs(po.v)<9000&&po.v*(g.ja=='w'?1:-1)>500)){
    g.pauza={fen,m,pr,po};g.bledy++;const w=wyjasnij({fen,zagrany:uci(m),linie:pr.linie,v0:pr.v,po});g.pauza.w=w;
    const zach=w.typ=='mat'?'Coś tu bardzo poważnego przeoczyłeś.':w.typ=='przeoczenie'?'Było coś lepszego.':w.typ=='podstawka'?'Po tym ruchu tracisz materiał.':'Ten ruch oddaje dużo.';
    g.msg=['troska',`<b>Czekaj no.</b> ${zach} Chcesz poszukać jeszcze raz?`];dzw('zle');rys();return}
  g.kl.push(s<1?'najlepszy':s<4.5?'dobry':s<9?'niedokl':'pomylka');g.lepszy=null;if(s>=6){g.lepszy={fen,u:pr.linie[0].pv[0]};g.msg=['spokoj',wyjasnij({fen,zagrany:uci(m),linie:pr.linie,v0:pr.v,po}).tekst,'auto']}else if(s<1&&pr.linie[1]&&strata(pr.linie[0].v,pr.linie[1].v,g.ja=='w')>12){const mo=motyw(fen,uci(m));g.msg=['radosc','Świetnie! Jedyny dobry ruch'+(mo?`: ${mo.t}.`:'.'),'auto']}
  tura()}
// po powrocie do pozycji sprzed błędu: podświetlona figura, która ma lepszy ruch
function wskaz(u){g.podpSt=1;g.msg=['mysli',podszepnij(g.ch.fen(),u)];A.pl.wskaz(u.slice(0,2))}
function cofnijBlad(){const u=g.pauza.pr.linie[0].pv[0];g.ch.undo();g.pauza=null;A.pl.strzalki([]);A.pl.zdejmij();pokaz(g.ch,{czas:180});dzw('ruch');wskaz(u);tura();setTimeout(()=>{if(g&&g.podpSt==1&&widac())A.pl.wskaz(u.slice(0,2))},260)}
// „Cofnij i popraw” po drobniejszym błędzie: wraca do tamtej pozycji, także gdy rywal już odpowiedział
function popraw(){const l=g.lepszy;if(!l||g.koniec||g.pauza)return;A.an.przerwij();A.bot.przerwij();while(g.ch.fen()!=l.fen&&g.ch.history().length){g.ch.undo();g.kl.pop()}g.lepszy=null;g.cofal=true;g.podp++;A.pl.strzalki([]);pokaz(g.ch,{czas:200});wskaz(l.u);tura();setTimeout(()=>{if(g&&g.podpSt==1&&widac())A.pl.wskaz(l.u.slice(0,2))},260)}
function cofnij(){if(g.pauza)return cofnijBlad();if(g.ch.turn()!=g.ja||g.ch.history().length<2)return;A.an.przerwij();g.ch.undo();g.ch.undo();g.kl.splice(-2);g.msg=null;g.cofal=true;A.pl.strzalki([]);A.pl.poloz('podp',[]);pokaz(g.ch,{czas:180});tura()}
async function podpowiedz(){
  if(g.ch.turn()!=g.ja||g.pauza)return;const r=await g.przed||await A.an.go({fen:g.ch.fen(),depth:12,mpv:2});if(!r||g.koniec)return;const u=r.linie[0].pv[0],m=motyw(g.ch.fen(),u);g.podp++;g.podpSt=(g.podpSt||0)+1;
  if(g.podpSt==1){g.msg=['mysli',podszepnij(g.ch.fen(),u)];rys();A.pl.wskaz(u.slice(0,2));return}
  const pv=r.linie[0].pv;A.pl.poloz('podp',[]);A.pl.strzalki([[u.slice(0,2),u.slice(2,4)]]);g.msg=['mysli',`Najlepsze jest <b>${fig(sanUci(g.ch.fen(),u))}</b>${m?`: ${m.t}`:''}.${pv.length>2?` Dalej na przykład: ${wariant(g.ch.fen(),pv,4)}.`:''}`];rys()}
const mozeMat=(ch,k)=>{const f=ch.board().flat().filter(x=>x&&x.color==k&&x.type!='k');return f.some(x=>'pqr'.includes(x.type))||f.length>1};
function sprawdzKoniec(){const c=g.ch;if(!c.isGameOver()){return false}
  if(c.isCheckmate())koniec(c.turn()==g.ja?0:1,'mat');else koniec(.5,c.isStalemate()?'pat':c.isInsufficientMaterial()?'za mało materiału do mata':c.isThreefoldRepetition()?'trzykrotne powtórzenie pozycji':'50 ruchów bez bicia i ruchu pionem');return true}
function koniec(w,jak){
  if(g.koniec)return;g.koniec=true;g.w=w;A.bot.przerwij();A.an.przerwij();wolno(null);let zm=0;const st=S.eloGra;if(g.tryb=='ranking'&&g.bot.id!='maszyna'){S.eloGra=eloNowe(st,g.bot.elo,w,S.partie.filter(p=>p.r).length<15?40:24);zm=S.eloGra-st;S.hist.push(['g',data(),S.eloGra])}
  const h=g.ch.history();const rec={id:g.id,d:data(),kto:g.bot.n,bot:g.bot.id,elo:g.bot.elo,ja:g.ja,w,jak,r:g.tryb=='ranking'?1:0,s:h.join(' ')};if(h.length>5){S.partie.unshift(rec);S.partie.length=Math.min(S.partie.length,120);dzien().partie++}let zdobyty=false;if(g.stol!=null){const x=S.stoly[g.stol]||={w:0,r:0,p:0};if(w==1&&!x.w){zdobyty=true;x.d=data()}x[w==1?'w':w==0?'p':'r']++}S.trwa=null;zapisz();
  setTimeout(()=>{dzw(w==1?'wygrana':w==0?'przegrana':'remis');if(w==1&&widac())A.pl.fajerwerki()},500);
  g.msg=[w==1?'radosc':w==0?'troska':'spokoj',zdobyty?'Ten stół jest zdobyty, brawo! Obejrzyj jeszcze partię, bo i w wygranej są błędy.':w==1?(jak=='mat'?'Mat! Piękna robota. Obejrzyj partię, bo i w wygranej są błędy.':'Wygrana. Sprawdźmy, co poszło dobrze.'):w==0?'Przegrana uczy najwięcej, ale tylko jeśli ją obejrzysz. Przejdźmy przez błędy.':'Remis. Zobaczmy, czy dało się wycisnąć więcej.'];rys();
  setTimeout(()=>{if(!widac())return;modal(`${zdobyty?`<img class="zdob" src="${url('w','K')}" alt="">`:''}<h3>${zdobyty?`Stół nr ${8-g.stol} zdobyty`:w==1?'Wygrana':w==0?'Przegrana':'Remis'}</h3><p>${g.bot.n}, ${esc(jak)}${zm?`. Ranking <b>${S.eloGra}</b> (${zm>0?'+':''}${zm})`:''}</p><div class="rzad">${trwaT()?dalejT():h.length>5?btn('Analiza partii','an','duzy'):''}${btn('Rewanż','rew')}${g.stol!=null&&!trwaT()?btn('Do klubu','klub'):''}${btn('Zamknij','zamknij','cichy')}</div>`)},1700)}
function rys(){
  if(!widac()||!g)return;const h=g.ch.history(),f=g.ch.fen(),on=g.ja=='w'?'b':'w';const T=g.tryb=='trening',k=g.koniec;
  const p=g.pauza,akt=q=>!k&&g.ch.turn()==q,zg=q=>g.cz?g.cz[q]:null;panel(karta(g.ch,on,g.bot.n,ZASOBY[g.bot.id],(g.bot.id=='maszyna'?'max':g.bot.elo),akt(on),zg(on))+listaR(h,g.kl)+
   (g.msg?trener(g.msg[0],g.msg[1],p?`<div class="rzad">${btn('Szukam lepszego','cofB','duzy')}${btn(p.film?'Jeszcze raz':'Pokaż dlaczego','dlacz')}${btn('Gram dalej','dalej','cichy')}</div>`:g.lepszy&&g.msg[2]=='auto'&&!k?`<div class="rzad">${btn('Cofnij i popraw','popr')}</div>`:''):'')+
   karta(g.ch,g.ja,'Ty',url(g.ja,'K'),S.eloGra,akt(g.ja),zg(g.ja))+
   `<div class="rzad narz">${k?trwaT()?dalejT()+(biez()?.id=='ana'?'':btn('Analiza partii','an')):btn('Analiza partii','an','duzy')+(g.stol!=null?btn('Do klubu','klub'):btn('Nowa partia','nowa')):(T?btn('Podpowiedź','podp')+btn('Cofnij','cof'):'')+btn('Remis?','remis')+btn('Poddaj','poddaj')}</div>`,
  {cofB:cofnijBlad,popr:popraw,dlacz:()=>{const q=g,x=g.pauza,F=x.film={};cisza();film({fen:x.fen,u:uci(x.m),po:x.po},(t,kon)=>{if(g!==q||g.pauza!==x||x.film!==F||!widac())return false;if(t!=null){g.msg=['troska',kon?x.w.tekst:t];F.kon=kon;rys()}return true})},dalej:()=>{const f=g.pauza.film;g.kl.push('gafa');g.pauza=null;g.msg=null;A.pl.strzalki([]);if(f){A.pl.zdejmij();pokaz(g.ch,{czas:200})}tura()},podp:podpowiedz,cof:cofnij,
   remis:async()=>{if(g.ch.turn()!=g.ja||g.pauza)return toast('Remis możesz zaproponować w swojej kolejce.');if(g.ch.history().length<30){g.msg=['spokoj',`${g.bot.n} odmawia. Partia dopiero się rozkręca.`];return rys()}if(performance.now()<g.rem)return toast('Przed chwilą odmówił.');const q=g,ff=g.ch.fen();const r=await A.bot.go({fen:ff,depth:12});if(g!==q||!r||g.koniec||g.ch.fen()!=ff)return;if(r.v*(g.ja=='w'?-1:1)<25)koniec(.5,'za zgodą');else{g.rem=performance.now()+3e4;g.msg=['spokoj',`${g.bot.n} odmawia remisu.`];rys()}},
   poddaj:()=>{modal(`<h3>Poddać partię?</h3><br><div class="rzad">${btn('Poddaję','tak')}${btn('Gram dalej','zamknij','duzy')}</div>`);dodajAkcje({tak:()=>{modal();g.pauza=null;koniec(0,'poddanie')}})},
   an:()=>{modal();A.idz('analiza');analizuj({s:h,ja:g.ja,tyt:`Ty kontra ${g.bot.n}`,id:g.id})},rew:()=>{modal();const k=g.ja=='w'?'b':'w';if(g.stol!=null)S.stoly[g.stol].kol=k;start(g.bot,k,g.tc,g.tryb,undefined,g.stol)},klub:()=>{modal();g=null;A.idz('klub')},nowa:()=>{modal();g=null;widokGra()}});
  const o=$('#ruchy');if(o)o.scrollTop=1e6;if(!T)ocenaPasek(0,false);else termo(g.v||0)}
setInterval(()=>{if(!g||g.koniec||!g.cz||!g.od||g.pauza)return;const t=g.ch.turn(),z=g.cz[t]-(performance.now()-g.od);if(widac())odlicz(t,z);if(z<=0){g.cz[t]=0;const wy=t=='w'?'b':'w';mozeMat(g.ch,wy)?koniec(wy==g.ja?1:0,'koniec czasu'):koniec(.5,'koniec czasu, rywal nie ma czym matować')}},100);

// porzucenie partii, żeby usiąść przy innym stole (nie liczy się do rankingu)
export function porzuc(){A.bot.przerwij();g=null;S.trwa=null;zapisz()}
// postęp przyszedł z drugiego urządzenia: partia wraca z zapisu
export function zapomnij(){A.bot?.przerwij();g=null}
