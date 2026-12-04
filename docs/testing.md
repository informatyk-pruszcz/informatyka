# Odtwarzalne testy lokalne

Wymagany Node.js 22 lub nowszy oraz npm. Instaluj z katalogu repo:

```sh
npm ci --prefix tests
```

Windows: runner wykorzystuje Edge w standardowej lokalizacji albo `BROWSER_EXE`. Na innych stanowiskach zainstaluj Chromium przez `npx --prefix tests playwright install chromium` (w Linux CI także zależności systemowe) lub uruchom `npx playwright install chromium` z katalogu `tests`.

```sh
node scripts/validate-content.mjs
node scripts/validate-agent-setup.mjs
node scripts/test-local.mjs
```

Runner sam uruchamia serwer na wolnym porcie, ustawia `BASE_URL` z prefiksem `/informatyka/` i zamyka serwer po testach. Lokalnie `config.js` i `cloud.js` są zastępowane wersjami offline. Testy biblioteki i egzaminów podstawiają własne odpowiedzi. Nie są to testy produkcyjnych uprawnień Firebase.

| Zestaw `--suite=` | Zakres |
|---|---|
| content | Schemat, uszkodzone linki, ID, quiz, metryka i respektowanie edycji nauczyciela |
| school | Przekrojowe wejścia w 82 tematy, pliki i zachowanie pracowni |
| library | Import, szkic, publikacja do mocka i odczyt ucznia |
| gimp | Kolejność/tempo, przewidywanie, pomoc, klawiatura, F5/reset, motywy i rozmiary |
| exam,teacher | Fikcyjne A/B/C, szyfrowanie, pobranie, uprawnienia UI i integralność |
| unit,praktyka | Testy istniejących ćwiczeń praktycznych, arkuszy i dostępności |

Przykład: `node scripts/test-local.mjs --suite=content,gimp,library`.
Podgląd: `node scripts/test-local.mjs --serve --port=4218` — adres podany przez runner; Ctrl+C zatrzymuje serwer.

Fixtures egzaminów w `tests/fixtures/exam` są fikcyjne. Nie odtwarzają ocenianych arkuszy ani prywatnych kluczy. Testy czytają pobrane dane i sprawdzają zgodność z fixture; rzeczywiste pliki nauczycielskie sprawdza właściciel osobno poza publicznym repo. Hasło fixture nie jest hasłem szkoły.

Workflow `praktyka.yml` uruchamia testy lokalne również dla pull requestów. Publiczny test pozostaje odrębnym krokiem po pushu do main. W bieżącym zadaniu nie wykonujemy push/deploy. Reguły Firestore nadal testuje `tests/firestore.mjs` w emulatorze według README; same testy przeglądarkowe nie potwierdzają autoryzacji bazy.

Ręcznie w szkole: GIMP i odtworzenie GIF/XCF, Excel 2016, NVDA, czytelność i realny czas pracy. Test lokalny nie jest próbą z uczniami ani potwierdzeniem publicznej wersji.

## Odbiór lokalny — 28.11.2026

Przeszły walidatory treści i konfiguracji agentów oraz zestawy `content`, `school`, `library`, `gimp`, `exam`, `teacher`, `unit` i `praktyka`. Niezależny odbiór GIMP objął wejście z klasy VII, błędne i poprawne odpowiedzi, klawiaturę, F5/reset, 390 i 1366 px oraz oba motywy. Skopiowanie repo bez `outputs` i `node_modules`, instalacja przez `npm ci` oraz testy `content,exam,teacher` potwierdziły samowystarczalność fikcyjnych danych egzaminacyjnych.

Test `school` przesuwa teraz `Date.now` i wywołuje `pageshow`, sprawdzając zachowanie po upływie czasu; nie przejmuje timerów sandboxowanego podglądu HTML. Sprawdza 82 tematy, XLSX, VAT, klawiaturę, kopie oraz wygasanie i przedłużanie sesji. Nie jest pomiarem rzeczywistych 45 minut bezczynności.

Codex wykrył wszystkie sześć skilli projektu. Cztery definicje agentów przeszły walidację TOML; automatyczne wykrywanie tych ról w używanym kliencie pozostaje niepotwierdzone. Role w tym zadaniu uruchomiono jako subagentów z podanym zakresem. Nie wykonano próby z uczniami ani publikacji.
