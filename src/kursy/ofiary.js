// Ofiary i ciche ciosy. Kolejność tematów za „Advanced Tactics” na Lichess, zadania z otwartej bazy Lichess (CC0).
import {K,Z,W,P,r} from './klocki.js';
export default {id:'ofiary',n:'Ofiary i ciche ciosy',o:'Kiedy warto coś oddać i kiedy najmocniejszy jest spokojny ruch.',r:[
r('Odciągnięcie i przeciążenie','Obrońca ma jedno zadanie albo za dużo zadań naraz. Zmuś go, żeby odszedł, i bierz to, czego pilnował.',[
 K('R4rk1/pp3ppp/4b3/8/8/3B3P/PP3PP1/6K1 w - - 0 1','Wieży na f8 broni tylko król. Odciągnij go.','Bxh7+ Kxh7 Rxf8','Król musiał wybierać. Wziął gońca i stracił wieżę.'),
 K('6k1/pp3pp1/4b1n1/8/8/3BR3/PP3PPP/6K1 w - - 0 1','Pion f7 broni dwóch figur. To o jedną za dużo.','Bxg6 fxg6 Rxe6','Pion odbił na g6 i przestał bronić e6. To jest przeciążenie.'),
 Z('4NnwO','Gońca na f8 bronił tylko król. Szach go odpędził.'),Z('1rR3W'),Z('3qpcZ'),Z('4G2M4'),Z('1lhf7'),Z('0FTT5'),Z('4Zw1G'),Z('6On8k')]),
r('Zwabienie','Oddaj coś z szachem, żeby król albo hetman stanął tam, gdzie chcesz.',[
 Z('06fev','Wieża wciągnęła króla na f1, a tam czekał już mat hetmanem.'),Z('06scF','Dwa bicia na c1 z szachem, a potem widelec skoczkiem. Wieża z d4 spadła.'),Z('0gGZM'),Z('7XZbS'),Z('604vD'),Z('7n2HE'),Z('0NQ3I'),Z('7nifZ')]),
r('Zwolnij linię albo ją zatkaj','Własna figura stoi na drodze? Zejdź nią z groźbą. Rywal broni się z daleka? Wstaw coś między niego a cel.',[
 Z('f1x1O','Twoja wieża stanęła między wieżą rywala a jego pionem. Zbić jej nie mógł, bo pion z a7 by się przemienił.'),Z('8C7x3','Skoczek oddał się, żeby zwolnić piątą linię i otworzyć linię h. Wieża weszła na h5 z szachem.'),Z('84Ha0'),Z('01EUl'),Z('8hlYH'),Z('mev4t'),Z('28NVn'),Z('NpHU9')]),
r('Ofiara na h7','Goniec na h7 działa, gdy skoczek wejdzie z szachem na g5, hetman zdąży na linię h, a na f6 nie ma obrońcy.',[
 K('rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Najstarsza ofiara w szachach, znana od czterystu lat. Przejdź ją do końca.','Bxh7+ Kxh7 Ng5+ Kg8 Qh5 Re8 Qxf7+ Kh8 Qh5+ Kg8 Qh7+ Kf8 Qh8+ Ke7 Qxg7#','Goniec otworzył króla, skoczek i hetman zrobiły resztę. Pion z e5 zabrał czarnym pole f6.'),
 W('r1bq1rk1/ppp1nppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQK2R w KQ - 0 1','Co sprawdzasz, zanim oddasz gońca na h7?',['Czy skoczek wejdzie na g5, a hetman na linię h','Czy mam więcej pionów','Czy rywal zrobił roszadę długą'],'Bez skoczka na g5 i hetmana na linii h zostajesz po prostu bez gońca.'),
 Z('EVCdQ'),Z('3uVHR'),Z('6vg6L'),Z('2Xg6J'),Z('GQAC2'),Z('8T64Y'),Z('2gQde'),Z('7N9G4')]),
r('Przemiana nie w hetmana','Zanim postawisz hetmana, sprawdź dwie rzeczy: czy nie robisz pata i czy skoczek nie daje szacha.',[
 K('8/5P1k/8/7K/8/8/8/8 w - - 0 1','Hetman byłby tu błędem. Dlaczego? Wybierz inną figurę.','f8=R','Hetman zrobiłby pata. Wieża spokojnie wygrywa.'),
 K('5r2/6Pk/5K2/8/8/8/8/8 w - - 0 1','To samo z biciem.','gxf8=R','Po hetmanie król nie miałby ruchu i byłby remis.'),
 Z('thYKI'),Z('x2jYJ'),Z('ZrgCo'),Z('bhYwD'),Z('6VZpZ'),Z('LcS5U')]),
r('Zugzwang i cichy ruch','Nie każdy cios jest szachem. Czasem wystarczy spokojny ruch, po którym rywal musi sam sobie zaszkodzić.',[
 K('8/8/8/3p1K2/3P4/1k6/8/8 w - - 0 1','Kto podejdzie do piona za wcześnie, ten straci własnego. Znajdź dobre pole dla króla.','Ke6 Kc4 Ke5','Teraz ruch mają czarne i muszą puścić piona d5. Gdybyś wszedł na e5 od razu, to ty straciłbyś d4.'),
 Z('d4fvn'),Z('9kQvY'),Z('3npKT'),Z('F5VEi'),Z('9Oytv'),Z('GT7tF'),Z('Ls0FB'),Z('5CEuL','Król nie miał już ruchów, więc pion musiał pójść. Jego bicie dało mata.')]),
r('Sprawdzian','Tu są same ofiary i ciche ruchy. Policz do końca, zanim coś oddasz.',[
 Z('pkVJe'),Z('7aH8c'),Z('7StZn'),Z('9Czll'),Z('P7bzp'),Z('DqurP'),Z('BkwCN'),Z('5Vak5'),Z('JhDQQ')])
]};
