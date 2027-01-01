// Końcówki wieżowe. Układ za „Rook Endgames” na Lichess, pozycje klasyczne (Lucena, Philidor, Tarrasch, Vančura, Saavedra), zadania z bazy Lichess (CC0).
import {K,Z,W,O,G,P,r} from './klocki.js';
export default {id:'wieze',n:'Końcówki wieżowe',o:'Trafiają się najczęściej ze wszystkich. Kilka pozycji trzeba po prostu znać.',r:[
r('Most Luceny','Pion na siódmej linii, król przed nim. Odpędź króla szachem, postaw wieżę na czwartej linii i zasłoń nią szachy.',[
 P('1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1','Najważniejsza wygrana w końcówkach wieżowych. Twój król stoi na drodze własnemu pionowi.','!Rd1+ {Król musi odejść od piona.} Ke7 !Rd4 {To jest most. Wieża czeka na czwartej linii, jeszcze nie wiadomo po co.} Ra1 !Kc7 Rc1+ !Kb6 Rb1+ !Kc6 Rc1+ !Kb5 Rb1+ !Rb4','Wieża zasłoniła szacha i pion przechodzi. Po to stała na czwartej linii.'),
 G('6K1/4k1P1/8/8/8/8/7r/5R2 w - - 0 1','To samo na drugiej stronie. Zbuduj most sam.','pion','Most stoi. Tę końcówkę masz już na zawsze.',0),
 G('8/4k3/8/6P1/6K1/8/7r/5R2 w - - 0 1','Pion jest dalej, ale czarny król jest odcięty. Doprowadź do pozycji Luceny i wygraj.','pion','Najpierw król przed piona, potem pion, na końcu most.',0)]),
r('Obrona Philidora','Gdy się bronisz, trzymaj wieżę na szóstej linii. Gdy pion na nią wejdzie, jedź wieżą na sam dół i szachuj od tyłu.',[
 P('1r2k3/R7/8/4PK2/8/8/8/8 b - - 0 1','Bronisz się czarnymi, piona mniej. Gdzie postawić wieżę?','!Rb6 {Szósta linia. Biały król nie ma jak wejść przed piona.} e6 {Pion wszedł na szóstą i zabrał królowi kryjówkę. Teraz zmiana planu.} !Rb1 Kf6 !Rf1+','Biały król nie ma się gdzie schować przed szachami od tyłu. Remis.','b'),
 G('4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1','Obroń to przeciwko silnikowi.','remis','Szósta linia, a potem szachy od dołu. Tyle wystarczy na remis.',12),
 G('4k3/7R/8/3KP1r1/8/8/8/8 w - - 0 1','Teraz atakujesz, a czarna wieża nie stoi na szóstej linii. Wykorzystaj to.','pion','Król wszedł na szóstą linię, zanim zrobiła to wieża.',0)]),
r('Wieża za pionem','Wieża stoi za wolnym pionem, swoim i cudzym. Z każdym krokiem piona ma wtedy więcej miejsca.',[
 K('2r3k1/4Rp1p/6p1/8/P7/6P1/5P1P/6K1 w - - 0 1','Masz wolnego piona a. Przestaw wieżę tam, gdzie mu najbardziej pomoże.','Re1 Ra8 Ra1','Tarrasch uczył tego ponad sto lat temu. Im dalej pójdzie pion, tym silniejsza twoja wieża i słabsza jego.'),
 K('2R5/5pk1/8/8/8/7P/p5PK/r7 w - - 0 1','Teraz wolnego piona ma rywal. Gdzie twoja wieża?','Ra8','Za pionem rywala. Jego wieża stoi przed własnym pionem i nie może się ruszyć.'),
 G('8/8/8/P4k2/8/8/1K5r/R7 w - - 0 1','Wieża stoi już za pionem. Wygraj.','pion','Król chował się przed szachami, a pion szedł z wieżą za plecami.',0)]),
r('Pion na siódmej, wieża w rogu','Twoja wieża stoi przed własnym pionem na siódmej linii. Wygrywasz tylko wtedy, gdy czarny król wyjdzie na odkryte pole.',[
 K('R7/P4k2/8/8/8/r7/6K1/8 w - - 0 1','Pion jest na a7, ale wieża blokuje mu drogę. Czarny król stoi źle. Dlaczego?','Rh8 Rxa7 Rh7+ Kg6 Rxa7','Po zbiciu piona szach z h7 i wieża spada. To szpila.'),
 O('R7/P5k1/8/8/8/r7/6K1/8 b - - 0 1','Są dwa pola, na których czarny król może bezpiecznie stać. Kliknij je.',['g7','h7'],'Z g7 i h7 nie ma ani szacha z odsłony, ani tej szpili.'),
 G('R7/P5k1/8/8/8/r7/6K1/8 b - - 0 1','Utrzymaj remis. Król na g7 albo h7, wieża za pionem.','remis','Gdy biały król podejdzie do piona, szachujesz go z tyłu i wracasz.',12)]),
r('Odetnij króla','Wieża na piątej linii zamyka królowi rywala drogę do jego piona. Sam pion bez króla nie dojdzie.',[
 K('6K1/6R1/2k5/1p6/8/8/8/8 w - - 0 1','Wieża kontra pion. Odetnij czarnego króla od jego piona.','Rg5','Król nie przejdzie przez piątą linię, a pion bez niego ginie.'),
 G('6K1/6R1/2k5/1p6/8/8/8/8 w - - 0 1','Dograj to do końca.','mat','Wieża trzymała linię, a król przyszedł po piona.'),
 G('2r5/8/5k2/8/2P5/2K5/8/4R3 w - - 0 1','Czarny król jest odcięty od piona o dwie linie. Wygraj.','pion','Gdy król rywala jest odcięty daleko, obrona z przodu nie wystarcza.',0)]),
r('Obrona z boku i z tyłu','Broniący król idzie na krótszą stronę piona, a wieża na dłuższą, żeby szachować z daleka.',[
 G('r7/3RK1k1/4P3/8/8/8/8/8 b - - 0 1','Masz czarne. Wieża stoi na długiej stronie i ma miejsce na szachy. Utrzymaj remis.','remis','Trzy pola odstępu między wieżą a królem wystarczą, żeby szachować bez końca.',10),
 G('R7/8/8/6p1/8/7k/1r6/6K1 w - - 0 1','Pion z linii g i król w kącie. Tu wystarczy obrona bierna, wieża na pierwszej linii.','remis','Przy pionie skoczkowym i skrajnym bierna obrona trzyma. Przy środkowych już nie.',10),
 P('R7/6k1/P4r2/3K4/8/8/8/8 b - - 0 1','Dla ambitnych: pozycja Vančury z 1924 roku. Wieża atakuje piona z boku i szachuje.','!Rf5+ Kc6 !Rf6+ Kb7 !Rf7+ Kb6 !Rf6+ {Białe nie mają jak uciec przed szachami i utrzymać piona.} Kc5 !Rf5+ Kd4 !Rf6 {Wracasz na szóstą linię. Atak na piona ważniejszy niż kolejny szach.} a7 !Ra6','Wieża stanęła za pionem, król na g7. Znasz już ten remis z poprzedniego rozdziału.','b')]),
r('Wieża kontra pion: Saavedra','Zanim postawisz hetmana, sprawdź, czy rywal nie ma pata. Czasem wygrywa dopiero wieża.',[
 P('8/8/1KP5/3r4/8/8/8/k7 w - - 0 1','Najsłynniejsze studium świata, 1895 rok. Białe wygrywają jednym pionem.','!c7 Rd6+ !Kb5 {Nie na c5, bo wieża stanie na d1 i da szacha z c1.} Rd5+ !Kb4 Rd4+ !Kb3 Rd3+ !Kc2 {Teraz wieża nie ma już szachów. Zostaje jej jedna sztuczka.} Rd4 {Jeśli postawisz hetmana, wieża odda się na c4 i będzie pat.} !c8=R {Wieża! Grozi mat na a8.} Ra4 !Kb3','Atakujesz wieżę i grozisz matem na c1. Zwykły ksiądz, Fernando Saavedra, znalazł to, czego nie widzieli mistrzowie.')]),
r('Sprawdzian','Aktywna wieża jest ważniejsza niż pion. Zanim ją wymienisz, policz końcówkę pionową.',[
 Z('3ozIK'),Z('5NS8U'),Z('0TcjV'),Z('14prN'),Z('3LgGB'),Z('44WY2'),Z('5aGwj'),Z('67OQ4')])
]};
