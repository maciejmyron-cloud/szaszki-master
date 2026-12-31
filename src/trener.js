// Trener: klasyfikacja ruchów i wyjaśnienia po polsku na podstawie wariantów silnika.
import {Chess} from 'chess.js';
export const W={p:1,n:3,b:3,r:5,q:9,k:0};
const ILE={1:'piona',2:'dwa piony',3:'lekką figurę',5:'wieżę',9:'hetmana'};
export const BIER={p:'piona',n:'skoczka',b:'gońca',r:'wieżę',q:'hetmana',k:'króla'},MIAN={p:'pion',n:'skoczek',b:'goniec',r:'wieża',q:'hetman',k:'król'},NARZ={p:'pionem',n:'skoczkiem',b:'gońcem',r:'wieżą',q:'hetmanem',k:'królem'};
export const uci=m=>m.from+m.to+(m.promotion||''),zUci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const G={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞'};export const fig=s=>s.replace(/[KQRBN]/g,c=>`<i class="f">${G[c]}</i>`);
export const sanUci=(fen,u)=>{try{return new Chess(fen).move(zUci(u)).san}catch{return u}};
export const wariant=(fen,pv,n=6)=>{const c=new Chess(fen),o=[];for(const u of pv.slice(0,n)){const nr=c.moveNumber(),b=c.turn()=='w';let m;try{m=c.move(zUci(u))}catch{break}o.push((b?nr+'. ':o.length?'':nr+'... ')+fig(m.san))}return o.join(' ')};
export const szansa=v=>Math.abs(v)>9000?(v>0?100:0):50+50*(2/(1+Math.exp(-.00368208*v))-1);
export const strata=(v0,v1,bialy)=>Math.max(0,(szansa(v0)-szansa(v1))*(bialy?1:-1));
export const celnosc=s=>Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*s)-3.1669));
export const KLASY={ksiazka:['Teoria','#c9a77c'],swietny:['Jedyny ruch','#8cc3ff'],najlepszy:['Najlepszy','#67c592'],dobry:['Dobry','#a9c78d'],niedokl:['Niedokładność','#ecd06c'],pomylka:['Pomyłka','#f5a05a'],gafa:['Gafa','#ff8468'],szansa:['Zmarnowana szansa','#eba3cb']};
export function klasa({v0,v1,linie,zagrany,bialy,teoria}){
  if(teoria)return'ksiazka';const s=strata(v0,v1,bialy),z=bialy?1:-1;if(zagrany==linie[0]?.pv[0])return linie[1]&&strata(linie[0].v,linie[1].v,bialy)>=12&&szansa(v0*z)<97?'swietny':'najlepszy';
  if(v0*z>9000&&v1*z<9000&&v1*z>150)return'szansa';if(s>=15)return'gafa';if(s>=9)return'pomylka';if(s>=4.5)return'niedokl';return s<1?'najlepszy':'dobry'}
