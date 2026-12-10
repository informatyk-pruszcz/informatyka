// Warstwa danych dla „Pracowni Pism w MS Word 2016 (Klasy IV–VIII)”
// Zgodna z polskim MS Word 2016, standardem SPE i polityką zero-CDN.

export const WORD_ORPHAN_FIND = ' ([aAiIoOuUwWzZ]) ';
export const WORD_ORPHAN_REPLACE = ' \\1^s';

export const DELTA_PROMPT = `### ROLA I CEL (Define)
Działasz jako doświadczony nauczyciel informatyki w szkole podstawowej (klasy IV–VIII) oraz metodyk edukacji cyfrowej. Twoim celem jest zaprojektowanie kompletnej, angażującej karty pracy z redakcji pisma użytkowego lub urzędowego w **MS Word 2016 (wersja polska)**, opartej na 4 warstwach (🟦🟩🟨🟥) i realnych sytuacjach z życia ucznia.

### KONTEKST I WYMAGANIA (Explain)
1. **Środowisko:** Microsoft Word 2016 PL (dokładne nazwy kart i poleceń: Narzędzia główne, Układ, Wstawianie, Projektowanie, Recenzja, Pokaż wszystko ¶, Akapit → Wcięcia i odstępy, Narzędzia tabel → Projektowanie / Układ → Wyświetl linie siatki).
2. **Architektura 4 warstw:**
   - 🟦 **Warstwa 1 (Fundament):** zapis pliku z czytelną nazwą (bez polskich znaków i spacji), marginesy 2,5 cm (lub 2,0–2,5 cm w liście motywacyjnym), włączenie „rentgena” (¶ / Ctrl+Shift+8), jednolita czcionka.
   - 🟩 **Warstwa 2 (Układ i struktura):** wyrównanie skrótami (Ctrl+L, Ctrl+E, Ctrl+R), odstępy Przed/Po zamiast pustych Enterów, niewidzialna tabela 2×1 tam, gdzie dwie kolumny muszą stać w jednym wierszu.
   - 🟨 **Warstwa 3 (Treść i formatowanie):** logiczny podział na akapity (Ctrl+J, interlinia 1,15–1,5, wcięcie pierwszego wiersza 1,25 cm w pismach oficjalnych), listy automatyczne, czytelne tabele lub stopka RODO.
   - 🟥 **Warstwa 4 (Szlif typograficzny i PDF):** automatyczne usuwanie „sierotek” (Ctrl+H → Więcej >> → Użyj symboli wieloznacznych; Znajdź: \` ([aAiIoOuUwWzZ]) \` → Zamień na: \` \\1^s\`), kontrola czystości w widoku ¶, sprawdzenie pisowni (F7), podgląd 1 strony (Ctrl+P) i eksport do PDF.
3. **Dostępność (SPE / WCAG):** krótkie, jednoznaczne kroki, pogrubione skróty i nazwy przycisków, brak ściany tekstu, jasne kryterium gotowości.

### OGRANICZENIA I ZASADY (Limit)
- Czas realizacji: 45 min (wersja podstawowa) lub 90 min (z rozszerzeniami).
- Zakaz przesuwania tekstu spacjami i budowania odstępów wielokrotnym Enterem.
- Bez fikcyjnych narzędzi spoza MS Word 2016 PL; bez podawania prawdziwych danych osobowych uczniów.

### INSTRUKCJA PROCESU TWORZENIA (Train)
1. Zacznij od krótkiego „Dlaczego to pismo działa?” i 3–4 realistycznych tematów do wyboru (szkoła, sport, miasto, prawa konsumenta, rekrutacja).
2. Rozpisz strefy dokumentu na wzorcowej kartce A4 z dokładnymi parametrami czcionki, skrótu klawiszowego, interlinii i widoku „rentgena” (¶, ·, °).
3. Zaprojektuj checklistę 4 warstw (12–15 konkretnych kroków) oraz 2 rozszerzenia dla chętnych.
4. Dodaj krótką ściągawkę dla nauczyciela: 8-minutowe modelowanie przy tablicy, co działa na lekcji i 3 najczęstsze pułapki MS Word 2016.

### STRUKTURA DOKUMENTU WYNIKOWEGO (Action)
Wygeneruj gotowy materiał zawierający:
1. Metryczkę pisma (poziom klasowy, czas, nazwa pliku .docx) i 3–4 inspiracje tematów.
2. Interaktywną makietę A4 (podgląd czysty + rentgen ¶) z tabelą parametrów MS Word 2016.
3. Checklistę 4 warstw (🟦🟩🟨🟥) z krokiem Ctrl+H na sierotki.
4. Strefę rozszerzeń dla chętnych oraz blok metodyczny dla nauczyciela.`;

