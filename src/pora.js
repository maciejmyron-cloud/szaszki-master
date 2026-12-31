// Pora dnia: słoneczny dzień albo deszczowy wieczór. Sama z godziny (wschód i zachód słońca w Polsce) albo ustawiona ręcznie.
import {A} from './ui.js';import {S,wysokosc,zapisz} from './pamiec.js';import {ustawDzwiek} from './dzwiek.js';
const WS=[7.7,7.1,6.1,5.9,4.9,4.3,4.5,5.3,6.2,7,6.9,7.6],ZA=[15.9,16.8,17.7,19.6,20.4,21,20.9,20,18.9,17.7,15.9,15.5]; // środek miesiąca, czas zegarowy
const zGodziny=()=>{const d=new Date,h=d.getHours()+d.getMinutes()/60,m=d.getMonth();return h>=WS[m]&&h<ZA[m]};
export const jestDzien=()=>{const p=S.ust.pora;return p=='dzien'||p=='wieczor'?p=='dzien':zGodziny()};
export function przelacz(d){S.ust.pora=d==zGodziny()?'auto':d?'dzien':'wieczor';zapisz();pora()}
let t=null;export async function pora(){const d=jestDzien();if(d===t)return;t=d;document.body.classList.toggle('dzien',d);document.querySelector('#pora').setAttribute('aria-checked',d);ustawDzwiek({dzien:d});A.pl?.pora(d);try{await A.sw?.pora(d,wysokosc())}catch(e){console.warn('pora',e.message)}}
setInterval(pora,30000);addEventListener('visibilitychange',()=>document.hidden||pora());
