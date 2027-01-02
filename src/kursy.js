// Kursy: każdy to rozdziały z krokami (klocki w kursy/klocki.js). Zadania Lichess po numerach wkłada narzedzia/kursy.mjs do kursy/zadania.js.
import {S,zalegle} from './pamiec.js';
import zfilmu from './kursy/film.js';import maty from './kursy/maty.js';import taktyka from './kursy/taktyka.js';import capablanca from './kursy/capablanca.js';import pionowe from './kursy/pionowe.js';import wieze from './kursy/wieze.js';import ofiary from './kursy/ofiary.js';
export const KURSY=[zfilmu,maty,taktyka,capablanca,pionowe,wieze,ofiary];
export const ROZDZ=KURSY.flatMap(c=>c.r.map((r,i)=>({id:c.id+'-'+i,c,r,nr:i+1})));
export const zrobR=c=>c.r.filter((_,i)=>S.kursy[c.id+'-'+i]).length;
// następny rozdział: w kursie, który ostatnio ruszałeś (albo po podanym rozdziale), a gdy ten skończony, w pierwszym nieskończonym
export function nastR(po){const br=x=>!S.kursy[x.id],o=po?ROZDZ.find(x=>x.id==po):ROZDZ.filter(x=>S.kursy[x.id]).sort((a,b)=>S.kursy[b.id].c-S.kursy[a.id].c)[0],w=o?ROZDZ.filter(x=>x.c==o.c&&br(x)):[];return w.find(x=>x.nr>o.nr)||w[0]||ROZDZ.find(br)}
// kurs w treningu dnia: co drugi dzień, gdy jakiś już zacząłeś; od pięciu zaległych pozycji najpierw powtórka
export function kursDnia(){if(!Object.keys(S.kursy).length)return null;if(zalegle(S.kpow).length>=5)return{t:'Powtórka z kursów',a:'kursy/powt'};const n=nastR();return n&&{t:'Kurs: '+n.r.n,a:'kursy/c-'+n.id}}
