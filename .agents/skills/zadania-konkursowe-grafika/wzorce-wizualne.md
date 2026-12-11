# Wzorce wizualne dla trenera konkursowego (`kuratoryjny-trener.html`)

Dokument referencyjny dla skilla `zadania-konkursowe-grafika`. Wszystkie implementacje powstają od zera w czystym HTML5, CSS3 i Vanilla JS (bez frameworków UI, bundlerów, CDN oraz bez kopiowania kodu z projektów open-source).

---

## 1. Kontrakt struktury `item.visual`

Pole `visual` na obiekcie zadania w `BANK` (`kuratoryjny-trener.html`) lub `EXTRA_BANK.tasks` (`konkursy/kuratoryjny-zadania-2024-2026.js`) musi być czystym obiektem danych bez zależności od DOM, aby granica `// --- STAN APLIKACJI` w `tests/contest.cjs` (`vm.runInNewContext`) działała bezbłędnie.

### 1.1. Obraz / zrzut ekranu (`type: 'image'`)
```js
visual: {
  type: 'image',
  src: 'img/fin24-6-zlacza.png',
  width: 640,
  height: 170,
  alt: 'Trzy ponumerowane złącza przewodów komputerowych z arkusza konkursowego',
  caption: 'Złącza przewodów komputerowych z arkusza konkursowego (Finał 2024, zad. 6).'
}
```
Wymagania:
- `src` musi spełniać `/^img\/[a-z0-9-]+\.(png|jpg|jpeg|svg)$/` (wyłącznie małe litery ASCII, cyfry, myślnik; brak `..`, spacji, polskich znaków i adresów zewnętrznych).
- `width` i `height` odpowiadają rzeczywistym wymiarom pliku (zapobiega skokom układu CLS); tag `<img>` otrzymuje także `loading="lazy"` i `decoding="async"`.
- `alt` oraz `caption` są niepuste, przechodzą przez `esc()` i **nie mogą zdradzać odpowiedzi** (nie wymieniaj w `alt`/`caption` nazwy szukanego przycisku, złącza, typu wykresu ani programu, jeśli pytanie prosi ucznia o jego rozpoznanie).

### 1.2. Siatka arkusza MS Excel (`type: 'excel'`)
```js
visual: {
  type: 'excel',
  cols: ['A', 'B', 'C'],
  rows: [
    { n: 1, cells: ['Kod ucznia', 'Wynik', 'Tytuł'], header: true },
    { n: 2, cells: ['206ABCD', '95%', 'Laureat'] }
  ],
  activeCell: 'B2',        // opcjonalnie — podświetlenie aktywnej komórki
  formula: '=JEŻELI(B2>=0,85;"Laureat";"Finalista")', // opcjonalnie — pasek fx (NIE ustawiać, gdy pytanie pyta o formułę!)
  highlight: ['B2'],       // opcjonalnie — np. formatowanie warunkowe
  caption: 'Fragment arkusza MS Excel z przykładowymi wynikami konkursu.'
}
```
Wymagania:
- Renderowane jako dostępny kontener `<div class="task-table-wrap" tabindex="0" role="region" aria-label="Tabela MS Excel"><table class="excel-grid">` z narożnikiem, nagłówkami kolumn `scope="col"` (`A, B, C...`) oraz nagłówkami wierszy `scope="row"` (`1, 2, 3...`). Atrybuty `tabindex="0" role="region" aria-label="Tabela MS Excel"` są obowiązkowe, aby przewijany poziomo region na małych ekranach (`390px`) i w trybie SPE spełniał regułę WCAG 2.1 AA `scrollable-region-focusable` (`axe-core`).
- Polskie nazwy funkcji i średniki jako separator argumentów (`=MOD(A2;2)`, `=JEŻELI(...)`, `=CZ.CAŁK.DZIELENIA(...)`, `=DWÓJK.NA.DZIES(...)`).
- Nigdy nie pokazuj kolumn ani wierszy wynikowych, o które pyta zadanie (np. wiersza `Suma: 3`, jeśli pytanie brzmi o sumę albo formułę sumującą).

