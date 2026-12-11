---
name: zadania-konkursowe-grafika
description: "Przygotuj lub uzupełnij zadania do trenera konkursowego (konkursy/kuratoryjny-trener.html) wymagające materiałów wizualnych: schematów blokowych, bloków Scratch, tabel/zrzutów z Excela oraz zdjęć i ilustracji z arkuszy PDF, z zachowaniem WCAG 2.1 AA, trybu ciemnego, SPE i bezpieczeństwa XSS."
---

Przeczytaj [README repo](../../../README.md), [architekturze](../../../docs/architecture.md), [konkursy/kuratoryjny-trener.html](../../../konkursy/kuratoryjny-trener.html), [konkursy/kuratoryjny-zadania-2024-2026.js](../../../konkursy/kuratoryjny-zadania-2024-2026.js) oraz szczegółowe [wzorce wizualne](wzorce-wizualne.md). Zachowaj całkowitą niezależność kodu — nie kopiuj kodu z istniejących projektów open-source (własna logika SVG/Scratch/tabel zgodna ze stylem statycznego portalu bez frameworków, bundlerów i zewnętrznych CDN).

## 1. Inwentaryzacja i kontrola źródeł

1. Otwórz oryginalny arkusz PDF w `konkursy/arkusze/` (lub w warsztacie `Materiały źródłowe/Konkursy/Arkusze/`) i zweryfikuj numer zadania, numer strony oraz wszystkie elementy graficzne niezbędne do rozwiązania.
2. Sprawdź treść zadania w `BANK` (`kuratoryjny-trener.html`) lub `EXTRA_BANK.tasks` (`kuratoryjny-zadania-2024-2026.js`). Zachowaj istniejące `id`, klucz `STORAGE_KEY`, liczniki zadań w `app.js` i `tests/contest.cjs`, poprawną odpowiedź (`correct` / `accepted`), punktację (`pts`) i wskazówki (`hint` / `explain`).
3. Zweryfikuj zgodność merytoryczną między adaptacją a grafiką w PDF: jeśli adaptacja zmieniła model zadania (np. inną regułę szyfru lub typ listy HTML niż w PDF), nie dołączaj sprzecznej ilustracji z oryginału.
4. Nigdy nie dodawaj ilustracji ani opisów, które zdradzają odpowiedź (np. wynikowych komórek Excela, formuły w pasku `fx`, gdy pytanie dotyczy formuły, zakreśleń z klucza, brakującego bloku w schemacie ani nazwy szukanego przycisku, złącza, typu wykresu czy programu w `alt`/`<figcaption>`). Nie dotykaj katalogu `podglady/`.

## 2. Dobór formy reprezentacji dla 4 kategorii wizualnych

Każde zadanie wzbogacone graficznie zapisuj przez deklaratywny obiekt `item.visual` (szczegółowa struktura i klasy CSS w [wzorce wizualne](wzorce-wizualne.md)):

### Kategoria A — Schematy blokowe (`type: 'svg'`)
- Zawsze używaj **inline SVG**, aby tekst i kształty pozostały ostre przy skalowaniu `390px`–`1366px` oraz powiększeniu `html[data-spe-scale="130"]`.
- Stosuj spójne kształty: kapsuła (`rx="20"`) dla `START`/`STOP`, równoległobok (`<polygon>`) dla wejścia/wyjścia (`Wprowadź`, `Podaj`, `Wypisz`), prostokąt (`<rect>`) dla operacji oraz romb (`<polygon>`) dla warunku z czytelnymi etykietami gałęzi `T` i `N`.
- **Krytyczna reguła SVG:** groty strzałek rysuj jako bezpośrednie `<polygon>` lub używaj unikalnego `<marker id="arrow-<qid>">`. Nigdy nie używaj wspólnego `id="arrow"`, ponieważ filtrowanie po etapie/kategorii ukrywa lub usuwa inne karty z DOM i zrywa odwołania `marker-end`.
- Jeśli pytanie dotyczy uzupełnienia brakującego elementu schematu, na rysunku pozostaw maskowanie `.....` lub oznaczenia `I–IV` zgodne z treścią pytania.

