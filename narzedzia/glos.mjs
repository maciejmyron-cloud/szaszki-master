// Nagrywa kwestie Stefana (src/kwestie.js) w ElevenLabs. Bierze klucz ze zmiennej ELEVENLABS_API_KEY, nigdzie go nie zapisuje.
// Użycie: node narzedzia/glos.mjs [ile]    nagrywa brakujące; po zmianie tekstu tylko nowe zdania. Potrzebny ffmpeg.
// Bezpiecznik: przed każdym zdaniem rezerwuje jego koszt i nie zaczyna, gdy zostałoby mniej niż ZAPAS (domyślnie 20) kredytów. STAWKA = kredyty za znak (eleven_v4: 0,4).
import fs from 'node:fs';import path from 'node:path';import {execFile} from 'node:child_process';import {fileURLToPath} from 'node:url';import {wszystkie,idKw} from '../src/kwestie.js';
const GLOS=process.env.GLOS_ID||'GYIFzZqrrlcE48raxPZg'/* Dziadek Wiktor */,MODEL='eleven_v4',KL=process.env.ELEVENLABS_API_KEY;if(!KL)throw Error('Brak ELEVENLABS_API_KEY');
const D=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../zasoby/glos');fs.mkdirSync(D,{recursive:true});const plik=t=>path.join(D,idKw(t)+'.mp3');
const ff=a=>new Promise((r,x)=>execFile('ffmpeg',['-hide_banner','-y',...a],(e,_,b)=>e?x(e):r(b)));
const W=wszystkie();const zb=new Set(W.map(t=>idKw(t)+'.mp3'));if(zb.size!=W.length)throw Error('powtórzony skrót');
const q=(process.env.TYLKO?W.filter(t=>new RegExp(process.env.TYLKO).test(t)):W).filter(t=>!fs.existsSync(plik(t))).slice(0,+process.argv[2]||1e9);const n=q.length;let koszt=0,ok=0,stawka=+process.env.STAWKA||1;
const stan=async()=>{const r=await fetch('https://api.elevenlabs.io/v1/user/subscription',{headers:{'xi-api-key':KL}});if(!r.ok)throw Error('limit: '+r.status);const s=await r.json();return s.character_limit-s.character_count};let wolne=await stan();const ZAPAS=+process.env.ZAPAS||20;console.log('kredytów zostało',wolne,', potrzeba ok.',q.reduce((a,t)=>a+t.length,0));console.log('do nagrania',n,'z',W.length);
await Promise.all([0,1,2].map(async()=>{while(q.length){const t=q.shift(),tmp=plik(t)+'.surowe',rez=Math.ceil(t.length*stawka);if(wolne-rez<ZAPAS){console.log('nie starczy:',t);continue}wolne-=rez;
  for(let p=0;;p++){const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${GLOS}?output_format=mp3_44100_128`,{method:'POST',headers:{'xi-api-key':KL,'content-type':'application/json'},body:JSON.stringify({text:t,model_id:MODEL,language_code:'pl'})});
    if(r.ok){const c=+r.headers.get('character-cost')||rez;koszt+=c;wolne+=rez-c;stawka=Math.max(stawka,c/t.length);fs.writeFileSync(tmp,Buffer.from(await r.arrayBuffer()));break}if(r.status==429&&p<6){await new Promise(z=>setTimeout(z,1500*(p+1)));continue}q.length=0;throw Error(r.status+' '+(await r.text()).slice(0,300))}
  const I=+(/I:\s+(-?[\d.]+) LUFS\s+Threshold[\s\S]*$/.exec((await ff(['-i',tmp,'-af','ebur128','-f','null','-'])).split('Summary').pop())?.[1]??-28),g=Math.max(-6,Math.min(18,-19-I));
  await ff(['-i',tmp,'-af',`silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,volume=${g.toFixed(1)}dB,alimiter=limit=0.85:level=disabled,apad=pad_dur=0.12`,'-ac','1','-b:a','80k','-f','mp3',plik(t)]);fs.rmSync(tmp);if(++ok%40==0)console.log(ok+'/'+n)}}));
console.log('nagrane',ok,'koszt',koszt,'zostało',await stan());
