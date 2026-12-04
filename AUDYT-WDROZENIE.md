# Odbiór po audycie pracowni, 9 listopada 2026 (dokument historyczny)

> Dokument archiwalny z 9.11.2026 (stan 70/82). Nowsze podsumowanie audytu technicznego znajduje się w [docs/audit-2026-11-28.md](docs/audit-2026-11-28.md) — wszystkie 82 tematy mają już pełne notatki.

Audyt wersji ee488b8 potwierdził 70 tematów z treścią na 82. Oceniał dostępność materiału i wybrane zachowania programu. Skuteczność nauczania wymaga obserwacji uczniów.

| Rejestr | Zmiana | Weryfikacja |
|---|---|---|
| A1 | Tab i Shift+Tab pozwalają opuścić edytor. Ctrl+Enter sprawdza zadanie. | Edge i Firefox, zachowanie treści i powrót do edycji. |
| A2 | Fizyczny skoroszyt do tabel przestawnych zamiast dekodowania base64. | Porównanie każdego rekordu, dat i nagłówków z CSV. Otwarcie w desktopowym Excelu 16.0, 500 rekordów, sumy 38 546 i 42 053. |
| A3 | Kolory tekstu i tła, także w tabelach, stanach aktywnych i ciemnym motywie. Wspólna preferencja motywu. | 26 pomiarów stanów w Edge, zero wskazań reguły color-contrast w badanej próbie. |
| A4 | Dokładna odpowiedź na pytanie VAT. Bonus i wypowiedzi końcowe do omówienia. | Sprawdzone „tak”, „nie”, „nie wystarczy”, pusty tekst i przypadkowe znaki. |
| B1–B3 | Trzy godziny kampanii IV, sześć lekcji sieci/grafiki VII, pięć lekcji Python VIII. | 82 adresy, 12 nowych lekcji z zadaniami praktycznymi, testy kodu w Pythonie. |
| B4–B5 | Jedna czynność na projektorze, link do kroku, wznowienie. Ostrzeżenie przed końcem sesji HTML, wydłużenie i eksport. W klawiaturze odliczanie od ostatniej aktywności. | Próby nawigacji, F5, zegara, zmiany osoby i dwóch kart. |
| B6 | Reguły Firestore w repozytorium i procedura odzyskiwania biblioteki w README. | Emulator: dwie odmowy, zapis nauczyciela i konflikt równoległych rewizji. Odtworzenie starego JSON w testowym panelu. Produkcyjne reguły wymagają porównania przez właściciela projektu. |
| B7–B8 | Moduły kart ładowane na żądanie. Podgląd danych po 25 rekordów. Filtry gotowości i podstawy, metryki dla 82 tematów, lokalne szkice nauczyciela. | Testy widoków, filtrów, kart, pobrania, szkicu i przywrócenia. |
| C1–C5 | Algorytmy, decyzje w sieci, warianty danych Excel, trenowanie modelu, wirtualne foldery. Po pięć ćwiczeń w module. | 25 tras, obliczenia na przypadkach brzegowych, wczytanie CSV w Excelu 16.0. Ćwiczenia prowadzą do pracy własnej. |

W lokalnym porównaniu pięciu zimnych wejść do strony startowej z gzip, bez Firebase, transfer zasobów serwisu spadł z 196 971 B do 122 578 B. Mediana zdarzenia load wyniosła 118,3 i 118,1 ms. Tego pomiaru nie należy porównywać bezpośrednio z pomiarem publicznej strony w PDF.

## Pierwszy pilotaż w klasie

Propozycja dla VIII na 45 minut: 5 minut na przewidywanie wyniku NWD, 10 na przejście kroków, 15 na samodzielny program w szkolnym IDE, 10 na test równych liczb i zera, 5 na zapis pliku i omówienie. Przy pierwszej próbie nauczyciel zapisuje w tabeli rzeczywiste obserwacje bez nazwisk.

| Uczeń | Samodzielny start w 3 min | Liczba powtórzeń instrukcji | Oddany plik .py | Wyjaśnia wynik własnego testu |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

Proponowany próg z audytu: 4 z 5 uczniów zaczyna w trzy minuty, 4 z 5 oddaje plik i wyjaśnia wynik. Dopiero po próbie zdecyduj, które wskazówki lub tempo zmienić. Do odbioru w szkole pozostają NVDA, fizyczny AltGr, Excel w szkolnej wersji 2016, projektor i najwolniejsze stanowisko.