### Kategoria B — Bloki Scratch (`type: 'scratch'` lub `type: 'group'`)
- Skrypty blokowe zapisuj deklaratywnie jako `type: 'scratch'` (`blocks: [{ kind, cat, text }]`) i renderuj przez własny, napisany od zera generator SVG w `kuratoryjny-trener.html` (bez bibliotek zewnętrznych i bez kopiowania kodu projektów OSS).
- Jeśli zadanie łączy skrypt z figurą geometryczną lub sceną/kierunkiem duszka, użyj `type: 'group'` (blok Scratch + wektorowa figura SVG albo wycinek sceny `.png`).
- Przestrzegaj palety kolorów o kontraście **WCAG 2.1 AA (>= 4.5:1)**: np. `events` `#B45309` z białym tekstem `#FFFFFF` (lub `#FDE047` z `#0F172A`, unikając białego napisu na jasnożółtym tle), `control` `#C2410C`/`#D97706` + `#FFFFFF`, `motion` `#1D4ED8` + `#FFFFFF` (białe owale parametrów z `#0F172A`), `pen` `#047857` + `#FFFFFF`, `sensing` `#0E7490` + `#FFFFFF`, `variables` `#B91C1C` + `#FFFFFF`.

### Kategoria C — Tabele i zrzuty z MS Excel (`type: 'excel'` lub `type: 'image'`)
- Gdy zadanie dotyczy wartości komórek, adresów i ewentualnie paska formuły, stosuj deklaratywną siatkę HTML `type: 'excel'` renderowaną jako `<table class="excel-grid">` z nagłówkami kolumn `A, B, C...` (`scope="col"`), numerami wierszy (`scope="row"`), opcjonalnym `activeCell`/`formula` (pasek `fx`) i `highlight`.
- Gdy pytanie dotyczy interfejsu Excela (wstążka `Wyrównanie`, okno `Sortuj według`, menu `Filtry tekstu`, podpowiedź `Pole nazwy`, dokładny wykres punktowy XY lub pierścieniowy/kołowy), użyj wyciętego pliku `.png` (`type: 'image'`).
- Stosuj wyłącznie polskie nazwy funkcji i średniki (`=MOD(A2;2)`, `=JEŻELI(...)`, `=CZ.CAŁK.DZIELENIA(...)`). Nie ustawiaj `formula` ani nie pokazuj kolumn/wierszy wynikowych, jeśli zadanie pyta o ich wartość lub formułę.

### Kategoria D — Zdjęcia, zrzuty ekranu i ilustracje z arkuszy (`type: 'svg'` lub `type: 'image'`)
- Diagramy geometryczne, sieciowe i logiczne (plan pokoju, krzywa Kocha, dywan Sierpińskiego, drzewo Pitagorasa, diagram Venna, siatka 4×4, krzyżówka binarna) przygotuj jako **inline SVG** (`type: 'svg'`).
- Zdjęcia sprzętu, złączy, klawiszy oraz zrzuty okien OS/przeglądarki/aplikacji wytnij z PDF do zoptymalizowanych plików `.png` w katalogu `konkursy/img/` i podpinaj przez `type: 'image'` (`src: 'img/nazwa-pliku.png'`).
- **Konwencja nazw i ścieżek:** wyłącznie małe litery ASCII, cyfry i myślniki (`[a-z0-9-]+\.png`, bez spacji i polskich znaków — wymaganie case-sensitive Linux na GitHub Pages) oraz ścieżki względne względem `konkursy/kuratoryjny-trener.html` (`img/...`).
- **Wycinanie na Windows (PowerShell 5.1 bez narzędzi zewnętrznych):** otwieraj PDF strumieniowo przez `[System.IO.File]::OpenRead(...)` → `[System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream(...)` → `[Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync(...)` i przycinaj przez `System.Drawing.Bitmap` przy 250–300 DPI. **Nie używaj** `[Windows.Storage.StorageFile]::GetFileFromPathAsync(...)` (na tym hoście rzuca `AggregateException`). Szczegółowy skrypt dla Windows oraz odpowiednik `pdftoppm`/`pymupdf` dla Linux/macOS znajdują się w [wzorce wizualne](wzorce-wizualne.md).

## 3. Dostępność (WCAG 2.1 AA), tryb ciemny, SPE i bezpieczeństwo

