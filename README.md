# Szaszki Master

A chess club in your browser, in Polish: a daily training plan with a coach, 13,000 puzzles, lessons, openings, endgames, ten opponents (800 to 2000) and tables for two. Runs on desktop and mobile, free.

![Sala klubu](src/okladka.jpg)

Szachy po polsku z trenerem Stefanem. Celem jest droga od początkującego do 1800.

- **Trening dnia**: zadania, powtórka błędów, otwarcie, lekcja, partia i analiza jednym ciągiem.
- **„Pokaż dlaczego”**: zły ruch i odpowiedź rywala odgrywane na planszy.
- **Kursy**: 69 rozdziałów w siedmiu kursach: zasady z filmu ChessPage1, maty, taktyka, podstawy według Capablanki, końcówki pionowe i wieżowe, ofiary.
- **Partie**: dziesięciu rywali od 800 do 2000 i Automat, z trenerem albo na ranking.
- **Stoły online**: stawiasz stół, wysyłasz link, znajomy siada.
- **Zadania**: 13 268 z bazy Lichess, według poziomu i motywu.
- **Plansza 3D albo 2D**, cztery komplety figur 3D i sześć 2D, klub w dzień i wieczorem.

## Jak uruchomić u siebie

Potrzebny Node 20 albo nowszy.

```
cd narzedzia
npm ci
node zbuduj.mjs
```

Powstają trzy foldery:

| Folder | Co to jest |
| --- | --- |
| `gra/` | wersja na komputer, działa po otwarciu `index.html` bez serwera |
| `internet/` | ta sama gra z głosem w paczkach |
| `strona/` | wersja publiczna z profilami i stołami online |

Głosu trenera i muzyki nie ma w repozytorium (nagrania z ElevenLabs), bez nich gra działa po cichu.

## Profile i stoły online

Bazą jest [Supabase](https://supabase.com). Tabele i zasady dostępu są w `supabase/migrations/`. W projekcie trzeba włączyć logowanie anonimowe i wyłączyć potwierdzanie adresu e-mail, a adres projektu i klucz publiczny wpisać w `narzedzia/strona.json`:

```json
{"adres": "https://…", "zrodlo": "https://github.com/…", "sb": {"url": "https://….supabase.co", "klucz": "sb_publishable_…"}}
```

Z `"sb": null` strona działa bez bazy: imię i postęp zostają w przeglądarce, stoły są zamknięte.

Kolejność ruchów, zegary i wynik pilnuje baza, a nie przeglądarka. Poprawność samych ruchów sprawdza gra u obu graczy.

## Kod

`src/` to zwykły JavaScript bez frameworka: [three.js](https://threejs.org) rysuje planszę i salę, [chess.js](https://github.com/jhlywa/chess.js) pilnuje zasad, [Stockfish](https://stockfishchess.org) gra i ocenia. Grafiki sali i figury 3D powstały w Blenderze skryptami z `narzedzia/`.

## Licencje

Kod gry: GPL-3.0 (plik `LICENSE`). Zasoby mają własne licencje, opisane w [LICENCJE-ZASOBOW.md](LICENCJE-ZASOBOW.md). Trzy komplety figur 2D wolno używać tylko niekomercyjnie.
