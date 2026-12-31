// Wspólne klocki interfejsu i stan aplikacji.
import {Chess} from 'chess.js';import {url} from './ikony.js';
import {dzw} from './dzwiek.js';import {mow,bezDymka} from './mowa.js';import {krolPole,fig,ocenaTxt,szansa,W} from './trener.js';
export const A={pl:null,sw:null,tryb:null};
export const $=(s,o=document)=>o.querySelector(s);
export const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export let akcje={};
export function panel(html,ak){const p=$('#panel');const y=p.dataset.w==A.widok?p.scrollTop:0;p.innerHTML=(A.pasekT?.()||'')+html;p.dataset.w=A.widok;p.scrollTop=y;if(!html.includes('class="trener'))bezDymka();if(ak)akcje=ak}
export const dodajAkcje=o=>Object.assign(akcje,o);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const [n,...r]=b.dataset.a.split(':');const f=akcje[n]||globalne[n];if(f){dzw('klik');f(r.join(':'),b)}});
export const globalne={zamknij:()=>modal()};
export function modal(h){const m=$('#modal');m.innerHTML=h?`<div class="okno">${h}</div>`:'';m.classList.toggle('on',!!h)}
let tt;export function toast(t,ms=3200){const o=$('#toast');o.innerHTML=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),ms)}
export const trener=(mina,t,ex='')=>mow(t)||`<div class="trener m-${mina}"><img src="${ZASOBY.stefan}" alt="Stefan, trener"><div class="dymek"><div>${t}</div>${ex}</div></div>`;
export const btn=(t,a,c='')=>`<button class="b ${c}" data-a="${a}">${t}</button>`;
export const naglowek=(t,pod='')=>`<header class="nag"><h2>${t}</h2>${pod?`<p>${pod}</p>`:''}</header>`;
// mosiężna tabliczka: to, co teraz robić; zwin = rozwijana część panelu (otwarte pamięta do końca sesji, wspólna nazwa grupy = otwarta tylko jedna)
export const plyta=(m,t,a,i='')=>`<button class="dok" data-a="${a}"><small>${m}</small><b>${t}</b>${i?`<span>${i}</span>`:''}</button>`;
const otw=new Set;export const zwin=(k,t,tresc,ile='',gr='')=>`<details class="zw" data-k="${k}" ${gr?`name="${gr}"`:''} ${otw.has(k)?'open':''}><summary><span>${t}</span>${ile!==''?`<small>${ile}</small>`:''}</summary><div>${tresc}</div></details>`;
document.addEventListener('toggle',e=>{const k=e.target.dataset?.k;if(k&&e.target.isConnected)e.target.open?otw.add(k):otw.delete(k)},true);document.addEventListener('click',e=>e.target.closest('summary')&&dzw('klik'));
export const pasek=(x,kol='var(--sz)')=>`<div class="pasek"><i style="width:${Math.round(Math.min(1,x)*100)}%;background:${kol}"></i></div>`;
export const czasT=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000);return ms<10000?(ms/1000).toFixed(1):`${s/60|0}:${String(s%60).padStart(2,'0')}`};
export function ocenaPasek(v,on=true){const o=$('#ocena');o.classList.toggle('on',on);if(!on)return;const p=szansa(v),od=A.pl.bok=='b';o.style.setProperty('--p',p+'%');o.classList.toggle('odw',od);$('b',o).textContent=ocenaTxt(v).replace('+','');$('b',o).className=(v>=0)!=od?'dol':'gora'}
export const legalne=ch=>{const m=new Map;for(const x of ch.moves({verbose:true})){m.has(x.from)||m.set(x.from,[]);if(!m.get(x.from).includes(x.to))m.get(x.from).push(x.to)}return m};
export function wolno(ch,kto){A.pl.dests=ch&&!ch.isGameOver()&&(kto=='*'||ch.turn()==kto)?legalne(ch):new Map}
export function pokaz(ch,o={}){A.pl.ustaw(ch.fen?ch.fen():ch,o);const c=ch.fen?ch:new Chess(ch);A.pl.szach(c.isCheck()?krolPole(c,c.turn()):null)}
export function wykonaj(ch,mv,przec){const m=ch.move(mv);A.pl.ustaw(ch.fen(),{ruch:{from:m.from,to:m.to},czas:przec?60:230,szach:ch.isCheck()});A.pl.szach(ch.isCheck()?krolPole(ch,ch.turn()):null);if(ch.isCheckmate())setTimeout(()=>A.pl.matuj(krolPole(ch,ch.turn())),350);return m}
export function promocja(ch,a,b){const x=ch.moves({verbose:true}).find(m=>m.from==a&&m.to==b&&m.promotion);if(!x)return Promise.resolve(undefined);
  return new Promise(r=>{modal(`<h3>Przemiana piona</h3><div class="prom">${['q','n','r','b'].map(p=>`<button data-a="prom:${p}"><img src="${url(ch.turn(),p.toUpperCase())}" alt="${p}"></button>`).join('')}</div>`);globalne.prom=p=>{modal();r(p)};globalne.zamknij=()=>{modal();r(null)}}).finally(()=>globalne.zamknij=()=>modal())}