1. **Stała jasna karta figury:** każdą grafikę umieszczaj w `<figure class="task-figure">` (`background: #ffffff; color: #0f172a; border: 1px solid var(--border)`), dzięki czemu białe zrzuty z PDF, schematy i tabele zachowują pełny kontrast również w `body.dark`.
2. **Wymaganie lektora SPE i brak spoilerów:** [theme.js](../../../theme.js) (`extractReadableText()`) usuwa elementy `<svg>` przed odczytem głosowym, ale **czyta `<figcaption>`**. Dlatego każde `<figure class="task-figure">` musi mieć zwięzły, merytoryczny `<figcaption>` opisujący grafikę, a ponadto atrybut `alt` na `<img>` lub `role="img"` + `aria-label` na `<svg>` — zawsze bez zdradzania odpowiedzi (np. bez nazywania szukanego złącza, przycisku, typu wykresu lub programu, jeśli uczeń ma go rozpoznać).
3. **Responsywność i układ:**
   - Każdy `<img>` musi mieć jawne `width`, `height`, `loading="lazy"`, `decoding="async"` oraz CSS `max-width: 100%; height: auto;`.
   - Każdy `<svg>` musi mieć `viewBox` i skalować się przez `width: 100%; max-width: ...; height: auto;`.
   - Tabele `.excel-grid` opakuj w `<div class="task-table-wrap" tabindex="0" role="region" aria-label="Tabela MS Excel">` (`overflow-x: auto; max-width: 100%;`, wymagane dla reguły `axe-core` `scrollable-region-focusable`), a w grupach `.task-figure-group` ustaw `.task-figure-group > * { min-width: 0; }`, aby na `390px` oraz przy `html[data-spe-scale="130"]` i `body.spe-spacing` nie powstawało poziome przewijanie strony (`0px` overflow).
4. **Bezpieczeństwo XSS i granica testu VM:**
   - Obiekty `item.visual` w `BANK` / `EXTRA_BANK.tasks` muszą być czystymi danymi (bez odwołań do `document`/DOM) i leżeć powyżej komentarza `// --- STAN APLIKACJI`, który dzieli kod przy wczytywaniu w `vm.runInNewContext` w [tests/contest.cjs](../../../tests/contest.cjs).
   - Funkcje renderujące (`esc()`, `safeImgSrc()`, `renderVisual()`) umieszczaj poniżej `// --- STAN APLIKACJI`. Każdy tekst (`alt`, `caption`, `ariaLabel`, komórki Excela, etykiety bloków Scratch) escapuj przez `esc()`, a `safeImgSrc()` ogranicz do `/^img\/[a-z0-9-]+\.(png|jpg|jpeg|svg)$/` (bez `..`, `http(s):`, `data:`, `javascript:`). W `visual.body` (`type: 'svg'`) zabronione są `<script>`, atrybuty `on*=`, `javascript:` i zduplikowane `id=`.

## 4. Kontrola odbiorcza po wdrożeniu

Po dodaniu lub zmianie zadań wizualnych wykonaj w `Portal/work/github-informatyka/` (oraz procedurę [odbior-portalu](../odbior-portalu/SKILL.md) i [instrukcję testów](../../../docs/testing.md)):

1. `node scripts/validate-agent-setup.mjs` — poprawność skilla, frontmattera i odnośników.
2. `node scripts/check-site-size.mjs` oraz `node scripts/validate-content.mjs` — limity rozmiaru na GitHub Pages i spójność treści.
3. `node tests/security-audit.cjs` — sanityzacja XSS i nagłówki CSP.
4. `node tests/contest.cjs` (przy uruchomionym serwerze lokalnym `node scripts/test-local.mjs --serve --port=4239`) — obecność wszystkich plików `konkursy/img/*.png`, poprawność struktury `visual`, załadowanie obrazów (`complete && naturalWidth > 0`), niezerowe wymiary `<svg>`, tryb jasny i `body.dark`, Panel Komfortu SPE (`spe-font`, `data-spe-scale="130"`, `spe-spacing`), widoki `1366×900` i `390×844` (`0px` overflow) oraz brak błędów konsoli/sieci.
5. `node scripts/test-local.mjs --suite=content,school,library` — brak regresji w całym portalu.
