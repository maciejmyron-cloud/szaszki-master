// Końcówki pionowe. Układ za „Pawn Endgames” na Lichess, przykłady klasyczne i z książki J. R. Capablanki „Chess Fundamentals” (1921, domena publiczna), zadania z bazy Lichess (CC0).
import {K,Z,W,O,G,P,r} from './klocki.js';
export default {id:'pionowe',n:'Końcówki pionowe',o:'Król i piony. Tu jeden ruch robi z wygranej remis.',r:[
r('Pola kluczowe','Pion do połowy planszy ma trzy pola kluczowe, dwa rzędy przed sobą. Pion za połową ma ich sześć. Gdy twój król tam wejdzie, pion dojdzie zawsze.',[
 O('8/8/8/1k6/8/4K3/2P5/8 w - - 0 1','Pion stoi na c2. Jego pola kluczowe leżą dwa rzędy wyżej. Kliknij wszystkie trzy.',['b4','c4','d4'],'Gdy biały król wejdzie na jedno z tych pól, pion dojdzie do końca, czyjkolwiek jest ruch.'),
 K('8/8/8/1k6/8/4K3/2P5/8 w - - 0 1','Ruszasz się królem. Na które pole kluczowe zdążysz?','Kd4','Pion poczeka. Najpierw król.'),
 G('8/8/8/1k6/8/4K3/2P5/8 w - - 0 1','Teraz dograj to do nowego hetmana.','pion','Król szedł przodem, pion za nim.'),
 O('7k/8/8/2P5/8/8/8/K7 w - - 0 1','Pion przeszedł połowę i stoi na c5. Teraz liczą się dwa rzędy przed nim. Kliknij sześć pól.',['b6','c6','d6','b7','c7','d7'],'Im dalej pion, tym łatwiej: wystarczy wejść królem na rząd przed nim.'),
 G('4k3/8/8/8/8/1KP5/8/8 w - - 0 1','Pion na c3, pola kluczowe to b5, c5 i d5. Zagraj i wygraj.','pion','Zawsze ten sam pomysł: król na pole kluczowe, potem pion.'),
 G('5k2/8/8/8/8/2P5/8/3K4 w - - 0 1','Tu król ma daleko, więc wybierz dobrą drogę.','pion','Do pola kluczowego można dojść bokiem, byle rywal nie zdążył stanąć naprzeciw.')]),
r('Opozycja','Króle naprzeciw siebie, jedno pole między nimi: kto musi się ruszyć, ten ustępuje. To jest opozycja.',[
 K('8/2k5/8/8/2PK4/8/8/8 w - - 0 1','Stań naprzeciw czarnego króla, tak żeby to on musiał się ruszyć.','Kc5','Masz opozycję i jednocześnie pole kluczowe.'),
 G('8/2k5/8/8/2PK4/8/8/8 w - - 0 1','Dograj do hetmana.','pion','Król ustępuje w jedną stronę, ty wchodzisz w drugą.'),
 K('8/8/5k2/8/5K2/8/4P3/8 w - - 0 1','Przykład Capablanki. Król stoi przed pionem. Którym ruchem nie oddasz zwycięstwa?','Ke4','Tak samo jak rywal zajmujesz środek, a ruch piona zostawiasz na później.'),
 G('8/8/5k2/8/5K2/8/4P3/8 w - - 0 1','Wygraj. Pionem ruszaj tylko wtedy, gdy musisz zyskać tempo.','pion','„Posuwaj króla tak daleko, jak pozwala bezpieczeństwo piona” (Capablanca).'),
 K('8/8/8/8/4k3/4p3/4K3/8 w - - 0 1','Teraz bronisz się białymi. Król musi zejść z drogi. Tylko jeden ruch daje remis.','Ke1 Kd3 Kd1','Cofasz się prosto do tyłu, a gdy król rywala wyjdzie na bok, stajesz naprzeciw niego.'),
 G('8/8/8/4p3/4k3/8/8/4K3 w - - 0 1','To samo od dalszego miejsca. Utrzymaj remis.','remis','Prosto do tyłu i znowu naprzeciw. To wystarcza zawsze.',12)]),
r('Daleka opozycja','Gdy między królami są trzy albo pięć pól, zasada jest ta sama: nieparzysta liczba pól i ruch rywala to twoja przewaga.',[
 P('4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1','Pozycja Capablanki. Wygląda na remis, a wygrywa ten, kto jest na ruchu. Masz białe.','!Ke2 {Między królami jest pięć pól, liczba nieparzysta, i ruch mają czarne. Opozycja jest twoja.} Ke7 !Ke3 Ke6 !Ke4 {Czarny król musi zejść na bok. Którędy iść dalej? Trzymaj go naprzeciw.} Kf6 !Kf4 {Gdybyś poszedł na d5, oba króle zbiorą po pionie i będzie remis.} Kg6 !Ke5 Kg7','Król przechodzi środkiem i zabiera piona b5, a czarny nie zdąży po h4.'),
 P('4k3/8/8/1p5p/1P5P/8/8/4K3 w - - 0 1','Ta sama pozycja, ale czarne czekają ruchem w bok.','!Ke2 Kd8 {Jeśli staniesz na d3 albo e3, czarne przejmą opozycję. Zostaw między królami jedną linię odstępu.} !Kf3 Ke7 !Ke3','I znowu ruch mają czarne. Opozycja wróciła do ciebie.'),
 P('8/8/8/4p1p1/8/5P2/6K1/3k4 w - - 0 1','Teraz opozycja w obronie. Masz piona mniej, ale jest remis. Zacznij od dobrego pola.','!Kh1 {Capablanca daje tu wykrzyknik. Król idzie do rogu, bo stamtąd trzyma daleką opozycję.} Kd2 !Kh2 Kd3 !Kh3 {Cały czas naprzeciw i cały czas z nieparzystą liczbą pól.} Ke2 !Kg2 Ke3 !Kg3 Kd4 !Kg4','Atakujesz piona i czarne nie mają jak iść naprzód.')]),
r('Pion skrajny i skoczkowy','Pion z linii a albo h wygrywa tylko wtedy, gdy twój król zajmie róg obok pola przemiany. Przy pionie b albo g uważaj na pata.',[
 O('8/4k3/6K1/7P/8/8/8/8 w - - 0 1','Pion skrajny ma tylko dwa pola kluczowe. Kliknij je.',['g7','g8'],'Z tych pól twój król zamyka rywalowi drogę do rogu.'),
 G('8/4k3/6K1/7P/8/8/8/8 w - - 0 1','Wygraj. Liczy się pierwszy ruch.','pion','Król najpierw zajął g7, dopiero potem poszedł pion.'),
 G('8/8/8/8/pk6/8/3K4/8 w - - 0 1','Bronisz się. Czarny pion idzie linią a. Zdążysz do rogu?','remis','Król w rogu albo na c1 i c2: pionem skrajnym nie da się go wykurzyć.',10),
 K('k7/2K5/8/1P6/8/8/8/8 w - - 0 1','Czarny król jest w rogu. Pion na b6 to błąd. Znajdź lepiej.','Kc6','Po b6 czarne nie mają ruchu i jest pat. Król musi najpierw puścić rywala z rogu.'),
 G('k7/2K5/8/1P6/8/8/8/8 w - - 0 1','Dograj do końca.','pion','Cierpliwie, bez pata.')]),
r('Wolny pion','Liczą się dwie rzeczy: kto pierwszy dojdzie i gdzie wtedy stoi. Jeden pion, który zatrzymuje dwa, jest wart partii.',[
 P('8/ppp4k/8/PPP5/8/8/8/7K w - - 0 1','Trzy na trzy, a twoje piony są dalej. Przebij się.','!b6 axb6 !c6 bxc6 !a6','Dwa piony oddane, trzeci już nie do zatrzymania.'),
 P('8/p5kp/8/1P6/8/1K6/P7/8 w - - 0 1','Wyścig. Kto zaczyna, ten wygrywa.','!a4 h5 !a5 h4 !b6 axb6 {Stop. Zbić na b6 czy iść dalej? Policz, które pole widać z pola przemiany.} !a6 h3 !a7 h2 !a8=Q','Hetman z a8 pilnuje h1, więc czarny pion nie zdąży. Po biciu na b6 tej przekątnej by nie było.'),
 K('8/p5p1/7p/6k1/8/7K/PP5P/8 w - - 0 1','Dwa piony na jednego. Którym ruszyć najpierw?','b4','Najpierw idzie ten, przed którym nie stoi żaden pion rywala.'),
 K('8/p5p1/7p/6k1/P7/7K/1P5P/8 b - - 0 1','Białe ruszyły złym pionem. Ukaraj to czarnymi.','a5','Jeden pion zatrzymał dwa. Capablanca: to jedna z głównych broni mistrza.'),
 P('5k2/6p1/4K1P1/5P2/8/8/8/8 w - - 0 1','Od razu f6 daje tylko remis. Wygraj okrężną drogą.','!Kd7 Kg8 !Ke7 Kh8 !f6 {Dopiero teraz, gdy król siedzi w rogu.} gxf6 !Kf7 f5 !g7+ Kh7 !g8=Q+ Kh6 !Qg6#','Pion oddany, żeby rywal nie miał pata i musiał się ruszyć.'),
 G('8/p6p/4k3/8/4K3/8/P5PP/8 w - - 0 1','Masz piona więcej na prawej stronie. Dograj to sam.','pion','Działaj tam, gdzie masz przewagę, a gdy rywal pobiegnie za pionem, idź królem na drugą stronę.')]),
r('Hetman kontra pion','Szachuj, aż król stanie przed swoim pionem. Wtedy masz wolny ruch i przybliżasz króla. Wyjątek: pion a, c, f i h, tam ratuje pat.',[
 G('7K/8/1Q6/8/8/8/3pk3/8 w - - 0 1','Pion jest o krok od przemiany. Wygraj hetmanem i królem.','mat','Za każdym razem, gdy król zasłonił piona, twój król podszedł o jedno pole.'),
 W('8/8/8/8/8/1Q6/p7/k6K b - - 0 1','Pion stoi na a2, czarny król w rogu, a ruch mają czarne. Co teraz?',['Pat, więc remis','Mat','Czarne tracą piona'],'Przy pionie skrajnym król chowa się w rogu i nie ma ruchu. Dlatego to zwykle remis.'),
 G('8/8/8/K7/2Q5/8/p7/1k6 w - - 0 1','Tu twój król jest już blisko, więc pion skrajny nie pomoże. Wygraj.','mat','Pozwalasz na nowego hetmana, bo od razu dajesz mata.')]),
r('Sprawdzian','To końcówki z prawdziwych partii. Policz ruchy obu królów, zanim dotkniesz piona.',[
 Z('2S4pH'),Z('9y8yf'),Z('3mwe5'),Z('9LRCf'),Z('39y2D'),Z('8u0i1'),Z('9u9cc'),Z('DDqPA'),Z('2H7HW'),Z('FqTxF')])
]};
