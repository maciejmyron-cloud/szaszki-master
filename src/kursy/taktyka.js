// Taktyka. Kolejność tematów za „Fundamental Tactics” na Lichess, zadania z otwartej bazy Lichess (CC0).
import {K,Z,W,P,r} from './klocki.js';
export default {id:'taktyka',n:'Taktyka krok po kroku',o:'Dziewięć ciosów, na których rozstrzyga się większość partii.',r:[
r('Związanie','Związana figura nie broni i nie ucieka. Nie spiesz się z biciem: zaatakuj ją jeszcze raz, najlepiej pionem.',[
 K('5k2/p4pp1/7p/2r5/8/5P2/PB4PP/6K1 w - - 0 1','Wieża i król stoją na jednej przekątnej. Zwiąż wieżę.','Ba3','Wieża nie może odejść, bo odsłoni króla. Goniec zabierze ją następnym ruchem.'),
 K('4k3/pp4pp/5p2/4n3/8/8/PP3PPP/4R1K1 w - - 0 1','Skoczek na e5 jest związany, ale broni go pion. Jak go zdobyć?','f4','Związaną figurę atakuj czymś tańszym. Skoczek nie ucieknie i pion go zbije.'),
 W('rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 1 4','Goniec z g5 wiąże skoczka z hetmanem. Czy skoczek może się ruszyć?',['Może, ale zwykle straci hetmana','Nie, to nielegalne','Może i nic mu nie grozi'],'Ruszyć się nie wolno tylko wtedy, gdy za figurą stoi król. Związanie z hetmanem da się zerwać i czasem to jest właśnie cios.'),
 Z('7GaFn','Pion f7 był związany przez wieżę z e7, więc nie mógł zbić skoczka.'),Z('40UhK','Hetman i król stanęli na jednej linii. Wieża poszła tam od razu.'),Z('5u1Wk'),Z('25KUf'),Z('1m4wD'),Z('7k51T'),Z('79o6f')]),
r('Szpila','Z przodu stoi cenniejsza figura, za nią druga. Gdy pierwsza ucieka, bierzesz tę z tyłu.',[
 K('8/r7/8/8/3k4/8/6P1/4B1K1 w - - 0 1','Król i wieża stoją na jednej przekątnej. Daj szacha z dobrego pola.','Bf2+ Kc4 Bxa7','Król musiał odejść, a za nim stała wieża.'),
 Z('0e597','Szach z daleka, król schodzi z linii i wieża z c8 zostaje sama.'),Z('9kBgg'),Z('5Vbkf'),Z('2QTBm'),Z('4Cn5H'),Z('2HAFv'),Z('GGB72')]),
r('Widelec','Jedna figura, dwa cele. Najlepszy widelec to szach i atak jednocześnie, bo rywal nie ma czasu na nic więcej.',[
 K('2q3k1/8/8/5N2/8/8/6PP/6K1 w - - 0 1','Znajdź pole, z którego skoczek atakuje króla i hetmana.','Ne7+ Kf7 Nxc8','Król musi odejść, a hetman zostaje.'),
 K('7k/pp4p1/7p/4b1n1/8/8/PP3PPP/3R3K w - - 0 1','Widły robi nawet pion. Znajdź ruch.','f4','Pion atakuje dwie figury naraz. Jedna z nich zginie.'),
 Z('02Jv8'),Z('7MuCc','Goniec dał szacha i jednocześnie zaatakował skoczka.'),Z('5fSUV'),Z('5YKsc'),Z('04ntl'),Z('0O2Dq'),Z('5bVVh'),Z('5lu3C','Pion na e5 zaatakował gońca i skoczka. Jedna z tych figur zginie.')]),
r('Atak z odsłony','Jedna figura odchodzi i odsłania atak drugiej. Ta odchodząca robi, co chce, więc niech da szacha albo coś zbije.',[
 K('5q2/pp1k2pp/8/8/8/5N2/PP4PP/5RK1 w - - 0 1','Skoczek zasłania wieżę. Odejdź nim tak, żeby rywal nie miał czasu.','Ne5+ Ke6 Rxf8','Szach skoczkiem zajął króla, a wieża w tym czasie zbiła hetmana.'),
 Z('5rtEq','Goniec oddał się z szachem i odsłonił linię d. Hetman rywala był bez obrony.'),Z('3WcjS'),Z('02UFP'),Z('7WzoW'),Z('5nxZS'),Z('5OwXn'),Z('4GNK9')]),
r('Podwójny szach','Dwa szachy naraz: zbić ani zasłonić się nie da, król musi uciekać. Dlatego figury, które go dają, mogą stać nawet pod biciem.',[
 W('r3k2r/ppp2ppp/8/8/4N3/8/PPP2PPP/2K1R3 w kq - 0 1','Skoczek z e4 odchodzi z szachem na f6. Czym czarne mogą się bronić?',['Tylko ruchem króla','Biciem skoczka','Zasłoną'],'Szachuje i skoczek, i wieża. Jednym ruchem nie da się zatrzymać obu.'),
 K('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Réti z Tartakowerem, Wiedeń 1910. Białe dają mata w trzech.','Qd8+ Kxd8 Bg5+ Kc7 Bd8#','Hetman wyciągnął króla na d8, a podwójny szach nie dał mu już wyboru.'),
 Z('P6czc'),Z('D9mnM'),Z('2Q5HE'),Z('SOFqV'),Z('Fqyax'),Z('Xnl9e')]),
r('Ruch wtrącony','Zanim odbijesz, rozejrzyj się: może jest szach albo większa groźba. Odbić zdążysz potem.',[
 K('rBbqk2r/pp3ppp/5n2/8/1bpP4/8/PP2B1PP/RN1Q1KNR b kq - 0 9','Tartakower zbił na b8 i czeka na odbicie. Capablanca, Nowy Jork 1924, zagrał coś innego.','Nd5 Kf2 Rxb8','Skoczek zagroził widelcem z e3 i obronił gońca na b4. Od razu po biciu na b8 białe miały szacha hetmanem z a4.'),
 Z('5pO4t','Najpierw wymiana wież z szachem, dopiero potem gońca bierze król.'),Z('1Fn2x'),Z('9ad1P'),Z('JcDmV'),Z('0mPCd'),Z('GFIkz')]),
r('Rentgen','Figura działa przez inną figurę, także wrogą. Licząc obrońców, patrz, kto stoi za kim.',[
 Z('bZT9w','Wieża z e6 odbiła na e8 i sama odsłoniła linię e twojej wieży.'),Z('V0yAN'),Z('QzLKg'),Z('7ijz5'),Z('XAwfn'),Z('SLSgT'),Z('GX2iA')]),
r('Usuń obrońcę','Cel jest broniony? Zbij albo wymień tego, kto go pilnuje.',[
 K('6k1/pp3pp1/2n4p/8/3b4/5N2/PP3PPP/2R3K1 w - - 0 1','Gońca na d4 broni tylko skoczek. Zrób z tym porządek.','Rxc6 bxc6 Nxd4','Oddajesz wieżę, a dostajesz dwie lekkie figury.'),
 Z('JgCiY','Gońca na d4 bronił tylko hetman. Po wymianie hetmanów nie bronił go już nikt.'),Z('WjcIk'),Z('WsU8E'),Z('1IrFg'),Z('AsWIt'),Z('21eHy'),Z('HEfMs'),Z('MVBjU')]),
r('Uwięziona figura','Zanim zaatakujesz figurę, zabierz jej pola ucieczki. Hetman też bywa w klatce.',[
 Z('73ipB','Goniec nie miał wolnego pola, więc pion po prostu go zaatakował.'),Z('EJK7q','Hetman na brzegu planszy łatwo traci wszystkie pola.'),Z('7NLeO'),Z('H4eTc'),Z('LoaKM'),Z('CdL2G')]),
r('Sprawdzian','Motyw poznasz dopiero na planszy. Szachy, bicia, groźby, zawsze w tej kolejności.',[
 Z('BqJXP'),Z('27psT'),Z('0R7kB'),Z('08rjs'),Z('7WFBx'),Z('3fl9d'),Z('7OmY3'),Z('BJwdj'),Z('JsFj8')])
]};