### 1.3. Stos bloków Scratch (`type: 'scratch'`)
```js
visual: {
  type: 'scratch',
  ariaLabel: 'Skrypt Scratch: po kliknięciu zielonej flagi wyczyść wszystko, powtórz 5 razy przesuń o 100 kroków i obróć w prawo o 72 stopnie.',
  caption: 'Skrypt w języku Scratch z arkusza konkursowego (powtórz 5 razy, obrót 72°).',
  blocks: [
    { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
    { kind: 'stack', cat: 'pen', text: 'wyczyść wszystko' },
    { kind: 'stack', cat: 'pen', text: 'przyłóż pisak' },
    { kind: 'c-start', cat: 'control', text: 'powtórz [5] razy' },
    { kind: 'stack', cat: 'motion', text: 'przesuń o [100] kroków' },
    { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [72] stopni' },
    { kind: 'c-end', cat: 'control' },
    { kind: 'cap', cat: 'control', text: 'zatrzymaj [wszystko ▾]' }
  ]
}
```
Parametry w nawiasach kwadratowych `[...]` w `text` są renderowane przez własny generator SVG jako białe zaokrąglone owale/pola (`#ffffff`) z ciemnym tekstem (`#0f172a`). Rodzaje `kind`: `'hat'` (blok startowy z kopułą), `'stack'` (zwykły blok z wcięciem), `'c-start'` (otwarcie pętli C), `'c-end'` (zamknięcie ramienia C), `'cap'` (blok kończący bez dolnego wypustu).

### 1.4. Wektorowy schemat blokowy / diagram (`type: 'svg'`)
```js
visual: {
  type: 'svg',
  viewBox: '0 0 420 340',
  wide: false, // true dla szerszych układów (max-width: 560px zamiast 420px)
  ariaLabel: 'Schemat blokowy algorytmu wczytującego liczbę całkowitą a...',
  caption: 'Schemat blokowy algorytmu z arkusza konkursowego.',
  body: '<rect x="130" y="10" width="160" height="40" rx="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>...'
}
```
Wymagania dla `body`:
- Wyłącznie bezpieczne prymitywy SVG (`rect`, `polygon`, `polyline`, `path`, `line`, `circle`, `ellipse`, `text`, `tspan`, `g`).
- Zakaz `<script>`, atrybutów `on*=`, `javascript:`, `<foreignObject>` i zdalnych `href`.
- Groty strzałek jako bezpośrednie `<polygon points="..."/>` (preferowane) lub `<marker id="arrow-<qid>">` z unikalnym prefiksem zadania — **nigdy** wspólne `id="arrow"`.

### 1.5. Złożenie kilku widoków (`type: 'group'`)
```js
visual: {
  type: 'group',
  caption: 'Skrypt Scratch oraz kształt rysowanej figury spiralnej gwiazdy.',
  items: [
    { type: 'scratch', ariaLabel: '...', caption: 'Skrypt rysujący spiralną gwiazdę.', blocks: [...] },
    { type: 'svg', viewBox: '0 0 240 240', ariaLabel: '...', caption: 'Podgląd figury (bez podanych długości).', body: '...' }
  ]
}
```
Zakaz zagnieżdżania `group` wewnątrz `group`. Każdy element podrzędny ma własny `caption` lub główna grupa dostarcza zbiorczy opis widoczny dla lektora SPE.

---

## 2. Paleta bloków Scratch (WCAG 2.1 AA >= 4.5:1)

Standardowa kolorystyka Scratch (np. biały tekst na żółtym `#FFBF00`) nie spełnia kontrastu 4.5:1. W rendererze używaj wyłącznie zatwierdzonej palety o wysokim kontraście:

| Kategoria (`cat`) | Wypełnienie (`fill`) | Obramowanie (`stroke`) | Kolor tekstu | Kontrast tekstu | Uwagi |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `events` | `#B45309` (lub `#FDE047`) | `#78350F` (lub `#CA8A04`) | `#FFFFFF` (na `#B45309`) / `#0F172A` (na `#FDE047`) | > 5.0:1 / > 12:1 | Unikać białego napisu na jasnym żółtym |
| `control` | `#C2410C` | `#9A3412` | `#FFFFFF` | ~5.1:1 | Bloki `powtórz`, `jeżeli`, `zatrzymaj` |
| `motion` | `#1D4ED8` | `#1E40AF` | `#FFFFFF` | ~6.7:1 | Białe owale parametrów z `#0F172A` |
| `pen` | `#047857` | `#065F46` | `#FFFFFF` | ~5.4:1 | `wyczyść wszystko`, `przyłóż pisak` |
| `sensing` | `#0E7490` | `#155E75` | `#FFFFFF` | ~5.3:1 | Czujniki i pytania |
| `variables` | `#B91C1C` | `#991B1B` | `#FFFFFF` | ~6.4:1 | `ustaw ... na`, `zmień ... o` |

---

## 3. Schematy blokowe i diagramy SVG — konwencje rysowania

