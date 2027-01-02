// „Zasady z filmu”: rady z poradnika „The ONLY Chess Guide you need” (kanał ChessPage1, YouTube), przełożone na planszę.
// Objaśnienia własne, pozycje w większości też; debiuty i końcówkę partii z filmu sprawdził silnik.
import {K,P,Z,O,W,G,r} from './klocki.js';
const S='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export default {id:'film',n:'Zasady z filmu',o:'Poradnik ChessPage1 przełożony na planszę: bez podstawek, z jednym debiutem na każdy kolor i planem na resztę partii. <a href="https://www.youtube.com/watch?v=r7WNog6y-UU" target="_blank" rel="noopener">Film na YouTube</a>',r:[
r('Nie podstawiaj','Każdy ruch, po którym nic nie tracisz, jest dobry. Zanim puścisz figurę: czy ją zbiją, co odsłaniam, jaki dostanę szach.',[
 O('r1bqkb1r/pppp1pp1/2n2n1p/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5','Skoczek z f3 chce ruszyć. Kliknij trzy pola, na których rywal go zbije.',['g5','e5','d4'],'Pierwsze pytanie przed każdym ruchem: czy ktoś bije na tym polu?'),
 W('3r2k1/ppq2pp1/7p/8/3N4/8/PP1Q1PPP/4R1K1 w - - 0 1','Na f5 nikt skoczka nie zbije. Gdzie jest haczyk?',['Za skoczkiem stoi twój hetman','Skoczek z f5 już nie wróci','Nie ma haczyka'],'Drugie pytanie: co odsłaniam? Skoczek był zasłoną przed wieżą z d8.'),
 W('1r4k1/5ppp/8/8/8/8/R4PPP/6K1 w - - 0 1','Biała wieża ma ochotę wejść na a7. Jaki szach wtedy dostaniesz?',['Wieżą na b1, i to mat','Wieżą na b2, niegroźny','Żadnego'],'Trzecie pytanie: jakie szachy ma rywal? Tu wystarczy jeden krok pionem h i król ma dokąd uciec.'),
 Z('COh8m','Rywal nie zadał sobie pierwszego pytania.'),
 Z('5D1WZ','Takie prezenty zdarzają się cały czas. Trzeba tylko patrzeć.'),
 G(S,'Zagraj dwanaście ruchów bez podstawki. Nic więcej nie musisz.','podst','Dwanaście ruchów i nic nie spadło. Po piętnastu takich rywal zwykle myli się sam.',12)]),
r('Policz, kto bije i kto broni','Bierz dopiero, gdy bijących jest więcej niż obrońców. Gdy brakuje jednego, dołóż figurę albo uderz w obrońcę.',[
 O('r2q1rk1/pp3ppp/4bn2/3p4/8/1BN5/PPQ2PPP/3R1RK1 w - - 0 1','Kliknij wszystkie białe figury, które biją piona d5.',['b3','c3','d1'],'Trzy. Czarne też bronią trzema: skoczkiem, gońcem i hetmanem.'),
 W('r2q1rk1/pp3ppp/4bn2/3p4/8/1BN5/PPQ2PPP/3R1RK1 w - - 0 1','Trzech bije, trzech broni. Można brać na d5?',['Nie, na końcu zabraknie mi bijącego','Tak, zyskuję piona','Tak, ale tylko wieżą'],'Przy równej liczbie obrona wystarcza.'),
 K('r4rk1/pp2qppp/4bn2/3p4/8/1BN5/PPQ2PPP/3R1RK1 w - - 0 1','Hetman zszedł z linii d. Policz jeszcze raz.','Nxd5 Nxd5 Bxd5 Bxd5 Rxd5','Trzech na dwóch i pion jest twój. Bije się zawsze najtańszą figurą.'),
 K('r1bqr3/2p2pk1/p1np1n2/1p1N2B1/3bP3/1B5P/PP3PP1/R2Q1RK1 w - - 0 17','Gońca z d4 broni tylko skoczek z c6. Nie bij od razu, uderz w obrońcę.','Rc1 Bd7 Rxc6 Bxc6 Qxd4','Znika obrońca, spada wszystko, czego pilnował. To pozycja z partii z filmu.'),
 Z('QPT4v','Obrońca zniknął, więc figura za nim też.'),
 P(S,'Białe połakomią się na piona e5. Zagraj czarnymi.','e4 !e5 Nf3 !Nc6 Bb5 !a6 Bxc6 !dxc6 Nxe5 {Skoczek na e5 i pion na e4 stoją bez obrony. Dwie takie rzeczy naraz to zaproszenie.} !Qd4 {Hetman bije jedno i drugie.} Nf3 !Qxe4+','Przed ruchem rozejrzyj się, co stoi bez obrony: u ciebie i u rywala.','b')]),
