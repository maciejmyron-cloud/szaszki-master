// Figury 2D (plansza z góry, zbite figury, okno przemiany). Komplet wybiera się w Ustawieniach; pliki: zasoby/figury2d.json, składa je narzedzia/figury2d.mjs.
import {S} from './pamiec.js';import {ZNAKI} from './znaki.js';
export const KOMPLETY2={staunton:'Staunton',klubowe:'Klubowe',turniejowe:'Turniejowe',drewniane:'Drewniane',grube:'Grube',proste:'Proste'};
const P={};
export const url=(k,t,n=S.ust.figury2d)=>{const z=ZASOBY.figury2d[n]?n:'staunton';return P[z+k+t]||='data:image/svg+xml;base64,'+btoa(ZASOBY.figury2d[z][k+t])};
// znak działu w menu i w planie dnia: jednobarwna sylwetka
export const znakD=n=>`<svg class="ik" viewBox="0 0 512 512" aria-hidden="true">${ZNAKI[n]}</svg>`;
export const KORONA='<svg class="kor" viewBox="0 0 24 18" aria-hidden="true"><path d="M2 3l5.500 5L12 1l4.500 7L22 3l-2.200 13H4.200z"/></svg>';