1. **Kształty bloków algorytmicznych:**
   - `START` / `STOP`: `<rect ... rx="20" ry="20"/>` (`fill="#dbeafe"`, `stroke="#1d4ed8"`).
   - Wejście / Wyjście (`Podaj`, `Wprowadź`, `Wypisz`): równoległobok `<polygon points="x+16,y x+w,y x+w-16,y+h x,y+h"/>` (`fill="#fef3c7"`, `stroke="#b45309"`).
   - Operacja (przypisanie, obliczenia): prostokąt `<rect ... rx="6"/>` (`fill="#f1f5f9"`, `stroke="#334155"`).
   - Warunek (rozgałęzienie): romb `<polygon points="cx,y cx+hw,cy cx,y+h cx-hw,cy"/>` (`fill="#ede9fe"`, `stroke="#6d28d9"`), gałęzie wyraźnie podpisane `T` (prawda) i `N` (fałsz).
2. **Tekst w SVG:** stosuj `font-family="'Segoe UI', Inter, Arial, sans-serif"`, `fill="#0f172a"`, `font-weight="600"` lub `"700"`, rozmiar `13`–`15` w jednostkach `viewBox`, żeby po zeskalowaniu na telefonie (`390px`) etykiety nadal były czytelne.
3. **Maskowanie odpowiedzi:** jeśli pytanie dotyczy uzupełnienia pola w schemacie, użyj wyraźnego tekstu `.....` lub `I`, `II`, `III`, `IV` zgodnego z treścią pytania.

---

## 4. Kontrakt CSS i dostępności (ciemny motyw, SPE, 390 px)

Docelowe reguły w `konkursy/kuratoryjny-trener.html`:
- `.task-figure`: stała jasna powierzchnia (`background: #fff; color: #0f172a; border: 1px solid var(--border); border-radius: 12px; padding: 12px; margin: 14px 0;`) także w `body.dark`, aby białe wycinki z PDF i schematy nigdy nie odwracały kontrastu ani nie świeciły ostrymi ramkami bez tła.
- `.task-figure img`: `display: block; max-width: 100%; width: auto; height: auto; margin: 0 auto; border-radius: 8px;`
- `.task-figure svg`: `display: block; width: 100%; max-width: 420px; height: auto; margin: 0 auto;` oraz `.task-figure--wide svg`: `max-width: 560px;`.
- `.task-figure-group`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; align-items: center;` wraz z **obowiązkowym** `.task-figure-group > * { min-width: 0; }`, aby szerokie tabele lub obrazy nie poszerzały strony na `390px`.
- `.task-table-wrap`: `overflow-x: auto; max-width: 100%;` dla tabel `.excel-grid`, renderowane w HTML z atrybutami `tabindex="0" role="region" aria-label="Tabela MS Excel"` (wymaganie `scrollable-region-focusable` w `axe-core` WCAG 2.1 AA dla przewijania klawiaturą na `390px` oraz w trybie SPE `130%`).
- `.task-figure figcaption`: `margin-top: 8px; font-size: 0.84rem; color: #334155; line-height: 1.45;` (czytelny również po włączeniu `spe-font` i `data-spe-scale="130"`, oraz odczytywany przez lektor `theme.js`). **Uwaga anty-spoilerowa:** w `alt`, `ariaLabel` oraz `<figcaption>` opisuj ilustrację neutralnie — nigdy nie podawaj nazwy szukanego przycisku, złącza, typu wykresu ani programu, o które pyta zadanie.

---

## 5. Wycinanie i optymalizacja zrzutów z PDF do `konkursy/img/`

### 5.1. Zasady wycinania
- Wycinaj **wyłącznie** potrzebny fragment ilustracji/okna/zdjęcia z minimalnym białym marginesem (`8–12 px`), bez numeru zadania z arkusza i bez kratek odpowiedzi `A/B/C/D`, jeśli nie są częścią pytania.
- Docelowa szerokość wycinka dla ekranu: zwykle `360–680 px` (przy `250–300 DPI` lub skalowaniu `1x–2x` zachowującym pełną ostrość drobnych podpisów w Excelu i menu Windows).
- Zapisuj w formacie `.png` (dla zrzutów UI, tekstu i diagramów bezstratnych) pod nazwą `etap-numer-temat.png` w małych literach ASCII (np. `konkursy/img/fin24-6-zlacza.png`, `konkursy/img/rej26-20-filtr.png`).

### 5.2. Windows (PowerShell 5.1 — WinRT PDF + `System.Drawing`)
Na tym stanowisku nie trzeba instalować dodatkowych narzędzi. Użyj strumieniowego odczytu pliku PDF, a następnie przytnij stronę do docelowego prostokąta w `System.Drawing.Bitmap`.

