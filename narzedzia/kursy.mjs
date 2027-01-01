// Zadania do kursów: wyciąga z otwartej bazy Lichess (CC0) pozycje o numerach użytych w src/kursy/*.js. Użycie: node narzedzia/kursy.mjs baza.csv.zst
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const K=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),ids=new Set,r={};
for(const n of fs.readdirSync(path.join(K,'src/kursy')))for(const m of fs.readFileSync(path.join(K,'src/kursy',n),'utf8').matchAll(/\bZ\('(\w{5})'/g)){if(ids.has(m[1]))console.log('dwa razy:',m[1],n);ids.add(m[1])}
const b=fs.readFileSync(process.argv[2]);
for(let p=0;p<b.length&&Object.keys(r).length<ids.size;){const L=b.readUInt32LE(p+8),t=zlib.zstdDecompressSync(b.subarray(p+12,p+12+L)).toString('latin1');p+=12+L;
  for(let i=0,j;(j=t.indexOf('\n',i))>=0;i=j+1)if(ids.has(t.slice(i,i+5))&&t[i+5]==','){const x=t.slice(i,j).split(',');r[x[0]]=[x[1],x[2],+x[3]]}}
const brak=[...ids].filter(i=>!r[i]);if(brak.length)console.log('brak w bazie (albo na styku ramek):',brak.join(' '));
fs.writeFileSync(path.join(K,'src/kursy/zadania.js'),'// Składa narzedzia/kursy.mjs z bazy zadań Lichess (CC0): numer -> [pozycja, ruchy (pierwszy gra rywal), ranking].\nexport const ZK={\n'+[...ids].filter(i=>r[i]).map(i=>`'${i}':${JSON.stringify(r[i])}`).join(',\n')+'\n};\n');console.log('zadań:',Object.keys(r).length,'z',ids.size);
