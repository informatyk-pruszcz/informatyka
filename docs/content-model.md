# Jeden rekord lekcji

Źródło pilota: `content/lessons/7/topic-7-3-2.json`. Schemat: `content/schema/lesson.schema.json`. Rejestr pochodzenia: `content/sources.json`.

Rekord łączy trwałe ID, klasę, numer i oficjalny tytuł z notatką, quizem, podpowiedziami, kryteriami sukcesu, metryką, załącznikami oraz odnośnikiem i wpisem karty. Rozbudowane zachowanie interaktywne pozostaje w osobnym module JS — JSON nie wykonuje kodu ucznia.

Po edycji:

```sh
node scripts/build-content.mjs
node scripts/validate-content.mjs
node scripts/test-local.mjs --suite=content,gimp,library
```

Walidacja sprawdza schemat JSON, ID, zgodność z rozkładem, źródła, rozróżnialność odpowiedzi quizu, istnienie załączników i aktualność wygenerowanego modułu. Odbiór merytoryczny pozostaje niezależny. Przypisanie szczegółowych numerów podstawy VII 3.2 jest oznaczone jako niepotwierdzone, zamiast przejmować je bez sprawdzenia z poprzedniej notatki.

Link w treści do pliku lokalnego zapisuj jako `{{asset:materialy-lekcji/klatki.zip}}`. Adapter wylicza pełny URL z lokalizacji repo, dzięki czemu podgląd testuje lokalny plik również pod `/informatyka/`, bez pobierania starej kopii z produkcji.

`practiceCard.href` jest lokalnym adresem `./klasa7/gimp-animacje.html`. Wersja zapisana przez nauczyciela nadal wygrywa z rekordem bazowym. Link przy notatce jest pobierany z bieżącego materiału; usunięty przez nauczyciela link nie jest potajemnie odtwarzany z katalogu. Zmieniony quiz nie otrzymuje obcych odpowiedzi z bazowej lekcji. Stary format eksportu biblioteki nie został zmieniony.

Samodzielna karta ma własną instrukcję pracy w GIMP-ie. Rekord wskazuje ją i stanowi wspólne źródło notatki/katalogu/quizu; nie jest jeszcze generatorem całej karty HTML. Zmiana mechaniki lub instrukcji na karcie wymaga edycji jej plików. To granica pierwszego etapu migracji.

Nowe moduły powinny definiować początek, próbę, błąd, podpowiedź, sukces i reset; określają, co wraca po F5. Laboratorium animacji przywraca dane w pauzie. Produkt oceniany to XCF i GIF ucznia, nie samo zaliczenie quizu.
