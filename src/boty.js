// Rywale. Siła wynika z jednego parametru s: głębokość liczenia, losowość ważona stratą (T, setne piona) i szansa na przeoczenie (p).
// Parametr s dobrany pomiarem: partie ze Stockfishem ograniczonym przez UCI_Elo (narzedzia/kalibracja.mjs).
export const par=s=>({T:Math.round(150*Math.exp(-3*s)),p:Math.max(0,s<0?.13*(1-s*1.6):.13*Math.pow(1-s,1.7)),d:Math.max(2,Math.round(4+9*s))});
// mp = ile kandydatów widzi, z = „wygraj z ...”, stol = miejsce w klubie (0 = stół nr 8)
export const BOTY=[
{id:'kuba',n:'Kuba',z:'Kubą',elo:800,s:-.17,o:'Gra od roku. Często zostawia figury bez obrony.'},
{id:'hela',n:'Pani Hela',z:'Panią Helą',stol:0,elo:1100,s:.06,o:'Zna podstawy, ale co kilka ruchów coś przeoczy.'},
{id:'marek',n:'Marek',z:'Markiem',stol:1,elo:1200,s:.09,o:'Solidny amator. Proste groźby widzi, dłuższych już nie.'},
{id:'leszek',n:'Leszek',z:'Leszkiem',stol:2,elo:1300,s:.16,o:'Gra powoli i pewnie. Czeka, aż sam się pomylisz.'},
{id:'zosia',n:'Zosia',z:'Zosią',stol:3,elo:1400,s:.194,o:'Rzadko podstawia. Trzeba ją ograć taktyką.'},
{id:'ola',n:'Ola',z:'Olą',stol:4,elo:1500,s:.218,o:'Szybko się rozwija i lubi atak na króla.'},
{id:'doktor',n:'Doktor',z:'Doktorem',stol:5,elo:1600,s:.267,o:'Wykorzysta większość twoich błędów.'},
{id:'mecenas',n:'Mecenas',z:'Mecenasem',stol:6,elo:1700,s:.295,o:'Cierpliwy. Mała przewaga mu wystarczy.'},
{id:'irena',n:'Irena',z:'Ireną',stol:7,elo:1800,s:.352,o:'Mistrzyni klubu. To jest poziom, na który idziesz.'},
{id:'profesor',n:'Profesor',z:'Profesorem',elo:2000,s:.435,o:'Liczy daleko i prawie się nie myli.'},
{id:'maszyna',n:'Automat',z:'Automatem',elo:2800,max:1,o:'Stockfish na pełnej mocy. Dla sprawdzenia się, nie dla wyniku.'}].map(b=>({...b,mp:b.max?1:b.elo<1500?14:8,...(b.max?{T:0,p:0,d:18}:par(b.s))}));
export const przyStole=i=>BOTY.find(b=>b.stol===+i);
export function wybierz(L,bot,bialy,los=Math.random){
  if(!bot.T||L.length<2)return L[0].pv[0];const z=bialy?1:-1,b=L[0].v*z,k=L.map(l=>({u:l.pv[0],s:Math.min(1200,Math.max(0,b-l.v*z))}));
  if(b>=9999&&bot.elo>=1000)return k[0].u;                      // mata w jednym widzi prawie każdy
  if(los()<bot.p){const g=k.filter(x=>x.s>60&&x.s<650);if(g.length)return g[los()*g.length|0].u}
  const w=k.map(x=>Math.exp(-x.s/bot.T)),S=w.reduce((a,c)=>a+c);let r=los()*S;for(let i=0;i<k.length;i++)if((r-=w[i])<=0)return k[i].u;return k[0].u}