export const PISMA_DOCS = [
  {
    id: 'zaproszenie',
    icon: '🎈',
    name: 'Zaproszenie',
    tagline: '5 pytań, które sprawiają, że nikt się nie spóźni',
    level: 'iv-v',
    levelLabel: 'Klasy IV–V · Start',
    time: '45 min',
    filename: 'Zaproszenie_Imie_Nazwisko.docx',
    why: 'Zaproszenie to świetny start z MS Word 2016: uczysz się układać tekst na środku bez użycia spacji, wyróżniać najważniejsze informacje i sprawdzać kompletność przekazu według prostej zasady 5 pytań.',
    topics: [
      {
        icon: '🤖',
        title: 'Na pokaz projektów Scratch lub wystawę robotów',
        desc: 'Zaproś rodziców, dyrekcję lub młodszą klasę do sali informatycznej na prezentację prac.'
      },
      {
        icon: '🎲',
        title: 'Na klasowe popołudnie z grami planszowymi',
        desc: 'Podaj godzinę, salę i informację, czy można przynieść własną ulubioną grę.'
      },
      {
        icon: '🎉',
        title: 'Na urodziny, piknik klasowy lub spotkanie koła',
        desc: 'Przygotuj czytelne, estetyczne zaproszenie w eleganckiej ramce na jedną stronę A4.'
      }
    ],
    zones: [
      {
        id: 'title',
        label: 'Nagłówek: ZAPROSZENIE',
        layout: 'center',
        preview: 'ZAPROSZENIE',
        xray: 'ZAPROSZENIE¶',
        font: 'Calibri lub Arial, 18–20 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+E (wyśrodkowanie)',
        spacing: 'Odstęp po akapicie: 18 pt',
        tip: 'Wyśrodkuj nagłówek skrótem Ctrl+E — nigdy nie wciskaj spacji, żeby przesunąć słowo na środek.'
      },
      {
        id: 'who',
        label: 'Kto i Kogo zaprasza',
        layout: 'center',
        preview: 'Klasa 4B Szkoły Podstawowej w Pruszczu Gdańskim\nserdecznie zaprasza Dyrekcję, Nauczycieli i Rodziców',
        xray: 'Klasa·4B·Szkoły·Podstawowej·w°Pruszczu·Gdańskim¶\nserdecznie·zaprasza·Dyrekcję,·Nauczycieli·i°Rodziców¶',
        font: 'Calibri lub Arial, 12–13 pt',
        shortcut: 'Ctrl+E (wyśrodkowanie)',
        spacing: 'Interlinia 1,15 · odstęp po: 10 pt',
        tip: 'To pierwsze dwa z 5 pytań: Kto zaprasza i Kogo zaprasza. Pisz zwroty grzecznościowe wielką literą.'
      },
      {
        id: 'what',
        label: 'Na co? (Nazwa wydarzenia)',
        layout: 'center',
        preview: 'na Szkolny Pokaz Gier w Scratchu i Wystawę Robotów',
        xray: 'na·Szkolny·Pokaz·Gier·w°Scratchu·i°Wystawę·Robotów¶',
        font: 'Calibri lub Arial, 14 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+B + Ctrl+E',
        spacing: 'Odstęp przed: 6 pt, po: 14 pt',
        tip: 'Wyróżnij nazwę wydarzenia pogrubieniem i nieco większą czcionką, aby od razu rzucała się w oczy.'
      },
      {
        id: 'details',
        label: 'Kiedy i Gdzie? (Konkrety)',
        layout: 'center',
        preview: 'Kiedy: piątek, 15 maja 2026 r., godz. 14:00\nGdzie: sala informatyczna nr 12 (I piętro)\nDodatkowo: po pokazie zapraszamy na krótkie warsztaty przy komputerach.',
        xray: 'Kiedy:·piątek,·15·maja·2026°r.,·godz.°14:00¶\nGdzie:·sala·informatyczna·nr°12·(I°piętro)¶\nDodatkowo:·po·pokazie·zapraszamy·na·krótkie·warsztaty·przy·komputerach.¶',
        font: 'Calibri lub Arial, 12 pt (etykiety Kiedy/Gdzie pogrubione)',
        shortcut: 'Ctrl+B na etykietach',
        spacing: 'Interlinia 1,3 · odstęp po: 18 pt',
        tip: 'Sprawdź zasadę 5 pytań: bez dokładnej daty, godziny i numeru sali goście mogą nie trafić na czas.'
      },
      {
        id: 'closing',
        label: 'Podpis organizatorów',
        layout: 'right',
        preview: 'Do zobaczenia!\nUczniowie klasy 4B',
        xray: 'Do·zobaczenia!¶\nUczniowie·klasy·4B¶',
        font: 'Calibri lub Arial, 12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 18 pt',
        tip: 'Podpis na dole przesuń do prawej strony skrótem Ctrl+R.'
      }
    ],
    specs: [
      { element: 'Marginesy i ramka', font: '—', align: '—', spacing: 'Marginesy 2,5 cm + Projektowanie → Obramowanie strony → Ramka' },
      { element: 'Tytuł (ZAPROSZENIE)', font: 'Calibri / Arial, 18–20 pt, B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Odstęp po: 18 pt' },
      { element: 'Kto, Kogo, Na co', font: '12–14 pt (wydarzenie pogrubione)', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Interlinia 1,15–1,3' },
      { element: 'Kiedy i Gdzie', font: '12 pt (etykiety pogrubione)', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Odstęp po: 18 pt' },
      { element: 'Podpis na dole', font: '12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Odstęp przed: 18 pt' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Start i czysta kartka (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz pusty dokument w MS Word 2016 i od razu zapisz go (Ctrl+S) w swoim folderze jako Zaproszenie_Imie_Nazwisko.docx (bez polskich znaków i spacji w nazwie).',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Włącz „rentgen” (¶) i sprawdź marginesy',
            text: 'Na karcie Narzędzia główne kliknij przycisk Pokaż wszystko (¶) lub wciśnij Ctrl+Shift+8. Zobaczysz kropki spacji i znaczniki Enter. Na karcie Układ → Marginesy wybierz Normalne (2,5 cm).',
            orphanHelper: false
          },
          {
            id: '1.3',
            title: 'Wybierz jedną czytelną czcionkę',
            text: 'Ustaw czcionkę Calibri lub Arial (rozmiar 12 pt) dla całego dokumentu — dobrze obsługuje polskie znaki (ą, ć, ę, ł, ń, ó, ś, ź, ż) i jest łatwa do odczytania.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Układ i zasada 5 pytań',
        steps: [
          {
            id: '2.1',
            title: 'Wyśrodkowany tytuł ZAPROSZENIE',
            text: 'Wciśnij Ctrl+E (wyśrodkowanie), wpisz wielkimi literami ZAPROSZENIE, powiększ do 18–20 pt i pogrub (Ctrl+B).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Odpowiedz na wszystkie 5 pytań',
            text: 'W kolejnych akapitach na środku (Ctrl+E) napisz jasno: (1) Kto zaprasza, (2) Kogo, (3) Na co, (4) Kiedy (dzień, data, godzina) oraz (5) Gdzie (miejsce i numer sali).',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Podpis organizatorów z prawej strony',
            text: 'W nowym akapicie na dole naciśnij Ctrl+R (wyrównanie do prawej) i wpisz krótkie pożegnanie oraz podpis, np. „Do zobaczenia! Uczniowie klasy 4B”.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Wyróżnienia i ramka strony',
        steps: [
          {
            id: '3.1',
            title: 'Wyróżnij najważniejsze informacje (Ctrl+B)',
            text: 'Zaznacz nazwę wydarzenia oraz słowa „Kiedy:” i „Gdzie:” i pogrub je skrótem Ctrl+B. Zamiast 5 pustych Enterów zwiększ odstępy akapitów w Układ → Odstępy (Przed / Po).',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Dodaj estetyczną ramkę (Obramowanie strony)',
            text: 'Wejdź w kartę Projektowanie → Obramowanie strony → wybierz Ramka, dobierz prostą linię lub delikatny kolor pasujący do okazji i zatwierdź OK.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Opcjonalna grafika bez psucia tekstu',
            text: 'Jeśli dodajesz ilustrację (Wstawianie → Obrazy), kliknij ją i ustaw Narzędzia obrazów → Formatowanie → Zawijaj tekst → Góra i dół lub Kwadrat, aby obraz nie przykrywał tekstu.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Kontrola czystości (¶), pisowni i PDF',
        steps: [
          {
            id: '4.1',
            title: 'Test „rentgena” (¶)',
            text: 'Przy włączonym przycisku ¶ sprawdź, czy nigdzie nie ma podwójnych kropek (··) ani spacji użytych do wyśrodkowania tekstu. Usuń zbędne puste akapity.',
            orphanHelper: false
          },
          {
            id: '4.2',
            title: 'Sprawdzenie pisowni (F7) i 5 pytań',
            text: 'Wciśnij klawisz F7 (lub Recenzja → Pisownia i gramatyka) i popraw podkreślone błędy. Przeczytaj na głos: czy gość zna odpowiedź na Kto, Kogo, Na co, Kiedy i Gdzie?',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Podgląd 1 strony (Ctrl+P) i eksport PDF',
            text: 'Wciśnij Ctrl+P i sprawdź, czy zaproszenie mieści się na dokładnie 1 stronie w ramce. Zapisz plik, a potem utwórz kopię do druku: Plik → Zapisz jako → PDF (*.pdf).',
            orphanHelper: false
          },
          {
            id: '4.4',
            title: 'Dla chętnych: usuń „sierotki” (Ctrl+H)',
            text: 'Chcesz podnieść poziom jak klasy starsze? Wciśnij Ctrl+H, kliknij Więcej >>, zaznacz „Użyj symboli wieloznacznych” i wklej poniższą formułę, aby jednoliterowe słowa (w, i, z, o, a, u) nie zostawały same na końcu wiersza.',
            orphanHelper: true
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Dwa zaproszenia na jednej kartce A4',
        desc: 'Przełącz Układ → Orientacja → Pozioma oraz Kolumny → Dwie, aby wydrukować dwa mniejsze zaproszenia na jednej kartce i oszczędzić papier.'
      },
      {
        title: 'Autorska ikona i podpis źródła',
        desc: 'Wstaw własny rysunek z Painta lub darmową ilustrację (np. z katalogu lekcyjnego) i dodaj na dole drobny podpis autora (9 pt).'
      }
    ],
    teacher: {
      modeling: [
        'Włącz ¶ (Ctrl+Shift+8) na rzutniku i pokaż różnicę między wyśrodkowaniem przez Ctrl+E a „przepychaniem” napisu 25 spacjami.',
        'Wypisz na tablicy 5 pytań kontrolnych (Kto? Kogo? Na co? Kiedy? Gdzie?) jako checklistę do wzajemnego sprawdzenia w parach.',
        'Pokaż ścieżkę Projektowanie → Obramowanie strony → Ramka (ostrzegając przed zbyt grubymi wzorkami zasłaniającymi tekst).',
        'Zademonstruj F7 oraz zapis do PDF jako gotowy format do wysłania rodzicom lub wydruku.'
      ],
      works: [
        'Zasada 5 pytań jest dla czwarto- i piątoklasistów natychmiast zrozumiała — uczniowie sami wyłapują w parach brak godziny albo numeru sali.',
        'Ramka wokół strony daje szybki efekt „wow” i motywuje do dbania o czystość dokumentu.'
      ],
      pitfalls: [
        'Ustawianie tekstu na środku za pomocą serii spacji zamiast Ctrl+E (wystarczy zmienić rozmiar czcionki i cały układ się rozjeżdża).',
        'Wybieranie fikuśnej czcionki dekoracyjnej, która nie ma polskich liter (ą, ę, ł, ś) i zamienia je na inną czcionkę.',
        'Wklejanie wielkiego obrazka bez zmiany opcji Zawijaj tekst, co rozbija zaproszenie na dwie strony.'
      ]
    }
  },
  {
    id: 'ogloszenie',
    icon: '📢',
    name: 'Ogłoszenie',
    tagline: 'krótko, wyraźnie i czytelnie — także z ilustracją (temat V 1.4)',
    level: 'iv-v',
    levelLabel: 'Klasy IV–V · Start',
    time: '45 min',
    filename: 'Ogloszenie_Imie_Nazwisko.docx',
    why: 'Dobre ogłoszenie na szkolnej tablicy musi dać się przeczytać w 5 sekund z odległości kroku. Uczysz się mocnego tytułu, krótkiej listy wypunktowanej i bezpiecznego ustawiania ilustracji obok tekstu (zgodne z tematem V 1.4).',
    topics: [
      {
        icon: '🐾',
        title: 'Szkolna zbiórka karmy i kocyków dla schroniska',
        desc: 'Poinformuj uczniów o terminie zbiórki, miejscu oddawania darów i liście potrzebnych rzeczy.'
      },
      {
        icon: '🎒',
        title: 'Zaginiony przedmiot w szkole',
        desc: 'Opisz krótko zgubę (np. niebieski worek na WF lub klucz do szafki) i wskaż, gdzie ją oddać.'
      },
      {
        icon: '🤖',
        title: 'Wystawa robotów lub kiermasz książek (V 1.4)',
        desc: 'Zapowiedz szkolne wydarzenie i dodaj ilustrację tak, aby po dopisaniu zdania nadal było widać godzinę i salę.'
      }
    ],
    zones: [
      {
        id: 'title',
        label: 'Mocny tytuł ogłoszenia',
        layout: 'center',
        preview: 'OGŁOSZENIE\nSzkolna Zbiórka Karmy dla Schroniska',
        xray: 'OGŁOSZENIE¶\nSzkolna·Zbiórka·Karmy·dla·Schroniska¶',
        font: 'Arial lub Calibri, 16–18 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp po: 14 pt',
        tip: 'Tytuł musi być największym elementem kartki — przechodzący korytarzem uczeń ma od razu wiedzieć, czego dotyczy ogłoszenie.'
      },
      {
        id: 'intro',
        label: 'Krótki opis (2–3 zdania)',
        layout: 'left',
        preview: 'Samorząd Uczniowski organizuje zbiórkę karmy, kocyków i zabawek dla podopiecznych lokalnego schroniska dla zwierząt. Każda puszka i paczka ma znaczenie!',
        xray: 'Samorząd·Uczniowski·organizuje·zbiórkę·karmy,·kocyków·i°zabawek·dla·podopiecznych·lokalnego·schroniska·dla·zwierząt.·Każda·puszka·i°paczka·ma·znaczenie!¶',
        font: 'Arial lub Calibri, 12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp po: 12 pt',
        tip: 'Pisz krótko i konkretnie — bez długich wypracowań. Zamiast ściany tekstu użyj niżej listy wypunktowanej.'
      },
      {
        id: 'bullets',
        label: 'Lista wypunktowana (Kiedy / Gdzie / Co)',
        layout: 'left',
        preview: '• Kiedy: od 12 do 19 grudnia 2026 r. (na wszystkich przerwach)\n• Gdzie: hol główny przy portierni (oznakowane kartony)\n• Co przynosimy: suchą i mokrą karmę, czyste koce, smycze',
        xray: '•→Kiedy:·od·12·do·19·grudnia·2026°r.·(na·wszystkich·przerwach)¶\n•→Gdzie:·hol·główny·przy·portierni·(oznakowane·kartony)¶\n•→Co·przynosimy:·suchą·i°mokrą·karmę,·czyste·koce,·smycze¶',
        font: 'Arial lub Calibri, 12 pt (hasła pogrubione)',
        shortcut: 'Narzędzia główne → Punktory',
        spacing: 'Interlinia 1,3 · odstęp po: 14 pt',
        tip: 'Użyj prawdziwych Punktorów z paska narzędzi zamiast wpisywać ręcznie myślniki — Word równo ustawi wcięcia.'
      },
      {
        id: 'contact',
        label: 'Dane kontaktowe na dole',
        layout: 'left',
        preview: 'Kontakt: Zuzanna Nowak (klasa 5A) lub opiekun Samorządu w sali nr 14.\nDziękujemy za pomoc!',
        xray: 'Kontakt:·Zuzanna·Nowak·(klasa·5A)·lub·opiekun·Samorządu·w°sali·nr°14.¶\nDziękujemy·za·pomoc!¶',
        font: 'Arial lub Calibri, 11–12 pt (słowo Kontakt pogrubione)',
        shortcut: 'Ctrl+L + Ctrl+B',
        spacing: 'Odstęp przed: 14 pt',
        tip: 'W szkolnym ogłoszeniu podawaj klasę lub numer sali — ze względów bezpieczeństwa NIE wpisuj prywatnego adresu domowego.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony (Układ → Marginesy → Normalne)' },
      { element: 'Tytuł + temat', font: 'Arial / Calibri, 16–18 pt, B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Odstęp po: 14 pt' },
      { element: 'Krótki opis', font: '12 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Interlinia 1,15, po: 12 pt' },
      { element: 'Lista konkretów', font: '12 pt (etykiety pogrubione)', align: 'Automatyczne Punktory', spacing: 'Interlinia 1,3' },
      { element: 'Kontakt na dole', font: '11–12 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Odstęp przed: 14 pt' },
      { element: 'Ilustracja (opcja V 1.4)', font: 'Podpis źródła 9–10 pt', align: 'Zawijaj tekst → Kwadrat', spacing: 'Nie może zakrywać godziny ani sali' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Utwórz pusty dokument i zapisz go jako Ogloszenie_Imie_Nazwisko.docx (bez polskich liter i spacji w nazwie).',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Włącz znaki formatowania (¶) i marginesy 2,5 cm',
            text: 'Kliknij przycisk Pokaż wszystko (¶) lub wciśnij Ctrl+Shift+8. Sprawdź na karcie Układ → Marginesy, czy wybrane są Normalne (2,5 cm).',
            orphanHelper: false
          },
          {
            id: '1.3',
            title: 'Czcionka czytelna z daleka',
            text: 'Wybierz prostą czcionkę bezszeryfową (Arial lub Calibri, 12 pt) — jest najlepiej widoczna na szkolnej tablicy ogłoszeń.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Tytuł, opis i lista wypunktowana',
        steps: [
          {
            id: '2.1',
            title: 'Mocny tytuł ogłoszenia (16–18 pt)',
            text: 'Wyśrodkuj (Ctrl+E), pogrub (Ctrl+B) i ustaw rozmiar 16–18 pt. Wpisz słowo OGŁOSZENIE, a w kolejnym wierszu krótki temat wydarzenia lub zbiórki.',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Krótki akapit wprowadzający',
            text: 'Przełącz na wyrównanie do lewej (Ctrl+L, 12 pt, bez pogrubienia) i napisz 2–3 zdania: co się dzieje i dlaczego warto zareagować.',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Lista wypunktowana (Kiedy / Gdzie / Kontakt)',
            text: 'Włącz Narzędzia główne → Punktory i utwórz 3 krótkie punkty: Kiedy, Gdzie oraz Co zabrać / Nagroda (albo opis zaginionej rzeczy). Pogrub same etykiety przed dwukropkiem.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Kontakt i bezpieczna ilustracja (V 1.4)',
        steps: [
          {
            id: '3.1',
            title: 'Czytelny kontakt na dole (bez danych wrażliwych)',
            text: 'Wyłącz punktory, dodaj odstęp Przed: 12 pt i wpisz na dole dane kontaktowe (np. imię, klasa, numer sali). Nie podawaj na szkolnym ogłoszeniu prywatnego adresu domowego.',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Opcjonalna ilustracja z zawijaniem Kwadrat',
            text: 'Jeśli wstawiasz obrazek (Wstawianie → Obrazy), ustaw Narzędzia obrazów → Formatowanie → Zawijaj tekst → Kwadrat (nigdy „Przed tekstem”!). Dodaj krótki podpis autora ilustracji.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Test poprawki redaktora (V 1.4)',
            text: 'Spróbuj dopisać jedno dodatkowe zdanie przed punktem „Kiedy:”. Sprawdź, czy po tej zmianie godzina i sala nadal są w 100% widoczne i nic ich nie zakrywa.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Kontrola (¶), F7 i eksport PDF',
        steps: [
          {
            id: '4.1',
            title: 'Kontrola czystości pod „rentgenem” (¶)',
            text: 'Sprawdź przy włączonym ¶, czy lista ma prawdziwe punktory (ze strzałką tabulatora), a nie ręczne myślniki, oraz czy nie ma podwójnych spacji.',
            orphanHelper: false
          },
          {
            id: '4.2',
            title: 'Sprawdzenie pisowni (F7) i test 5 sekund',
            text: 'Wciśnij F7 i popraw błędy. Poproś osobę z ławki, by spojrzała na ekran przez 5 sekund — czy od razu potrafi odczytać Kiedy, Gdzie i do kogo się zgłosić?',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Zapisz kopię do druku (PDF)',
            text: 'Obejrzyj podgląd wydruku (Ctrl+P), upewnij się, że ogłoszenie zajmuje 1 przejrzystą stronę i zapisz kopię PDF (Plik → Zapisz jako → PDF).',
            orphanHelper: false
          },
          {
            id: '4.4',
            title: 'Dla chętnych: usuń „sierotki” (Ctrl+H)',
            text: 'Chcesz zadbać o typografię jak redaktor? Użyj Ctrl+H z opcją „Użyj symboli wieloznacznych” i poniższej formuły, aby pojedyncze litery (w, i, z, o, a, u) nie wisiały na końcach wierszy.',
            orphanHelper: true
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Zrywki z kontaktem na dole kartki',
        desc: 'Wstaw na dole strony tabelę 1 wiersz × 6 kolumn, wpisz w każdą komórkę klasę/salę i obróć tekst pionowo (Narzędzia tabel → Układ → Kierunek tekstu).'
      },
      {
        title: 'Wersja plakatowa A4 z ramką',
        desc: 'Powiększ główne punkty do 14 pt, dodaj delikatne obramowanie strony (Projektowanie → Obramowanie strony) i sprawdź czytelność z 2 metrów.'
      }
    ],
    teacher: {
      modeling: [
        'Pokaż na przykładzie różnicę między ścianą tekstu a ogłoszeniem z mocnym tytułem i 3-punktową listą wypunktowaną.',
        'Zademonstruj Narzędzia główne → Punktory vs ręczne wpisywanie myślników.',
        'Jeśli łączysz zajęcia z tematem V 1.4, pokaż kolizję obrazu ustawionego „Przed tekstem” i natychmiastową naprawę opcją Zawijaj tekst → Kwadrat.',
        'Przypomnij zasadę higieny cyfrowej: w ogłoszeniu szkolnym podajemy salę lub klasę, a nie prywatny adres zamieszkania.'
      ],
      works: [
        '„Test 5 sekund” w parach świetnie uczy hierarchii wizualnej — uczniowie sami zauważają, co trzeba pogrubić lub skrócić.',
        'Połączenie z tematem V 1.4 pozwala od razu utrwalić bezpieczne zawijanie ilustracji w MS Word 2016.'
      ],
      pitfalls: [
        'Wstawianie ilustracji z domyślnym lub przypadkowym ustawieniem „Przed tekstem”, które zakrywa godzinę wydarzenia.',
        'Wpisywanie długiego opowiadania zamiast krótkiej listy konkretów (Kiedy / Gdzie / Kontakt).',
        'Ręczne robienie listy myślnikiem i spacją zamiast automatycznych Punktorów.'
      ]
    }
  },
  {
    id: 'podanie',
    icon: '📄',
    name: 'Podanie / Wniosek',
    tagline: 'oficjalna prośba do dyrekcji, szkoły lub urzędu',
    level: 'vi-vii',
    levelLabel: 'Klasy VI–VII · Urzędowe',
    time: '45–90 min',
    filename: 'Podanie_Imie_Nazwisko.docx',
    why: 'Podanie (wniosek) to pierwsze pismo urzędowe, z którym spotkasz się w szkole, podczas rekrutacji i w urzędach. Uczy klasycznego układu narożników, trzyczęściowej argumentacji, wcięć akapitowych oraz poprawnej listy załączników.',
    topics: [
      {
        icon: '🪪',
        title: 'O wydanie duplikatu legitymacji szkolnej',
        desc: 'Krótka, rzeczowa prośba po zniszczeniu lub zgubieniu dokumentu wraz z listą załączników.'
      },
      {
        icon: '🏫',
        title: 'O przyjęcie do wybranej klasy lub szkoły (rekrutacja)',
        desc: 'Symulacja wniosku rekrutacyjnego z uzasadnieniem zainteresowań i osiągnięć.'
      },
      {
        icon: '🏆',
        title: 'O zwolnienie z zajęć na zawody lub konkurs',
        desc: 'Prośba o usprawiedliwienie nieobecności podczas reprezentowania szkoły.'
      },
      {
        icon: '💻',
        title: 'O udostępnienie sali informatycznej na zajęcia koła',
        desc: 'Wniosek grupy uczniów o możliwość przygotowania projektu pod opieką nauczyciela.'
      }
    ],
    zones: [
      {
        id: 'date',
        label: 'Miejscowość i data',
        layout: 'right',
        preview: 'Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pruszcz·Gdański,·08.12.2026°r.¶',
        font: 'Calibri / Arial / Times New Roman, 11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Interlinia 1,15 · odstęp po: 6 pt',
        tip: 'Prawy górny róg strony. Użyj twardej spacji (Ctrl+Shift+Spacja) przed skrótem „r.” i nigdy nie przesuwaj daty spacjami.'
      },
      {
        id: 'sender',
        label: 'Dane nadawcy (lewy blok)',
        layout: 'left',
        preview: 'Jan Kowalski\nUczeń klasy 7A\nul. Szkolna 12, 83-000 Pruszcz Gdański\ne-mail: jan.kowalski@szkola.pl',
        xray: 'Jan·Kowalski¶\nUczeń·klasy·7A¶\nul.°Szkolna·12,·83-000·Pruszcz·Gdański¶\ne-mail:·jan.kowalski@szkola.pl¶',
        font: 'Calibri / Arial / Times New Roman, 11–12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp między wierszami: 0 pt',
        tip: 'Podaj imię, nazwisko, klasę i dane kontaktowe. Jeśli Word dodaje duże przerwy po każdym Enterze, zaznacz blok i ustaw Odstęp Po: 0 pt.'
      },
      {
        id: 'recipient',
        label: 'Dane adresata (prawy blok)',
        layout: 'right',
        preview: 'Dyrektor\nSzkoły Podstawowej nr 1\nw Pruszczu Gdańskim',
        xray: 'Dyrektor¶\nSzkoły·Podstawowej·nr°1¶\nw°Pruszczu·Gdańskim¶',
        font: 'Calibri / Arial / Times New Roman, 11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 12 pt · interlinia 1,15',
        tip: 'Adresata wpisuj poniżej bloku nadawcy po prawej stronie. Zamiast 3 pustych Enterów ustaw w Akapicie Odstęp Przed: 12 pt.'
      },
      {
        id: 'title',
        label: 'Tytuł: PODANIE / WNIOSEK',
        layout: 'center',
        preview: 'PODANIE',
        xray: 'PODANIE¶',
        font: '14–16 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp przed: 18 pt, po: 12 pt',
        tip: 'Wielkie litery bez kropki na końcu. Zadbaj o wyraźne światło nad i pod tytułem dzięki parametrom Odstęp Przed/Po.'
      },
      {
        id: 'body',
        label: 'Treść główna (3 akapity)',
        layout: 'justify',
        preview: 'Zwracam się z uprzejmą prośbą o wydanie duplikatu mojej legitymacji szkolnej (nr 142/2024).\nProśbę swoją motywuję tym, że dotychczasowy dokument uległ przypadkowemu zniszczeniu podczas powrotu z wycieczki szkolnej, a legitymacja jest mi niezbędna do codziennych dojazdów komunikacją miejską.\nProszę o pozytywne rozpatrzenie mojego podania.',
        xray: 'Zwracam·się·z°uprzejmą·prośbą·o°wydanie·duplikatu·mojej·legitymacji·szkolnej·(nr°142/2024).¶\nProśbę·swoją·motywuję·tym,·że·dotychczasowy·dokument·uległ·przypadkowemu·zniszczeniu·podczas·powrotu·z°wycieczki·szkolnej,·a°legitymacja·jest·mi·niezbędna·do·codziennych·dojazdów·komunikacją·miejską.¶\nProszę·o°pozytywne·rozpatrzenie·mojego·podania.¶',
        font: '12 pt, jednolita czcionka',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Trzy klarowne akapity: (1) konkretna prośba, (2) rzeczowe uzasadnienie, (3) uprzejma prośba o pozytywne rozpatrzenie. Wcięcie 1,25 cm ustaw w oknie Akapit.'
      },
      {
        id: 'signature',
        label: 'Zwrot końcowy i miejsce na podpis',
        layout: 'right',
        preview: 'Z poważaniem\n\n............................................\nJan Kowalski',
        xray: 'Z°poważaniem¶\n¶\n............................................¶\nJan·Kowalski¶',
        font: '12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 18 pt · światło na podpis odręczny',
        tip: 'Zostaw 2–3 wiersze pustej przestrzeni nad linią kropkowaną lub nazwiskiem, aby dało się wygodnie złożyć podpis długopisem.'
      },
      {
        id: 'attachments',
        label: 'Załączniki (lista numerowana)',
        layout: 'left',
        preview: 'Załączniki:\n1. Aktualne zdjęcie legitymacyjne (format 30×42 mm).\n2. Potwierdzenie opłaty za wydanie duplikatu.',
        xray: 'Załączniki:¶\n1.→Aktualne·zdjęcie·legitymacyjne·(format·30×42·mm).¶\n2.→Potwierdzenie·opłaty·za·wydanie·duplikatu.¶',
        font: '11–12 pt (nagłówek Załączniki pogrubiony)',
        shortcut: 'Ctrl+L + Narzędzia główne → Numerowanie',
        spacing: 'Odstęp przed: 18 pt · interlinia 1,15',
        tip: 'Użyj automatycznego numerowania z paska narzędzi. Jeśli nie dołączasz żadnych dokumentów, pomiń tę sekcję.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony' },
      { element: 'Miejscowość i data', font: 'Calibri / Arial / TNR, 11–12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Interlinia 1,15' },
      { element: 'Nadawca', font: '11–12 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Interlinia 1,15, odstęp po: 0 pt' },
      { element: 'Adresat', font: '11–12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Odstęp przed: 12 pt' },
      { element: 'Tytuł (PODANIE / WNIOSEK)', font: '14–16 pt, B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 18 pt, Po: 12 pt' },
      { element: 'Treść (3 akapity)', font: '12 pt', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza 1,25 cm' },
      { element: 'Podpis odręczny', font: '12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Min. 2–3 wiersze wolnego miejsca' },
      { element: 'Załączniki', font: '11–12 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Automatyczna lista numerowana' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz nowy dokument w MS Word 2016 i od razu zapisz go jako Podanie_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm i jedna czcionka',
            text: 'Ustaw Układ → Marginesy → Normalne (2,5 cm z każdej strony) oraz jedną oficjalną czcionkę: Calibri, Arial lub Times New Roman (12 pt).',
            orphanHelper: false
          },
          {
            id: '1.3',
            title: 'Włącz „rentgen dokumentu” (¶)',
            text: 'Włącz Narzędzia główne → Pokaż wszystko (¶) lub wciśnij Ctrl+Shift+8. Zostaw ten widok włączony do końca pracy.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Układ narożników i nagłówka',
        steps: [
          {
            id: '2.1',
            title: 'Miejscowość i data po prawej (Ctrl+R)',
            text: 'Wyrównaj do prawej (Ctrl+R) i wpisz miejscowość oraz datę, np. „Pruszcz Gdański, 08.12.2026 r.”.',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Nadawca po lewej (Ctrl+L)',
            text: 'W kolejnym akapicie wciśnij Ctrl+L i wpisz dane nadawcy (imię, nazwisko, klasa, dane kontaktowe). Ustaw Odstęp Po: 0 pt w wierszach adresu, aby blok był zwarty.',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Adresat po prawej (Ctrl+R)',
            text: 'Wyrównaj do prawej (Ctrl+R), ustaw Odstęp Przed: 12 pt i wpisz pełną nazwę adresata (np. Dyrektor Szkoły Podstawowej nr 1 w Pruszczu Gdańskim).',
            orphanHelper: false
          },
          {
            id: '2.4',
            title: 'Tytuł PODANIE lub WNIOSEK',
            text: 'Wyśrodkuj (Ctrl+E), ustaw 14–16 pt, pogrub (Ctrl+B), dodaj Odstęp Przed: 18 pt i Po: 12 pt, a następnie wpisz PODANIE (lub WNIOSEK) bez kropki na końcu.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Trzy akapity, podpis i załączniki',
        steps: [
          {
            id: '3.1',
            title: 'Wpisz 3 spójne akapity treści',
            text: 'Akapit 1: jasna prośba („Zwracam się z uprzejmą prośbą o…”). Akapit 2: rzeczowe uzasadnienie („Prośbę swoją motywuję…”). Akapit 3: zakończenie („Proszę o pozytywne rozpatrzenie…”).',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Wyjustuj (Ctrl+J), interlinia i wcięcie 1,25 cm',
            text: 'Zaznacz 3 akapity treści, wciśnij Ctrl+J, otwórz okno Akapit (mała strzałka w prawym dolnym rogu grupy Akapit) i ustaw: Specjalne → Pierwszy wiersz → 1,25 cm oraz Interlinia → 1,15 lub 1,5 wiersza.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Podpis z miejscem na złożenie ręczne',
            text: 'W nowym akapicie (Ctrl+R, bez wcięcia pierwszego wiersza) wpisz „Z poważaniem”, zostaw 2–3 wiersze wolnego miejsca na odręczny podpis i dodaj swoje imię oraz nazwisko.',
            orphanHelper: false
          },
          {
            id: '3.4',
            title: 'Numerowana lista załączników',
            text: 'Na dole po lewej (Ctrl+L) wpisz „Załączniki:” i użyj Narzędzia główne → Numerowanie, aby ponumerować dołączone dokumenty (np. zdjęcie, potwierdzenie opłaty).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i kontrola (¶, Ctrl+H)',
        steps: [
          {
            id: '4.1',
            title: 'Automatyczne usunięcie „sierotek” (Ctrl+H)',
            text: 'Wciśnij Ctrl+H, kliknij Więcej >> i zaznacz „Użyj symboli wieloznacznych”. Skopiuj obie poniższe formuły (wraz ze spacjami!) i kliknij Zamień wszystko — Word zamieni spacje po pojedynczych literach (w, i, z, o, a, u) na twarde spacje (°).',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Audyt czystości w widoku „rentgena” (¶)',
            text: 'Przejrzyj cały dokument przy włączonym ¶: usuń podwójne spacje, spacje przed przecinkiem lub kropką oraz zbędne puste Entery.',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Pisownia (F7), podgląd 1 strony i PDF',
            text: 'Wciśnij F7, sprawdź podgląd wydruku (Ctrl+P — wszystko na 1 stronie A4) i zapisz gotową kopię PDF (Plik → Zapisz jako → PDF).',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Zgoda rodzica / opiekuna prawnego',
        desc: 'Pod listą załączników dodaj blok: „Wyrażam zgodę na udział mojego dziecka…” wraz z miejscem na datę i czytelny podpis rodzica.'
      },
      {
        title: 'Tabela harmonogramu zajęć',
        desc: 'Przy wniosku o udostępnienie sali wstaw estetyczną tabelę 3×3 (Dzień | Godziny | Opiekun) z pogrubionym nagłówkiem.'
      }
    ],
    teacher: {
      modeling: [
        'Pierwsze 2 minuty: włącz ¶ (Ctrl+Shift+8), ustaw marginesy 2,5 cm i pokaż, że adresata ustawiamy skrótem Ctrl+R, a nie serią spacji.',
        'Minuta 3–4: otwórz okno Akapit i ustaw Wcięcie pierwszego wiersza 1,25 cm + Odstęp Przed/Po — uczniowie widzą przewagę nad ręcznymi Tabami i Enterami.',
        'Minuta 5–6: pokaż 3-akapitowy szkielet podania (Prośba → Uzasadnienie → Zakończenie) oraz miejsce na odręczny podpis.',
        'Minuta 7–8: zademonstruj na żywo Ctrl+H z symbolami wieloznacznymi i pokaż kółeczka twardej spacji (°) w widoku ¶.'
      ],
      works: [
        'Wybór bliskiego tematu (duplikat legitymacji, zawody, sala) sprawia, że uczniowie chętniej piszą własne uzasadnienie zamiast kopiować gotowiec.',
        'Trzy wyraźnie nazwane akapity eliminują problem „nie wiem, od czego zacząć” — szczególnie u uczniów ze SPE.'
      ],
      pitfalls: [
        'Przesuwanie danych adresata i podpisu spacjami lub wielokrotnym Tabem zamiast Ctrl+R.',
        'Brak zresetowania wcięcia pierwszego wiersza (1,25 cm) w bloku podpisu lub załączników.',
        'Stawianie kropki na końcu tytułu „PODANIE.” lub brak miejsca na podpis odręczny.'
      ]
    }
  },
  {
    id: 'zaswiadczenie',
    icon: '🏛️',
    name: 'Zaświadczenie',
    tagline: 'oficjalne potwierdzenie faktów z niewidzialną tabelą 2×1',
    level: 'vi-vii',
    levelLabel: 'Klasy VI–VII · Urzędowe',
    time: '45 min',
    filename: 'Zaswiadczenie_Imie_Nazwisko.docx',
    why: 'Zaświadczenie potwierdza konkretne osiągnięcie lub aktywność — np. 20 godzin wolontariatu albo udział w klubie. W MS Word 2016 poznasz dzięki niemu potęgę niewidzialnej tabeli 2×1, która idealnie trzyma pieczęć i datę w jednym poziomie.',
    topics: [
      {
        icon: '🤝',
        title: 'Wolontariat szkolny (20 godzin na świadectwo)',
        desc: 'Oficjalne potwierdzenie pracy społecznej w Szkolnym Kole Wolontariatu.'
      },
      {
        icon: '⚽',
        title: 'Aktywny udział w treningach klubu sportowego',
        desc: 'Zaświadczenie z klubu potwierdzające regularny udział w zajęciach i zawodach.'
      },
      {
        icon: '💻',
        title: 'Udział w Szkolnym Kole Informatycznym',
        desc: 'Potwierdzenie udziału w projektach, tworzeniu portalu i pomocy technicznej.'
      }
    ],
    zones: [
      {
        id: 'header-split',
        label: 'Górna niewidzialna tabela 2×1 (Pieczęć || Data)',
        layout: 'split',
        preview: 'Pieczęć nagłówkowa organizacji\nSzkolne Koło Wolontariatu\nSP nr 1 w Pruszczu Gdańskim || Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pieczęć·nagłówkowa·organizacji¶\nSzkolne·Koło·Wolontariatu¶\nSP·nr°1·w°Pruszczu·Gdańskim¶ || Pruszcz·Gdański,·08.12.2026°r.¶',
        font: 'Calibri / Arial / Times New Roman, 10–11 pt',
        shortcut: 'Wstawianie → Tabela 2×1 + Brak krawędzi',
        spacing: 'Lewa komórka Ctrl+L · Prawa komórka Ctrl+R',
        tip: 'Niewidzialna tabela 2×1 gwarantuje, że pieczęć po lewej i data po prawej są dokładnie na jednej wysokości — włącz „Wyświetl linie siatki”, by widzieć komórki.'
      },
      {
        id: 'ref',
        label: 'Znak sprawy',
        layout: 'left',
        preview: 'Znak sprawy: SKW/08/2026',
        xray: 'Znak·sprawy:·SKW/08/2026¶',
        font: '10–11 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Odstęp przed: 10 pt, po: 6 pt',
        tip: 'Krótki symbol dokumentu (np. SKW/08/2026) pozwala łatwo odnaleźć zaświadczenie w rejestrze szkoły lub klubu.'
      },
      {
        id: 'title',
        label: 'Tytuł: ZAŚWIADCZENIE',
        layout: 'center',
        preview: 'ZAŚWIADCZENIE',
        xray: 'ZAŚWIADCZENIE¶',
        font: '16–18 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp przed: 24 pt, po: 18 pt',
        tip: 'Duży, wyraźny, wyśrodkowany nagłówek bez kropki na końcu.'
      },
      {
        id: 'body',
        label: 'Treść główna (2 akapity z pogrubionym nazwiskiem)',
        layout: 'justify',
        preview: 'Zaświadcza się, że uczennica Maja Zielińska z klasy 7B w roku szkolnym 2025/2026 aktywnie uczestniczyła w działaniach Szkolnego Koła Wolontariatu i zrealizowała łącznie 20 godzin pracy społecznej, w tym zbiórkę charytatywną oraz organizację kiermaszu szkolnego.\nZaświadczenie wydaje się na prośbę zainteresowanej w celu przedłożenia w sekretariacie szkoły oraz wpisania osiągnięcia na świadectwo szkolne.',
        xray: 'Zaświadcza·się,·że·uczennica·Maja·Zielińska·z°klasy·7B·w°roku·szkolnym·2025/2026·aktywnie·uczestniczyła·w°działaniach·Szkolnego·Koła·Wolontariatu·i°zrealizowała·łącznie·20°godzin·pracy·społecznej,·w°tym·zbiórkę·charytatywną·oraz·organizację·kiermaszu·szkolnego.¶\nZaświadczenie·wydaje·się·na·prośbę·zainteresowanej·w°celu·przedłożenia·w°sekretariacie·szkoły·oraz·wpisania·osiągnięcia·na·świadectwo·szkolne.¶',
        font: '12 pt (imię i nazwisko pogrubione Ctrl+B)',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,5 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Dwa rzeczowe akapity: (1) co dokładnie potwierdzamy — pogrub imię i nazwisko osoby! (2) w jakim celu wydano zaświadczenie.'
      },
      {
        id: 'footer-split',
        label: 'Dolna niewidzialna tabela 2×1 (Pieczęć || Podpis)',
        layout: 'split',
        preview: '............................................\n(pieczęć instytucji) || ............................................\n(czytelny podpis i stanowisko)',
        xray: '............................................¶\n(pieczęć·instytucji)¶ || ............................................¶\n(czytelny·podpis·i°stanowisko)¶',
        font: '10–11 pt, wyśrodkowane w komórkach',
        shortcut: 'Wstawianie → Tabela 2×1 + Brak krawędzi',
        spacing: 'Min. 2–3 wiersze wolnego miejsca nad linią',
        tip: 'Dzięki drugiej niewidzialnej tabeli 2×1 miejsce na pieczątkę po lewej i podpis po prawej zawsze stoją w równej linii.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony' },
      { element: 'Nagłówek (pieczęć || data)', font: '10–11 pt', align: 'Niewidzialna tabela 2×1 (Brak krawędzi)', spacing: 'Lewa: Ctrl+L · Prawa: Ctrl+R' },
      { element: 'Znak sprawy', font: '10–11 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Odstęp przed: 10 pt (np. SKW/08/2026)' },
      { element: 'Tytuł (ZAŚWIADCZENIE)', font: '16–18 pt, B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 24 pt, Po: 18 pt' },
      { element: 'Treść (2 akapity)', font: '12 pt (nazwisko pogrubione)', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,5 · wcięcie 1. wiersza 1,25 cm' },
      { element: 'Stopka podpisów (pieczęć || podpis)', font: '10–11 pt', align: 'Niewidzialna tabela 2×1 (Brak krawędzi)', spacing: 'Wyśrodkowane w komórkach, światło na podpis' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz pusty dokument w MS Word 2016 i zapisz go jako Zaswiadczenie_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm, czcionka i „rentgen” (¶)',
            text: 'Ustaw marginesy Normalne (2,5 cm), czcionkę 12 pt (Calibri, Arial lub Times New Roman) oraz włącz przycisk Pokaż wszystko (¶ / Ctrl+Shift+8).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Niewidzialna tabela 2×1 w nagłówku i tytuł',
        steps: [
          {
            id: '2.1',
            title: 'Wstaw górną tabelę 2×1',
            text: 'Wybierz Wstawianie → Tabela → 2×1. W lewej komórce wpisz dane organizacji (miejsce na pieczęć, Ctrl+L), a w prawej miejscowość i datę (Ctrl+R).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Usuń krawędzie i włącz „Wyświetl linie siatki”!',
            text: 'Zaznacz całą tabelę (krzyżyk w lewym górnym rogu tabeli) → Narzędzia tabel → Projektowanie → Obramowania → Brak krawędzi. Następnie kliknij Narzędzia tabel → Układ → Wyświetl linie siatki, aby widzieć robocze ramki na ekranie (nie wydrukują się!).',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Znak sprawy i tytuł ZAŚWIADCZENIE',
            text: 'Pod tabelą wpisz z lewej „Znak sprawy: SKW/08/2026” (10–11 pt). Niżej wyśrodkuj (Ctrl+E) tytuł ZAŚWIADCZENIE (16–18 pt, Ctrl+B, Odstęp Przed: 24 pt, Po: 18 pt).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Dwa akapity treści i dolna tabela 2×1',
        steps: [
          {
            id: '3.1',
            title: 'Wpisz 2 akapity z pogrubionym nazwiskiem',
            text: 'Akapit 1: „Zaświadcza się, że…” — podaj konkretny fakt (np. 20 godzin wolontariatu) i pogrub imię oraz nazwisko osoby (Ctrl+B). Akapit 2: „Zaświadczenie wydaje się na prośbę… w celu…”.',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Formatowanie tekstu: 12 pt, interlinia 1,5, wcięcie 1,25 cm',
            text: 'Zaznacz oba akapity treści, wyjustuj (Ctrl+J) i w oknie Akapit ustaw interlinię 1,5 wiersza oraz Wcięcie pierwszego wiersza: 1,25 cm.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Dolna niewidzialna tabela 2×1 (Pieczęć || Podpis)',
            text: 'Zostaw przestrzeń pod treścią i wstaw drugą tabelę 2×1 bez krawędzi. Wyśrodkuj tekst w obu komórkach: po lewej linia z podpisem „(pieczęć instytucji)”, po prawej „(czytelny podpis i stanowisko)”.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i podgląd wydruku',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” formułą Ctrl+H',
            text: 'Wciśnij Ctrl+H, zaznacz „Użyj symboli wieloznacznych” i zamień spacje po jednoliterowych słowach na twarde spacje (^s), korzystając z poniższych przycisków kopiowania.',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Test niewidzialności tabel (Ctrl+P)',
            text: 'Wciśnij Ctrl+P (Podgląd wydruku): sprawdź, czy przerywane linie siatki tabel ZNIKNĘŁY na wydruku i całe zaświadczenie mieści się na 1 czystej stronie A4.',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Sprawdzenie pisowni (F7) i zapis PDF',
            text: 'Uruchom F7, popraw ewentualne literówki, zapisz plik .docx i wyeksportuj gotową kopię PDF (Plik → Zapisz jako → PDF).',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Zapis jako szablon Word (.dotx)',
        desc: 'Wybierz Plik → Zapisz jako → Typ: Szablon programu Word (*.dotx), aby móc szybko wystawiać kolejne zaświadczenia bez nadpisywania wzoru.'
      },
      {
        title: 'Dyskretne logo szkoły lub koła',
        desc: 'Wstaw małe logo (szerokość ok. 2–2,5 cm) w lewej komórce górnej tabeli 2×1 nad nazwą organizacji.'
      }
    ],
    teacher: {
      modeling: [
        'Wstaw tabelę 2×1 i od razu usuń krawędzie (Projektowanie → Obramowania → Brak krawędzi).',
        'KLUCZOWY MOMENT: kliknij Narzędzia tabel → Układ → Wyświetl linie siatki! Wyjaśnij, że niebieskie linie przerywane to tylko „rusztowanie”, które znika na wydruku.',
        'Przełącz na Ctrl+P (Podgląd wydruku), aby uczniowie na własne oczy zobaczyli, że obramowania nie ma, a układ jest idealnie równy.',
        'Przypomnij o pogrubieniu imienia i nazwiska w pierwszym akapicie oraz o formule Ctrl+H na sierotki.'
      ],
      works: [
        'Niewidzialna tabela 2×1 daje uczniom niezwykle praktyczną umiejętność, którą od razu wykorzystają także w protokole i przyszłych pismach.',
        'Zaświadczenie jest krótkie i mieści się w jednej 45-minutowej lekcji razem z eksportem do PDF.'
      ],
      pitfalls: [
        'Wyłączenie krawędzi bez włączenia opcji „Wyświetl linie siatki” — uczniowie gubią tabelę na białym tle i wstawiają kolejne.',
        'Ustawianie podpisów po lewej i prawej za pomocą spacji zamiast dolnej tabeli 2×1.',
        'Zapomnienie o zresetowaniu wcięcia 1,25 cm przed wstawieniem dolnej tabeli lub w komórkach tabeli.'
      ]
    }
  },
  {
    id: 'protokol',
    icon: '📋',
    name: 'Protokół',
    tagline: 'zapis przebiegu spotkania, głosowań i podziału zadań',
    level: 'vi-vii',
    levelLabel: 'Klasy VI–VII · Szkolne',
    time: '45–90 min',
    filename: 'Protokol_Imie_Nazwisko.docx',
    why: 'Protokół to oficjalna pamięć każdego spotkania — dzięki niemu dokładnie wiadomo, co przegłosowano i kto odpowiada za dane zadanie. Uwaga: w przeciwieństwie do podania, protokół NIE ma nadawcy i adresata w narożnikach!',
    topics: [
      {
        icon: '🎉',
        title: 'Zebranie organizacyjne w sprawie Balu Ósmoklasisty',
        desc: 'Głosowanie nad motywem przewodnim, dekoracjami oraz podział obowiązków w tabeli.'
      },
      {
        icon: '🗳️',
        title: 'Posiedzenie Samorządu Uczniowskiego',
        desc: 'Zapis głosowania nad kalendarzem wydarzeń szkolnych (np. Dzień bez Plecaka).'
      },
      {
        icon: '🎮',
        title: 'Spotkanie organizatorów szkolnego turnieju',
        desc: 'Ustalenie regulaminu, sędziów, harmonogramu i zadań przed turniejem sportowym lub e-sportowym.'
      }
    ],
    zones: [
      {
        id: 'title',
        label: 'Tytuł: PROTOKÓŁ (bez narożników!)',
        layout: 'center',
        preview: 'PROTOKÓŁ NR 3/2026\nz zebrania Samorządu Uczniowskiego SP nr 1 w Pruszczu Gdańskim',
        xray: 'PROTOKÓŁ·NR·3/2026¶\nz°zebrania·Samorządu·Uczniowskiego·SP·nr°1·w°Pruszczu·Gdańskim¶',
        font: 'PROTOKÓŁ: 15–16 pt B · podtytuł: 12 pt',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp po: 14 pt',
        tip: 'W protokole NIE wpisujemy nadawcy ani adresata w narożnikach strony — dokument zaczyna się od razu od wyśrodkowanego tytułu.'
      },
      {
        id: 'meta',
        label: 'Metryczka spotkania',
        layout: 'left',
        preview: 'Data i godzina: 08.12.2026 r., godz. 14:30–15:15\nMiejsce: sala nr 14\nPrzewodniczący zebrania: Zofia Malinowska (kl. 7A)\nProtokolant: Kacper Wiśniewski (kl. 7B)\nObecni: 12 członków Samorządu (wg listy obecności)',
        xray: 'Data·i°godzina:·08.12.2026°r.,·godz.°14:30–15:15¶\nMiejsce:·sala·nr°14¶\nPrzewodniczący·zebrania:·Zofia·Malinowska·(kl.°7A)¶\nProtokolant:·Kacper·Wiśniewski·(kl.°7B)¶\nObecni:·12·członków·Samorządu·(wg·listy·obecności)¶',
        font: '11–12 pt (nazwy pól pogrubione Ctrl+B)',
        shortcut: 'Ctrl+L + Ctrl+B na etykietach',
        spacing: 'Interlinia 1,15 · odstęp po bloku: 12 pt',
        tip: 'Każda z 5 informacji (Data i godzina, Miejsce, Przewodniczący, Protokolant, Obecni) jest niezbędna, by protokół był ważny.'
      },
      {
        id: 'agenda',
        label: 'Porządek obrad (lista numerowana)',
        layout: 'left',
        preview: 'Porządek obrad:\n1. Otwarcie zebrania i przyjęcie porządku obrad.\n2. Głosowanie nad motywem przewodnim Balu Ósmoklasisty.\n3. Podział zadań organizacyjnych i wolne wnioski.',
        xray: 'Porządek·obrad:¶\n1.→Otwarcie·zebrania·i°przyjęcie·porządku·obrad.¶\n2.→Głosowanie·nad·motywem·przewodnim·Balu·Ósmoklasisty.¶\n3.→Podział·zadań·organizacyjnych·i°wolne·wnioski.¶',
        font: '12 pt (nagłówek pogrubiony)',
        shortcut: 'Narzędzia główne → Numerowanie',
        spacing: 'Interlinia 1,15 · odstęp po: 12 pt',
        tip: 'Numeracja w Porządku obrad musi dokładnie odpowiadać punktom Ad 1., Ad 2., Ad 3. w przebiegu poniżej.'
      },
      {
        id: 'course',
        label: 'Przebieg (Ad 1., Ad 2. z głosowaniem)',
        layout: 'justify',
        preview: 'Przebieg zebrania:\nAd 1. Przewodnicząca otworzyła spotkanie i przedstawiła plan obrad, który przyjęto jednogłośnie.\nAd 2. Omówiono dwie propozycje motywu balu. W głosowaniu jawnym za motywem „Gala Filmowa” oddano: Za – 10, Przeciw – 1, Wstrzymało się – 1. Wniosek został przyjęty.\nAd 3. Ustalono harmonogram i podział zadań przedstawiony w poniższej tabeli:',
        xray: 'Przebieg·zebrania:¶\nAd°1.·Przewodnicząca·otworzyła·spotkanie·i°przedstawiła·plan·obrad,·który·przyjęto·jednogłośnie.¶\nAd°2.·Omówiono·dwie·propozycje·motywu·balu.·W°głosowaniu·jawnym·za·motywem·„Gala·Filmowa”·oddano:·Za·–·10,·Przeciw·–·1,·Wstrzymało·się·–·1.·Wniosek·został·przyjęty.¶\nAd°3.·Ustalono·harmonogram·i°podział·zadań·przedstawiony·w°poniższej·tabeli:¶',
        font: '12 pt (Ad 1., Ad 2., Ad 3. pogrubione)',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15–1,5 · odstęp po akapicie: 6 pt',
        tip: 'Sprawdź arytmetykę! Suma głosów (Za + Przeciw + Wstrzymało się) musi zgadzać się z liczbą obecnych w metryczce.'
      },
      {
        id: 'tasks',
        label: 'Ad 3. Tabela zadań (Zadanie | Osoba | Termin)',
        layout: 'table',
        preview: 'Zadanie | Osoba odpowiedzialna | Termin\nProjekt plakatu i ogłoszenia | Maja Zielińska | 15.12.2026 r.\nZebranie propozycji playlisty | Kacper Wiśniewski | 18.12.2026 r.\nRozmowa z Dyrekcją ws. sali | Zofia Malinowska | 12.12.2026 r.',
        xray: 'Zadanie | Osoba·odpowiedzialna | Termin\nProjekt·plakatu·i°ogłoszenia | Maja·Zielińska | 15.12.2026°r.\nZebranie·propozycji·playlisty | Kacper·Wiśniewski | 18.12.2026°r.\nRozmowa·z°Dyrekcją·ws.°sali | Zofia·Malinowska | 12.12.2026°r.',
        font: '11 pt (wiersz nagłówka pogrubiony + jasnoszare cieniowanie)',
        shortcut: 'Wstawianie → Tabela 3×4',
        spacing: 'Komórki wyrównane do lewej, odstęp po tabeli: 12 pt',
        tip: 'Tabela zadań sprawia, że każdy uczestnik od razu widzi swój obowiązek i ostateczną datę wykonania.'
      },
      {
        id: 'ending',
        label: 'Formuła końcowa',
        layout: 'left',
        preview: 'Na tym protokół zakończono.',
        xray: 'Na·tym·protokół·zakończono.¶',
        font: '12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Odstęp przed: 12 pt, po: 24 pt',
        tip: 'Tradycyjne, obowiązkowe zdanie zamykające treść protokołu przed podpisami.'
      },
      {
        id: 'signatures',
        label: 'Dwa podpisy (niewidzialna tabela 2×1)',
        layout: 'split',
        preview: '............................................\nProtokolant (Kacper Wiśniewski) || ............................................\nPrzewodniczący (Zofia Malinowska)',
        xray: '............................................¶\nProtokolant·(Kacper·Wiśniewski)¶ || ............................................¶\nPrzewodniczący·(Zofia·Malinowska)¶',
        font: '11 pt, wyśrodkowane w komórkach',
        shortcut: 'Wstawianie → Tabela 2×1 + Brak krawędzi',
        spacing: 'Min. 2 wiersze miejsca nad linią podpisu',
        tip: 'Protokół zawsze podpisują dwie osoby: Protokolant (po lewej) oraz Przewodniczący zebrania (po prawej).'
      }
    ],
    specs: [
      { element: 'Marginesy i układ startowy', font: '—', align: '—', spacing: '2,5 cm · BEZ nadawcy i adresata w rogach!' },
      { element: 'Tytuł (PROTOKÓŁ)', font: '15–16 pt, B (+ podtytuł 12 pt)', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Odstęp po: 14 pt' },
      { element: 'Metryczka spotkania', font: '11–12 pt (etykiety pogrubione)', align: 'Do lewej (Ctrl+L)', spacing: 'Interlinia 1,15 · 5 pól obowiązkowych' },
      { element: 'Porządek obrad', font: '12 pt', align: 'Automatyczne Numerowanie', spacing: 'Punkty 1, 2, 3 spójne z Ad 1.–3.' },
      { element: 'Przebieg (Ad 1.–3.)', font: '12 pt', align: 'Wyjustowany (Ctrl+J)', spacing: 'Interlinia 1,15–1,5 · wynik Za/Przeciw/Wstrz.' },
      { element: 'Tabela zadań (Ad 3.)', font: '11 pt (nagłówek B + cieniowanie)', align: 'Tabela 3 kolumny', spacing: 'Zadanie | Osoba | Termin' },
      { element: 'Zakończenie i 2 podpisy', font: '11–12 pt', align: 'Niewidzialna tabela 2×1', spacing: '„Na tym protokół zakończono.” + 2 podpisy' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Utwórz nowy dokument i zapisz go jako Protokol_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm, czcionka i „rentgen” (¶)',
            text: 'Ustaw marginesy Normalne (2,5 cm), jednolitą czcionkę (Calibri lub Arial, 12 pt) oraz włącz Pokaż wszystko (¶ / Ctrl+Shift+8). Pamiętaj: w protokole nie robimy narożników nadawcy i adresata!',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Tytuł, metryczka i porządek obrad',
        steps: [
          {
            id: '2.1',
            title: 'Wyśrodkowany tytuł PROTOKÓŁ',
            text: 'Wciśnij Ctrl+E i wpisz PROTOKÓŁ (15–16 pt, Ctrl+B) z numerem oraz w kolejnym wierszu nazwą spotkania (12 pt).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Metryczka spotkania (5 obowiązkowych pól)',
            text: 'Wyrównaj do lewej (Ctrl+L) i wpisz kolejno: Data i godzina, Miejsce, Przewodniczący, Protokolant, Obecni. Pogrub etykiety przed dwukropkiem (Ctrl+B).',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Porządek obrad (automatyczna lista numerowana)',
            text: 'Wpisz pogrubiony nagłówek „Porządek obrad:”, a pod nim włącz Narzędzia główne → Numerowanie i zapisz 3 konkretne punkty spotkania.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Przebieg (Ad 1.–3.), tabela zadań i 2 podpisy',
        steps: [
          {
            id: '3.1',
            title: 'Opisz przebieg punktami Ad 1. i Ad 2. (z głosowaniem)',
            text: 'Wpisz „Przebieg zebrania:”, a niżej wyjustowane akapity (Ctrl+J, interlinia 1,15–1,5): Ad 1. (otwarcie) oraz Ad 2. z jawnym wynikiem głosowania (Za / Przeciw / Wstrzymało się — sprawdź, czy suma równa się liczbie obecnych!).',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'W punkcie Ad 3. wstaw tabelę zadań (3 kolumny)',
            text: 'Wybierz Wstawianie → Tabela → 3 kolumny (Zadanie | Osoba odpowiedzialna | Termin). Pogrub pierwszy wiersz i nadaj mu jasnoszare cieniowanie (Narzędzia tabel → Projektowanie → Cieniowanie).',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Formuła zakończenia i niewidzialna tabela 2×1 na podpisy',
            text: 'Pod tabelą wpisz „Na tym protokół zakończono.”, a niżej wstaw niewidzialną tabelę 2×1 (Brak krawędzi + Wyświetl linie siatki) z miejscem na podpis Protokolanta po lewej i Przewodniczącego po prawej.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i kontrola (¶, Ctrl+H)',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” formułą Ctrl+H',
            text: 'Uruchom Ctrl+H → Więcej >> → zaznacz „Użyj symboli wieloznacznych” i zastosuj formułę z przycisków poniżej, aby wyeliminować wiszące pojedyncze litery.',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Audyt pod „rentgenem” (¶) i spójność liczb',
            text: 'Sprawdź, czy Porządek obrad używa prawdziwej listy numerowanej, czy w głosowaniu zgadza się suma głosów oraz czy tabela podpisów nie ma widocznych ramek w Ctrl+P.',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Sprawdzenie pisowni (F7) i zapis PDF',
            text: 'Wciśnij F7, popraw ewentualne błędy i wyeksportuj gotowy protokół do PDF (Plik → Zapisz jako → PDF).',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Lista obecności na 2. stronie',
        desc: 'Wstaw podział strony (Ctrl+Enter) i dodaj tabelę „Lista obecności” (Lp. | Imię i nazwisko | Klasa | Podpis) z powtarzanym wierszem nagłówka.'
      },
      {
        title: 'Nagłówek z numerem protokołu',
        desc: 'Kliknij dwukrotnie górny margines (Wstawianie → Nagłówek) i dodaj drobny opis, np. „Protokół nr 3/2026 — Samorząd Uczniowski” (9 pt, kolor szary).'
      }
    ],
    teacher: {
      modeling: [
        'Zaznacz mocno na początku: „Protokół to NIE podanie — nie ma nadawcy ani adresata w rogach!”.',
        'Pokaż korespondencję 1:1 między numerami w Porządku obrad (1, 2, 3) a opisem Ad 1., Ad 2., Ad 3.',
        'Zademonstruj formatowanie nagłówka tabeli zadań (pogrubienie + jasnoszare cieniowanie) oraz niewidzialną tabelę 2×1 dla dwóch równoległych podpisów.',
        'Przeprowadź szybki test arytmetyczny głosowania (Za + Przeciw + Wstrzymało się = Obecni).'
      ],
      works: [
        'Scenariusz Balu Ósmoklasisty lub Samorządu sprawia, że uczniowie łatwo wymyślają konkretne zadania i terminy do tabeli.',
        'Powtórzenie niewidzialnej tabeli 2×1 utrwala umiejętność z zaświadczenia w nowym kontekście.'
      ],
      pitfalls: [
        'Wpisywanie z przyzwyczajenia nadawcy i adresata w narożnikach na górze strony.',
        'Niezgodność sumy głosów z liczbą obecnych podaną w metryczce.',
        'Ręczne wpisywanie cyfr w Porządku obrad zamiast użycia przycisku Numerowanie.'
      ]
    }
  },
  {
    id: 'list-otwarty',
    icon: '📝',
    name: 'List otwarty',
    tagline: 'dokument, który ma realną moc',
    level: 'viii',
    levelLabel: 'Klasa VIII · Realne sprawy',
    time: '45–90 min',
    filename: 'List_Otwarty_Imie_Nazwisko.docx',
    why: 'List otwarty to oficjalne wystąpienie kierowane do konkretnej instytucji, ale przeznaczone do wiadomości całej społeczności. Uczy kulturalnej, przekonującej argumentacji i wzorowej typografii w MS Word 2016.',
    topics: [
      {
        icon: '🚲',
        title: 'Do Dyrekcji / Rady Rodziców — zadaszone stojaki rowerowe',
        desc: 'W sprawie montażu bezpiecznych, zadaszonych stojaków rowerowych przed budynkiem szkoły.'
      },
      {
        icon: '🛋️',
        title: 'Do Dyrekcji Szkoły — strefa chilloutu',
        desc: 'W sprawie wyznaczenia cichej przestrzeni odpoczynku i pracy własnej na przerwach.'
      },
      {
        icon: '⚽',
        title: 'Do Burmistrza Pruszcza Gdańskiego — boisko Orlik',
        desc: 'W sprawie lepszego oświetlenia lub wydłużenia godzin otwarcia lokalnego boiska Orlik.'
      }
    ],
    zones: [
      {
        id: 'date',
        label: 'Miejscowość i data',
        layout: 'right',
        preview: 'Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pruszcz·Gdański,·08.12.2026°r.¶',
        font: 'Calibri / Arial / Times New Roman, 11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Interlinia 1,15',
        tip: 'Prawy górny róg strony. Nie przesuwaj daty spacjami — użyj Ctrl+R i twardej spacji (Ctrl+Shift+Spacja) przed „r.”.'
      },
      {
        id: 'sender',
        label: 'Nadawca (lewa strona)',
        layout: 'left',
        preview: 'Uczniowie klasy 8A\nSzkoła Podstawowa nr 1 w Pruszczu Gdańskim\nreprezentowani przez Jana Kowalskiego\ne-mail: samorzad.8a@szkola.pl',
        xray: 'Uczniowie·klasy·8A¶\nSzkoła·Podstawowa·nr°1·w°Pruszczu·Gdańskim¶\nreprezentowani·przez·Jana·Kowalskiego¶\ne-mail:·samorzad.8a@szkola.pl¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp po wierszach: 0 pt',
        tip: 'Wskaż grupę (np. Uczniowie klasy 8A) i osobę/adres do kontaktu zwrotnego.'
      },
      {
        id: 'recipient',
        label: 'Adresat (prawa strona, odstęp przed 12 pt)',
        layout: 'right',
        preview: 'Sz. P. Dyrektor\nSzkoły Podstawowej nr 1\nw Pruszczu Gdańskim',
        xray: 'Sz.°P.°Dyrektor¶\nSzkoły·Podstawowej·nr°1¶\nw°Pruszczu·Gdańskim¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 12 pt · interlinia 1,15',
        tip: 'Odstęp nad blokiem adresata ustaw w oknie Akapit (Przed: 12 pt), nie poprzez wciskanie wielu pustych Enterów.'
      },
      {
        id: 'title',
        label: 'Tytuł: LIST OTWARTY + przedmiot',
        layout: 'center',
        preview: 'LIST OTWARTY\nw sprawie montażu zadaszonych stojaków rowerowych przed szkołą',
        xray: 'LIST·OTWARTY¶\nw°sprawie·montażu·zadaszonych·stojaków·rowerowych·przed·szkołą¶',
        font: 'LIST OTWARTY: 14–16 pt B · przedmiot: 12 pt',
        shortcut: 'Ctrl+E + Ctrl+B (tylko pierwsza linia)',
        spacing: 'Odstęp przed: 18 pt, po: 14 pt',
        tip: 'Pierwsza linia nazywa formę dokumentu (14–16 pt, pogrubiona), a druga zwięźle wskazuje sprawę (12 pt).'
      },
      {
        id: 'salutation',
        label: 'Zwrot grzecznościowy',
        layout: 'left',
        preview: 'Szanowna Pani Dyrektor,',
        xray: 'Szanowna·Pani·Dyrektor,¶',
        font: '12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Odstęp po: 8 pt',
        tip: 'Po przecinku w zwrocie grzecznościowym kolejny akapit rozpoczynaj małą literą — albo postaw wykrzyknik i zacznij wielką.'
      },
      {
        id: 'body',
        label: 'Treść (Wstęp / Rozwinięcie / Zakończenie)',
        layout: 'justify',
        preview: 'w imieniu uczniów klasy 8A zwracamy się z prośbą o rozważenie montażu zadaszonych stojaków rowerowych przy głównym wejściu do szkoły. Coraz więcej uczniów wybiera rower jako zdrowy i ekologiczny środek dojazdu.\nObecnie przed budynkiem brakuje bezpiecznych miejsc do przypięcia ramy roweru, a podczas deszczu pojazdy pozostają bez osłony. Realnym rozwiązaniem może być ustawienie jednego zadaszonego modułu na 12 stanowisk ze środków budżetu szkolnego lub przy wsparciu Rady Rodziców, co dodatkowo zmniejszy poranny korek samochodów pod szkołą.\nLiczymy na przychylne rozpatrzenie naszej inicjatywy i deklarujemy gotowość do udziału w jej promocji oraz opracowaniu zasad bezpiecznego korzystania ze stojaków.',
        xray: 'w°imieniu·uczniów·klasy·8A·zwracamy·się·z°prośbą·o°rozważenie·montażu·zadaszonych·stojaków·rowerowych·przy·głównym·wejściu·do·szkoły.·Coraz·więcej·uczniów·wybiera·rower·jako·zdrowy·i°ekologiczny·środek·dojazdu.¶\nObecnie·przed·budynkiem·brakuje·bezpiecznych·miejsc·do·przypięcia·ramy·roweru,·a°podczas·deszczu·pojazdy·pozostają·bez·osłony.·Realnym·rozwiązaniem·może·być·ustawienie·jednego·zadaszonego·modułu·na·12·stanowisk·ze·środków·budżetu·szkolnego·lub·przy·wsparciu·Rady·Rodziców,·co·dodatkowo·zmniejszy·poranny·korek·samochodów·pod·szkołą.¶\nLiczymy·na·przychylne·rozpatrzenie·naszej·inicjatywy·i°deklarujemy·gotowość·do·udziału·w°jej·promocji·oraz·opracowaniu·zasad·bezpiecznego·korzystania·ze·stojaków.¶',
        font: '12 pt',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Najmocniejszy list otwarty nie tylko opisuje problem, ale też proponuje konkretne, możliwe do zrealizowania rozwiązanie.'
      },
      {
        id: 'signature',
        label: 'Zwrot końcowy i podpis',
        layout: 'right',
        preview: 'Z wyrazami szacunku,\n\n............................................\nUczniowie klasy 8A',
        xray: 'Z°wyrazami·szacunku,¶\n¶\n............................................¶\nUczniowie·klasy·8A¶',
        font: '12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 18 pt · światło na podpis',
        tip: 'Wyrównaj do prawej (Ctrl+R) i usuń wcięcie pierwszego wiersza, żeby podpis stał dokładnie przy prawym marginesie.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony' },
      { element: 'Miejscowość i data', font: 'Calibri / Arial / TNR, 11–12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Interlinia 1,15' },
      { element: 'Nadawca', font: '11–12 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Interlinia 1,15, odstęp po: 0 pt' },
      { element: 'Adresat', font: '11–12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Odstęp przed: 12 pt' },
      { element: 'Tytuł + przedmiot', font: '14–16 pt B / przedmiot 12 pt', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 18 pt, Po: 14 pt' },
      { element: 'Treść (3 akapity)', font: '12 pt', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza 1,25 cm' },
      { element: 'Z wyrazami szacunku + podpis', font: '12 pt', align: 'Do prawej (Ctrl+R)', spacing: 'Odstęp przed: 18 pt' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz MS Word 2016 i zapisz pusty dokument jako List_Otwarty_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm, czcionka i „rentgen” (¶)',
            text: 'Ustaw Układ → Marginesy → Normalne (2,5 cm), czcionkę 12 pt (Calibri, Arial lub Times New Roman) i włącz Pokaż wszystko (¶ / Ctrl+Shift+8).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Narożniki i nagłówek pisma',
        steps: [
          {
            id: '2.1',
            title: 'Data po prawej (Ctrl+R) i nadawca po lewej (Ctrl+L)',
            text: 'Wpisz „Pruszcz Gdański, [data] r.” w prawym górnym rogu (Ctrl+R), a poniżej po lewej (Ctrl+L) dane nadawcy (np. Uczniowie klasy 8A).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Adresat po prawej z odstępem Przed: 12 pt',
            text: 'Przełącz na Ctrl+R, otwórz Akapit i ustaw Odstęp Przed: 12 pt (zamiast klikać puste Entery), a następnie wpisz oficjalne dane adresata.',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Tytuł LIST OTWARTY + przedmiot sprawy',
            text: 'Wyśrodkuj (Ctrl+E): w pierwszej linii LIST OTWARTY (14–16 pt, Ctrl+B), w drugiej przedmiot (12 pt, bez pogrubienia, np. „w sprawie montażu zadaszonych stojaków rowerowych”).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Argumentacja i podpis',
        steps: [
          {
            id: '3.1',
            title: 'Zwrot grzecznościowy i 3-częściowa treść',
            text: 'Dodaj zwrot („Szanowna Pani Dyrektor,” / „Szanowny Panie Burmistrzu,”) i napisz 3 akapity: Wstęp (cel listu), Rozwinięcie (konkretne argumenty + propozycja rozwiązania) oraz Zakończenie (gotowość do współpracy).',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Formatowanie akapitów (Ctrl+J, 1,15–1,5, 1,25 cm)',
            text: 'Zaznacz treść, wyjustuj (Ctrl+J) i w oknie Akapit ustaw interlinię 1,15–1,5 oraz Wcięcie pierwszego wiersza: 1,25 cm.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Zwrot „Z wyrazami szacunku” i podpis (Ctrl+R)',
            text: 'Wyrównaj do prawej (Ctrl+R), wyłącz wcięcie 1,25 cm, wpisz „Z wyrazami szacunku,”, zostaw miejsce na podpis odręczny i dodaj podpis grupy/nadawcy.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i kontrola (¶, Ctrl+H)',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” jedną formułą Ctrl+H',
            text: 'Wciśnij Ctrl+H → Więcej >> → zaznacz „Użyj symboli wieloznacznych”, wklej obie formuły za pomocą przycisków poniżej i kliknij Zamień wszystko.',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Test 3 pułapek MS Word 2016 w widoku ¶',
            text: 'Sprawdź przy włączonym ¶: (1) brak spacji/Tabów zamiast Ctrl+R, (2) brak wielokrotnych pustych Enterów zamiast Odstępu Przed/Po, (3) widoczne kółeczka twardych spacji (°) po pojedynczych literach.',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Sprawdzenie pisowni (F7), podgląd 1 strony i PDF',
            text: 'Uruchom F7, sprawdź podgląd wydruku (Ctrl+P) i wyeksportuj gotowy dokument do PDF (Plik → Zapisz jako → PDF).',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Lista poparcia (2. strona)',
        desc: 'Wstaw podział strony (Ctrl+Enter) i dodaj tabelę z kolumnami Lp. | Imię i nazwisko | Klasa | Podpis dla uczniów popierających petycję.'
      },
      {
        title: 'Wypunktowanie 3 głównych korzyści',
        desc: 'W środku Rozwinięcia zamień długie zdanie na 3 zwięzłe punktory (Narzędzia główne → Punktory) podkreślające korzyści dla szkoły lub miasta.'
      },
      {
        title: 'Dyskretna stopka dokumentu',
        desc: 'Dodaj w Stopce (Wstawianie → Stopka, 9 pt, kolor szary) numer strony lub opis np. „List otwarty uczniów SP nr 1 w Pruszczu Gdańskim”.'
      }
    ],
    teacher: {
      modeling: [
        'Włączenie „rentgena” (¶) na starcie i zapowiedź 3 pułapek MS Word 2016, na których sprawdzisz prace.',
        'Pokaz ustawienia Odstęp Przed: 12 pt nad adresatem zamiast klikania pustych Enterów.',
        'Ustawienie wcięcia 1,25 cm przez okno Akapit (Specjalne → Pierwszy wiersz) i porównanie z ręcznym Tabem.',
        'Live demo Ctrl+H z symbolami wieloznacznymi (` ([aAiIoOuUwWzZ]) ` → ` \\1^s`) i pokaz efektu ° na wyjustowanym tekście.'
      ],
      works: [
        'Lokalne, realne sprawy (stojaki, strefa chilloutu, Orlik w Pruszczu Gdańskim) uruchamiają autentyczną argumentację zamiast kopiowania z internetu.',
        'Pokaż uczniom, że ten sam dokument po wydrukowaniu i zebraniu podpisów można naprawdę złożyć w sekretariacie szkoły.'
      ],
      pitfalls: [
        'Pułapka 1: przesuwanie daty, adresata lub podpisu serią spacji/Tabów zamiast Ctrl+R.',
        'Pułapka 2: robienie przerw między blokami wielokrotnym Enterem zamiast parametru Odstęp Przed/Po w oknie Akapit.',
        'Pułapka 3: zostawianie jednoliterowych „sierotek” (w, i, z, o, a, u) na końcu wyjustowanych wierszy bez twardej spacji ^s.'
      ]
    }
  },
  {
    id: 'reklamacja',
    icon: '🛡️',
    name: 'Reklamacja / Skarga',
    tagline: 'jak skutecznie dochodzić swoich praw konsumenta',
    level: 'viii',
    levelLabel: 'Klasa VIII · Prawa konsumenta',
    time: '45–90 min',
    filename: 'Reklamacja_Imie_Nazwisko.docx',
    why: 'Zepsute słuchawki po trzech tygodniach, rozklejone buty albo uszkodzona paczka zdarzają się każdemu. Rzeczowa reklamacja z tabelą danych zakupu, konkretnym żądaniem i terminem 14 dni to umiejętność na całe dorosłe życie.',
    topics: [
      {
        icon: '🎧',
        title: 'Wadliwe słuchawki lub myszka gamingowa',
        desc: 'Przerywający mikrofon, niełączący kabel albo dwuklik po kilku tygodniach od zakupu.'
      },
      {
        icon: '👟',
        title: 'Rozklejona podeszwa w nowych butach sportowych',
        desc: 'Reklamacja z tytułu niezgodności towaru z umową po krótkim, zwykłym użytkowaniu.'
      },
      {
        icon: '📦',
        title: 'Uszkodzona lub niekompletna paczka ze sklepu online',
        desc: 'Zgłoszenie braku elementu lub pęknięcia przesyłki wraz z dokumentacją zdjęciową.'
      }
    ],
    zones: [
      {
        id: 'date',
        label: 'Miejscowość i data',
        layout: 'right',
        preview: 'Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pruszcz·Gdański,·08.12.2026°r.¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Interlinia 1,15',
        tip: 'Data złożenia reklamacji jest bardzo ważna — od otrzymania pisma biegnie ustawowy termin 14 dni dla sprzedawcy.'
      },
      {
        id: 'sender',
        label: 'Dane kupującego (nadawca)',
        layout: 'left',
        preview: 'Aleksandra Nowak\nul. Grunwaldzka 45/6, 83-000 Pruszcz Gdański\ne-mail: a.nowak@poczta.pl\ntel. 500 123 456',
        xray: 'Aleksandra·Nowak¶\nul.°Grunwaldzka·45/6,·83-000·Pruszcz·Gdański¶\ne-mail:·a.nowak@poczta.pl¶\ntel.°500°123°456¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp po: 0 pt',
        tip: 'Podaj aktualny e-mail i telefon (z twardymi spacjami między blokami cyfr), żeby sklep mógł szybko odpowiedzieć.'
      },
      {
        id: 'recipient',
        label: 'Dane sprzedawcy (adresat)',
        layout: 'right',
        preview: 'Dział Reklamacji\nTechGear Sp. z o.o.\nul. Handlowa 10, 80-001 Gdańsk',
        xray: 'Dział·Reklamacji¶\nTechGear·Sp.°z°o.o.¶\nul.°Handlowa·10,·80-001·Gdańsk¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 12 pt',
        tip: 'Pełną nazwę i adres firmy znajdziesz na paragonie, fakturze lub w regulaminie sklepu.'
      },
      {
        id: 'title',
        label: 'Tytuł + numer zamówienia',
        layout: 'center',
        preview: 'REKLAMACJA TOWARU\nDotyczy zamówienia nr TG-2026/11482',
        xray: 'REKLAMACJA·TOWARU¶\nDotyczy·zamówienia·nr°TG-2026/11482¶',
        font: 'REKLAMACJA TOWARU: 15 pt B · nr zamówienia: 11–12 pt',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp przed: 16 pt, po: 12 pt',
        tip: 'Numer zamówienia pod tytułem pozwala działowi obsługi od razu odszukać transakcję w systemie.'
      },
      {
        id: 'table',
        label: 'Tabela 2×4 danych zakupu (szara lewa kolumna)',
        layout: 'table',
        preview: 'Nazwa towaru | Słuchawki bezprzewodowe SoundPro X2 (czarne)\nData zakupu i dowód | 14.11.2026 r. (faktura nr FV/11/892)\nCena zakupu | 249,00 zł\nData wykrycia wady | 04.12.2026 r.',
        xray: 'Nazwa·towaru | Słuchawki·bezprzewodowe·SoundPro·X2·(czarne)\nData·zakupu·i°dowód | 14.11.2026°r.·(faktura·nr°FV/11/892)\nCena·zakupu | 249,00°zł\nData·wykrycia·wady | 04.12.2026°r.',
        font: '11 pt · lewa kolumna pogrubiona (Ctrl+B) + jasnoszare cieniowanie',
        shortcut: 'Wstawianie → Tabela 2×4 + Cieniowanie',
        spacing: 'Odstęp po tabeli: 12 pt',
        tip: 'Zastosuj twardą spację (Ctrl+Shift+Spacja) między kwotą a „zł” (249,00°zł), żeby cena nigdy nie rozbiła się na dwie linie.'
      },
      {
        id: 'body',
        label: 'Treść pod tabelą (3 akapity: wada, żądanie, 14 dni)',
        layout: 'justify',
        preview: 'Niniejszym zawiadamiam, że zakupiony w Państwa sklepie towar jest niezgodny z umową. Po trzech tygodniach prawidłowego użytkowania przestała działać prawa słuchawka, a mikrofon generuje silne trzaski uniemożliwiające komunikację.\nZ uwagi na powyższe, na podstawie przepisów o prawach konsumenta, żądam nieodpłatnej wymiany towaru na nowy, wolny od wad (lub nieodpłatnej naprawy w rozsądnym terminie). W przypadku braku możliwości wymiany wnoszę o zwrot kwoty 249,00 zł.\nProszę o ustosunkowanie się do niniejszej reklamacji w ustawowym terminie 14 dni kalendarzowych od daty jej otrzymania.',
        xray: 'Niniejszym·zawiadamiam,·że·zakupiony·w°Państwa·sklepie·towar·jest·niezgodny·z°umową.·Po·trzech·tygodniach·prawidłowego·użytkowania·przestała·działać·prawa·słuchawka,·a°mikrofon·generuje·silne·trzaski·uniemożliwiające·komunikację.¶\nZ°uwagi·na·powyższe,·na·podstawie·przepisów·o°prawach·konsumenta,·żądam·nieodpłatnej·wymiany·towaru·na·nowy,·wolny·od·wad·(lub·nieodpłatnej·naprawy·w°rozsądnym·terminie).·W°przypadku·braku·możliwości·wymiany·wnoszę·o°zwrot·kwoty·249,00°zł.¶\nProszę·o°ustosunkowanie·się·do·niniejszej·reklamacji·w°ustawowym·terminie·14°dni·kalendarzowych·od·daty·jej·otrzymania.¶',
        font: '12 pt',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Trzy żelazne akapity konsumenta: (1) dokładny opis wady bez emocji, (2) konkretne żądanie (wymiana/naprawa/zwrot), (3) ustawowe 14 dni na odpowiedź.'
      },
      {
        id: 'signature',
        label: 'Podpis kupującego',
        layout: 'right',
        preview: 'Z poważaniem\n\n............................................\nAleksandra Nowak',
        xray: 'Z°poważaniem¶\n¶\n............................................¶\nAleksandra·Nowak¶',
        font: '12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 16 pt',
        tip: 'Zostaw miejsce na podpis odręczny (przy składaniu wersji papierowej w sklepie poproś o potwierdzenie wpływu na kopii!).'
      },
      {
        id: 'attachments',
        label: 'Załączniki (dowód zakupu)',
        layout: 'left',
        preview: 'Załączniki:\n1. Kopia paragonu / faktury zakupu.\n2. Dokumentacja zdjęciowa usterki.',
        xray: 'Załączniki:¶\n1.→Kopia·paragonu·/·faktury·zakupu.¶\n2.→Dokumentacja·zdjęciowa·usterki.¶',
        font: '11 pt',
        shortcut: 'Ctrl+L + Numerowanie',
        spacing: 'Odstęp przed: 14 pt',
        tip: 'Zawsze dołączaj KOPIĘ dowodu zakupu (paragonu, faktury lub potwierdzenia płatności kartą) — oryginał zachowaj dla siebie.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony' },
      { element: 'Narożniki (Data / Nadawca / Adresat)', font: '11–12 pt', align: 'Ctrl+R / Ctrl+L / Ctrl+R', spacing: 'Odstęp przed adresatem: 12 pt' },
      { element: 'Tytuł + nr zamówienia', font: 'REKLAMACJA TOWARU 15 pt B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 16 pt, Po: 12 pt' },
      { element: 'Tabela danych zakupu', font: '11 pt (lewa kolumna B + szare tło)', align: 'Tabela 2×4', spacing: 'Nazwa / Data / Cena / Data wady' },
      { element: 'Treść pod tabelą (3 akapity)', font: '12 pt', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,15–1,5 · wcięcie 1,25 cm' },
      { element: 'Podpis i załączniki', font: '11–12 pt', align: 'Podpis Ctrl+R · Załączniki Ctrl+L', spacing: 'Automatyczne numerowanie załączników' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz MS Word 2016 i zapisz pusty dokument jako Reklamacja_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm, czcionka 12 pt i „rentgen” (¶)',
            text: 'Ustaw marginesy Normalne (2,5 cm), oficjalną czcionkę (Calibri, Arial lub Times New Roman, 12 pt) oraz włącz Pokaż wszystko (¶ / Ctrl+Shift+8).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Narożniki, tytuł i tabela 2×4 danych zakupu',
        steps: [
          {
            id: '2.1',
            title: 'Miejscowość i data, kupujący, sprzedawca',
            text: 'Ułóż klasyczne narożniki: data po prawej (Ctrl+R), dane kupującego po lewej (Ctrl+L) i dane sklepu / Działu Reklamacji po prawej (Ctrl+R, Odstęp Przed: 12 pt).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Tytuł REKLAMACJA TOWARU + numer zamówienia',
            text: 'Wyśrodkuj (Ctrl+E): pierwsza linia REKLAMACJA TOWARU (15 pt, Ctrl+B), druga linia „Dotyczy zamówienia nr …” (11–12 pt).',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Tabela 2×4 z szarą pogrubioną lewą kolumną',
            text: 'Wstaw tabelę 2 kolumny × 4 wiersze (Nazwa towaru, Data zakupu i dowód, Cena zakupu, Data wykrycia wady). Zaznacz lewą kolumnę, pogrub ją (Ctrl+B) i nadaj jej jasnoszare cieniowanie (Narzędzia tabel → Projektowanie → Cieniowanie).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Trzy akapity pod tabelą, podpis i załączniki',
        steps: [
          {
            id: '3.1',
            title: 'Napisz 3 kluczowe akapity reklamacji',
            text: 'Pod tabelą wpisz 3 akapity: (1) rzeczowy opis wady bez emocji, (2) konkretne żądanie (wymiana na nowy / nieodpłatna naprawa / zwrot pieniędzy), (3) powołanie się na termin 14 dni kalendarzowych na odpowiedź.',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Formatowanie akapitów (Ctrl+J, 1,15–1,5, 1,25 cm)',
            text: 'Zaznacz 3 akapity treści, wyjustuj (Ctrl+J) oraz w oknie Akapit ustaw interlinię 1,15–1,5 i wcięcie pierwszego wiersza 1,25 cm.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Podpis po prawej i załączniki po lewej',
            text: 'Dodaj „Z poważaniem” i miejsce na podpis (Ctrl+R, bez wcięcia), a na dole po lewej (Ctrl+L) numerowaną listę Załączniki (kopia dowodu zakupu, zdjęcia usterki).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i kontrola (¶, Ctrl+H)',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” (Ctrl+H) i sklej kwoty',
            text: 'Użyj Ctrl+H z zaznaczoną opcją „Użyj symboli wieloznacznych” i poniższą formułą. Sprawdź też, czy między ceną a „zł” (np. 249,00°zł) oraz „14°dni” masz twardą spację (Ctrl+Shift+Spacja).',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Test czystości (¶), pisowni (F7) i eksport PDF',
            text: 'Usuń ewentualne podwójne spacje i puste Entery, uruchom F7, sprawdź w podglądzie wydruku (Ctrl+P), czy pismo mieści się na 1 stronie A4, i zapisz kopię PDF.',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Dokumentacja zdjęciowa (2. strona)',
        desc: 'Wstaw podział strony (Ctrl+Enter) i umieść na 2. stronie przejrzystą tabelę z opisem i zdjęciem uszkodzenia (np. „Fot. 1. Rozklejona podeszwa prawego buta”).'
      },
      {
        title: 'Numer konta z Ctrl+Shift+Spacja',
        desc: 'Dopisz w akapicie o zwrocie środków przykładowy numer rachunku bankowego, rozdzielając grupy cyfr twardą spacją (Ctrl+Shift+Spacja), aby numer nigdy nie złamał się na dwa wiersze.'
      }
    ],
    teacher: {
      modeling: [
        'Pokaż, jak tabela 2×4 z jasnoszarym cieniowaniem lewej kolumny błyskawicznie porządkuje dane transakcji.',
        'Wyjaśnij 3 filary skutecznej reklamacji: konkretny opis wady + wybrane żądanie + ustawowe 14 dni.',
        'Zademonstruj skrót Ctrl+Shift+Spacja w kwocie (249,00°zł) i numerze konta bankowego — pokaż kółeczko ° w widoku ¶.',
        'Uruchom Ctrl+H na sierotki i sprawdź zmieszczenie pisma na 1 stronie w Ctrl+P.'
      ],
      works: [
        'Tematy z życia nastolatków (słuchawki, myszka gamingowa, sneakersy, paczka) sprawiają, że klasa VIII traktuje zadanie w 100% serio.',
        'Tabela 2×4 wyraźnie poprawia czytelność i uczy świadomego cieniowania komórek w MS Word 2016.'
      ],
      pitfalls: [
        'Zbyt emocjonalny ton („sprzedajecie buble!”) zamiast chłodnego opisu usterki.',
        'Brak sprecyzowanego żądania (sklep nie wie, czy klient oczekuje naprawy, wymiany czy zwrotu środków).',
        'Rozbity numer konta bankowego lub kwota rozdzielona od „zł” na przełomie wierszy.'
      ]
    }
  },
  {
    id: 'list-motywacyjny',
    icon: '🚀',
    name: 'List motywacyjny',
    tagline: '1 strona A4, konkretne atuty i klauzula RODO w stopce',
    level: 'viii',
    levelLabel: 'Klasa VIII · Przyszłość',
    time: '45–90 min',
    filename: 'List_Motywacyjny_Imie_Nazwisko.docx',
    why: 'List motywacyjny otwiera drzwi do wymiany Erasmus+, wolontariatu na dużych wydarzeniach i pierwszego stażu IT. Poznasz tu żelazną zasadę 1 strony A4, metodę 3 atutów „Cecha + Dowód” oraz profesjonalne umieszczanie klauzuli RODO w Stopce.',
    topics: [
      {
        icon: '🌍',
        title: 'Zgłoszenie do programu wymiany Erasmus+',
        desc: 'Przekonaj komisję szkolną swoimi umiejętnościami językowymi, cyfrowymi i otwartością na współpracę.'
      },
      {
        icon: '🤝',
        title: 'Aplikacja na wolontariusza wydarzenia lokalnego',
        desc: 'Zgłoś się do ekipy organizującej bieg charytatywny, festiwal lub akcję społeczną w Pruszczu Gdańskim.'
      },
      {
        icon: '💻',
        title: 'Staż uczniowski lub letnie warsztaty IT',
        desc: 'Pokaż swoje pierwsze projekty (HTML, Python, grafika) jako konkretne dowody zaangażowania.'
      }
    ],
    zones: [
      {
        id: 'date',
        label: 'Miejscowość i data',
        layout: 'right',
        preview: 'Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pruszcz·Gdański,·08.12.2026°r.¶',
        font: 'Calibri lub Arial, 11 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Interlinia 1,15',
        tip: 'Zawsze wpisuj aktualną datę wysłania zgłoszenia.'
      },
      {
        id: 'sender',
        label: 'Dane kandydata (profesjonalny e-mail!)',
        layout: 'left',
        preview: 'Tomasz Kowalczyk\nul. Lipowa 8, 83-000 Pruszcz Gdański\ne-mail: tomasz.kowalczyk@poczta.pl\ntel. 501 234 567',
        xray: 'Tomasz·Kowalczyk¶\nul.°Lipowa·8,·83-000·Pruszcz·Gdański¶\ne-mail:·tomasz.kowalczyk@poczta.pl¶\ntel.°501°234°567¶',
        font: '11 pt (imię i nazwisko możesz lekko pogrubić)',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp po: 0 pt',
        tip: 'W dokumentach rekrutacyjnych używaj profesjonalnego adresu e-mail (imie.nazwisko@...), nigdy nieformalnego nicku z gier.'
      },
      {
        id: 'recipient',
        label: 'Adresat / Komisja Rekrutacyjna',
        layout: 'right',
        preview: 'Komisja Rekrutacyjna\nProgramu Erasmus+\nSzkoła Podstawowa nr 1 w Pruszczu Gdańskim',
        xray: 'Komisja·Rekrutacyjna¶\nProgramu·Erasmus+¶\nSzkoła·Podstawowa·nr°1·w°Pruszczu·Gdańskim¶',
        font: '11 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 10 pt',
        tip: 'Jeśli znasz nazwisko koordynatora rekrutacji, wpisz je na górze bloku adresata.'
      },
      {
        id: 'title',
        label: 'Tytuł: LIST MOTYWACYJNY + Dotyczy',
        layout: 'center',
        preview: 'LIST MOTYWACYJNY\nDotyczy: zgłoszenia do udziału w projekcie Erasmus+ 2026',
        xray: 'LIST·MOTYWACYJNY¶\nDotyczy:·zgłoszenia·do·udziału·w°projekcie·Erasmus+·2026¶',
        font: 'LIST MOTYWACYJNY: 14–16 pt B · Dotyczy: 11 pt',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp przed: 14 pt, po: 12 pt',
        tip: 'Możesz wyróżnić tytuł eleganckim kolorem granatowym (#1F4E79), zachowując bardzo wysoki kontrast do druku.'
      },
      {
        id: 'intro',
        label: 'Wstęp — dlaczego właśnie ten projekt?',
        layout: 'justify',
        preview: 'Szanowni Państwo,\nz dużym zainteresowaniem zapoznałem się z naborem do tegorocznej edycji projektu Erasmus+. Zgłaszam swoją kandydaturę, ponieważ od dwóch lat rozwijam umiejętności cyfrowe oraz językowe i chcę aktywnie reprezentować naszą szkołę.\nMoje trzy kluczowe atuty poparte konkretnymi działaniami:',
        xray: 'Szanowni·Państwo,¶\nz°dużym·zainteresowaniem·zapoznałem·się·z°naborem·do·tegorocznej·edycji·projektu·Erasmus+.·Zgłaszam·swoją·kandydaturę,·ponieważ·od·dwóch·lat·rozwijam·umiejętności·cyfrowe·oraz·językowe·i°chcę·aktywnie·reprezentować·naszą·szkołę.¶\nMoje·trzy·kluczowe·atuty·poparte·konkretnymi·działaniami:¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Pokaż od pierwszego zdania, że naprawdę wiesz, dokąd aplikujesz — unikaj szablonu „składam aplikację na dowolne stanowisko”.'
      },
      {
        id: 'strengths',
        label: 'Wypunktowanie 3 atutów (Cecha + Dowód)',
        layout: 'left',
        preview: '• Praca zespołowa — współtworzyłem prezentację multimedialną na dzień otwarty dla ponad 100 gości.\n• Kompetencje informatyczne — stworzyłem szkolną stronę HTML i rozwijam projekty w języku Python.\n• Komunikacja po angielsku — biorę udział w konwersacjach i korespondowałem ze szkołą partnerską.',
        xray: '•→Praca·zespołowa·—·współtworzyłem·prezentację·multimedialną·na·dzień·otwarty·dla·ponad·100·gości.¶\n•→Kompetencje·informatyczne·—·stworzyłem·szkolną·stronę·HTML·i°rozwijam·projekty·w°języku·Python.¶\n•→Komunikacja·po·angielsku·—·biorę·udział·w°konwersacjach·i°korespondowałem·ze·szkołą·partnerską.¶',
        font: '11–12 pt (nazwa cechy pogrubiona Ctrl+B)',
        shortcut: 'Narzędzia główne → Punktory',
        spacing: 'Interlinia 1,15 · odstęp po: 8 pt',
        tip: 'Złota zasada rekrutacji: zamiast pustego „jestem ambitny”, zawsze podaj parę CECHA + KONKRETNY DOWÓD (co zrobiłeś).'
      },
      {
        id: 'closing',
        label: 'Zakończenie i podpis',
        layout: 'right',
        preview: 'Z wyrazami szacunku,\n\n............................................\nTomasz Kowalczyk',
        xray: 'Z°wyrazami·szacunku,¶\n¶\n............................................¶\nTomasz·Kowalczyk¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 14 pt',
        tip: 'Przed podpisem dodaj krótkie zdanie z gotowością do rozmowy kwalifikacyjnej. Zadbaj, aby podpis nie przeskoczył na 2. stronę!'
      },
      {
        id: 'footer',
        label: 'Klauzula RODO w Stopce (8–9 pt, kursywa, szary)',
        layout: 'footer',
        preview: 'Wyrażam zgodę na przetwarzanie moich danych osobowych zawartych w niniejszym zgłoszeniu dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z RODO).',
        xray: 'Wyrażam·zgodę·na·przetwarzanie·moich·danych·osobowych·zawartych·w°niniejszym·zgłoszeniu·dla·potrzeb·niezbędnych·do·realizacji·procesu·rekrutacji·(zgodnie·z°RODO).¶',
        font: '8–9 pt, kursywa (Ctrl+I), kolor szary',
        shortcut: 'Wstawianie → Stopka (lub dwuklik na dolnym marginesie)',
        spacing: 'Interlinia 1,0 · wyjustowana lub do lewej',
        tip: 'Umieszczenie klauzuli RODO w Stopce sprawia, że nie zabiera ona miejsca głównej treści i zawsze wygląda schludnie na samym dole kartki.'
      }
    ],
    specs: [
      { element: 'Marginesy i objętość', font: '—', align: '—', spacing: '2,0–2,5 cm · ŻELAZNA ZASADA 1 STRONY A4!' },
      { element: 'Dane kandydata', font: 'Calibri / Arial, 11 pt', align: 'Do lewej (Ctrl+L)', spacing: 'Profesjonalny e-mail (imie.nazwisko@...)' },
      { element: 'Tytuł + Dotyczy', font: '14–16 pt B / Dotyczy 11 pt', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 14 pt, Po: 12 pt' },
      { element: 'Treść główna', font: '11–12 pt', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,15 · wcięcie 1,25 cm' },
      { element: 'Lista 3 atutów', font: '11–12 pt (cecha pogrubiona)', align: 'Automatyczne Punktory', spacing: 'Schemat: Cecha + Dowód' },
      { element: 'Klauzula RODO', font: '8–9 pt, kursywa (Ctrl+I), szary', align: 'Wstawianie → Stopka', spacing: 'Na dolnym marginesie strony' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament i zasada 1 strony A4',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Utwórz nowy dokument w MS Word 2016 i zapisz go jako List_Motywacyjny_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,0–2,5 cm, czcionka 11–12 pt i „rentgen” (¶)',
            text: 'Ustaw marginesy 2,5 cm (lub 2,0 cm w Układ → Marginesy → Marginesy niestandardowe, jeśli treść jest obszerniejsza), wybierz nowoczesną czcionkę Calibri lub Arial (11–12 pt) i włącz Pokaż wszystko (¶).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Dane kandydata i nagłówek',
        steps: [
          {
            id: '2.1',
            title: 'Data, profesjonalne dane kandydata i adresat',
            text: 'Wpisz datę (Ctrl+R), swoje dane kontaktowe po lewej (Ctrl+L — koniecznie z profesjonalnym e-mailem imie.nazwisko@...) oraz dane komisji/firmy po prawej (Ctrl+R, Odstęp Przed: 10–12 pt).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Tytuł LIST MOTYWACYJNY i linia Dotyczy',
            text: 'Wyśrodkuj (Ctrl+E): wpisz LIST MOTYWACYJNY (14–16 pt, Ctrl+B), a pod nim wiersz „Dotyczy: …” (11 pt) wskazujący konkretny program, wolontariat lub staż.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Atuty (Cecha + Dowód), podpis i RODO w Stopce',
        steps: [
          {
            id: '3.1',
            title: 'Wstęp i lista 3 atutów (Cecha + Dowód)',
            text: 'Napisz krótki wstęp (dlaczego aplikujesz), a w środku wstaw listę wypunktowaną 3 atutów (Narzędzia główne → Punktory) w formacie: pogrubiona Cecha — konkretny Dowód z Twoich projektów lub działań.',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Krótkie zakończenie i podpis (Ctrl+R)',
            text: 'Dopisz zwięzły akapit końcowy z gotowością do rozmowy, a poniżej wyrównaj do prawej (Ctrl+R) zwrot „Z wyrazami szacunku,” i miejsce na podpis.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Klauzula RODO w Stopce (8–9 pt, kursywa, szary)',
            text: 'Kliknij dwukrotnie dolny margines kartki (lub Wstawianie → Stopka), wpisz klauzulę zgody RODO, ustaw rozmiar 8–9 pt, kursywę (Ctrl+I) i szary kolor czcionki, a potem kliknij „Zamknij nagłówek i stopkę”.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i test 1 strony A4',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” formułą Ctrl+H',
            text: 'Wciśnij Ctrl+H → Więcej >> → „Użyj symboli wieloznacznych” i zamień spacje po pojedynczych literach na twarde spacje (^s), korzystając z przycisków poniżej.',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Krytyczny test 1 strony (Ctrl+P)',
            text: 'Wciśnij Ctrl+P i sprawdź liczbę stron: cały list wraz z podpisem i stopką RODO MUSI zmieścić się na dokładnie 1 stronie A4! Jeśli podpis spadł na 2. stronę, zmniejsz marginesy do 2,0 cm lub skróć zbędne odstępy.',
            orphanHelper: false
          },
          {
            id: '4.3',
            title: 'Sprawdzenie pisowni (F7) i obowiązkowy eksport PDF',
            text: 'Uruchom F7, popraw ewentualne błędy i zapisz gotowy plik PDF (Plik → Zapisz jako → PDF) — dokumenty rekrutacyjne zawsze wysyłamy jako PDF, nigdy jako edytowalny .docx!',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Granatowy akcent (#1F4E79) + linia dolna',
        desc: 'Zmień kolor imienia i nazwiska oraz tytułu LIST MOTYWACYJNY na elegancki granat (#1F4E79) i dodaj cienką linię pod blokiem nagłówka (Narzędzia główne → Obramowania → Krawędź dolna).'
      },
      {
        title: 'Klikalny link do portfolio (Ctrl+K)',
        desc: 'Dodaj w danych kandydata lub przy jednym z atutów odsyłacz do własnego projektu HTML, Scratcha lub profilu prac (Wstawianie → Link / Ctrl+K).'
      }
    ],
    teacher: {
      modeling: [
        'Rozgrzewka 60 s: pokaż dwa e-maile (super_snajper2012@… vs tomasz.kowalczyk@…) — klasa od razu zapamiętuje standard rekrutacyjny.',
        'Rozpisz przykład pary Cecha + Dowód (zamiast „jestem kreatywny” → „Kreatywność — zaprojektowałem stronę HTML projektu klasowego”).',
        'Otwórz Stopkę dwuklikiem na dolnym marginesie i sformatuj klauzulę RODO (8–9 pt, kursywa, szary).',
        'Pokaż w Ctrl+P, jak elegancko zmieścić „wyciekający” podpis na 1 stronie przez korektę marginesów na 2,0 cm zamiast kurczenia czcionki.'
      ],
      works: [
        'Punktory Cecha + Dowód pomagają nawet nieśmiałym uczniom odkryć, że mają konkretne szkolne i pozaszkolne sukcesy.',
        'Praca ze Stopką pod klauzulę RODO świetnie pokazuje praktyczny sens strefy nagłówka i stopki w MS Word.'
      ],
      pitfalls: [
        'Dokument o długości 1,1 strony z samotnym podpisem wiszącym na drugiej kartce.',
        'Wklejenie klauzuli RODO jako zwykłego akapitu 12 pt w treści głównej zamiast w Stopce.',
        'Ogólniki bez żadnego konkretnego przykładu („jestem pracowity, miły i punktualny”).'
      ]
    }
  },
  {
    id: 'odwolanie',
    icon: '⚖️',
    name: 'Odwołanie',
    tagline: 'chłodna, rzeczowa argumentacja bez emocji, oparta na faktach',
    level: 'viii',
    levelLabel: 'Klasa VIII · Argumentacja',
    time: '45–90 min',
    filename: 'Odwolanie_Imie_Nazwisko.docx',
    why: 'Niesłuszny mandat ZTM przy ważnym bilecie w rozładowanym telefonie, pomyłka w punktacji konkursu lub sporna decyzja w turnieju — odwołanie uczy, jak bronić swoich praw wyłącznie za pomocą dat, numerów decyzji i twardych dowodów.',
    topics: [
      {
        icon: '🚌',
        title: 'Mandat ZTM przy ważnym bilecie okresowym',
        desc: 'Odwołanie od opłaty dodatkowej, gdy miałeś ważny bilet w aplikacji, ale rozładował się telefon.'
      },
      {
        icon: '🏅',
        title: 'Odwołanie od punktacji w konkursie przedmiotowym',
        desc: 'Rzeczowe wskazanie numeru zadania i poprawnego toku rozwiązania z prośbą o ponowne przeliczenie punktów.'
      },
      {
        icon: '🏆',
        title: 'Odwołanie od decyzji sędziowskiej w turnieju',
        desc: 'Spokojne przedstawienie faktów, punktu regulaminu oraz załączonego dowodu (zapisu wyników / wideo).'
      }
    ],
    zones: [
      {
        id: 'date',
        label: 'Miejscowość i data',
        layout: 'right',
        preview: 'Pruszcz Gdański, 08.12.2026 r.',
        xray: 'Pruszcz·Gdański,·08.12.2026°r.¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Interlinia 1,15',
        tip: 'Odwołania mają ścisłe terminy (często 7 lub 14 dni od decyzji) — data na piśmie potwierdza dotrzymanie terminu.'
      },
      {
        id: 'sender',
        label: 'Dane odwołującego się (nadawca)',
        layout: 'left',
        preview: 'Michał Wiśniewski\nul. Wojska Polskiego 21, 83-000 Pruszcz Gdański\ne-mail: michal.wisniewski@poczta.pl\ntel. 502 345 678',
        xray: 'Michał·Wiśniewski¶\nul.°Wojska·Polskiego·21,·83-000·Pruszcz·Gdański¶\ne-mail:·michal.wisniewski@poczta.pl¶\ntel.°502°345°678¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+L (do lewej)',
        spacing: 'Interlinia 1,15 · odstęp po: 0 pt',
        tip: 'Pełne dane umożliwiają instytucji wysłanie pisemnej odpowiedzi z rozstrzygnięciem sprawy.'
      },
      {
        id: 'recipient',
        label: 'Instytucja / Komisja (adresat)',
        layout: 'right',
        preview: 'Zarząd Transportu Miejskiego w Gdańsku\nDział Windykacji i Odwołań\nul. Na Stoku 49, 80-874 Gdańsk',
        xray: 'Zarząd·Transportu·Miejskiego·w°Gdańsku¶\nDział·Windykacji·i°Odwołań¶\nul.°Na·Stoku·49,·80-874·Gdańsk¶',
        font: '11–12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 12 pt',
        tip: 'Wskaż dokładny organ lub komisję, do której kierujesz odwołanie.'
      },
      {
        id: 'ref',
        label: 'Linia „Dotyczy:” (lewo, pogrubione!)',
        layout: 'left',
        preview: 'Dotyczy: decyzji (wezwania do zapłaty) nr ZTM/2026/48219 z dnia 05.12.2026 r.',
        xray: 'Dotyczy:·decyzji·(wezwania·do·zapłaty)·nr°ZTM/2026/48219·z°dnia·05.12.2026°r.¶',
        font: '11–12 pt, pogrubione (Ctrl+B)',
        shortcut: 'Ctrl+L + Ctrl+B',
        spacing: 'Odstęp przed: 14 pt, po: 6 pt',
        tip: 'Najważniejsza linia identyfikacyjna w całym piśmie! Bez dokładnego numeru decyzji i jej daty urząd nie przypnie odwołania do sprawy.'
      },
      {
        id: 'title',
        label: 'Tytuł: ODWOŁANIE',
        layout: 'center',
        preview: 'ODWOŁANIE',
        xray: 'ODWOŁANIE¶',
        font: '15 pt, pogrubiony (Ctrl+B)',
        shortcut: 'Ctrl+E + Ctrl+B',
        spacing: 'Odstęp przed: 14 pt, po: 12 pt',
        tip: 'Wyśrodkowany, wyrazisty tytuł (15 pt, pogrubiony, bez kropki na końcu).'
      },
      {
        id: 'body',
        label: 'Treść (3 akapity chłodnej argumentacji)',
        layout: 'justify',
        preview: 'Niniejszym składam odwołanie od wezwania do zapłaty opłaty dodatkowej nr ZTM/2026/48219, wystawionego w dniu 05.12.2026 r. o godz. 07:48 w autobusie linii 200, i wnoszę o jego anulowanie w całości.\nW momencie kontroli posiadałem ważny imienny bilet miesięczny uczniowski (ważny od 01.12.2026 r. do 31.12.2026 r.), zakupiony przez aplikację mobilną w dniu 30.11.2026 r. Z powodu nagłego rozładowania baterii w telefonie nie byłem w stanie okazać kodu QR kontrolerowi, jednak bilet był aktywny przed rozpoczęciem przejazdu, co potwierdza załączony wydruk zakupu z dokładną datą i godziną transakcji.\nWobec powyższego, powołując się na regulamin przewozów oraz przedłożone dowody, wnoszę o pozytywne rozpatrzenie niniejszego odwołania i umorzenie naliczonej opłaty dodatkowej.',
        xray: 'Niniejszym·składam·odwołanie·od·wezwania·do·zapłaty·opłaty·dodatkowej·nr°ZTM/2026/48219,·wystawionego·w°dniu·05.12.2026°r.·o°godz.°07:48·w°autobusie·linii·200,·i°wnoszę·o°jego·anulowanie·w°całości.¶\nW°momencie·kontroli·posiadałem·ważny·imienny·bilet·miesięczny·uczniowski·(ważny·od·01.12.2026°r.·do·31.12.2026°r.),·zakupiony·przez·aplikację·mobilną·w°dniu·30.11.2026°r.·Z°powodu·nagłego·rozładowania·baterii·w°telefonie·nie·byłem·w°stanie·okazać·kodu·QR·kontrolerowi,·jednak·bilet·był·aktywny·przed·rozpoczęciem·przejazdu,·co·potwierdza·załączony·wydruk·zakupu·z°dokładną·datą·i°godziną·transakcji.¶\nWobec·powyższego,·powołując·się·na·regulamin·przewozów·oraz·przedłożone·dowody,·wnoszę·o°pozytywne·rozpatrzenie·niniejszego·odwołania·i°umorzenie·naliczonej·opłaty·dodatkowej.¶',
        font: '12 pt',
        shortcut: 'Ctrl+J (justowanie)',
        spacing: 'Interlinia 1,15–1,5 · wcięcie 1. wiersza: 1,25 cm',
        tip: 'Zero krzyku i emocji! Pisz w 3 akapitach: (1) od jakiej decyzji się odwołujesz i czego żądasz, (2) chronologiczne fakty + daty + dowody, (3) jasny wniosek końcowy.'
      },
      {
        id: 'signature',
        label: 'Zwrot końcowy i podpis',
        layout: 'right',
        preview: 'Z poważaniem\n\n............................................\nMichał Wiśniewski',
        xray: 'Z°poważaniem¶\n¶\n............................................¶\nMichał·Wiśniewski¶',
        font: '12 pt',
        shortcut: 'Ctrl+R (do prawej)',
        spacing: 'Odstęp przed: 16 pt',
        tip: 'Własnoręczny podpis czyni odwołanie ważnym dokumentem (u niepełnoletnich pismo formalne podpisuje dodatkowo rodzic/opiekun prawny).'
      },
      {
        id: 'attachments',
        label: 'Załączniki (lista dowodów)',
        layout: 'left',
        preview: 'Załączniki:\n1. Potwierdzenie zakupu biletu miesięcznego (PDF z aplikacji, 30.11.2026 r.).\n2. Kopia wezwania do zapłaty nr ZTM/2026/48219.\n3. Kopia ważnej legitymacji szkolnej.',
        xray: 'Załączniki:¶\n1.→Potwierdzenie·zakupu·biletu·miesięcznego·(PDF·z°aplikacji,·30.11.2026°r.).¶\n2.→Kopia·wezwania·do·zapłaty·nr°ZTM/2026/48219.¶\n3.→Kopia·ważnej·legitymacji·szkolnej.¶',
        font: '11 pt',
        shortcut: 'Ctrl+L + Numerowanie',
        spacing: 'Odstęp przed: 14 pt',
        tip: 'Każdy fakt, na który powołujesz się w drugim akapicie, powinien mieć swój odpowiednik na ponumerowanej liście załączników.'
      }
    ],
    specs: [
      { element: 'Marginesy strony', font: '—', align: '—', spacing: '2,5 cm z każdej strony' },
      { element: 'Narożniki (Data / Nadawca / Adresat)', font: '11–12 pt', align: 'Ctrl+R / Ctrl+L / Ctrl+R', spacing: 'Odstęp przed adresatem: 12 pt' },
      { element: 'Linia „Dotyczy:”', font: '11–12 pt, pogrubiona (Ctrl+B)', align: 'Do lewej (Ctrl+L)', spacing: 'Dokładny numer decyzji i jej data' },
      { element: 'Tytuł (ODWOŁANIE)', font: '15 pt, B', align: 'Wyśrodkowany (Ctrl+E)', spacing: 'Przed: 14 pt, Po: 12 pt' },
      { element: 'Treść (3 akapity)', font: '12 pt', align: 'Wyjustowana (Ctrl+J)', spacing: 'Interlinia 1,15–1,5 · wcięcie 1,25 cm' },
      { element: 'Podpis i załączniki', font: '11–12 pt', align: 'Podpis Ctrl+R · Załączniki Ctrl+L', spacing: 'Automatyczne numerowanie dowodów' }
    ],
    layers: [
      {
        id: 'l1',
        color: 'blue',
        icon: '🟦',
        title: 'WARSTWA 1: Fundament (MS Word 2016)',
        steps: [
          {
            id: '1.1',
            title: 'Nowy dokument i zapis pliku',
            text: 'Otwórz MS Word 2016 i zapisz pusty dokument jako Odwolanie_Imie_Nazwisko.docx.',
            orphanHelper: false
          },
          {
            id: '1.2',
            title: 'Marginesy 2,5 cm, czcionka 12 pt i „rentgen” (¶)',
            text: 'Ustaw marginesy Normalne (2,5 cm), oficjalną czcionkę (Calibri, Arial lub Times New Roman, 12 pt) i włącz Pokaż wszystko (¶ / Ctrl+Shift+8).',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l2',
        color: 'green',
        icon: '🟩',
        title: 'WARSTWA 2: Narożniki, linia „Dotyczy:” i tytuł',
        steps: [
          {
            id: '2.1',
            title: 'Data, nadawca i instytucja (adresat)',
            text: 'Ułóż narożniki: miejscowość i data (Ctrl+R), dane nadawcy (Ctrl+L), pełna nazwa organu lub komisji odwoławczej po prawej (Ctrl+R, Odstęp Przed: 12 pt).',
            orphanHelper: false
          },
          {
            id: '2.2',
            title: 'Pogrubiona linia „Dotyczy: decyzji nr … z dnia …”',
            text: 'W nowym akapicie po lewej (Ctrl+L) włącz pogrubienie (Ctrl+B) i wpisz dokładny numer decyzji/wezwania oraz jej datę (np. „Dotyczy: decyzji nr ZTM/2026/48219 z dnia 05.12.2026 r.”).',
            orphanHelper: false
          },
          {
            id: '2.3',
            title: 'Wyśrodkowany tytuł ODWOŁANIE (15 pt, B)',
            text: 'Wciśnij Ctrl+E, ustaw rozmiar 15 pt, pogrubienie (Ctrl+B), Odstęp Przed: 14 pt i Po: 12 pt, i wpisz ODWOŁANIE bez kropki na końcu.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l3',
        color: 'yellow',
        icon: '🟨',
        title: 'WARSTWA 3: Chłodna argumentacja, podpis i dowody',
        steps: [
          {
            id: '3.1',
            title: 'Trzy akapity bez emocji (fakty i daty)',
            text: 'Napisz 3 rzeczowe akapity: (1) określenie zaskarżanej decyzji i czego żądasz, (2) chronologiczne fakty z datami, godzinami i powołaniem się na dowody, (3) spokojny wniosek końcowy o zmianę lub uchylenie decyzji.',
            orphanHelper: false
          },
          {
            id: '3.2',
            title: 'Formatowanie treści (Ctrl+J, 1,15–1,5, 1,25 cm)',
            text: 'Zaznacz 3 akapity treści, wyjustuj (Ctrl+J) i w oknie Akapit ustaw interlinię 1,15–1,5 oraz wcięcie pierwszego wiersza 1,25 cm.',
            orphanHelper: false
          },
          {
            id: '3.3',
            title: 'Podpis (Ctrl+R) i numerowana lista dowodów',
            text: 'Dodaj zwrot „Z poważaniem” oraz miejsce na odręczny podpis po prawej (Ctrl+R), a na dole po lewej automatycznie numerowaną listę Załączniki z każdym dowodem wspomnianym w tekście.',
            orphanHelper: false
          }
        ]
      },
      {
        id: 'l4',
        color: 'red',
        icon: '🟥',
        title: 'WARSTWA 4: Szlif typograficzny i kontrola (¶, Ctrl+H)',
        steps: [
          {
            id: '4.1',
            title: 'Usuń „sierotki” (Ctrl+H) i sklej skróty',
            text: 'Uruchom Ctrl+H → Więcej >> → „Użyj symboli wieloznacznych” i wklej poniższą formułę. Sklej twardą spacją (Ctrl+Shift+Spacja) skróty „nr°…”, „godz.°…” i „r.”.',
            orphanHelper: true
          },
          {
            id: '4.2',
            title: 'Test chłodnego tonu, rentgena (¶) i PDF',
            text: 'Przeczytaj tekst pod kątem wykrzykników i emocjonalnych ocen — zamień je na suche fakty. Sprawdź pisownię (F7), zmieść dokument na 1 stronie (Ctrl+P) i wyeksportuj gotowy plik PDF.',
            orphanHelper: false
          }
        ]
      }
    ],
    extensions: [
      {
        title: 'Tabela zestawienia dowodów',
        desc: 'Przy złożonym odwołaniu konkursowym lub turniejowym dodaj przejrzystą tabelę dowodów (Lp. | Nazwa dowodu | Co potwierdza).'
      },
      {
        title: 'Stopka z numeracją stron (Strona X z Y)',
        desc: 'Gdy dołączasz załączniki w tym samym dokumencie, wstaw w Stopce automatyczną numerację (Wstawianie → Numer strony → Dół strony → Pogrubione numery / Strona X z Y).'
      }
    ],
    teacher: {
      modeling: [
        'Rozgrzewka 60 s na tablicy: przekształć zdanie pełne emocji („Kontroler był niemiły i to niesprawiedliwe!”) w chłodne zdanie faktu („W dniu 05.12.2026 r. posiadałem ważny bilet zakupiony 30.11.2026 r.”).',
        'Podkreśl rolę pogrubionej linii „Dotyczy: decyzji nr … z dnia …” po lewej stronie — bez niej pismo trafia do wyjaśnienia.',
        'Pokaż powiązanie między argumentem w 2. akapicie a numerowaną pozycją w Załącznikach.',
        'Zademonstruj Ctrl+H na sierotki oraz twarde spacje przy „nr°” i „godz.°”.'
      ],
      works: [
        'Historia rozładowanego telefonu z ważnym biletem ZTM jest dla ósmoklasistów maksymalnie realistyczna i uczy obywatelskiej sprawczości.',
        'Zasada „każdy argument ma swój załącznik” porządkuje logiczne myślenie.'
      ],
      pitfalls: [
        'Pominięcie numeru decyzji lub daty w linii „Dotyczy:”.',
        'Wstawianie wykrzykników, wyrzutów i emocjonalnych przymiotników zamiast faktów i godzin.',
        'Powoływanie się w treści na dowód, którego zapomniano dopisać na liście Załączników.'
      ]
    }
  }
];
