// Cięższe zasoby (sala w dzień i wieczorem, dodatkowe komplety figur) leżą w osobnych plikach i dochodzą dopiero, gdy są potrzebne.
// Zwykły <script>, bo fetch nie działa z dysku (file://).
const P={};export const pakiet=n=>P[n]||=new Promise((r,x)=>{const s=document.createElement('script');s.src='pak-'+n+'.js';s.onload=r;s.onerror=()=>{delete P[n];s.remove();x(Error('Brak pliku pak-'+n))};document.head.append(s)});
