// Wzorce matowe. Kolejność tematów za ćwiczeniami „Checkmate Patterns” na Lichess, zadania z otwartej bazy Lichess (CC0).
import {K,Z,r} from './klocki.js';
export default {id:'maty',n:'Maty, które trzeba znać',o:'Dwanaście wzorców. Gdy znasz obrazek, mata widać od razu.',r:[
r('Ostatnia linia','Król za własnymi pionami i bez okienka: sprawdź każdy szach na ostatniej linii. U siebie w spokojnej chwili zagraj h3.',[
 K('6k1/5ppp/8/8/8/7P/5PP1/4R1K1 w - - 0 1','Czarny król stoi za swoimi pionami i nie ma okienka. Zagraj mata.','Re8#','Wieża bierze całą linię, a własne piony nie wypuszczają króla.'),
 Z('3xUHi','Liczy się, ilu bije i ilu broni. Hetman wszedł pierwszy, obrońca odbił i nie miał go już kto zastąpić.'),
 Z('0Pqjj'),Z('40g2p'),Z('20c5O','Szach odgonił króla na h1, dopiero potem weszła wieża.'),Z('1qLFt'),Z('8Ax0i','Goniec z szachem zagonił króla do rogu. Potem już tylko ostatnia linia.')]),
r('Mat duszony','Skoczek daje szacha ponad figurami. Gdy króla zatkały własne figury, szukaj skoku, a czasem oddaj hetmana, żeby zatkać ostatnie pole.',[
 K('6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1','Króla otoczyły jego własne figury. Zagraj mata.','Nf7#','Nikt nie bije skoczka, a król nie ma ani jednego wolnego pola.'),
 K('2r4k/6pp/8/6N1/8/1Q6/6PP/6K1 w - - 0 1','To klasyk sprzed ponad pięciuset lat. Zacznij skoczkiem.','Nf7+ Kg8 Nh6+ Kh8 Qg8+ Rxg8 Nf7#','Podwójny szach odpędził króla do rogu, a hetman oddał się tylko po to, żeby wieża zatkała pole g8.'),
 Z('QReAC','Goniec z f8 nie zbije skoczka na d6, bo zasłania go jego własny skoczek z e7.'),Z('E1XIL'),Z('DfaEZ'),Z('47ccU'),Z('KGLbn'),Z('EMhZg','Szach hetmanem zmusił skoczka do zejścia na b1 i zatkał królowi ostatnie pole.')]),
r('Mat hakiem','Łańcuch: pion broni skoczka, skoczek broni wieży, a wieża stoi tuż przy królu.',[
 K('R7/4kp2/5N2/4P3/8/8/8/6K1 w - - 0 1','Pion broni skoczka, skoczek broni pola e8. Zagraj mata.','Re8#','Wieża przy samym królu, a zbić jej nie wolno. Ten łańcuch to hak.'),
 Z('HqYdW'),Z('FRrlV'),Z('E2STT'),Z('ZpbAP'),Z('L0OAV'),Z('FK7ov'),Z('UCz5i')]),
r('Mat Anastazji','Skoczek na e7 zabiera królowi g8 i g6, a wieża albo hetman daje szacha po linii h. Czarnymi to samo z pola e2.',[
 K('5r2/4Nppk/8/4R3/8/8/5PPP/6K1 w - - 0 1','Skoczek z e7 pilnuje g8 i g6. Dołóż wieżę.','Rh5#','Linia h jest zamknięta przez wieżę, pola obok przez skoczka.'),
 K('5r1k/4Nppp/8/4R3/8/7Q/5PPP/6K1 w - - 0 1','Teraz król siedzi głębiej. Trzeba go wyciągnąć.','Qxh7+ Kxh7 Rh5#','Hetman oddany za piona h7. Król musi wyjść tam, gdzie czeka wieża.'),
 Z('uH5FK'),Z('UBOKU'),Z('js5tN'),Z('1fNSc'),Z('XNq9P'),Z('x9VmJ')]),
r('Mat arabski','Skoczek broni wieży i zabiera pole obok. Wieża daje mata w rogu.',[
 K('7k/5R2/5N2/8/8/8/8/6K1 w - - 0 1','Jeden z najstarszych matów świata. Wystarczą wieża i skoczek.','Rh7#','Skoczek broni wieży i jednocześnie zabiera pole g8.'),
 Z('BNtNp','Najpierw skoczek z szachem wszedł na f6. Dopiero wtedy wieża miała obronione pole.'),Z('uKGJw'),Z('mV4nO'),Z('wUTVP'),Z('NoZCe'),Z('YhU8P')]),
r('Mat operowy','Wieża schodzi na ostatnią linię, a goniec jej broni. Warto za to oddać nawet hetmana.',[
 K('4k3/5p2/8/6B1/8/8/8/3R2K1 w - - 0 1','Goniec patrzy na d8. Zagraj mata.','Rd8#','Goniec broni wieży i zabiera pole e7.'),
 K('4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16','Paryż, 1858 rok, Morphy gra w loży opery. Znajdź jego zakończenie.','Qb8+ Nxb8 Rd8#','Skoczek musiał zbić hetmana i odsłonił linię d. Stąd nazwa tego mata.'),
 Z('CqbbJ'),Z('CUiMz'),Z('6K4On'),Z('3sakX'),Z('0SMB8'),Z('0nghg'),Z('AiKh4')]),
r('Linia g i długa przekątna','Wieża na linii g odcina króla, goniec na długiej przekątnej kończy. Albo na odwrót.',[
 K('7k/5p1p/8/8/7B/8/8/6RK w - - 0 1','Mat Morphy’ego. Wieża już odcina króla.','Bf6#','Wieża trzyma linię g, goniec uderza po przekątnej.'),
 K('5rk1/5p1p/8/8/8/8/1B6/4K2R w K - 0 1','Mat Pillsbury’ego: te same figury, odwrotna kolejność.','Rg1#','Goniec zabiera g7 i h8, wieża daje szacha.'),
 Z('ExBT0'),Z('58lzX'),Z('UJQTy'),Z('3Bfik'),Z('NO73r'),Z('3JM51'),Z('EeUxX')]),
r('Dwa gońce','Dwa gońce na krzyżujących się przekątnych. Przy długiej roszadzie szukaj bicia na c6 i gońca na a6.',[
 K('2kr4/3p4/8/8/5B2/8/8/5BK1 w - - 0 1','Mat Bodena. Jeden goniec już pilnuje b8 i c7.','Ba6#','Przekątne się krzyżują i król po długiej roszadzie nie ma dokąd uciec.'),
 K('7k/5B1p/8/8/8/8/8/5KB1 w - - 0 1','Ten sam pomysł w rogu.','Bd4#','Jeden goniec zabiera g8, drugi daje mata po długiej przekątnej.'),
 Z('zzpMK','Hetman oddany na c6, pion z b7 musiał odbić i przestał pilnować a6. Zapamiętaj ten schemat.'),Z('grqRX'),Z('jODFF'),Z('PyKDm'),Z('h5zNf'),Z('dUpc0'),Z('r0qdL')]),
r('Dwie wieże na siódmej','Dwie wieże na siódmej linii zamykają króla i biją wszystko po drodze. Gdy mata nie ma, zostaje wieczny szach na remis.',[
 K('5rk1/1R2R1pp/8/8/8/8/8/1K6 w - - 0 1','Dawid Janowski nazywał takie wieże ślepymi świniami. Pokaż, co potrafią.','Rxg7+ Kh8 Rxh7+ Kg8 Rbg7#','Własna wieża na f8 zamyka królowi drogę ucieczki.'),
 Z('ZLKxo'),Z('7XrSB'),Z('3H6vB'),Z('dv9yK'),Z('WAHe2'),Z('9MZM8')]),
r('Epolety i jaskółczy ogon','Hetman tuż przy królu zabiera prawie wszystkie pola. Resztę zabierają figury samego rywala.',[
 K('3rkr2/8/5Q2/8/8/8/8/6K1 w - - 0 1','Wieże stoją przy królu jak epolety na mundurze. Zagraj mata.','Qe6#','Boki króla zajęły jego własne wieże.'),
 K('1r6/pk6/4Q3/3P4/8/8/8/6K1 w - - 0 1','Hetman potrzebuje tylko obrońcy. Znajdź pole.','Qc6#','Pion d5 broni hetmana. Reszta pól jest pod biciem albo zajęta.'),
 K('3r1r2/4k3/R7/3Q4/8/8/8/6K1 w - - 0 1','Jaskółczy ogon: figury rywala stoją za królem po skosie.','Qe6#','Wieża z a6 broni hetmana, a czarne wieże zajęły d8 i f8.'),
 Z('STACr'),Z('nVdHh'),Z('D3LhI'),Z('EWxRw'),Z('Hjjc1'),Z('WXQJZ')]),
r('Hetman i pion przy królu','Pion na f6, g6 albo h6 to gwóźdź przy królu. Gdy hetman stanie obok niego, zwykle jest koniec.',[
 K('5rk1/6p1/6P1/7Q/8/8/8/6K1 w - - 0 1','Pion na g6 broni pola h7. Zagraj mata.','Qh7#','Król nie ucieka przez f7, bo i tego pola pilnuje pion.'),
 K('5rk1/6p1/6P1/8/8/8/2Q5/6KR w - - 0 1','Kombinacja Damiano z 1512 roku. Hetman musi wejść na linię h, a stoi na niej wieża.','Rh8+ Kxh8 Qh2+ Kg8 Qh7#','Wieża oddana z szachem, więc hetman zyskał czas na wejście.'),
 Z('X6rAu'),Z('AyRbW'),Z('Lawoh'),Z('1RxOL','Dokładnie pomysł Damiano, pięćset lat później.'),Z('0Pmok'),Z('r9mSV'),Z('XHZhK'),Z('gZTK7')]),
r('Skoczek z rogu','Wieża albo goniec odcina króla, a skoczek kończy tam, gdzie nikt go nie zbije.',[
 K('7k/7p/8/6N1/8/8/8/6RK w - - 0 1','Wieża pilnuje linii g, ale skoczek ją zasłania. Zejdź z niej z szachem.','Nf7#','Skoczek odszedł i od razu dał mata, a wieża zabrała g7 i g8.'),
 K('4k3/R7/4N3/8/8/B7/8/6K1 w - - 0 1','Mat Vukovicia: skoczek stoi naprzeciw króla i zabiera mu boki.','Re7#','Goniec broni wieży, skoczek pilnuje d8 i f8.'),
 Z('Iprzp'),Z('ejxYj'),Z('cK0UC'),Z('Z9MBs'),Z('gFifN'),Z('3K10w'),Z('6yRRo')]),
r('Sprawdzian','Nie zgaduj nazwy. Najpierw policz pola króla, potem szukaj szacha.',[
 Z('6FooS'),Z('jbM4p'),Z('szZN8'),Z('HRp4L'),Z('Q6sZZ'),Z('0vdHV'),Z('3KFds'),Z('BQuaf'),Z('GIUjO'),Z('7o9Jp')])
]};