const inny=k=>k=='w'?'b':'w';
const krolPole=(c,k)=>c.findPiece({type:'k',color:k})[0];export {krolPole};
const wszystkie=c=>c.board().flat().filter(Boolean);
// co robi ruch: mat, widelec, odsłona, związanie, bicie...
export function motyw(fen,u){
  const c=new Chess(fen),ja=c.turn(),on=inny(ja);let m;try{m=c.move(zUci(u))}catch{return null}
  if(c.isCheckmate())return{k:'mat',t:'mat'};
  const przed=new Chess(fen),cele=[],odsl=[];
  for(const f of wszystkie(c)){if(f.color!=on)continue;const a=c.attackers(f.square,ja);if(!a.length)continue;const bron=c.attackers(f.square,on).length;const mocny=(q)=>f.type=='k'||W[f.type]>W[q]||!bron&&f.type!='p';
    if(a.includes(m.to)&&mocny(m.promotion||m.piece))cele.push(f);else if(!a.includes(m.to)){const n=a.find(s=>!przed.attackers(f.square,ja).includes(s));if(n&&mocny(c.get(n).type))odsl.push(f)}}
  cele.sort((a,b)=>(b.type=='k'?99:W[b.type])-(a.type=='k'?99:W[a.type]));
  if(m.promotion)return{k:'przemiana',t:`pion przemienia się w ${BIER[m.promotion]}`};
  if(cele.length>1)return{k:'widelec',t:`widelec: ${MIAN[m.piece]} atakuje ${BIER[cele[0].type]} i ${BIER[cele[1].type]}`,s:cele.map(x=>x.square)};
  if(odsl.length&&(cele.length||c.isCheck()))return{k:'odslona',t:`atak z odsłony na ${BIER[odsl[0].type]}`,s:odsl.map(x=>x.square)};
  if('brq'.includes(m.piece)){const KI=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].filter(([a,b])=>m.piece=='q'||(m.piece=='r')==(a*b==0));
    for(const [a,b] of KI){let x=m.to.charCodeAt(0),y=+m.to[1],p=[];for(;;){x+=a;y+=b;if(x<97||x>104||y<1||y>8)break;const f=c.get(String.fromCharCode(x)+y);if(f){p.push(f);if(p.length==2||f.color==ja)break}}
      if(p.length==2&&p.every(f=>f.color==on)){const [q,r]=p;if((r.type=='k'||W[r.type]>W[q.type]&&W[r.type]>W[m.piece])&&q.type!='p')return{k:'zwiazanie',t:`związanie: ${MIAN[q.type]} nie może odejść, bo odsłoni ${BIER[r.type]}`};if((q.type=='k'||W[q.type]>W[r.type])&&q.type!='p'&&W[r.type]>=3&&W[q.type]!=W[m.piece])return{k:'szpila',t:`szpila: gdy ${MIAN[q.type]} odejdzie, bijesz ${BIER[r.type]}`}}}}
  if(m.captured)return{k:'bicie',t:przed.attackers(m.to,on).length?`bicie ${BIER[m.captured].replace('wieżę','wieży')}`:`${MIAN[m.captured]} na ${m.to} ${m.captured=='r'?'stała':'stał'} bez obrony`};
  if(c.isCheck())return{k:'szach',t:'szach, który wymusza odpowiedź'};
  if(cele.length)return{k:'atak',t:`atak na ${BIER[cele[0].type]}`};return null}
// bilans materiału wzdłuż wariantu, z perspektywy strony na ruchu
export function bilans(fen,pv,n=8){const c=new Chess(fen);let s=0,ost=0,z=1;for(let i=0;i<Math.min(n,pv.length);i++){let m;try{m=c.move(zUci(pv[i]))}catch{break}if(m.captured)s+=z*W[m.captured];if(m.promotion)s+=z*(W[m.promotion]-1);z=-z;const d=pv[i+1];let b=false;if(d){try{b=!!new Chess(c.fen()).move(zUci(d)).captured}catch{}}if(!b&&!c.isCheck())ost=s}return ost}
export const mat=x=>{x=Math.round(x);return x>=9?'hetmana':x>=7?'mnóstwo materiału':x>=5?'wieżę':x==4?'figurę i piona':x==3?'figurę':x==2?'jakość albo dwa piony':'piona'};
// {fen, zagrany, linie (przed), po:{v,linie}} -> {tekst, typ}
// podpowiedź bez zdradzania ruchu: która figura i czego nią szukać
export function podszepnij(fen,u){
  const c=new Chess(fen),od=u.slice(0,2),p=c.get(od),m=motyw(fen,u),v=c.moves({verbose:true}).find(x=>uci(x)==u);if(!p||!v)return'';const z=p.type=='r',ona=z?'podświetlona':'podświetlony',at=c.attackers(od,inny(p.color)).length;
  const po={mat:'To jest mat. Znajdź pole.',widelec:'Szukaj widelca: jedno pole, z którego zaatakujesz dwie figury naraz.',odslona:'Gdy odejdzie, odsłoni atak figury, która stoi za nim.',zwiazanie:'Szukaj związania: przyciśnij figurę, za którą stoi coś cenniejszego.',szpila:'Szukaj szpili: zaatakuj cenną figurę, za którą stoi druga.',przemiana:'Pion idzie po nową figurę.',bicie:'Sprawdź, co może zbić.',szach:'Sprawdź szachy.'}[m?.k]
    ||(/O-O/.test(v.san)?'Pora schować króla.':at?'Rywal ją atakuje. Znajdź jej bezpieczne i czynne pole.':m?.k=='atak'?'Możesz nią zaatakować figurę rywala.':p.type=='p'?'Ten pion robi miejsce albo zabiera pola rywalowi.':'nbrq'.includes(p.type)&&od[1]==(p.color=='w'?'1':'8')?'Stoi jeszcze w domu. Wprowadź ją do gry.':'Znajdź jej lepsze pole.');
  return`Lepszy ruch ma ${ona} <b>${MIAN[p.type]}</b> na ${od}. ${po}`}
