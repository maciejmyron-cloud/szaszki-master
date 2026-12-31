// „Pokaż dlaczego”: na planszy idzie twój zły ruch, a po nim odpowiedź rywala, tak daleko, aż widać, co z tego wynika.
import {Chess} from 'chess.js';import {A,pokaz,wykonaj,wolno,czekaj,fig,werdykt} from './ui.js';import {zUci,mat,BIER,W} from './trener.js';
// ile półruchów pokazać i co po nich zostaje stracone: koniec, gdy rywal ma zysk i nie da się od razu odbić; bez zysku do końca wymiany
function plan(fen,pv,juz){const c=new Chess(fen),r=[];for(const u of pv.slice(0,9)){try{r.push(c.move(zUci(u)))}catch{break}}let s=-juz;
  for(let i=0;i<r.length;i++){s+=(i%2?-1:1)*((r[i].captured?W[r[i].captured]:0)+(r[i].promotion?W[r[i].promotion]-1:0));if(i%2==0&&s>=1&&!r[i+1]?.captured)return[i+1,s]}
  let n=1;while(n<r.length&&r[n].captured)n++;return[n,0]}
// daj(tekst,koniec) pokazuje opis i zwraca false, gdy ktoś w międzyczasie wyszedł albo wrócił do zadania
export async function film({fen,u,po},daj){
  const c=new Chess(fen),bi=c.turn()=='w';A.pl.strzalki([]);A.pl.zdejmij();A.pl.poloz('podp',[]);wolno(null);pokaz(c,{czas:0});const m=wykonaj(c,zUci(u)),fp=c.fen(),zap=[fig(m.san)];werdykt(false,m.to,{blysk:false,zostaw:true});
  if(!daj(`Ty: <b>${zap[0]}</b>`))return;if(c.isGameOver()){await czekaj(700);return void daj('<b>I koniec: remis.</b>',true)}
  const [r]=await Promise.all([po?.linie?.[0]?po:A.an.go({fen:fp,depth:14}),czekaj(950)]);if(!r?.linie?.[0]||!daj())return;
  const pv=r.linie[0].pv,v=r.v*(bi?1:-1),[ile,net]=plan(fp,pv,m.captured?W[m.captured]:0),n=v<-9000?Math.min(pv.length,9):ile;
  for(let i=0;i<n;i++){const x=zUci(pv[i]),on=i%2==0;let y;try{y=new Chess(c.fen()).move(x)}catch{break}
    A.pl.strzalki([[x.from,x.to,on?'#d3202f':'#2f8a3e']]);zap.push(fig(y.san));if(!daj(`${on?'Rywal':'Ty'}: <b>${fig(y.san)}</b>${y.captured?`, bije ${BIER[y.captured]}`:''}`))return;await czekaj(850);if(!daj())return;wykonaj(c,x);await czekaj(750);if(!daj())return}
  A.pl.strzalki([]);daj(`<b>${c.isCheckmate()?'Mat.':v<-9000?'I rywal ma mata.':net>=1?`Tracisz ${mat(net)}.`:v<-150?'Rywal się obronił i stoi lepiej.':v<150?'Rywal się obronił, nic nie zyskujesz.':'Dalej stoisz lepiej, ale jest coś mocniejszego.'}</b><br>${zap.join(' ')}`,true)}
