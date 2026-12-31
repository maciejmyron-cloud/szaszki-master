// Wersje internetowe. ART: prywatna strona w claude.ai (jej baza i konto). STRONA: publiczna strona z profilami (src/supa.js, ustawienia w konfig.js).
import {S,naZapis,zastosuj,znacznik,zerujZnacznik} from './pamiec.js';
export const WEB=location.protocol!='file:',STRONA=window.STRONA||null;
const skrypt=u=>new Promise((r,x)=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=()=>{s.remove();x(Error('brak '+u))};document.head.append(s)});
let sup=null;export const supa=()=>STRONA?.sb?sup||=skrypt('supa.js').then(()=>{const x=window.SUPA(STRONA.sb);return x}).catch(e=>{sup=null;throw e}):Promise.resolve(null);
const uzyj=n=>WEB&&window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
let b,u;export const baza=()=>STRONA?supa().then(async x=>{if(x&&await x.id())await x.zegar();return x?.db||null}).catch(()=>null):b||=uzyj('db');const user=()=>STRONA?supa().catch(()=>null):u||=uzyj('user');
export const mojeId=async()=>{try{return await(await user())?.id()||null}catch{return null}};
export const profile=async ids=>{try{return await(await user())?.profiles(ids)||{}}catch{return{}}};
export const moznaPisac=async()=>{if(STRONA)return true;try{return await(await user())?.can('data.write')??null}catch{return null}};
// ---------- postęp: jeden dokument, spakowany. Znacznik = ostatnia wersja z bazy, którą to urządzenie widziało ----------
const los=()=>Math.random().toString(36).slice(2,10);let JA=los(),ref=null,brudny=false,trwa=false,cz=null,poPobraniu=()=>{};
const spak=async t=>{const r=new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))),a=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)};
const rozp=async s=>new Response(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
async function pobierz(){const r=ref,s=await r.get();if(r!==ref)return false;if(!s.exists){if(s.metadata?.fromCache)throw Error('brak pewnego odczytu');return false}const d=s.data();if(!(d.c>znacznik())||d.n==JA)return false;const x=JSON.parse(await rozp(d.z));if(r!==ref)return false;zastosuj(x,d.c);znacznik(d.c);poPobraniu();return true}
async function wyslij(){if(!ref||trwa||!brudny)return;trwa=true;const r=ref;try{if(await pobierz()){brudny=false;return}if(r!==ref)return;brudny=false;const c=S.c||Date.now();await r.set({c,n:JA,z:await spak(JSON.stringify({...S,ust:undefined}))});znacznik(c)}catch(e){brudny=true;console.warn('chmura',e.code||e.message)}finally{trwa=false}}
async function polacz(){const db=await baza(),id=await mojeId();if(!db||!id)return;ref=db.doc(`data/users/${id}/postep`);try{if(!await pobierz()&&S.c>=znacznik()&&S.c){brudny=true;await wyslij()}}catch(e){console.warn('chmura',e.code||e.message)}}
export async function startChmury(cb){if(!WEB)return;poPobraniu=cb;naZapis(()=>{brudny=true;cz||=setTimeout(()=>{cz=null;wyslij()},6000)});
  addEventListener('visibilitychange',()=>{if(!ref)return;if(document.hidden)wyslij();else if(!trwa&&!brudny)pobierz().catch(()=>{})});await polacz()}
// profil na stronie publicznej: po założeniu wysyła postęp z tej przeglądarki, po zalogowaniu bierze ten z konta
export async function podlacz(zKonta){JA=los();if(zKonta){zerujZnacznik();brudny=false}await polacz()}
export async function odlacz(){while(trwa)await new Promise(r=>setTimeout(r,60));await wyslij();ref=null;brudny=false;zerujZnacznik()}