r('Zobacz groźbę, szukaj lepszego','Najpierw sprawdź, czym grozi rywal. A gdy masz już dobry ruch, poszukaj lepszego, zanim odbijesz z rozpędu.',[
 W('2r2rk1/pp3ppp/4p3/8/7Q/3B4/Pq3PPP/3R2K1 b - - 0 1','Czarne mogą zabrać piona a2. Czym grożą białe?',['Hetman bije na h7 z matem','Wieża wchodzi na d7','Niczym'],'Goniec z d3 i hetman z h4 patrzą na to samo pole.'),
 K('2r2rk1/pp3ppp/4p3/8/7Q/3B4/Pq3PPP/3R2K1 b - - 0 1','Zatrzymaj to. Pion poczeka.','g6','Jeden spokojny ruch i dalej masz wieżę więcej.'),
 K('2r1kbnr/pp1q1ppp/4p1b1/1Q2P3/8/4B3/PP2BPPP/RN3RK1 w k - 3 13','Możesz wymienić hetmany i będzie dobrze. Jest coś lepszego.','Rd1 Qxb5 Bxb5+ Ke7 Rd7+','Nie musisz bić tylko dlatego, że możesz. Wieża weszła z atakiem i robi się z tego atak na króla.'),
 Z('8XT1c','Hetman nie ucieknie. Najpierw szach, potem odbicie.'),
 Z('FsvFA','Zanim odbijesz, sprawdź szachy. Ten krok pionem daje wieżę.'),
 Z('5Ax3a','Jeden ruch, który odpowiada na groźbę i sam atakuje.')]),
r('Białymi: system londyński','Zawsze to samo: d4, goniec na f4, e3, skoczek na f3, c3, skoczek na d2, goniec na d3. Potem skoczek na e5.',[
 W('rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2','Dlaczego goniec wychodzi przed ruchem e3?',['Po e3 zostałby zamknięty za pionami','Bo grozi matem','Żeby zrobić miejsce hetmanowi'],'Najpierw goniec na zewnątrz, potem pion za nim.'),
 P(S,'Ustaw cały układ. Kolejność może się trochę zmieniać, ustawienie nie.','!d4 d5 !Bf4 {Goniec na swoje pole.} Nf6 !e3 {Pion podpiera środek.} e6 !Nf3 c5 !c3 {Piramida: c3, d4, e3. Gdy czarne zbiją na d4, odbijasz pionem.} Nc6 !Nbd2 Be7 !Bd3 {Goniec patrzy na h7. Zapamiętaj to pole.} O-O !Ne5','Skoczek na e5 to początek ataku. Gdy go zbiją, pion odbije i przegoni skoczka z f6.'),
 K('rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5','Czarne chcą wymienić twojego najlepszego gońca.','Bg3 Bxg3 hxg3','Nie bijesz sam. Gdy zbiją czarne, dostajesz otwartą linię h.'),
 K('rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 1 4','Czarny goniec stanął na twojej przekątnej.','Bd3 Bxd3 Qxd3','Proponujesz wymianę i odbijasz hetmanem. Pole e4 jest twoje.'),
 K('r1bqk2r/pp2bppp/2n1pn2/3p4/2pP1B2/2PBPN2/PP1N1PPP/R2QK2R w KQkq - 0 8','Pion goni gońca.','Bc2','Goniec cofa się, ale dalej patrzy na h7.'),
 K('r1bq1rk1/ppp1bppp/4pn2/3pn3/3P1B2/2PBP3/PP1N1PPP/R2QK2R w KQ - 0 9','Skoczek zbity. Zagraj atak.','dxe5 Nd7 Qh5 g6 Qh6 c5 Nf3','Z pola f6 zniknął obrońca, hetman stoi pod królem, a skoczek idzie na g5.'),
 K('r1bq1rk1/p2n1ppp/1p2p3/2ppP3/8/2PBP1P1/PP1N1PP1/R2QK2R w KQ - 1 12','Tu czarne wymieniły gońca na g3. Pokaż im, czemu nie warto.','Bxh7+ Kh8 Bg6+ Qh4 Rxh4+','Król nie mógł zbić gońca, bo linią h patrzy wieża. Po to jest ten układ.')]),
