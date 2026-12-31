// Strona publiczna: konto, postęp i stoły w Supabase. Osobny plik (strona/supa.js), wczytywany przez src/chmura.js.
// Udaje tę samą bazę, której używa wersja w claude.ai (doc, collection, onSnapshot), więc online.js i chmura.js są wspólne.
import {createClient} from '@supabase/supabase-js';
window.SUPA=({url,klucz})=>{
  const s=createClient(url,klucz,{auth:{storageKey:'szaszki-konto',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  const PO={email_exists:'Ten e-mail ma już profil. Wybierz „Mam już profil”.',user_already_exists:'Ten e-mail ma już profil.',invalid_credentials:'Zły e-mail albo hasło.',weak_password:'Hasło musi mieć co najmniej 8 znaków.',email_address_invalid:'Sprawdź adres e-mail.',validation_failed:'Sprawdź adres e-mail i hasło.',over_request_rate_limit:'Za dużo prób. Odczekaj chwilę.',same_password:'To jest już twoje hasło.'};
  const rzuc=e=>{if(!e)return;throw Object.assign(Error(PO[e.code]||(/fetch|network/i.test(e.message)?'Brak połączenia. Sprawdź internet.':e.code=='P0001'||e.code=='42501'?e.message:'Coś poszło nie tak. Spróbuj jeszcze raz.')),{code:e.code,opis:e.message})},w=async q=>{const {data,error}=await q;rzuc(error);return data};
  const ja=async()=>(await s.auth.getSession()).data.session?.user||null;
  let przes=0;const zegar=async()=>{const a=Date.now(),x=await w(s.rpc('teraz')).catch(()=>null);if(x)przes=Math.round((a+Date.now())/2)-x}; // różnica zegara serwera i tego urządzenia
  const zW=r=>r&&{...r,t:r.t+przes,k:r.k+przes},snap=r=>({exists:!!r,data:()=>r,id:r?.id,metadata:{}});
  // na żywo przez Realtime, a co kilka sekund zapytanie na wypadek zerwanego połączenia
  const nasluch=(nazwa,filtr,czytaj,co)=>{let zyje=true,t=null,ost='';const daj=()=>{clearTimeout(t);t=setTimeout(async()=>{try{const x=await czytaj();if(zyje&&JSON.stringify(x)!=ost){ost=JSON.stringify(x);nasluch.cb.get(kan)?.(x)}}catch{}},80)},kan=s.channel(nazwa+Math.random().toString(36).slice(2,8));kan.on('postgres_changes',{event:'*',schema:'public',table:'partie',...(filtr?{filter:filtr}:{})},daj).subscribe(st=>st=='SUBSCRIBED'&&daj());nasluch.daj.add(daj);const i=setInterval(()=>document.hidden||daj(),co),wr=()=>document.hidden||daj();addEventListener('visibilitychange',wr);daj();return{kan,koniec(){zyje=false;nasluch.daj.delete(daj);clearInterval(i);clearTimeout(t);removeEventListener('visibilitychange',wr);nasluch.cb.delete(kan);s.removeChannel(kan)}}};nasluch.cb=new Map;nasluch.daj=new Set;const poZm=x=>{nasluch.daj.forEach(f=>f());return x};
  const slucham=(n,f,cz,co,cb)=>{const x=nasluch(n,f,cz,co);nasluch.cb.set(x.kan,cb);return x.koniec};
  const partia=id=>{const cz=async()=>zW(await w(s.from('partie').select('*').eq('id',id).maybeSingle()));return{id,get:async()=>snap(await cz()),set:d=>w(s.from('partie').insert({id,...d})).then(poZm),delete:()=>w(s.from('partie').delete().eq('id',id)).then(poZm),acquire:async()=>({acquired:true}),
    update:async d=>{const r=await w(s.from('partie').update(d).eq('id',id).select('id'));if(!r.length)throw Object.assign(Error('Ktoś już usiadł przy tym stole.'),{code:'zajete'})},onSnapshot:cb=>slucham('p'+id,'id=eq.'+id,cz,6000,r=>cb(snap(r)))}};
  const postep=id=>({get:async()=>snap(await w(s.from('postep').select('c,n,z').eq('id',id).maybeSingle())),set:d=>w(s.from('postep').upsert({id,...d}))});
  const db={doc:p=>p.startsWith('partie/')?partia(p.slice(7)):postep(p.split('/')[2]),collection:()=>({doc:()=>partia(crypto.randomUUID()),orderBy(){return this},limit(){return this},
    onSnapshot(cb){let u;const cz=async()=>{u||=(await ja())?.id;const t=Date.now()-przes;return(await w(s.from('partie').select('*').or(`and(st.eq.czeka,k.gt.${t-15e4}),and(st.eq.czeka,tc.eq.0,k.gt.${t-6048e5}),w.eq.${u},b.eq.${u}`).order('t',{ascending:false}).limit(40))).map(zW)};return slucham('stoly',null,cz,15000,l=>cb({docs:l.map(snap)}))}})};
  const imieZ=async(id,imie)=>w(s.from('profile').upsert({id,imie}));
  return{db,zegar,id:async()=>(await ja())?.id||null,profiles:async ids=>Object.fromEntries((ids.length?await w(s.from('profile').select('id,imie').in('id',ids)):[]).map(x=>[x.id,{name:x.imie}])),
    konto:async()=>{const u=await ja();return u&&{id:u.id,email:u.email||''}},
    async nowy(imie){let u=await ja();if(!u){const {data,error}=await s.auth.signInAnonymously();rzuc(error);u=data.user}await imieZ(u.id,imie);return u.id},
    async ustawImie(imie){await imieZ((await ja()).id,imie)},
    async haslo(email,password){if((await ja()).email!=email){const {error}=await s.auth.updateUser({email});rzuc(error)}const {error}=await s.auth.updateUser({password});rzuc(error);await s.auth.refreshSession()},
    async zaloguj(email,password){const {data,error}=await s.auth.signInWithPassword({email,password});rzuc(error);return(await w(s.from('profile').select('imie').eq('id',data.user.id).maybeSingle()))?.imie||''},
    wyloguj:()=>s.auth.signOut({scope:'local'}),async usun(){await w(s.rpc('usun_profil'));await s.auth.signOut({scope:'local'})}}};
