/* Uzupełnienie bazy Trenera Kuratoryjnego na podstawie e-podręczników ZPE:
 * - Zajęcia komputerowe (SP IV-VIII, P11OGTMgn)
 * - Informatyka (LO/Technikum, P10SDXILu)
 * 26 zadań na trzech poziomach trudności (szkolny_zpe: 8, rejonowy_zpe: 10, final_zpe: 8).
 * Opracowanie dydaktyczne z 2-stopniowymi podpowiedziami i pomocami wizualnymi. */
(() => {
  'use strict';

  const stages = {
    szkolny_zpe: {
      label: 'ZPE · Poziom szkolny',
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn)'
    },
    rejonowy_zpe: {
      label: 'ZPE · Poziom rejonowy',
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) i Informatyka (P10SDXILu)'
    },
    final_zpe: {
      label: 'ZPE · Poziom finałowy',
      sourceNote: 'ZPE · Informatyka (P10SDXILu)'
    }
  };

  const svgFont = 'font-family="Segoe UI, system-ui, sans-serif" fill="#0f172a"';

  const scratchCoordsSvg = {
    type: 'svg',
    viewBox: '0 0 420 260',
    wide: true,
    ariaLabel: 'Układ współrzędnych sceny Scratcha: oś pozioma X od minus 240 do 240, oś pionowa Y od minus 180 do 180, punkt startowy duszka w (-40, 30).',
    caption: 'Scena w Scratchu ma środek w (0, 0), zakres X: -240..240 oraz Y: -180..180 (ZPE · Scratch).',
    body: [
      `<rect x="20" y="16" width="380" height="228" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>`,
      `<line x1="20" y1="130" x2="400" y2="130" stroke="#334155" stroke-width="2"/>`,
      `<line x1="210" y1="16" x2="210" y2="244" stroke="#334155" stroke-width="2"/>`,
      `<polygon points="400,130 390,125 390,135" fill="#334155"/>`,
      `<polygon points="210,16 205,26 215,26" fill="#334155"/>`,
      `<text x="386" y="118" text-anchor="end" font-size="12" font-weight="700" ${svgFont}>x = 240</text>`,
      `<text x="28" y="118" text-anchor="start" font-size="12" font-weight="700" ${svgFont}>x = -240</text>`,
      `<text x="220" y="34" font-size="12" font-weight="700" ${svgFont}>y = 180</text>`,
      `<text x="220" y="236" font-size="12" font-weight="700" ${svgFont}>y = -180</text>`,
      `<text x="218" y="146" font-size="11" font-weight="600" fill="#475569" font-family="Segoe UI, system-ui, sans-serif">(0, 0)</text>`,
      `<line x1="178" y1="112" x2="178" y2="130" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      `<line x1="178" y1="112" x2="210" y2="112" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      `<circle cx="178" cy="112" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>`,
      `<rect x="74" y="84" width="96" height="24" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>`,
      `<text x="122" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a" font-family="Segoe UI, system-ui, sans-serif">Start (-40, 30)</text>`
    ].join('')
  };

  const wordRulerSvg = {
    type: 'svg',
    viewBox: '0 0 460 135',
    wide: true,
    ariaLabel: 'Linijka pozioma w edytorze tekstu z podziałką centymetrową od 0 do 14 oraz zaznaczonymi znacznikami wcięcia pierwszego wiersza, wysunięcia i tabulatora.',
    caption: 'Linijka edytora MS Word 2016: trójkąty sterują wcięciami akapitu, a symbol po lewej wybiera rodzaj tabulatora.',
    body: [
      `<rect x="14" y="22" width="432" height="36" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>`,
      `<rect x="14" y="22" width="54" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>`,
      `<rect x="392" y="22" width="54" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>`,
      `<text x="41" y="45" text-anchor="middle" font-size="11" font-weight="700" ${svgFont}>Marg.</text>`,
      `<text x="419" y="45" text-anchor="middle" font-size="11" font-weight="700" ${svgFont}>Marg.</text>`,
      `<text x="90" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>1</text>`,
      `<text x="135" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>3</text>`,
      `<text x="180" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>5</text>`,
      `<text x="225" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>7</text>`,
      `<text x="270" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>9</text>`,
      `<text x="315" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>11</text>`,
      `<text x="360" y="45" text-anchor="middle" font-size="11" font-weight="600" ${svgFont}>13</text>`,
      `<polygon points="96,22 108,22 102,32" fill="#2563eb"/>`,
      `<polygon points="62,56 74,56 68,46" fill="#0f766e"/>`,
      `<rect x="62" y="56" width="12" height="6" fill="#0f766e"/>`,
      `<line x1="102" y1="32" x2="102" y2="82" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 2"/>`,
      `<rect x="20" y="84" width="178" height="36" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>`,
      `<text x="109" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a" font-family="Segoe UI, system-ui, sans-serif">Wcięcie pierwszego wiersza</text>`,
      `<line x1="270" y1="54" x2="270" y2="82" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2"/>`,
      `<path d="M 264,53 L 276,53 M 270,53 L 270,43" stroke="#b45309" stroke-width="2.2" fill="none"/>`,
      `<circle cx="274" cy="48" r="1.8" fill="#b45309"/>`,
      `<rect x="218" y="84" width="210" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>`,
      `<text x="323" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f" font-family="Segoe UI, system-ui, sans-serif">Tabulator na linijce (np. dziesiętny)</text>`
    ].join('')
  };

  const bezierSvg = {
    type: 'svg',
    viewBox: '0 0 460 190',
    wide: true,
    ariaLabel: 'Porównanie grafiki wektorowej opisanej krzywą Beziera z węzłami i uchwytami oraz grafiki rastrowej złożonej z siatki kwadratowych pikseli.',
    caption: 'Po lewej: krzywa wektorowa (węzły i uchwyty). Po prawej: powiększona krawędź obrazu rastrowego (piksele).',
    body: [
      `<rect x="10" y="12" width="212" height="166" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<text x="116" y="34" text-anchor="middle" font-size="12.5" font-weight="700" ${svgFont}>Grafika wektorowa (SVG)</text>`,
      `<path d="M 38,142 C 62,56 164,56 194,132" fill="none" stroke="#1d4ed8" stroke-width="3"/>`,
      `<line x1="38" y1="142" x2="62" y2="56" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      `<line x1="194" y1="132" x2="164" y2="56" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      `<circle cx="62" cy="56" r="4.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>`,
      `<circle cx="164" cy="56" r="4.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>`,
      `<rect x="33" y="137" width="10" height="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>`,
      `<rect x="189" y="127" width="10" height="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="116" y="166" text-anchor="middle" font-size="11" fill="#334155" font-family="Segoe UI, system-ui, sans-serif">Węzły + krzywa Béziera (wzór)</text>`,
      `<rect x="238" y="12" width="212" height="166" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<text x="344" y="34" text-anchor="middle" font-size="12.5" font-weight="700" ${svgFont}>Grafika rastrowa (powiększenie)</text>`,
      `<g stroke="#cbd5e1" stroke-width="1">`,
      `<rect x="278" y="54" width="22" height="22" fill="#f8fafc"/><rect x="300" y="54" width="22" height="22" fill="#f8fafc"/><rect x="322" y="54" width="22" height="22" fill="#1d4ed8"/><rect x="344" y="54" width="22" height="22" fill="#1d4ed8"/><rect x="366" y="54" width="22" height="22" fill="#f8fafc"/><rect x="388" y="54" width="22" height="22" fill="#f8fafc"/>`,
      `<rect x="278" y="76" width="22" height="22" fill="#f8fafc"/><rect x="300" y="76" width="22" height="22" fill="#1d4ed8"/><rect x="322" y="76" width="22" height="22" fill="#93c5fd"/><rect x="344" y="76" width="22" height="22" fill="#93c5fd"/><rect x="366" y="76" width="22" height="22" fill="#1d4ed8"/><rect x="388" y="76" width="22" height="22" fill="#f8fafc"/>`,
      `<rect x="278" y="98" width="22" height="22" fill="#1d4ed8"/><rect x="300" y="98" width="22" height="22" fill="#f8fafc"/><rect x="322" y="98" width="22" height="22" fill="#f8fafc"/><rect x="344" y="98" width="22" height="22" fill="#f8fafc"/><rect x="366" y="98" width="22" height="22" fill="#f8fafc"/><rect x="388" y="98" width="22" height="22" fill="#1d4ed8"/>`,
      `<rect x="278" y="120" width="22" height="22" fill="#1d4ed8"/><rect x="300" y="120" width="22" height="22" fill="#f8fafc"/><rect x="322" y="120" width="22" height="22" fill="#f8fafc"/><rect x="344" y="120" width="22" height="22" fill="#f8fafc"/><rect x="366" y="120" width="22" height="22" fill="#f8fafc"/><rect x="388" y="120" width="22" height="22" fill="#1d4ed8"/>`,
      `</g>`,
      `<text x="344" y="166" text-anchor="middle" font-size="11" fill="#334155" font-family="Segoe UI, system-ui, sans-serif">Siatka pikseli (widoczne schodki)</text>`
    ].join('')
  };

  const subnetMaskSvg = {
    type: 'svg',
    viewBox: '0 0 460 155',
    wide: true,
    ariaLabel: 'Podział adresu IPv4 192.168.10.25 przez maskę 255.255.255.0 na część sieciową (pierwsze trzy oktety) i część hosta (czwarty oktet).',
    caption: 'Maska 255.255.255.0 wyznacza część sieciową (255) oraz numer hosta (0) w adresie IPv4.',
    body: [
      `<rect x="16" y="14" width="302" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="167" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#1e3a8a" font-family="Consolas, monospace">192 . 168 . 10</text>`,
      `<rect x="330" y="14" width="114" height="44" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="2"/>`,
      `<text x="387" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#065f46" font-family="Consolas, monospace">. 25</text>`,
      `<rect x="16" y="68" width="302" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>`,
      `<text x="167" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="#334155" font-family="Consolas, monospace">255 . 255 . 255</text>`,
      `<rect x="330" y="68" width="114" height="36" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>`,
      `<text x="387" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="#334155" font-family="Consolas, monospace">. 0</text>`,
      `<text x="167" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8" font-family="Segoe UI, system-ui, sans-serif">Część sieciowa (wspólna dla podsieci)</text>`,
      `<text x="387" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#047857" font-family="Segoe UI, system-ui, sans-serif">Numer hosta</text>`
    ].join('')
  };

  const cpuBusSvg = {
    type: 'svg',
    viewBox: '0 0 460 175',
    wide: true,
    ariaLabel: 'Schemat połączenia procesora CPU z pamięcią RAM i urządzeniami We/Wy za pomocą trzech magistral systemowych: danych, adresowej oraz sterującej.',
    caption: 'Trzy podstawowe magistrale systemowe w architekturze komputera (ZPE · Informatyka).',
    body: [
      `<rect x="18" y="24" width="104" height="126" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="70" y="82" text-anchor="middle" font-size="16" font-weight="700" fill="#1e3a8a" font-family="Segoe UI, system-ui, sans-serif">CPU</text>`,
      `<text x="70" y="102" text-anchor="middle" font-size="11" fill="#1e3a8a" font-family="Segoe UI, system-ui, sans-serif">(procesor)</text>`,
      `<rect x="338" y="24" width="104" height="56" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="390" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f" font-family="Segoe UI, system-ui, sans-serif">Pamięć RAM</text>`,
      `<rect x="338" y="94" width="104" height="56" rx="10" fill="#d1fae5" stroke="#047857" stroke-width="2"/>`,
      `<text x="390" y="127" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46" font-family="Segoe UI, system-ui, sans-serif">We / Wy</text>`,
      `<line x1="122" y1="46" x2="338" y2="46" stroke="#1d4ed8" stroke-width="3"/>`,
      `<polygon points="338,46 328,41 328,51" fill="#1d4ed8"/>`,
      `<polygon points="122,46 132,41 132,51" fill="#1d4ed8"/>`,
      `<text x="230" y="38" text-anchor="middle" font-size="12" font-weight="700" ${svgFont}>Magistrala danych (dwukierunkowa)</text>`,
      `<line x1="122" y1="88" x2="338" y2="88" stroke="#b45309" stroke-width="3"/>`,
      `<polygon points="338,88 328,83 328,93" fill="#b45309"/>`,
      `<text x="230" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e" font-family="Segoe UI, system-ui, sans-serif">Magistrala ? (wskazuje komórkę)</text>`,
      `<line x1="122" y1="130" x2="338" y2="130" stroke="#047857" stroke-width="3"/>`,
      `<polygon points="338,130 328,125 328,135" fill="#047857"/>`,
      `<polygon points="122,130 132,125 132,135" fill="#047857"/>`,
      `<text x="230" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46" font-family="Segoe UI, system-ui, sans-serif">Magistrala sterująca (sygnały)</text>`
    ].join('')
  };

  const greedyCoinsSvg = {
    type: 'svg',
    viewBox: '0 0 460 110',
    wide: true,
    ariaLabel: 'Zestaw sześciu dostępnych nominałów w automacie biletowym: 50 zł, 20 zł, 10 zł, 5 zł, 2 zł i 1 zł.',
    caption: 'Dostępne nominały w automacie biletowym: algorytm zachłanny wybiera największy możliwy nominał w każdym kroku.',
    body: [
      `<rect x="14" y="22" width="66" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="47" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a" font-family="Segoe UI, system-ui, sans-serif">50 zł</text>`,
      `<rect x="90" y="22" width="66" height="44" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/><text x="123" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#4c1d95" font-family="Segoe UI, system-ui, sans-serif">20 zł</text>`,
      `<rect x="166" y="22" width="66" height="44" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="199" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#065f46" font-family="Segoe UI, system-ui, sans-serif">10 zł</text>`,
      `<circle cx="272" cy="44" r="24" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="272" y="49" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f" font-family="Segoe UI, system-ui, sans-serif">5 zł</text>`,
      `<circle cx="336" cy="44" r="22" fill="#f1f5f9" stroke="#475569" stroke-width="2"/><text x="336" y="49" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>2 zł</text>`,
      `<circle cx="396" cy="44" r="20" fill="#f1f5f9" stroke="#475569" stroke-width="2"/><text x="396" y="49" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>1 zł</text>`,
      `<text x="230" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="#334155" font-family="Segoe UI, system-ui, sans-serif">Kwota do wydania: 88 zł (każdy nominał może wystąpić wiele razy)</text>`
    ].join('')
  };

  const tasks = [
    // === POZIOM SZKOLNY (8 zadań) ===
    {
      id: 'zpe_szk_1',
      stage: 'szkolny_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Sieci komputerowe',
      q: '[ZPE · Poziom szkolny] Uporządkuj cztery typy sieci komputerowych od NAJMNIEJSZEGO zasięgu (np. słuchawki Bluetooth przy biurku) do NAJWIĘKSZEGO (zasięg globalny, np. Internet):',
      options: [
        'A. PAN → LAN → MAN → WAN',
        'B. LAN → PAN → WAN → MAN',
        'C. WAN → MAN → LAN → PAN',
        'D. PAN → MAN → LAN → WAN'
      ],
      correct: 0,
      hint: 'Pomyśl o angielskich rozwinięciach pierwszych liter: Personal (osobista), Local (lokalna), Metropolitan (miejska), Wide (rozległa).',
      explain: 'Kolejność rosnąca zasięgu to <strong>PAN</strong> (osobista, kilka metrów, np. Bluetooth) → <strong>LAN</strong> (lokalna, np. szkoła/dom) → <strong>MAN</strong> (miejska) → <strong>WAN</strong> (rozległa, np. Internet).'
    },
    {
      id: 'zpe_szk_2',
      stage: 'szkolny_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Komunikacja w Internecie',
      q: '[ZPE · Poziom szkolny] Który protokół poczty elektronicznej odpowiada za WYSYŁANIE wiadomości z programu pocztowego do serwera pocztowego?',
      options: [
        'A. POP3',
        'B. IMAP',
        'C. SMTP',
        'D. HTTP'
      ],
      correct: 2,
      hint: 'Dwa spośród tych skrótów służą do odbierania poczty, a tylko jeden do jej wysyłania (Simple Mail Transfer Protocol).',
      explain: '<strong>SMTP</strong> (Simple Mail Transfer Protocol) służy do wysyłania e-maili. Protokoły <code>IMAP</code> i <code>POP3</code> służą do odbierania poczty, a <code>HTTP</code> do przesyłania stron WWW.'
    },
    {
      id: 'zpe_szk_3',
      stage: 'szkolny_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Wyszukiwanie informacji',
      q: '[ZPE · Poziom szkolny] Chcesz wyszukać w Google strony zawierające dokładną frazę „zamek krzyżacki”, ale WYKLUCZYĆ wyniki zawierające słowo „Malbork”. Które zapytanie jest poprawne?',
      options: [
        'A. zamek krzyżacki +Malbork',
        'B. "zamek krzyżacki" -Malbork',
        'C. (zamek krzyżacki) /Malbork',
        'D. "zamek krzyżacki" - Malbork'
      ],
      correct: 1,
      hint: 'Dokładną frazę ujmuje się w cudzysłów, a znak wykluczenia wpisuje się bezpośrednio przed odrzucanym słowem bez spacji.',
      explain: 'Cudzysłów <code>"zamek krzyżacki"</code> wymusza dokładne dopasowanie frazy, a minus bez spacji (<code>-Malbork</code>) wyklucza strony zawierające słowo Malbork.'
    },
    {
      id: 'zpe_szk_4',
      stage: 'szkolny_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Wyszukiwanie informacji',
      q: '[ZPE · Poziom szkolny] Uczeń korzysta z trybu prywatnego (Incognito / InPrivate) w przeglądarce na szkolnym komputerze. Które zdanie jest PRAWDZIWE?',
      options: [
        'A. Po zamknięciu okna przeglądarka nie zapisze lokalnie historii odwiedzonych stron ani plików cookie z tej sesji, ale dostawca internetu i administrator sieci szkolnej nadal mogą widzieć ruch.',
        'B. Tryb prywatny całkowicie ukrywa adres IP komputera przed wszystkimi stronami internetowymi i administratorem sieci.',
        'C. Tryb prywatny blokuje działanie wszystkich wirusów i złośliwych załączników pobieranych z sieci.',
        'D. W trybie prywatnym nie da się zalogować na żadne konto internetowe.'
      ],
      correct: 0,
      hint: 'Tryb prywatny chroni wyłącznie ślady na lokalnym urządzeniu, nie tworzy tunelu anonimizującego w sieci.',
      explain: 'Tryb prywatny nie zachowuje lokalnej historii przeglądania i ciasteczek po zamknięciu okna, lecz <strong>nie czyni użytkownika anonimowym</strong> wobec stron WWW, dostawcy Internetu czy sieci szkolnej.'
    },
    {
      id: 'zpe_szk_5',
      stage: 'szkolny_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Komputer jako narzędzie pracy',
      q: '[ZPE · Poziom szkolny] W specyfikacji monitora podano parametr „144 Hz”. Co określa ta wartość?',
      options: [
        'A. Rozdzielczość ekranu wyrażoną w liczbie pikseli w poziomie.',
        'B. Częstotliwość odświeżania ekranu, czyli liczbę pełnych obrazów wyświetlanych w ciągu jednej sekundy.',
        'C. Maksymalną jasność podświetlenia matrycy.',
        'D. Przekątną ekranu podaną w milimetrach.'
      ],
      correct: 1,
      hint: 'Jednostka herc (Hz) oznacza liczbę cykli (zdarzeń) przypadających na jedną sekundę.',
      explain: '<strong>144 Hz</strong> oznacza częstotliwość odświeżania obrazu: monitor może wyświetlić do 144 klatek (odświeżeń) na sekundę, co poprawia płynność ruchu na ekranie.'
    },
    {
      id: 'zpe_szk_6',
      stage: 'szkolny_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Komputer jako narzędzie pracy',
      q: '[ZPE · Poziom szkolny] Do którego zastosowania najlepiej nadaje się ploter?',
      options: [
        'A. Do zamiany papierowej fotografii na plik cyfrowy.',
        'B. Do precyzyjnego drukowania lub kreślenia wielkoformatowych rysunków technicznych, map i plakatów.',
        'C. Do zwiększenia pojemności pamięci operacyjnej RAM komputera.',
        'D. Do bezprzewodowego udostępniania sieci Wi-Fi w budynku.'
      ],
      correct: 1,
      hint: 'Ploter to urządzenie wyjściowe wykorzystywane m.in. przez architektów, geodetów i pracownie reklamowe.',
      explain: '<strong>Ploter</strong> to urządzenie wyjściowe służące do nanoszenia obrazów (często wielkoformatowych planów, map i wykresów) na arkusze papieru lub folii.'
    },
    {
      id: 'zpe_szk_7',
      stage: 'szkolny_zpe',
      cat: 'algo',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Problem, algorytm, program w Scratch',
      q: '[ZPE · Poziom szkolny] Duszek w programie Scratch znajduje się w punkcie o współrzędnych <code>x = -40</code>, <code>y = 30</code>. Następnie wykonuje kolejno bloki: <code>zmień x o 90</code> oraz <code>zmień y o -50</code>. Podaj nowe współrzędne duszka w formacie <code>x, y</code>.',
      visual: scratchCoordsSvg,
      type: 'text',
      accepted: ['50, -20', '50,-20', '(50, -20)', '(50,-20)', '50 -20'],
      placeholder: 'Wpisz współrzędne, np. 10, -5',
      hint: 'Blok „zmień x o …” dodaje podaną liczbę do dotychczasowego x, a „zmień y o …” dodaje ją do dotychczasowego y.',
      explain: 'Liczymy osobno każdą współrzędną: <code>x = -40 + 90 = 50</code> oraz <code>y = 30 + (-50) = -20</code>. Nowe położenie duszka to <strong>(50, -20)</strong>.'
    },
    {
      id: 'zpe_szk_8',
      stage: 'szkolny_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Opracowywanie tekstów',
      q: '[ZPE · Poziom szkolny] W edytorze MS Word 2016 odróżniamy formatowanie ZNAKOWE od AKAPITOWEGO. Który zestaw zawiera WYŁĄCZNIE parametry formatowania akapitowego?',
      visual: wordRulerSvg,
      options: [
        'A. Krój czcionki, rozmiar czcionki, indeks górny, kolor czcionki',
        'B. Interlinia, justowanie, wcięcie pierwszego wiersza, odstęp po akapicie',
        'C. Pogrubienie, kursywa, podkreślenie, wcięcie pierwszego wiersza',
        'D. Kolor wyróżnienia tekstu, kapitaliki, rozmiar czcionki, przekreślenie'
      ],
      correct: 1,
      hint: 'Zastanów się, które cechy można ustawić dla pojedynczej litery w środku wyrazu, a które dotyczą zawsze całego bloku tekstu zakończonego klawiszem Enter.',
      explain: '<strong>Interlinia</strong>, <strong>justowanie</strong>, <strong>wcięcie pierwszego wiersza</strong> i <strong>odstępy przed/po akapicie</strong> dotyczą całych akapitów. Czcionka, kolor, indeks górny czy kursywa to formatowanie znakowe.'
    },

    // === POZIOM REJONOWY (10 zadań) ===
    {
      id: 'zpe_rej_1',
      stage: 'rejonowy_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Komunikacja w Internecie',
      q: '[ZPE · Poziom rejonowy] Uczeń korzysta ze szkolnej poczty e-mail na komputerze w domu i na smartfonie. Chce, aby po przeczytaniu lub przeniesieniu wiadomości do folderu na jednym urządzeniu zmiana była widoczna także na drugim. Który protokół odbioru poczty powinien skonfigurować?',
      options: [
        'A. IMAP, ponieważ synchronizuje wiadomości i foldery bezpośrednio z serwerem pocztowym.',
        'B. POP3, ponieważ zawsze utrzymuje dwukierunkową synchronizację wszystkich folderów na serwerze.',
        'C. SMTP, ponieważ jest głównym protokołem do synchronizacji folderów odbiorczych.',
        'D. FTP, ponieważ obsługuje szyfrowane skrzynki pocztowe.'
      ],
      correct: 0,
      hint: 'Porównaj działanie protokołów POP3 i IMAP: jeden pobiera pocztę lokalnie, a drugi pracuje na skrzynce przechowywanej na serwerze.',
      explain: '<strong>IMAP</strong> (Internet Message Access Protocol) przechowuje wiadomości na serwerze i synchronizuje ich stan (przeczytane, foldery, wysłane) między wieloma urządzeniami. <code>POP3</code> służy do prostego pobierania poczty na jedno urządzenie.'
    },
    {
      id: 'zpe_rej_2',
      stage: 'rejonowy_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Wyszukiwanie i wykorzystywanie informacji',
      q: '[ZPE · Poziom rejonowy] Które zapytanie w wyszukiwarce Google ograniczy wyniki WYŁĄCZNIE do plików PDF ze słowem „algorytm” opublikowanych w domenie <code>zpe.gov.pl</code>?',
      options: [
        'A. algorytm site:zpe.gov.pl filetype:pdf',
        'B. algorytm url:zpe.gov.pl format:.pdf',
        'C. algorytm site: zpe.gov.pl filetype: pdf',
        'D. algorytm domain=zpe.gov.pl type=pdf'
      ],
      correct: 0,
      hint: 'Pamiętaj o poprawnych nazwach operatorów dla domeny i typu pliku oraz o tym, że po dwukropku nie stawiamy spacji.',
      explain: 'Poprawny zapis to <code>algorytm site:zpe.gov.pl filetype:pdf</code>. Operator <code>site:</code> ogranicza wyszukiwanie do domeny, <code>filetype:</code> do rozszerzenia pliku, a spacja po dwukropku psuje działanie operatora.'
    },
    {
      id: 'zpe_rej_3',
      stage: 'rejonowy_zpe',
      cat: 'excel',
      pts: 2,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Arkusz kalkulacyjny',
      q: '[ZPE · Poziom rejonowy] W komórce <code>B2</code> tabliczki mnożenia wpisano formułę z adresowaniem mieszanym <code>=$A2*B$1</code>, a następnie skopiowano ją do komórki <code>D5</code>. Jaką postać przyjmie formuła w komórce <code>D5</code>?',
      visual: {
        type: 'excel',
        cols: ['A', 'B', 'C', 'D'],
        rows: [
          { n: 1, header: true, cells: ['×', '2', '3', '4'] },
          { n: 2, cells: ['10', '=$A2*B$1', '', ''] },
          { n: 3, cells: ['20', '', '', ''] },
          { n: 4, cells: ['30', '', '', ''] },
          { n: 5, cells: ['40', '', '', '?'] }
        ],
        activeCell: 'B2',
        formula: '=$A2*B$1',
        highlight: ['D5'],
        caption: 'Kopiowanie formuły z adresowaniem mieszanym z komórki B2 do D5 (ZPE · Arkusz kalkulacyjny).'
      },
      type: 'text',
      accepted: ['=$A5*D$1', '=$a5*d$1', '= $A5 * D$1', '=D$1*$A5', '=d$1*$a5'],
      placeholder: 'Wpisz formułę, np. =$A2*B$1',
      hint: 'Znak $ blokuje tylko ten element adresu (kolumnę albo wiersz), przed którym stoi bezpośrednio.',
      explain: 'Przesuwamy formułę z <code>B2</code> do <code>D5</code> (o 2 kolumny w prawo i 3 wiersze w dół). W <code>$A2</code> kolumna A jest zablokowana, a wiersz rośnie z 2 na 5 (<code>$A5</code>). W <code>B$1</code> wiersz 1 jest zablokowany, a kolumna przesuwa się z B na D (<code>D$1</code>). Wynik: <strong><code>=$A5*D$1</code></strong> (co daje 40 × 4 = 160).'
    },
    {
      id: 'zpe_rej_4',
      stage: 'rejonowy_zpe',
      cat: 'excel',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Arkusz kalkulacyjny',
      q: '[ZPE · Poziom rejonowy] W arkuszu MS Excel 2016 w komórce <code>A1</code> wpisano liczbę <code>10</code>, a w <code>A2</code> liczbę <code>15</code>. Zaznaczono razem obie komórki <code>A1:A2</code> i przeciągnięto uchwyt wypełniania (czarny krzyżyk w prawym dolnym rogu zaznaczenia) w dół do <code>A5</code>. Jakie liczby pojawią się kolejno w <code>A3</code>, <code>A4</code> i <code>A5</code>?',
      visual: {
        type: 'excel',
        cols: ['A'],
        rows: [
          { n: 1, cells: ['10'] },
          { n: 2, cells: ['15'] },
          { n: 3, cells: ['?'] },
          { n: 4, cells: ['?'] },
          { n: 5, cells: ['?'] }
        ],
        highlight: ['A1', 'A2'],
        caption: 'Autouzupełnianie serii arytmetycznej w MS Excel 2016 po zaznaczeniu zakresu A1:A2.'
      },
      options: [
        'A. 15, 15, 15',
        'B. 20, 25, 30',
        'C. 10, 15, 10',
        'D. 16, 17, 18'
      ],
      correct: 1,
      hint: 'Gdy zaznaczysz dwie kolejne liczby, Excel rozpoznaje różnicę między nimi jako stały krok ciągu arytmetycznego.',
      explain: 'Różnica między 10 i 15 wynosi +5. Przeciągnięcie uchwytu wypełniania kontynuuje serię arytmetyczną co 5: <strong>20, 25, 30</strong>.'
    },
    {
      id: 'zpe_rej_5',
      stage: 'rejonowy_zpe',
      cat: 'excel',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Arkusz kalkulacyjny',
      q: '[ZPE · Poziom rejonowy] Uczeń chce zabezpieczyć komórki z formułami w MS Excel 2016 przed przypadkowym skasowaniem. Zaznaczył w oknie „Formatuj komórki → Ochrona” pole „Zablokuj”, ale nadal może edytować te komórki. Czego brakuje?',
      options: [
        'A. Włączenia ochrony całego arkusza poleceniem „Chroń arkusz” na karcie Recenzja.',
        'B. Zapisania skoroszytu jako pliku tekstowego .csv.',
        'C. Użycia opcji „Zawijaj tekst” w chronionych komórkach.',
        'D. Wstawienia znaku $ przed każdą liczbą wpisaną w komórce.'
      ],
      correct: 0,
      hint: 'Domyślnie w Excelu prawie wszystkie komórki mają zaznaczony atrybut „Zablokuj”, lecz sam atrybut nie działa bez włączenia mechanizmu ochrony arkusza.',
      explain: 'Opcja „Zablokuj” (i „Ukryj”) zaczyna działać dopiero po uruchomieniu <strong>Recenzja → Chroń arkusz</strong>. Komórki, które mają pozostać edytowalne, trzeba wcześniej odblokować.'
    },
    {
      id: 'zpe_rej_6',
      stage: 'rejonowy_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Opracowywanie tekstów',
      q: '[ZPE · Poziom rejonowy] W dokumencie MS Word 2016 chcesz ustawić pod sobą listę cen (<code>8,99 zł</code>, <code>145,50 zł</code>, <code>12,00 zł</code>) tak, aby wszystkie przecinki dziesiętne znajdowały się idealnie w jednej linii pionowej. Który rodzaj tabulatora ustawisz na linijce?',
      options: [
        'A. Tabulator lewostronny',
        'B. Tabulator środkowy',
        'C. Tabulator dziesiętny',
        'D. Tabulator pionowy (kreska)'
      ],
      correct: 2,
      hint: 'Nazwa tego tabulatora nawiązuje bezpośrednio do znaku oddzielającego część całkowitą od ułamkowej.',
      explain: '<strong>Tabulator dziesiętny</strong> (symbol odwróconego T z kropką po prawej stronie) wyrównuje liczby dokładnie względem przecinka (lub kropki) dziesiętnego.'
    },
    {
      id: 'zpe_rej_7',
      stage: 'rejonowy_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Grafika i multimedia',
      q: '[ZPE · Poziom rejonowy] Dlaczego logo szkoły zapisane w formacie wektorowym <code>SVG</code> (złożone z węzłów i krzywych Béziera) pozostaje idealnie ostre nawet po powiększeniu do rozmiarów banera na ścianę, w przeciwieństwie do pliku rastrowego <code>PNG</code> lub <code>JPG</code>?',
      visual: bezierSvg,
      options: [
        'A. Ponieważ grafika wektorowa opisuje kształty wzorami matematycznymi i jest przeliczana na nowo dla dowolnego powiększenia, a nie zapisana jako stała siatka pikseli.',
        'B. Ponieważ plik SVG zawsze ma rozdzielczość równą dokładnie 100 milionów pikseli.',
        'C. Ponieważ format SVG potrafi wyświetlać wyłącznie kolor czarny i biały.',
        'D. Ponieważ każdy plik SVG jest automatycznie poprawiany przez sztuczną inteligencję w drukarce.'
      ],
      correct: 0,
      hint: 'Porównaj sposób zapisu informacji o linii w obu formatach: współrzędne węzłów i równania krzywych kontra mapa kolorowych kwadracików.',
      explain: 'Grafika wektorowa przechowuje opis geometryczny obiektów (węzły, krzywe Béziera, wypełnienia). Przy powiększaniu komputer na bieżąco przelicza idealnie gładkie krawędzie bez efektu pikselizacji.'
    },
    {
      id: 'zpe_rej_8',
      stage: 'rejonowy_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Grafika i multimedia',
      q: '[ZPE · Poziom rejonowy] Jak nazywa się proces przekształcania grafiki rastrowej (bitmapy, np. zeskanowanego szkicu) w grafikę wektorową złożoną ze ścieżek i krzywych (dostępny m.in. w programie Inkscape)?',
      options: [
        'A. Wektoryzacja (trasowanie bitmapy)',
        'B. Rasteryzacja',
        'C. Defragmentacja',
        'D. Kompresja stratna audio'
      ],
      correct: 0,
      hint: 'Proces odwrotny (zamiana wektorów na siatkę pikseli) nazywa się rasteryzacją.',
      explain: '<strong>Wektoryzacja (trasowanie bitmapy)</strong> wykrywa krawędzie na obrazie rastrowym i tworzy z nich edytowalne ścieżki wektorowe. Operacją odwrotną jest <em>rasteryzacja</em>.'
    },
    {
      id: 'zpe_rej_9',
      stage: 'rejonowy_zpe',
      cat: 'algo',
      pts: 1,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Problem, algorytm, program w Scratch',
      q: '[ZPE · Poziom rejonowy] Przeanalizuj skrypt w Scratchu sterujący duszkiem w grze labiryntowej (ściany labiryntu mają kolor czerwony). Jak zachowa się duszek, gdy gracz naciśnie strzałkę w prawo tuż przed czerwoną ścianą?',
      visual: {
        type: 'scratch',
        ariaLabel: 'Skrypt Scratch: kiedy klawisz strzałka w prawo naciśnięty, zmień x o 5, jeżeli dotyka koloru czerwony to zmień x o -5.',
        caption: 'Obsługa kolizji ze ścianą za pomocą bloku z kategorii Czujniki (ZPE · Scratch).',
        blocks: [
          { kind: 'hat', cat: 'events', text: 'kiedy klawisz [strzałka w prawo ▾] naciśnięty' },
          { kind: 'stack', cat: 'motion', text: 'zmień x o [5]' },
          { kind: 'c-start', cat: 'control', text: 'jeżeli [dotyka koloru czerwony?] to' },
          { kind: 'stack', cat: 'motion', text: 'zmień x o [-5]' },
          { kind: 'c-end', cat: 'control' }
        ]
      },
      options: [
        'A. Przejdzie na drugą stronę ściany i zwiększy prędkość.',
        'B. Po kroku w prawo wykryje dotknięcie koloru czerwonego i natychmiast cofnie się o 5 kroków, więc nie przejdzie przez ścianę.',
        'C. Zatrzyma cały projekt i wymaże wszystkie kolory na scenie.',
        'D. Przesunie się w górę o 5 kroków.'
      ],
      correct: 1,
      hint: 'Prześledź kolejność dwóch instrukcji ruchu: dodanie 5 do x, a zaraz potem warunek sprawdzający czujnik koloru.',
      explain: 'To klasyczny wzorzec kolizji w Scratchu: duszek próbuje przesunąć się o <code>+5</code>, a gdy czujnik <code>dotyka koloru</code> wykryje ścianę, natychmiast wykonuje ruch odwrotny <code>-5</code> i pozostaje na miejscu.'
    },
    {
      id: 'zpe_rej_10',
      stage: 'rejonowy_zpe',
      cat: 'algo',
      pts: 2,
      sourceNote: 'ZPE · Zajęcia komputerowe (P11OGTMgn) · Problem, algorytm, program w Scratch',
      q: '[ZPE · Poziom rejonowy] Duszek w Scratchu uruchamia poniższy skrypt ze startowej pozycji <code>x = -120</code>. Jaką wartość współrzędnej <code>x</code> będzie miał po zakończeniu całej pętli?',
      visual: {
        type: 'scratch',
        ariaLabel: 'Skrypt Scratch: ustaw x na -120, powtórz 5 razy: zmień x o 40, jeżeli x > 0 to zmień x o -10.',
        caption: 'Śledzenie współrzędnej x w pętli z warunkiem (ZPE · Scratch).',
        blocks: [
          { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
          { kind: 'stack', cat: 'motion', text: 'ustaw x na [-120]' },
          { kind: 'c-start', cat: 'control', text: 'powtórz [5]' },
          { kind: 'stack', cat: 'motion', text: 'zmień x o [40]' },
          { kind: 'c-start', cat: 'control', text: 'jeżeli [x > 0] to' },
          { kind: 'stack', cat: 'motion', text: 'zmień x o [-10]' },
          { kind: 'c-end', cat: 'control' },
          { kind: 'c-end', cat: 'control' }
        ]
      },
      type: 'text',
      accepted: ['60', 'x=60', 'x = 60'],
      placeholder: 'Wpisz końcową wartość x',
      hint: 'Zapisz w brudnopisie wartość x po każdym z 5 obiegów pętli. Pamiętaj, że warunek <code>x &gt; 0</code> NIE jest spełniony dla x = 0.',
      explain: 'Kolejne kroki pętli ze startu <code>x = -120</code>:<br>1) <code>-120 + 40 = -80</code> (nie &gt; 0)<br>2) <code>-80 + 40 = -40</code> (nie &gt; 0)<br>3) <code>-40 + 40 = 0</code> (0 nie jest &gt; 0!)<br>4) <code>0 + 40 = 40</code> (&gt; 0 → <code>40 - 10 = 30</code>)<br>5) <code>30 + 40 = 70</code> (&gt; 0 → <code>70 - 10 = 60</code>).<br>Końcowa współrzędna to <strong>60</strong>.'
    },

    // === POZIOM FINAŁOWY (8 zadań) ===
    {
      id: 'zpe_fin_1',
      stage: 'final_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Sieci komputerowe',
      q: '[ZPE · Poziom finałowy] W sieciach lokalnych używa się trzech prywatnych pul adresów IPv4 (RFC 1918): <code>10.0.0.0/8</code>, <code>172.16.0.0–172.31.255.255</code> oraz <code>192.168.0.0/16</code>. Który z poniższych adresów jest adresem PUBLICZNYM (nie należy do żadnej puli prywatnej)?',
      options: [
        'A. 192.168.10.25',
        'B. 10.24.0.15',
        'C. 172.20.5.1',
        'D. 8.8.8.8'
      ],
      correct: 3,
      hint: 'Porównaj pierwsze dwa oktety każdego adresu z trzema zakresami prywatnymi podanymi w treści zadania.',
      explain: '<code>192.168.10.25</code> (pula 192.168.x.x), <code>10.24.0.15</code> (pula 10.x.x.x) i <code>172.20.5.1</code> (16 ≤ 20 ≤ 31) są adresami prywatnymi. <strong>8.8.8.8</strong> to publiczny adres IPv4 (znany m.in. jako publiczny serwer DNS Google).'
    },
    {
      id: 'zpe_fin_2',
      stage: 'final_zpe',
      cat: 'hw',
      pts: 2,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Sieci komputerowe',
      q: '[ZPE · Poziom finałowy] Trzy komputery w pracowni mają ustawioną maskę podsieci <code>255.255.255.0</code> oraz następujące adresy IPv4: K1 = <code>192.168.10.25</code>, K2 = <code>192.168.10.140</code>, K3 = <code>192.168.11.25</code>. Które komputery należą do tej samej podsieci lokalnej?',
      visual: subnetMaskSvg,
      options: [
        'A. Tylko K1 i K2 (mają identyczną część sieciową 192.168.10)',
        'B. Tylko K1 i K3 (mają identyczny ostatni oktet .25)',
        'C. Wszystkie trzy komputery K1, K2 i K3',
        'D. Żadne dwa z nich nie są w tej samej podsieci'
      ],
      correct: 0,
      hint: 'W masce 255.255.255.0 bajty równe 255 wskazują, które oktety adresu IP muszą być identyczne w obrębie jednej podsieci.',
      explain: 'Przy masce <code>255.255.255.0</code> częścią sieciową są pierwsze trzy oktety. K1 i K2 mają sieć <strong>192.168.10.0</strong>, a K3 należy do innej podsieci (<code>192.168.11.0</code>). Ostatni oktet to numer hosta.'
    },
    {
      id: 'zpe_fin_3',
      stage: 'final_zpe',
      cat: 'algo',
      pts: 2,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Projekty programistyczne (Automat biletowy)',
      q: '[ZPE · Poziom finałowy] Automat biletowy wydaje resztę algorytmem zachłannym z nominałów <code>50, 20, 10, 5, 2, 1 zł</code> (w każdym kroku wybiera największy nominał nieprzekraczający pozostałej kwoty). Ile ŁĄCZNIE sztuk banknotów i monet wyda automat dla reszty <code>88 zł</code>?',
      visual: greedyCoinsSvg,
      type: 'text',
      accepted: ['6', '6 sztuk'],
      placeholder: 'Wpisz łączną liczbę sztuk',
      hint: 'Odejmuj kolejno największy możliwy nominał od 88 zł i policz, ile nominałów zużyłeś aż do zera.',
      explain: 'Rozkład zachłanny kwoty 88 zł: <code>88 = 50 + 20 + 10 + 5 + 2 + 1</code>. Automat wyda po 1 sztuce każdego z sześciu nominałów, czyli łącznie <strong>6 sztuk</strong>.'
    },
    {
      id: 'zpe_fin_4',
      stage: 'final_zpe',
      cat: 'algo',
      pts: 2,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Projekty programistyczne (Zgadywanie liczby)',
      q: '[ZPE · Poziom finałowy] W posortowanej rosnąco tablicy zapisano <code>1000</code> różnych liczb. Stosujemy wyszukiwanie binarne (metodę połowienia przedziału), za każdym razem porównując szukaną wartość ze środkowym elementem i odrzucając połowę tablicy. Ile MAKSYMALNIE porównań potrzeba, aby znaleźć dowolną liczbę lub stwierdzić jej brak?',
      type: 'text',
      accepted: ['10', '10 porównań'],
      placeholder: 'Wpisz liczbę porównań',
      hint: 'W każdym kroku przedział zmniejsza się co najmniej o połowę: sprawdź, która najmniejsza potęga dwójki jest nie mniejsza od 1000.',
      explain: 'Po każdym porównaniu zostaje najwyżej połowa elementów: 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1. Ponieważ <code>2⁹ = 512 &lt; 1000 ≤ 1024 = 2¹⁰</code>, wyszukiwanie binarne wykona maksymalnie <strong>10 porównań</strong>.'
    },
    {
      id: 'zpe_fin_5',
      stage: 'final_zpe',
      cat: 'app',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Bazy danych',
      q: '[ZPE · Poziom finałowy] W relacyjnej bazie danych znajduje się tabela <code>Uczniowie</code> z kolumnami <code>ID_ucznia</code>, <code>Imie</code>, <code>Klasa</code> i <code>Punkty</code>. Jak w terminologii baz danych nazywamy: (1) pojedynczy wiersz opisujący jednego ucznia oraz (2) kolumnę <code>ID_ucznia</code> jednoznacznie identyfikującą każdy wiersz?',
      visual: {
        type: 'excel',
        cols: ['ID_ucznia', 'Imie', 'Klasa', 'Punkty'],
        rows: [
          { n: 1, cells: ['101', 'Ala', '8A', '92'] },
          { n: 2, cells: ['102', 'Bartek', '8B', '85'] },
          { n: 3, cells: ['103', 'Celina', '8A', '74'] }
        ],
        highlight: ['ID_ucznia1', 'ID_ucznia2', 'ID_ucznia3'],
        caption: 'Fragment tabeli relacyjnej Uczniowie (ZPE · Bazy danych).'
      },
      options: [
        'A. (1) Rekord, (2) Klucz podstawowy (Primary Key)',
        'B. (1) Kolumna, (2) Hasło administratora',
        'C. (1) Plik CSV, (2) Stopka tabeli',
        'D. (1) Formuła, (2) Zakres bezwzględny'
      ],
      correct: 0,
      hint: 'W tabeli bazy danych kolumny nazywamy polami (atrybutami), a wiersze mają swoją osobną nazwę; kolumna unikalnych identyfikatorów to klucz.',
      explain: 'Pojedynczy wiersz tabeli to <strong>rekord</strong>, kolumna to <strong>pole</strong>, a kolumna z niepowtarzalnymi, niepustymi identyfikatorami wierszy to <strong>klucz podstawowy (Primary Key)</strong>.'
    },
    {
      id: 'zpe_fin_6',
      stage: 'final_zpe',
      cat: 'app',
      pts: 2,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Bazy danych (język SQL)',
      q: '[ZPE · Poziom finałowy] Ile rekordów (wierszy) zwróci poniższe zapytanie SQL wykonane na tabeli <code>Uczniowie</code>?<pre class="code-box">SELECT Imie FROM Uczniowie\nWHERE Klasa = \'8A\' AND Punkty &gt;= 80;</pre>',
      visual: {
        type: 'excel',
        cols: ['ID', 'Imie', 'Klasa', 'Punkty'],
        rows: [
          { n: 1, cells: ['1', 'Ala', '8A', '92'] },
          { n: 2, cells: ['2', 'Bartek', '8B', '88'] },
          { n: 3, cells: ['3', 'Celina', '8A', '79'] },
          { n: 4, cells: ['4', 'Dawid', '8A', '80'] },
          { n: 5, cells: ['5', 'Ewa', '8B', '95'] },
          { n: 6, cells: ['6', 'Filip', '7A', '84'] }
        ],
        caption: 'Tabela Uczniowie do zapytania SQL SELECT ... WHERE (ZPE · Bazy danych).'
      },
      type: 'text',
      accepted: ['2', '2 rekordy', '2 wiersze'],
      placeholder: 'Wpisz liczbę zwróconych rekordów',
      hint: 'Operator AND wymaga spełnienia OBU warunków jednocześnie; zwróć uwagę na znak <code>&gt;=</code> (większe lub równe 80).',
      explain: 'Sprawdzamy oba warunki naraz (<code>Klasa = \'8A\'</code> oraz <code>Punkty &gt;= 80</code>): pasują wyłącznie <strong>Ala</strong> (8A, 92 pkt) oraz <strong>Dawid</strong> (8A, 80 pkt, bo warunek to <code>&gt;=</code>). Celina ma 79 pkt, a Bartek i Ewa są z 8B. Wynik: <strong>2</strong> rekordy.'
    },
    {
      id: 'zpe_fin_7',
      stage: 'final_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · Komputer jako narzędzie pracy',
      q: '[ZPE · Poziom finałowy] W architekturze komputera procesor komunikuje się z pamięcią RAM i urządzeniami przez trzy magistrale systemowe. Którą magistralą CPU przesyła informację o NUMERZE KOMÓRKI PAMIĘCI, z której chce odczytać lub do której chce zapisać dane?',
      visual: cpuBusSvg,
      options: [
        'A. Magistralą adresową',
        'B. Magistralą danych',
        'C. Magistralą zasilającą',
        'D. Magistralą graficzną HDMI'
      ],
      correct: 0,
      hint: 'Każda komórka w pamięci RAM ma swój unikalny numer (adres), a nazwa szukanej magistrali pochodzi wprost od tego słowa.',
      explain: '<strong>Magistrala adresowa</strong> (jednokierunkowa od CPU) wskazuje konkretny adres komórki pamięci lub portu. <em>Magistrala danych</em> przenosi same bity danych, a <em>magistrala sterująca</em> przesyła sygnały synchronizacji i rozkazy odczytu/zapisu.'
    },
    {
      id: 'zpe_fin_8',
      stage: 'final_zpe',
      cat: 'hw',
      pts: 1,
      sourceNote: 'ZPE · Informatyka (P10SDXILu) · System operacyjny',
      q: '[ZPE · Poziom finałowy] Po aktualizacji wadliwego sterownika karty graficznej system Windows zawiesza się przy starcie. Do czego służy uruchomienie komputera w „Trybie awaryjnym” (Safe Mode)?',
      options: [
        'A. Uruchamia system z minimalnym zestawem podstawowych sterowników i usług, co pozwala naprawić błąd lub odinstalować wadliwy sterownik.',
        'B. Automatycznie formatuje dysk C: i usuwa wszystkie pliki osobiste użytkownika.',
        'C. Zwiększa taktowanie procesora ponad normę fabryczną.',
        'D. Całkowicie wyłącza system operacyjny i pozwala uruchomić wyłącznie przeglądarkę WWW.'
      ],
      correct: 0,
      hint: 'Tryb awaryjny jest narzędziem diagnostycznym i naprawczym systemu operacyjnego.',
      explain: '<strong>Tryb awaryjny</strong> ładuje wyłącznie niezbędne składniki i podstawowe sterowniki systemowe. Dzięki temu komputer uruchamia się nawet przy uszkodzonym sterowniku karty graficznej i pozwala bezpiecznie usunąć przyczynę awarii.'
    }
  ];

  window.KURATORYJNY_ZPE = { stages, tasks };
})();
