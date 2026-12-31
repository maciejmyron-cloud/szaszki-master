// Faktury interfejsu (orzech, rama z listwą, sukno, szczotkowany mosiądz, śrubka) -> zasoby/faktury/. Użycie: node narzedzia/faktury.mjs <folder z node_modules playwright-core>
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const K=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),{chromium}=createRequire(path.resolve(process.argv[2],'x.js'))('playwright-core'),Z=path.join(K,'zasoby/faktury');fs.mkdirSync(Z,{recursive:true});
const b=await chromium.launch({channel:'chrome',headless:true}),p=await b.newPage();
const r=await p.evaluate(async src=>{
  const im=await new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=src}),cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};let z=7;const los=()=>(z=(z*16807)%2147483647)/2147483647,o={};
  // deska: jedna klepka blatu, słój pionowo, jaśniejsza i cieplejsza niż stół
  const deska=(w,h,sy)=>{const[c,g]=cv(w,h);g.filter='brightness(1.32) saturate(1.12) contrast(1.08)';g.translate(w,0);g.rotate(Math.PI/2);g.drawImage(im,40,sy,1960,250,0,0,h,w);return c};
  o['drewno.jpg']=deska(250,1400,770).toDataURL('image/jpeg',.82);
  // rama 9-częściowa: cztery listwy przycięte pod kątem, fazka, w środku mosiężny drut
  {const N=360,B=48,[c,g]=cv(N,N),d=deska(B,N,262);for(let i=0;i<4;i++){g.save();g.translate(N/2,N/2);g.rotate(i*Math.PI/2);g.translate(-N/2,-N/2);g.beginPath();g.moveTo(0,0);g.lineTo(B,B);g.lineTo(B,N-B);g.lineTo(0,N);g.closePath();g.clip();g.drawImage(d,0,0);const q=g.createLinearGradient(0,0,B,0);
    const s=[.16,.10,-.10,.02][i];for(const[t,v]of[[0,-.55],[.07,.20],[.2,.06],[.62,0],[.72,-.35],[.78,-.55],[1,-.55]]){const x=v+(t>.05&&t<.7?s:0);q.addColorStop(t,x>0?`rgba(255,226,180,${x})`:`rgba(12,5,1,${-x})`)}g.fillStyle=q;g.fillRect(0,0,B,N);
    const m=g.createLinearGradient(B-11,0,B-3,0);m.addColorStop(0,'#6d4a14');m.addColorStop(.35,i==0||i==1?'#f6dc9a':'#d8ad58');m.addColorStop(1,'#7a5317');g.fillStyle=m;g.fillRect(B-11,0,8,N);g.restore()}o['rama.jpg']=(()=>{g.fillStyle='#123427';g.fillRect(B,B,N-2*B,N-2*B);return c.toDataURL('image/jpeg',.9)})()}
  // sukno: sam szum z przezroczystością, kolor daje CSS
  {const N=96,[c,g]=cv(N,N),d=g.createImageData(N,N);for(let i=0;i<N*N;i++){const v=los();d.data.set(v<.5?[0,0,0,v*20|0]:[225,255,225,(v-.5)*12|0],i*4)}g.putImageData(d,0,0);g.globalAlpha=.02;for(let i=0;i<95;i++){g.strokeStyle=los()<.5?'#000':'#dfffe6';g.lineWidth=.7;const x=los()*N,y=los()*N,a=los()*6.28;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7);g.stroke()}o['sukno.png']=c.toDataURL('image/png')}
  // mosiądz: odbicia w szerokich pasach, bardzo drobna szczotka, światło z góry
  {const W=600,H=160,[c,g]=cv(W,H),q=g.createLinearGradient(0,0,0,H);for(const[t,k]of[[0,'#f3cf7c'],[.16,'#e6bb5f'],[.5,'#d3a144'],[.84,'#b98431'],[1,'#a37026']])q.addColorStop(t,k);g.fillStyle=q;g.fillRect(0,0,W,H);
    const s=g.createLinearGradient(0,H*.9,W,0);for(const[t,a]of[[0,-.10],[.12,.06],[.2,.22],[.27,.10],[.4,-.10],[.55,-.02],[.66,.15],[.72,.06],[.86,-.12],[1,.05]])s.addColorStop(t,a>0?`rgba(255,247,214,${a})`:`rgba(88,48,4,${-a})`);g.fillStyle=s;g.fillRect(0,0,W,H);
    for(let y=0;y<H;y+=1){g.fillStyle=los()<.5?`rgba(255,246,210,${los()*.055})`:`rgba(80,46,6,${los()*.06})`;g.fillRect(0,y,W,1)}o['mosiadz.jpg']=c.toDataURL('image/jpeg',.9)}
  return o},'data:image/jpeg;base64,'+fs.readFileSync(path.join(K,'zasoby/obrazki/blat.jpg')).toString('base64'));
for(const n in r)fs.writeFileSync(path.join(Z,n),Buffer.from(r[n].split(',')[1],'base64'));
fs.writeFileSync(path.join(Z,'srubka.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><defs><radialGradient id="a" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff0c0"/><stop offset=".5" stop-color="#c99a48"/><stop offset="1" stop-color="#6b4713"/></radialGradient></defs><circle cx="10" cy="10.700" r="8.800" fill="#3a2406" opacity=".55"/><circle cx="10" cy="10" r="8.400" fill="url(#a)" stroke="#6b4713" stroke-width=".8"/><path d="M4.600 13.200L15.400 6.800" stroke="#4a2f0a" stroke-width="2.200"/><path d="M4.900 14.300L15.900 7.900" stroke="#ffe9b0" stroke-width=".7" opacity=".8"/></svg>');
await b.close();for(const f of fs.readdirSync(Z))console.log(f,fs.statSync(path.join(Z,f)).size);
