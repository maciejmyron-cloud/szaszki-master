// Wybiera zadania z otwartej bazy Lichess (CC0). Użycie: node zadania.mjs baza.csv.zst wynik.js
import fs from 'node:fs';import zlib from 'node:zlib';
const [,,inp,out]=process.argv;
const TH=['mateIn1','mateIn2','mateIn3','fork','pin','skewer','discoveredAttack','hangingPiece','deflection','attraction','backRankMate','trappedPiece','sacrifice','defensiveMove','quietMove','intermezzo','promotion','advancedPawn','pawnEndgame','rookEndgame','exposedKing','kingsideAttack','capturingDefender','interference','doubleCheck','smotheredMate','xRayAttack','zugzwang','endgame','middlegame','opening','bishopEndgame','queenEndgame','knightEndgame','crushing','advantage','equality','clearance'];
const CORE=TH.slice(0,28);
const cnt={},rows=[];let n=0;
const PER=38; // na motyw i przedział 100 pkt
// plik pzstd: ramki poprzedzone nagłówkiem 12 B z długością następnej ramki
const buf=fs.readFileSync(inp),fr=[];
for(let p=0;p<buf.length;){const m=buf.readUInt32LE(p);if((m&0xfffffff0)>>>0!==0x184D2A50)throw Error('nieznany format '+m.toString(16));const L=buf.readUInt32LE(p+8);fr.push([p+12,L]);p+=12+L;}
console.log('ramek',fr.length);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const pick=fr.map(x=>[rnd(),x]).sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1]);
for(const [p,L] of pick)for(const l of zlib.zstdDecompressSync(buf.subarray(p,p+L)).toString().split('\n').slice(1,-1)){
  n++;
  const c=l.split(',');const rt=+c[3];
  if(rt<500||rt>=2400||+c[4]>85||+c[5]<92||+c[6]<1500)continue;
  // rozrzut po całej bazie, nie tylko początek pliku
  const t=c[7].split(' ');const b=Math.floor(rt/100);
  const need=CORE.filter(x=>t.includes(x)&&(cnt[x+b]||0)<PER);
  if(!need.length)continue;
  for(const x of CORE)if(t.includes(x))cnt[x+b]=(cnt[x+b]||0)+1;
  rows.push([c[0],c[1],c[2],rt,t.map(x=>TH.indexOf(x)).filter(i=>i>=0)]);
}
fs.writeFileSync(out,'window.ZADANIA='+JSON.stringify({motywy:TH,lista:rows})+';');
console.log('przejrzane',n,'wybrane',rows.length,(fs.statSync(out).size/1e6).toFixed(2)+' MB');
const h={};rows.forEach(x=>h[Math.floor(x[3]/100)]=(h[Math.floor(x[3]/100)]||0)+1);console.log(h);