r('Czarnymi: Caro-Kann','Na e4 zawsze c6 i d5. Gdy białe pójdą e5, uderz c5 i dokładaj figury na d4.',[
 P(S,'Rozbij białym środek.','e4 !c6 {Szykujesz d5 ze wsparciem piona.} d4 !d5 e5 !c5 {W Otwarciach masz tu gońca na f5. W filmie jest to uderzenie i oba ruchy są dobre.} c3 !Nc6 {Pierwszy na d4.} Nf3 !cxd4 cxd4 !Bg4 {Wiążesz skoczka, który d4 broni.} Be2 !e6 O-O !Nge7 {Przez e7 na f5, prosto na d4.} h3 !Bxf3 Bxf3 !Nf5 Be3 !Qb6','Wszystkie figury patrzą na jednego piona.','b'),
 O('r3kb1r/pp3ppp/1qn1p3/3pPn2/3P4/1P2BB1P/P4PP1/RN1Q1RK1 b kq - 0 12','Kliknij czarne figury, które biją na d4.',['b6','c6','f5'],'Trzy. Białe bronią tylko gońcem i hetmanem.'),
 K('r3kb1r/pp3ppp/1qn1p3/3pPn2/3P4/1P2BB1P/P4PP1/RN1Q1RK1 b kq - 0 12','Trzech na dwóch. Bierz.','Ncxd4 Bxd4 Qxd4 Qxd4 Nxd4','Masz piona więcej, a skoczek na d4 rządzi środkiem.'),
 K('rnbqkbnr/pp2pppp/8/2PpP3/8/8/PPP2PPP/RNBQKBNR b KQkq - 0 4','Białe zabrały piona c5. Odbierz go bez pośpiechu.','e6 Nf3 Bxc5','Pion nigdzie nie uciekł, a goniec wyszedł na dobre pole.'),
 P(S,'Białe wymienią piony w środku. Rozstaw figury.','e4 !c6 d4 !d5 exd5 !cxd5 Nf3 !Nc6 Bd3 !Nf6 O-O !Bg4 {Goniec wychodzi, zanim pójdzie e6.} c3 !e6 Nbd2 !Bd6 Re1 !O-O','Te same pola co zawsze: skoczki na c6 i f6, goniec na g4, goniec na d6, roszada.','b'),
 W('rnbqkbnr/pp2pppp/8/3p4/2PP4/8/PP3PPP/RNBQKBNR b KQkq - 0 4','Białe atakują piona d5 pionem c. Co najpierw?',['Skoczek na f6','Bicie na c4','Hetman na a5 z szachem'],'Bronisz d5 i rozwijasz się. Po biciu na c4 biały goniec odbiłby za darmo.'),
 K('rn1qkbnr/pp2pppp/2p3b1/8/3P3P/6N1/PPP2PP1/R1BQKBNR b KQkq - 0 6','Białe chcą zamknąć gońca ruchem h5.','h6','Goniec ma teraz dokąd uciec. Jeden zapomniany ruch i byłoby po nim.')]),
