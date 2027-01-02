// Klocki kursów. f = pozycja (FEN), q = co zrobić, a = co z tego zapamiętać.
// K: zagraj całą linię (ruchy rywala idą same); P: partia do oglądania, „!” przed ruchem = zgadujesz ty, {…} = przystanek z komentarzem;
// Z: zadanie z bazy Lichess (numer); O: kliknij pola; W: wybierz odpowiedź (pierwsza jest dobra); G: dograj z silnikiem (cel: mat, pion, remis albo podst, czyli bez podstawki; przy dwóch ostatnich n ruchów).
export const K=(f,q,l,a)=>({t:'k',f,q,l,a}),P=(f,q,l,a,ja='w')=>({t:'p',f,q,l,a,ja}),Z=(id,a)=>({t:'z',id,a}),O=(f,q,p,a)=>({t:'o',f,q,p,a}),W=(f,q,w,a)=>({t:'w',f,q,w,a}),G=(f,q,cel,a,n)=>({t:'g',f,q,cel,a,n});
export const r=(n,z,k)=>({n,z,k});
// linia P na kroki: {san, moj (zgadujesz), kom (komentarz po ruchu)}
export const rozbij=l=>[...l.matchAll(/(!?)([^\s{}]+)(?:\s*\{([^}]*)\})?/g)].map(m=>({san:m[2],moj:!!m[1],kom:m[3]}));
export const idKw=k=>k.t=='z'?'z'+k.id:k.t+k.f.split(' ').slice(0,2).join(' ')+(k.t=='w'?k.w[0]:k.t=='o'?k.p[0]:k.t=='g'?k.cel:k.l.slice(0,12)+k.l.length);
