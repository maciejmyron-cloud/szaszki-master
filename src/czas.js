// Licznik czasu treningu: liczy tylko, gdy okno jest na wierzchu i coś się dzieje.
import {A} from './ui.js';import {S,zapisz,dzien,data} from './pamiec.js';import {trwa} from './gra.js';import {onlineTrwa} from './online.js';
let ost=Date.now(),pop=performance.now(),nz=0;
for(const z of['pointerdown','pointermove','keydown','wheel'])addEventListener(z,()=>ost=Date.now(),{passive:true,capture:true});
// w trakcie własnej partii można myśleć długo bez ruszania myszą
const aktywny=()=>!document.hidden&&Date.now()-ost<(A.widok=='gra'&&trwa()||A.widok=='online'&&onlineTrwa()?6e5:12e4);
export const zegar=s=>{s=Math.floor(s||0);const h=s/3600|0,m=(s/60|0)%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
export const slownie=s=>{const m=Math.round((s||0)/60),h=m/60|0;return h?`${h} godz.${m%60?` ${m%60} min`:''}`:`${m} min`};
export const czasDni=n=>{let s=0;const d=new Date;for(let i=0;i<n;i++){s+=S.dni[data(d)]?.czas||0;d.setDate(d.getDate()-1)}return s};
function rys(){const t=zegar(dzien().czas);document.querySelectorAll('.cz-d').forEach(e=>e.textContent=t);document.querySelectorAll('.cz-t').forEach(e=>e.textContent=zegar(A.czT()));document.querySelectorAll('.cz-k').forEach(e=>e.textContent=zegar(A.czT(S.tr.k)))}
export function startCzasu(){setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-pop)/1000);pop=t;if(aktywny()){const d=dzien();d.czas=(d.czas||0)+dt;const k=A.krokT();if(k){d.tc||={};d.tc[k]=(d.tc[k]||0)+dt}if(++nz>=15){nz=0;zapisz(true)}}rys()},1000);addEventListener('visibilitychange',zapisz);addEventListener('pagehide',zapisz);rys()}