r('Czarnymi: królewsko-indyjska','Na wszystko oprócz e4 cztery ruchy: skoczek na f6, g6, goniec na g7, roszada. Gdy białe zagrają e4, od razu d6. Potem e5 i piony na króla.',[
 P(S,'Najpierw schowaj króla, potem uderz w środek.','d4 !Nf6 c4 !g6 Nc3 !Bg7 e4 !d6 {Tego nie wolno odłożyć, bo pion e5 przegoniłby skoczka.} Nf3 !O-O Be2 !e5','Oddałeś środek, żeby go teraz zaatakować.','b'),
 K('rnbr2k1/ppp2pbp/5np1/4N3/2P1P3/2N5/PP2BPPP/R1B1K2R b KQ - 0 9','Białe wymieniły hetmany i zabrały piona e5. Odbierz go.','Nxe4 Nxe4 Bxe5','Skoczek z f6 zasłaniał własnego gońca. Gdy zszedł, na e5 zrobiło się gorąco.'),
 W('rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/4PN2/PPP1BPPP/RN1Q1RK1 b - - 1 6','Zostały goniec z c8 i skoczek z b8. Kto pierwszy?',['Goniec, bo skoczek na d7 zamknie mu drogę','Skoczek, bo zawsze skoczki pierwsze','Wszystko jedno'],'Goniec na g4, a dopiero potem skoczek na d7.'),
 K('rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/4PN1P/PPP1BPP1/RN1QK2R b KQ - 0 6','Białe zabrały pole g4. Znajdź gońcowi inne miejsce.','b6 O-O Bb7','Z b7 goniec patrzy przez całą planszę. Skoczek może już iść na d7.'),
 P(S,'Partia, o której mówi film: Wesley So i Hikaru Nakamura, Saint Louis 2015. Grasz za Nakamurę.','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 !e5 O-O Nc6 d5 {Środek zamknięty. Teraz każdy atakuje po swojej stronie: białe na hetmańskiej, czarne na królewskiej.} !Ne7 Ne1 !Nd7 {Skoczek schodzi z drogi pionowi f.} f3 !f5 Be3 !f4 {Goniec musi odejść, a piony dostały przestrzeń.} Bf2 !g5 Nd3 Ng6 c5 Nf6 Rc1 Rf7 Kh1 !h5 {Kolejny pion. Białe w tym czasie otwierają linię c.} cxd6 cxd6 Nb5 a6 Na3 b5 Rc6 !g4 Qc2 Qf8 Rc1 Bd7 Rc7 Bh6 Be1 h4 fxg4 {Białe zajęły linię c i zaraz wezmą gońca. Nakamura na to nie patrzy.} !f3 gxf3 !Nxe4 {Skoczek oddany za otwarcie linii f.} Rd1 Rxf3 Rxd7 !Rf1+ Kg2 !Be3 Bg3 !hxg3 Rxf1 !Nh4+ Kh3 !Qh6 {Hetman, dwa skoczki, goniec i pion. Król nie ma dokąd wrócić.} g5 !Nxg5+ Kg4 !Nhf3 Nf2 !Qh4+ Kf5 !Rf8+ Kg6 !Rf6+ Kxf6 !Ne4+ Kg6 !Qg5#','Białe wygrywały na skrzydle hetmańskim, czarne dały mata na królewskim. Po to idą piony f i g.','b')]),
