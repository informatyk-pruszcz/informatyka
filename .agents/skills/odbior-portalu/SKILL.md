---
name: odbior-portalu
description: Sprawdź zmianę portalu Informatyka w akcji od wejścia ucznia do wyniku zadania; dobierz istniejące testy treści, interakcji, załączników i dostępności. Użyj po zmianie lekcji lub zachowania UI, bez automatycznej publikacji.
---

Przeczytaj [instrukcję testów](../../../docs/testing.md), README i diff. Wybierz testy odpowiadające zmianie oraz regresje wspólnego katalogu lub nawigacji. Nie przepisuj już istniejących scenariuszy ani nie utożsamiaj istnienia pliku z udanym testem.

Z katalogu repo przygotuj zależności przez `npm ci --prefix tests`. Wykonaj `node scripts/validate-content.mjs` dla treści i `node scripts/test-local.mjs` dla lokalnego odbioru; wybór zestawów i przygotowanie przeglądarki sprawdź w instrukcji testów. Runner uruchamia serwer. Używaj fikcyjnych fixtures i izolowanej sesji, bez zapisu do produkcyjnego Firestore. Próby nauczycielskie wymagające prywatnych plików raportuj oddzielnie.

Sprawdź ścieżkę start → klasa → właściwa sekcja → materiał oraz wejście bezpośrednim adresem. Uwzględnij prefiks `/informatyka/`, powrót do menu i załączniki. W zmienionej interakcji wykonaj poprawną, błędną i pustą próbę, podpowiedź oraz reset. Sprawdź F5 zgodnie z deklarowanym zakresem zapisu; przy eksporcie ponownie wczytaj rzeczywisty pobrany plik.

W nowych lub zmienionych kontrolkach sprawdź Tab, Enter/Spację, widoczny fokus, etykiety i tekst komunikatu. Dla karty sprawdź 390 i 1366 px oraz oba motywy, jeśli występują. Automat axe wspiera kontrolę, lecz nie potwierdza obsługi NVDA, czytelności w klasie ani działania programu szkolnego.

Raportuj: scenariusz, wykonane kroki, oczekiwany i rzeczywisty rezultat, plik lub kontrolkę oraz status „zaliczone”, „usterka” albo „niesprawdzone”. Oddziel test lokalny, odbiór opublikowanej wersji i próbę z uczniem. Istniejący `recenzent-lekcji` ocenia pedagogikę; tester potwierdza zachowanie. Publikuj lub testuj zapis w chmurze wyłącznie w zakresie zleconego zadania.
