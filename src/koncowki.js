// cel: 'win' (wygraj) albo 'draw' (utrzymaj remis). gracz: kolor gracza.
export const KONCOWKI=[
{id:'2w',etap:0,nazwa:'Dwie wieże: drabinka',fen:'8/8/8/4k3/8/8/8/R3K2R w - - 0 1',cel:'win',zasada:'Jedna wieża odcina linię, druga daje szacha na następnej. Gdy król podejdzie do wieży, odjedź nią daleko w bok.'},
{id:'hk',etap:0,nazwa:'Mat hetmanem',fen:'8/8/8/4k3/8/8/8/3QK3 w - - 0 1',cel:'win',zasada:'Postaw hetmana o skok skoczka od króla i powtarzaj jego ruchy, aż trafi na brzeg. Potem przyprowadź króla. Uważaj na pata: gdy król stoi w rogu, zostaw mu pole.'},
{id:'wk',etap:0,nazwa:'Mat wieżą',fen:'8/8/8/4k3/8/8/8/R3K3 w - - 0 1',cel:'win',zasada:'Wieża odcina linię, król idzie do króla. Gdy króle staną naprzeciw siebie, szach wieżą z boku spycha rywala o rząd. Jeśli brakuje tempa, zrób ruch wyczekujący wieżą.'},
{id:'opoz',etap:0,nazwa:'Opozycja: wygraj pionem',fen:'8/8/4k3/8/8/4K3/4P3/8 w - - 0 1',cel:'win',promo:1,zasada:'Król idzie PRZED pionem. Stań naprzeciw króla rywala z jednym polem przerwy tak, żeby to on musiał ruszyć. Pion rusza dopiero, gdy król zajął ważne pola.'},
{id:'opozr',etap:0,nazwa:'Opozycja: obroń remis',fen:'4k3/8/8/4PK2/8/8/8/8 b - - 0 1',cel:'draw',zasada:'Trzymaj się przed pionem. Gdy musisz się cofnąć, cofaj się prosto do tyłu, a potem zajmij opozycję, kiedy biały król wejdzie obok piona.'},
{id:'kwadrat',etap:1,nazwa:'Reguła kwadratu',fen:'8/8/8/8/3k3P/8/8/K7 b - - 0 1',cel:'draw',zasada:'Narysuj w głowie kwadrat od piona do pola przemiany. Jeśli wejdziesz królem do kwadratu, dogonisz piona.'},
{id:'tempo',etap:1,nazwa:'Zapasowe tempo',fen:'8/3k4/8/3K4/8/3P4/8/8 w - - 0 1',cel:'win',promo:1,zasada:'Króle stoją naprzeciw siebie i ruch jest twój. Pion ma zapasowy ruch: oddajesz nim kolejkę rywalowi i to on musi ustąpić.'},
{id:'przelom',etap:2,nazwa:'Przełom pionowy',fen:'7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1',cel:'win',promo:1,zasada:'Trzy na trzy, a twoje piony są dalej. Poświęć środkowego piona, potem kolejnego, i jeden przejdzie.'},
{id:'daleki',etap:2,nazwa:'Daleki wolny pion',fen:'8/5pk1/6p1/8/P7/6P1/5PK1/8 w - - 0 1',cel:'win',promo:1,zasada:'Daleki pion jest przynętą. Rywal musi po niego iść, a ty królem zbierasz piony po drugiej stronie.'},
{id:'zlygoniec',etap:2,nazwa:'Zły goniec, dobry remis',fen:'6k1/8/8/6KP/8/8/4B3/8 b - - 0 1',cel:'draw',zasada:'Pion skrajny i goniec, który nie kontroluje pola przemiany. Wejdź do rogu i z niego nie wychodź, to jest remis.'},
{id:'2g',etap:3,nazwa:'Mat dwoma gońcami',fen:'8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1',cel:'win',zasada:'Gońce obok siebie tworzą ścianę. Król pomaga zapędzić rywala na brzeg, a potem do rogu.'},
{id:'hp',etap:3,nazwa:'Hetman kontra pion na 7. linii',fen:'7Q/8/8/8/8/8/3pk3/K7 w - - 0 1',cel:'win',promo:0,zasada:'Szachuj tak, żeby król musiał stanąć przed swoim pionem. Wtedy masz darmowy ruch królem. Powtarzaj, aż twój król dojdzie.'},
{id:'lucena',etap:4,nazwa:'Pozycja Luceny: most',fen:'1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',cel:'win',promo:0,zasada:'Najpierw szach wieżą odpędza króla. Potem wieża na czwartą linię: to most, który zasłoni twojego króla przed szachami.'},
{id:'philidor',etap:4,nazwa:'Obrona Philidora',fen:'4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1',cel:'draw',zasada:'Trzymaj wieżę na szóstej linii, aż pion tam wejdzie. Wtedy wieża jedzie na sam dół i szachuje od tyłu.'},
{id:'zapionem',etap:5,nazwa:'Wieża za wolnym pionem',fen:'8/8/8/P4k2/8/8/1K5r/R7 w - - 0 1',cel:'win',promo:0,zasada:'Wieża najsilniejsza jest za swoim pionem: z każdym krokiem piona ma więcej miejsca. Król pomaga, kryjąc się przed szachami.'},
{id:'hwieza',etap:6,nazwa:'Hetman kontra wieża',fen:'8/8/8/8/3k4/4r3/8/KQ6 w - - 0 1',cel:'win',zasada:'Zbliż króla, odbieraj pola i szukaj podwójnego uderzenia na króla i wieżę, gdy się rozdzielą.'}
];