r('Środek partii','Wieże na otwarte linie, skoczek przed wolnego piona, figury na pola, z których nikt ich nie przegoni.',[
 O('r4rk1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/R4RK1 w - - 0 1','Jedna linia jest całkiem otwarta. Kliknij pole, na które pójdzie biała wieża.',['c1'],'Kto pierwszy zajmie otwartą linię, ten nią rządzi. Druga wieża stanie za pierwszą.'),
 W('2r2rk1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/2R2RK1 w - - 0 1','Na linii c stoją naprzeciw siebie dwie wieże. Co się stanie, gdy zbijesz pierwszy?',['Rywal odbije i linia będzie jego','Linia będzie moja','Nic się nie zmieni'],'Nie zaczynaj takiej wymiany. Podeprzyj wieżę i poczekaj, aż zbije rywal.'),
 O('6k1/pp3ppp/3p4/2p1p3/4P3/2N5/PPP2PPP/6K1 w - - 0 1','Kliknij pole w środku, z którego żaden czarny pion nie przegoni skoczka.',['d5'],'Piony c i e poszły do przodu, a cofnąć się nie mogą. Skoczek na d5 zostanie tam do końca.'),
 O('r4rk1/pp3ppp/8/3p4/8/8/PP3PPP/R4RK1 w - - 0 1','Którego czarnego piona nie obroni już żaden inny pion? Kliknij go.',['d5'],'To pion izolowany. Muszą go pilnować figury, więc dokładasz ataki.'),
 O('3r2k1/pp3pp1/7p/4p3/3p4/8/PP3PPP/2NR2K1 w - - 0 1','Czarny pion z d4 chce iść po hetmana. Kliknij pole, na którym zatrzyma go skoczek.',['d3'],'Skoczek blokuje najlepiej, bo bije ponad pionem. Tu od razu patrzy na e5.'),
 K('r1bqr1k1/2p2p2/pbnp1n1p/1p4p1/3PP2B/1BN2N1P/PP3PP1/R2Q1RK1 w - - 0 14','Czarne goniły gońca pionami sprzed własnego króla. Ukarz to.','Nxg5 hxg5 Bxg5','Dwa piony za skoczka, król bez osłony i związany skoczek f6. Z tej partii jest pozycja z gońcem na d4.'),
 W('r3r1k1/pp3ppp/2n5/8/8/2N1B3/PP3PPP/R3R1K1 w - - 0 1','Masz gońca więcej. Jaki jest plan?',['Wymieniać figury i zostawić piony','Wymieniać piony i zostawić figury','Unikać wszystkich wymian'],'Im mniej figur, tym więcej znaczy ta jedna dodatkowa. Piony zostaw, bo z nich będzie hetman.')]),
r('Końcówka: król do przodu','Gdy figur jest mało, król przestaje się chować i idzie do środka. Najpierw król, pion za nim.',[
 W('4k2r/pp3ppp/4p3/8/8/4P3/PP3PPP/4K2R w Kk - 0 1','Zostały po jednej wieży. Co z królem?',['Na e2, bliżej środka','Krótka roszada','Zostaje i ruszam pionem h'],'Nie ma już kto dać mata, więc nie ma po co się chować.'),
 G('8/pp4kp/6p1/3K4/8/1P4P1/P6P/8 w - - 0 1','Pionów po równo, ale twój król stoi w środku. Wygraj.','pion','Cały zysk wziął się z króla, który przyszedł pierwszy.'),
 G('4k3/8/2K5/3P4/8/8/8/8 w - - 0 1','Król rozkłada pionowi czerwony dywan: pilnuje pól, po których pion przejdzie.','pion','Pion idzie dopiero po polach, których pilnuje król.'),
 Z('8DbJl','Wymiana wież jest dobra dopiero wtedy, gdy policzyłeś piony po niej.'),
 Z('Dq6yV','Król pomaga, a pion znajduje przejście.')]),
r('Głowa do gry','Jeden debiut, a porządnie. Długie tempo, wyciszony telefon i przed każdym ruchem te same trzy pytania.',[
 W(S,'Chcesz się na partii czegoś nauczyć. Jakie tempo?',['15 minut i 10 sekund na ruch albo dłużej','5 minut','1 minuta'],'W krótszej partii nie zdążysz zadać sobie trzech pytań.'),
 W('rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Trzecia porażka z rzędu w Caro-Kann. Co robisz?',['Szukam ruchu, w którym coś podstawiłem','Zmieniam debiut','Od razu gram następną'],'Na tym poziomie debiut rzadko przegrywa partię. Przegrywa ją jeden ruch bez sprawdzenia.'),
 G('rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3','Teraz czarnymi: piętnaście ruchów bez podstawki.','podst','Piętnaście ruchów w skupieniu. Dokładnie tak gra się całą partię.',15)]),
r('Sprawdzian','Groźba rywala, moje szachy i bicia, dopiero potem plan.',[
 Z('7VCtu'),Z('0iVzE'),Z('9bTqm'),Z('22QXr'),Z('7Y0C7'),Z('Dr8dh'),Z('7zo19'),Z('9cQeF')])]};
