# Informatyka w akcji — praca w repozytorium

- Zacznij od README.md, `git status -sb` i dokumentu dotyczącego zmienianego obszaru w `docs/`. Zachowaj zastane zmiany. Instrukcje repo działają także bez prywatnego warsztatu nauczyciela.
- Portal jest statyczny, publikowany pod `/informatyka/`. Zachowuj ID tematów, adresy kart, format kopii biblioteki i klucze postępu. Panel nauczyciela nadal ma pierwszeństwo przed treścią bazową.
- Nowe modułowe lekcje edytuj w `content/lessons/`; wzorzec: VII 3.2. `src/content/generated.js` jest wynikiem `node scripts/build-content.mjs`, nie drugim źródłem treści. Pozostałe lekcje pozostają w dotychczasowych plikach. Mapa: `docs/architecture.md`.
- Dla lekcji użyj `lekcja-spe`, dla interakcji `interaktywna-pracownia`, dla źródeł `material-do-portalu`, dla zadań konkursowych wymagających grafik/zrzutów `zadania-konkursowe-grafika`, a do odbioru `odbior-portalu`. Krótkie skille mapowania wymagań i projektowania kart pozostają dostępne.
- Przy większej lekcji deleguj niezależną recenzję metodykowi i projektantowi interakcji. Po implementacji tester-ucznia przechodzi gotowy rezultat. Jeden integrator edytuje pliki wspólne; zadania wykonawcze mają rozłączne zakresy. Przy drobnej poprawce nie uruchamiaj całego zespołu.
- Instalacja testów: `npm ci --prefix tests`. Walidacja treści: `node scripts/validate-content.mjs`. Odbiór lokalny: `node scripts/test-local.mjs`. Szczegóły i zakres testów w `docs/testing.md`.
- Testy używają fikcyjnych danych i lokalnej chmury. Nie kopiuj kluczy nauczyciela, danych uczniów, haseł ani prywatnych materiałów do repo. Kontrola Firestore odbywa się w emulatorze.
- Odbieraj: start → klasa → temat → karta, błędna/poprawna odpowiedź, klawiatura, F5, nowy uczeń, załącznik, 390/1366 px i oba motywy. Nie utożsamiaj testu przeglądarki z próbą w GIMP-ie, Excelu lub NVDA.
- Publikacja jest odrębną czynnością; wykonuj ją tylko w zakresie zlecenia. Raportuj osobno implementację, test lokalny, próbę szkolną i potwierdzoną publikację.
- Zaktualizuj właściwy dokument przy trwałej decyzji. Jeśli pracujesz z warsztatu Informatyk Pruszcz, uaktualnij także jego główny README, bez dublowania historii.
