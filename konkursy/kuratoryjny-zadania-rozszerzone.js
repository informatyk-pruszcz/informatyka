/* Rozszerzenie bazy zadań Trenera Kuratoryjnego (165 zadań):
 * - Etap rejonowy I 2020 (rejonowy20, 32 ćwiczenia / 26 zadań) i Finał II 2020 (final20, 16 ćwiczeń / 12 zadań)
 * - Etap rejonowy III 2021 (rejonowy21, komplet 26 ćwiczeń / 25 zadań) i Finał 2021 (final21, 16 ćwiczeń / 12 zadań)
 * - Uzupełnienia roczników 2022-2023 (23 ćwiczenia: rejonowy22, final22, rejonowy23, final23)
 * - Uzupełnienia arkuszy pomorskich 2024-2026 (34 ćwiczenia z 8 etapów)
 * - Rozszerzenie ogólnopolskie · Śląsk II st. 2025-2027 (slask26_27, 18 zadań WOM Rybnik)
 * Razem z bazą podstawową (62 + 152): 379 ćwiczeń. Rozwiązania są opracowaniem dydaktycznym. */
(() => {
  'use strict';

  const stages = {
    rejonowy20: { label: 'Etap rejonowy (I 2020)', file: 'EtapRejonowy2020.pdf' },
    final20: { label: 'Finał wojewódzki (II 2020)', file: 'Final2020Test.pdf' },
    rejonowy21: { label: 'Etap rejonowy (III 2021)', file: 'EtapRejonowy2021.pdf' },
    final21: { label: 'Finał wojewódzki (2021)', file: 'Final2021Test.pdf' },
    rejonowy22: { label: 'Etap rejonowy (I 2022)', file: 'EtapRejonowy2022.pdf' },
    final22: { label: 'Finał wojewódzki (III 2022)', file: 'Final2022Test.pdf' },
    rejonowy23: { label: 'Etap rejonowy (I 2023)', file: 'EtapRejonowy2023.pdf' },
    final23: { label: 'Finał wojewódzki (III 2023)', file: 'Final2023Test.pdf' },
    slask26_27: { label: 'Rozszerzenie · Śląsk II st. (2025–2027)', sourceNote: 'WOM Rybnik II st.' }
  };

  const svgFont = 'font-family="Segoe UI, system-ui, sans-serif" fill="#0f172a"';
  const arrDown = (x, y) => `<polygon points="${x},${y} ${x - 5},${y - 8} ${x + 5},${y - 8}" fill="#334155"/>`;
  const arrRight = (x, y) => `<polygon points="${x},${y} ${x - 8},${y - 5} ${x - 8},${y + 5}" fill="#334155"/>`;
  const arrLeft = (x, y) => `<polygon points="${x},${y} ${x + 8},${y - 5} ${x + 8},${y + 5}" fill="#334155"/>`;

  const flowRej21_9 = {
    type: 'svg',
    viewBox: '0 0 430 420',
    wide: true,
    ariaLabel: 'Schemat blokowy potęgowania z = x^y: START, Podaj x, y, z = 1, pętla dopóki y == 0 fałszywe wykonuje z = z * x oraz y = y - 1, po spełnieniu warunku Wypisz z i STOP.',
    caption: 'Schemat blokowy algorytmu z zadania 9 (Etap rejonowy III 2021, str. 4).',
    body: [
      `<rect x="180" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="240" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="240" y1="44" x2="240" y2="62" stroke="#334155" stroke-width="2"/>` + arrDown(240, 62),
      `<polygon points="180,62 310,62 298,98 168,98" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="240" y="85" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Podaj x, y</text>`,
      `<line x1="240" y1="98" x2="240" y2="116" stroke="#334155" stroke-width="2"/>` + arrDown(240, 116),
      `<rect x="185" y="116" width="110" height="34" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="240" y="138" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>z = 1</text>`,
      `<line x1="240" y1="150" x2="240" y2="180" stroke="#334155" stroke-width="2"/>` + arrDown(240, 180),
      `<polygon points="240,180 308,208 240,236 172,208" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="240" y="213" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>y == 0</text>`,
      `<polyline points="172,208 92,208 92,250" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(92, 250),
      `<text x="142" y="201" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="26" y="250" width="132" height="36" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="92" y="273" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>z = z * x</text>`,
      `<line x1="92" y1="286" x2="92" y2="304" stroke="#334155" stroke-width="2"/>` + arrDown(92, 304),
      `<rect x="26" y="304" width="132" height="36" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="92" y="327" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>y = y - 1</text>`,
      `<polyline points="92,340 92,370 16,370 16,164 240,164" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(240, 164),
      `<polyline points="308,208 358,208 358,250" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(358, 250),
      `<text x="326" y="201" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="302,250 422,250 410,288 290,288" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="356" y="274" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz z</text>`,
      `<line x1="356" y1="288" x2="356" y2="320" stroke="#334155" stroke-width="2"/>` + arrDown(356, 320),
      `<rect x="296" y="320" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="356" y="342" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`
    ].join('')
  };

  const flowRej23_10 = {
    type: 'svg',
    viewBox: '0 0 430 410',
    wide: true,
    ariaLabel: 'Schemat blokowy odejmowania wielokrotnego z = z - y: START, Podaj x, y, z = x, pętla dopóki z < y fałszywe wykonuje z = z - y, po spełnieniu warunku Wypisz z i STOP.',
    caption: 'Schemat blokowy algorytmu wyznaczającego resztę przez odejmowanie (Etap rejonowy I 2023, zad. 10).',
    body: [
      `<rect x="160" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="220" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="220" y1="44" x2="220" y2="62" stroke="#334155" stroke-width="2"/>` + arrDown(220, 62),
      `<polygon points="160,62 290,62 278,98 148,98" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="220" y="85" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Podaj x, y</text>`,
      `<line x1="220" y1="98" x2="220" y2="116" stroke="#334155" stroke-width="2"/>` + arrDown(220, 116),
      `<rect x="165" y="116" width="110" height="34" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="220" y="138" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>z = x</text>`,
      `<line x1="220" y1="150" x2="220" y2="180" stroke="#334155" stroke-width="2"/>` + arrDown(220, 180),
      `<polygon points="220,180 290,210 220,240 150,210" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="220" y="215" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>z &lt; y</text>`,
      `<polyline points="150,210 86,210 86,260" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(86, 260),
      `<text x="122" y="203" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="20" y="260" width="132" height="40" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="86" y="285" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>z = z - y</text>`,
      `<polyline points="86,300 86,340 12,340 12,165 220,165" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(220, 165),
      `<polyline points="290,210 348,210 348,256" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(348, 256),
      `<text x="314" y="203" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="292,256 414,256 402,294 280,294" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="347" y="280" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz z</text>`,
      `<line x1="347" y1="294" x2="347" y2="328" stroke="#334155" stroke-width="2"/>` + arrDown(347, 328),
      `<rect x="287" y="328" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="347" y="350" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`
    ].join('')
  };

  const flowSlask4 = {
    type: 'svg',
    viewBox: '0 0 460 400',
    wide: true,
    ariaLabel: 'Schemat blokowy pętli Powtórz 3 razy dla zmiennej liczba = 13: jeśli liczba jest parzysta, podziel przez 2, w przeciwnym razie zwiększ o 1.',
    caption: 'Przebieg pętli 3 powtórzeń z warunkiem parzystości (Śląsk II st. 2026/2027, zad. 4).',
    body: [
      `<rect x="170" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="230" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="230" y1="44" x2="230" y2="60" stroke="#334155" stroke-width="2"/>` + arrDown(230, 60),
      `<rect x="135" y="60" width="190" height="38" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="230" y="84" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>liczba = 13, krok = 0</text>`,
      `<line x1="230" y1="98" x2="230" y2="122" stroke="#334155" stroke-width="2"/>` + arrDown(230, 122),
      `<polygon points="230,122 308,148 230,174 152,148" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="230" y="153" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>krok &lt; 3</text>`,
      `<polyline points="308,148 390,148 390,192" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(390, 192),
      `<text x="338" y="141" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="330" y="192" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="390" y="214" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`,
      `<line x1="230" y1="174" x2="230" y2="196" stroke="#334155" stroke-width="2"/>` + arrDown(230, 196),
      `<text x="242" y="190" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="230,196 318,224 230,252 142,224" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="230" y="229" text-anchor="middle" font-size="12.5" font-weight="700" ${svgFont}>liczba parzysta?</text>`,
      `<polyline points="142,224 96,224 96,268" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(96, 268),
      `<text x="122" y="217" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<rect x="26" y="268" width="140" height="38" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="96" y="292" text-anchor="middle" font-size="12.5" font-weight="600" ${svgFont}>liczba = liczba / 2</text>`,
      `<polyline points="318,224 358,224 358,268" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(358, 268),
      `<text x="334" y="217" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="288" y="268" width="140" height="38" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="358" y="292" text-anchor="middle" font-size="12.5" font-weight="600" ${svgFont}>liczba = liczba + 1</text>`,
      `<polyline points="96,306 96,326 358,326 358,306" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<line x1="230" y1="326" x2="230" y2="342" stroke="#334155" stroke-width="2"/>` + arrDown(230, 342),
      `<rect x="155" y="342" width="150" height="34" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="230" y="364" text-anchor="middle" font-size="12.5" font-weight="600" ${svgFont}>zapisz, krok += 1</text>`,
      `<polyline points="155,359 12,359 12,110 230,110" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(230, 110)
    ].join('')
  };

  const polybiusSvg = {
    type: 'svg',
    viewBox: '0 0 320 220',
    ariaLabel: 'Szachownica Polibiusza 5 na 5: kolumny 1 do 5, wiersze 1 do 5 zawierające litery od A do Z (I oraz J w jednym polu).',
    caption: 'Szachownica Polibiusza (kolumna jako pierwsza cyfra, wiersz jako druga; Etap rejonowy III 2021, zad. 15).',
    body: (() => {
      const rows = [
        ['A', 'B', 'C', 'D', 'E'],
        ['F', 'G', 'H', 'I/J', 'K'],
        ['L', 'M', 'N', 'O', 'P'],
        ['Q', 'R', 'S', 'T', 'U'],
        ['V', 'W', 'X', 'Y', 'Z']
      ];
      const out = [];
      const cw = 44;
      const ch = 32;
      const ox = 56;
      const oy = 38;
      for (let c = 0; c < 5; c++) {
        out.push(`<rect x="${ox + c * cw}" y="${oy - ch}" width="${cw}" height="${ch}" fill="#dbeafe" stroke="#334155" stroke-width="1.5"/>`);
        out.push(`<text x="${ox + c * cw + cw / 2}" y="${oy - 11}" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>${c + 1}</text>`);
      }
      for (let r = 0; r < 5; r++) {
        out.push(`<rect x="${ox - cw}" y="${oy + r * ch}" width="${cw}" height="${ch}" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>`);
        out.push(`<text x="${ox - cw / 2}" y="${oy + r * ch + 21}" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>${r + 1}</text>`);
        for (let c = 0; c < 5; c++) {
          out.push(`<rect x="${ox + c * cw}" y="${oy + r * ch}" width="${cw}" height="${ch}" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`);
          out.push(`<text x="${ox + c * cw + cw / 2}" y="${oy + r * ch + 21}" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>${rows[r][c]}</text>`);
        }
      }
      return out.join('');
    })()
  };

  const tasks = [
    // =========================================================================
    // 1. ETAP REJONOWY III 2021 (16 zadań z EtapRejonowy2021.pdf)
    // =========================================================================
    {
      id: 'rej21_2',
      stage: 'rejonowy21',
      cat: 'app',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '2', page: 2 },
      q: '2. [Etap rejonowy 2021] Uczeń użył programu Microsoft PowerPoint lub Open/LibreOffice Impress, żeby utworzyć prezentację składającą się z kilkunastu slajdów. Dla wygody nauczyciela zapisał ją w kilku różnych formatach. Która trójka rozszerzeń odpowiada trzem formatom prezentacji (OpenDocument, PDF, PowerPoint)?',
      options: [
        'A. *.docx, *.odt, *.txt',
        'B. *.csv, *.ods, *.xlsx',
        'C. *.jpg, *.gif, *.png',
        'D. *.odp, *.pdf, *.pptx'
      ],
      correct: 3,
      hint: 'Odrzuć zestawy charakterystyczne dla edytorów tekstu, arkuszy kalkulacyjnych oraz pojedynczych obrazów rastrowych.',
      explain: 'Rozszerzenie <code>*.odp</code> należy do OpenDocument Presentation (Impress), <code>*.pptx</code> do Microsoft PowerPoint, a <code>*.pdf</code> pozwala bezpiecznie zapisać gotową prezentację do odczytu na dowolnym komputerze.'
    },
    {
      id: 'rej21_3',
      stage: 'rejonowy21',
      cat: 'algo',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '3', page: 2 },
      q: '3. [Etap rejonowy 2021] W Scratchu uruchomiono pokazany poniżej skrypt (bez przesuwania duszka między kolejnymi kropkami). Czy wykonanie tego skryptu narysuje na scenie 4 współśrodkowe kolorowe koła (od największego na zewnątrz do najmniejszego w środku)?',
      visual: {
        type: 'scratch',
        ariaLabel: 'Skrypt Scratch: kiedy kliknięto zieloną flagę, ustaw rozmiar pisaka na 100, ustaw kolor pisaka na 25, powtórz 4 razy: przyłóż pisak, zmień rozmiar pisaka o -25, zmień kolor pisaka o 25, podnieś pisak.',
        caption: 'Skrypt pisaka z zadania 3 (Etap rejonowy III 2021, str. 2).',
        blocks: [
          { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
          { kind: 'stack', cat: 'pen', text: 'Ustaw rozmiar pisaka na [100]' },
          { kind: 'stack', cat: 'pen', text: 'Ustaw [Kolor ▾] pisaka na [25]' },
          { kind: 'c-start', cat: 'control', text: 'powtórz [4] razy' },
          { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
          { kind: 'stack', cat: 'pen', text: 'Zmień rozmiar pisaka o [-25]' },
          { kind: 'stack', cat: 'pen', text: 'Zmień [Kolor ▾] pisaka o [25]' },
          { kind: 'stack', cat: 'pen', text: 'Podnieś pisak' },
          { kind: 'c-end', cat: 'control' }
        ]
      },
      options: ['A. TAK', 'B. NIE'],
      correct: 0,
      hint: 'Prześledź rozmiar pisaka w kolejnych powtórzeniach pętli bez zmiany pozycji x i y duszka.',
      explain: 'Duszek nie przesuwa się, więc za każdym przyłożeniem pisaka stawia koło w tym samym punkcie. Ponieważ rozmiar maleje kolejno z 100 na 75, 50 i 25, mniejsze kolorowe koła przykrywają środek poprzednich, tworząc współśrodkową tarczę. Odpowiedź: <strong>TAK</strong>.'
    },
    {
      id: 'rej21_4',
      stage: 'rejonowy21',
      cat: 'excel',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '4', page: 2 },
      q: '4. [Etap rejonowy 2021] W arkuszu kalkulacyjnym w komórce B1 wpisano formułę i skopiowano ją w dół do komórki B6, otrzymując kolejno wyniki: 1, 3, 3, 3, 3, 2. Która formuła była w B1?',
      visual: {
        type: 'excel',
        cols: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        rows: [
          { n: 1, cells: ['0', '1', '', '', '', '', '', ''] },
          { n: 2, cells: ['1', '3', '', '1', '2', '3', '4', '5'] },
          { n: 3, cells: ['2', '3', '', '0', '1', '2', '3', '4'] },
          { n: 4, cells: ['3', '3', '', '1', '2', '3', '4', '5'] },
          { n: 5, cells: ['4', '3', '', '', '', '', '', ''] },
          { n: 6, cells: ['5', '2', '', '', '', '', '', ''] }
        ],
        activeCell: 'B1',
        caption: 'Fragment arkusza z kolumną kryteriów A1:A6, wynikami w B1:B6 i tabelą D2:H4 (Etap rejonowy III 2021, str. 2).'
      },
      options: [
        'A. =LICZ.JEŻELI(D2:H4;A1)',
        'B. =LICZ.JEŻELI(D2:H4;"A1")',
        'C. =LICZ.JEŻELI($D$2:$H$4;A1)',
        'D. =LICZ.JEŻELI($D$2:$H$4;"A1")'
      ],
      correct: 2,
      hint: 'Zwróć uwagę na dwa szczegóły: kopiowanie formuły w dół zmienia względne numery wierszy oraz czym różni się zapis A1 od napisu "A1".',
      explain: 'Formuła zlicza, ile razy wartość z kolumny A występuje w tabeli <code>D2:H4</code> (np. zero występuje 1 raz, jedynka 3 razy, piątka 2 razy). Zakres <strong>$D$2:$H$4</strong> trzeba zablokować znakami $, a odwołanie <strong>A1</strong> zostawić względne i bez cudzysłowu.'
    },
    {
      id: 'rej21_6',
      stage: 'rejonowy21',
      cat: 'hw',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '6', page: 3 },
      q: '6. [Etap rejonowy 2021] Aktualizacja systemu operacyjnego ma rozmiar 750 MB (megabajtów). Ile czasu będzie się pobierać przez łącze o przepustowości 100 Mb/s (megabitów na sekundę), jeśli wykorzystamy je w 100% (przyjmij 1 B = 8 b)?',
      options: [
        'A. Kilka sekund',
        'B. Ok. 1 minuty',
        'C. Kilka minut',
        'D. Kilkanaście minut'
      ],
      correct: 1,
      hint: 'Uważaj na wielkość litery „B” i „b”: rozmiar pliku podano w megabajtach, a prędkość łącza w megabitach na sekundę.',
      explain: '<code>750 MB = 750 · 8 Mb = 6000 Mb</code>. Przy prędkości 100 Mb/s pobieranie potrwa <code>6000 / 100 = <strong>60 sekund</strong></code>, czyli około 1 minuty.'
    },
    {
      id: 'rej21_7',
      stage: 'rejonowy21',
      cat: 'bin',
      pts: 3,
      source: { file: 'EtapRejonowy2021.pdf', number: '7', page: 3 },
      q: '7. [Etap rejonowy 2021] W algorytmie zamiany liczby trzycyfrowej z systemu dziesiętnego (D) na binarny (B) metodą kolejnych dzieleń przez 2 otrzymano zapis: [X]10_D = 11010[Y]10_B. Kolejne wyniki dzielenia całkowitego (div) to: 105, 52, 26, 13, 6, 3, 1, 0, a odpowiadające im reszty (mod) to: 0, [Z], 0, 0, 1, 0, 1, 1. Podaj po przecinku trzy brakujące cyfry: X, Y, Z.',
      type: 'text',
      accepted: ['2, 0, 1', '2,0,1', '2 0 1'],
      placeholder: 'Wpisz 3 cyfry po przecinku, np.: 2, 0, 1',
      hint: 'Pierwszą brakującą cyfrę X odtworzysz, mnożąc pierwszy wynik div (105) przez 2 i dodając pierwszą resztę (0).',
      explain: 'Skoro po pierwszym dzieleniu przez 2 wynik <code>div</code> to 105 i reszta 0, to liczba wyjściowa wynosi <code>105 · 2 = <strong>210</strong></code> (czyli X = 2). W kolejnym kroku <code>105 div 2 = 52</code> z resztą <strong>1</strong> (Z = 1). Odczytując reszty od dołu do góry, otrzymujemy <code>11010010₂</code>, więc brakujący bit Y to <strong>0</strong>.'
    },
    {
      id: 'rej21_9',
      stage: 'rejonowy21',
      cat: 'algo',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '9', page: 4 },
      q: '9. [Etap rejonowy 2021] Schemat blokowy wczytuje liczby całkowite nieujemne x i y, ustawia z = 1 i wykonuje pętlę pokazaną na rysunku. Dla jakich danych na końcu na pewno pojawi się z = 1 (poza opisaniem wyniku 256 dla x = 2, y = 8)?',
      visual: flowRej21_9,
      options: [
        'A. Tylko wtedy, gdy x = 1 (y dowolne nieujemne)',
        'B. Gdy x = 1 (y dowolne nieujemne) LUB gdy y = 0 (x dowolne dodatnie)',
        'C. Gdy x = 0 (y dowolne dodatnie) LUB gdy y = 0 (x dowolne dodatnie)',
        'D. Tylko wtedy, gdy x = 1 oraz y = 1'
      ],
      correct: 1,
      hint: 'Ustal najpierw, jaką operację matematyczną realizuje pętla mnożąca z przez x dokładnie y razy.',
      explain: 'Algorytm oblicza potęgę <code>x^y</code> (dla x=2, y=8 daje 256). Wynik <code>z = 1</code> pojawia się w dwóch przypadkach: (1) podstawa <code>x = 1</code> dla dowolnego wykładnika <code>y &gt;= 0</code>, oraz (2) wykładnik <code>y = 0</code>, bo wtedy pętla od razu się kończy i zostaje początkowe <code>z = 1</code>.'
    },
    {
      id: 'rej21_11',
      stage: 'rejonowy21',
      cat: 'excel',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '11', page: 5 },
      q: '11. [Etap rejonowy 2021] W arkuszu kalkulacyjnym w Microsoft Excel (ME) lub LibreOffice Calc (LOC) w komórce A1 znajduje się liczba -256, a w komórce B1 wprowadzono formułę =PIERWIASTEK(A1). Co wyświetli się po naciśnięciu klawisza Enter?',
      visual: {
        type: 'excel',
        cols: ['A', 'B'],
        rows: [
          { n: 1, cells: ['-256', '=PIERWIASTEK(A1)'] }
        ],
        activeCell: 'B1',
        formula: '=PIERWIASTEK(A1)',
        caption: 'Wiersz 1 arkusza z formułą w B1 (Etap rejonowy III 2021, str. 5).'
      },
      options: [
        'A. ME: #ARG! / LOC: #VALUE!',
        'B. ME: #LICZBA! / LOC: BŁĄD:502',
        'C. -16',
        'D. 16'
      ],
      correct: 1,
      hint: 'Przypomnij sobie, czy w zbiorze liczb rzeczywistych istnieje pierwiastek kwadratowy z liczby ujemnej.',
      explain: 'Pierwiastek kwadratowy z liczby ujemnej (-256) nie istnieje w liczbach rzeczywistych. Polski Excel zwraca błąd dziedziny liczbowej <strong>#LICZBA!</strong>, a LibreOffice Calc kod błędu nieprawidłowego argumentu <strong>BŁĄD:502</strong>.'
    },
    {
      id: 'rej21_12',
      stage: 'rejonowy21',
      cat: 'bin',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '12', page: 5 },
      q: '12. [Etap rejonowy 2021] Dane są cztery liczby: (1) 98765₁₀ mod 100₁₀, (2) 4321₁₀ div 100₁₀, (3) 1000001₂, (4) 1111111₂. Która z nich jest najmniejsza (MINI), a która największa (MAKS)?',
      options: [
        'A. MINI: 98765 mod 100 (65), MAKS: 1111111₂ (127)',
        'B. MINI: 4321 div 100 (43), MAKS: 1000001₂ (65)',
        'C. MINI: 4321 div 100 (43), MAKS: 1111111₂ (127)',
        'D. MINI: 1000001₂ (65), MAKS: 1111111₂ (127)'
      ],
      correct: 2,
      hint: 'Reszta z dzielenia przez 100 daje dwie ostatnie cyfry liczby, a dzielenie całkowite przez 100 odcina dwie ostatnie cyfry.',
      explain: 'Obliczamy kolejno: <code>98765 mod 100 = 65</code>; <code>4321 div 100 = <strong>43 (MINI)</strong></code>; <code>1000001₂ = 64 + 1 = 65</code>; <code>1111111₂ = 128 - 1 = <strong>127 (MAKS)</strong></code>.'
    },
    {
      id: 'rej21_14',
      stage: 'rejonowy21',
      cat: 'algo',
      pts: 3,
      source: { file: 'EtapRejonowy2021.pdf', number: '14', page: 5 },
      q: '14. [Etap rejonowy 2021] Rok przestępny jest podzielny przez 4 i niepodzielny przez 100, chyba że dzieli się przez 400. Uzupełnij trzy luki [A], [B], [C] w funkcji Pythona podającej liczbę dni w lutym i podaj kolejno po przecinku A, B, C:<pre class="code-box">def luty(rok):\n    if rok % 400 == 0: return 29\n    if rok % [A] == 0: return 28\n    if rok % 4 == 0: return [B]\n    return [C]</pre>',
      type: 'text',
      accepted: ['100, 29, 28', '100,29,28', '100 29 28'],
      placeholder: 'Wpisz 3 liczby po przecinku, np.: 100, 29, 28',
      hint: 'Pierwszy warunek wyłapał już lata dzielące się przez 400 (np. 2000), więc w kolejnej linii trzeba wykluczyć pozostałe pełne setki (np. 1900).',
      explain: 'Po sprawdzeniu podzielności przez 400 (zwraca 29) odrzucamy lata podzielne przez <strong>100</strong> (zwraca 28). Pozostałe lata podzielne przez 4 (np. 2020) są przestępne i zwracają <strong>29</strong>, a wszystkie inne zwracają <strong>28</strong>.'
    },
    {
      id: 'rej21_15',
      stage: 'rejonowy21',
      cat: 'logic',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '15', page: 6 },
      q: '15. [Etap rejonowy 2021] W Szachownicy Polibiusza 5x5 litery zastępujemy numerem kolumny, a po nim numerem wiersza (np. HTML = 32442313). Podaj po przecinku: zaszyfrowane słowo DYSK oraz odszyfrowane słowo 31234552.',
      visual: polybiusSvg,
      type: 'text',
      accepted: ['41453452, CMYK', '41453452,CMYK', '41453452 CMYK', '41453452, cmyk', '41453452 cmyk'],
      placeholder: 'Wpisz kod i słowo po przecinku, np.: 11223344, ABCD',
      hint: 'Uważaj na kolejność współrzędnych: w tym zadaniu pierwsza cyfra pary to numer kolumny, a dopiero druga to numer wiersza.',
      explain: 'Kolejno (kolumna, wiersz): <code>D=(4,1), Y=(4,5), S=(3,4), K=(5,2)</code>, czyli <strong>41453452</strong>. Odwrotnie: <code>31=C, 23=M, 45=Y, 52=K</code>, co daje model barw <strong>CMYK</strong>.'
    },
    {
      id: 'rej21_16',
      stage: 'rejonowy21',
      cat: 'logic',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '16', page: 6 },
      q: '16. [Etap rejonowy 2021] Trębacz w Bajtocji gra hejnał 1 stycznia 1 raz, a każdego kolejnego dnia o 1 raz więcej niż poprzedniego (2 stycznia 2 razy, 3 stycznia 3 razy itd., aż do końca roku). Podaj po przecinku: ile razy zagrał przez cały styczeń (31 dni) oraz ilucyfrowa jest łączna liczba hejnałów w całym roku (365 lub 366 dni; wpisz np. 4-cyfrowa).',
      type: 'text',
      accepted: ['496, 5-cyfrowa', '496,5-cyfrowa', '496 5-cyfrowa', '496, 5', '496 5'],
      placeholder: 'Wpisz liczbę i rodzaj, np.: 300, 4-cyfrowa',
      hint: 'Zamiast dodawać 31 liczb po kolei, pogrupuj pierwszą i ostatnią liczbę (1 + 31), drugą i przedostatnią (2 + 30) itd.',
      explain: 'Suma dla stycznia: <code>31 · 32 / 2 = 31 · 16 = <strong>496</strong></code>. Dla całego roku <code>365 · 366 / 2 = 66 795</code> (a dla 366 dni: <code>67 161</code>), więc w obu przypadkach jest to liczba <strong>5-cyfrowa</strong>.'
    },
    {
      id: 'rej21_17',
      stage: 'rejonowy21',
      cat: 'excel',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '17', page: 6 },
      q: '17. [Etap rejonowy 2021] Tabela przestawna w arkuszu kalkulacyjnym (zaznacz BŁĘDNĄ odpowiedź):',
      options: [
        'A. jest nazywana raportem, gdyż przedstawia dane w zbiorczej postaci.',
        'B. może być wykorzystana np. do policzenia identycznych elementów w bazie danych.',
        'C. to potoczna nazwa jednego z typów wykresu.',
        'D. wymaga odświeżania w przypadku zmiany danych, których dotyczy.'
      ],
      correct: 2,
      hint: 'Przypomnij sobie, z jakiej karty w menu Excela wstawia się tabelę przestawną i co dzieje się z nią po zmianie danych źródłowych.',
      explain: 'Tabela przestawna nie jest wykresem, lecz interaktywną tabelą raportową do grupowania, sumowania i zliczania danych (po edycji tabeli źródłowej wymaga kliknięcia <em>Odśwież</em>).'
    },
    {
      id: 'rej21_18',
      stage: 'rejonowy21',
      cat: 'app',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '18', page: 6 },
      q: '18. [Etap rejonowy 2021] Na stronie internetowej zamiast animowanego logo wyświetlił się napis zastępczy „Logo szkoły”. Która linijka HTML znajduje się w kodzie strony?',
      options: [
        'A. &lt;img src="logo.gif" alt="Logo szkoły"&gt;',
        'B. &lt;img src="logo.gif" default="Logo szkoły"&gt;',
        'C. &lt;img src="logo.gif" picture="Logo szkoły"&gt;',
        'D. &lt;img src="logo.gif" text="Logo szkoły"&gt;'
      ],
      correct: 0,
      hint: 'Poszukaj standardowego atrybutu HTML5 oznaczającego tekst alternatywny dla obrazu.',
      explain: 'Atrybut <strong>alt</strong> (tekst alternatywny) wyświetla się w miejscu grafiki, gdy plik obrazka nie może zostać wczytany, oraz jest odczytywany przez czytniki ekranu.'
    },
    {
      id: 'rej21_19',
      stage: 'rejonowy21',
      cat: 'app',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '19', page: 7 },
      q: '19. [Etap rejonowy 2021] W sekcji &lt;head&gt; strony zapisano:<pre class="code-box">&lt;head&gt;\n  &lt;meta charset="utf-8" /&gt;\n  &lt;title&gt; Konkurs &lt;/title&gt;\n  &lt;link rel="stylesheet" type="text/css" href="style.css" /&gt;\n&lt;/head&gt;</pre>Oceń prawdziwość zdań: (1) polskie litery (ą, ć, ę itd.) będą wyświetlane prawidłowo; (2) strona posiada tytuł; (3) strona wykorzystuje Cascading Style Sheets.',
      options: ['A. P, P, P', 'B. F, P, P', 'C. P, F, P', 'D. P, P, F'],
      correct: 0,
      hint: 'Przeanalizuj po kolei wszystkie trzy znaczniki w sekcji nagłówkowej: meta, title oraz link.',
      explain: 'Wszystkie trzy zdania są prawdziwe (<strong>P, P, P</strong>): UTF-8 zapewnia polskie znaki, znacznik <code>&lt;title&gt;</code> nadaje tytuł karcie przeglądarki, a <code>&lt;link rel="stylesheet"&gt;</code> dołącza arkusz stylów CSS (Cascading Style Sheets).'
    },
    {
      id: 'rej21_20',
      stage: 'rejonowy21',
      cat: 'hw',
      pts: 1,
      source: { file: 'EtapRejonowy2021.pdf', number: '20', page: 7 },
      q: '20. [Etap rejonowy 2021] W oknie Wiersza polecenia wpisano <code>ping konkurs.lasalle.gda.pl</code>. Konsola wypisała:<pre class="code-box">Badanie konkurs.lasalle.gda.pl [185.255.40.28] z 32 bajtami danych:\nOdpowiedź z 185.255.40.28: bajtów=32 czas=16ms TTL=54</pre>Podaj adres IP serwera.',
      type: 'text',
      accepted: ['185.255.40.28'],
      placeholder: 'Wpisz adres IPv4 w formacie x.x.x.x',
      hint: 'Adres IPv4 składa się z czterech liczb z zakresu 0-255 oddzielonych kropkami.',
      explain: 'Polecenie <code>ping</code> rozwiązuje nazwę domeny na adres IP i podaje go w nawiasach kwadratowych: <strong>185.255.40.28</strong>.'
    },
    {
      id: 'rej21_23',
      stage: 'rejonowy21',
      cat: 'excel',
      pts: 2,
      source: { file: 'EtapRejonowy2021.pdf', number: '23', page: 8 },
      q: '23. [Etap rejonowy 2021] W tabeli arkusza po użyciu 3-poziomowego sortowania otrzymano kolejność wierszy pokazaną poniżej. Jaka była kolejność poziomów sortowania i ich kierunek (R - rosnąco, M - malejąco)?',
      visual: {
        type: 'excel',
        cols: ['A', 'B', 'C'],
        rows: [
          { n: 1, cells: ['Uczeń', 'Klasa', 'Wynik'], header: true },
          { n: 2, cells: ['Maria', '8A', '100%'] },
          { n: 3, cells: ['Jan', '8A', '90%'] },
          { n: 4, cells: ['Adam', '8A', '80%'] },
          { n: 5, cells: ['Jan', '8B', '100%'] },
          { n: 6, cells: ['Adam', '8B', '90%'] },
          { n: 7, cells: ['Ewa', '8B', '90%'] },
          { n: 8, cells: ['Maria', '8C', '100%'] },
          { n: 9, cells: ['Ewa', '8C', '90%'] },
          { n: 10, cells: ['Jan', '8C', '90%'] }
        ],
        caption: 'Posortowana tabela A1:C10 z trzema poziomami porządkowania (Etap rejonowy III 2021, str. 8).'
      },
      options: [
        'A. 1. Uczeń - R, 2. Klasa - R, 3. Wynik - M',
        'B. 1. Klasa - R, 2. Wynik - M, 3. Uczeń - R',
        'C. 1. Klasa - R, 2. Wynik - R, 3. Uczeń - R',
        'D. 1. Wynik - M, 2. Klasa - R, 3. Uczeń - R'
      ],
      correct: 1,
      hint: 'Sprawdź, która kolumna jako główna dzieli tabelę na trzy spójne bloki od góry do dołu.',
      explain: 'Tabela jest pogrupowana najpierw po <strong>Klasie rosnąco (R)</strong>: 8A, 8B, 8C. W obrębie każdej klasy posortowano po <strong>Wyniku malejąco (M)</strong>: 100%, 90%, 80%. Gdy wyniki są równe (np. 90% w 8B i 8C), decyduje <strong>Uczeń rosnąco (R)</strong>: Adam przed Ewą, Ewa przed Janem.'
    },

    // =========================================================================
    // 2. UZUPEŁNIENIA 2022-2023 (6 zadań: rejonowy22 oraz rejonowy23)
    // =========================================================================
    {
      id: 'rej22_10',
      stage: 'rejonowy22',
      cat: 'logic',
      pts: 2,
      sourceNote: 'Etap rejonowy I 2022, zad. 10',
      q: '10. [Etap rejonowy 2022] Jasiu i Małgosia rzucają na przemian kostką do gry (zawsze zaczyna Jasiu). W każdej parze rzutów większa liczba oczek daje punkt rzucającemu, a równe liczby kończą grę. W grze o wyniku „Wygrał Jasiu” zapisano rzuty: [X] 5 4 3 2 1 2 3 4 5 6 [Y]. Jakie cyfry ukryto pod X i Y?',
      options: [
        'A. X = 5, Y = 6',
        'B. X = 6, Y = 5',
        'C. X = 6, Y = 6',
        'D. X = 4, Y = 6'
      ],
      correct: 2,
      hint: 'Podziel ciąg rzutów na kolejne pary (Jasiu, Małgosia), pamiętając że na pozycji 1., 3., 5. rzuca Jasiu.',
      explain: 'Pary środkowe dają punkty: <code>(4&gt;3) J</code>, <code>(2&gt;1) J</code>, <code>(2&lt;3) M</code>, <code>(4&lt;5) M</code>, czyli remis 2:2. Aby Jasiu wygrał w pierwszej parze <code>[X] vs 5</code>, musi wyrzucić <strong>6</strong> (3:2). Aby gra zakończyła się na ostatniej parze <code>6 vs [Y]</code>, Małgosia musi także wyrzucić <strong>6</strong>.'
    },
    {
      id: 'rej22_15',
      stage: 'rejonowy22',
      cat: 'app',
      pts: 1,
      sourceNote: 'Etap rejonowy I 2022, zad. 15',
      q: '15. [Etap rejonowy 2022] Korespondencja seryjna w programach Microsoft Word czy LibreOffice Writer (zaznacz BŁĘDNĄ odpowiedź):',
      options: [
        'A. może być stosowana przez nauczycieli do tworzenia testów z pomieszaną kolejnością zadań.',
        'B. to technika tworzenia jednobrzmiących dokumentów różniących się jedynie zawartością wybranych elementów pobieranych z zewnętrznego pliku.',
        'C. umożliwia przygotowanie większej liczby listów papierowych lub elektronicznych, np. z życzeniami świątecznymi.',
        'D. wymaga napisania dokumentu wzorcowego z tekstem oraz wstawienia do niego pól z bazy danych (listy adresatów).'
      ],
      correct: 0,
      hint: 'Przypomnij sobie, do czego służy połączenie dokumentu wzorcowego ze źródłem rekordów (listą adresatów) w Wordzie.',
      explain: 'Korespondencja seryjna podmienia pola danych (np. imię, nazwisko, adres) w tym samym dokumencie wzorcowym. Nie służy do losowego tasowania kolejności zadań w testach.'
    },
    {
      id: 'rej22_21',
      stage: 'rejonowy22',
      cat: 'algo',
      pts: 3,
      sourceNote: 'Etap rejonowy I 2022, zad. 21',
      q: '21. [Etap rejonowy 2022] W Scratchu działają dwa skrypty pokazane poniżej. Podaj po przecinku: (1) jaki bloczek dodać do skryptu II, by nogi kotka animowały się podczas ruchu; (2) ile razy z rzędu trzeba kliknąć zieloną flagę, by duszek obrócił się do góry nogami; (3) czy liczbę 15 w skrypcie I trzeba zmniejszyć czy zwiększyć, by obrót wymagał mniej kliknięć.',
      visual: {
        type: 'group',
        caption: 'Skrypt I (obrót) oraz Skrypt II (ruch) w Scratchu (Etap rejonowy I 2022, zad. 21).',
        items: [
          {
            type: 'scratch',
            ariaLabel: 'Skrypt I Scratch: kiedy kliknięto zieloną flagę, obróć w prawo o 15 stopni, zatrzymaj ten skrypt.',
            caption: 'Skrypt I',
            blocks: [
              { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
              { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [15] stopni' },
              { kind: 'cap', cat: 'control', text: 'zatrzymaj [ten skrypt ▾]' }
            ]
          },
          {
            type: 'scratch',
            ariaLabel: 'Skrypt II Scratch: kiedy klawisz spacja naciśnięty, przesuń o 10 kroków, jeżeli na brzegu odbij się, zatrzymaj ten skrypt.',
            caption: 'Skrypt II',
            blocks: [
              { kind: 'hat', cat: 'events', text: 'kiedy klawisz [spacja ▾] naciśnięty' },
              { kind: 'stack', cat: 'motion', text: 'przesuń o [10] kroków' },
              { kind: 'stack', cat: 'motion', text: 'jeżeli na brzegu, odbij się' },
              { kind: 'cap', cat: 'control', text: 'zatrzymaj [ten skrypt ▾]' }
            ]
          }
        ]
      },
      type: 'text',
      accepted: ['następny kostium, 12, zwiększyć', 'nastepny kostium, 12, zwiekszyc', 'następny kostium,12,zwiększyć', 'następny kostium 12 zwiększyć'],
      placeholder: 'np.: następny kostium, 12, zwiększyć',
      hint: 'Pełny obrót to 360 stopni, a pozycja „do góry nogami” oznacza obrót o połowę kąta pełnego.',
      explain: '(1) Ruch nóg duszka animuje bloczek <strong>następny kostium</strong>. (2) Obrót do góry nogami to 180 stopni, czyli <code>180 / 15 = <strong>12</strong></code> kliknięć. (3) Aby kliknięć było mniej, kąt obrotu w skrypcie I należy <strong>zwiększyć</strong>.'
    },
    {
      id: 'rej23_10',
      stage: 'rejonowy23',
      cat: 'algo',
      pts: 5,
      sourceNote: 'Etap rejonowy I 2023, zad. 10',
      q: '10. [Etap rejonowy 2023] Schemat blokowy wczytuje dwie liczby całkowite dodatnie x oraz y, ustawia z = x, a następnie dopóki warunek z < y jest fałszywy wykonuje z = z - y; gdy warunek z < y jest prawdziwy, wypisuje z i kończy. Podaj po przecinku wyniki z dla par (x=1, y=2), (x=4, y=4), (x=9, y=8) oraz nazwę operacji z: x/y, x div y czy x mod y.',
      visual: flowRej23_10,
      type: 'text',
      accepted: ['1, 0, 1, x mod y', '1, 0, 1, z = x mod y', '1,0,1,x mod y', '1 0 1 x mod y'],
      placeholder: 'np.: 1, 0, 1, x mod y',
      hint: 'Sprawdź krok po kroku warunek pętli: jeśli x od razu jest mniejsze od y, pętla nie odejmie ani razu.',
      explain: 'Dla (1, 2): 1 &lt; 2 od razu daje <code>z = <strong>1</strong></code>. Dla (4, 4): 4 - 4 = 0 &lt; 4 daje <code>z = <strong>0</strong></code>. Dla (9, 8): 9 - 8 = 1 &lt; 8 daje <code>z = <strong>1</strong></code>. Wielokrotne odejmowanie y wyznacza resztę z dzielenia: <strong>x mod y</strong>.'
    },
    {
      id: 'rej23_11',
      stage: 'rejonowy23',
      cat: 'algo',
      pts: 3,
      sourceNote: 'Etap rejonowy I 2023, zad. 11',
      q: '11. [Etap rejonowy 2023] Funkcja potega(a, b) dla całkowitych dodatnich a i b ma obliczać a do potęgi b w Pythonie. Podaj po przecinku brakujące elementy A, B, C:<pre class="code-box">def potega(a, b):\n    c = [A]\n    for i in range(b):\n        c = c * [B]\n    return [C]</pre>',
      type: 'text',
      accepted: ['1, a, c', '1,a,c', '1 a c'],
      placeholder: 'np.: 1, a, c',
      hint: 'W zmiennej c gromadzimy iloczyn kolejnych mnożeń, więc jej wartość początkowa musi być elementem neutralnym mnożenia.',
      explain: 'Iloczyn zaczynamy od <strong>1</strong> (A = 1), w każdej z b iteracji mnożymy c przez podstawę <strong>a</strong> (B = a), a po pętli zwracamy akumulator <strong>c</strong> (C = c).'
    },
    {
      id: 'rej23_13',
      stage: 'rejonowy23',
      cat: 'bin',
      pts: 2,
      sourceNote: 'Etap rejonowy I 2023, zad. 13',
      q: '13. [Etap rejonowy 2023] Wskaż parę zawierającą NAJMNIEJSZĄ liczbę z lewej kolumny (1111₂; 23₁₀; =4^5 w arkuszu; liczba bitów w bajcie) oraz NAJWIĘKSZĄ liczbę z prawej kolumny (111₁₀; suma cyfr od 1 do 9; 123%45 w Python/C++; dowolna liczba 6-cyfrowa w systemie dwójkowym).',
      options: [
        'A. Najmniejsza: 1111₂ (15), Największa: 111₁₀',
        'B. Najmniejsza: liczba bitów w bajcie (8), Największa: 111₁₀',
        'C. Najmniejsza: liczba bitów w bajcie (8), Największa: dowolna liczba 6-cyfrowa binarnie',
        'D. Najmniejsza: 23₁₀, Największa: suma cyfr od 1 do 9 (45)'
      ],
      correct: 1,
      hint: 'Przelicz wszystkie wyrażenia w obu kolumnach na zwykłe liczby dziesiętne (pamiętając, że 1 bajt = 8 bitów oraz maks. 6-bitowa to 111111₂).',
      explain: 'Lewa kolumna: <code>1111₂ = 15</code>, <code>23₁₀ = 23</code>, <code>4^5 = 1024</code>, liczba bitów w bajcie = <strong>8 (najmniejsza)</strong>. Prawa kolumna: <strong>111₁₀ (największa)</strong>, suma 1..9 = 45, <code>123 % 45 = 33</code>, maksymalna 6-bitowa liczba <code>111111₂ = 63</code>.'
    },

    // =========================================================================
    // 3. ROZSZERZENIE · ŚLĄSK II ST. 2025-2027 (18 zadań WOM Rybnik)
    // =========================================================================
    {
      id: 'ark_slask26_27_1',
      stage: 'slask26_27',
      cat: 'bin',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 1, str. 2',
      q: '1. [Śląsk II st. 26/27] Który zapis szesnastkowy przedstawia tę samą liczbę co zapis binarny <code>10110110₂</code>?',
      options: ['A. A6', 'B. B6', 'C. B3', 'D. D6'],
      correct: 1,
      hint: 'Podziel zapis ośmiobitowy na dwie grupy po cztery bity, zaczynając od prawej strony.',
      explain: 'Dzielimy <code>10110110₂</code> na dwie czwórki bitów: <code>1011₂ = 8 + 2 + 1 = 11 = B₁₆</code> oraz <code>0110₂ = 4 + 2 = 6₁₆</code>. Zatem zapis szesnastkowy to <strong>B6</strong>.'
    },
    {
      id: 'ark_slask26_27_2',
      stage: 'slask26_27',
      cat: 'bin',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 2, str. 2',
      q: '2. [Śląsk II st. 26/27] Zapisz w systemie dwójkowym liczbę o 1 większą od liczby <code>10111₂</code> (bez oznaczenia podstawy na końcu, same cyfry 0 i 1).',
      type: 'text',
      accepted: ['11000', '11000₂'],
      placeholder: 'Wpisz same cyfry 0 i 1',
      hint: 'Przelicz najpierw liczbę 10111₂ na system dziesiętny, dodając wagi 16, 8, 4, 2 i 1 dla jedynek.',
      explain: '<code>10111₂ = 16 + 4 + 2 + 1 = 23</code>. Liczba o 1 większa to <code>24 = 16 + 8 = <strong>11000₂</strong></code>.'
    },
    {
      id: 'ark_slask26_27_3',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 3, str. 2',
      q: '3. [Śląsk II st. 26/27] Co oznacza blok w kształcie równoległoboku w schemacie blokowym algorytmu?',
      options: [
        'A. Wykonanie operacji matematycznej',
        'B. Wykonanie operacji ręcznej przez człowieka',
        'C. Wprowadzenie danych lub wyprowadzenie wyników',
        'D. Podjęcie decyzji lub sprawdzenie warunku'
      ],
      correct: 2,
      hint: 'Odróżnij kształt służący do obliczeń (prostokąt) oraz do sprawdzania warunku (romb) od bloku komunikacji z użytkownikiem.',
      explain: 'W standardowych schematach blokowych <strong>równoległobok</strong> oznacza operacje wejścia/wyjścia (wprowadzenie danych lub wyprowadzenie wyników). Prostokąt oznacza obliczenia, a romb warunek.'
    },
    {
      id: 'ark_slask26_27_4',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 2,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 4, str. 2',
      q: '4. [Śląsk II st. 26/27] Wykonaj działanie zgodnie z poniższym algorytmem dla danych wejściowych <code>liczba = 13</code>. Wypisz po przecinku wartości zmiennej <code>liczba</code> po każdym z 3 powtórzeń pętli:<pre class="code-box">Powtórz 3 razy:\n  Jeżeli liczba jest parzysta, to:\n    podziel ją przez 2\n  W przeciwnym razie:\n    zwiększ ją o 1</pre>',
      visual: flowSlask4,
      type: 'text',
      accepted: ['14,7,8', '14, 7, 8', '14 7 8'],
      placeholder: 'Wpisz 3 liczby po przecinku, np.: 14, 7, 8',
      hint: 'W każdym kolejnym przejściu pętli sprawdzaj parzystość aktualnej wartości liczby, a nie liczby początkowej.',
      explain: 'Krok 1: 13 jest nieparzysta daje <code>14</code>. Krok 2: 14 jest parzysta daje <code>7</code>. Krok 3: 7 jest nieparzysta daje <code>8</code>. Kolejne wartości po powtórzeniach to <strong>14, 7, 8</strong>.'
    },
    {
      id: 'ark_slask26_27_5',
      stage: 'slask26_27',
      cat: 'hw',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 5, str. 2',
      q: '5. [Śląsk II st. 26/27] Który z poniższych zapisów jest poprawnym adresem IPv4?',
      options: [
        'A. 192.168.1.300',
        'B. 10.0.0.256',
        'C. 172.16.254.1',
        'D. 192.168.1.1.5'
      ],
      correct: 2,
      hint: 'Policz, z ilu liczb oddzielonych kropkami składa się klasyczny adres IPv4.',
      explain: 'Poprawny adres IPv4 składa się z <strong>czterech</strong> oktetów o wartościach od <code>0</code> do <code>255</code>. Liczby <code>300</code> i <code>256</code> przekraczają zakres bajtu, a zapis <code>192.168.1.1.5</code> ma pięć pól.'
    },
    {
      id: 'ark_slask26_27_6',
      stage: 'slask26_27',
      cat: 'bin',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 6, str. 3',
      q: '6. [Śląsk II st. 26/27] Ile różnych znaków można zakodować za pomocą standardowego kodu ASCII (7-bitowego)?',
      options: ['A. 64', 'B. 128', 'C. 256', 'D. 512'],
      correct: 1,
      hint: 'Każdy pojedynczy bit może przyjąć dwie różne wartości: 0 albo 1.',
      explain: 'W kodzie 7-bitowym można zapisać <code>2⁷ = 128</code> różnych kombinacji zer i jedynek, czyli <strong>128</strong> znaków (numery od 0 do 127).'
    },
    {
      id: 'ark_slask26_27_7',
      stage: 'slask26_27',
      cat: 'hw',
      pts: 3,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 7, str. 3',
      q: '7. [Śląsk II st. 26/27] Oceń prawdziwość trzech zdań o sieciach komputerowych i wskaż poprawny zestaw:<br>1) Przełącznik (switch) przesyła ramki danych do portu, do którego jest podłączone urządzenie docelowe na podstawie jego adresu MAC.<br>2) W topologii gwiazdy uszkodzenie pojedynczego przewodu łączącego komputer z urządzeniem centralnym powoduje, że przestają działać wszystkie komputery w sieci.<br>3) W pracowni z sześcioma komputerami połączonymi w topologii magistrali wyłączenie zasilania komputera znajdującego się pośrodku magistrali uniemożliwia komunikację między komputerami na jej końcach.',
      options: [
        'A. Prawda; Fałsz; Fałsz',
        'B. Prawda; Prawda; Fałsz',
        'C. Fałsz; Fałsz; Prawda',
        'D. Prawda; Fałsz; Prawda'
      ],
      correct: 0,
      hint: 'Przełącznik (switch) pracuje w warstwie łącza danych i kieruje ramki, kojarząc porty z fizycznymi adresami kart sieciowych.',
      explain: 'Zdanie 1 jest <strong>prawdziwe</strong> (switch kojarzy adresy MAC z portami). Zdanie 2 jest <strong>fałszywe</strong> (awaria jednego ramienia w gwieździe odcina tylko ten komputer). Zdanie 3 jest <strong>fałszywe</strong> (komputery są wpięte równolegle do wspólnej magistrali, więc wyłączenie jednego nie przerywa przewodu).'
    },
    {
      id: 'ark_slask26_27_9',
      stage: 'slask26_27',
      cat: 'app',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 9, str. 3',
      q: '9. [Śląsk II st. 26/27] Podaj nazwę atrybutu znacznika <code>&lt;img&gt;</code>, w którym zapisuje się opis obrazu odczytywany przez czytniki ekranu.',
      type: 'text',
      accepted: ['alt'],
      placeholder: 'Wpisz 3-literową nazwę atrybutu',
      hint: 'Ten trzyliterowy atrybut jest skrótem od angielskiego słowa oznaczającego tekst alternatywny.',
      explain: 'Atrybut <strong>alt</strong> przechowuje tekst alternatywny opisu obrazu, wykorzystywany przez czytniki ekranu oraz wyświetlany wtedy, gdy obrazek się nie załaduje.'
    },
    {
      id: 'ark_slask26_27_10',
      stage: 'slask26_27',
      cat: 'app',
      pts: 3,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 10, str. 4',
      q: '10. [Śląsk II st. 26/27] Dopasuj oznaczenia warunków licencji Creative Commons (A: <code>BY</code>, B: <code>NC</code>, C: <code>SA</code>) do ich znaczeń:<br>1. Wymóg zachowania warunków na tej samej licencji w utworach zależnych<br>2. Obowiązek podania autorstwa oryginalnego twórcy<br>3. Zakaz wykorzystywania utworu do celów zarobkowych/komercyjnych<br>4. Zakaz tworzenia utworów zależnych, np. przeróbek',
      options: [
        'A. A-2; B-3; C-1',
        'B. A-2; B-4; C-1',
        'C. A-1; B-3; C-2',
        'D. A-3; B-2; C-4'
      ],
      correct: 0,
      hint: 'Rozwiń angielskie skróty: BY oznacza przez kogo utwór powstał, NC to NonCommercial, a SA to ShareAlike.',
      explain: '<code>BY</code> (Uznanie autorstwa) = 2, <code>NC</code> (Użycie niekomercyjne) = 3, <code>SA</code> (Na tych samych warunkach) = 1. Opis nr 4 dotyczy warunku <code>ND</code> (Bez utworów zależnych).'
    },
    {
      id: 'ark_slask26_27_11',
      stage: 'slask26_27',
      cat: 'app',
      pts: 3,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 11, str. 4',
      q: '11. [Śląsk II st. 26/27] Oceń prawdziwość zdań o licencjach oprogramowania:<br>1) Oprogramowanie oznaczone jako freeware jest bezpłatne, lecz jego kod źródłowy może pozostać zamknięty.<br>2) Licencja open source zabrania sprzedaży programów, które są na niej udostępniane.<br>3) Oprogramowanie shareware można użytkować przez ograniczony czas lub z ograniczoną funkcjonalnością bez opłat.',
      options: [
        'A. Prawda; Fałsz; Prawda',
        'B. Prawda; Prawda; Prawda',
        'C. Fałsz; Fałsz; Prawda',
        'D. Prawda; Fałsz; Fałsz'
      ],
      correct: 0,
      hint: 'Rozdziel cenę programu od dostępu do jego kodu źródłowego: darmowy program nie musi być otwartoźródłowy.',
      explain: 'Freeware jest bezpłatne, ale autor nie musi udostępniać kodu (<strong>Prawda</strong>). Open source wymaga dostępu do kodu źródłowego, lecz nie zakazuje sprzedaży kopii lub usług (<strong>Fałsz</strong>). Shareware udostępnia się za darmo na próbę z limitem czasu lub funkcji (<strong>Prawda</strong>).'
    },
    {
      id: 'ark_slask26_27_19',
      stage: 'slask26_27',
      cat: 'excel',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 19, str. 6',
      q: '19. [Śląsk II st. 26/27] Formułę <code>=B2*$E$1</code> skopiowano z wiersza 2 (komórka C2) do wiersza 3 (komórka C3). Jaką postać przyjmie w C3?',
      visual: {
        type: 'excel',
        cols: ['A', 'B', 'C', 'D', 'E'],
        rows: [
          { n: 1, cells: ['Produkt', 'Liczba', 'Wartość', 'Stawka:', '5'] , header: true },
          { n: 2, cells: ['Zeszyt', '4', '=B2*$E$1', '', ''] },
          { n: 3, cells: ['Ołówek', '6', '?', '', ''] }
        ],
        activeCell: 'C2',
        formula: '=B2*$E$1',
        highlight: ['C3', 'E1'],
        caption: 'Kopiowanie formuły =B2*$E$1 z wiersza 2 do wiersza 3 (Śląsk II st. 2026/2027, zad. 19).'
      },
      options: [
        'A. =$B$2*E1',
        'B. =B2*$E$2',
        'C. =B3*$E$1',
        'D. =B3*$E$2'
      ],
      correct: 2,
      hint: 'Zwróć uwagę na znak dolara $, który blokuje zmianę symbolu bezpośrednio po nim następującego podczas kopiowania.',
      explain: 'Przy kopiowaniu z wiersza 2 do 3 adres względny <code>B2</code> zmienia się na <code>B3</code>, natomiast adres bezwzględny <code>$E$1</code> pozostaje bez zmian: <strong><code>=B3*$E$1</code></strong>.'
    },
    {
      id: 'ark_slask26_27_26',
      stage: 'slask26_27',
      cat: 'hw',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 26, str. 8',
      q: '26. [Śląsk II st. 26/27] Które zapytanie w wyszukiwarce Google zawiera błędnie zapisany operator?',
      options: [
        'A. site:szkola.edu.pl filetype:pdf regulamin',
        'B. site:edu.pl filetype:pdf konkurs',
        'C. site:szkola.edu.pl filetype:*.pdf regulamin',
        'D. site:men.gov.pl filetype:docx statut'
      ],
      correct: 2,
      hint: 'Przyjrzyj się zapisowi po dwukropku przy operatorze określającym typ pliku w każdym z wariantów.',
      explain: 'Poprawna składnia operatora w wyszukiwarce Google to <code>filetype:pdf</code> (bez <code>*.</code> przed nazwą rozszerzenia). Zapis <code>filetype:*.pdf</code> jest błędny.'
    },
    {
      id: 'ark_slask26_27_27',
      stage: 'slask26_27',
      cat: 'hw',
      pts: 2,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 27, str. 8',
      q: '27. [Śląsk II st. 26/27] Duży model językowy (ChatGPT) podał Ci odpowiedź do referatu oraz tytuł artykułu, którego nie możesz znaleźć w Internecie. Który zestaw działań należy podjąć przed wykorzystaniem tej informacji?',
      options: [
        'A. Sprawdzić istnienie artykułu w wiarygodnym źródle, porównać treść z innymi wiarygodnymi źródłami i nie cytować jej, jeśli nie uda się jej potwierdzić',
        'B. Poprosić ten sam model o potwierdzenie, zadać pytanie ponownie i uznać tytuł za prawdziwy, jeśli się powtórzy',
        'C. Sprawdzić tytuł w katalogu biblioteki, ale zacytować go także wtedy, gdy model powtórzył go dwukrotnie',
        'D. Zaufać odpowiedzi modelu i użyć artykułu bez weryfikacji, skoro styl wypowiedzi jest spójny'
      ],
      correct: 0,
      hint: 'Modele językowe potrafią generować bardzo przekonująco brzmiące, lecz nieistniejące tytuły (tzw. halucynacje), nawet gdy zadasz im to samo pytanie kilka razy.',
      explain: 'Wobec ryzyka halucynacji LLM należy zweryfikować istnienie źródła w niezależnych, wiarygodnych katalogach lub czasopismach, porównać treść z innymi źródłami i <strong>nie cytować</strong> niepotwierdzonej pozycji. Powtarzanie pytania temu samemu modelowi nie dowodzi prawdy.'
    },
    {
      id: 'ark_slask26_27_28',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 1,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 28, str. 9',
      q: '28. [Śląsk II st. 26/27] Duszek w programie Scratch zaczyna na pustej scenie w punkcie (x: 0, y: 0) z kierunkiem 90 (w prawo) i wykonuje skrypt poniżej. Jaka figura powstanie i w którym jej punkcie skończy duszek?',
      visual: {
        type: 'scratch',
        ariaLabel: 'Skrypt Scratch: kiedy kliknięto zieloną flagę, przyłóż pisak, powtórz 5 razy: przesuń o 100 kroków i obróć w lewo o 72 stopnie.',
        caption: 'Skrypt Scratch z obrotem w lewo o 72 stopnie (Śląsk II st. 2026/2027, zad. 28).',
        blocks: [
          { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
          { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
          { kind: 'c-start', cat: 'control', text: 'powtórz [5] razy' },
          { kind: 'stack', cat: 'motion', text: 'przesuń o [100] kroków' },
          { kind: 'stack', cat: 'motion', text: 'obróć ↺ o [72] stopni' },
          { kind: 'c-end', cat: 'control' }
        ]
      },
      options: [
        'A. Pięciokąt foremny narysowany powyżej linii startu (płaska podstawa u dołu), duszek w lewym dolnym wierzchołku',
        'B. Pięciokąt foremny narysowany poniżej linii startu (płaska krawędź u góry), duszek w lewym górnym wierzchołku',
        'C. Pięciokąt foremny narysowany poniżej linii startu, duszek w prawym górnym wierzchołku',
        'D. Gwiazda pięcioramienna o środku w punkcie (0, 0)'
      ],
      correct: 0,
      hint: 'Pierwszy ruch z kierunku 90 prowadzi poziomo w prawo, a następnie obrót przeciwny do ruchu wskazówek zegara (w lewo) kieruje duszka skośnie w górę.',
      explain: 'Pierwszy bok prowadzi od (0, 0) w prawo do (100, 0). Obrót w lewo o 72° zmienia kierunek z 90° na 18° (w górę i w prawo), więc pozostałe wierzchołki leżą powyżej podstawy, a po 5 bokach duszek wraca do lewego dolnego wierzchołka (0, 0).'
    },
    {
      id: 'ark_slask26_27_32',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 2,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 32, str. 10',
      q: '32. [Śląsk II st. 26/27] Poniższy program w Pythonie ma policzyć, ile liczb parzystych znajduje się na liście, ale wyświetla błędny wynik. Wskaż numer błędnej linii oraz poprawną instrukcję (np. <code>6; ile += 1</code>):<pre class="code-box">1  liczby = [3, 4, 6, 9]\n2  ile = 0\n3\n4  for x in liczby:\n5      if x % 2 == 0:\n6          ile = 1\n7\n8  print(ile)</pre>',
      type: 'text',
      accepted: ['6; ile += 1', '6; ile = ile + 1', '6; ile = 1 + ile', '6, ile += 1', '6, ile = ile + 1'],
      placeholder: 'np.: 6; ile += 1',
      hint: 'Prześledź wartość zmiennej ile, gdy pętla trafia na drugą liczbę parzystą na liście (6) zamiast na pierwszą (4).',
      explain: 'Błąd znajduje się w linii <strong>6</strong>: instrukcja <code>ile = 1</code> za każdym razem ustawia licznik na 1, zamiast go powiększać. Poprawna postać to <strong><code>ile += 1</code></strong> (lub <code>ile = ile + 1</code>).'
    },
    {
      id: 'ark_slask26_27_33',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 3,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 33, str. 11',
      q: '33. [Śląsk II st. 26/27] Dla liczb <code>a = 84</code> i <code>b = 36</code> oblicz kolejno (wpisz trzy liczby po przecinku): (1) liczbę odejmowań w algorytmie Euklidesa z odejmowaniem (Dopóki a != b), (2) liczbę dzieleń w algorytmie Euklidesa z resztą (Dopóki b != 0), (3) wartość NWD(84, 36).',
      type: 'text',
      accepted: ['4, 2, 12', '4,2,12', '4 2 12'],
      placeholder: 'Wpisz 3 liczby po przecinku, np.: 4, 2, 12',
      hint: 'W wersji z odejmowaniem od większej liczby odejmuj mniejszą krok po kroku, aż obie zmienne staną się równe.',
      explain: 'Wersja z odejmowaniem: <code>(84, 36) -&gt; (48, 36) -&gt; (12, 36) -&gt; (12, 24) -&gt; (12, 12)</code>, czyli <strong>4</strong> odejmowania. Wersja z resztą: <code>84 mod 36 = 12</code> (para <code>(36, 12)</code>), <code>36 mod 12 = 0</code> (para <code>(12, 0)</code>), czyli <strong>2</strong> dzielenia. Wynik <code>NWD(84, 36) = <strong>12</strong></code>.'
    },
    {
      id: 'ark_slask26_27_34',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 2,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 34, str. 12',
      q: '34. [Śląsk II st. 26/27] Masz tablicę <code>7, 4, 9, 1, 3</code>. Tablicę sortujemy rosnąco metodą przez wybieranie. W każdym kroku najmniejszy element nieposortowanej części tablicy zamienia się z pierwszym elementem tej części. Jak wygląda tablica po drugim kroku?',
      options: [
        'A. 1, 3, 4, 7, 9',
        'B. 1, 4, 9, 7, 3',
        'C. 1, 3, 9, 7, 4',
        'D. 4, 7, 1, 3, 9'
      ],
      correct: 2,
      hint: 'W pierwszym kroku szukasz minimum w całej pięcioelementowej tablicy i zamieniasz je miejscami z elementem na pierwszej pozycji.',
      explain: 'Start: <code>7, 4, 9, 1, 3</code>. Krok 1: najmniejsza jest 1, zamiana z 7 daje <code>1, 4, 9, 7, 3</code>. Krok 2: wśród <code>4, 9, 7, 3</code> najmniejsza jest 3, zamiana z 4 daje <strong><code>1, 3, 9, 7, 4</code></strong>.'
    },
    {
      id: 'ark_slask26_27_35',
      stage: 'slask26_27',
      cat: 'algo',
      pts: 2,
      sourceNote: 'WOM Rybnik II st. (2026/2027), zad. 35, str. 12',
      q: '35. [Śląsk II st. 26/27] Dana jest uporządkowana rosnąco tablica 15 liczb (indeksy od 1 do 15): <code>3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55, 59</code>. Metodą wyszukiwania binarnego szukamy liczby <code>43</code>, zaczynając od <code>lewy = 1, prawy = 15</code>, wybierając środek <code>(lewy + prawy) div 2</code> i zwężając przedział o 1 poza środek. Wypisz po przecinku kolejno wszystkie elementy tablicy, z którymi porównano liczbę 43.',
      type: 'text',
      accepted: ['31, 47, 39, 43', '31,47,39,43', '31 47 39 43'],
      placeholder: 'Wpisz liczby po przecinku, np.: 31, 47, 39, 43',
      hint: 'W pierwszym kroku środek przedziału 1..15 wypada na indeksie 8 (ósmej liczbie w tablicy), a po porównaniu z 43 odrzucasz pierwszą ósemkę elementów.',
      explain: '1) <code>1..15</code>, środek 8 daje <code>31 &lt; 43</code> (<code>lewy=9</code>). 2) <code>9..15</code>, środek 12 daje <code>47 &gt; 43</code> (<code>prawy=11</code>). 3) <code>9..11</code>, środek 10 daje <code>39 &lt; 43</code> (<code>lewy=11</code>). 4) <code>11..11</code>, środek 11 daje <code>43 == 43</code> (koniec). Sekwencja porównań: <strong>31, 47, 39, 43</strong>.'
    },

    // --- UZUPEŁNIENIA POMORSKIE 2020-2026 (125 ĆWICZEŃ) ---
    {
      "id": "rej20_1",
      "stage": "rejonowy20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "1",
        "page": 2
      },
      "q": "1. [Etap rejonowy I 2020] Adres komórki w arkuszu kalkulacyjnym, który może ulec zmianie podczas wypełniania go, np. w dół i w prawo, to tak zwany adres:",
      "options": [
        "A. bezwzględny.",
        "B. mieszany.",
        "C. względny.",
        "D. zmienny."
      ],
      "correct": 2,
      "hint": "Taki adres nie zawiera znaku $ i dopasowuje numer wiersza lub kolumny podczas kopiowania formuły.",
      "explain": "Adres <strong>względny</strong> (np. <code>A1</code>) zmienia się automatycznie względem położenia docelowej komórki podczas kopiowania lub przeciągania uchwytu wypełniania."
    },
    {
      "id": "rej20_2",
      "stage": "rejonowy20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "2",
        "page": 2
      },
      "q": "2. [Etap rejonowy I 2020] Przykładem adresu względnego, o którym mowa w zadaniu 1, jest:",
      "options": [
        "A. A1",
        "B. $A1",
        "C. A$1",
        "D. $A$1"
      ],
      "correct": 0,
      "hint": "Znak dolara <code>$</code> blokuje kolumnę lub wiersz, tworząc adres mieszany albo bezwzględny.",
      "explain": "Zapis <strong>A1</strong> bez żadnego znaku <code>$</code> jest adresem względnym. Zapisy <code>$A1</code> i <code>A$1</code> to adresy mieszane, a <code>$A$1</code> jest adresem bezwzględnym."
    },
    {
      "id": "rej20_3",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "3",
        "page": 2
      },
      "q": "3. [Etap rejonowy I 2020] Naciśnięcie klawisza &lt;Insert&gt; w edytorze tekstów WordPad:",
      "options": [
        "A. nie wywołuje żadnego skutku.",
        "B. pozwala wstawić znak specjalny do tekstu, którego nie ma na klawiaturze, np. ©.",
        "C. umożliwia dołączenie grafiki z innego pliku.",
        "D. zmienia tryb pracy klawiatury z \"wstawianie\" na \"nadpisywanie\" lub odwrotnie."
      ],
      "correct": 3,
      "hint": "Klawisz Insert w klasycznych edytorach decyduje o tym, czy nowy znak rozsuwa istniejący tekst, czy zastępuje znak stojący za kursorem.",
      "explain": "Klawisz <strong>Insert</strong> przełącza edytor między trybem wstawiania (INS) a trybem nadpisywania istniejących znaków (OVR)."
    },
    {
      "id": "rej20_4",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "4",
        "page": 2
      },
      "q": "4. [Etap rejonowy I 2020] Otwarcie pliku spowodowało automatyczne rozpoczęcie wyświetlania się prezentacji na pełnym ekranie, bez uruchamiania trybu edycji w programie Microsoft PowerPoint, ponieważ prezentacja została zapisana jako:",
      "options": [
        "A. dodatek.",
        "B. pokaz.",
        "C. prezentacja.",
        "D. szablon."
      ],
      "correct": 1,
      "hint": "Chodzi o format <code>.ppsx</code> (PowerPoint Show), który po dwukrotnym kliknięciu od razu włącza wyświetlanie slajdów.",
      "explain": "Zapisanie pliku jako <strong>pokaz</strong> programu PowerPoint (<code>*.ppsx</code> / <code>*.pps</code>) powoduje bezpośrednie uruchomienie pokazu slajdów po otwarciu pliku."
    },
    {
      "id": "rej20_5",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "5",
        "page": 2
      },
      "q": "5. [Etap rejonowy I 2020] W drukarkach 3D w procesie druku w technologii FDM (ang. Fused Deposition Modelling) stosuje się:",
      "options": [
        "A. atrament.",
        "B. filament.",
        "C. toner.",
        "D. tusz."
      ],
      "correct": 1,
      "hint": "Technologia FDM topi i nakłada warstwami termoplastyczne tworzywo sztuczne nawinięte na szpulę.",
      "explain": "Drukarki 3D pracujące w technologii FDM wytłaczają przez rozgrzaną dyszę plastikową żyłkę nazywaną <strong>filamentem</strong> (np. PLA lub ABS)."
    },
    {
      "id": "rej20_6",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "6",
        "page": 2
      },
      "q": "6. [Etap rejonowy I 2020] Wybierz właściwą kolejność liter odpowiadających czterem brakującym frazom w zdaniu (nie zwracaj uwagi na poprawność gramatyczną):<br><em>Internet: [1] polega na prowadzeniu przez [2] [3] generowanych przez [4].</em><br>Dostępne frazy: A. transmisja światłowodowa, B. laserowe źródło światła, C. promienie optyczne, D. włókno szklane.",
      "options": [
        "A. A, D, C, B",
        "B. A, C, D, B",
        "C. D, A, C, B",
        "D. B, D, C, A"
      ],
      "correct": 0,
      "hint": "Określ kolejno: nazwę technologii na początku, medium przewodzące po \"przez\", to co jest prowadzone oraz urządzenie wytwarzające impulsy.",
      "explain": "Poprawna kolejność to <strong>A, D, C, B</strong>: transmisja światłowodowa polega na prowadzeniu przez włókno szklane promieni optycznych generowanych przez laserowe źródło światła."
    },
    {
      "id": "rej20_7",
      "stage": "rejonowy20",
      "cat": "bin",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "7",
        "page": 2
      },
      "q": "7. [Etap rejonowy I 2020] Nieparzysta 3-cyfrowa liczba w systemie dziesiętnym została zapisana na ośmiu bitach w systemie dwójkowym: <code>[X] 0 1 0 1 0 1 [Y]</code>. Podaj po przecinku dwie brakujące cyfry: pierwszą X i ostatnią Y.",
      "type": "text",
      "accepted": [
        "1, 1",
        "1,1",
        "1 1",
        "10101011"
      ],
      "placeholder": "Wpisz dwie cyfry po przecinku (pierwsza, ostatnia)",
      "hint": "Liczba 3-cyfrowa w systemie dziesiętnym musi wynosić co najmniej 100, a liczba nieparzysta ma jedynkę na pozycji o wadze 1.",
      "explain": "Ostatnia cyfra musi wynosić <strong>1</strong> (liczba nieparzysta). Gdyby pierwsza cyfra wynosiła 0, otrzymalibyśmy <code>00101011₂ = 43₁₀</code> (liczba 2-cyfrowa). Z jedynką na początku mamy <code>10101011₂ = 128 + 32 + 8 + 2 + 1 = 171₁₀</code>. Zatem <strong>X = 1, Y = 1</strong>."
    },
    {
      "id": "rej20_8",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "8",
        "page": 3
      },
      "q": "8. [Etap rejonowy I 2020] W wyniku działania skryptu napisanego w Scratchu została narysowana pięcioramienna gwiazda pokazana obok. Jaką liczbę stopni obrotu zasłonięto znakiem zapytania?",
      "visual": {
        "type": "group",
        "caption": "Skrypt Scratch z ukrytym kątem obrotu oraz narysowana pięcioramienna gwiazda (Etap rejonowy I 2020, zad. 8).",
        "items": [
          {
            "type": "scratch",
            "ariaLabel": "Skrypt Scratch: kiedy kliknięto zieloną flagę, przyłóż pisak, powtarzaj 5 razy: przesuń o 200 kroków, obróć w prawo o ? stopni, ukryj, zatrzymaj wszystko.",
            "caption": "Skrypt rysujący z ukrytą liczbą stopni.",
            "blocks": [
              {
                "kind": "hat",
                "cat": "events",
                "text": "kiedy kliknięto ⚑"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "Przyłóż pisak"
              },
              {
                "kind": "c-start",
                "cat": "control",
                "text": "powtarzaj [5]"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "przesuń o [200] kroków"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "obróć ↻ o [?] stopni"
              },
              {
                "kind": "c-end",
                "cat": "control"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "ukryj"
              },
              {
                "kind": "cap",
                "cat": "control",
                "text": "zatrzymaj [wszystko ▾]"
              }
            ]
          },
          {
            "type": "svg",
            "viewBox": "0 0 220 220",
            "ariaLabel": "Pięcioramienna gwiazda narysowana przez duszka Scratch za pomocą pięciu odcinków tej samej długości.",
            "caption": "Figura narysowana przez skrypt z zadania 8 (Etap rejonowy I 2020, str. 3).",
            "body": "<polygon points=\"110.0,22.0 161.7,181.2 26.3,82.8 193.7,82.8 58.3,181.2\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>"
          }
        ]
      },
      "options": [
        "A. 36",
        "B. 72",
        "C. 144",
        "D. 288"
      ],
      "correct": 2,
      "hint": "Przy rysowaniu pięciokąta foremnego duszek wykonuje łącznie jeden pełny obrót (360°), natomiast w pięcioramiennej gwieździe wykonuje dwa pełne obroty (720°).",
      "explain": "Aby po 5 bokach wrócić do punktu wyjścia i narysować gwiazdę pięcioramienną, duszek obraca się łącznie o <code>2 · 360° = 720°</code>, czyli w każdym kroku o <code>720° / 5 = <strong>144°</strong></code> (obrót o 72° dałby pięciokąt foremny)."
    },
    {
      "id": "rej20_9",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "9",
        "page": 3
      },
      "q": "9. [Etap rejonowy I 2020] Bajtek umie napisać pętlę wypisującą nieparzyste liczby jednocyfrowe: <code>for i in range(1, 10, 2): print(i)</code> (w C++: <code>for (int i=1; i&lt;10; i=i+2)</code>). Która pętla wypisze wszystkie <strong>parzyste liczby dwucyfrowe</strong> (od 10 do 98)?",
      "options": [
        "A. for i in range(2, 101, 2): print(i)",
        "B. for i in range(2, 100, 2): print(i)",
        "C. for i in range(10, 101, 2): print(i)",
        "D. for i in range(10, 100, 2): print(i)"
      ],
      "correct": 3,
      "hint": "Najmniejsza parzysta liczba dwucyfrowa to 10, a największa to 98 (liczba 100 ma już trzy cyfry i nie powinna zostać wypisana).",
      "explain": "Zakres musi zaczynać się od <strong>10</strong> (pierwsza liczba dwucyfrowa) i kończyć przed <strong>100</strong> (bo 100 jest trzycyfrowe). W Pythonie <code>range(10, 100, 2)</code> generuje <code>10, 12, ..., 98</code> (odpowiednik <code>for (int i=10; i&lt;100; i=i+2)</code> w C++)."
    },
    {
      "id": "rej20_10",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "10",
        "page": 3
      },
      "q": "10. [Etap rejonowy I 2020] Dany jest algorytm w postaci listy kroków:<br>I. Jeśli x = 1 wypisz NIE i zakończ algorytm.<br>II. Jeśli x = 2 wypisz TAK i zakończ algorytm.<br>III. Niech i będzie równe 2.<br>IV. Jeśli x mod i = 0 wypisz NIE i zakończ algorytm.<br>V. Zwiększ i o 1.<br>VI. Jeśli i = x wypisz TAK i zakończ algorytm.<br>VII. Wróć do punktu IV.<br>Jakie słowa wypisze algorytm kolejno dla x = 2, 3, 4, 5?",
      "options": [
        "A. TAK, TAK, NIE, TAK",
        "B. TAK, NIE, TAK, NIE",
        "C. NIE, TAK, NIE, TAK",
        "D. TAK, TAK, TAK, NIE"
      ],
      "correct": 0,
      "hint": "Sprawdź, co sprawdza ten algorytm: dla kolejnych dzielników i od 2 do x-1 bada resztę z dzielenia x przez i.",
      "explain": "Algorytm sprawdza, czy liczba <code>x</code> jest liczbą pierwszą. Dla <code>2</code> wypisuje <strong>TAK</strong> (krok II), dla <code>3</code>: <code>3 mod 2 != 0</code> → <strong>TAK</strong>, dla <code>4</code>: <code>4 mod 2 == 0</code> → <strong>NIE</strong>, dla <code>5</code> brak dzielników wśród 2, 3, 4 → <strong>TAK</strong>."
    },
    {
      "id": "rej20_11",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "11",
        "page": 4
      },
      "q": "11. [Etap rejonowy I 2020] Myszka może być podłączona do komputera za pomocą:",
      "options": [
        "A. wyłącznie Bluetooth.",
        "B. zarówno Bluetooth, jak i USB.",
        "C. wyłącznie USB.",
        "D. żadnego z tych interfejsów."
      ],
      "correct": 1,
      "hint": "Pomyśl zarówno o myszkach przewodowych z typową wtyczką komputerową, jak i o myszkach bezprzewodowych używanych np. z laptopami.",
      "explain": "Współczesne myszy komputerowe podłącza się przewodowo (lub przez odbiornik radiowy) do portu <strong>USB</strong> albo bezprzewodowo za pomocą technologii <strong>Bluetooth</strong>."
    },
    {
      "id": "rej20_12",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "12",
        "page": 4
      },
      "q": "12. [Etap rejonowy I 2020] Pogrupuj cztery kategorie programów biurowych z ich odpowiednikami w pakietach Microsoft Office oraz Open/LibreOffice. Który zestaw wszystkich czterech przyporządkowań jest całkowicie poprawny?",
      "options": [
        "A. edytor tekstów (Word, Writer) | arkusz kalkulacyjny (Excel, Calc) | grafika prezentacyjna (PowerPoint, Impress) | baza danych (Access, Base)",
        "B. edytor tekstów (Word, Impress) | arkusz kalkulacyjny (Excel, Base) | grafika prezentacyjna (PowerPoint, Writer) | baza danych (Access, Calc)",
        "C. edytor tekstów (Word, Calc) | arkusz kalkulacyjny (Excel, Writer) | grafika prezentacyjna (PowerPoint, Impress) | baza danych (Access, Base)",
        "D. edytor tekstów (Word, Writer) | arkusz kalkulacyjny (Excel, Base) | grafika prezentacyjna (PowerPoint, Impress) | baza danych (Access, Calc)"
      ],
      "correct": 0,
      "hint": "W LibreOffice program do prezentacji kojarzy się z angielskim słowem oznaczającym wrażenie (Impress), a arkusz od słowa Calculate (Calc).",
      "explain": "Prawidłowe pary to: edytor tekstów (<strong>Word / Writer</strong>), arkusz kalkulacyjny (<strong>Excel / Calc</strong>), grafika prezentacyjna (<strong>PowerPoint / Impress</strong>) oraz baza danych (<strong>Access / Base</strong>)."
    },
    {
      "id": "rej20_13_a",
      "stage": "rejonowy20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "13.a",
        "page": 4
      },
      "q": "13a. [Etap rejonowy I 2020] Przyjrzyj się fragmentowi arkusza kalkulacyjnego poniżej. Jakiego typu wykres znajduje się na rysunku?",
      "visual": {
        "type": "image",
        "src": "img/rej20-13-wykres.png",
        "width": 860,
        "height": 212,
        "alt": "Fragment arkusza kalkulacyjnego z tabelą liczby dziewcząt i chłopców w klasach 4-8 oraz wykresem dla klas 7 i 8 wraz z legendą.",
        "caption": "Fragment arkusza z tabelą A1:C6 i wykresem (Etap rejonowy I 2020, zad. 13)."
      },
      "options": [
        "A. kolumnowy",
        "B. kolumnowy skumulowany",
        "C. słupkowy",
        "D. słupkowy skumulowany"
      ],
      "correct": 3,
      "hint": "W polskim Excelu słupki pionowe to wykres kolumnowy, a poziome paski to wykres słupkowy. Zwróć uwagę, że serie Dziewczęta i Chłopcy leżą jedna za drugą w tym samym pasku.",
      "explain": "Poziome paski oznaczają wykres <strong>słupkowy</strong>, a ułożenie obu serii jedna za drugą (sumujące się do łącznej liczby uczniów w klasie) to wariant <strong>skumulowany</strong>."
    },
    {
      "id": "rej20_13_b",
      "stage": "rejonowy20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "13.b",
        "page": 4
      },
      "q": "13b. [Etap rejonowy I 2020] Jaki zakres komórek z tej tabeli został zaznaczony, aby utworzyć widoczny wykres wraz z legendą (Dziewczęta, Chłopcy)?",
      "visual": {
        "type": "image",
        "src": "img/rej20-13-wykres.png",
        "width": 860,
        "height": 212,
        "alt": "Fragment arkusza kalkulacyjnego z tabelą liczby dziewcząt i chłopców w klasach 4-8 oraz wykresem dla klas 7 i 8 wraz z legendą.",
        "caption": "Fragment arkusza z tabelą A1:C6 i wykresem (Etap rejonowy I 2020, zad. 13)."
      },
      "options": [
        "A. A1:C1 oraz A5:C6",
        "B. A1:C6",
        "C. A5:C6",
        "D. B2:C4"
      ],
      "correct": 0,
      "hint": "Na wykresie widnieją tylko dwie klasy (Klasa 7 i Klasa 8), ale legenda zawiera nazwy serii z pierwszego wiersza.",
      "explain": "Aby na wykresie znalazły się etykiety serii z nagłówka (<code>A1:C1</code>) oraz dane wyłącznie dla klas 7 i 8 (wiersze 5 i 6), należy zaznaczyć dwa rozłączne zakresy z klawiszem Ctrl: <strong>A1:C1 oraz A5:C6</strong>."
    },
    {
      "id": "rej20_14",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "14",
        "page": 5
      },
      "q": "14. [Etap rejonowy I 2020] Który z poniższych znaczników języka HTML5 otworzy stronę konkursową w nowym oknie lub zakładce przeglądarki?",
      "options": [
        "A. &lt;a href=\"http://konkurs.lasalle.gda.pl/\"&gt; Konkurs &lt;/a&gt;",
        "B. &lt;a href=\"http://konkurs.lasalle.gda.pl/\" new page&gt; Konkurs &lt;/a&gt;",
        "C. &lt;a href=\"http://konkurs.lasalle.gda.pl/\" target=\"_blank\"&gt; Konkurs &lt;/a&gt;",
        "D. &lt;a href=\"http://konkurs.lasalle.gda.pl/\" window&gt; Konkurs &lt;/a&gt;"
      ],
      "correct": 2,
      "hint": "Poszukaj atrybutu wskazującego cel otwarcia odsyłacza (ang. target) z wartością zaczynającą się od znaku podkreślenia.",
      "explain": "Atrybut <code>target=\"_blank\"</code> w znaczniku <code>&lt;a&gt;</code> nakazuje przeglądarce otwarcie docelowego adresu w nowej karcie lub nowym oknie."
    },
    {
      "id": "rej20_15",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "15",
        "page": 5
      },
      "q": "15. [Etap rejonowy I 2020] Na stronie internetowej znajduje się dwupoziomowa lista:<br>I. Etap szkolny: (punktory: test, zadania na komputerze)<br>II. Etap rejonowy: (punktor: test)<br>III. Finał wojewódzki: (punktory: test, zadania na komputerze)<br>Którego znacznika języka HTML5 <strong>nie użyto</strong> do przygotowania tej listy?",
      "options": [
        "A. &lt;elem&gt;",
        "B. &lt;li&gt;",
        "C. &lt;ol&gt;",
        "D. &lt;ul&gt;"
      ],
      "correct": 0,
      "hint": "Lista używa numeracji rzymskiej (uporządkowana), zagnieżdżonych punktorów (nieuporządkowana) oraz pozycji listy.",
      "explain": "Numerację I, II, III tworzy <code>&lt;ol&gt;</code>, punktory wewnętrzne <code>&lt;ul&gt;</code>, a poszczególne pozycje <code>&lt;li&gt;</code>. Znacznik <strong>&lt;elem&gt;</strong> nie istnieje w HTML5."
    },
    {
      "id": "rej20_16",
      "stage": "rejonowy20",
      "cat": "logic",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "16",
        "page": 5
      },
      "q": "16. [Etap rejonowy I 2020] Bitek buduje domki z kart. Domek 3-poziomowy składa się z 15 kart (jak na rysunku), a 4-poziomowy z 26 kart. Ile kart będzie potrzebował Bitek do zbudowania domku 8-poziomowego?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 280 175",
        "ariaLabel": "Domek z kart o trzech poziomach: 1 daszek na górze, 2 daszki w środku, 3 daszki na dole i 3 poziome karty między piętrami (łącznie 15 kart).",
        "caption": "Trzypoziomowy domek złożony z 15 kart (Etap rejonowy I 2020, zad. 16).",
        "body": "<line x1=\"140\" y1=\"18\" x2=\"112\" y2=\"62\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"18\" x2=\"168\" y2=\"62\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"63\" x2=\"164\" y2=\"63\" stroke=\"#991b1b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"62\" x2=\"84\" y2=\"106\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"62\" x2=\"140\" y2=\"106\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"62\" x2=\"140\" y2=\"106\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"62\" x2=\"196\" y2=\"106\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"107\" x2=\"136\" y2=\"107\" stroke=\"#991b1b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"144\" y1=\"107\" x2=\"192\" y2=\"107\" stroke=\"#991b1b\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"84\" y1=\"106\" x2=\"56\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"84\" y1=\"106\" x2=\"112\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"106\" x2=\"112\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"106\" x2=\"168\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"196\" y1=\"106\" x2=\"168\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"196\" y1=\"106\" x2=\"224\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"3.2\" stroke-linecap=\"round\"/>"
      },
      "type": "text",
      "accepted": [
        "100"
      ],
      "placeholder": "Wpisz liczbę całkowitą",
      "hint": "Policz, ile kart przybywa z każdym kolejnym poziomem: od poziomu 1 (2 karty) do 2 (+5), do 3 (+8), do 4 (+11) - za każdym razem o 3 karty więcej niż poprzednio.",
      "explain": "Kolejne przyrosty liczby kart to <code>2, 5, 8, 11, 14, 17, 20, 23</code> (różnica +3 na każdy poziom). Sumując 8 poziomów: <code>2 + 5 + 8 + 11 + 14 + 17 + 20 + 23 = <strong>100</strong></code> (wzór ogólny: <code>n(3n + 1)/2</code>)."
    },
    {
      "id": "rej20_17",
      "stage": "rejonowy20",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "17",
        "page": 5
      },
      "q": "17. [Etap rejonowy I 2020] Ile miejsca w pamięci zajmie nieskompresowany plik graficzny o rozmiarze 1000 x 1000 pikseli zapisany jako mapa bitowa 24-bitowa?",
      "options": [
        "A. ok. 3 KB",
        "B. ok. 24 KB",
        "C. ok. 3 MB",
        "D. ok. 24 MB"
      ],
      "correct": 2,
      "hint": "Zamień najpierw głębię koloru z 24 bitów na bajty (1 B = 8 b), a potem pomnóż przez liczbę wszystkich pikseli.",
      "explain": "Obraz ma <code>1000 · 1000 = 1 000 000</code> pikseli. Każdy piksel zajmuje <code>24 bity = 3 bajty</code>, co daje <code>3 000 000 B</code>, czyli <strong>ok. 3 MB</strong>."
    },
    {
      "id": "rej20_18_a",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "18.a",
        "page": 5
      },
      "q": "18a. [Etap rejonowy I 2020] Wstaw odpowiedni znak porównania między wielkościami opisującymi rozmiar ekranu w tablecie:<br><code>10 cali  ?  20 cm</code>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 2,
      "hint": "Jeden cal ma w przybliżeniu dwa i pół centymetra (dokładnie 2,54 cm).",
      "explain": "<code>10 cali = 10 · 2,54 cm = 25,4 cm</code>, zatem <strong>10 cali &gt; 20 cm</strong>."
    },
    {
      "id": "rej20_18_b",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "18.b",
        "page": 5
      },
      "q": "18b. [Etap rejonowy I 2020] Wstaw odpowiedni znak porównania między częstotliwościami pracy procesora:<br><code>4000 MHz  ?  4 GHz</code>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 1,
      "hint": "Przedrostek giga (G) oznacza mnożnik tysiąc razy większy niż mega (M) przy częstotliwości zegara.",
      "explain": "<code>1 GHz = 1000 MHz</code>, więc <code>4 GHz = 4000 MHz</code>. Zatem <strong>4000 MHz = 4 GHz</strong>."
    },
    {
      "id": "rej20_18_c",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "18.c",
        "page": 5
      },
      "q": "18c. [Etap rejonowy I 2020] Wstaw odpowiedni znak porównania między szybkościami transmisji danych:<br><code>100 MB/s  ?  300 Mb/s</code>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 2,
      "hint": "Zwróć uwagę na wielkość litery B (megabajty) oraz b (megabity): 1 B = 8 b.",
      "explain": "<code>100 MB/s = 100 · 8 Mb/s = 800 Mb/s</code>, zatem <strong>100 MB/s &gt; 300 Mb/s</strong>."
    },
    {
      "id": "rej20_19_a",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "19.a",
        "page": 6
      },
      "q": "19a. [Etap rejonowy I 2020] Jaki będzie wynik działania pokazanego algorytmu, jeśli wprowadzono do niego kolejno liczby: <code>1, 2, 3, 4, 5, 5, 4, 3, 2, 1</code>?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, a = 0, b = 0, warunek a == 10 (T prowadzi do Wypisz b i STOP, N prowadzi do Wprowadź c, a = a + 1, warunek c > b, gdzie T ustawia b = c i wraca przed warunek a == 10).",
        "caption": "Schemat blokowy algorytmu z zadania 19 (Etap rejonowy I 2020, str. 6).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"165\" y=\"62\" width=\"130\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = 0, b = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,122 225,114 235,114\" fill=\"#334155\"/><polygon points=\"230,122 302,150 230,178 158,150\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a == 10</text><polyline points=\"302,150 368,150 368,194\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"368,194 363,186 373,186\" fill=\"#334155\"/><text x=\"326\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"312,194 432,194 420,230 300,230\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"366\" y=\"217\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz b</text><line x1=\"366\" y1=\"230\" x2=\"366\" y2=\"262\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"366,262 361,254 371,254\" fill=\"#334155\"/><rect x=\"306\" y=\"262\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"366\" y=\"284\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"158,150 100,150 100,188\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,188 95,180 105,180\" fill=\"#334155\"/><text x=\"130\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"44,188 168,188 156,224 32,224\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"100\" y=\"211\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź c</text><line x1=\"100\" y1=\"224\" x2=\"100\" y2=\"244\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,244 95,236 105,236\" fill=\"#334155\"/><rect x=\"38\" y=\"244\" width=\"124\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"100\" y=\"266\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = a + 1</text><line x1=\"100\" y1=\"278\" x2=\"100\" y2=\"300\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,300 95,292 105,292\" fill=\"#334155\"/><polygon points=\"100,300 162,326 100,352 38,326\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"100\" y=\"331\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">c &gt; b</text><polyline points=\"162,326 226,326 226,356\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,356 221,348 231,348\" fill=\"#334155\"/><text x=\"186\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"176\" y=\"356\" width=\"100\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"378\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">b = c</text><polyline points=\"38,326 16,326 16,108 230,108\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,108 222,103 222,113\" fill=\"#334155\"/><text x=\"24\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"176,373 16,373 16,326\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "type": "text",
      "accepted": [
        "5"
      ],
      "placeholder": "Wpisz wynik liczbowy",
      "hint": "Zmienna a zlicza wczytane liczby do 10, a zmienna b zapamiętuje nową liczbę c tylko wtedy, gdy c > b.",
      "explain": "Algorytm startuje z <code>b = 0</code> i dla każdej z 10 liczb aktualizuje <code>b</code>, gdy napotka wartość większą (kolejno 1, 2, 3, 4, 5). Późniejsze mniejsze lub równe liczby nie zmieniają <code>b</code>, więc wynik to <strong>5</strong>."
    },
    {
      "id": "rej20_19_b",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "19.b",
        "page": 6
      },
      "q": "19b. [Etap rejonowy I 2020] Który z krótkich opisów najlepiej oddaje cel działania powyższego algorytmu (dla liczb dodatnich)?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, a = 0, b = 0, warunek a == 10 (T prowadzi do Wypisz b i STOP, N prowadzi do Wprowadź c, a = a + 1, warunek c > b, gdzie T ustawia b = c i wraca przed warunek a == 10).",
        "caption": "Schemat blokowy algorytmu z zadania 19 (Etap rejonowy I 2020, str. 6).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"165\" y=\"62\" width=\"130\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = 0, b = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,122 225,114 235,114\" fill=\"#334155\"/><polygon points=\"230,122 302,150 230,178 158,150\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a == 10</text><polyline points=\"302,150 368,150 368,194\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"368,194 363,186 373,186\" fill=\"#334155\"/><text x=\"326\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"312,194 432,194 420,230 300,230\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"366\" y=\"217\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz b</text><line x1=\"366\" y1=\"230\" x2=\"366\" y2=\"262\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"366,262 361,254 371,254\" fill=\"#334155\"/><rect x=\"306\" y=\"262\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"366\" y=\"284\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"158,150 100,150 100,188\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,188 95,180 105,180\" fill=\"#334155\"/><text x=\"130\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"44,188 168,188 156,224 32,224\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"100\" y=\"211\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź c</text><line x1=\"100\" y1=\"224\" x2=\"100\" y2=\"244\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,244 95,236 105,236\" fill=\"#334155\"/><rect x=\"38\" y=\"244\" width=\"124\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"100\" y=\"266\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = a + 1</text><line x1=\"100\" y1=\"278\" x2=\"100\" y2=\"300\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,300 95,292 105,292\" fill=\"#334155\"/><polygon points=\"100,300 162,326 100,352 38,326\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"100\" y=\"331\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">c &gt; b</text><polyline points=\"162,326 226,326 226,356\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,356 221,348 231,348\" fill=\"#334155\"/><text x=\"186\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"176\" y=\"356\" width=\"100\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"378\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">b = c</text><polyline points=\"38,326 16,326 16,108 230,108\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,108 222,103 222,113\" fill=\"#334155\"/><text x=\"24\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"176,373 16,373 16,326\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "options": [
        "A. Znajdowanie największej liczby (spośród 10 podanych).",
        "B. Znajdowanie najmniejszej liczby (spośród 10 podanych).",
        "C. Obliczanie sumy 10 podanych liczb.",
        "D. Zliczanie, ile liczb jest większych od 10."
      ],
      "correct": 0,
      "hint": "Zwróć uwagę na blok warunkowy <code>c &gt; b</code> oraz operację <code>b = c</code> po spełnieniu tego warunku.",
      "explain": "Każda wprowadzona liczba większa od dotychczasowej wartości <code>b</code> staje się nowym <code>b</code>, więc po wczytaniu 10 liczb dodatnich zmienna <code>b</code> przechowuje <strong>największą liczbę</strong>."
    },
    {
      "id": "rej20_19_c",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "19.c",
        "page": 6
      },
      "q": "19c. [Etap rejonowy I 2020] Jaki byłby wynik działania tego algorytmu dla tych samych danych (<code>1, 2, 3, 4, 5, 5, 4, 3, 2, 1</code>), gdyby w dolnym bloku warunkowym zmieniono znak nierówności na <code>c &lt; b</code>?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, a = 0, b = 0, warunek a == 10 (T prowadzi do Wypisz b i STOP, N prowadzi do Wprowadź c, a = a + 1, warunek c > b, gdzie T ustawia b = c i wraca przed warunek a == 10).",
        "caption": "Schemat blokowy algorytmu z zadania 19 (Etap rejonowy I 2020, str. 6).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"165\" y=\"62\" width=\"130\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = 0, b = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,122 225,114 235,114\" fill=\"#334155\"/><polygon points=\"230,122 302,150 230,178 158,150\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a == 10</text><polyline points=\"302,150 368,150 368,194\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"368,194 363,186 373,186\" fill=\"#334155\"/><text x=\"326\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"312,194 432,194 420,230 300,230\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"366\" y=\"217\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz b</text><line x1=\"366\" y1=\"230\" x2=\"366\" y2=\"262\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"366,262 361,254 371,254\" fill=\"#334155\"/><rect x=\"306\" y=\"262\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"366\" y=\"284\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"158,150 100,150 100,188\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,188 95,180 105,180\" fill=\"#334155\"/><text x=\"130\" y=\"143\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"44,188 168,188 156,224 32,224\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"100\" y=\"211\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź c</text><line x1=\"100\" y1=\"224\" x2=\"100\" y2=\"244\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,244 95,236 105,236\" fill=\"#334155\"/><rect x=\"38\" y=\"244\" width=\"124\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"100\" y=\"266\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">a = a + 1</text><line x1=\"100\" y1=\"278\" x2=\"100\" y2=\"300\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"100,300 95,292 105,292\" fill=\"#334155\"/><polygon points=\"100,300 162,326 100,352 38,326\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"100\" y=\"331\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">c &gt; b</text><polyline points=\"162,326 226,326 226,356\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,356 221,348 231,348\" fill=\"#334155\"/><text x=\"186\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"176\" y=\"356\" width=\"100\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"378\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">b = c</text><polyline points=\"38,326 16,326 16,108 230,108\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,108 222,103 222,113\" fill=\"#334155\"/><text x=\"24\" y=\"319\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"176,373 16,373 16,326\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "type": "text",
      "accepted": [
        "0"
      ],
      "placeholder": "Wpisz wynik liczbowy",
      "hint": "Zwróć uwagę na wartość początkową zmiennej b ustawioną tuż po bloku START i sprawdź, czy którakolwiek z podanych liczb jest od niej mniejsza.",
      "explain": "Przed pętlą ustawiono <code>b = 0</code>. Wszystkie wczytane liczby (1..5) są większe od 0, więc warunek <code>c &lt; b</code> nigdy nie będzie prawdziwy i na końcu algorytm wypisze początkowe <strong>0</strong>."
    },
    {
      "id": "rej20_20_a",
      "stage": "rejonowy20",
      "cat": "logic",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "20.a",
        "page": 6
      },
      "q": "20a. [Etap rejonowy I 2020] W dynamicznym szyfrze Cezara pierwsza litera słowa zostaje zastąpiona literą o 1 dalszą w 26-literowym alfabecie łacińskim, druga o 2 dalszą itd. (np. ZABAWA -> ACEEBG). Zaszyfruj tym sposobem słowo <strong>SZYFR</strong>.",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 300 300",
        "ariaLabel": "Koło 26 liter alfabetu łacińskiego od A do Z ze strzałką pokazującą kierunek przesunięcia w szyfrze Cezara.",
        "caption": "Koło liter alfabetu łacińskiego A-Z (Etap rejonowy I 2020, zad. 20).",
        "body": "<circle cx=\"150\" cy=\"150\" r=\"136\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"150\" r=\"104\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"150\" r=\"70\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"137.5\" y1=\"46.8\" x2=\"133.6\" y2=\"15.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"150.0\" y=\"34.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">A</text><line x1=\"162.5\" y1=\"46.8\" x2=\"166.4\" y2=\"15.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"178.7\" y=\"38.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">B</text><line x1=\"186.9\" y1=\"52.8\" x2=\"198.2\" y2=\"22.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"205.8\" y=\"48.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">C</text><line x1=\"209.1\" y1=\"64.4\" x2=\"227.3\" y2=\"38.1\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"229.6\" y=\"64.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">D</text><line x1=\"227.8\" y1=\"81.0\" x2=\"251.8\" y2=\"59.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"248.8\" y=\"86.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">E</text><line x1=\"242.1\" y1=\"101.7\" x2=\"270.4\" y2=\"86.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"262.2\" y=\"111.9\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">F</text><line x1=\"251.0\" y1=\"125.1\" x2=\"282.0\" y2=\"117.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"269.1\" y=\"140.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">G</text><line x1=\"254.0\" y1=\"150.0\" x2=\"286.0\" y2=\"150.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"269.1\" y=\"169.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">H</text><line x1=\"251.0\" y1=\"174.9\" x2=\"282.0\" y2=\"182.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"262.2\" y=\"197.1\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">I</text><line x1=\"242.1\" y1=\"198.3\" x2=\"270.4\" y2=\"213.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"248.8\" y=\"222.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">J</text><line x1=\"227.8\" y1=\"219.0\" x2=\"251.8\" y2=\"240.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"229.6\" y=\"244.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">K</text><line x1=\"209.1\" y1=\"235.6\" x2=\"227.3\" y2=\"261.9\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"205.8\" y=\"260.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">L</text><line x1=\"186.9\" y1=\"247.2\" x2=\"198.2\" y2=\"277.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"178.7\" y=\"271.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">M</text><line x1=\"162.5\" y1=\"253.2\" x2=\"166.4\" y2=\"285.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"150.0\" y=\"274.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><line x1=\"137.5\" y1=\"253.2\" x2=\"133.6\" y2=\"285.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"121.3\" y=\"271.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">O</text><line x1=\"113.1\" y1=\"247.2\" x2=\"101.8\" y2=\"277.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"94.2\" y=\"260.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">P</text><line x1=\"90.9\" y1=\"235.6\" x2=\"72.7\" y2=\"261.9\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"70.4\" y=\"244.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Q</text><line x1=\"72.2\" y1=\"219.0\" x2=\"48.2\" y2=\"240.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"51.2\" y=\"222.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">R</text><line x1=\"57.9\" y1=\"198.3\" x2=\"29.6\" y2=\"213.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"37.8\" y=\"197.1\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">S</text><line x1=\"49.0\" y1=\"174.9\" x2=\"18.0\" y2=\"182.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"30.9\" y=\"169.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><line x1=\"46.0\" y1=\"150.0\" x2=\"14.0\" y2=\"150.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"30.9\" y=\"140.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">U</text><line x1=\"49.0\" y1=\"125.1\" x2=\"18.0\" y2=\"117.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"37.8\" y=\"111.9\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">V</text><line x1=\"57.9\" y1=\"101.7\" x2=\"29.6\" y2=\"86.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"51.2\" y=\"86.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">W</text><line x1=\"72.2\" y1=\"81.0\" x2=\"48.2\" y2=\"59.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"70.4\" y=\"64.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><line x1=\"90.9\" y1=\"64.4\" x2=\"72.7\" y2=\"38.1\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"94.2\" y=\"48.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Y</text><line x1=\"113.1\" y1=\"52.8\" x2=\"101.8\" y2=\"22.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"121.3\" y=\"38.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Z</text><path d=\"M 150,90 A 60,60 0 0,1 189,105\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><polygon points=\"193,109 182,107 189,99\" fill=\"#1d4ed8\"/><text x=\"150\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">Alfabet 26 liter</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">A = 1 ... Z = 26</text>"
      },
      "type": "text",
      "accepted": [
        "TBBJW",
        "tbbjw"
      ],
      "placeholder": "Wpisz 5-literowy szyfrogram",
      "hint": "Przesuń kolejno: S o +1, Z o +2 (przechodząc przez koniec alfabetu z Z na A i B), Y o +3, F o +4, R o +5.",
      "explain": "Przesunięcia w alfabecie 26-literowym: <code>S+1=T</code>, <code>Z+2=B</code>, <code>Y+3=B</code>, <code>F+4=J</code>, <code>R+5=W</code>. Otrzymujemy słowo <strong>TBBJW</strong>."
    },
    {
      "id": "rej20_20_b",
      "stage": "rejonowy20",
      "cat": "logic",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "20.b",
        "page": 6
      },
      "q": "20b. [Etap rejonowy I 2020] Stosując ten sam dynamiczny szyfr Cezara (przesunięcie o numer pozycji litery w słowie), odszyfruj słowo <strong>DGCEWG</strong>.",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 300 300",
        "ariaLabel": "Koło 26 liter alfabetu łacińskiego od A do Z ze strzałką pokazującą kierunek przesunięcia w szyfrze Cezara.",
        "caption": "Koło liter alfabetu łacińskiego A-Z (Etap rejonowy I 2020, zad. 20).",
        "body": "<circle cx=\"150\" cy=\"150\" r=\"136\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"150\" r=\"104\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"150\" r=\"70\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"137.5\" y1=\"46.8\" x2=\"133.6\" y2=\"15.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"150.0\" y=\"34.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">A</text><line x1=\"162.5\" y1=\"46.8\" x2=\"166.4\" y2=\"15.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"178.7\" y=\"38.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">B</text><line x1=\"186.9\" y1=\"52.8\" x2=\"198.2\" y2=\"22.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"205.8\" y=\"48.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">C</text><line x1=\"209.1\" y1=\"64.4\" x2=\"227.3\" y2=\"38.1\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"229.6\" y=\"64.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">D</text><line x1=\"227.8\" y1=\"81.0\" x2=\"251.8\" y2=\"59.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"248.8\" y=\"86.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">E</text><line x1=\"242.1\" y1=\"101.7\" x2=\"270.4\" y2=\"86.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"262.2\" y=\"111.9\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">F</text><line x1=\"251.0\" y1=\"125.1\" x2=\"282.0\" y2=\"117.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"269.1\" y=\"140.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">G</text><line x1=\"254.0\" y1=\"150.0\" x2=\"286.0\" y2=\"150.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"269.1\" y=\"169.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">H</text><line x1=\"251.0\" y1=\"174.9\" x2=\"282.0\" y2=\"182.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"262.2\" y=\"197.1\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">I</text><line x1=\"242.1\" y1=\"198.3\" x2=\"270.4\" y2=\"213.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"248.8\" y=\"222.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">J</text><line x1=\"227.8\" y1=\"219.0\" x2=\"251.8\" y2=\"240.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"229.6\" y=\"244.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">K</text><line x1=\"209.1\" y1=\"235.6\" x2=\"227.3\" y2=\"261.9\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"205.8\" y=\"260.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">L</text><line x1=\"186.9\" y1=\"247.2\" x2=\"198.2\" y2=\"277.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"178.7\" y=\"271.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">M</text><line x1=\"162.5\" y1=\"253.2\" x2=\"166.4\" y2=\"285.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"150.0\" y=\"274.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><line x1=\"137.5\" y1=\"253.2\" x2=\"133.6\" y2=\"285.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"121.3\" y=\"271.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">O</text><line x1=\"113.1\" y1=\"247.2\" x2=\"101.8\" y2=\"277.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"94.2\" y=\"260.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">P</text><line x1=\"90.9\" y1=\"235.6\" x2=\"72.7\" y2=\"261.9\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"70.4\" y=\"244.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Q</text><line x1=\"72.2\" y1=\"219.0\" x2=\"48.2\" y2=\"240.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"51.2\" y=\"222.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">R</text><line x1=\"57.9\" y1=\"198.3\" x2=\"29.6\" y2=\"213.2\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"37.8\" y=\"197.1\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">S</text><line x1=\"49.0\" y1=\"174.9\" x2=\"18.0\" y2=\"182.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"30.9\" y=\"169.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><line x1=\"46.0\" y1=\"150.0\" x2=\"14.0\" y2=\"150.0\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"30.9\" y=\"140.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">U</text><line x1=\"49.0\" y1=\"125.1\" x2=\"18.0\" y2=\"117.5\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"37.8\" y=\"111.9\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">V</text><line x1=\"57.9\" y1=\"101.7\" x2=\"29.6\" y2=\"86.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"51.2\" y=\"86.3\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">W</text><line x1=\"72.2\" y1=\"81.0\" x2=\"48.2\" y2=\"59.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"70.4\" y=\"64.7\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><line x1=\"90.9\" y1=\"64.4\" x2=\"72.7\" y2=\"38.1\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"94.2\" y=\"48.2\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Y</text><line x1=\"113.1\" y1=\"52.8\" x2=\"101.8\" y2=\"22.8\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"121.3\" y=\"38.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Z</text><path d=\"M 150,90 A 60,60 0 0,1 189,105\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><polygon points=\"193,109 182,107 189,99\" fill=\"#1d4ed8\"/><text x=\"150\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">Alfabet 26 liter</text><text x=\"150\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">A = 1 ... Z = 26</text>"
      },
      "type": "text",
      "accepted": [
        "CEZARA",
        "cezara"
      ],
      "placeholder": "Wpisz odszyfrowany wyraz",
      "hint": "Aby odszyfrować, cofaj się w alfabecie: od 1. litery odejmij 1, od 2. odejmij 2, od 3. odejmij 3 itd.",
      "explain": "Cofamy kolejno: <code>D-1=C</code>, <code>G-2=E</code>, <code>C-3=Z</code>, <code>E-4=A</code>, <code>W-5=R</code>, <code>G-6=A</code>. Odszyfrowane słowo to <strong>CEZARA</strong>."
    },
    {
      "id": "rej20_21",
      "stage": "rejonowy20",
      "cat": "app",
      "pts": 3,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "21",
        "page": 7
      },
      "q": "21. [Etap rejonowy I 2020] Oceń prawdziwość sześciu zdań (P - prawda, F - fałsz):<br>(1) Prawo autorskie nie wymaga zezwolenia na rozpowszechnianie wizerunku osoby stanowiącej jedynie szczegół zgromadzenia, krajobrazu czy imprezy publicznej.<br>(2) Połączenie szyfrowane za pomocą protokołu HTTPS stosuje się tylko na stronach banków i sklepów internetowych.<br>(3) Cyberbulling to rodzaj przemocy z użyciem nowoczesnych technologii, która jest powtarzalna i chce wyrządzić szkodę emocjonalną danej osobie.<br>(4) Największa wartość liczbowa w systemie dziesiętnym, którą można zapisać w jednym bajcie (na 8 bitach), to 256.<br>(5) Technologia SSD, podobnie jak HDD, dotyczy dysków.<br>(6) Jeśli w arkuszu kalkulacyjnym pojawi się ######## zamiast wyniku działania funkcji, to oznacza to za mało miejsca w komórce.",
      "options": [
        "A. P, F, P, F, P, P",
        "B. P, F, P, P, P, P",
        "C. F, F, P, F, P, P",
        "D. P, P, P, F, P, F"
      ],
      "correct": 0,
      "hint": "Sprawdź dokładnie zdania (2) i (4): czy HTTPS działa też na zwykłych portalach i wyszukiwarkach oraz ile wynosi <code>11111111₂</code> (pamiętaj o zerze jako pierwszej z 256 możliwych kombinacji).",
      "explain": "Prawidłowy ciąg ocen to <strong>P, F, P, F, P, P</strong>: (2) HTTPS jest dziś standardem na większości stron WWW, a nie tylko w bankach; (4) na 8 bitach jest 256 kombinacji od 0 do <strong>255</strong> (największa wartość to 255, nie 256)."
    },
    {
      "id": "rej20_22",
      "stage": "rejonowy20",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "22",
        "page": 7
      },
      "q": "22. [Etap rejonowy I 2020] Na poniższym zdjęciu znajduje się bok laptopa z oznaczonymi elementami 1-7. Podaj po przecinku numery wszystkich wyjść, za pomocą których można podłączyć laptopa bezpośrednio do projektora.",
      "visual": {
        "type": "image",
        "src": "img/rej20-22-porty-laptopa.png",
        "width": 760,
        "height": 271,
        "alt": "Widok boku laptopa z siedmioma ponumerowanymi gniazdami i elementami od 1 do 7.",
        "caption": "Złącza na boku laptopa (Etap rejonowy I 2020, zad. 22)."
      },
      "type": "text",
      "accepted": [
        "1, 3",
        "1,3",
        "1 3",
        "1 i 3",
        "3, 1",
        "3,1"
      ],
      "placeholder": "Wpisz dwa numery portów po przecinku",
      "hint": "Odrzuć gniazdo sieciowe (2), porty USB (4 i 6), kratkę wentylacyjną (5) oraz czytnik kart pamięci (7); szukasz dwóch gniazd wideo (analogowego i cyfrowego).",
      "explain": "Bezpośrednio do projektora podłączymy laptopa przez złącze <strong>1 (VGA / D-SUB)</strong> oraz <strong>3 (HDMI)</strong>. Pozostałe elementy to: 2 - RJ-45, 4 - USB 2.0, 5 - wywietrznik, 6 - USB 3.0, 7 - czytnik kart SD."
    },
    {
      "id": "rej20_23",
      "stage": "rejonowy20",
      "cat": "bin",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "23",
        "page": 7
      },
      "q": "23. [Etap rejonowy I 2020] Posortuj liczby rosnąco, od najmniejszej do największej:<br>A. 123₁₀ &nbsp;|&nbsp; B. 321₁₀ &nbsp;|&nbsp; C. 11110000₂ &nbsp;|&nbsp; D. 10001111₂",
      "options": [
        "A. A < D < C < B",
        "B. A < C < D < B",
        "C. D < A < C < B",
        "D. A < D < B < C"
      ],
      "correct": 0,
      "hint": "Zamień liczby dwójkowe C i D na system dziesiętny, pamiętając, że 8 bitów ma wagi od 128 w dół (128, 64, 32, 16, 8, 4, 2, 1).",
      "explain": "Wartości dziesiętne: <code>A = 123</code>, <code>D = 128 + 8 + 4 + 2 + 1 = 143</code>, <code>C = 128 + 64 + 32 + 16 = 240</code>, <code>B = 321</code>. Rosnąco: <strong>A &lt; D &lt; C &lt; B</strong>."
    },
    {
      "id": "rej20_24",
      "stage": "rejonowy20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "24",
        "page": 8
      },
      "q": "24. [Etap rejonowy I 2020] Strzałki rozwijane przy nazwach pól bazy danych w arkuszu kalkulacyjnym, jak w przykładzie poniżej, oznaczają włączoną opcję:",
      "visual": {
        "type": "image",
        "src": "img/rej20-24-filtry-excel.png",
        "width": 640,
        "height": 156,
        "alt": "Fragment arkusza Excel z nagłówkami Imię, Nazwisko, Klasa wyposażonymi w małe przyciski ze strzałką w dół po prawej stronie komórek.",
        "caption": "Nagłówek tabeli w arkuszu kalkulacyjnym (Etap rejonowy I 2020, zad. 24)."
      },
      "options": [
        "A. filtruj.",
        "B. sortuj.",
        "C. zamień.",
        "D. znajdź."
      ],
      "correct": 0,
      "hint": "Przyciski te pojawiają się na karcie Dane po włączeniu ikony lejka (Autofiltru).",
      "explain": "Małe strzałki po prawej stronie nagłówków kolumn pojawiają się po włączeniu funkcji <strong>Filtruj</strong> (Autofiltr), która pozwala ukrywać wybrane wiersze i porządkować dane."
    },
    {
      "id": "rej20_25",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "25",
        "page": 8
      },
      "q": "25. [Etap rejonowy I 2020] Jaki rysunek powstanie na ekranie po wykonaniu pokazanego skryptu w Scratchu?",
      "visual": {
        "type": "group",
        "caption": "Skrypt Scratch ze zmienną bok oraz cztery warianty rysunków A-D (Etap rejonowy I 2020, zad. 25).",
        "items": [
          {
            "type": "scratch",
            "ariaLabel": "Skrypt Scratch: kiedy kliknięto zieloną flagę, przyłóż pisak, ustaw bok na 10, powtarzaj 8 razy: przesuń o bok kroków, obróć w prawo o 90 stopni, zmień bok o 10, zatrzymaj wszystko.",
            "caption": "Skrypt rysujący ze zmienną bok (Etap rejonowy I 2020, zad. 25-26).",
            "blocks": [
              {
                "kind": "hat",
                "cat": "events",
                "text": "kiedy kliknięto ⚑"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "Przyłóż pisak"
              },
              {
                "kind": "stack",
                "cat": "variables",
                "text": "ustaw [bok ▾] na [10]"
              },
              {
                "kind": "c-start",
                "cat": "control",
                "text": "powtarzaj [8]"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "przesuń o [bok] kroków"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "obróć ↻ o [90] stopni"
              },
              {
                "kind": "stack",
                "cat": "variables",
                "text": "zmień [bok ▾] o [10]"
              },
              {
                "kind": "c-end",
                "cat": "control"
              },
              {
                "kind": "cap",
                "cat": "control",
                "text": "zatrzymaj [wszystko ▾]"
              }
            ]
          },
          {
            "type": "svg",
            "viewBox": "0 0 400 265",
            "ariaLabel": "Cztery rysunki oznaczone literami A, B, C, D: A ośmiokąt foremny, B prostokątna spirala rosnąca o stały krok, C ośmioramienna gwiazda z odcinków ze środka, D dwa kwadraty stykające się wierzchołkiem.",
            "caption": "Cztery warianty rysunków A-D (Etap rejonowy I 2020, zad. 25).",
            "body": "<text x=\"20\" y=\"24\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">A.</text><polygon points=\"149.3,51.6 149.3,88.4 123.4,114.3 86.6,114.3 60.7,88.4 60.7,51.6 86.6,25.7 123.4,25.7\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><text x=\"210\" y=\"24\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">B.</text><polyline points=\"305,70 315,70 315,90 285,90 285,50 335,50 335,110 265,110 265,30\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><text x=\"20\" y=\"160\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">C.</text><line x1=\"105\" y1=\"205\" x2=\"150.0\" y2=\"205.0\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"136.8\" y2=\"236.8\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"105.0\" y2=\"250.0\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"73.2\" y2=\"236.8\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"60.0\" y2=\"205.0\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"73.2\" y2=\"173.2\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"105.0\" y2=\"160.0\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><line x1=\"105\" y1=\"205\" x2=\"136.8\" y2=\"173.2\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><text x=\"210\" y=\"160\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">D.</text><rect x=\"265\" y=\"160\" width=\"42\" height=\"42\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/><rect x=\"307\" y=\"202\" width=\"42\" height=\"42\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.2\"/>"
          }
        ]
      },
      "options": [
        "A. Rysunek A",
        "B. Rysunek B",
        "C. Rysunek C",
        "D. Rysunek D"
      ],
      "correct": 1,
      "hint": "W każdym z 8 kroków duszek obraca się o kąt prosty (90°), ale długość kolejnego odcinka rośnie o 10 kroków.",
      "explain": "Kąt obrotu 90° tworzy kąty proste, a ciągłe zwiększanie długości <code>bok</code> o 10 po każdym boku (10, 20, 30, ..., 80) sprawia, że odcinki nie wracają na stare miejsca, lecz układają się w prostokątną spiralę rosnącą na zewnątrz (<strong>Rysunek B</strong>)."
    },
    {
      "id": "rej20_26",
      "stage": "rejonowy20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2020.pdf",
        "number": "26",
        "page": 8
      },
      "q": "26. [Etap rejonowy I 2020] Jaką minimalną wartość powinna mieć instrukcja <em>powtarzaj</em> w skrypcie z poprzedniego zadania (start od <code>bok = 10</code>, zwiększanie o <code>10</code>), aby łączna suma długości narysowanych linii przekroczyła 1000 kroków?",
      "visual": {
        "type": "scratch",
        "ariaLabel": "Skrypt Scratch: kiedy kliknięto zieloną flagę, przyłóż pisak, ustaw bok na 10, powtarzaj 8 razy: przesuń o bok kroków, obróć w prawo o 90 stopni, zmień bok o 10, zatrzymaj wszystko.",
        "caption": "Skrypt rysujący ze zmienną bok (Etap rejonowy I 2020, zad. 25-26).",
        "blocks": [
          {
            "kind": "hat",
            "cat": "events",
            "text": "kiedy kliknięto ⚑"
          },
          {
            "kind": "stack",
            "cat": "pen",
            "text": "Przyłóż pisak"
          },
          {
            "kind": "stack",
            "cat": "variables",
            "text": "ustaw [bok ▾] na [10]"
          },
          {
            "kind": "c-start",
            "cat": "control",
            "text": "powtarzaj [8]"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "przesuń o [bok] kroków"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "obróć ↻ o [90] stopni"
          },
          {
            "kind": "stack",
            "cat": "variables",
            "text": "zmień [bok ▾] o [10]"
          },
          {
            "kind": "c-end",
            "cat": "control"
          },
          {
            "kind": "cap",
            "cat": "control",
            "text": "zatrzymaj [wszystko ▾]"
          }
        ]
      },
      "options": [
        "A. 8",
        "B. 14",
        "C. 100",
        "D. 1000"
      ],
      "correct": 1,
      "hint": "Dodawaj kolejne długości odcinków: <code>10 + 20 + 30 + ...</code> (lub wykorzystaj wzór na sumę <code>10 · n(n + 1)/2</code>) i sprawdź wynik dla n = 13 oraz n = 14.",
      "explain": "Po 13 krokach suma długości wynosi <code>10 · (1 + 2 + ... + 13) = 10 · 91 = 910</code> (za mało). Po <strong>14</strong> krokach osiąga <code>910 + 140 = 1050 &gt; 1000</code>."
    },
    {
      "id": "fin20_1",
      "stage": "final20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "1",
        "page": 2
      },
      "q": "1. [Finał II 2020] HTTP (ang. Hypertext Transfer Protocol) to protokół przesyłania dokumentów hipertekstowych, który coraz częściej jest zastępowany przez protokół z szyfrowaniem HTTPS. Ostatnia litera tego skrótu oznacza:",
      "options": [
        "A. Save.",
        "B. Secret.",
        "C. Secure.",
        "D. Solid."
      ],
      "correct": 2,
      "hint": "Angielski przymiotnik w nazwie protokołu oznacza \"bezpieczny\".",
      "explain": "HTTPS to <em>Hypertext Transfer Protocol <strong>Secure</strong></em> - wersja protokołu HTTP wykorzystująca szyfrowanie TLS/SSL."
    },
    {
      "id": "fin20_2",
      "stage": "final20",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "2",
        "page": 2
      },
      "q": "2. [Finał II 2020] Jaką formułę należy wprowadzić w komórce C1 arkusza kalkulacyjnego, aby uzyskać resztę z dzielenia liczby w komórce A1 przez liczbę w komórce B1?",
      "options": [
        "A. =MOD(A1;B1)",
        "B. =A1%B1",
        "C. =A1/B1",
        "D. =RESZTA(A1;B1)"
      ],
      "correct": 0,
      "hint": "W polskim Excelu funkcja zwracająca resztę z dzielenia ma nazwę wywodzącą się od matematycznego operatora modulo.",
      "explain": "Resztę z dzielenia w arkuszach MS Excel i LibreOffice Calc wyznacza funkcja <strong>=MOD(A1;B1)</strong>. Operator <code>%</code> w arkuszu oznacza procent (podzielenie przez 100), a <code>/</code> zwykłe dzielenie."
    },
    {
      "id": "fin20_3",
      "stage": "final20",
      "cat": "app",
      "pts": 2,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "3",
        "page": 2
      },
      "q": "3. [Finał II 2020] Uporządkuj cztery pojęcia odpowiadające brakującym frazom w zdaniu (nie zwracaj uwagi na końcówki gramatyczne):<br><em>[1] to uporządkowany zbiór informacji, którego pojedynczym elementem jest [2] składający się z [3] określonego [4].</em><br>Dostępne frazy: A. Baza danych, B. Pola, C. Rekord, D. Typ.",
      "options": [
        "A. A, C, B, D",
        "B. A, B, C, D",
        "C. C, A, B, D",
        "D. A, C, D, B"
      ],
      "correct": 0,
      "hint": "Cały zbiór to baza danych, pojedynczy wiersz tabeli to rekord, a pojedyncza komórka w wierszu ma określony typ danych.",
      "explain": "Poprawna definicja: <strong>Baza danych (A)</strong> to uporządkowany zbiór informacji, którego pojedynczym elementem jest <strong>rekord (C)</strong> składający się z <strong>pola (B)</strong> określonego <strong>typu (D)</strong>."
    },
    {
      "id": "fin20_4",
      "stage": "final20",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "4",
        "page": 2
      },
      "q": "4. [Finał II 2020] Które z poniższych zdań <strong>nie odnosi się</strong> do rozszerzonej rzeczywistości AR (ang. Augmented Reality)?",
      "options": [
        "A. Specjalne okulary pozwalają skorzystać z AR.",
        "B. System łączący świat rzeczywisty z generowanym komputerowo.",
        "C. Technika wykorzystująca obraz z kamery nakładany na grafikę 3D.",
        "D. Zastosowanie przez programistę dwóch ekranów do pracy."
      ],
      "correct": 3,
      "hint": "Rozszerzona rzeczywistość nakłada wirtualne obiekty na obraz prawdziwego otoczenia.",
      "explain": "Praca na dwóch monitorach to zwykła konfiguracja wieloekranowa stanowiska komputerowego, która nie ma nic wspólnego z nakładaniem elementów wirtualnych na świat rzeczywisty (AR)."
    },
    {
      "id": "fin20_5",
      "stage": "final20",
      "cat": "app",
      "pts": 2,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "5",
        "page": 2
      },
      "q": "5. [Finał II 2020] Przyporządkuj 12 rozszerzeń plików (7Z, C++, HTM, ICO, JPG, ODT, PNG, PY, RAR, RTF, TXT, ZIP) do czterech kategorii: Archiwa, Dokumenty tekstowe, Kody źródłowe, Pliki graficzne. Który zestaw jest w całości poprawny?",
      "options": [
        "A. Archiwa: 7Z, RAR, ZIP | Tekstowe: ODT, RTF, TXT | Kody: C++, HTM, PY | Grafika: ICO, JPG, PNG",
        "B. Archiwa: 7Z, RAR, ZIP | Tekstowe: HTM, ODT, TXT | Kody: C++, PY, RTF | Grafika: ICO, JPG, PNG",
        "C. Archiwa: 7Z, ICO, ZIP | Tekstowe: ODT, RTF, TXT | Kody: C++, HTM, PY | Grafika: JPG, PNG, RAR",
        "D. Archiwa: 7Z, RAR, ZIP | Tekstowe: ODT, PY, TXT | Kody: C++, HTM, RTF | Grafika: ICO, JPG, PNG"
      ],
      "correct": 0,
      "hint": "Pamiętaj, że <code>ICO</code> to plik ikony (grafika), <code>RTF</code> to Rich Text Format (dokument tekstowy), a <code>HTM</code> to kod źródłowy strony HTML.",
      "explain": "Poprawny podział: Archiwa (<code>7Z, RAR, ZIP</code>), Dokumenty tekstowe (<code>ODT, RTF, TXT</code>), Kody źródłowe (<code>C++, HTM, PY</code>) i Pliki graficzne (<code>ICO, JPG, PNG</code>)."
    },
    {
      "id": "fin20_6_a",
      "stage": "final20",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "6.a",
        "page": 3
      },
      "q": "6a. [Finał II 2020] Zamień liczbę <code>123₄</code> zapisaną w systemie czwórkowym na system dziesiętny.",
      "type": "text",
      "accepted": [
        "27"
      ],
      "placeholder": "Wpisz liczbę dziesiętną",
      "hint": "Kolejne wagi cyfr od prawej w systemie o podstawie 4 to: 4⁰ = 1, 4¹ = 4 oraz 4² = 16.",
      "explain": "<code>123₄ = 1 · 4² + 2 · 4¹ + 3 · 4⁰ = 16 + 8 + 3 = <strong>27₁₀</strong></code>."
    },
    {
      "id": "fin20_6_b",
      "stage": "final20",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "6.b",
        "page": 3
      },
      "q": "6b. [Finał II 2020] Zamień liczbę <code>56₁₀</code> z systemu dziesiętnego na system ósemkowy (podaj same cyfry zapisu ósemkowego).",
      "type": "text",
      "accepted": [
        "70"
      ],
      "placeholder": "Wpisz zapis w systemie ósemkowym",
      "hint": "Podziel liczbę 56 całkowicie przez 8 i zapisz reszty z dzielenia od ostatniej do pierwszej.",
      "explain": "<code>56 div 8 = 7</code> (reszta 0), <code>7 div 8 = 0</code> (reszta 7). Czytając reszty od końca: <code>56₁₀ = <strong>70₈</strong></code> (sprawdzenie: <code>7 · 8 + 0 = 56</code>)."
    },
    {
      "id": "fin20_7",
      "stage": "final20",
      "cat": "algo",
      "pts": 2,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "7",
        "page": 3
      },
      "q": "7. [Finał II 2020] Pierwsza i druga liczba ciągu Fibonacciego wynosi 1, a każda następna jest sumą dwóch poprzednich. Który zestaw poprawnie uzupełnia dwie luki <code>[1]</code> i <code>[2]</code>, aby program wypisywał N-tą (N &gt; 2) liczbę Fibonacciego?<pre class=\"code-box\">N = int(input())\na = 1\nb = 1\nfor i in range(3, N + 1):\n    c = a + b\n    a = [1]\n    b = c\nprint([2])</pre>",
      "options": [
        "A. [1] b, [2] b",
        "B. [1] c, [2] b",
        "C. [1] 1, [2] c",
        "D. [1] b, [2] a"
      ],
      "correct": 0,
      "hint": "Przed przejściem do kolejnego kroku zmienna a powinna przyjąć dotychczasową wartość b (a dopiero potem b staje się nowym c), natomiast po pętli zmienna a jest już o krok za wynikiem.",
      "explain": "Aby przesunąć okno dwóch ostatnich wyrazów w prawo, najpierw zapisujemy <code>a = b</code>, a następnie <code>b = c</code>. Po zakończeniu pętli N-ty wyraz znajduje się w zmiennej <strong>b</strong> (natomiast <code>a</code> przechowuje wyraz (N-1)-szy)."
    },
    {
      "id": "fin20_8",
      "stage": "final20",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "8",
        "page": 3
      },
      "q": "8. [Finał II 2020] Spośród nazw: <em>ASUS GeForce, GoodRAM 4GB, AMD Ryzen 7, Intel Core i9, Philips 24\" LCD, Samsung 1TB SSD</em> wskaż wszystkie, które odnoszą się do procesora (CPU):",
      "options": [
        "A. AMD Ryzen 7 oraz Intel Core i9",
        "B. ASUS GeForce oraz AMD Ryzen 7",
        "C. GoodRAM 4GB oraz Intel Core i9",
        "D. AMD Ryzen 7, Intel Core i9 oraz ASUS GeForce"
      ],
      "correct": 0,
      "hint": "Oddziel nazwy kart graficznych, pamięci operacyjnej, monitorów oraz dysków od dwóch głównych rodzin procesorów do komputerów PC.",
      "explain": "Do procesorów (CPU) należą wyłącznie <strong>AMD Ryzen 7</strong> oraz <strong>Intel Core i9</strong>. Pozostałe to: karta graficzna (ASUS GeForce), RAM (GoodRAM), monitor (Philips LCD) oraz dysk (Samsung SSD)."
    },
    {
      "id": "fin20_9",
      "stage": "final20",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "9",
        "page": 3
      },
      "q": "9. [Finał II 2020] Grafika wektorowa jest jednym z dwóch rodzajów grafiki komputerowej, który:",
      "options": [
        "A. do zapisu obrazu wykorzystuje figury lub bryły geometryczne.",
        "B. jest powszechnie stosowany we współczesnych aparatach cyfrowych.",
        "C. standardowo zapisuje pliki w formacie JPG.",
        "D. znalazł zastosowanie jako główny model w programie graficznym GIMP."
      ],
      "correct": 0,
      "hint": "Zastanów się, dlaczego obraz wektorowy można dowolnie powiększać bez utraty ostrości (w odróżnieniu od siatki pikseli w grafice rastrowej).",
      "explain": "Grafika wektorowa opisuje obraz za pomocą matematycznych <strong>figur i krzywych geometrycznych</strong>. Aparaty, format JPG i program GIMP pracują na grafice rastrowej."
    },
    {
      "id": "fin20_10_a",
      "stage": "final20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "10.a",
        "page": 4
      },
      "q": "10a. [Finał II 2020] Do pokazanego obok schematu blokowego algorytmu wprowadzono liczbę <code>y = 9876</code>. Jaki będzie wynik jego działania?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 400",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, x = 0, Wprowadź y, pętla dopóki y == 0 fałszywe wykonuje x = x + 1 oraz y = y div 10, po spełnieniu warunku Wypisz x i STOP.",
        "caption": "Schemat blokowy algorytmu z zadania 10 (Finał wojewódzki II 2020, str. 4).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"175\" y=\"62\" width=\"110\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"114\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,114 225,106 235,106\" fill=\"#334155\"/><polygon points=\"170,114 302,114 290,150 158,150\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"137\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź y</text><line x1=\"230\" y1=\"150\" x2=\"230\" y2=\"180\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,180 225,172 235,172\" fill=\"#334155\"/><polygon points=\"230,180 298,208 230,236 162,208\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y == 0</text><polyline points=\"162,208 94,208 94,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,248 89,240 99,240\" fill=\"#334155\"/><text x=\"134\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"28\" y=\"248\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"271\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = x + 1</text><line x1=\"94\" y1=\"284\" x2=\"94\" y2=\"304\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,304 89,296 99,296\" fill=\"#334155\"/><rect x=\"28\" y=\"304\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"327\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y = y div 10</text><polyline points=\"94,340 94,370 14,370 14,164 230,164\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 222,159 222,169\" fill=\"#334155\"/><polyline points=\"298,208 358,208 358,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"358,248 353,240 363,240\" fill=\"#334155\"/><text x=\"320\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,248 422,248 410,286 288,286\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"355\" y=\"272\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz x</text><line x1=\"355\" y1=\"286\" x2=\"355\" y2=\"320\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"355,320 350,312 360,312\" fill=\"#334155\"/><rect x=\"295\" y=\"320\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"355\" y=\"342\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text>"
      },
      "type": "text",
      "accepted": [
        "4"
      ],
      "placeholder": "Wpisz wynik liczbowy",
      "hint": "W każdym obrocie pętli zmienna x rośnie o 1, a liczba y traci ostatnią cyfrę przez dzielenie całkowite przez 10.",
      "explain": "Kolejne wartości w pętli: <code>y=987, x=1</code> → <code>y=98, x=2</code> → <code>y=9, x=3</code> → <code>y=0, x=4</code>. Pętla kończy się przy <code>y == 0</code> i wypisuje <strong>4</strong>."
    },
    {
      "id": "fin20_10_b",
      "stage": "final20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "10.b",
        "page": 4
      },
      "q": "10b. [Finał II 2020] Co wyznacza ten algorytm dla dowolnej wprowadzonej dodatniej liczby naturalnej y?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 400",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, x = 0, Wprowadź y, pętla dopóki y == 0 fałszywe wykonuje x = x + 1 oraz y = y div 10, po spełnieniu warunku Wypisz x i STOP.",
        "caption": "Schemat blokowy algorytmu z zadania 10 (Finał wojewódzki II 2020, str. 4).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"175\" y=\"62\" width=\"110\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"114\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,114 225,106 235,106\" fill=\"#334155\"/><polygon points=\"170,114 302,114 290,150 158,150\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"137\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź y</text><line x1=\"230\" y1=\"150\" x2=\"230\" y2=\"180\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,180 225,172 235,172\" fill=\"#334155\"/><polygon points=\"230,180 298,208 230,236 162,208\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y == 0</text><polyline points=\"162,208 94,208 94,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,248 89,240 99,240\" fill=\"#334155\"/><text x=\"134\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"28\" y=\"248\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"271\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = x + 1</text><line x1=\"94\" y1=\"284\" x2=\"94\" y2=\"304\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,304 89,296 99,296\" fill=\"#334155\"/><rect x=\"28\" y=\"304\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"327\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y = y div 10</text><polyline points=\"94,340 94,370 14,370 14,164 230,164\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 222,159 222,169\" fill=\"#334155\"/><polyline points=\"298,208 358,208 358,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"358,248 353,240 363,240\" fill=\"#334155\"/><text x=\"320\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,248 422,248 410,286 288,286\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"355\" y=\"272\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz x</text><line x1=\"355\" y1=\"286\" x2=\"355\" y2=\"320\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"355,320 350,312 360,312\" fill=\"#334155\"/><rect x=\"295\" y=\"320\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"355\" y=\"342\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text>"
      },
      "options": [
        "A. Liczbę cyfr podanej liczby.",
        "B. Sumę cyfr podanej liczby.",
        "C. Największą cyfrę podanej liczby.",
        "D. Resztę z dzielenia liczby przez 10."
      ],
      "correct": 0,
      "hint": "Zauważ, że algorytm nie wykorzystuje reszty z dzielenia (mod), lecz jedynie liczy, ile razy można odciąć ostatnią cyfrę.",
      "explain": "Ponieważ w każdym kroku odcinamy jedną cyfrę (<code>y div 10</code>) i zwiększamy licznik <code>x</code> o 1, zmienna <code>x</code> zlicza <strong>liczbę cyfr</strong> podanej liczby."
    },
    {
      "id": "fin20_10_c",
      "stage": "final20",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "10.c",
        "page": 4
      },
      "q": "10c. [Finał II 2020] Czy dla liczby <code>y = 1234</code> wynik działania tego algorytmu będzie taki sam jak dla <code>y = 9876</code>?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 400",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, x = 0, Wprowadź y, pętla dopóki y == 0 fałszywe wykonuje x = x + 1 oraz y = y div 10, po spełnieniu warunku Wypisz x i STOP.",
        "caption": "Schemat blokowy algorytmu z zadania 10 (Finał wojewódzki II 2020, str. 4).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"44\" x2=\"230\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,62 225,54 235,54\" fill=\"#334155\"/><rect x=\"175\" y=\"62\" width=\"110\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = 0</text><line x1=\"230\" y1=\"96\" x2=\"230\" y2=\"114\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,114 225,106 235,106\" fill=\"#334155\"/><polygon points=\"170,114 302,114 290,150 158,150\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"137\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wprowadź y</text><line x1=\"230\" y1=\"150\" x2=\"230\" y2=\"180\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,180 225,172 235,172\" fill=\"#334155\"/><polygon points=\"230,180 298,208 230,236 162,208\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y == 0</text><polyline points=\"162,208 94,208 94,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,248 89,240 99,240\" fill=\"#334155\"/><text x=\"134\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"28\" y=\"248\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"271\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x = x + 1</text><line x1=\"94\" y1=\"284\" x2=\"94\" y2=\"304\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"94,304 89,296 99,296\" fill=\"#334155\"/><rect x=\"28\" y=\"304\" width=\"132\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"94\" y=\"327\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">y = y div 10</text><polyline points=\"94,340 94,370 14,370 14,164 230,164\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 222,159 222,169\" fill=\"#334155\"/><polyline points=\"298,208 358,208 358,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"358,248 353,240 363,240\" fill=\"#334155\"/><text x=\"320\" y=\"201\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,248 422,248 410,286 288,286\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"355\" y=\"272\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz x</text><line x1=\"355\" y1=\"286\" x2=\"355\" y2=\"320\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"355,320 350,312 360,312\" fill=\"#334155\"/><rect x=\"295\" y=\"320\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"355\" y=\"342\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text>"
      },
      "options": [
        "A. TAK",
        "B. NIE"
      ],
      "correct": 0,
      "hint": "Porównaj, ile cyfr mają liczby 9876 oraz 1234.",
      "explain": "Obie liczby są czterocyfrowe, więc pętla wykona dokładnie 4 obroty i w obu przypadkach wypisze 4. Odpowiedź: <strong>TAK</strong>."
    },
    {
      "id": "fin20_11_a",
      "stage": "final20",
      "cat": "logic",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "11.a",
        "page": 4
      },
      "q": "11a. [Finał II 2020] Na klawiaturze telefonu każdą literę koduje się wielokrotnym wyborem cyfry (np. D=3, E=33, F=333), a dwie kolejne litery z tego samego klawisza rozdziela się cyfrą 1 (przykład: PROCESOR = 71776662223377766677). Zaszyfruj słowo <strong>GIGABAJT</strong>.",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 336 200",
        "ariaLabel": "Klawiatura numeryczna telefonu z literami: 1, 2 ABC, 3 DEF, 4 GHI, 5 JKL, 6 MNO, 7 PRS, 8 TUV, 9 WYZ, 0 spacja.",
        "caption": "Układ klawiszy telefonu z literami (Finał wojewódzki II 2020, zad. 11).",
        "body": "<ellipse cx=\"62\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">1</text><ellipse cx=\"168\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">2 ABC</text><ellipse cx=\"274\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">3 DEF</text><ellipse cx=\"62\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">4 GHI</text><ellipse cx=\"168\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">5 JKL</text><ellipse cx=\"274\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">6 MNO</text><ellipse cx=\"62\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">7 PRS</text><ellipse cx=\"168\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">8 TUV</text><ellipse cx=\"274\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">9 WYZ</text><ellipse cx=\"168\" cy=\"172\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">0 _</text>"
      },
      "type": "text",
      "accepted": [
        "414441421221258"
      ],
      "placeholder": "Wpisz ciąg cyfr",
      "hint": "Zwróć uwagę na literę G (4) i I (444) oraz na dwie grupy liter A, B, A na klawiszu 2 - między każdą parą z tego samego klawisza wstaw cyfrę 1.",
      "explain": "Kolejno: <code>G=4</code>, (separator <code>1</code>), <code>I=444</code>, (<code>1</code>), <code>G=4</code>, <code>A=2</code>, (<code>1</code>), <code>B=22</code>, (<code>1</code>), <code>A=2</code>, <code>J=5</code>, <code>T=8</code> → <strong>414441421221258</strong>."
    },
    {
      "id": "fin20_11_b",
      "stage": "final20",
      "cat": "logic",
      "pts": 1,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "11.b",
        "page": 4
      },
      "q": "11b. [Finał II 2020] Korzystając z tej samej klawiatury telefonu (1 rozdziela sąsiednie litery z tego samego klawisza), odszyfruj zapis <code>5515552944428188772</code>.",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 336 200",
        "ariaLabel": "Klawiatura numeryczna telefonu z literami: 1, 2 ABC, 3 DEF, 4 GHI, 5 JKL, 6 MNO, 7 PRS, 8 TUV, 9 WYZ, 0 spacja.",
        "caption": "Układ klawiszy telefonu z literami (Finał wojewódzki II 2020, zad. 11).",
        "body": "<ellipse cx=\"62\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">1</text><ellipse cx=\"168\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">2 ABC</text><ellipse cx=\"274\" cy=\"28\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">3 DEF</text><ellipse cx=\"62\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">4 GHI</text><ellipse cx=\"168\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">5 JKL</text><ellipse cx=\"274\" cy=\"76\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">6 MNO</text><ellipse cx=\"62\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"62\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">7 PRS</text><ellipse cx=\"168\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">8 TUV</text><ellipse cx=\"274\" cy=\"124\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"274\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">9 WYZ</text><ellipse cx=\"168\" cy=\"172\" rx=\"44\" ry=\"18\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168\" y=\"177\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">0 _</text>"
      },
      "type": "text",
      "accepted": [
        "KLAWIATURA",
        "klawiatura"
      ],
      "placeholder": "Wpisz odszyfrowane słowo",
      "hint": "Podziel ciąg na grupy jednakowych cyfr, traktując cyfrę 1 wyłącznie jako rozdzielnik między dwiema sąsiednimi literami z tego samego klawisza.",
      "explain": "Podział na grupy: <code>55</code>(K) | 1 | <code>555</code>(L) | <code>2</code>(A) | <code>9</code>(W) | <code>444</code>(I) | <code>2</code>(A) | <code>8</code>(T) | 1 | <code>88</code>(U) | <code>77</code>(R) | <code>2</code>(A) = <strong>KLAWIATURA</strong>."
    },
    {
      "id": "fin20_12",
      "stage": "final20",
      "cat": "logic",
      "pts": 2,
      "source": {
        "file": "Final2020Test.pdf",
        "number": "12",
        "page": 5
      },
      "q": "12. [Finał II 2020] W Grze w życie Conwaya martwa komórka z dokładnie 3 żywymi sąsiadami (spośród 8 sąsiadujących pól) staje się żywa, a żywa komórka pozostaje żywa tylko przy 2 lub 3 żywych sąsiadach (inaczej umiera). Która z plansz A-D przedstawia następny krok gry dla kwadratu 4x4 żywych komórek?",
      "visual": {
        "type": "group",
        "caption": "Gra w życie Conwaya: przykład, układ początkowy 4x4 oraz warianty odpowiedzi A-D (Finał II 2020, zad. 12).",
        "items": [
          {
            "type": "svg",
            "viewBox": "0 0 480 155",
            "wide": true,
            "ariaLabel": "Przykład przejścia w Grze w życie oraz plansza startowa 6 na 6 z żywym kwadratem 4 na 4 w środku.",
            "caption": "Przykład z arkusza (lewa i środkowa plansza) oraz stan początkowy 4x4 do zadania (prawa plansza).",
            "body": "<text x=\"76\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Przykład: start</text><rect x=\"16\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"56\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"76\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"96\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"116\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"16\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"46\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"56\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"76\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"96\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"106\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"116\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"16\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"46\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"56\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"76\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"96\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"106\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"116\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"16\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"46\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"56\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"66\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"76\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"86\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"96\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"106\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"116\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"16\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"46\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"56\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"66\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"76\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"86\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"96\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"106\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"116\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"16\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"36\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"56\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"76\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"96\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"116\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"148\" y=\"88\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">→</text><text x=\"224\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Przykład: następny</text><rect x=\"164\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"184\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"204\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"224\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"244\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"264\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"164\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"184\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"204\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"224\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"244\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"264\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"164\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"174\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"184\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"194\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"204\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"224\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"244\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"254\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"264\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"274\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"164\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"174\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"184\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"204\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"224\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"244\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"264\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"274\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"164\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"184\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"194\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"204\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"224\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"244\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"254\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"264\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"164\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"184\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"204\" y=\"122\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"214\" y=\"136.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"224\" y=\"122\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"234\" y=\"136.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"244\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"264\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><line x1=\"306\" y1=\"12\" x2=\"306\" y2=\"148\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"394\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Zadanie: start 4x4</text><rect x=\"334\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"374\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"394\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"414\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"434\" y=\"22\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"334\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"364\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"374\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"384\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"394\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"404\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"414\" y=\"42\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"424\" y=\"56.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"42\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"334\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"364\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"374\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"384\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"394\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"404\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"414\" y=\"62\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"424\" y=\"76.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"62\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"334\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"364\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"374\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"384\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"394\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"404\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"414\" y=\"82\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"424\" y=\"96.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"82\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"334\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"364\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"374\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"384\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"394\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"404\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"414\" y=\"102\" width=\"20\" height=\"20\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"424\" y=\"116.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"102\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"334\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"354\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"374\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"394\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"414\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"434\" y=\"122\" width=\"20\" height=\"20\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/>"
          },
          {
            "type": "svg",
            "viewBox": "0 0 500 140",
            "wide": true,
            "ariaLabel": "Cztery propozycje następnego kroku Gry w życie oznaczone literami A, B, C, D na siatkach 6 na 6.",
            "caption": "Cztery możliwe układy A-D w kolejnym kroku Gry w życie (Finał II 2020, zad. 12).",
            "body": "<text x=\"68\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">A</text><rect x=\"14\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"32\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"50\" y=\"22\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"59\" y=\"34.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"68\" y=\"22\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"77\" y=\"34.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"86\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"104\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"14\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"32\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"41\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"50\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"68\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"86\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"95\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"104\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"14\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"23\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"32\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"50\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"68\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"86\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"104\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"113\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"14\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"23\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"32\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"50\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"68\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"86\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"104\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"113\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"14\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"32\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"41\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"50\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"68\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"86\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"95\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"104\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"14\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"32\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"50\" y=\"112\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"59\" y=\"124.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"68\" y=\"112\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"77\" y=\"124.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"86\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"104\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"190\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">B</text><rect x=\"136\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"172\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"226\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"136\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"163\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"172\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"217\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"226\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"136\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"172\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"226\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"136\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"172\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"226\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"136\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"163\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"172\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"217\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"226\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"136\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"154\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"172\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"190\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"208\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"226\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"312\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">C</text><rect x=\"258\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"312\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"330\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"258\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"312\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"330\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"258\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"303\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"312\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"321\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"330\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"258\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"303\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"312\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"321\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"330\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"258\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"312\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"330\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"258\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"276\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"294\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"312\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"330\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"348\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"434\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">D</text><rect x=\"380\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"398\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"416\" y=\"22\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"425\" y=\"34.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"22\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"443\" y=\"34.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"452\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"470\" y=\"22\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"380\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"398\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"407\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"416\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"425\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"443\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"452\" y=\"40\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"461\" y=\"52.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"470\" y=\"40\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"380\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"389\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"398\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"407\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"416\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"434\" y=\"58\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"452\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"461\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"470\" y=\"58\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"479\" y=\"70.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"380\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"389\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"398\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"407\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"416\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"434\" y=\"76\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"452\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"461\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"470\" y=\"76\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"479\" y=\"88.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"380\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"398\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"407\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"416\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"425\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"443\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"452\" y=\"94\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"461\" y=\"106.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"470\" y=\"94\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"380\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"398\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"416\" y=\"112\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"425\" y=\"124.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"434\" y=\"112\" width=\"18\" height=\"18\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.1\"/><text x=\"443\" y=\"124.96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">X</text><rect x=\"452\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/><rect x=\"470\" y=\"112\" width=\"18\" height=\"18\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.1\"/>"
          }
        ]
      },
      "options": [
        "A. Plansza A (12 komórek tworzących pusty ośmiokąt)",
        "B. Plansza B (wyłącznie 4 narożne komórki)",
        "C. Plansza C (wewnętrzny kwadrat 2x2)",
        "D. Plansza D (narożniki, środek 2x2 oraz pola zewnętrzne)"
      ],
      "correct": 0,
      "hint": "Sprawdź osobno trzy grupy komórek: 4 narożniki kwadratu 4x4 (mają po 3 sąsiadów), pozostałe pola kwadratu 4x4 (mają 5 lub 8 sąsiadów) oraz puste pola dotykające boków 4x4 (część z nich ma dokładnie 3 sąsiadów).",
      "explain": "Cztery narożniki kwadratu 4x4 mają po 3 żywych sąsiadów i przeżywają; pozostałe 12 żywych pól ma po 5 lub 8 sąsiadów, więc umiera. Jednocześnie na zewnątrz boków rodzi się 8 nowych komórek (każda ma dokładnie 3 sąsiadów na boku kwadratu 4x4), tworząc układ z <strong>Planszy A</strong>."
    },
    {
      "id": "rej21_1",
      "stage": "rejonowy21",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "1",
        "page": 2
      },
      "q": "1. [Etap rejonowy 2021] W komputerach za połączenie z Internetem jest odpowiedzialna karta:",
      "options": [
        "A. dźwiękowa.",
        "B. graficzna.",
        "C. pamięci.",
        "D. sieciowa."
      ],
      "correct": 3,
      "hint": "To układ wyposażony w gniazdo RJ-45 lub moduł łączności bezprzewodowej Wi-Fi.",
      "explain": "Za komunikację komputera w sieci lokalnej i z Internetem odpowiada <strong>karta sieciowa</strong> (przewodowa Ethernet lub bezprzewodowa Wi-Fi)."
    },
    {
      "id": "rej21_5",
      "stage": "rejonowy21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "5",
        "page": 3
      },
      "q": "5. [Etap rejonowy 2021] W stopce pewnego dokumentu znalazła się cyfra 1 wraz z krótkim objaśnieniem pod poziomą linią (zrzut ekranu poniżej). Została ona uzyskana za pomocą:",
      "visual": {
        "type": "image",
        "src": "img/rej21-5-przypis.png",
        "width": 760,
        "height": 329,
        "alt": "Zrzut fragmentu dokumentu tekstowego z akapitem Lorem ipsum zakończonym cyfrą 1 w indeksie górnym oraz objaśnieniem pod linią na dole strony.",
        "caption": "Fragment dokumentu tekstowego z arkusza konkursowego (Etap rejonowy III 2021, zad. 5)."
      },
      "options": [
        "A. indeksu górnego.",
        "B. komentarza.",
        "C. pola tekstowego.",
        "D. przypisu dolnego."
      ],
      "correct": 3,
      "hint": "Zwróć uwagę na poziomą linię oddzielającą główny tekst od numerowanego wyjaśnienia u dołu strony.",
      "explain": "Automatyczne połączenie numeru w tekście z objaśnieniem pod oddzielającą linią na dole tej samej strony tworzy narzędzie <strong>przypisu dolnego</strong> (w MS Word karta Odwołania)."
    },
    {
      "id": "rej21_8",
      "stage": "rejonowy21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "8",
        "page": 3
      },
      "q": "8. [Etap rejonowy 2021] Dopasuj nazwy pięciu edytorów tekstu do kolejnych ikon widocznych od lewej do prawej strony (1 -> 5):",
      "visual": {
        "type": "image",
        "src": "img/rej21-8-ikony-edytory.png",
        "width": 860,
        "height": 133,
        "alt": "Pięć ikon programów do edycji tekstu ułożonych w jednym rzędzie od lewej do prawej.",
        "caption": "Pięć ikon edytorów tekstu w kolejności 1-5 od lewej (Etap rejonowy III 2021, zad. 8)."
      },
      "options": [
        "A. 1. Microsoft Word, 2. LibreOffice Writer, 3. Notatnik, 4. WordPad, 5. Pages",
        "B. 1. Microsoft Word, 2. Pages, 3. Notatnik, 4. WordPad, 5. LibreOffice Writer",
        "C. 1. LibreOffice Writer, 2. Microsoft Word, 3. WordPad, 4. Notatnik, 5. Pages",
        "D. 1. Microsoft Word, 2. LibreOffice Writer, 3. WordPad, 4. Notatnik, 5. Pages"
      ],
      "correct": 0,
      "hint": "Pierwsza ikona ma literę W, trzecia to spiralny notatnik z systemu Windows, czwarta zawiera literę A na kartce, a piąta to pomarańczowe pióro znane z urządzeń Apple.",
      "explain": "Kolejno od lewej: 1 - <strong>Microsoft Word</strong>, 2 - <strong>LibreOffice Writer</strong>, 3 - <strong>Notatnik</strong> (Notepad), 4 - <strong>WordPad</strong>, 5 - <strong>Pages</strong> (Apple)."
    },
    {
      "id": "rej21_10_a",
      "stage": "rejonowy21",
      "cat": "logic",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "10.a",
        "page": 4
      },
      "q": "10a. [Etap rejonowy 2021] Wyznacz cztery hasła PIONOWE krzyżówki:<br>1. jednostka długości wykorzystywana w informatyce (3 litery)<br>2. pobiera dane z pamięci operacyjnej, interpretuje je i wykonuje jako rozkazy (8 liter)<br>3. przeglądarka internetowa firmy Microsoft (4 litery)<br>4. zbiór zasad dotyczących dobrego zachowania się w sieci komputerowej (9 liter)",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 360 420",
        "ariaLabel": "Pusta krzyżówka z sześcioma krzyżującymi się hasłami: pionowo 1 (3 litery), 2 (8 liter), 3 (4 litery), 4 (9 liter) oraz poziomo 5 (8 liter) i 6 (4 litery).",
        "caption": "Siatka krzyżówki z zadania 10 z numerami startowymi haseł 1-6 (Etap rejonowy III 2021, str. 4).",
        "body": "<rect x=\"114\" y=\"14\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"42\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"98\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"210\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"142\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"98\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"142\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"198\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"210\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"238\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"266\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"294\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"322\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"350\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"378\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"174\" y=\"137\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">1</text><text x=\"118\" y=\"25\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">2</text><text x=\"230\" y=\"81\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">3</text><text x=\"62\" y=\"165\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">4</text><text x=\"34\" y=\"165\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">5</text><text x=\"90\" y=\"81\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">6</text><text x=\"198\" y=\"340\" font-size=\"11.5\" font-weight=\"600\" fill=\"#334155\">1-4: pionowo | 5-6: poziomo</text>"
      },
      "options": [
        "A. 1. CAL, 2. PROCESOR, 3. EDGE, 4. NETYKIETA",
        "B. 1. BIT, 2. PROCESOR, 3. BING, 4. NETYKIETA",
        "C. 1. CAL, 2. KOMPILATOR, 3. EDGE, 4. ETYKIETA",
        "D. 1. DPI, 2. PROCESOR, 3. EDGE, 4. REGULAMIN"
      ],
      "correct": 0,
      "hint": "Sprawdź liczbę kratek każdego wyrazu w siatce oraz pamiętaj, że 3-literowa jednostka długości opisuje m.in. przekątne monitorów.",
      "explain": "Prawidłowe hasła pionowe to: 1. <strong>CAL</strong> (np. przekątna ekranu), 2. <strong>PROCESOR</strong>, 3. <strong>EDGE</strong> (Microsoft Edge), 4. <strong>NETYKIETA</strong>."
    },
    {
      "id": "rej21_10_b",
      "stage": "rejonowy21",
      "cat": "logic",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "10.b",
        "page": 4
      },
      "q": "10b. [Etap rejonowy 2021] Wyznacz dwa hasła POZIOME z tej samej krzyżówki i wpisz je po przecinku:<br>5. darmowy program grafiki wektorowej (8 liter)<br>6. skrót nazwy rozporządzenia o ochronie danych, które weszło w życie w Polsce 25 maja 2018 r. (4 litery)",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 360 420",
        "ariaLabel": "Pusta krzyżówka z sześcioma krzyżującymi się hasłami: pionowo 1 (3 litery), 2 (8 liter), 3 (4 litery), 4 (9 liter) oraz poziomo 5 (8 liter) i 6 (4 litery).",
        "caption": "Siatka krzyżówki z zadania 10 z numerami startowymi haseł 1-6 (Etap rejonowy III 2021, str. 4).",
        "body": "<rect x=\"114\" y=\"14\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"42\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"98\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"210\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"142\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"70\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"98\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"226\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"126\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"142\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"198\" y=\"154\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"182\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"210\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"238\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"266\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"294\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"322\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"350\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"58\" y=\"378\" width=\"28\" height=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"174\" y=\"137\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">1</text><text x=\"118\" y=\"25\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">2</text><text x=\"230\" y=\"81\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">3</text><text x=\"62\" y=\"165\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">4</text><text x=\"34\" y=\"165\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">5</text><text x=\"90\" y=\"81\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1d4ed8\">6</text><text x=\"198\" y=\"340\" font-size=\"11.5\" font-weight=\"600\" fill=\"#334155\">1-4: pionowo | 5-6: poziomo</text>"
      },
      "type": "text",
      "accepted": [
        "INKSCAPE, RODO",
        "INKSCAPE,RODO",
        "Inkscape, RODO",
        "inkscape, rodo",
        "INKSCAPE RODO"
      ],
      "placeholder": "Wpisz dwa hasła po przecinku (5., 6.)",
      "hint": "Program wektorowy ma w nazwie angielskie słowa \"tusz\" (ink) i \"krajobraz\" (scape), a czteroliterowy skrót dotyczy ochrony danych osobowych.",
      "explain": "Hasło 5 (8 liter) to darmowy edytor wektorowy <strong>INKSCAPE</strong>, a hasło 6 (4 litery) to rozporządzenie <strong>RODO</strong>."
    },
    {
      "id": "rej21_13",
      "stage": "rejonowy21",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "13",
        "page": 5
      },
      "q": "13. [Etap rejonowy 2021] Lokalne sieci komputerowe są nazywane za pomocą 3-literowego skrótu:",
      "type": "text",
      "accepted": [
        "LAN",
        "lan"
      ],
      "placeholder": "Wpisz 3-literowy skrót",
      "hint": "Rozwiń angielską nazwę Local Area Network.",
      "explain": "Sieć lokalna to w skrócie <strong>LAN</strong> (ang. <em>Local Area Network</em>), w odróżnieniu od sieci rozległej WAN."
    },
    {
      "id": "rej21_21",
      "stage": "rejonowy21",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "21",
        "page": 7
      },
      "q": "21. [Etap rejonowy 2021] Określenie ms (milisekundy) pojawiające się przy badaniu połączenia sieciowego oznacza, że w jednej sekundzie znajduje się:",
      "options": [
        "A. 1K (kilo) milisekund.",
        "B. 1M (mega) milisekund.",
        "C. 1G (giga) milisekund.",
        "D. 1T (tera) milisekund."
      ],
      "correct": 0,
      "hint": "Przedrostek \"mili-\" oznacza jedną tysięczną część jednostki podstawowej.",
      "explain": "Jedna milisekunda to <code>1/1000</code> sekundy, więc w 1 sekundzie mieści się <code>1000 = <strong>1K (kilo)</strong></code> milisekund."
    },
    {
      "id": "rej21_22",
      "stage": "rejonowy21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "22",
        "page": 7
      },
      "q": "22. [Etap rejonowy 2021] Podaj nazwę klawisza (widocznego na schemacie klawiatury), który należy nacisnąć wraz z klawiszem &lt;Delete&gt;, aby usunąć plik lub folder w taki sposób, żeby <strong>nie trafił do Kosza</strong> w systemie Microsoft Windows.",
      "visual": {
        "type": "image",
        "src": "img/rej21-22-klawiatura.png",
        "width": 760,
        "height": 263,
        "alt": "Schemat standardowej klawiatury komputerowej z opisanymi klawiszami literowymi i funkcyjnymi.",
        "caption": "Układ klawiszy na klawiaturze (Etap rejonowy III 2021, zad. 22)."
      },
      "type": "text",
      "accepted": [
        "Shift",
        "shift",
        "<Shift>",
        "klawisz Shift"
      ],
      "placeholder": "Wpisz nazwę klawisza",
      "hint": "Jest to klawisz z rysunkiem grubej strzałki skierowanej w górę, używany również do wpisywania wielkich liter.",
      "explain": "Skrót <strong>&lt;Shift&gt; + &lt;Delete&gt;</strong> usuwa zaznaczony plik lub folder trwale, z pominięciem Kosza systemowego."
    },
    {
      "id": "rej21_24",
      "stage": "rejonowy21",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "24",
        "page": 8
      },
      "q": "24. [Etap rejonowy 2021] Przypisz litery A, B, C ze zdjęcia karty graficznej wyjściom w kolejności: <strong>D-SUB (VGA), DVI, HDMI</strong>.",
      "visual": {
        "type": "image",
        "src": "img/rej21-24-zlacza-gpu.png",
        "width": 760,
        "height": 196,
        "alt": "Śledź karty graficznej z trzema gniazdami wyjściowymi oznaczonymi w ramkach literami A, B i C.",
        "caption": "Trzy wyjścia obrazu na karcie graficznej (Etap rejonowy III 2021, zad. 24)."
      },
      "options": [
        "A. D-SUB (VGA) -> A, DVI -> C, HDMI -> B",
        "B. D-SUB (VGA) -> A, DVI -> B, HDMI -> C",
        "C. D-SUB (VGA) -> C, DVI -> A, HDMI -> B",
        "D. D-SUB (VGA) -> B, DVI -> C, HDMI -> A"
      ],
      "correct": 0,
      "hint": "Niebieskie 15-pinowe gniazdo po lewej to starsze złącze analogowe, wąskie gniazdo pośrodku przenosi obraz i dźwięk, a najszersze gniazdo z siatką 24 pinów i płaskim bolcem po prawej to złącze cyfrowe poprzedzające HDMI.",
      "explain": "Od lewej znajdują się: <strong>A - D-SUB (VGA)</strong> (niebieskie, 15 otworów w 3 rzędach), <strong>B - HDMI</strong> (wąskie trapezowe) oraz <strong>C - DVI</strong> (szerokie z kratką pinów)."
    },
    {
      "id": "rej21_25",
      "stage": "rejonowy21",
      "cat": "app",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2021.pdf",
        "number": "25",
        "page": 8
      },
      "q": "25. [Etap rejonowy 2021] Podaj nazwy trzech usług mapowych Google widocznych na chmurkach w kolejności: (1) chmurka z lewej strony (widok 3D z góry), (2) chmurka na środku (widok z poziomu przechodnia), (3) chmurka na dole (plan dróg i miejsc).",
      "visual": {
        "type": "image",
        "src": "img/rej21-25-uslugi-google.png",
        "width": 860,
        "height": 457,
        "alt": "Trzy zrzuty ekranu usług lokalizacyjnych i przypisane im chmurki z ikonami: widok z lotu ptaka z lewej, widok ulicy na środku i plan portowy z prawej.",
        "caption": "Trzy fragmenty zrzutów ekranu usług mapowych z odpowiadającymi im ikonami (Etap rejonowy III 2021, zad. 25)."
      },
      "options": [
        "A. 1. Google Earth, 2. Street View, 3. Google Maps",
        "B. 1. Google Maps, 2. Street View, 3. Google Earth",
        "C. 1. Google Earth, 2. Google Maps, 3. Street View",
        "D. 1. Street View, 2. Google Earth, 3. Google Maps"
      ],
      "correct": 0,
      "hint": "Niebieska kula ziemska odpowiada wirtualnemu globusowi, żółty ludzik (Pegman) widokowi z poziomu ulicy, a kolorowa pinezka podstawowej usłudze map.",
      "explain": "Kolejno: chmurka z lewej to <strong>Google Earth</strong>, środkowa z pomarańczowym ludzikiem to <strong>Street View</strong>, a dolna z pinezką to <strong>Google Maps</strong>."
    },
    {
      "id": "fin21_1",
      "stage": "final21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "1",
        "page": 2
      },
      "q": "1. [Finał 2021] Strona internetowa, dopasowująca się do rozdzielczości ekranu urządzenia, na którym jest otwierana, to tak zwana strona:",
      "options": [
        "A. aktywna.",
        "B. dynamiczna.",
        "C. responsywna.",
        "D. statyczna."
      ],
      "correct": 2,
      "hint": "Nazwa pochodzi od angielskiego określenia RWD (Responsive Web Design).",
      "explain": "Strona <strong>responsywna</strong> automatycznie dostosowuje układ bloków, czcionki i obrazy do szerokości ekranu komputera, tabletu czy smartfona."
    },
    {
      "id": "fin21_2",
      "stage": "final21",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "2",
        "page": 2
      },
      "q": "2. [Finał 2021] SSID (ang. Service Set IDentifier) używany w lokalnych bezprzewodowych sieciach komputerowych:",
      "options": [
        "A. jest identyfikatorem, który umożliwia wybranie danej sieci spośród innych.",
        "B. przydziela adresy IP urządzeniom podłączanym do sieci.",
        "C. służy wyłącznie do naprawy sieci, kiedy przestaje ona działać.",
        "D. to usługa pozwalająca na określenie lokalizacji geograficznej urządzenia sieciowego."
      ],
      "correct": 0,
      "hint": "Gdy otwierasz listę sieci Wi-Fi w telefonie lub laptopie, widzisz właśnie listę tych nazw.",
      "explain": "<strong>SSID</strong> to nazwa sieci bezprzewodowej Wi-Fi rozgłaszana przez router lub punkt dostępowy, pozwalająca odróżnić ją od innych sieci w zasięgu (adresy IP przydziela serwer DHCP)."
    },
    {
      "id": "fin21_3",
      "stage": "final21",
      "cat": "app",
      "pts": 2,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "3",
        "page": 2
      },
      "q": "3. [Finał 2021] Które z poniższych opisów stanowią przykład oprogramowania na licencji <strong>shareware</strong>?",
      "options": [
        "A. Wersje demonstracyjne (demo) wymagające opłaty za odblokowanie wszystkich funkcji oraz wersje czasowe (trial) płatne po okresie próbnym.",
        "B. Programy rozpowszechniane na licencji GNU GPL (np. GIMP) oraz systemy operacyjne z rodziny Linux.",
        "C. Przeglądarki internetowe (np. Google Chrome) oraz darmowe sterowniki dołączone do drukarek.",
        "D. Wyłącznie oprogramowanie o otwartym kodzie źródłowym udostępniane bez żadnych ograniczeń czasowych."
      ],
      "correct": 0,
      "hint": "Licencja shareware pozwala wypróbować program bez opłat przez ograniczony czas lub w okrojonej wersji, ale dalsze pełne korzystanie wymaga zakupu.",
      "explain": "Licencja <strong>shareware</strong> obejmuje oprogramowanie płatne, udostępniane za darmo jedynie na próbę: jako <strong>wersje demo</strong> (z ograniczoną funkcjonalnością) lub <strong>wersje trial</strong> (ograniczone czasowo)."
    },
    {
      "id": "fin21_4",
      "stage": "final21",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "4",
        "page": 2
      },
      "q": "4. [Finał 2021] Wskaż właściwą kolejność liter odpowiadających czterem brakującym elementom w opisie komputera:<br><em>[1] to \"kręgosłup\" komputera, do którego są podłączone pozostałe elementy jednostki centralnej. Najważniejszym z nich jest [2] - \"mózg\", \"serce\" komputera. W trakcie pracy informacje są przechowywane w [3]. Przed wyłączeniem komputera - jeśli nie chcemy ich utracić - należy je zapisać na [4].</em><br>Dostępne elementy: A. Dysk SSD, B. Pamięć RAM, C. Płyta główna, D. Procesor.",
      "options": [
        "A. C, D, B, A",
        "B. C, B, D, A",
        "C. D, C, B, A",
        "D. C, D, A, B"
      ],
      "correct": 0,
      "hint": "Rozróżnij pamięć ulotną działającą w trakcie pracy od trwałej pamięci masowej, która zachowuje pliki po odłączeniu zasilania.",
      "explain": "Poprawna kolejność to <strong>C, D, B, A</strong>: <strong>Płyta główna</strong> łączy podzespoły, <strong>Procesor</strong> wykonuje obliczenia, <strong>Pamięć RAM</strong> przechowuje dane ulotnie podczas pracy, a <strong>Dysk SSD</strong> zapisuje je trwale."
    },
    {
      "id": "fin21_5",
      "stage": "final21",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "5",
        "page": 3
      },
      "q": "5. [Finał 2021] Poleceniem <code>getmac</code> wyświetlono 48-bitowy sprzętowy adres karty sieciowej (MAC) zapisany szesnastkowo. Podaj liczbę jedynek w zapisie binarnym tego adresu MAC.",
      "visual": {
        "type": "image",
        "src": "img/fin21-5-getmac.png",
        "width": 760,
        "height": 310,
        "alt": "Okno Wiersza polecenia z wpisanym poleceniem getmac i wynikiem Physical Address 7A-5E-77-F0-48-1E.",
        "caption": "Wynik polecenia getmac w Wierszu polecenia Windows (Finał IV 2021, zad. 5)."
      },
      "type": "text",
      "accepted": [
        "26"
      ],
      "placeholder": "Wpisz liczbę jedynek",
      "hint": "Każdą z dwunastu cyfr szesnastkowych (7, A, 5, E, 7, 7, F, 0, 4, 8, 1, E) zamień osobno na 4 bity, a potem policz jedynki w każdej czwórce.",
      "explain": "Liczba jedynek w kolejnych cyfrach HEX adresu <code>7A-5E-77-F0-48-1E</code>: <code>7(0111)=3</code>, <code>A(1010)=2</code>, <code>5(0101)=2</code>, <code>E(1110)=3</code>, <code>7=3</code>, <code>7=3</code>, <code>F(1111)=4</code>, <code>0(0000)=0</code>, <code>4(0100)=1</code>, <code>8(1000)=1</code>, <code>1(0001)=1</code>, <code>E=3</code>. Suma: <code>3+2+2+3+3+3+4+0+1+1+1+3 = <strong>26</strong></code>."
    },
    {
      "id": "fin21_6",
      "stage": "final21",
      "cat": "algo",
      "pts": 2,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "6",
        "page": 3
      },
      "q": "6. [Finał 2021] Przeanalizuj algorytm pokazany w tabeli dla wartości początkowych A = 40 i B = 24. Oceń prawdziwość trzech zdań (F - fałsz, P - prawda):<br>(1) Kolejne wartości liczby C są wynikami dzielenia całkowitego (div) liczby A przez liczbę B znajdujących się nad nią.<br>(2) Algorytm kończy się, gdy liczba B przyjmie wartość 0.<br>(3) Wynikiem działania algorytmu jest końcowa wartość liczby A, która jest największym wspólnym dzielnikiem początkowych liczb A oraz B.",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 310 140",
        "ariaLabel": "Tabela algorytmu z wierszami A, B, C: w pierwszej kolumnie A=40, B=24, C=16; strzałki przenoszą wartości B do nowego A oraz C do nowego B aż do kolumny A=8, B=0.",
        "caption": "Tabela przebiegu algorytmu dla A = 40 i B = 24 (Finał wojewódzki IV 2021, zad. 6).",
        "body": "<rect x=\"20\" y=\"16\" width=\"54\" height=\"36\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"47\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">A</text><rect x=\"74\" y=\"16\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"101\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">40</text><rect x=\"128\" y=\"16\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"155\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">24</text><rect x=\"182\" y=\"16\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"209\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">16</text><rect x=\"236\" y=\"16\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"263\" y=\"39\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">8</text><rect x=\"20\" y=\"52\" width=\"54\" height=\"36\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"47\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">B</text><rect x=\"74\" y=\"52\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"101\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">24</text><rect x=\"128\" y=\"52\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"155\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">16</text><rect x=\"182\" y=\"52\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"209\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">8</text><rect x=\"236\" y=\"52\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"263\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">0</text><rect x=\"20\" y=\"88\" width=\"54\" height=\"36\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"47\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">C</text><rect x=\"74\" y=\"88\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"101\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">16</text><rect x=\"128\" y=\"88\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"155\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">8</text><rect x=\"182\" y=\"88\" width=\"54\" height=\"36\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"209\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">0</text><line x1=\"118\" y1=\"62\" x2=\"138\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"138,42 130,43 137,50\" fill=\"#dc2626\"/><line x1=\"118\" y1=\"98\" x2=\"138\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"138,78 130,79 137,86\" fill=\"#dc2626\"/><line x1=\"172\" y1=\"62\" x2=\"192\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"192,42 184,43 191,50\" fill=\"#dc2626\"/><line x1=\"172\" y1=\"98\" x2=\"192\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"192,78 184,79 191,86\" fill=\"#dc2626\"/><line x1=\"226\" y1=\"62\" x2=\"246\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"246,42 238,43 245,50\" fill=\"#dc2626\"/><line x1=\"226\" y1=\"98\" x2=\"246\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"246,78 238,79 245,86\" fill=\"#dc2626\"/>"
      },
      "options": [
        "A. F, P, P",
        "B. P, P, P",
        "C. F, F, P",
        "D. P, P, F"
      ],
      "correct": 0,
      "hint": "Sprawdź działanie dla pierwszej kolumny: ile wynosi <code>40 div 24</code>, a ile <code>40 mod 24</code>?",
      "explain": "Prawidłowe oceny to <strong>F, P, P</strong>: (1) jest fałszywe, ponieważ <code>40 mod 24 = 16</code> (reszta z dzielenia, a nie iloraz całkowity 1); (2) i (3) są prawdziwe - to wersja algorytmu Euklidesa wyznaczająca NWD(40, 24) = 8."
    },
    {
      "id": "fin21_7",
      "stage": "final21",
      "cat": "algo",
      "pts": 3,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "7",
        "page": 4
      },
      "q": "7. [Finał 2021] Funkcja ma obliczać silnię liczby całkowitej nieujemnej N (<code>0! = 1</code>, <code>N! = 1 · 2 · ... · N</code>). Który zestaw kolejno wypełnia 5 luk <code>[1]..[5]</code>?<pre class=\"code-box\">def silnia(N):\n    wynik = [1]\n    if N [2] 0: return wynik\n    for i in range([3], N + 1):\n        wynik = wynik [4] i\n    return [5]</pre>",
      "options": [
        "A. 1; ==; 1; *; wynik",
        "B. 0; ==; 1; *; wynik",
        "C. 1; !=; 0; *; wynik",
        "D. 1; ==; 0; +; N"
      ],
      "correct": 0,
      "hint": "Wartość początkowa iloczynu musi być równa 1, dla N równego 0 funkcja od razu zwraca 1, a pętla zaczyna mnożenie od 1 (nie od 0, bo wtedy cały wynik wyzerowałby się).",
      "explain": "Poprawne uzupełnienie: <code>wynik = <strong>1</strong></code>, warunek brzegowy <code>if N <strong>==</strong> 0</code>, pętla od <code><strong>1</strong></code> do N, mnożenie <code>wynik <strong>*</strong> i</code> oraz zwrot <code>return <strong>wynik</strong></code>."
    },
    {
      "id": "fin21_8_a",
      "stage": "final21",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "8.a",
        "page": 4
      },
      "q": "8a. [Finał 2021] Wstaw właściwy znak porównania (&lt;, =, &gt;):<br><em>Dowolna liczba 11-cyfrowa zapisana w systemie dwójkowym (bez zera na początku)  ?  Dowolna liczba 3-cyfrowa zapisana w systemie dziesiętnym (bez zera na początku)</em>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 2,
      "hint": "Porównaj najmniejszą możliwą 11-bitową liczbę binarną (1 i dziesięć zer) z największą 3-cyfrową liczbą dziesiętną (999).",
      "explain": "Najmniejsza 11-cyfrowa liczba binarna bez zera wiodącego to <code>10000000000₂ = 2¹⁰ = 1024</code>, co przewyższa każdą 3-cyfrową liczbę dziesiętną (maks. 999). Zatem znak to <strong>&gt;</strong>."
    },
    {
      "id": "fin21_8_b",
      "stage": "final21",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "8.b",
        "page": 4
      },
      "q": "8b. [Finał 2021] Wstaw właściwy znak porównania (&lt;, =, &gt;):<br><em>Pojemność standardowej płyty CD  ?  Pojemność standardowej płyty DVD</em>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 0,
      "hint": "Standardowa płyta CD mieści około 700 MB danych, a jednowarstwowa płyta DVD około 4,7 GB.",
      "explain": "Pojemność płyty CD (ok. 700 MB) jest wyraźnie mniejsza od pojemności płyty DVD (ok. 4,7 GB). Zatem znak to <strong>&lt;</strong>."
    },
    {
      "id": "fin21_8_c",
      "stage": "final21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "8.c",
        "page": 4
      },
      "q": "8c. [Finał 2021] Wstaw właściwy znak porównania (&lt;, =, &gt;):<br><em>Rozmiar pliku RAW ze zdjęciem z aparatu cyfrowego  ?  Rozmiar pliku z tym samym zdjęciem zapisanym w formacie JPG</em>",
      "options": [
        "<",
        "=",
        ">"
      ],
      "correct": 2,
      "hint": "Format RAW zachowuje surowe, niemal nieskompresowane dane z matrycy aparatu, natomiast JPG stosuje silną kompresję stratną.",
      "explain": "Plik <strong>RAW</strong> zawiera pełne, nieskompresowane (lub bezstratnie spakowane) dane z matrycy i zajmuje wielokrotnie więcej miejsca niż skompresowany stratnie plik <strong>JPG</strong>. Zatem znak to <strong>&gt;</strong>."
    },
    {
      "id": "fin21_9",
      "stage": "final21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "9",
        "page": 4
      },
      "q": "9. [Finał 2021] Odczytywanie tekstów \"na głos\" za pomocą aplikacji pakietu Office 365 umożliwia:",
      "options": [
        "A. czytnik immersyjny.",
        "B. rejestrator głosu.",
        "C. skaner audio.",
        "D. usługa siri."
      ],
      "correct": 0,
      "hint": "Jest to wbudowane w Word, OneNote i Teams narzędzie ułatwień dostępu wspierające czytanie ze zrozumieniem.",
      "explain": "<strong>Czytnik immersyjny</strong> (Immersive Reader) w pakiecie Microsoft 365 odczytuje tekst na głos, pozwala dostosować odstępy i wyróżniać sylaby lub części mowy."
    },
    {
      "id": "fin21_10",
      "stage": "final21",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "10",
        "page": 5
      },
      "q": "10. [Finał 2021] Nauczyciel podczas lekcji on-line wysłał do uczniów pytanie poprzez czat i poprosił ich o odpowiedź, pisząc na końcu ASAP. Oznacza to, że:",
      "options": [
        "A. jest to zadanie domowe.",
        "B. należy na nie odpowiedzieć jak najszybciej.",
        "C. pytanie jest tylko dla chętnych uczniów.",
        "D. wróci do niego na początku następnej lekcji."
      ],
      "correct": 1,
      "hint": "Rozwiń angielski akronim <em>As Soon As Possible</em>.",
      "explain": "Skrótowiec <strong>ASAP</strong> oznacza <em>As Soon As Possible</em>, czyli \"tak szybko, jak to możliwe\"."
    },
    {
      "id": "fin21_11",
      "stage": "final21",
      "cat": "bin",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "11",
        "page": 5
      },
      "q": "11. [Finał 2021] Angielskie słowo <em>googol</em> oznacza bardzo dużą liczbę, która jest równa:",
      "options": [
        "A. NaN (ang. Not a Number).",
        "B. nieskończoność.",
        "C. 2¹⁰⁰⁰.",
        "D. 10¹⁰⁰."
      ],
      "correct": 3,
      "hint": "To jedynka i sto zer w zapisie dziesiętnym (stąd też wzięła się nazwa wyszukiwarki Google).",
      "explain": "Liczba <strong>googol</strong> wynosi dokładnie <strong>10¹⁰⁰</strong> (jedynka ze stu zerami)."
    },
    {
      "id": "fin21_12_a",
      "stage": "final21",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "12.a",
        "page": 5
      },
      "q": "12a. [Finał 2021] Do pokazanego poniżej schematu blokowego algorytmu wprowadzono kolejno liczby dodatnie zakończone liczbą 0: <code>2, 4, 6, 4, 2, 1, 3, 5, 3, 1, 0</code>. Jaki będzie wynik jego działania?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, Podaj x, wynik = x, pętla Podaj x, jeśli x == 0 wypisz wynik i STOP, w przeciwnym razie jeśli x < wynik ustaw wynik = x i wróć po kolejną liczbę.",
        "caption": "Schemat blokowy algorytmu z zadania 12 (Finał wojewódzki IV 2021, str. 5).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"31\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"42\" x2=\"230\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,56 225,48 235,48\" fill=\"#334155\"/><polygon points=\"175,56 297,56 285,90 163,90\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"78\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"90\" x2=\"230\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,106 225,98 235,98\" fill=\"#334155\"/><rect x=\"170\" y=\"106\" width=\"120\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"128\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><line x1=\"230\" y1=\"140\" x2=\"230\" y2=\"164\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 225,156 235,156\" fill=\"#334155\"/><polygon points=\"175,164 297,164 285,198 163,198\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"186\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"198\" x2=\"230\" y2=\"218\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,218 225,210 235,210\" fill=\"#334155\"/><polygon points=\"230,218 296,244 230,270 164,244\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"249\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x == 0</text><polyline points=\"296,244 362,244 362,282\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"362,282 357,274 367,274\" fill=\"#334155\"/><text x=\"320\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,282 426,282 414,318 288,318\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"357\" y=\"305\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz wynik</text><line x1=\"357\" y1=\"318\" x2=\"357\" y2=\"346\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"357,346 352,338 362,338\" fill=\"#334155\"/><rect x=\"297\" y=\"346\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"357\" y=\"367\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"164,244 106,244 106,278\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"106,278 101,270 111,270\" fill=\"#334155\"/><text x=\"136\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"106,278 172,304 106,330 40,304\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"106\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x &lt; wynik</text><polyline points=\"172,304 226,304 226,342\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,342 221,334 231,334\" fill=\"#334155\"/><text x=\"192\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"172\" y=\"342\" width=\"108\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"364\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><polyline points=\"40,304 14,304 14,152 230,152\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,152 222,147 222,157\" fill=\"#334155\"/><text x=\"22\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"172,359 14,359 14,304\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "type": "text",
      "accepted": [
        "1"
      ],
      "placeholder": "Wpisz wynik liczbowy",
      "hint": "Pierwsza liczba trafia do zmiennej wynik, a każda kolejna zastępuje ją tylko wtedy, gdy jest ostro mniejsza (x < wynik); zero kończy pętlę bez aktualizacji wyniku.",
      "explain": "Zmienna <code>wynik</code> startuje od pierwszej liczby (2) i przyjmuje mniejszą wartość przy napotkaniu liczby <strong>1</strong>. Zero kończy pętlę w pierwszym warunku <code>x == 0</code>, więc na końcu wypisane zostaje <strong>1</strong>."
    },
    {
      "id": "fin21_12_b",
      "stage": "final21",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "12.b",
        "page": 5
      },
      "q": "12b. [Finał 2021] Które zdanie najdokładniej opisuje działanie tego algorytmu?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, Podaj x, wynik = x, pętla Podaj x, jeśli x == 0 wypisz wynik i STOP, w przeciwnym razie jeśli x < wynik ustaw wynik = x i wróć po kolejną liczbę.",
        "caption": "Schemat blokowy algorytmu z zadania 12 (Finał wojewódzki IV 2021, str. 5).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"31\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"42\" x2=\"230\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,56 225,48 235,48\" fill=\"#334155\"/><polygon points=\"175,56 297,56 285,90 163,90\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"78\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"90\" x2=\"230\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,106 225,98 235,98\" fill=\"#334155\"/><rect x=\"170\" y=\"106\" width=\"120\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"128\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><line x1=\"230\" y1=\"140\" x2=\"230\" y2=\"164\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 225,156 235,156\" fill=\"#334155\"/><polygon points=\"175,164 297,164 285,198 163,198\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"186\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"198\" x2=\"230\" y2=\"218\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,218 225,210 235,210\" fill=\"#334155\"/><polygon points=\"230,218 296,244 230,270 164,244\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"249\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x == 0</text><polyline points=\"296,244 362,244 362,282\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"362,282 357,274 367,274\" fill=\"#334155\"/><text x=\"320\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,282 426,282 414,318 288,318\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"357\" y=\"305\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz wynik</text><line x1=\"357\" y1=\"318\" x2=\"357\" y2=\"346\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"357,346 352,338 362,338\" fill=\"#334155\"/><rect x=\"297\" y=\"346\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"357\" y=\"367\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"164,244 106,244 106,278\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"106,278 101,270 111,270\" fill=\"#334155\"/><text x=\"136\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"106,278 172,304 106,330 40,304\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"106\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x &lt; wynik</text><polyline points=\"172,304 226,304 226,342\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,342 221,334 231,334\" fill=\"#334155\"/><text x=\"192\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"172\" y=\"342\" width=\"108\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"364\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><polyline points=\"40,304 14,304 14,152 230,152\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,152 222,147 222,157\" fill=\"#334155\"/><text x=\"22\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"172,359 14,359 14,304\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "options": [
        "A. Wyświetla najmniejszą liczbę w ciągu zakończonym liczbą 0.",
        "B. Wyświetla największą liczbę w ciągu zakończonym liczbą 0.",
        "C. Oblicza sumę wszystkich liczb przed zerem.",
        "D. Zlicza, ile liczb w ciągu jest większych od zera."
      ],
      "correct": 0,
      "hint": "Przeanalizuj kierunek nierówności w drugim rombie: <code>x &lt; wynik</code>.",
      "explain": "Warunek <code>x &lt; wynik</code> powoduje nadpisanie zmiennej tylko wtedy, gdy nowa liczba jest mniejsza od dotychczasowego minimum. Zatem algorytm <strong>wyświetla najmniejszą liczbę w ciągu zakończonym liczbą 0</strong>."
    },
    {
      "id": "fin21_12_c",
      "stage": "final21",
      "cat": "algo",
      "pts": 1,
      "source": {
        "file": "Final2021Test.pdf",
        "number": "12.c",
        "page": 5
      },
      "q": "12c. [Finał 2021] Czy algorytm będzie działał prawidłowo, jeśli wśród wprowadzonych liczb (z wyjątkiem ostatniego zera) będą liczby ujemne?",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 410",
        "wide": true,
        "ariaLabel": "Schemat blokowy: START, Podaj x, wynik = x, pętla Podaj x, jeśli x == 0 wypisz wynik i STOP, w przeciwnym razie jeśli x < wynik ustaw wynik = x i wróć po kolejną liczbę.",
        "caption": "Schemat blokowy algorytmu z zadania 12 (Finał wojewódzki IV 2021, str. 5).",
        "body": "<rect x=\"170\" y=\"10\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"230\" y=\"31\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"230\" y1=\"42\" x2=\"230\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,56 225,48 235,48\" fill=\"#334155\"/><polygon points=\"175,56 297,56 285,90 163,90\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"78\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"90\" x2=\"230\" y2=\"106\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,106 225,98 235,98\" fill=\"#334155\"/><rect x=\"170\" y=\"106\" width=\"120\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"230\" y=\"128\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><line x1=\"230\" y1=\"140\" x2=\"230\" y2=\"164\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,164 225,156 235,156\" fill=\"#334155\"/><polygon points=\"175,164 297,164 285,198 163,198\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"230\" y=\"186\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Podaj x</text><line x1=\"230\" y1=\"198\" x2=\"230\" y2=\"218\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,218 225,210 235,210\" fill=\"#334155\"/><polygon points=\"230,218 296,244 230,270 164,244\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"230\" y=\"249\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x == 0</text><polyline points=\"296,244 362,244 362,282\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"362,282 357,274 367,274\" fill=\"#334155\"/><text x=\"320\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"300,282 426,282 414,318 288,318\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"357\" y=\"305\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">Wypisz wynik</text><line x1=\"357\" y1=\"318\" x2=\"357\" y2=\"346\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"357,346 352,338 362,338\" fill=\"#334155\"/><rect x=\"297\" y=\"346\" width=\"120\" height=\"32\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"357\" y=\"367\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"164,244 106,244 106,278\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"106,278 101,270 111,270\" fill=\"#334155\"/><text x=\"136\" y=\"237\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"106,278 172,304 106,330 40,304\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"106\" y=\"309\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">x &lt; wynik</text><polyline points=\"172,304 226,304 226,342\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"226,342 221,334 231,334\" fill=\"#334155\"/><text x=\"192\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"172\" y=\"342\" width=\"108\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"226\" y=\"364\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">wynik = x</text><polyline points=\"40,304 14,304 14,152 230,152\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"230,152 222,147 222,157\" fill=\"#334155\"/><text x=\"22\" y=\"297\" font-size=\"12\" font-weight=\"700\" font-family=\"Segoe UI, system-ui, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"172,359 14,359 14,304\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>"
      },
      "options": [
        "A. TAK",
        "B. NIE"
      ],
      "correct": 0,
      "hint": "Zwróć uwagę, że zmienna wynik nie jest inicjowana zerem, lecz pierwszą wczytaną liczbą z danych wejściowych.",
      "explain": "Ponieważ <code>wynik</code> przyjmuje na starcie wartość pierwszej liczby ciągu, porównania <code>x &lt; wynik</code> działają poprawnie również dla liczb ujemnych (a zero nadal tylko zatrzymuje pętlę). Odpowiedź: <strong>TAK</strong>."
    },
    {
      "id": "rej22_6",
      "stage": "rejonowy22",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2022.pdf",
        "number": "6",
        "page": 2
      },
      "q": "6. [Etap rejonowy 2022] Najnowsza w chwili organizacji konkursu (styczeń 2022) wersja systemu operacyjnego Microsoft Windows jest oznaczona liczbą:",
      "options": [
        "A. 10.",
        "B. 11.",
        "C. 21.",
        "D. 22."
      ],
      "correct": 1,
      "hint": "Po wersji Windows 10 firma Microsoft pominęła numery pośrednie związane z rokiem wydania i wprowadziła kolejną liczbę naturalną.",
      "explain": "Po systemie Windows 10 (2015) Microsoft wydał jesienią 2021 roku system <strong>Windows 11</strong> (nie było wersji Windows 21 ani Windows 22)."
    },
    {
      "id": "rej22_22",
      "stage": "rejonowy22",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2022.pdf",
        "number": "22",
        "page": 8
      },
      "q": "22. [Etap rejonowy 2022] Przyporządkuj od lewej do prawej pokazane na rysunku pięć ikon aplikacji do spotkań online (1-5) do ich właściwych nazw:",
      "visual": {
        "type": "image",
        "src": "img/rej22-22-komunikatory.png",
        "width": 720,
        "height": 109,
        "alt": "Pięć kolorowych ikon aplikacji do prowadzenia spotkań wideo online ustawionych w jednym rzędzie od lewej do prawej.",
        "caption": "Ikony pięciu komunikatorów wideo z arkusza konkursowego (Etap rejonowy I 2022, zad. 22)."
      },
      "options": [
        "A. 1-Google Meet, 2-Click Meeting, 3-Microsoft Teams, 4-Microsoft Skype, 5-ZOOM Meetings",
        "B. 1-ZOOM Meetings, 2-Google Meet, 3-Microsoft Skype, 4-Microsoft Teams, 5-Click Meeting",
        "C. 1-Click Meeting, 2-Google Meet, 3-Microsoft Teams, 4-ZOOM Meetings, 5-Microsoft Skype",
        "D. 1-Google Meet, 2-Microsoft Teams, 3-Click Meeting, 4-Microsoft Skype, 5-ZOOM Meetings"
      ],
      "correct": 0,
      "hint": "Zwróć uwagę na litery wpisane w dwie środkowe ikony (T oraz S) i odróżnij kolorową kamerę Google od białej kamery na niebieskim tle.",
      "explain": "Kolejno od lewej: 1. kolorowa kamera w kwadracie to <strong>Google Meet</strong>, 2. zielony okrąg ze strzałką kursora (kształt litery Q/lupy) to <strong>Click Meeting</strong>, 3. fioletowe sylwetki z literą T to <strong>Microsoft Teams</strong>, 4. niebieskie koło z literą S to <strong>Microsoft Skype</strong>, 5. niebieski zaokrąglony kwadrat z białą kamerą to <strong>ZOOM Meetings</strong>."
    },
    {
      "id": "rej22_23",
      "stage": "rejonowy22",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2022.pdf",
        "number": "23",
        "page": 8
      },
      "q": "23. [Etap rejonowy 2022] Laptop nauczyciela na pierwszej lekcji w szkole po edukacji zdalnej wymagał podpięcia kabla sieciowego oraz konfiguracji projektora. Które gniazdo na zdjęciu (licząc od lewej strony) służy do podłączenia kabla sieciowego oraz jaki tryb pracy karty graficznej powinien wybrać nauczyciel, aby na projektorze stale wyświetlać zdjęcie do opisu, a na ekranie laptopa jednocześnie sprawdzać frekwencję w e-dzienniku?",
      "visual": {
        "type": "image",
        "src": "img/rej22-23-porty-laptop.png",
        "width": 680,
        "height": 256,
        "alt": "Zbliżenie bocznej krawędzi obudowy laptopa z szeregiem gniazd połączeniowych i piktogramami nad nimi.",
        "caption": "Gniazda połączeniowe na krawędzi laptopa z arkusza konkursowego (Etap rejonowy I 2022, zad. 23)."
      },
      "options": [
        "A. Pierwsze gniazdo od lewej oraz tryb: duplikuj",
        "B. Drugie gniazdo od lewej (nad nim symbol strzałek sieci) oraz tryb: rozszerz",
        "C. Piąte gniazdo od lewej (USB) oraz tryb: rozszerz",
        "D. Drugie gniazdo od lewej oraz tryb: tylko projektor"
      ],
      "correct": 1,
      "hint": "Szukaj szerokiego gniazda Ethernet (RJ-45) przypominającego wtyk telefoniczny z zatrzaskiem oraz trybu dwóch niezależnych pulpitów (Win + P).",
      "explain": "Drugie gniazdo od lewej (z ikoną dwukierunkowej strzałki sieciowej) to port <strong>Ethernet RJ-45</strong> na kabel sieciowy. Aby na projektorze i na laptopie widzieć różne okna jednocześnie, wybieramy tryb <strong>rozszerz</strong> (tryb <em>duplikuj</em> pokazałby uczniom dziennik)."
    },
    {
      "id": "fin22_4",
      "stage": "final22",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2022Test.pdf",
        "number": "4",
        "page": 2
      },
      "q": "4. [Finał 2022] Poniżej znajduje się kilka informacji dotyczących grafiki komputerowej. Zaznacz zdanie, które jest FAŁSZYWE:",
      "options": [
        "A. Duszki w programie Scratch mogą być zapisywane w grafice wektorowej.",
        "B. Pliki HEIC znane jako zdjęcia zrobione iPhonem to obrazy rastrowe zapisane w formacie HEIF (ang. High Efficiency Image Format).",
        "C. Blender jest programem do modelowania i renderowania obrazów oraz animacji trójwymiarowych.",
        "D. Szybkość wydruku na drukarce 3D podłączonej do komputera zależy od karty graficznej zainstalowanej w tym komputerze."
      ],
      "correct": 3,
      "hint": "Zastanów się, co fizycznie ogranicza tempo nakładania warstw plastiku (filamentu) przez głowicę drukarki 3D.",
      "explain": "Prędkość druku 3D zależy od mechaniki drukarki, średnicy dyszy, wysokości warstwy oraz parametrów pociętego modelu (G-code), a nie od wydajności karty graficznej komputera. Zdania A, B i C są prawdziwe."
    },
    {
      "id": "fin22_7",
      "stage": "final22",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "Final2022Test.pdf",
        "number": "7",
        "page": 3
      },
      "q": "7. [Finał 2022] Który z pokazanych poniżej czterech przewodów (licząc od lewej strony) umożliwia podłączenie skanera bezpośrednio do komputera?",
      "visual": {
        "type": "image",
        "src": "img/fin22-7-przewody.png",
        "width": 780,
        "height": 123,
        "alt": "Cztery zdjęcia przewodów i wtyczek komputerowych ułożone w jednym rzędzie od lewej do prawej.",
        "caption": "Cztery przewody połączeniowe z arkusza konkursowego (Finał wojewódzki III 2022, zad. 7)."
      },
      "options": [
        "A. Przewód 1 (pierwszy od lewej)",
        "B. Przewód 2 (drugi od lewej)",
        "C. Przewód 3 (trzeci od lewej)",
        "D. Przewód 4 (czwarty od lewej)"
      ],
      "correct": 3,
      "hint": "Odrzuć kolejno przewód do przesyłania obrazu i dźwięku do monitora, niebieski kabel sieciowy ze złączami RJ-45 oraz 9-pinowe złącze szeregowe.",
      "explain": "Kolejno od lewej: 1. wtyk HDMI (obraz i dźwięk), 2. przewód Ethernet RJ-45 (sieć komputerowa), 3. 9-pinowe złącze szeregowe RS-232 (DE-9), 4. czarny przewód <strong>USB</strong> (typu A na typ B), którym bezpośrednio podłącza się skaner lub drukarkę do komputera."
    },
    {
      "id": "fin22_12",
      "stage": "final22",
      "cat": "excel",
      "pts": 1,
      "source": {
        "file": "Final2022Test.pdf",
        "number": "12",
        "page": 5
      },
      "q": "12. [Finał 2022] W informatyce wykorzystuje się dzielenie całkowite div, np. 19 div 5 = 3. Jaką formułę należy wprowadzić do komórki C1 arkusza kalkulacyjnego, aby otrzymać wynik dzielenia całkowitego liczby z komórki A1 przez liczbę z komórki B1?",
      "visual": {
        "type": "excel",
        "cols": [
          "A",
          "B",
          "C"
        ],
        "rows": [
          {
            "n": 1,
            "cells": [
              "19",
              "5",
              ""
            ]
          }
        ],
        "activeCell": "C1",
        "caption": "Wiersz 1 arkusza kalkulacyjnego z liczbami 19 w A1, 5 w B1 i aktywną pustą komórką C1 (Finał wojewódzki III 2022, zad. 12)."
      },
      "options": [
        "A. =A1//B1",
        "B. =CZ.CAŁK.DZIELENIA(A1;B1)",
        "C. =DIV(A1;B1)",
        "D. =ZAOKR(A1/B1)"
      ],
      "correct": 1,
      "hint": "Operator // pochodzi z Pythona, a funkcja ZAOKR zaokrągla wynik zamiast ucinać część ułamkową. Szukaj polskiej nazwy funkcji zwracającej część całkowitą dzielenia.",
      "explain": "W polskim MS Excel i LibreOffice Calc dzielenie całkowite realizuje funkcja <strong><code>=CZ.CAŁK.DZIELENIA(A1;B1)</code></strong> (dla 19 i 5 zwraca 3). Operator <code>//</code> działa w Pythonie, funkcja <code>=DIV()</code> w Excelu nie istnieje, a <code>=ZAOKR(19/5; 0)</code> zaokrągliłoby 3,8 do 4."
    },
    {
      "id": "rej23_1",
      "stage": "rejonowy23",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "1",
        "page": 2
      },
      "q": "1. [Etap rejonowy 2023] Widoczny na zrzucie ekranu „Szybki dostęp” w systemie Microsoft Windows odnosi się do:",
      "visual": {
        "type": "image",
        "src": "img/rej23-1-szybki-dostep.png",
        "width": 720,
        "height": 458,
        "alt": "Okno Eksploratora plików systemu Windows z panelem nawigacji po lewej stronie oraz ikonami Pulpitu po prawej.",
        "caption": "Okno Eksploratora plików z arkusza konkursowego (Etap rejonowy I 2023, zad. 1)."
      },
      "options": [
        "A. aplikacji w panelu sterowania.",
        "B. drukarek i skanerów.",
        "C. plików i folderów.",
        "D. stron internetowych ostatnio odwiedzanych."
      ],
      "correct": 2,
      "hint": "Przyjrzyj się lewemu panelowi Eksploratora plików, gdzie znajduje się gałąź z ikoną niebieskiej gwiazdki oraz zawartość przypinana przez użytkownika.",
      "explain": "Sekcja <strong>Szybki dostęp</strong> w Eksploratorze plików Windows gromadzi przypięte i ostatnio używane <strong>foldery oraz pliki</strong>, aby można było otwierać je jednym kliknięciem."
    },
    {
      "id": "rej23_3",
      "stage": "rejonowy23",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "3",
        "page": 2
      },
      "q": "3. [Etap rejonowy 2023] Wskazany fragment tekstu w ramce (pochodzący z zadania 2 tego samego arkusza) został:",
      "visual": {
        "type": "image",
        "src": "img/rej23-3-ramka-tekst.png",
        "width": 720,
        "height": 203,
        "alt": "Ramka z pięciowierszowym tekstem definicji z arkusza konkursowego ułożonym względem lewej i prawej krawędzi obramowania.",
        "caption": "Tekst w ramce z arkusza konkursowego (Etap rejonowy I 2023, zad. 3)."
      },
      "options": [
        "A. wyjustowany.",
        "B. wyrównany do lewej.",
        "C. wyrównany do prawej.",
        "D. wyśrodkowany."
      ],
      "correct": 3,
      "hint": "Spójrz szczególnie na ostatni, krótszy wiersz tekstu w ramce oraz na symetrię lewych i prawych marginesów każdego wiersza.",
      "explain": "Wszystkie wiersze (w tym krótszy wiersz ostatni) leżą dokładnie pośrodku szerokości ramki z równymi odstępami po obu stronach, więc tekst został <strong>wyśrodkowany</strong> (gdyby był wyjustowany, ostatni wiersz przylegałby do lewej krawędzi)."
    },
    {
      "id": "rej23_8",
      "stage": "rejonowy23",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "8",
        "page": 4
      },
      "q": "8. [Etap rejonowy 2023] Dla jakiego elementu jednostki centralnej komputera zostało otwarte okno informacyjne pokazane na zrzucie ekranu?",
      "visual": {
        "type": "image",
        "src": "img/rej23-8-nvidia-info.png",
        "width": 640,
        "height": 687,
        "alt": "Okno dialogowe Informacje o systemie z pozycją Quadro RTX 4000 po lewej i listą parametrów po prawej.",
        "caption": "Okno Informacje o systemie z arkusza konkursowego (Etap rejonowy I 2023, zad. 8)."
      },
      "options": [
        "A. Dysk SSD komputera",
        "B. Karta graficzna",
        "C. Pamięć operacyjna RAM",
        "D. System operacyjny"
      ],
      "correct": 1,
      "hint": "Zwróć uwagę na nazwę producenta w nagłówku (NVIDIA), model Quadro RTX 4000 oraz parametry „Odrębna pamięć graficzna 8192 MB GDDR6” i „Magistrala PCI Express x16”.",
      "explain": "Okno dotyczy <strong>karty graficznej</strong> (NVIDIA Quadro RTX 4000 z pamięcią wideo GDDR6 podłączonej do złącza PCI Express x16). Informacja o Windows Server 2019 w górnej części służy tu tylko jako kontekst środowiska pracy karty."
    },
    {
      "id": "rej23_14",
      "stage": "rejonowy23",
      "cat": "logic",
      "pts": 4,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "14",
        "page": 7
      },
      "q": "14. [Etap rejonowy 2023] Rozwiąż sześć haseł krzyżówki informatycznej (w nawiasie podano liczbę liter).<br><strong>Pionowo:</strong> (1) jednostka informacji (4 litery), (2) klawisz umożliwiający przechodzenie między komórkami w tabeli (3 litery), (3) przeglądarka internetowa firmy Apple (6 liter).<br><strong>Poziomo:</strong> (4) kiedy brak internetu jesteśmy ...-line (3 litery), (5) fotograficzny serwis społecznościowy (9 liter), (6) serce-mózg komputera (8 liter).<br>Który zestaw zawiera wszystkie sześć poprawnych haseł?",
      "options": [
        "A. Pionowo: BAJT, TAB, SAFARI | Poziomo: OFF, INSTAGRAM, PROCESOR",
        "B. Pionowo: BIT, TAB, SAFARI | Poziomo: OFF, INSTAGRAM, PROCESOR",
        "C. Pionowo: BAJT, ALT, CHROME | Poziomo: OFF, INSTAGRAM, PROCESOR",
        "D. Pionowo: BAJT, TAB, EDGE | Poziomo: OUT, PINTEREST, DYSK"
      ],
      "correct": 0,
      "hint": "Odrzuć zestawy, w których nie zgadza się liczba liter w hasłach (np. 3-literowy BIT zamiast 4-literowej jednostki) albo nazwa przeglądarki nie należy do firmy Apple.",
      "explain": "Poprawne hasła to: pionowo <strong>BAJT</strong> (4 litery), <strong>TAB</strong> (3 litery), <strong>SAFARI</strong> (6 liter, przeglądarka Apple) oraz poziomo <strong>OFF</strong> (off-line, 3 litery), <strong>INSTAGRAM</strong> (9 liter), <strong>PROCESOR</strong> (8 liter). Uwaga: w oryginalnym PDF siatka dla hasła SAFARI miała błąd drukarski (brakowało dwóch kratek dla liter A oraz I), dlatego podano pełne długości haseł zgodnie z oficjalnym kluczem."
    },
    {
      "id": "rej23_15",
      "stage": "rejonowy23",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "15",
        "page": 7
      },
      "q": "15. [Etap rejonowy 2023] Aplikacją do obróbki wideo firmy Microsoft jest:",
      "options": [
        "A. każda wymieniona obok.",
        "B. Clipchamp.",
        "C. Edytor wideo.",
        "D. Movie Maker."
      ],
      "correct": 0,
      "hint": "Przypomnij sobie kolejno program znany ze starszych wersji Windows (7/8), wbudowaną aplikację z Windows 10 oraz nowszy edytor włączony do Windows 11.",
      "explain": "Wszystkie trzy programy należały lub należą do oferty firmy Microsoft: klasyczny <strong>Windows Movie Maker</strong>, wbudowany w Windows 10 <strong>Edytor wideo</strong> (w aplikacji Zdjęcia) oraz przejęty przez Microsoft i wbudowany w Windows 11 <strong>Clipchamp</strong>."
    },
    {
      "id": "rej23_18",
      "stage": "rejonowy23",
      "cat": "algo",
      "pts": 2,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "18",
        "page": 8
      },
      "q": "18. [Etap rejonowy 2023] Wpisz po przecinku liczby A, B oraz C ze skryptu w języku Scratch, jeśli po jego wykonaniu duszek narysował pokazaną figurę złożoną z dwóch jednakowych trójkątów równobocznych (przechodząc po każdej z linii dokładnie jeden raz).",
      "visual": {
        "type": "group",
        "caption": "Skrypt Scratch z trzema ukrytymi parametrami A, B, C oraz narysowana figura (Etap rejonowy I 2023, zad. 18).",
        "items": [
          {
            "type": "scratch",
            "ariaLabel": "Skrypt Scratch: kiedy kliknięto zieloną flagę, wyczyść wszystko, przyłóż pisak, ustaw kierunek na 90, powtórz A razy: powtórz B razy (przesuń o 100 kroków, obróć w lewo o C stopni), następnie obróć w prawo o 180 stopni, zatrzymaj wszystko.",
            "caption": "Skrypt w języku Scratch",
            "blocks": [
              {
                "kind": "hat",
                "cat": "events",
                "text": "kiedy kliknięto ⚑"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "wyczyść wszystko"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "Przyłóż pisak"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "ustaw kierunek na [90]"
              },
              {
                "kind": "c-start",
                "cat": "control",
                "text": "powtórz [A] razy"
              },
              {
                "kind": "c-start",
                "cat": "control",
                "text": "powtórz [B] razy"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "przesuń o [100] kroków"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "obróć ↺ o [C] stopni"
              },
              {
                "kind": "c-end",
                "cat": "control"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "obróć ↻ o [180] stopni"
              },
              {
                "kind": "c-end",
                "cat": "control"
              },
              {
                "kind": "cap",
                "cat": "control",
                "text": "zatrzymaj [wszystko ▾]"
              }
            ]
          },
          {
            "type": "svg",
            "viewBox": "0 0 260 220",
            "ariaLabel": "Rysunek dwóch stykających się w jednym wierzchołku trójkątów równobocznych o poziomych podstawach: lewy skierowany w górę, prawy w dół.",
            "caption": "Narysowana figura",
            "body": "<polygon points=\"30,110 130,110 80,23.4\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"130,110 230,110 180,196.6\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>"
          }
        ]
      },
      "type": "text",
      "accepted": [
        "2, 3, 120",
        "2,3,120",
        "2 3 120"
      ],
      "placeholder": "Wpisz 3 liczby po przecinku (A, B, C)",
      "hint": "Zewnętrzna pętla A odpowiada za liczbę pojedynczych trójkątów, wewnętrzna pętla B za liczbę boków jednego trójkąta, a kąt obrotu zewnętrznego C to 360 stopni podzielone przez B.",
      "explain": "Rysunek składa się z <strong>2</strong> trójkątów (<code>A = 2</code>). Każdy trójkąt ma <strong>3</strong> boki (<code>B = 3</code>), więc po narysowaniu boku duszek obraca się o kąt zewnętrzny trójkąta równobocznego: <code>360° / 3 = <strong>120°</strong></code> (<code>C = 120</code>). Obrót o 180° po zamknięciu pierwszego trójkąta odwraca duszka przed narysowaniem drugiego."
    },
    {
      "id": "rej23_20_5g",
      "stage": "rejonowy23",
      "cat": "hw",
      "pts": 1,
      "source": {
        "file": "EtapRejonowy2023.pdf",
        "number": "20",
        "page": 8
      },
      "q": "20. [Etap rejonowy 2023] Ostatnie lata przyniosły ogromny rozwój telefonii komórkowej, dzięki czemu dostęp do internetu w smartfonach jest coraz szybszy. Jak nazywa się najnowsza w chwili powstania arkusza (styczeń 2023) technologia transmisji danych w tej dziedzinie?",
      "options": [
        "A. H+",
        "B. LTE",
        "C. 5G",
        "D. Żadna z odpowiedzi wymienionych obok nie jest prawidłowa"
      ],
      "correct": 2,
      "hint": "Chodzi o piątą generację sieci komórkowych, nowszą od standardów 3G (HSPA+/H+) oraz 4G (LTE).",
      "explain": "Kolejne generacje sieci komórkowych to 3G (m.in. H+), 4G (LTE) oraz najnowsza komercyjnie wdrażana piąta generacja sieci mobilnej, czyli <strong>5G</strong>."
    },
    {
      "id": "fin23_2_alfa",
      "stage": "final23",
      "cat": "app",
      "pts": 1,
      "source": {
        "file": "Final2023Test.pdf",
        "number": "2",
        "page": 2
      },
      "q": "2. [Finał 2023] Który z formatów graficznych widocznych w menu „Zapisz jako” programu Paint pozwala zapisać plik z tzw. kanałem alfa (ang. alpha channel), czyli przezroczystością?",
      "visual": {
        "type": "image",
        "src": "img/fin23-2-zapisz-jako.png",
        "width": 720,
        "height": 284,
        "alt": "Menu Zapisz jako w programie graficznym pokazujące trzy formaty zapisu obrazu wraz z opisami.",
        "caption": "Menu Zapisz jako w programie MS Paint z arkusza konkursowego (Finał wojewódzki III 2023, zad. 2)."
      },
      "options": [
        "A. Obraz PNG",
        "B. Obraz JPEG",
        "C. Obraz BMP",
        "D. Żaden z powyższych formatów nie obsługuje przezroczystości"
      ],
      "correct": 0,
      "hint": "Odrzuć stratny format do fotografii (JPEG) oraz nieskompresowaną mapę bitową (BMP) i zwróć uwagę na miniaturową szachownicę widoczną za kwiatkiem na ikonie pierwszego formatu.",
      "explain": "Format <strong>PNG</strong> (Portable Network Graphics) obsługuje bezstratną kompresję i kanał alfa (płynną przezroczystość). Standardowy JPEG ani klasyczny 24-bitowy BMP nie przechowują przezroczystości."
    },
    {
      "id": "fin23_4_porty",
      "stage": "final23",
      "cat": "hw",
      "pts": 2,
      "source": {
        "file": "Final2023Test.pdf",
        "number": "4",
        "page": 3
      },
      "q": "4. [Finał 2023] Bajtek podłączył już klawiaturę i myszkę (gniazda nr 1). Wykorzystując zdjęcie tylnego panelu płyty głównej, wskaż poprawne przyporządkowanie portów oznaczonych numerami od 2 do 6 do urządzeń: Monitor, Sieć komputerowa, Drukarka, Głośniki i mikrofon, Projektor.",
      "visual": {
        "type": "image",
        "src": "img/fin23-4-porty.png",
        "width": 720,
        "height": 248,
        "alt": "Zdjęcie tylnego panelu płyty głównej komputera stacjonarnego z gniazdami ponumerowanymi od 1 do 6.",
        "caption": "Tylny panel złączy płyty głównej z numerami 1-6 (Finał wojewódzki III 2023, zad. 4)."
      },
      "options": [
        "A. Monitor: 2 (lub 3), Sieć: 5, Drukarka: 4, Głośniki i mikrofon: 6, Projektor: 3 (lub 2)",
        "B. Monitor: 5, Sieć: 4, Drukarka: 3, Głośniki i mikrofon: 6, Projektor: 2",
        "C. Monitor: 2, Sieć: 4, Drukarka: 5, Głośniki i mikrofon: 3, Projektor: 6",
        "D. Monitor: 3, Sieć: 6, Drukarka: 4, Głośniki i mikrofon: 5, Projektor: 2"
      ],
      "correct": 0,
      "hint": "Rozpoznaj od prawej trzy kolorowe gniazda mini-jack do dźwięku (6), prostokątne gniazda USB (4), szerokie gniazdo sieciowe Ethernet nad nimi (5) oraz dwa złącza obrazu (2 i 3).",
      "explain": "Na panelu znajdują się kolejno: 1 - PS/2 (klawiatura i mysz), 2 - niebieskie złącze VGA/D-Sub (obraz: monitor lub projektor), 3 - białe złącze DVI-D (obraz: monitor lub projektor), 4 - porty USB (drukarka), 5 - gniazdo Ethernet RJ-45 (sieć komputerowa), 6 - trzy kolorowe gniazda mini-jack audio (głośniki i mikrofon). Klucz dopuszcza zamiennie 2 i 3 dla monitora i projektora."
    },
    {
      "id": "fin23_9",
      "stage": "final23",
      "cat": "logic",
      "pts": 2,
      "source": {
        "file": "Final2023Test.pdf",
        "number": "9",
        "page": 5
      },
      "q": "9. [Finał 2023] W 11-cyfrowym numerze PESEL pierwsze 10 cyfr mnożymy kolejno przez wagi 1-3-7-9-1-3-7-9-1-3, sumujemy wyłącznie cyfry jedności otrzymanych iloczynów, a następnie obliczamy cyfrę kontrolną jako (10 - ostatnia cyfra sumy) mod 10. 10. cyfra oznacza płeć (parzysta = K, nieparzysta = M).<br>Wyznacz brakujące pola dla dwóch numerów PESEL:<br>(1) Pierwsze 10 cyfr: <code>2 3 2 3 0 9 4 3 2 1</code> (podaj 11. cyfrę kontrolną i płeć)<br>(2) Numer: <code>2 3 2 3 0 9 1 2 [?] 0 3</code> (podaj brakującą 9. cyfrę oraz płeć)<br>Wpisz cztery wartości po przecinku w kolejności: cyfra1, płeć1, cyfra2, płeć2.",
      "type": "text",
      "accepted": [
        "1, M, 3, K",
        "1,M,3,K",
        "1 M 3 K"
      ],
      "placeholder": "Wpisz po przecinku: cyfra1, płeć1, cyfra2, płeć2",
      "hint": "W pierwszym numerze zsumuj ostatnie cyfry iloczynów dla 10 znanych cyfr, a w drugim policz sumę 9 znanych składników i dobierz cyfrę dla wagi 1 tak, aby po odjęciu od 10 wyszło 3.",
      "explain": "Numer (1): iloczyny z wagami 1,3,7,9,1,3,7,9,1,3 dają cyfry jedności <code>2+9+4+7+0+7+8+7+2+3 = 49</code>. Od 10 odejmujemy 9, co daje cyfrę kontrolną <strong>1</strong>; 10. cyfra to 1 (nieparzysta), czyli płeć <strong>M</strong>. Numer (2): znane 9 składników daje <code>2+9+4+7+0+7+7+8+0 = 44</code>. Aby cyfra kontrolna wynosiła 3, ostatnia cyfra sumy musi być równa 7 (<code>10 - 7 = 3</code>), więc 9. cyfra (mnożona przez 1) to <strong>3</strong>; 10. cyfra to 0 (parzysta), czyli płeć <strong>K</strong>."
    },
    {
      "id": "fin23_12",
      "stage": "final23",
      "cat": "algo",
      "pts": 3,
      "source": {
        "file": "Final2023Test.pdf",
        "number": "12",
        "page": 6
      },
      "q": "12. [Finał 2023] Poniższy schemat blokowy powinien wypisywać największą liczbę spośród i (i > 0) podanych liczb całkowitych (np. dla i = 5 oraz liczb: 1, 0, 1, 2, 1 algorytm wypisze 2). Podaj po przecinku trzy brakujące elementy oznaczone jako [1], [2], [3].",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 470 452",
        "wide": true,
        "ariaLabel": "Schemat blokowy algorytmu wyznaczającego maksimum: START, Wprowadź i, Wprowadź [1], pętla z warunkiem i == [2] wypisująca po prawdzie m i kończąca algorytm, a po fałszu wczytująca x, porównująca x [3] m, ustawiająca m = x i zmniejszająca i o 1.",
        "caption": "Schemat blokowy algorytmu szukania maksimum z trzema lukami [1], [2], [3] (Finał wojewódzki III 2023, zad. 12).",
        "body": "<rect x=\"155\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"215\" y=\"32\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">START</text><line x1=\"215\" y1=\"44\" x2=\"215\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,62 210,54 220,54\" fill=\"#334155\"/><polygon points=\"155,62 285,62 273,96 143,96\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"214\" y=\"84\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Wprowadź i</text><line x1=\"215\" y1=\"96\" x2=\"215\" y2=\"114\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,114 210,106 220,106\" fill=\"#334155\"/><polygon points=\"148,114 292,114 280,148 136,148\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"214\" y=\"136\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">Wprowadź [1]</text><line x1=\"215\" y1=\"148\" x2=\"215\" y2=\"178\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,178 210,170 220,170\" fill=\"#334155\"/><polygon points=\"215,178 285,208 215,238 145,208\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"215\" y=\"213\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">i == [2]</text><polyline points=\"285,208 395,208 395,248\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"395,248 390,240 400,240\" fill=\"#334155\"/><text x=\"308\" y=\"201\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">T</text><polygon points=\"340,248 460,248 448,284 328,284\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"394\" y=\"271\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Wypisz m</text><line x1=\"395\" y1=\"284\" x2=\"395\" y2=\"314\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"395,314 390,306 400,306\" fill=\"#334155\"/><rect x=\"335\" y=\"314\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"395\" y=\"336\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">STOP</text><line x1=\"215\" y1=\"238\" x2=\"215\" y2=\"262\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,262 210,254 220,254\" fill=\"#334155\"/><text x=\"226\" y=\"254\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">N</text><polygon points=\"155,262 285,262 273,296 143,296\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"214\" y=\"284\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">Wprowadź x</text><line x1=\"215\" y1=\"296\" x2=\"215\" y2=\"316\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,316 210,308 220,308\" fill=\"#334155\"/><polygon points=\"215,316 285,346 215,376 145,346\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"215\" y=\"351\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">x [3] m</text><polyline points=\"285,346 335,346 335,382\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"335,382 330,374 340,374\" fill=\"#334155\"/><text x=\"304\" y=\"339\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">T</text><rect x=\"290\" y=\"382\" width=\"90\" height=\"34\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"335\" y=\"404\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">m = x</text><polyline points=\"335,416 335,436 66,436 66,300\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"66,300 61,308 71,308\" fill=\"#334155\"/><polyline points=\"145,346 66,346\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"122\" y=\"339\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">N</text><rect x=\"18\" y=\"264\" width=\"96\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"66\" y=\"287\" text-anchor=\"middle\" font-family=\"Segoe UI, system-ui, sans-serif\" font-size=\"13.5\" font-weight=\"600\" fill=\"#0f172a\">i = i - 1</text><polyline points=\"66,264 66,163 215,163\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,163 207,158 207,168\" fill=\"#334155\"/>"
      },
      "type": "text",
      "accepted": [
        "m, 1, >",
        "m,1,>",
        "m 1 >",
        "m, 1, >=",
        "m,1,>=",
        "m 1 >="
      ],
      "placeholder": "Wpisz 3 elementy po przecinku: [1], [2], [3]",
      "hint": "Pierwsza wczytana liczba z ciągu staje się wstępnym maksimum, więc przed wejściem do pętli jedna z i liczb jest już odczytana.",
      "explain": "Po wczytaniu liczby elementów <code>i</code> wczytujemy pierwszą wartość jako wstępne maksimum <strong><code>m</code></strong> ([1] = <code>m</code>). Ponieważ w pętli wczytujemy pozostałe <code>i - 1</code> liczb, pętla kończy się, gdy <code>i == <strong>1</strong></code> ([2] = <code>1</code>). Maksimum aktualizujemy (<code>m = x</code>), gdy nowa liczba jest większa od dotychczasowego maksimum: <code>x <strong>&gt;</strong> m</code> (klucz dopuszcza też <code>&gt;=</code>)."
    },
    {
      "id": "ark_szkolny24_4",
      "stage": "szkolny24",
      "cat": "excel",
      "pts": 1,
      "q": "Formuła <code>=$A$1/$A$2</code> z komórki A3 została wypełniona w dół kolumny arkusza kalkulacyjnego. Jakie formaty liczb zastosowano kolejno w komórkach A4, A5 i A6?",
      "hint": "Zauważ, że wszystkie komórki przechowują tę samą wartość 0,25, a zmienia się wyłącznie sposób jej wyświetlania.",
      "explain": "Wszystkie trzy komórki przechowują ułamek 0,25 (1/4): w A4 użyto formatu <strong>Ułamkowe</strong>, w A5 <strong>Procentowe</strong> (25,00%), a w A6 <strong>Czas</strong> (0,25 doby = 06:00:00).",
      "source": {
        "file": "EtapSzkolnyTest2024.pdf",
        "number": "4",
        "page": 3
      },
      "options": [
        "A4: Liczbowe, A5: Walutowe, A6: Data krótka",
        "A4: Procentowe, A5: Ułamkowe, A6: Data długa",
        "A4: Ułamkowe, A5: Naukowe, A6: Liczbowe",
        "A4: Ułamkowe, A5: Procentowe, A6: Czas"
      ],
      "correct": 3,
      "visual": {
        "type": "image",
        "src": "img/sz24-4-formaty.png",
        "width": 860,
        "height": 466,
        "alt": "Kolumna A arkusza kalkulacyjnego z komórkami A1 do A6 oraz rozwinięta lista dostępnych formatów liczb w MS Excel.",
        "caption": "Komórki A1:A6 oraz lista formatów liczb w arkuszu kalkulacyjnym (Etap szkolny XI 2024, zad. 4)."
      }
    },
    {
      "id": "ark_szkolny24_11",
      "stage": "szkolny24",
      "cat": "app",
      "pts": 1,
      "q": "Na ilustracji znajdują się trzy ikony (kolejno od lewej: I, II, III). Które przyporządkowanie łączy je poprawnie z opisanymi usługami i grą: chatbot firmy OpenAI, gra survivalowa Mojang Studios oraz platforma Steam?",
      "hint": "Zwróć uwagę na charakterystyczne symbole: zieloną kwadratową twarz oraz koło z mechanizmem korbowym.",
      "explain": "Kolejno od lewej: I to logo <strong>OpenAI / ChatGPT</strong>, II to zielona twarz Creepera z gry <strong>Minecraft</strong> (Mojang Studios), a III to logo platformy <strong>Steam</strong>.",
      "source": {
        "file": "EtapSzkolnyTest2024.pdf",
        "number": "11",
        "page": 5
      },
      "options": [
        "I: Steam, II: Minecraft, III: ChatGPT (OpenAI)",
        "I: ChatGPT (OpenAI), II: Minecraft, III: Steam",
        "I: Minecraft, II: ChatGPT (OpenAI), III: Steam",
        "I: ChatGPT (OpenAI), II: Steam, III: Minecraft"
      ],
      "correct": 1,
      "visual": {
        "type": "image",
        "src": "img/sz24-11-ikony.png",
        "width": 760,
        "height": 86,
        "alt": "Trzy ikony programów i usług ustawione w jednym rzędzie od lewej do prawej.",
        "caption": "Trzy ikony do dopasowania od lewej do prawej: I, II oraz III (Etap szkolny XI 2024, zad. 11)."
      }
    },
    {
      "id": "ark_szkolny24_12",
      "stage": "szkolny24",
      "cat": "hw",
      "pts": 1,
      "q": "W arkuszu konkursowym z listopada 2024 r. zapytano: „System operacyjny Microsoft Windows w wersji 11 pojawił się:”. Która odpowiedź była wówczas poprawna?",
      "hint": "Przypomnij sobie rok oficjalnej premiery systemu Windows 11 i porównaj go z datą tego arkusza (listopad 2024 r.).",
      "explain": "Microsoft udostępnił system <strong>Windows 11</strong> 5 października 2021 r., dlatego w arkuszu z listopada 2024 r. poprawna odpowiedź to <strong>3 lata temu</strong>.",
      "source": {
        "file": "EtapSzkolnyTest2024.pdf",
        "number": "12",
        "page": 5
      },
      "options": [
        "rok temu (premiera w 2023 r.)",
        "7 lat temu (premiera w 2017 r.)",
        "3 lata temu (premiera w październiku 2021 r.)",
        "13 lat temu (premiera w 2011 r.)"
      ],
      "correct": 2
    },
    {
      "id": "ark_rejonowy24_4",
      "stage": "rejonowy24",
      "cat": "app",
      "pts": 1,
      "q": "Które z poniższych zdań odnoszących się do programu <strong>Microsoft OneNote</strong> jest <strong>fałszywe</strong>?",
      "hint": "Przyjrzyj się uważnie literze oraz kopercie widocznej na niebieskiej ikonie z arkusza.",
      "explain": "Na ilustracji znajduje się ikona programu pocztowego <strong>Microsoft Outlook</strong> (z literą O i kopertą), a nie fioletowa ikona notatnika <strong>OneNote</strong> (z literą N). Pozostałe trzy zdania o OneNote są prawdziwe.",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "4",
        "page": 2
      },
      "options": [
        "Aplikacja używająca chmury Microsoft OneDrive.",
        "Notatnik, który pracuje w trybie graficznym.",
        "Logo programu przedstawia grafika obok.",
        "Program z możliwością nagrywania i odtwarzania dźwięku."
      ],
      "correct": 2,
      "visual": {
        "type": "image",
        "src": "img/rej24-4-ikona.png",
        "width": 360,
        "height": 308,
        "alt": "Niebieska ikona aplikacji biurowej z białą literą O oraz kopertą.",
        "caption": "Ikona programu dołączona do pytania o Microsoft OneNote (Etap rejonowy I 2024, zad. 4)."
      }
    },
    {
      "id": "ark_rejonowy24_12_a",
      "stage": "rejonowy24",
      "cat": "algo",
      "pts": 1,
      "q": "Skrypt w języku Scratch prosi o podanie kąta obrotu w stopniach (60, 90 lub 120), a następnie rysuje jedną z figur I, II lub III. Które dopasowanie kątów do figur jest poprawne?",
      "hint": "Podziel kąt pełny (360 stopni) przez wprowadzony kąt obrotu, aby ustalić, po ilu odcinkach kierunek duszka robi pełne okrążenie.",
      "explain": "Ponieważ 360° ÷ 60° = 6, kąt 60° daje spiralę sześciokątną (<strong>I</strong>); 360° ÷ 90° = 4 daje spiralę o kątach prostych (<strong>III</strong>); 360° ÷ 120° = 3 daje spiralę trójkątną (<strong>II</strong>).",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "12.a",
        "page": 5
      },
      "options": [
        "60° -> figura II, 90° -> figura III, 120° -> figura I",
        "60° -> figura I, 90° -> figura III, 120° -> figura II",
        "60° -> figura I, 90° -> figura II, 120° -> figura III",
        "60° -> figura III, 90° -> figura I, 120° -> figura II"
      ],
      "correct": 1,
      "visual": {
        "type": "group",
        "caption": "Skrypt Scratch oraz trzy figury spiralne I, II, III (Etap rejonowy I 2024, zad. 12).",
        "items": [
          {
            "type": "scratch",
            "ariaLabel": "Skrypt Scratch: po kliknięciu zielonej flagi ustaw x=0 y=0, kierunek 90, zmienną długość na 10, wyczyść wszystko, przyłóż pisak, zapytaj o kąt w stopniach, powtórz 12 razy przesuń o długość kroków, zmień długość o 10 i obróć w prawo o odpowiedź stopni.",
            "caption": "Skrypt Scratch z pętlą 12 powtórzeń (Etap rejonowy I 2024, zad. 12).",
            "blocks": [
              {
                "kind": "hat",
                "cat": "events",
                "text": "kiedy kliknięto ⚑"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "Idź do x: [0] y: [0]"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "ustaw kierunek na [90]"
              },
              {
                "kind": "stack",
                "cat": "variables",
                "text": "ustaw [długość ▾] na [10]"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "wyczyść wszystko"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "Przyłóż pisak"
              },
              {
                "kind": "stack",
                "cat": "sensing",
                "text": "zapytaj [Podaj kąt w stopniach] i czekaj"
              },
              {
                "kind": "c-start",
                "cat": "control",
                "text": "powtórz [12] razy"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "przesuń o [długość] kroków"
              },
              {
                "kind": "stack",
                "cat": "variables",
                "text": "zmień [długość ▾] o [10]"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "obróć ↻ o [odpowiedź] stopni"
              },
              {
                "kind": "c-end",
                "cat": "control"
              },
              {
                "kind": "cap",
                "cat": "control",
                "text": "zatrzymaj [wszystko ▾]"
              }
            ]
          },
          {
            "type": "svg",
            "viewBox": "0 0 240 315",
            "ariaLabel": "Trzy figury spiralne oznaczone I, II oraz III o różnej liczbie ramion na obrót.",
            "caption": "Trzy figury I, II i III uzyskiwane dla kątów 60, 90 i 120 stopni (kolejność wymieszana).",
            "body": "<rect x=\"10\" y=\"10\" width=\"220\" height=\"90\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"24\" y=\"34\" font-size=\"15\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">I</text><polyline points=\"135.0,56.5 138.5,56.5 142.0,62.6 136.8,71.7 122.8,71.7 114.0,56.5 124.5,38.3 149.0,38.3 163.0,62.6 147.3,89.9 112.3,89.9 93.0,56.5 114.0,20.1\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"10\" y=\"112\" width=\"220\" height=\"90\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"24\" y=\"136\" font-size=\"15\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">II</text><polyline points=\"129.5,148.5 135.6,148.5 129.5,159.0 120.4,143.2 144.7,143.2 129.5,169.5 111.3,137.9 153.9,137.9 129.5,180.1 102.1,132.6 163.0,132.6 129.5,190.6 93.0,127.4\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"10\" y=\"214\" width=\"220\" height=\"90\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><text x=\"24\" y=\"238\" font-size=\"15\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">III</text><polyline points=\"130.9,259.0 136.7,259.0 136.7,270.7 119.2,270.7 119.2,247.3 148.4,247.3 148.4,282.3 107.6,282.3 107.6,235.7 160.1,235.7 160.1,294.0 95.9,294.0 95.9,224.0\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-linejoin=\"round\"/>"
          }
        ]
      }
    },
    {
      "id": "ark_rejonowy24_12_b",
      "stage": "rejonowy24",
      "cat": "algo",
      "pts": 1,
      "q": "Jaka będzie całkowita długość narysowanej linii (w krokach) po wykonaniu tego skryptu dla dowolnego z trzech kątów (60°, 90° lub 120°)?",
      "hint": "Zwróć uwagę na kolejność bloków w pętli: najpierw duszek przesuwa się o aktualną wartość zmiennej długość, a dopiero potem zwiększa ją o 10.",
      "explain": "Długości kolejnych 12 odcinków wynoszą 10, 20, 30, ..., 120. Suma ciągu arytmetycznego: (10 + 120) × 12 ÷ 2 = 130 × 6 = <strong>780 kroków</strong> (kąt obrotu nie wpływa na łączną długość trasy).",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "12.b",
        "page": 5
      },
      "accepted": [
        "780",
        "780 kroków"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "scratch",
        "ariaLabel": "Skrypt Scratch: po kliknięciu zielonej flagi ustaw x=0 y=0, kierunek 90, zmienną długość na 10, wyczyść wszystko, przyłóż pisak, zapytaj o kąt w stopniach, powtórz 12 razy przesuń o długość kroków, zmień długość o 10 i obróć w prawo o odpowiedź stopni.",
        "caption": "Skrypt Scratch z pętlą 12 powtórzeń (Etap rejonowy I 2024, zad. 12).",
        "blocks": [
          {
            "kind": "hat",
            "cat": "events",
            "text": "kiedy kliknięto ⚑"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "Idź do x: [0] y: [0]"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "ustaw kierunek na [90]"
          },
          {
            "kind": "stack",
            "cat": "variables",
            "text": "ustaw [długość ▾] na [10]"
          },
          {
            "kind": "stack",
            "cat": "pen",
            "text": "wyczyść wszystko"
          },
          {
            "kind": "stack",
            "cat": "pen",
            "text": "Przyłóż pisak"
          },
          {
            "kind": "stack",
            "cat": "sensing",
            "text": "zapytaj [Podaj kąt w stopniach] i czekaj"
          },
          {
            "kind": "c-start",
            "cat": "control",
            "text": "powtórz [12] razy"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "przesuń o [długość] kroków"
          },
          {
            "kind": "stack",
            "cat": "variables",
            "text": "zmień [długość ▾] o [10]"
          },
          {
            "kind": "stack",
            "cat": "motion",
            "text": "obróć ↻ o [odpowiedź] stopni"
          },
          {
            "kind": "c-end",
            "cat": "control"
          },
          {
            "kind": "cap",
            "cat": "control",
            "text": "zatrzymaj [wszystko ▾]"
          }
        ]
      }
    },
    {
      "id": "ark_rejonowy24_13_a",
      "stage": "rejonowy24",
      "cat": "logic",
      "pts": 1,
      "q": "W podłodze sali ułożono kanały sieciowe: K to kwadrat o boku 3 m, a T to trójkąt prostokątny o bokach 3, 4, 5 m. W topologii gwiazdy każde z 14 urządzeń (U) łączy się osobnym kablem najkrótszą drogą kanałami do przełącznika (P). Podaj długość (w metrach) <strong>najkrótszego</strong> kabla.",
      "hint": "Sprawdź urządzenia U położone bezpośrednio przy krawędziach kwadratów K sąsiadujących z przełącznikiem P.",
      "explain": "Cztery urządzenia U połączone z P pojedynczym bokiem kwadratu K wymagają kabla o długości <strong>3 m</strong>.",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "13.a",
        "page": 6
      },
      "accepted": [
        "3",
        "3 m",
        "3 metry"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 256",
        "wide": true,
        "ariaLabel": "Schemat kanałów kablowych w podłodze sali: w środku cztery kwadraty K o boku 3 m z przełącznikiem P pośrodku, po bokach trójkąty prostokątne T o bokach 3, 4 i 5 m oraz 14 urządzeń U.",
        "caption": "Schemat kanałów sieciowych w podłodze: K = kwadrat 3 × 3 m, T = trójkąt prostokątny (3, 4, 5 m), P = przełącznik, U = 14 urządzeń (Etap rejonowy I 2024, zad. 13).",
        "body": "<line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"220\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"298\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"402\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"198\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"198\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"198\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"38\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"38\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"120\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"198\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><circle cx=\"181\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"181\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"106\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"106\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"26\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"220\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">P</text><rect x=\"286\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><text x=\"220\" y=\"238\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K: kwadrat 3 × 3 m  |  T: trójkąt prostokątny 3, 4, 5 m  |  P: switch  |  U: 14 urządzeń</text>"
      }
    },
    {
      "id": "ark_rejonowy24_13_b",
      "stage": "rejonowy24",
      "cat": "logic",
      "pts": 1,
      "q": "Na tym samym schemacie kanałów podłogowych (K = kwadrat 3 × 3 m, T = trójkąt 3, 4, 5 m) podaj długość (w metrach) <strong>najdłuższego</strong> kabla biegnącego najkrótszą drogą od przełącznika P do urządzenia U.",
      "hint": "Porównaj trasę do skrajnych narożnych urządzeń U idącą po krawędziach prostokąta z trasą wykorzystującą przeciwprostokątną trójkąta T.",
      "explain": "Do czterech skrajnych narożników trasa prowadzi bokiem kwadratu K (3 m), a następnie przeciwprostokątną trójkąta T (5 m): 3 + 5 = <strong>8 m</strong> (krócej niż 3 + 3 + 4 = 10 m po obwodzie).",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "13.b",
        "page": 6
      },
      "accepted": [
        "8",
        "8 m",
        "8 metrów"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 256",
        "wide": true,
        "ariaLabel": "Schemat kanałów kablowych w podłodze sali: w środku cztery kwadraty K o boku 3 m z przełącznikiem P pośrodku, po bokach trójkąty prostokątne T o bokach 3, 4 i 5 m oraz 14 urządzeń U.",
        "caption": "Schemat kanałów sieciowych w podłodze: K = kwadrat 3 × 3 m, T = trójkąt prostokątny (3, 4, 5 m), P = przełącznik, U = 14 urządzeń (Etap rejonowy I 2024, zad. 13).",
        "body": "<line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"220\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"298\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"402\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"198\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"198\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"198\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"38\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"38\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"120\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"198\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><circle cx=\"181\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"181\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"106\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"106\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"26\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"220\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">P</text><rect x=\"286\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><text x=\"220\" y=\"238\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K: kwadrat 3 × 3 m  |  T: trójkąt prostokątny 3, 4, 5 m  |  P: switch  |  U: 14 urządzeń</text>"
      }
    },
    {
      "id": "ark_rejonowy24_13_c",
      "stage": "rejonowy24",
      "cat": "logic",
      "pts": 1,
      "q": "Jaką łączną długość kabla UTP (przedział ze szpuli 100 m) wykorzystano do podłączenia wszystkich 14 urządzeń U osobnymi przewodami najkrótszymi drogami do przełącznika P?",
      "hint": "Pogrupuj 14 urządzeń według odległości od P: 4 najbliższe, 4 narożniki kwadratów K, 2 środkowe po bokach oraz 4 skrajne narożniki sali.",
      "explain": "Odległości dla 14 urządzeń wynoszą: 4 × 3 m = 12 m, 4 × (3 + 3) m = 24 m, 2 × (3 + 4) m = 14 m oraz 4 × (3 + 5) m = 32 m. Razem 12 + 24 + 14 + 32 = <strong>82 m</strong>, czyli przedział <strong>80-100 metrów</strong>.",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "13.c",
        "page": 6
      },
      "options": [
        "80-100 metrów",
        "20-40 metrów",
        "40-60 metrów",
        "60-80 metrów"
      ],
      "correct": 0,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 440 256",
        "wide": true,
        "ariaLabel": "Schemat kanałów kablowych w podłodze sali: w środku cztery kwadraty K o boku 3 m z przełącznikiem P pośrodku, po bokach trójkąty prostokątne T o bokach 3, 4 i 5 m oraz 14 urządzeń U.",
        "caption": "Schemat kanałów sieciowych w podłodze: K = kwadrat 3 × 3 m, T = trójkąt prostokątny (3, 4, 5 m), P = przełącznik, U = 14 urządzeń (Etap rejonowy I 2024, zad. 13).",
        "body": "<line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"220\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"298\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"402\" y2=\"42\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"198\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"198\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"198\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"38\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"120\" x2=\"38\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"142\" y1=\"120\" x2=\"142\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"42\" x2=\"220\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"220\" y1=\"120\" x2=\"220\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"298\" y1=\"120\" x2=\"298\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"402\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"120\" x2=\"402\" y2=\"198\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"42\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"38\" y1=\"198\" x2=\"142\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"42\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><line x1=\"402\" y1=\"198\" x2=\"298\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><circle cx=\"181\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"85\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"89\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"181\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"181\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"259\" cy=\"163\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"259\" y=\"167\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><circle cx=\"106\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"72\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"72\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"106\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"106\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"68\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"102\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"368\" cy=\"146\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"368\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><circle cx=\"334\" cy=\"178\" r=\"11\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><text x=\"334\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><rect x=\"26\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"30\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"47\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"220\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">P</text><rect x=\"286\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"108\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"26\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"38\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"130\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"142\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"208\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"220\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"286\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"298\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"390\" y=\"186\" width=\"24\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"402\" y=\"203\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><text x=\"220\" y=\"238\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K: kwadrat 3 × 3 m  |  T: trójkąt prostokątny 3, 4, 5 m  |  P: switch  |  U: 14 urządzeń</text>"
      }
    },
    {
      "id": "ark_rejonowy24_17",
      "stage": "rejonowy24",
      "cat": "app",
      "pts": 1,
      "q": "Poniżej widnieje pięć ikon popularnych aplikacji i komunikatorów (od lewej do prawej). Która kolejność nazw dokładnie im odpowiada?",
      "hint": "Zwróć uwagę na czarną ikonę z nutą pośrodku oraz fioletowo-różową dymkową ikonę z piorunem po prawej stronie.",
      "explain": "Kolejno od lewej do prawej: <strong>Instagram</strong> (aparat), <strong>Facebook</strong> (litera f), <strong>TikTok</strong> (nuta), <strong>Messenger</strong> (dymek z błyskawicą) oraz <strong>WhatsApp</strong> (zielona słuchawka).",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "17",
        "page": 7
      },
      "options": [
        "Instagram, Facebook, TikTok, Messenger, WhatsApp",
        "Instagram, Facebook, Messenger, TikTok, WhatsApp",
        "TikTok, Facebook, Instagram, Messenger, WhatsApp",
        "Instagram, Messenger, TikTok, Facebook, WhatsApp"
      ],
      "correct": 0,
      "visual": {
        "type": "image",
        "src": "img/rej24-17-ikony.png",
        "width": 820,
        "height": 100,
        "alt": "Pięć ikon aplikacji i komunikatorów ustawionych w jednym rzędzie od lewej do prawej.",
        "caption": "Pięć ikon aplikacji do rozpoznania od lewej do prawej (Etap rejonowy I 2024, zad. 17)."
      }
    },
    {
      "id": "ark_rejonowy24_21",
      "stage": "rejonowy24",
      "cat": "app",
      "pts": 1,
      "q": "Poniżej widać widok fragmentu strony WWW w przeglądarce oraz jej kod z dwoma brakującymi znacznikami:<pre class=\"code-box\">&lt;h2&gt;&lt;u&gt; Rejonowe Komisje Konkursowe: &lt;/u&gt;&lt;/h2&gt;\n&lt;?1&gt;   (wybierz: &lt;h1&gt; albo &lt;h3&gt;)\n&lt;?2&gt;   (wybierz: &lt;ol&gt; albo &lt;ul&gt;)\n    &lt;li&gt; RKK w Gdyni, &lt;/li&gt;\n    ...</pre>Która para znaczników poprawnie uzupełnia luki <code>&lt;?1&gt;</code> i <code>&lt;?2&gt;</code>?",
      "hint": "Porównaj wielkość liter nagłówka „Rejonowe Komisje Konkursowe:” (znacznik h2) z wielkością liter pozycji listy poniżej oraz sprawdź, czy lista ma kropki czy numery.",
      "explain": "Pozycje listy mają mniejszy rozmiar niż tytuł <code>&lt;h2&gt;</code>, dlatego odpowiada im nagłówek <strong>&lt;h3&gt;</strong> (<code>&lt;h1&gt;</code> byłby większy). Numerowanie 1-6 tworzy lista uporządkowana <strong>&lt;ol&gt;</strong>.",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "21",
        "page": 9
      },
      "options": [
        "<code>&lt;h1&gt;</code> oraz <code>&lt;ol&gt;</code>",
        "<code>&lt;h3&gt;</code> oraz <code>&lt;ol&gt;</code>",
        "<code>&lt;h3&gt;</code> oraz <code>&lt;ul&gt;</code>",
        "<code>&lt;h1&gt;</code> oraz <code>&lt;ul&gt;</code>"
      ],
      "correct": 1,
      "visual": {
        "type": "image",
        "src": "img/rej24-21-html.png",
        "width": 760,
        "height": 393,
        "alt": "Zrzut ekranu z przeglądarki pokazujący duży podkreślony tytuł oraz mniejszą ponumerowaną listę od 1 do 6.",
        "caption": "Wygląd strony WWW w przeglądarce (Etap rejonowy I 2024, zad. 21)."
      }
    },
    {
      "id": "ark_rejonowy24_24",
      "stage": "rejonowy24",
      "cat": "hw",
      "pts": 1,
      "q": "Na poniższych zdjęciach znajdują się pudełka ze współczesnymi:",
      "hint": "Zwróć uwagę na nazwy widoczne na opakowaniach (Core i9 oraz Ryzen 9) i mały kwadratowy układ widoczny przez okienko prawego pudełka.",
      "explain": "Opakowania Intel Core i9 oraz AMD Ryzen 9 zawierają współczesne <strong>procesory</strong> (CPU) do komputerów osobistych.",
      "source": {
        "file": "EtapRejonowy2024.pdf",
        "number": "24",
        "page": 10
      },
      "options": [
        "procesorami",
        "kartami graficznymi",
        "smartfonami",
        "systemami operacyjnymi"
      ],
      "correct": 0,
      "visual": {
        "type": "image",
        "src": "img/rej24-24-pudelka.png",
        "width": 800,
        "height": 354,
        "alt": "Dwa kolorowe pudełka ze sprzętem komputerowym marek Intel Core i9 oraz AMD Ryzen 9.",
        "caption": "Pudełka podzespołów komputerowych z arkusza (Etap rejonowy I 2024, zad. 24)."
      }
    },
    {
      "id": "ark_final24_3",
      "stage": "final24",
      "cat": "app",
      "pts": 1,
      "q": "Na poniższym zrzucie Panelu sterowania Windows widnieją zainstalowane programy. Chcąc odzyskać jak najwięcej miejsca na dysku przez odinstalowanie jednego programu z podanym rozmiarem na liście, który wybierzesz?",
      "hint": "Sprawdź uważnie nie tylko liczbę w kolumnie „Rozmiar”, ale także jednostkę (KB, MB czy GB).",
      "explain": "W kolumnie „Rozmiar” największą wartość ma <strong>GIMP 2.10.32-1</strong> (1,19 GB, czyli ponad 1200 MB), wyprzedzając Adobe Acrobat Reader (971 MB) oraz LibreOffice (818 MB).",
      "source": {
        "file": "Final2024Test.pdf",
        "number": "3",
        "page": 2
      },
      "options": [
        "GIMP 2.10.32-1",
        "Adobe Acrobat Reader - Polish",
        "LibreOffice 24.2.0.3",
        "blender"
      ],
      "correct": 0,
      "visual": {
        "type": "image",
        "src": "img/fin24-3-programy.png",
        "width": 900,
        "height": 550,
        "alt": "Okno Programy i funkcje w Panelu sterowania Windows z listą zainstalowanych aplikacji i kolumną Rozmiar.",
        "caption": "Lista programów w Panelu sterowania Windows (Finał III 2024, zad. 3)."
      }
    },
    {
      "id": "ark_final24_8_c",
      "stage": "final24",
      "cat": "app",
      "pts": 1,
      "q": "W krzyżówce z hasłem KONKURS odgadnięto już wiersz A (NETYKIETA) i E (BACKUP). Jakie słowa wpiszesz kolejno w wiersze B (objawy braku smartfona), C (koncern produkujący procesory), D (model barw), F (jednostka częstotliwości) i G (rodzaj grafiki)?",
      "hint": "Zwróć uwagę na długość każdego wyrazu w kratkach krzyżówki oraz na litery z pionowego hasła KONKURS, przez które muszą przechodzić wyrazy.",
      "explain": "Kolejne hasła pasujące do długości kratek i pionowego słowa KONKURS to: B. <strong>FOMO</strong>, C. <strong>INTEL</strong>, D. <strong>CMYK</strong>, F. <strong>HERC</strong> i G. <strong>RASTROWA</strong>.",
      "source": {
        "file": "Final2024Test.pdf",
        "number": "8.c",
        "page": 5
      },
      "options": [
        "B: FOMO, C: MICROSOFT, D: RGB, F: BAJT, G: WEKTOROWA",
        "B: FOMO, C: INTEL, D: CMYK, F: HERC, G: RASTROWA",
        "B: PHISHING, C: INTEL, D: CMYK, F: WATT, G: RASTROWA",
        "B: FOMO, C: NVIDIA, D: HSV, F: HERC, G: PIXELOWA"
      ],
      "correct": 1,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 360 228",
        "wide": false,
        "ariaLabel": "Krzyżówka siedmiowierszowa z pionowym hasłem KONKURS w środkowej kolumnie.",
        "caption": "Siatka krzyżówki z hasłem KONKURS (Finał III 2024, zad. 8).",
        "body": "<rect x=\"44\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"72\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"14\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"33.040000000000006\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><rect x=\"184\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"212\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"268\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"42\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"42\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"61.040000000000006\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">O</text><rect x=\"184\" y=\"42\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"212\" y=\"42\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"70\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"89.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"184\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"212\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"72\" y=\"98\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"98\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"98\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"98\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"117.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">K</text><rect x=\"44\" y=\"126\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"72\" y=\"126\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"126\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"126\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"126\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"145.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">U</text><rect x=\"184\" y=\"126\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"154\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"154\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"154\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"173.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">R</text><rect x=\"184\" y=\"154\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"128\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"156\" y=\"182\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"170\" y=\"201.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">S</text><rect x=\"184\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"212\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"240\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"268\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"296\" y=\"182\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"36\" y=\"33.040000000000006\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">A.</text><text x=\"36\" y=\"61.040000000000006\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">B.</text><text x=\"36\" y=\"89.04\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">C.</text><text x=\"36\" y=\"117.04\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">D.</text><text x=\"36\" y=\"145.04\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">E.</text><text x=\"36\" y=\"173.04\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">F.</text><text x=\"36\" y=\"201.04\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">G.</text>"
      }
    },
    {
      "id": "ark_rejonowy24xii_1_u",
      "stage": "rejonowy24xii",
      "cat": "app",
      "pts": 1,
      "q": "Bajtek zastosował w prezentacji przejścia slajdów przez zanikanie oraz wiele animacji na slajdach, po czym zapisał prezentację jako plik PDF. Otwarcie takiego PDF-u:",
      "hint": "Zastanów się, czy standardowy plik PDF działa jak dynamiczny pokaz slajdów, czy utrwala nieruchomy wygląd kolejnych stron.",
      "explain": "Format PDF utrwala statyczny wygląd stron (choć może zachować klikalne hiperłącza). Ani <strong>przejścia między slajdami</strong>, ani <strong>animacje na slajdach</strong> nie są odtwarzane.",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "1.a",
        "page": 2
      },
      "options": [
        "pozwoli zobaczyć tylko animacje na slajdach, ale bez przejść pomiędzy nimi",
        "pozwoli zobaczyć tylko przejścia pomiędzy slajdami, ale bez animacji na nich",
        "pozwoli zobaczyć zarówno przejścia pomiędzy slajdami, jak i animacje na nich",
        "nie pozwoli zobaczyć zarówno przejść pomiędzy slajdami, jak i animacji na nich"
      ],
      "correct": 3
    },
    {
      "id": "ark_rejonowy24xii_2",
      "stage": "rejonowy24xii",
      "cat": "app",
      "pts": 1,
      "q": "Przyjrzyj się zrzutowi okna MS Word z tekstem wzoru pod wstążką. Które cztery przyciski z sekcji <strong>Czcionka</strong> zostały użyte podczas pisania tego tekstu?",
      "hint": "Sprawdź dokładnie każdy szczegół wyglądu tekstu na białej kartce: pochylenie liter, położenie małych cyfr oraz linię przechodzącą przez jeden z wyrazów.",
      "explain": "W napisie użyto <strong>kursywy</strong> (pochylenie całego tekstu), <strong>przekreślenia</strong> (na wyrazie „nie”), <strong>indeksu dolnego</strong> (x₁, x₂) oraz <strong>indeksu górnego</strong> (potęgi ²).",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "2",
        "page": 2
      },
      "options": [
        "Pogrubienie (B), Kursywa (I), Indeks dolny (x₂), Indeks górny (x²)",
        "Kursywa (I), Podkreślenie (U), Indeks dolny (x₂), Indeks górny (x²)",
        "Kursywa (I), Przekreślenie (abc), Indeks dolny (x₂), Indeks górny (x²)",
        "Kursywa (I), Przekreślenie (abc), Kolor wyróżnienia tekstu, Kolor czcionki (A)"
      ],
      "correct": 2,
      "visual": {
        "type": "image",
        "src": "img/rej24xii-2-czcionka.png",
        "width": 760,
        "height": 383,
        "alt": "Fragment wstążki MS Word z sekcją Czcionka oraz polem tekstowym zawierającym zapis matematyczny.",
        "caption": "Sekcja Czcionka w MS Word i sformatowany tekst (Etap rejonowy XII 2024, zad. 2)."
      }
    },
    {
      "id": "ark_rejonowy24xii_4_a",
      "stage": "rejonowy24xii",
      "cat": "excel",
      "pts": 1,
      "q": "Formuła <code>=JEŻELI(LEWY(A1)=PRAWY(A1);1;0)</code> z komórki B1 została skopiowana w dół do komórki B2. Jaka liczba pojawi się w komórce <strong>B2</strong>?",
      "hint": "Funkcje LEWY(tekst) i PRAWY(tekst) bez drugiego argumentu zwracają odpowiednio pierwszy oraz ostatni znak tekstu.",
      "explain": "W komórce A2 jest wyraz „MA”. Ponieważ <code>LEWY(A2)</code> to „M”, a <code>PRAWY(A2)</code> to „A”, warunek <code>\"M\"=\"A\"</code> jest fałszywy i funkcja JEŻELI zwraca <strong>0</strong>.",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "4.a",
        "page": 3
      },
      "accepted": [
        "0"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "excel",
        "cols": [
          "A",
          "B"
        ],
        "rows": [
          {
            "n": 1,
            "cells": [
              "KOTA",
              "0"
            ]
          },
          {
            "n": 2,
            "cells": [
              "MA",
              ""
            ]
          },
          {
            "n": 3,
            "cells": [
              "ALA",
              ""
            ]
          }
        ],
        "activeCell": "B1",
        "formula": "=JEŻELI(LEWY(A1)=PRAWY(A1);1;0)",
        "highlight": [
          "B2"
        ],
        "caption": "Fragment arkusza MS Excel z formułą w B1 (Etap rejonowy XII 2024, zad. 4)."
      }
    },
    {
      "id": "ark_rejonowy24xii_4_b",
      "stage": "rejonowy24xii",
      "cat": "excel",
      "pts": 1,
      "q": "Ta sama formuła z B1 została wypełniona w dół aż do komórki B3 (gdzie w A3 widnieje „ALA”). Jaka liczba pojawi się w komórce <strong>B3</strong>?",
      "hint": "Porównaj pierwszą i ostatnią literę wyrazu wpisanego w komórce A3.",
      "explain": "Dla wyrazu „ALA” zarówno <code>LEWY(A3)</code>, jak i <code>PRAWY(A3)</code> zwracają literę „A”. Warunek jest prawdziwy, więc w B3 pojawia się <strong>1</strong>.",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "4.b",
        "page": 3
      },
      "accepted": [
        "1"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "excel",
        "cols": [
          "A",
          "B"
        ],
        "rows": [
          {
            "n": 1,
            "cells": [
              "KOTA",
              "0"
            ]
          },
          {
            "n": 2,
            "cells": [
              "MA",
              ""
            ]
          },
          {
            "n": 3,
            "cells": [
              "ALA",
              ""
            ]
          }
        ],
        "activeCell": "B1",
        "formula": "=JEŻELI(LEWY(A1)=PRAWY(A1);1;0)",
        "highlight": [
          "B3"
        ],
        "caption": "Fragment arkusza MS Excel z formułą w B1 (Etap rejonowy XII 2024, zad. 4)."
      }
    },
    {
      "id": "ark_rejonowy24xii_7_u",
      "stage": "rejonowy24xii",
      "cat": "app",
      "pts": 1,
      "q": "W krzyżówce z zad. 7 pionowe pole pocztowe to UDW. Jakie trzy słowa uzupełniają pozostałe hasła: Ustawa o prawie ... i prawach pokrewnych (9 liter poziomo), ... Media Player (7 liter poziomo) oraz rozporządzenie o ochronie danych osobowych z 25 maja 2018 r. (4 litery pionowo)?",
      "hint": "Sprawdź poprawne brzmienie polskiej ustawy o własności intelektualnej z 1994 r. oraz skrót europejskiego rozporządzenia o ochronie danych.",
      "explain": "Poprawne hasła krzyżówki to: Ustawa o prawie <strong>AUTORSKIM</strong> i prawach pokrewnych, <strong>WINDOWS</strong> Media Player oraz <strong>RODO</strong>.",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "7.u",
        "page": 4
      },
      "options": [
        "CYFROWYM, WINAMP, RODO",
        "AUTORSKIM, WINDOWS, RODO",
        "AUTORSKIM, ANDROID, PESEL",
        "INTERNETU, WINDOWS, UODO"
      ],
      "correct": 1,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 320 144",
        "wide": false,
        "ariaLabel": "Czterowyrazowa krzyżówka z trzema wyrazami pionowymi i poziomymi krzyżującymi się ze sobą.",
        "caption": "Siatka krzyżówki z trzema wyrazami do uzupełnienia oraz UDW (Etap rejonowy XII 2024, zad. 7).",
        "body": "<rect x=\"34\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"62\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"90\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"118\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"146\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"174\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"202\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"230\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"258\" y=\"14\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"62\" y=\"42\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"146\" y=\"42\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"62\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"90\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"118\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"146\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"174\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"202\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"230\" y=\"70\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"146\" y=\"98\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/>"
      }
    },
    {
      "id": "ark_rejonowy24xii_16",
      "stage": "rejonowy24xii",
      "cat": "app",
      "pts": 1,
      "q": "Poniżej pokazano sześć ikon usług Google (kolejno od lewej do prawej). Które zestawienie prawidłowo przyporządkowuje nazwy usług do ich ikon?",
      "hint": "Zwróć uwagę na kolejność charakterystycznych kształtów: gwiazdka AI na początku, ozdobny znak &, aparat fotograficzny, kamera wideo, uśmiechnięty duszek na kółkach i biret akademicki na końcu.",
      "explain": "Kolejno od lewej: <strong>Gemini</strong> (czteroramienna gwiazda), <strong>Arts &amp; Culture</strong> (znak &amp;), <strong>Lens</strong> (obiektyw), <strong>Meet</strong> (kamera wideo), <strong>Waze</strong> (nawigacja na kółkach) i <strong>Scholar</strong> (biret).",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "16",
        "page": 8
      },
      "options": [
        "Gemini, Lens, Arts & Culture, Meet, Scholar, Waze",
        "Gemini, Arts & Culture, Lens, Meet, Waze, Scholar",
        "Lens, Arts & Culture, Gemini, Waze, Meet, Scholar",
        "Gemini, Arts & Culture, Meet, Lens, Waze, Scholar"
      ],
      "correct": 1,
      "visual": {
        "type": "image",
        "src": "img/rej24xii-16-ikony.png",
        "width": 840,
        "height": 95,
        "alt": "Sześć ikon usług internetowych ustawionych w jednym rzędzie od lewej do prawej.",
        "caption": "Sześć ikon usług Google do dopasowania od lewej do prawej (Etap rejonowy XII 2024, zad. 16)."
      }
    },
    {
      "id": "ark_rejonowy24xii_17_u",
      "stage": "rejonowy24xii",
      "cat": "hw",
      "pts": 1,
      "q": "Oceń prawdziwość pięciu zdań:<br>A. Opcja duplex w drukarkach umożliwia druk dwustronny bez ręcznego odwracania kartki.<br>B. Fakenews to fałszywa lub częściowo nieprawdziwa wiadomość, często sensacyjna.<br>C. Grafika wektorowa jest powszechnie stosowana do zapisu zdjęć ze smartfonów.<br>D. Światłowód to technologia bezprzewodowych połączeń w sieciach.<br>E. Bezpieczne hasła powinny być krótkie: do 8 wyłącznie małych liter.",
      "hint": "Sprawdź osobno każde zdanie: czym różni się fotografia rastrowa od grafiki wektorowej oraz czy światłowód korzysta z przewodu.",
      "explain": "<strong>A i B są prawdziwe</strong>. Zdania <strong>C, D i E są fałszywe</strong>: aparaty zapisują grafikę rastrową (np. JPG/HEIC), światłowód to łącze kablowe, a bezpieczne hasło powinno być długie (np. min. 12-14 znaków) i różnorodne.",
      "source": {
        "file": "EtapRejonowy2024XII.pdf",
        "number": "17.u",
        "page": 9
      },
      "options": [
        "A: Prawda, B: Prawda, C: Fałsz, D: Fałsz, E: Fałsz",
        "A: Prawda, B: Prawda, C: Prawda, D: Fałsz, E: Fałsz",
        "A: Fałsz, B: Prawda, C: Fałsz, D: Prawda, E: Fałsz",
        "A: Prawda, B: Fałsz, C: Fałsz, D: Fałsz, E: Prawda"
      ],
      "correct": 0
    },
    {
      "id": "ark_final25_2_u",
      "stage": "final25",
      "cat": "hw",
      "pts": 1,
      "q": "Dopasuj trzy ikony widoczne na pasku stanu smartfona (od lewej do prawej: I, II, III) do typów połączeń: sieć Wi-Fi (A), dane komórkowe GSM/5G (B) oraz uruchomiony punkt dostępu/hotspot (C).",
      "hint": "Przyjrzyj się pierwszemu oznaczeniu 5G ze strzałkami transmisji oraz wachlarzowi fal radiowych pośrodku.",
      "explain": "Kolejno od lewej: I (5G ze strzałkami) to <strong>dane komórkowe</strong> (B), II (wachlarz łuków) to <strong>sieć Wi-Fi</strong> (A), a III (rozchodzące się okręgi) to <strong>hotspot / ruter</strong> (C).",
      "source": {
        "file": "Final2025Test.pdf",
        "number": "2.u",
        "page": 2
      },
      "options": [
        "I: sieć Wi-Fi (A), II: dane komórkowe (B), III: hotspot / ruter (C)",
        "I: dane komórkowe (B), II: hotspot / ruter (C), III: sieć Wi-Fi (A)",
        "I: dane komórkowe (B), II: sieć Wi-Fi (A), III: hotspot / ruter (C)",
        "I: hotspot / ruter (C), II: sieć Wi-Fi (A), III: dane komórkowe (B)"
      ],
      "correct": 2,
      "visual": {
        "type": "image",
        "src": "img/fin25-2-ikony-sieci.png",
        "width": 760,
        "height": 115,
        "alt": "Trzy ikony łączności z paska stanu smartfona ustawione od lewej do prawej.",
        "caption": "Trzy ikony połączeń sieciowych na smartfonie (Finał I 2025, zad. 2)."
      }
    },
    {
      "id": "ark_final25_5_u",
      "stage": "final25",
      "cat": "algo",
      "pts": 1,
      "q": "Poniższy kod w Pythonie wypisuje ciąg Collatza dla wprowadzonego <code>C &gt; 1</code> aż do osiągnięcia liczby 1:<pre class=\"code-box\">C = int(input())\nwhile ? :\n    if C % 2 == 0:\n        C //= 2\n    else:\n        C = 3 * C + 1\n    print(C, end=&quot; &quot;)</pre>Jaki warunek pętli <code>while</code> należy wpisać w miejsce <code>?</code>?",
      "hint": "Pętla ma wykonywać kolejne przekształcenia tak długo, aż zmienna C osiągnie wartość końcową równą 1.",
      "explain": "Ciąg Collatza kończy się w momencie otrzymania 1. Pętla musi więc działać, dopóki <code>C != 1</code> (dla liczb całkowitych C &gt; 1 równoważnie <code>C &gt; 1</code>).",
      "source": {
        "file": "Final2025Test.pdf",
        "number": "5.u",
        "page": 4
      },
      "options": [
        "<code>C == 1</code>",
        "<code>C != 1</code> lub <code>C &gt; 1</code>",
        "<code>C &lt; 1</code>",
        "<code>C % 2 == 0</code>"
      ],
      "correct": 1
    },
    {
      "id": "ark_szkolny25_3",
      "stage": "szkolny25",
      "cat": "hw",
      "pts": 1,
      "q": "Najnowszy system Microsoftu to Windows 11. W październiku 2025 r. zakończono wsparcie techniczne ostatniej z trzech wymienionych na liście poprzednich wersji Windows (lista z arkusza: <code>Windows 7, Windows 8.1, Windows 9, Windows 10</code>). Które trzy wersje faktycznie istniały i nie mają już wsparcia?",
      "hint": "Jedna z czterech nazw na liście jest podchwytliwa, ponieważ Microsoft nigdy nie wydał systemu o tym numerze.",
      "explain": "Trzy realne poprzednie wersje systemu bez wsparcia (od X 2025) to <strong>Windows 7</strong>, <strong>Windows 8.1</strong> oraz <strong>Windows 10</strong>. System „Windows 9” nigdy nie powstał.",
      "source": {
        "file": "EtapSzkolnyTest2025.pdf",
        "number": "3",
        "page": 2
      },
      "options": [
        "Windows 7, Windows 8.1, Windows 9",
        "Windows 8.1, Windows 9, Windows 10",
        "Windows 7, Windows 9, Windows 10",
        "Windows 7, Windows 8.1, Windows 10"
      ],
      "correct": 3
    },
    {
      "id": "ark_szkolny25_8",
      "stage": "szkolny25",
      "cat": "app",
      "pts": 1,
      "q": "Na ekranie smartfona z systemem Android podczas pisania wiadomości SMS zaznaczono dwa przyciski (górny obok pola SMS oraz dolny na pasku klawiatury). Przypisz im działania:<br>A. nagranie wiadomości audio i dołączenie jej do SMS-a,<br>B. wypowiedzenie treści do mikrofonu, która zostanie zamieniona na tekst.",
      "hint": "Odróżnij funkcję samej aplikacji do wiadomości (obok pola wpisywania SMS) od funkcji klawiatury ekranowej.",
      "explain": "Górny przycisk obok pola SMS (ikona fali dźwiękowej) nagrywa <strong>wiadomość audio</strong> (A), a dolny mikrofon na klawiaturze uruchamia <strong>dyktowanie głosowe</strong> zamieniane na tekst (B).",
      "source": {
        "file": "EtapSzkolnyTest2025.pdf",
        "number": "8",
        "page": 3
      },
      "options": [
        "Górny: A (nagranie audio), dolny: B (dyktowanie tekstu)",
        "Górny: B (dyktowanie tekstu), dolny: A (nagranie audio)",
        "Oba przyciski wykonują działanie A (nagranie audio)",
        "Oba przyciski wykonują działanie B (dyktowanie tekstu)"
      ],
      "correct": 0,
      "visual": {
        "type": "image",
        "src": "img/sz25-8-sms-klawiatura.png",
        "width": 620,
        "height": 503,
        "alt": "Ekran pisania wiadomości SMS na smartfonie Android z dwoma zaznaczonymi zielonymi strzałkami przyciskami przy polu tekstowym i nad klawiaturą.",
        "caption": "Dwa zaznaczone przyciski w oknie SMS i na klawiaturze Androida (Etap szkolny XI 2025, zad. 8)."
      }
    },
    {
      "id": "ark_szkolny25_14_u",
      "stage": "szkolny25",
      "cat": "algo",
      "pts": 1,
      "q": "Schemat blokowy ma obliczyć iloczyn dokładnie 10 wczytanych liczb. Jeśli zmienna <code>licznik</code> zaczyna od 0 i po każdym wczytaniu rośnie o 1, to jaką liczbę należy wpisać w warunku pętli <code>licznik == .....</code>?",
      "hint": "Policz, jaką wartość ma zmienna licznik po pierwszym, drugim i dziesiątym wczytaniu liczby.",
      "explain": "Dla licznika równego 0 przed pętlą pierwsze przejście zmienia go na 1, a dziesiąte na <strong>10</strong>. Dopiero gdy <code>licznik == 10</code>, przechodzimy gałęzią T do wypisania iloczynu.",
      "source": {
        "file": "EtapSzkolnyTest2025.pdf",
        "number": "14.u",
        "page": 6
      },
      "accepted": [
        "10"
      ],
      "placeholder": "Wpisz odpowiedź…",
      "visual": {
        "type": "svg",
        "viewBox": "0 0 430 432",
        "wide": true,
        "ariaLabel": "Schemat blokowy algorytmu mnożenia dziesięciu liczb: licznik = 0, iloczyn = kropki, pętla wczytująca liczbę i warunek licznik równy kropki.",
        "caption": "Schemat blokowy algorytmu mnożenia 10 liczb z maskowanymi polami (Etap szkolny XI 2025, zad. 14).",
        "body": "<rect x=\"145\" y=\"10\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"205\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"205\" y1=\"44\" x2=\"205\" y2=\"60\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"205,60 201,53 209,53\" fill=\"#334155\"/><rect x=\"120\" y=\"60\" width=\"170\" height=\"46\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"205\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">licznik = 0</text><text x=\"205\" y=\"98\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">iloczyn = .....</text><line x1=\"205\" y1=\"106\" x2=\"205\" y2=\"128\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"205,128 201,121 209,121\" fill=\"#334155\"/><polygon points=\"124,128 298,128 286,166 112,166\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"205\" y=\"152\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Wprowadź: liczba</text><line x1=\"205\" y1=\"166\" x2=\"205\" y2=\"184\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"205,184 201,177 209,177\" fill=\"#334155\"/><rect x=\"98\" y=\"184\" width=\"214\" height=\"46\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"205\" y=\"204\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">iloczyn = iloczyn * liczba</text><text x=\"205\" y=\"222\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">licznik = licznik + 1</text><line x1=\"205\" y1=\"230\" x2=\"205\" y2=\"246\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"205,246 201,239 209,239\" fill=\"#334155\"/><polygon points=\"205,246 285,274 205,302 125,274\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"205\" y=\"279\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">licznik == .....</text><polyline points=\"125,274 42,274 42,116 205,116\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"205,116 198,112 198,120\" fill=\"#334155\"/><text x=\"72\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><polyline points=\"285,274 340,274 340,322\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"340,322 336,315 344,315\" fill=\"#334155\"/><text x=\"302\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"276,322 416,322 404,360 264,360\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"340\" y=\"346\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Wypisz: iloczyn</text><line x1=\"340\" y1=\"360\" x2=\"340\" y2=\"380\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"340,380 336,373 344,373\" fill=\"#334155\"/><rect x=\"280\" y=\"380\" width=\"120\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"340\" y=\"402\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">STOP</text>"
      }
    },
    {
      "id": "ark_rejonowy26_8_d",
      "stage": "rejonowy26",
      "cat": "hw",
      "pts": 1,
      "q": "W zadaniu z szyfrem Vigenère’a wystąpiły cztery słowa: <code>BIT</code>, <code>CMYK</code>, <code>HERZ</code> i <code>RGB</code>. Które z nich są jednostkami miary w informatyce, a które modelami barw w grafice komputerowej?",
      "hint": "Oddziel skróty opisujące składniki koloru (na ekranie oraz w druku) od jednostek informacji i częstotliwości.",
      "explain": "<strong>BIT</strong> (ilość informacji) i <strong>HERZ</strong> (częstotliwość) to jednostki miary, natomiast <strong>CMYK</strong> (druk) i <strong>RGB</strong> (ekrany) to modele opisu barw.",
      "source": {
        "file": "EtapRejonowy2026.pdf",
        "number": "8.D",
        "page": 5
      },
      "options": [
        "Jednostki miary: CMYK, HERZ; modele barw: BIT, RGB",
        "Jednostki miary: BIT, HERZ; modele barw: CMYK, RGB",
        "Jednostki miary: BIT, RGB; modele barw: CMYK, HERZ",
        "Jednostki miary: BIT; modele barw: CMYK, HERZ, RGB"
      ],
      "correct": 1
    },
    {
      "id": "ark_rejonowy26_18",
      "stage": "rejonowy26",
      "cat": "algo",
      "pts": 1,
      "q": "Po uruchomieniu początkowych bloków Scratch duszek narysował pokazany wzór odbity od krawędzi sceny. W jakiej kolejności (od góry do dołu w pustym obrysie) należy umieścić brakujące bloki A, B, C, D i E?",
      "hint": "Zwróć uwagę na kształt bloków w obrysie: najwyższy element to pętla obejmująca resztę, a wewnątrz niej znajduje się drugi blok obejmujący dwa mniejsze polecenia.",
      "explain": "Zewnętrzny blok to pętla <strong>E (zawsze)</strong>; w niej najpierw ruch <strong>D (przesuń o 10 kroków)</strong>, następnie warunek <strong>A (jeżeli dotyka krawędź?)</strong>, a w środku warunku <strong>C (zmień kierunek o 160)</strong> i <strong>B (ustaw kierunek na kierunek)</strong>.",
      "source": {
        "file": "EtapRejonowy2026.pdf",
        "number": "18",
        "page": 10
      },
      "options": [
        "D, E, A, C, B",
        "E, A, D, C, B",
        "A, E, D, B, C",
        "E, D, A, C, B (w środku warunku dopuszczalne też B, C)"
      ],
      "correct": 3,
      "visual": {
        "type": "group",
        "caption": "Początek skryptu Scratch, narysowana figura oraz brakujące bloki A-E do ułożenia w obrysie (Etap rejonowy I 2026, zad. 18).",
        "items": [
          {
            "type": "scratch",
            "ariaLabel": "Początek skryptu Scratch: kiedy kliknięto zieloną flagę, przyłóż pisak, idź do x 0 y 0, wyczyść wszystko, ustaw kierunek na 90, ustaw kierunek na zmienną kierunek.",
            "caption": "Początkowa część skryptu.",
            "blocks": [
              {
                "kind": "hat",
                "cat": "events",
                "text": "kiedy kliknięto ⚑"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "Przyłóż pisak"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "Idź do x: [0] y: [0]"
              },
              {
                "kind": "stack",
                "cat": "pen",
                "text": "wyczyść wszystko"
              },
              {
                "kind": "stack",
                "cat": "variables",
                "text": "ustaw [kierunek ▾] na [90]"
              },
              {
                "kind": "stack",
                "cat": "motion",
                "text": "ustaw kierunek na [kierunek]"
              }
            ]
          },
          {
            "type": "image",
            "src": "img/rej26-18-figura.png",
            "width": 620,
            "height": 478,
            "alt": "Scena programu Scratch z niebieskimi prostymi liniami odbijającymi się pod kątem między brzegami sceny.",
            "caption": "Efekt wykonania całego skryptu na scenie."
          },
          {
            "type": "image",
            "src": "img/rej26-18-bloki.png",
            "width": 860,
            "height": 514,
            "alt": "Pusty obrys zagnieżdżonego skryptu z pięcioma polami oraz pięć bloków Scratch oznaczonych literami od A do E.",
            "caption": "Obrys do uzupełnienia oraz bloki A-E."
          }
        ]
      }
    },
    {
      "id": "ark_rejonowy26_19_u",
      "stage": "rejonowy26",
      "cat": "app",
      "pts": 1,
      "q": "W krzyżówce z zad. 19 jednym z pionowych haseł jest FOMO. Jakie trzy słowa uzupełniają pozostałe miejsca:<br>• poziomo (6 liter): ... zaufany (sprawy urzędowe),<br>• poziomo (5 liter): znacznik HTML tytułu strony,<br>• pionowo (8 liter): sieć dostępna w Polsce od 1991 r.?",
      "hint": "Sprawdź nazwę usługi rządowej kojarzonej z podpisem zaufanym oraz angielski znacznik HTML umieszczany w sekcji head.",
      "explain": "Pozostałe trzy hasła krzyżówki to: <strong>PROFIL</strong> (zaufany), <strong>TITLE</strong> (znacznik <code>&lt;title&gt;</code>) oraz <strong>INTERNET</strong>.",
      "source": {
        "file": "EtapRejonowy2026.pdf",
        "number": "19.u",
        "page": 10
      },
      "options": [
        "PODPIS, HEADER, INTRANET",
        "PROFIL, HEAD, ETHERNET",
        "PROFIL, TITLE, INTERNET",
        "DOSTĘP, TITLE, ARPANET"
      ],
      "correct": 2,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 260 250",
        "wide": false,
        "ariaLabel": "Czterowyrazowa krzyżówka o długościach 8 i 4 pionowo oraz 5 i 6 poziomo.",
        "caption": "Siatka krzyżówki z zad. 19 (Etap rejonowy I 2026).",
        "body": "<rect x=\"86\" y=\"12\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"40\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"68\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"58\" y=\"68\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"68\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"114\" y=\"68\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"142\" y=\"68\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"96\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"58\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"114\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"142\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"170\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"198\" y=\"124\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"152\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"142\" y=\"152\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"180\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"142\" y=\"180\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"86\" y=\"208\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"142\" y=\"208\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/>"
      }
    },
    {
      "id": "ark_rejonowy26_21_u",
      "stage": "rejonowy26",
      "cat": "app",
      "pts": 1,
      "q": "Oceń prawdziwość dwóch zdań z tabeli konkursowej:<br>A. Oprogramowanie typu CAD (ang. Computer Aided Design) to najnowsza generacja systemów sztucznej inteligencji.<br>D. Załącznik w poczcie elektronicznej może być zabezpieczony hasłem w celu ochrony przed niepożądanym dostępem do pliku.",
      "hint": "Rozwiń angielski skrót CAD i przypomnij sobie, czy archiwa lub dokumenty wysyłane e-mailem można zaszyfrować hasłem.",
      "explain": "Zdanie A jest <strong>fałszywe</strong> (CAD to projektowanie wspomagane komputerowo, a nie generacja AI). Zdanie D jest <strong>prawdziwe</strong> (np. załącznik ZIP/PDF można zaszyfrować hasłem).",
      "source": {
        "file": "EtapRejonowy2026.pdf",
        "number": "21.u",
        "page": 11
      },
      "options": [
        "A: Prawda, D: Fałsz",
        "A: Fałsz, D: Prawda",
        "A: Prawda, D: Prawda",
        "A: Fałsz, D: Fałsz"
      ],
      "correct": 1
    },
    {
      "id": "ark_final26_2",
      "stage": "final26",
      "cat": "app",
      "pts": 1,
      "q": "„Art. 81. 1. Rozpowszechnianie wizerunku wymaga zezwolenia osoby na nim przedstawionej. W braku wyraźnego zastrzeżenia zezwolenie nie jest wymagane, jeżeli osoba ta otrzymała umówioną zapłatę za pozowanie...” Z jakiego dokumentu pochodzi ten przepis?",
      "hint": "Odrzuć zbiór niepisanych zasad grzeczności w sieci oraz akt ustrojowy państwa i sprawdź, która ustawa reguluje ochronę wizerunku.",
      "explain": "Artykuł 81 dotyczący rozpowszechniania wizerunku jest częścią polskiej <strong>Ustawy o prawie autorskim i prawach pokrewnych</strong>.",
      "source": {
        "file": "Final2026Test.pdf",
        "number": "2",
        "page": 2
      },
      "options": [
        "netykiety",
        "Ustawy o prawie autorskim i prawach pokrewnych",
        "Konstytucji Rzeczypospolitej Polskiej",
        "Rozporządzenia o Ochronie Danych Osobowych"
      ],
      "correct": 1
    },
    {
      "id": "ark_final26_5_d",
      "stage": "final26",
      "cat": "algo",
      "pts": 1,
      "q": "Na schemacie blokowym zamiany liczby binarnej na dziesiętną (od prawej strony) znajdują się dwa bloki warunkowe oznaczone II i III. Które przypisanie pytań do rombów jest poprawne?",
      "hint": "Prześledź wyjścia N obu rombów: z rombu II gałąź N kończy algorytm wypisaniem wyniku, natomiast z rombu III gałąź N kieruje do dodania wagi x.",
      "explain": "Romb <strong>II</strong> sprawdza warunek trwania pętli („Czy liczba składa się z cyfr?” - gdy nie, algorytm wypisuje wynik i kończy). Romb <strong>III</strong> sprawdza ostatni bit („Czy ostatnia cyfra z prawej strony to 0?” - dla 0 idziemy gałęzią T bez dodawania, dla 1 gałęzią N przez blok IV).",
      "source": {
        "file": "Final2026Test.pdf",
        "number": "5.B",
        "page": 3
      },
      "options": [
        "II: Czy ostatnia cyfra liczby (z prawej strony) to 0?; III: Czy liczba składa się z cyfr?",
        "II: Czy liczba składa się z cyfr?; III: Czy ostatnia cyfra liczby (z prawej strony) to 0?",
        "II: Czy wynik jest parzysty?; III: Czy liczba jest mniejsza od 0?",
        "II: Czy liczba składa się z cyfr?; III: Czy x jest równe 0?"
      ],
      "correct": 1,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 490 388",
        "wide": true,
        "ariaLabel": "Schemat blokowy algorytmu zamiany liczby binarnej na dziesiętną z polami I, II, III, IV oraz blokiem x = 2 * x.",
        "caption": "Schemat blokowy zamiany zapisu binarnego na dziesiętny z blokami I-IV (Finał 2026, zad. 5).",
        "body": "<rect x=\"265\" y=\"10\" width=\"110\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"320\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"320\" y1=\"44\" x2=\"320\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,58 316,51 324,51\" fill=\"#334155\"/><polygon points=\"260,58 392,58 380,94 248,94\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"320\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Podaj liczbę</text><line x1=\"320\" y1=\"94\" x2=\"320\" y2=\"110\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,110 316,103 324,103\" fill=\"#334155\"/><rect x=\"255\" y=\"110\" width=\"130\" height=\"44\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"320\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">wynik = .....</text><text x=\"320\" y=\"146\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">x = .....</text><line x1=\"320\" y1=\"154\" x2=\"320\" y2=\"180\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,180 316,173 324,173\" fill=\"#334155\"/><polygon points=\"320,180 374,210 320,240 266,210\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"320\" y=\"216\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">II</text><polyline points=\"374,210 422,210 422,256\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"422,256 418,249 426,249\" fill=\"#334155\"/><text x=\"386\" y=\"204\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"366,256 482,256 470,294 354,294\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"418\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Wypisz wynik</text><line x1=\"418\" y1=\"294\" x2=\"418\" y2=\"318\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"418,318 414,311 422,311\" fill=\"#334155\"/><rect x=\"363\" y=\"318\" width=\"110\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"418\" y=\"340\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"266,210 215,210 215,244\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,244 211,237 219,237\" fill=\"#334155\"/><text x=\"238\" y=\"204\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"215,244 269,274 215,304 161,274\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"215\" y=\"280\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">III</text><polyline points=\"269,274 298,274 298,320\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"298,320 294,313 302,313\" fill=\"#334155\"/><text x=\"278\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"248\" y=\"320\" width=\"100\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"298\" y=\"344\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">IV</text><polyline points=\"161,274 82,274 82,250\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"82,250 78,257 86,257\" fill=\"#334155\"/><text x=\"128\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><polyline points=\"248,338 82,338 82,274\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"22\" y=\"218\" width=\"120\" height=\"32\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"82\" y=\"239\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">x = 2 * x</text><line x1=\"82\" y1=\"218\" x2=\"82\" y2=\"202\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"82,202 78,209 86,209\" fill=\"#334155\"/><rect x=\"22\" y=\"166\" width=\"120\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"82\" y=\"190\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">I</text><polyline points=\"142,184 220,184 220,166 320,166\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,166 313,162 313,170\" fill=\"#334155\"/>"
      }
    },
    {
      "id": "ark_final26_5_e",
      "stage": "final26",
      "cat": "algo",
      "pts": 1,
      "q": "W blokach operacji I oraz IV na tym samym schemacie blokowym zamiany BIN na DEC znajdują się instrukcje: <code>wynik = wynik + x</code> oraz <code>Usuń ostatnią cyfrę z liczby (z prawej strony)</code>. Które dopasowanie jest poprawne?",
      "hint": "Zobacz, który blok wykonuje się tylko w jednej gałęzi rombu III (dla bitu różnego od zera), a który po zejściu obu gałęzi przed powrotem na początek pętli.",
      "explain": "Blok <strong>IV</strong> leży na gałęzi N warunku o cyfrze 0, więc odpowiada za dodanie wagi jedynki (<code>wynik = wynik + x</code>). Blok <strong>I</strong> leży za podwojeniem wagi <code>x = 2 * x</code> i usuwa obsłużoną już cyfrę z prawej strony przed kolejnym sprawdzeniem pętli.",
      "source": {
        "file": "Final2026Test.pdf",
        "number": "5.C",
        "page": 3
      },
      "options": [
        "I: wynik = wynik + x; IV: Usuń ostatnią cyfrę z liczby (z prawej strony)",
        "I: wynik = 0; IV: x = 2 * x",
        "I: Usuń ostatnią cyfrę z liczby (z prawej strony); IV: wynik = wynik + x",
        "I: Podaj liczbę; IV: wynik = wynik * 2"
      ],
      "correct": 2,
      "visual": {
        "type": "svg",
        "viewBox": "0 0 490 388",
        "wide": true,
        "ariaLabel": "Schemat blokowy algorytmu zamiany liczby binarnej na dziesiętną z polami I, II, III, IV oraz blokiem x = 2 * x.",
        "caption": "Schemat blokowy zamiany zapisu binarnego na dziesiętny z blokami I-IV (Finał 2026, zad. 5).",
        "body": "<rect x=\"265\" y=\"10\" width=\"110\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"320\" y=\"32\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">START</text><line x1=\"320\" y1=\"44\" x2=\"320\" y2=\"58\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,58 316,51 324,51\" fill=\"#334155\"/><polygon points=\"260,58 392,58 380,94 248,94\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"320\" y=\"81\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Podaj liczbę</text><line x1=\"320\" y1=\"94\" x2=\"320\" y2=\"110\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,110 316,103 324,103\" fill=\"#334155\"/><rect x=\"255\" y=\"110\" width=\"130\" height=\"44\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"320\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">wynik = .....</text><text x=\"320\" y=\"146\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">x = .....</text><line x1=\"320\" y1=\"154\" x2=\"320\" y2=\"180\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,180 316,173 324,173\" fill=\"#334155\"/><polygon points=\"320,180 374,210 320,240 266,210\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"320\" y=\"216\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">II</text><polyline points=\"374,210 422,210 422,256\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"422,256 418,249 426,249\" fill=\"#334155\"/><text x=\"386\" y=\"204\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><polygon points=\"366,256 482,256 470,294 354,294\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"418\" y=\"280\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">Wypisz wynik</text><line x1=\"418\" y1=\"294\" x2=\"418\" y2=\"318\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"418,318 414,311 422,311\" fill=\"#334155\"/><rect x=\"363\" y=\"318\" width=\"110\" height=\"34\" rx=\"17\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"418\" y=\"340\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">STOP</text><polyline points=\"266,210 215,210 215,244\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"215,244 211,237 219,237\" fill=\"#334155\"/><text x=\"238\" y=\"204\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><polygon points=\"215,244 269,274 215,304 161,274\" fill=\"#ede9fe\" stroke=\"#6d28d9\" stroke-width=\"2\"/><text x=\"215\" y=\"280\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">III</text><polyline points=\"269,274 298,274 298,320\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"298,320 294,313 302,313\" fill=\"#334155\"/><text x=\"278\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">N</text><rect x=\"248\" y=\"320\" width=\"100\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"298\" y=\"344\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">IV</text><polyline points=\"161,274 82,274 82,250\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"82,250 78,257 86,257\" fill=\"#334155\"/><text x=\"128\" y=\"268\" font-size=\"12\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">T</text><polyline points=\"248,338 82,338 82,274\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"22\" y=\"218\" width=\"120\" height=\"32\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"82\" y=\"239\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">x = 2 * x</text><line x1=\"82\" y1=\"218\" x2=\"82\" y2=\"202\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"82,202 78,209 86,209\" fill=\"#334155\"/><rect x=\"22\" y=\"166\" width=\"120\" height=\"36\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"82\" y=\"190\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" font-family=\"'Segoe UI', Inter, Arial, sans-serif\" fill=\"#0f172a\">I</text><polyline points=\"142,184 220,184 220,166 320,166\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"320,166 313,162 313,170\" fill=\"#334155\"/>"
      }
    },
    {
      "id": "ark_final26_8",
      "stage": "final26",
      "cat": "hw",
      "pts": 1,
      "q": "Jasiu zauważył, że w nowym iPadzie znajduje się tylko jeden port wejściowy/wyjściowy: <strong>USB-C</strong>. Co będzie mógł w ten sposób podłączyć do tabletu?",
      "hint": "Zastanów się, jak uniwersalnym standardem jest współczesne złącze USB-C w tabletach i laptopach.",
      "explain": "Złącze <strong>USB-C</strong> w nowoczesnym iPadzie obsługuje jednocześnie ładowanie baterii, transmisję obrazu na zewnętrzny monitor oraz podłączanie pamięci USB (pendrive).",
      "source": {
        "file": "Final2026Test.pdf",
        "number": "8",
        "page": 5
      },
      "options": [
        "Wyłącznie ładowarkę",
        "Wyłącznie monitor",
        "Wyłącznie pendrive",
        "Każdą z wymienionych rzeczy (ładowarkę, monitor i pendrive)"
      ],
      "correct": 3
    }
  ];

  window.KURATORYJNY_EXTRA = { stages, tasks };
})();
