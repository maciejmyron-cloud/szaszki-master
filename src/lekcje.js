// Lekcje. Każda zasada (z) ma od razu zadanie, na końcu sprawdzian z pamięci bez zasad na ekranie.
// Typy: pole (kliknij pola ok, wszystkie; jedno:1 = wystarczy jedno z listy), ruch (zagraj; sc:1 = tylko ruchy z listy), wyb (wybierz; pierwsza odpowiedź jest dobra, na ekranie są mieszane).
// Krok bez fen zostawia poprzednią pozycję, krok bez z należy do poprzedniej zasady.
const pole=(z,fen,q,ok,a,e)=>({t:'pole',z,fen,q,ok,a,...e}),ruch=(z,fen,q,ok,a,e)=>({t:'ruch',z,fen,q,ok,a,...e}),wyb=(z,fen,q,o,a)=>({t:'wyb',z,fen,q,o,a});
export const LEKCJE=[
{id:'checklista',etap:0,nazwa:'Trzy pytania przed ruchem',kroki:[
 pole('Na 1100 większość partii rozstrzygają podstawki. Pierwsze pytanie przed każdym ruchem: co grozi rywal?','rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2','Hetman wszedł na h5. Kliknij to, co może zbić za darmo.',['e5'],'Pion e5 nie ma obrońcy. Piony f7 i h7 ktoś broni.'),
 ruch(0,0,'Obroń go i przy okazji rozwiń figurę.',['Nc6'],'Skoczek c6 broni piona i wchodzi do gry.',{sc:1}),
 ruch('Drugie pytanie: czy mam szacha, bicie albo groźbę? Sprawdzaj je zawsze w tej kolejności.','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','Białe zaczynają. Najpierw szachy i bicia.',['Qxf7#'],'Szach mat. Hetman bije na f7, a goniec go broni. Szachy sprawdza się zawsze jako pierwsze.'),
 pole('Trzecie pytanie: czy po moim ruchu coś zostaje bez obrony?','6k1/pp3ppp/2n5/8/3P4/5N2/PP3PPP/6K1 w - - 0 1','Chcesz skoczyć z f3 na g5. Kliknij to, co wtedy zostanie bez obrony.',['d4'],'Skoczek pilnował piona d4. Po skoku czarne po prostu go biją.')],
test:[
 wyb(0,0,'W jakiej kolejności szukasz ruchu?',['Szachy, bicia, groźby','Groźby, bicia, szachy','Najpierw plan, potem szachy'],'Szachy, bicia, groźby. Zawsze w tej kolejności.'),
 pole(0,'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','Ruch czarnych. Kliknij pole, na którym białe grożą matem.',['f7'],'Hetman i goniec celują w f7. Najpierw trzeba to zatrzymać.'),
 pole(0,'r2qr1k1/pp1n1ppp/2p5/3p4/3P2b1/2PBPN2/PP3PPP/R2Q1RK1 w - - 0 1','Kliknij czarną figurę, która stoi bez obrony.',['g4'],'Gońca na g4 nikt nie broni. Takie figury są celem ciosów.')]},
{id:'krol',etap:0,nazwa:'Król najpierw do domu',kroki:[
 ruch('Zrób roszadę zwykle do 10. ruchu. Król w środku to cel, gdy otworzy się linia e albo d.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','Schowaj króla.',['O-O'],'Król jest bezpieczny, a wieża wchodzi do gry.',{sc:1}),
 pole('Nie ruszaj pionów przed swoim królem bez powodu: każdy taki ruch zostawia dziurę na zawsze.','6k1/pp3p1p/4p1p1/3p4/3P4/4P3/PP3PPP/6K1 w - - 0 1','Czarne ruszyły piona z g7 na g6. Kliknij dwa pola, których pilnował na starym miejscu.',['f6','h6'],'Pola f6 i h6 to teraz dziury. Wejdzie tam skoczek, goniec albo hetman.'),
 ruch('Zostaw królowi okienko. Bez niego wystarczy jedna wieża na ostatniej linii.','6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','Czarny król nie ma okienka. Wykorzystaj to.',['Rd8#'],'Mat na ostatniej linii. Dlatego we własnej partii w spokojnym momencie zagraj h3 albo ...h6.'),
 wyb('Gdy rywal jeszcze nie zrobił roszady, otwieraj centrum.','r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w kq - 0 7','Czarny król stoi na e8. Który ruch otwiera centrum?',['d4','h3','a4'],'Pion d4 uderza w centrum. Otwarte linie prowadzą prosto na króla.')],
test:[
 wyb(0,0,'Do którego ruchu zwykle robisz roszadę?',['Do dziesiątego','Do dwudziestego','Dopiero w końcówce'],'Do dziesiątego ruchu król ma być w domu.'),
 ruch(0,'3r2k1/pp3ppp/8/8/3Q4/8/PP3PPP/3R2K1 w - - 0 1','Król czarnych nie ma okienka. Kończ partię.',['Qxd8#'],'Mat na ostatniej linii.'),
 wyb(0,0,'Rywal trzyma króla w środku. Co robisz z centrum?',['Otwieram je','Zamykam je','Nic, gram z boku'],'Otwierasz centrum, bo tam stoi jego król.')]},
{id:'figury',etap:1,nazwa:'Popraw najgorszą figurę',kroki:[
 pole('Gdy nie ma taktyki i nie wiesz, co grać, znajdź swoją najgorszą figurę i daj jej lepsze pole.','r4rk1/pp3ppp/2n1pn2/3p4/3P4/3BPN2/PP3PPP/N1R2RK1 w - - 0 1','Kliknij najgorszą białą figurę.',['a1'],'Skoczek w rogu ma tylko dwa ruchy. W centrum miałby osiem.'),
 ruch('Skoczek lubi pola w centrum, których nie może zaatakować żaden pion. To jest placówka.','6k1/1p2bp1p/p2p2p1/4p3/4P3/2N3P1/PP3P1P/6K1 w - - 0 1','Które pole jest placówką dla skoczka? Zagraj tam.',['Nd5'],'Pola d5 nie zaatakuje żaden czarny pion. Skoczek stąd trzyma całą pozycję.',{sc:1}),
 pole('Goniec jest dobry, gdy twoje piony stoją na polach innego koloru niż on.','r4rk1/pp3ppp/2n1pn2/3p4/3P1P2/P1PBP1P1/3B3P/R4RK1 w - - 0 1','Białe piony stoją na ciemnych polach. Kliknij dobrego gońca.',['d3'],'Goniec z d3 chodzi po jasnych polach, więc własne piony mu nie przeszkadzają.')],
test:[
 wyb(0,0,'Nie ma taktyki i nie masz planu. Co robisz?',['Poprawiam najgorszą figurę','Ruszam piona przed królem','Wymieniam hetmany'],'Szukasz najgorszej figury i dajesz jej lepsze pole.'),
 pole(0,'r4rk1/pp4pp/2p1p3/3p1p2/3P4/5N2/PPP2PPP/R4RK1 w - - 0 1','Kliknij placówkę dla białego skoczka.',['e5'],'Pola e5 nie zaatakuje żaden pion. Tam skoczek stoi na stałe.'),
 pole(0,'3r2k1/1b3ppp/p1p2n2/1p6/8/5N2/PPP2PPP/3R2K1 b - - 0 1','Grasz czarnymi. Kliknij swoją najgorszą figurę.',['b7'],'Goniec z b7 patrzy na własne piony. Trzeba mu znaleźć lepszą przekątną.')]},
{id:'czas',etap:1,nazwa:'Zegar to też figura',kroki:[
 wyb('Graj 10+0 albo dłużej, najlepiej 15+10. W blitzu utrwalasz błędy, a nie naukę.',0,'Masz pół godziny na szachy. Co wybierasz?',['Jedną partię 15+10','Sześć partii po 3 minuty','Dziesięć partii po minucie'],'Jedna przemyślana partia uczy więcej niż dziesięć szybkich.'),
 wyb('W debiucie graj szybko to, co znasz. Czas zostaw na momenty, gdy figury są w kontakcie.','r1bqk2r/ppp2ppp/2np1n2/2b1p1N1/2B1P3/3P4/PPP2PPP/RNBQK2R b KQkq - 1 6','Figury stoją pod biciem. Ile teraz myślisz?',['Dwie, trzy minuty','Pięć sekund','Połowę całego czasu'],'Tu rozstrzyga się partia, więc tu wydajesz czas.'),
 ruch('Gdy została ci minuta: tylko bezpieczne ruchy, szachy i wymiany.','6k1/5pp1/2p1p2p/3q4/8/8/3Q1PPP/R5K1 w - - 0 1','Masz minutę i wieżę więcej. Zagraj najprościej.',['Qxd5'],'Bez hetmanów nic ci nie grozi, a wieża więcej wystarczy.',{sc:1}),
 wyb('Po dwóch przegranych z rzędu zrób przerwę. Trzecia prawie nigdy nie idzie lepiej.',0,'Dwie przegrane z rzędu. Co teraz?',['Przerwa albo analiza','Szybki rewanż','Krótsze tempo'],'Przerwa albo analiza. Rewanż w złości to kolejne punkty w dół.')],
test:[
 wyb(0,0,'Które tempo uczy najwięcej?',['15+10','3+0','1+0'],'Piętnaście minut z dodatkiem. Masz czas zadać sobie trzy pytania.'),
 wyb(0,0,'Minuta na zegarze. Czego szukasz?',['Bezpiecznych ruchów, szachów i wymian','Pięknej ofiary','Nowego planu'],'Bezpieczne ruchy, szachy i wymiany.'),
 wyb(0,0,'Gdzie wydajesz najwięcej czasu?',['Gdy figury są w kontakcie','W znanym debiucie','Przy wymuszonym odbiciu'],'Tam, gdzie figury są w kontakcie i można coś stracić.')]},
{id:'wieze',etap:2,nazwa:'Wieże potrzebują linii',kroki:[
 ruch('Wieża bez otwartej linii to tylko droga ozdoba. Szukaj linii bez pionów i zajmij ją pierwszy.','r5k1/pp3ppp/2n1p3/3p4/3P4/2N1P3/PP3PPP/R5K1 w - - 0 1','Jedna linia nie ma pionów. Postaw na niej wieżę.',['Rc1'],'To jest otwarta linia c i teraz należy do ciebie.',{sc:1}),
 ruch('Siódma linia to raj: wieża bije piony i zamyka króla.','6k1/pp3ppp/8/8/8/8/PP3PPP/2R3K1 w - - 0 1','Czarne mają piony na siódmej linii. Gdzie wieża?',['Rc8#'],'Zanim pójdziesz po piony, sprawdź szacha. Wc8 to od razu mat, bo król nie ma okienka.'),
 ruch(0,'7k/pp4p1/7p/8/8/7P/PP3PP1/2R3K1 w - - 0 1','Teraz król ma okienko. Gdzie wieża stoi najlepiej?',['Rc7'],'Siódma linia: atakujesz b7 i g7, a król jest odcięty.'),
 ruch('Dwie wieże na jednej linii to najprostsza droga do wejścia.','3rr1k1/pp3ppp/4p3/3p4/3P4/4P3/PPR2PPP/5RK1 w - - 0 1','Zdwój wieże na otwartej linii.',['Rfc1'],'Dwie wieże na jednej linii. Rywal sam jej nie utrzyma.',{sc:1})],
test:[
 pole(0,'r4rk1/pp2ppbp/2n3p1/3p4/3P4/2N1B3/PP2PPPP/R4RK1 w - - 0 1','Kliknij dowolne pole na otwartej linii.',['c1','c2','c3','c4','c5','c6','c7','c8'],'Na tej linii nie ma ani jednego piona. To miejsce dla wieży.',{jedno:1}),
 wyb(0,0,'Która linia w obozie rywala to raj dla wieży?',['Siódma','Piąta','Trzecia'],'Siódma. Tam stoją jego piony i tam zamykasz króla.'),
 ruch(0,'6k1/1p4p1/p6p/8/8/7P/PP3PP1/3R2K1 w - - 0 1','Postaw wieżę na najlepszym polu.',['Rd7'],'Wieża na siódmej linii bierze piony i odcina króla.',{sc:1})]},
{id:'wymiany',etap:2,nazwa:'Kiedy się wymieniać',kroki:[
 ruch('Masz więcej materiału: wymieniaj figury, nie piony. Końcówka z dodatkową figurą gra się sama.','2r5/3k1pp1/7p/8/8/2R1B3/5PPP/6K1 w - - 0 1','Masz gońca więcej. Uprość partię.',['Rxc8'],'Wieże znikają, goniec więcej zostaje. Dalej jest już spokojnie.',{sc:1}),
 wyb('Masz mniej: wymieniaj piony, zostawiaj figury i szukaj komplikacji.',0,'Masz figurę mniej, a rywal proponuje wymianę hetmanów. Co robisz?',['Unikam jej','Wymieniam od razu','Wymieniam i dokładam wieże'],'Bez hetmanów rywal spokojnie dowiezie przewagę. Zostaw figury i rób zamieszanie.'),
 wyb('Rywal ma mało miejsca: nie pomagaj mu wymianami.','r1bq1rk1/pp1nbppp/2p1p3/3pP3/3P4/2NB1N2/PPP2PPP/R1BQ1RK1 w - - 0 1','Białe mają więcej miejsca. Kto tu chce wymian?',['Czarne','Białe','Nikt'],'Czarne. Każda wymiana daje im trochę powietrza.')],
test:[
 wyb(0,0,'Masz figurę więcej. Co wymieniasz?',['Figury','Piony','Nic'],'Figury. Piony zostają, bo któryś zrobi hetmana.'),
 wyb(0,0,'Masz mniej materiału. Co wymieniasz?',['Piony','Figury','Hetmany'],'Piony. Im ich mniej, tym bliżej remisu.'),
 ruch(0,'3r2k1/5ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1','Masz wieżę więcej. Uprość partię.',['Rxd8#'],'Bicie na d8 kończy partię matem. Wymiany przy przewadze to najszybsza droga do wygranej.')]},
{id:'piony',etap:3,nazwa:'Piony: siła i słabość',kroki:[
 pole('Izolowany pion nie ma sąsiadów, którzy go obronią. Zablokuj go figurą, potem atakuj.','r4rk1/pp3ppp/2n2n2/3p4/8/2N1PN2/PP3PPP/R4RK1 w - - 0 1','Kliknij izolowanego piona czarnych.',['d5'],'Obok niego nie ma żadnego czarnego piona, więc musi go bronić figura.'),
 pole(0,0,'A teraz kliknij pole, na którym go zablokujesz.',['d4'],'Figura na d4 zatrzymuje piona i stoi bezpiecznie.'),
 pole('Zdwojone piony są wolne i słabe, ale dają otwartą linię wieży.','r4rk1/ppp2ppp/2p2n2/4p3/4P3/2N2N2/PPP2PPP/R4RK1 w - - 0 1','Kliknij oba zdwojone piony czarnych.',['c6','c7'],'Stoją jeden za drugim i nie obronią się nawzajem. Za to linia obok jest otwarta.'),
 ruch('Wolny pion trzeba pchać. Im bliżej przemiany, tym więcej figur rywala musi go pilnować.','8/1P4k1/8/8/8/6p1/r5P1/1R4K1 w - - 0 1','Twój pion jest o krok od celu.',['b8=Q'],'Wolny pion trzeba pchać. Nowy hetman rozstrzyga.')],
test:[
 pole(0,'6k1/pp3pp1/7p/3P4/8/8/PP3PPP/6K1 w - - 0 1','Kliknij wolnego piona białych.',['d5'],'Przed nim i obok nie ma czarnych pionów. Taki pion idzie do przodu.'),
 pole(0,'3r1rk1/pp2ppp1/7p/8/3P4/8/PP3PPP/3R1RK1 b - - 0 1','Kliknij izolowanego piona białych.',['d4'],'Żaden biały pion go nie obroni.'),
 wyb(0,0,'Co robisz z izolowanym pionem rywala?',['Blokuję, potem atakuję','Od razu go wymieniam','Zostawiam go w spokoju'],'Najpierw blokada, potem atak.')]},
{id:'liczenie',etap:3,nazwa:'Jak liczyć warianty',kroki:[
 pole('Najpierw wypisz kandydatów: szachy, bicia, groźby. Dopiero potem licz jeden po drugim.','r3k2r/ppp2ppp/2n5/3N4/8/8/PPP2PPP/R3K2R w KQkq - 0 1','Kliknij pole, na którym skoczek bije z szachem.',['c7'],'To jest pierwszy kandydat: szach i bicie naraz.'),
 ruch(0,0,'Szach, bicie, groźba. Co znajdujesz?',['Nxc7+'],'Skoczek bije z szachem i atakuje wieżę a8. Szach zmusza króla do ruchu, więc wieża przepada.'),
 wyb('Licz do spokoju: aż skończą się bicia i szachy. Większość błędów to liczenie o jeden ruch za krótko.','3q1rk1/pp3ppp/5n2/3p4/8/2N5/PP3PPP/3R2K1 w - - 0 1','Skoczek bije na d5, skoczek odbija, wieża bije skoczka. Czy to koniec?',['Nie, hetman jeszcze odbija','Tak, zyskałem piona','Tak, jest równo'],'Hetman z d8 bije wieżę. Kto skończył liczyć za wcześnie, stracił wieżę.'),
 wyb('Na końcu wariantu policz materiał i sprawdź, czyj jest ruch.',0,'Cała seria się skończyła. Kto zyskał?',['Czarne','Białe','Nikt'],'Czarne. Białe oddały skoczka i wieżę za skoczka i piona.')],
test:[
 wyb(0,0,'Kiedy kończysz liczyć wariant?',['Gdy skończą się bicia i szachy','Po dwóch ruchach','Gdy ruch wygląda ładnie'],'Dopiero gdy na desce jest spokój.'),
 ruch(0,'2r3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1','Szach, bicie, groźba. Znajdź cios.',['Ne7+'],'Skoczek z e7 daje szacha, a potem bierze wieżę.'),
 wyb(0,0,'Co sprawdzasz na końcu wariantu?',['Materiał i czyj jest ruch','Ile czasu zostało','Czy król stoi ładnie'],'Liczysz materiał i patrzysz, czyj jest ruch.')]},
{id:'atak',etap:4,nazwa:'Atak na króla: ofiara na h7',kroki:[
 ruch('Klasyczny wzór: goniec bije na h7, skoczek wskakuje na g5, hetman na h5.','rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 7','Na f6 nie ma obrońcy. Uderz.',['Bxh7+'],'Pierwszy cios. Król odbija i wychodzi na otwarte pole.',{sc:1}),
 ruch(0,'rnbq1r2/pppn1ppk/4p3/3pP3/1b1P4/2N2N2/PPP2PPP/R1BQK2R w KQ - 0 8','Król odbił. Wskakuj skoczkiem.',['Ng5+'],'Szach, a hetman ma wolną drogę na linię h.',{sc:1}),
 ruch(0,'rnbq1rk1/pppn1pp1/4p3/3pP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 2 9','Król uciekł na g8. Zawołaj hetmana.',['Qh5'],'Grozi mat na h7, a obrońców nie ma. To jest cały wzór.'),
 pole('Warunki: goniec na przekątnej b1-h7, skoczek może wejść na g5, hetman ma drogę na linię h, a rywal nie ma obrońcy na f6.','rnbq1rk1/ppp1bppp/4pn2/3p4/3P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 7','Tu ofiara nie działa. Kliknij obrońcę, który psuje atak.',['f6'],'Skoczek z f6 pilnuje pól h7 i h5. Najpierw trzeba go przegonić.'),
 wyb('Policz, ile figur atakuje, a ile broni. Potrzebujesz przewagi co najmniej o jedną.',0,'Atakujesz trzema figurami, a króla broni jedna. Co robisz?',['Uderzam','Czekam','Wymieniam figury'],'Masz przewagę przy królu, więc uderzaj, zanim dojdą obrońcy.')],
test:[
 wyb(0,0,'Jaka jest kolejność ataku na h7?',['Goniec, skoczek, hetman','Hetman, goniec, skoczek','Skoczek, hetman, goniec'],'Goniec bije, skoczek na g5, hetman na h5.'),
 pole(0,'rnbq1r2/pppn1ppk/4p3/3pP3/1b1P4/2N2N2/PPP2PPP/R1BQK2R w KQ - 0 8','Goniec oddany. Kliknij pole dla skoczka.',['g5'],'Skoczek na g5 daje szacha i otwiera drogę hetmanowi.'),
 wyb(0,0,'Który obrońca najczęściej psuje tę ofiarę?',['Skoczek na f6','Wieża na f8','Goniec na c8'],'Skoczek na f6. Sprawdź go, zanim oddasz gońca.')]},
{id:'plan',etap:5,nazwa:'Skąd wziąć plan',kroki:[
 wyb('Spójrz, w którą stronę wskazują twoje piony. Tam masz więcej miejsca i tam grasz.','r1bq1rk1/pp1nbppp/4p3/2ppP3/3P4/2PB1N2/PP3PPP/RNBQ1RK1 w - - 0 1','Białe piony stoją na d4 i e5. Gdzie grają białe?',['Na skrzydle królewskim','Na skrzydle hetmańskim','W centrum'],'Piony wskazują na czarnego króla. Tam jest miejsce dla figur.'),
 ruch('Zamknięte centrum: atakuj na skrzydle. Otwarte centrum: liczą się figury i tempo.','r1bq1rk1/pppnnpbp/3p2p1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9','Grasz czarnymi, centrum jest zamknięte. Uderz na skrzydle królewskim.',['f5'],'Pion f5 atakuje e4 i otwiera linię wieży.',{sc:1}),
 ruch('Gdy rywal atakuje na skrzydle, najlepszą odpowiedzią zwykle jest uderzenie w centrum.','r1bq1rk1/pp2ppbp/2np1np1/8/3NP1PP/2N1BP2/PPP5/R2QKB1R b KQ - 0 9','Białe pędzą pionami na twojego króla. Odpowiedz w centrum.',['d5'],'Otwarte centrum zatrzymuje atak, bo biały król sam stoi w środku.',{sc:1}),
 ruch(0,'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 0 8','Rozwój prawie gotowy. Co jeszcze przed atakiem?',['O-O','Ne5','h3','Bg3'],'Najpierw król do domu albo mocny skoczek na e5. Potem plan: atak na skrzydle królewskim, gdzie patrzą twoje gońce.')],
test:[
 wyb(0,0,'Rywal atakuje na skrzydle. Gdzie odpowiadasz?',['W centrum','Na tym samym skrzydle','Ruchem króla'],'W centrum. Tam jego atak traci oparcie.'),
 wyb(0,0,'Centrum jest zamknięte. Gdzie grasz?',['Na skrzydle','W centrum','Nigdzie, czekam'],'Na skrzydle, tam gdzie wskazują twoje piony.'),
 wyb(0,0,'Skąd wiesz, na którym skrzydle grać?',['Pokazują to moje piony','Tam, gdzie stoi hetman rywala','Zawsze na królewskim'],'Popatrz na swoje piony. One pokazują kierunek.')]}
];
export const ETAPY=[
{od:1100,do:1200,nazwa:'Koniec z podstawkami',cel:'Widzisz, co wisi, u siebie i u rywala.',motywy:['hangingPiece','mateIn1'],otw:'wloska'},
{od:1200,do:1300,nazwa:'Podwójne uderzenia',cel:'Widelce i związania znajdujesz od razu.',motywy:['fork','pin'],otw:'e5'},
{od:1300,do:1400,nazwa:'Mat w dwóch',cel:'Liczysz dwa ruchy do przodu bez zgadywania.',motywy:['mateIn2','skewer','backRankMate'],otw:'e4-inne'},
{od:1400,do:1500,nazwa:'Ukryte ciosy',cel:'Odsłony, uwięzione figury i pierwsze plany.',motywy:['discoveredAttack','trappedPiece','promotion'],otw:'caro'},
{od:1500,do:1600,nazwa:'Ofiary',cel:'Oddajesz materiał, gdy wiesz za co.',motywy:['sacrifice','attraction','deflection'],otw:'d4'},
{od:1600,do:1700,nazwa:'Końcówki i obrona',cel:'Dowozisz przewagę i ratujesz połówki.',motywy:['rookEndgame','pawnEndgame','defensiveMove'],otw:'london'},
{od:1700,do:1800,nazwa:'Ostatni stół',cel:'Ciche ruchy, długie warianty, pełny repertuar.',motywy:['quietMove','intermezzo','mateIn3'],otw:null}
];
export const MOTYWY={mateIn1:['Mat w 1','Znajdź ruch, po którym król nie ma ucieczki. Sprawdź każdy szach.'],mateIn2:['Mat w 2','Szukaj szacha, który zostawia jedną odpowiedź.'],mateIn3:['Mat w 3','Ruchy wymuszone jeden po drugim. Licz do końca.'],fork:['Widelec','Jedna figura atakuje dwie naraz. Skoczek robi to najlepiej.'],pin:['Związanie','Figura nie może się ruszyć, bo odsłoni coś cenniejszego.'],skewer:['Szpila','Atak na cenną figurę. Gdy ucieknie, bijesz tę za nią.'],discoveredAttack:['Atak z odsłony','Jedna figura odchodzi, a druga za nią zaczyna atakować.'],hangingPiece:['Wisząca figura','Coś stoi bez obrony. Weź to, ale najpierw sprawdź pułapkę.'],deflection:['Odciągnięcie','Zmuś obrońcę, żeby odszedł od tego, czego pilnuje.'],attraction:['Zwabienie','Ofiarą ściągasz króla lub figurę na złe pole.'],backRankMate:['Mat na ostatniej linii','Król za swoimi pionami bez okienka.'],trappedPiece:['Uwięziona figura','Figura rywala nie ma dokąd uciec. Zaatakuj ją.'],sacrifice:['Ofiara','Oddajesz materiał, żeby zyskać więcej.'],defensiveMove:['Obrona','Znajdź jedyny ruch, który trzyma pozycję.'],quietMove:['Cichy ruch','Bez szacha i bicia, a groźby nie da się odeprzeć.'],intermezzo:['Ruch wtrącony','Zanim odbijesz, wstaw mocniejszą groźbę.'],promotion:['Przemiana','Pion robi się hetmanem. Czasem lepiej skoczkiem.'],advancedPawn:['Zaawansowany pion','Pion blisko przemiany rozdaje karty.'],pawnEndgame:['Końcówki pionowe','Król, opozycja i liczenie temp.'],rookEndgame:['Końcówki wieżowe','Aktywna wieża jest ważniejsza niż pion.'],exposedKing:['Odsłonięty król','Król bez osłony: szukaj szachów.'],kingsideAttack:['Atak na skrzydle królewskim','Figury na króla po krótkiej roszadzie.'],capturingDefender:['Usunięcie obrońcy','Zbij figurę, która pilnuje celu.'],interference:['Przesłona','Wstaw figurę między obrońcę a cel.'],doubleCheck:['Podwójny szach','Dwa szachy naraz. Król musi się ruszyć.'],smotheredMate:['Duszony mat','Skoczek matuje króla otoczonego swoimi.'],xRayAttack:['Rentgen','Figura działa przez inną figurę.'],zugzwang:['Zugzwang','Każdy ruch rywala pogarsza jego pozycję.'],endgame:['Końcówka',''],middlegame:['Gra środkowa',''],opening:['Debiut',''],bishopEndgame:['Końcówka gońcowa',''],queenEndgame:['Końcówka hetmańska',''],knightEndgame:['Końcówka skoczkowa','']};