// silnik podaje mata w pełnych ruchach: v = 10000 - liczba ruchów
export const matZa=v=>Math.max(1,10000-Math.abs(v));const wIlu=v=>matZa(v)==1?' w jednym':` w ${matZa(v)}`;
export function wyjasnij({fen,zagrany,linie,v0,po}){
  const c=new Chess(fen),bialy=c.turn()=='w',z=bialy?1:-1,ja=c.turn(),on=inny(ja),b=linie[0].pv[0],bs=fig(sanUci(fen,b)),mb=motyw(fen,b);const lep=`Lepsze było <b>${bs}</b>${mb?` (${mb.t})`:''}.`;
  const m=c.move(zUci(zagrany)),fp=c.fen(),r=po.linie[0],a=v0*z,d=po.v*z;let t,typ='pozycja';
  if(d<-9000&&a>-9000){t=`Po tym ruchu rywal ma mata${wIlu(d)}: ${wariant(fp,r.pv,5)}.`;typ='mat';return{tekst:t+' '+lep,typ}}
  if(a>9000&&d<9000){return{tekst:`Tu był mat${wIlu(a)}: ${wariant(fen,linie[0].pv,5)}.`,typ:'mat'}}
  if(r){const net=bilans(fp,r.pv),odp=new Chess(fp);let x;try{x=odp.move(zUci(r.pv[0]))}catch{}
    const stary=bilans(fen,linie[0].pv);
    if(x&&net>=1&&net+(m.captured?-W[m.captured]:0)>=1){typ='podstawka';const p0=new Chess(fen);
      if(x.captured&&x.to==m.to)t=`Stawiasz ${BIER[m.piece]} na ${m.to}, a rywal po prostu bije ${NARZ[x.piece]}.`;
      else if(x.captured){const byl=p0.attackers(x.to,on).length,br0=p0.attackers(x.to,ja);if(br0.includes(m.from))t=`${cap(MIAN[m.piece])} pilnował${m.piece=='r'?'a':''} pola ${x.to}. Po odejściu rywal bije ${BIER[x.captured]}.`;else if(byl)t=`${cap(MIAN[x.captured])} na ${x.to} ${x.captured=='r'?'była atakowana':'był atakowany'}, a ten ruch tego nie rozwiązuje.`;else t=`Ten ruch otwiera rywalowi drogę: ${fig(x.san)} bije ${BIER[x.captured]}.`}
      else{const mo=motyw(fp,r.pv[0]);typ='taktyka';t=`Rywal odpowiada <b>${fig(x.san)}</b>${mo?`, ${mo.t}`:''}.`}
      t+=` Tracisz ${mat(net)}.`;return{tekst:t+' '+lep,typ}}
    if(stary>=1&&stary>(m.captured?W[m.captured]:0)){typ='przeoczenie';return{tekst:`Przegapiona okazja: <b>${bs}</b>${mb?`, ${mb.t}`:''}. Dawało ${mat(stary)}.`,typ}}
    const mo=x&&motyw(fp,r.pv[0]);if(mo&&['widelec','zwiazanie','szpila','odslona'].includes(mo.k)){typ='taktyka';return{tekst:`Rywal dostaje <b>${fig(x.san)}</b>, ${mo.t}. ${lep}`,typ}}}
  const nr=new Chess(fen).moveNumber();
  if(nr<=12&&m.piece=='q')t='Hetman wyszedł za wcześnie i będzie uciekał, a rywal w tym czasie się rozwinie.';
  else if(nr<=14&&m.piece=='k'&&!/O-O/.test(m.san))t='Król rusza się w debiucie i traci prawo do roszady.';
  else if(m.piece=='p'&&'fgh'.includes(m.from[0])&&Math.abs(krolPole(c,ja).charCodeAt(0)-m.from.charCodeAt(0))<=1&&nr<=25)t='Ruszasz pionem przed własnym królem. Taka dziura zostaje na zawsze.';
  else if(/O-O/.test(sanUci(fen,b)))t='Pora na roszadę: król w środku to cel.';
  else if(nr<=10&&m.piece!='p')t='W debiucie ważniejsze jest wyprowadzenie nowej figury.';
  else t='Nic nie wisi, ale pozycja robi się gorsza. Szukaj ruchu, który poprawia najsłabszą figurę.';
  return{tekst:t+' '+lep,typ}}
const cap=s=>s[0].toUpperCase()+s.slice(1);
export const ocenaTxt=v=>Math.abs(v)>9000?(v>0?'M':'-M')+matZa(v):(v>=0?'+':'−')+(Math.abs(v)/100).toFixed(1);