**Ostrzeżenie krytyczne:** NIE używaj `[Windows.Storage.StorageFile]::GetFileFromPathAsync(...)` — na Windows w tej konfiguracji potrafi rzucać `AggregateException`. Zawsze używaj `[System.IO.File]::OpenRead(...)` + `AsRandomAccessStream()`.

```powershell
Add-Type -AssemblyName System.Runtime.WindowsRuntime
Add-Type -AssemblyName System.Drawing
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]

function Await-WinRT($AsyncOp, [Type]$ResultType) {
  $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1
  } | Select-Object -First 1
  $task = $method.MakeGenericMethod($ResultType).Invoke($null, @($AsyncOp))
  $task.Wait()
  return $task.Result
}

function Export-PdfCrop {
  param(
    [string]$PdfPath,
    [int]$PageIndexZeroBased,
    [int]$RenderDpiWidth,     # np. 2400 px szerokości strony (~300 DPI dla A4)
    [double]$CropLeftPct,     # ułamek 0..1 od lewej
    [double]$CropTopPct,      # ułamek 0..1 od góry
    [double]$CropWidthPct,    # ułamek 0..1 szerokości
    [double]$CropHeightPct,   # ułamek 0..1 wysokości
    [string]$OutPngPath
  )
  $fs = [System.IO.File]::OpenRead((Resolve-Path $PdfPath))
  try {
    $ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($fs)
    $pdf = Await-WinRT ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras)) ([Windows.Data.Pdf.PdfDocument])
    $page = $pdf.GetPage([uint32]$PageIndexZeroBased)
    $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
    $opts.DestinationWidth = [uint32]$RenderDpiWidth
    $mem = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    $renderTask = [System.WindowsRuntimeSystemExtensions]::AsTask($page.RenderToStreamAsync($mem, $opts))
    $renderTask.Wait()
    $netStream = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($mem)
    $bmp = [System.Drawing.Bitmap]::FromStream($netStream)
    try {
      $x = [int][Math]::Round($bmp.Width * $CropLeftPct)
      $y = [int][Math]::Round($bmp.Height * $CropTopPct)
      $w = [int][Math]::Round($bmp.Width * $CropWidthPct)
      $h = [int][Math]::Round($bmp.Height * $CropHeightPct)
      $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
      $crop = $bmp.Clone($rect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      try {
        $crop.Save($OutPngPath, [System.Drawing.Imaging.ImageFormat]::Png)
      } finally { $crop.Dispose() }
    } finally { $bmp.Dispose(); $netStream.Dispose(); $mem.Dispose(); $page.Dispose() }
  } finally { $fs.Dispose() }
}
```

### 5.3. Linux / macOS (alternatywa poza Windows)
- `pdftoppm -png -r 250 -f <strona> -l <strona> arkusz.pdf strona` (z pakietu `poppler-utils`) + przycięcie np. w Pythonie (`Pillow`: `Image.open(...).crop((x1, y1, x2, y2)).save(..., optimize=True)`) albo bezpośredni render przez `pymupdf` (`fitz`).

---

## 6. Bezpieczeństwo XSS, sanityzacja i granica `vm.runInNewContext`

1. **`tests/contest.cjs`** wykonuje w izolowanym kontekście `vm.runInNewContext` fragment skryptu z `kuratoryjny-trener.html` przed komentarzem `// --- STAN APLIKACJI`. Dlatego w danych `BANK` / `EXTRA_BANK.tasks` nie wolno używać DOM (`document`, `window.location`) ani funkcji renderujących zdefiniowanych niżej.
2. **Wszystkie funkcje renderujące leżą poniżej `// --- STAN APLIKACJI`:**
   - `esc(value)` zamienia `& < > " '` na encje HTML dla każdego tekstu, napisu w komórce Excela, etykiety Scratch, `alt`, `ariaLabel` oraz `caption`.
   - `safeImgSrc(src)` akceptuje wyłącznie `/^img\/[a-z0-9-]+\.(png|jpg|jpeg|svg)$/` (zwraca `''` dla niedozwolonych ścieżek i zapobiega wstrzyknięciu `javascript:`, `data:`, `https://` lub `../`).
   - `renderSvgVisual(v)` otacza `v.body` znacznikiem `<svg viewBox="..." role="img" aria-label="...">` i podlega kontroli testu statycznego pod kątem braku `<script`, atrybutów `on\w+=`, `javascript:` oraz powtarzających się `id=`.
