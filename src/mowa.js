// Głos Stefana i muzyka w klubie. Pliki mp3 leżą obok gry (glos/, muzyka/) i grają przez <audio>, bo to działa też z dysku.
import {znajdz,idKw,krotko} from './kwestie.js';
// w wersji internetowej kwestie są sklejone w kilka paczek (spis: id -> [paczka, początek, długość]), bo setki małych plików wczytywałyby się wolno
const WEB=location.protocol!='file:',pob={},plik=u=>pob[u]||=fetch(u).then(r=>{if(!r.ok)throw Error(u);return r}).catch(e=>{delete pob[u];throw e}),mp3=b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));let spis;
async function kwestia(id){if(!WEB)return'glos/'+id+'.mp3';spis||=plik('glos/spis.json').then(r=>r.json()).catch(e=>{spis=null;throw e});const [n,a,d]=(await spis)[id],k='glos/p'+n+'.mp3';const b=await(pob['b'+n]||=plik(k).then(r=>r.arrayBuffer()).catch(e=>{delete pob['b'+n];throw e}));return mp3(b.slice(a,a+d))}
const st={mowa:true,muzyka:1},GL={0:0,1:.24,2:.55};let gest=false,a=null,ost=null,przed=null,czeka=null,pop=null;
const raz=new Set,RAZ=/^(Szachy, bicia, groźby\. Policz|Popatrz, jaki motyw|Dzień dobry|Masz na dziś)/; // te kwestie padają raz na włączenie gry
export function mow(html){
  if(html===ost)return;ost=html;if(!st.mowa||html.startsWith('<i hidden>')){przed=null;return}
  const v=znajdz(html),l=[];if(przed)l.push(przed);przed=null;if(v){const w=v.length>1?v.filter(x=>x!=pop):v,x=w[Math.random()*w.length|0];if(Array.isArray(x)){x.forEach((t,i)=>{l.push(i&&raz.has(t)?krotko(t):t);raz.add(t)})}else{pop=x;if(!RAZ.test(x)||!raz.has(x)){raz.add(x);l.push(x)}}}
  if(!l.length)return;if(gest)graj(l);else czeka=l}
export const przedMowa=t=>przed=t;                 // dłuższy tekst (lekcja) czytany przed następną kwestią
export const bezDymka=()=>ost=null;
export function cisza(){stop();czeka?.forEach(x=>raz.delete(x));czeka=przed=ost=null}
function stop(){if(!a)return;const x=a;a=null;x.onended=x.onerror=null;const f=setInterval(()=>{x.volume=Math.max(0,x.volume-.2);if(!x.volume){clearInterval(f);x.pause()}},20)}
function graj(l){stop();const q=[...l];(function dalej(){const t=q.shift();if(!t){a=null;return}const x=a=new Audio;x.onended=x.onerror=dalej;x.id=idKw(t);kwestia(x.id).then(u=>{if(a!==x)return;x.src=u;return x.play()}).catch(()=>{if(a===x)a=null})})()}
// ---------- muzyka: utwory na zmianę, z przerwą na sam deszcz ----------
const UTW=['muzyka/trio.mp3','muzyka/bossa.mp3'];let m=null,nr=Math.random()*2|0,przerwa=0;
function utwor(){const u=UTW[nr++%UTW.length];m=new Audio;m.id=u;if(WEB){const x=m;plik(u).then(r=>pob['m'+u]||=r.blob().then(b=>URL.createObjectURL(b))).then(s=>{x.src=s;return x.play()}).catch(()=>{})}else m.src=u;m.volume=0;m.onended=()=>{m=null;przerwa=Date.now()+9000+Math.random()*9000};m.onerror=()=>{m=null;przerwa=Date.now()+6e5};if(!WEB)m.play().catch(()=>{})}
setInterval(()=>{if(!gest)return;const cel=document.hidden?0:GL[+st.muzyka]*(a&&!a.paused?.45:1);if(!m){if(cel&&Date.now()>przerwa)utwor();return}
  const d=cel-m.volume;m.volume=Math.max(0,Math.min(1,Math.abs(d)<.008?cel:m.volume+Math.sign(d)*.008));if(!m.volume&&!cel){if(!m.paused)m.pause()}else if(m.paused&&cel&&m.src)m.play().catch(()=>{})},50);
addEventListener('pointerdown',()=>{if(gest)return;gest=true;setTimeout(()=>{if(czeka){graj(czeka);czeka=null}},500)},{capture:true});
export function ustawMowe(o){Object.assign(st,o);if(!st.mowa)cisza()}
export const stanMowy=()=>({gest,mowa:a&&{src:a.id,t:a.currentTime},muzyka:m&&{src:m.id,v:m.volume,graj:!m.paused,t:m.currentTime}});