// werdykt po ruchu: plakietka na polu, kolor pola i błysk ramki ekranu; pasekW to pasek w panelu
export function werdykt(ok,pole,{blysk=true,zostaw=false}={}){if(pole)A.pl.plakietka(pole,ok,zostaw);if(!blysk)return;const o=$('#blysk');o.className='';void o.offsetWidth;o.className=ok?'ok':'zle'}
export const pasekW=w=>w?`<div class="werdykt ${w[0]?'ok':'zle'}" role="status"><i>${w[0]?'✓':'✗'}</i><b>${w[1]}</b>${w[2]?`<span>${w[2]}</span>`:''}</div>`:'';
export const czekaj=ms=>new Promise(r=>setTimeout(r,ms));
export const ZN={ksiazka:'≡',swietny:'!',najlepszy:'★',dobry:'✓',niedokl:'?!',pomylka:'?',gafa:'??',szansa:'×'};
// karta gracza (z = czas w ms albo null) i lista ruchów, wspólne dla partii z rywalem i online
export function karta(ch,kol,n,img,e,akt,z){const zb=k=>{const st={p:8,n:2,b:2,r:2,q:1};ch.board().flat().forEach(x=>{if(x&&x.color!=k&&st[x.type])st[x.type]--});return Object.entries(st).flatMap(([t,n])=>Array(Math.max(0,n)).fill(t))},wa=l=>l.reduce((a,x)=>a+W[x],0),l=zb(kol),r=wa(l)-wa(zb(kol=='w'?'b':'w'));
  return`<div class="gracz ${akt?'akt':''}"><img src="${img}" class="${img.startsWith('data:image/svg')?'fg':''}" alt=""><div><b>${n}</b> <span>${e}</span><div class="zbite">${l.map(t=>`<img src="${url(kol=='w'?'b':'w',t.toUpperCase())}" alt="">`).join('')}${r>0?`<em>+${r}</em>`:''}</div></div>${z!=null?`<div class="zeg" data-z="${kol}">${czasT(z)}</div>`:''}</div>`}
export function listaR(h,kl){let r='';for(let i=0;i<h.length;i+=2)r+=`<li><span>${i/2+1}.</span>${[i,i+1].map(j=>h[j]?`<b class="${kl[j]?'k-'+kl[j]:''}">${fig(h[j])}</b>`:'<b></b>').join('')}</li>`;return`<ol class="ruchy" id="ruchy">${r||''}</ol>`}
export function odlicz(t,z){const e=$(`[data-z="${t}"]`);if(e){e.textContent=czasT(z);e.classList.toggle('malo',z<20000)}}
export {fig};
