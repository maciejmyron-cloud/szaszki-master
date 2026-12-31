// Stockfish 19 lite w osobnym wątku. Oceny zawsze z perspektywy białych.
let js;
export class Silnik{
  constructor(){
    // z file:// wątek nie może pobrać pliku wasm, więc dostaje go w swoim kodzie
    if(!js)js=URL.createObjectURL(new Blob(['const W64="',ZASOBY.sfwasm,'";self.fetch=async()=>new Response(Uint8Array.from(atob(W64),c=>c.charCodeAt(0)),{headers:{"content-type":"application/wasm"}});\n',ZASOBY.sfjs],{type:'text/javascript'}));
    this.kol=Promise.resolve();this.gen=0;this.w=new Worker(js+'#silnik.wasm');this.w.onmessage=e=>this.l?.(String(e.data));
    this.gotowy=new Promise((r,x)=>{this.l=s=>{if(s.startsWith('uciok'))r()};this.w.onerror=e=>x(e);this.w.postMessage('uci')})}
  // zwraca {v, mat, linie:[{v,pv}]}; null gdy przerwano
  go({fen,ruchy=[],depth,ms,mpv=1,info}){const g=this.gen;const z=this.kol.then(()=>this.gotowy).then(()=>g!=this.gen?null:new Promise(r=>{
      const L=[],znak=(fen.split(' ')[1]=='w')==(ruchy.length%2==0)?1:-1;const wynik=()=>({v:L[0]?.v??0,linie:L.filter(Boolean),d:this.d});
      this.l=s=>{if(s.startsWith('info')&&s.includes(' pv ')&&!/bound/.test(s)){const m=s.match(/depth (\d+).*? multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)/);if(m){this.d=+m[1];const n=+m[4];L[m[2]-1]={v:znak*(m[3]=='cp'?n:n>0?10000-n:-10000-n),pv:m[5].trim().split(' ')};if(info&&+m[2]==1&&g==this.gen)info(wynik())}}
        else if(s.startsWith('bestmove')){this.akt=false;const b=s.split(' ')[1];if(!L[0]&&b&&b!='(none)')L[0]={v:0,pv:[b]};r(g==this.gen?wynik():null)}};
      this.akt=true;this.w.postMessage('setoption name MultiPV value '+mpv);this.w.postMessage('position fen '+fen+(ruchy.length?' moves '+ruchy.join(' '):''));this.w.postMessage('go'+(depth?' depth '+depth:'')+(ms?' movetime '+ms:''))}));this.kol=z.catch(()=>{});return z}
  przerwij(){this.gen++;if(this.akt)this.w.postMessage('stop')}
}
