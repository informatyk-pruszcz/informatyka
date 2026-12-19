/* Klasyczne algorytmy konkursowe w czystym Pythonie 3 (bez bibliotek).
 * Poziom: klasa 8 / początek liceum, funkcje def + wywołania z input(),
 * komentarze linia po linii (# UWAGA KONKURSOWA:), lista kroków,
 * interaktywne schematy blokowe, pułapki brzegowe oraz tabele dry run. */
(() => {
  'use strict';

  const categories = {
    all: 'Wszystkie (32)',
    systemy: '1. Systemy liczbowe i obliczenia',
    liczby: '2. Liczby, cyfry i dzielniki',
    tablice: '3. Tablice, min/max i sortowanie',
    rekurencja: '4. Rekurencja, wyszukiwanie i złożoność',
    zachlanne: '5. Algorytmy zachłanne i plansza 2D',
    teksty: '6. Napisy, ASCII i szyfry'
  };

  const algorithms = [
    {
      id: 'dec-to-base',
      num: 1,
      cat: 'systemy',
      level: 'Rejon + Woj.',
      title: 'Konwersja systemów liczbowych (DEC <-> baza 2..16)',
      summary: 'Zamienia liczbę całkowitą z systemu dziesiętnego na system o podstawie 2..16 oraz w drugą stronę (dowolny zapis z bazy 2..16 na DEC schematem Hornera).',
      complexity: 'Złożoność O(log n) dla DEC->baza oraz O(liczba cyfr) dla baza->DEC · Pewniak z każdego etapu rejonowego.',
      whenToUse: 'Gdy zadanie prosi o zapis dwójkowy (BIN), ósemkowy (OCT), szesnastkowy (HEX) z dziesiętnego lub przeliczenie kodu na liczbę dziesiętną (w tym przypadek liczby 0).',
      steps: [
        'Wczytaj tryb działania (1: DEC -> baza, 2: baza -> DEC), wartość wejściową oraz podstawę systemu p (2..16).',
        'Dla trybu 1 (DEC -> baza): jeśli liczba == 0, zwróć od razu "0" (inaczej pętla while > 0 dałaby pusty napis).',
        'Dla liczby > 0 powtarzaj w pętli: reszta = liczba % p, doklej cyfry[reszta] na początek wyniku (od lewej) i zmniejsz liczbę = liczba // p.',
        'Dla trybu 2 (baza -> DEC): zamień napis na wielkie litery (.upper()) i ustaw wynik = 0.',
        'Przeglądaj znaki od lewej strony: sprawdź, czy znak jest poprawną cyfrą o wartości w < p, i licz wynik = wynik * p + w.',
        'Wypisz gotowy wynik konwersji w wybranym systemie.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek dwukierunkowej konwersji systemów liczbowych (podstawa 2..16).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj tryb (1/2),', 'liczbę i bazę p'], explain: 'Pobranie kierunku zamiany, wartości (liczba lub napis HEX/BIN) oraz podstawy p.' },
          { id: 'c_mode', type: 'cond', col: 1, row: 2, text: ['tryb == 1 ?'], explain: 'Rozdzielenie: tryb 1 zamienia DEC na bazę p (% i //), tryb 2 zamienia bazę p na DEC (Horner).' },
          { id: 'c_zero', type: 'cond', col: 0, row: 3, text: ['liczba == 0 ?'], explain: 'UWAGA KONKURSOWA: bez jawnego warunku dla zera pętla while n > 0 nie wykona się ani razu.' },
          { id: 'op_zero', type: 'op', col: 1, row: 3, text: ['wynik = "0"'], explain: 'Zero w każdym systemie pozycyjnym zapisujemy jedną cyfrą "0".' },
          { id: 'op_init1', type: 'op', col: 0, row: 4, text: ['cyfry = "0..F"', 'wynik = ""'], explain: 'Tablica zamienia reszty 10..15 na litery A..F w systemie szesnastkowym.' },
          { id: 'c_loop1', type: 'cond', col: 0, row: 5, text: ['liczba > 0 ?'], explain: 'Dzielimy całkowicie przez p tak długo, aż liczba spadnie do zera.' },
          { id: 'op_step1', type: 'op', col: 0, row: 6, text: ['r = n % p; n //= p', 'wynik = cyfry[r]+wynik'], explain: 'Reszty dostajemy od końca (od jedności), więc doklejamy je z LEWEJ strony napisu.' },
          { id: 'op_init2', type: 'op', col: 2, row: 3, text: ['wynik = 0; i = 0', 's = upper(napis)'], explain: 'Normalizacja małych liter np. "1af" -> "1AF" przed wyszukaniem wartości cyfry.' },
          { id: 'c_loop2', type: 'cond', col: 2, row: 4, text: ['i < len(s) ?'], explain: 'Przeglądamy cyfry od najbardziej znaczącej (z lewej strony) bez liczenia potęg p.' },
          { id: 'op_step2', type: 'op', col: 2, row: 5, text: ['w = indeks(s[i])', 'wynik=wynik*p+w; i+=1'], explain: 'Schemat Hornera: każdy wcześniejszy wynik przesuwamy o jedną pozycję (mnożąc razy p) i dodajemy nową cyfrę.' },
          { id: 'io_out', type: 'io', col: 1, row: 7, text: ['Wypisz wynik'], explain: 'Wyświetlenie liczby po konwersji.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_mode', route: 'down' },
          { from: 'c_mode', to: 'c_zero', route: 'left-down', label: 'TAK' },
          { from: 'c_mode', to: 'op_init2', route: 'right-down', label: 'NIE' },
          { from: 'c_zero', to: 'op_zero', route: 'right-to-box', label: 'TAK' },
          { from: 'c_zero', to: 'op_init1', route: 'down', label: 'NIE' },
          { from: 'op_zero', to: 'io_out', route: 'down' },
          { from: 'op_init1', to: 'c_loop1', route: 'down' },
          { from: 'c_loop1', to: 'op_step1', route: 'down', label: 'TAK' },
          { from: 'op_step1', to: 'c_loop1', route: 'loop-left' },
          { from: 'c_loop1', to: 'io_out', route: 'gutter-right-to-left', label: 'NIE' },
          { from: 'op_init2', to: 'c_loop2', route: 'down' },
          { from: 'c_loop2', to: 'op_step2', route: 'down', label: 'TAK' },
          { from: 'op_step2', to: 'c_loop2', route: 'loop-right' },
          { from: 'c_loop2', to: 'io_out', route: 'gutter-left-to-right', label: 'NIE' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      pitfalls: [
        { title: 'Pułapka liczby 0', testCase: 'tryb = 1, liczba = 0, p = 2', why: 'Pętla while n > 0 nie wykona się ani razu. Bez osobnego if n == 0: return "0" program wypisze pusty napis.' },
        { title: 'Czytanie reszt w złej kolejności', testCase: 'tryb = 1, liczba = 13, p = 2', why: 'Reszty pojawiają się kolejno: 1, 0, 1, 1 (od końca). Dopisanie wynik + cyfra zamiast cyfra + wynik da 1011 zamiast poprawnego 1101.' },
        { title: 'Błędne cyfry lub małe litery w HEX', testCase: 'tryb = 2, napis = "1af" (HEX) lub "102" (BIN)', why: 'W systemie o podstawie p dozwolone są tylko cyfry o wartości < p; małe litery a-f trzeba ujednolicić przez .upper().' }
      ],
      dryRun: {
        title: 'Śledzenie konwersji 45 (DEC) na system dwójkowy (p = 2)',
        note: 'W każdym kroku resztę dopisujemy z lewej strony dotychczasowego napisu wynik.',
        headers: ['Krok', 'liczba przed //', 'r = liczba % 2', 'wynik po doklejeniu', 'nowa liczba = liczba // 2'],
        rows: [
          ['Start', '45', '-', '""', '45'],
          ['1', '45', '1', '"1"', '22'],
          ['2', '22', '0', '"01"', '11'],
          ['3', '11', '1', '"101"', '5'],
          ['4', '5', '1', '"1101"', '2'],
          ['5', '2', '0', '"01101"', '1'],
          ['6', '1', '1', '"101101"', '0 (koniec)']
        ]
      },
      howToRun: [
        'W pierwszym polu wpisz tryb: 1 (z DEC na system p) albo 2 (z systemu p na DEC).',
        'W drugim polu podaj liczbę lub napis (np. 255 albo 1AF), a w trzecim podstawę systemu od 2 do 16.'
      ],
      inputs: [
        { label: 'Tryb (1: DEC->baza, 2: baza->DEC)', placeholder: 'np. 1', defaultValue: '1' },
        { label: 'Liczba lub zapis (np. 255 lub 1AF)', placeholder: 'np. 255', defaultValue: '255' },
        { label: 'Podstawa systemu (2..16)', placeholder: 'np. 16', defaultValue: '16' }
      ],
      presets: [
        { label: 'DEC 255 -> HEX (16)', values: ['1', '255', '16'] },
        { label: 'HEX 1AF -> DEC (16)', values: ['2', '1AF', '16'] },
        { label: 'BIN 101101 -> DEC (2)', values: ['2', '101101', '2'] },
        { label: 'Przypadek brzegowy: DEC 0 -> BIN', values: ['1', '0', '2'] }
      ],
      expectedSample: 'FF',
      code: `def z_dziesietnego(liczba, podstawa):
    cyfry = "0123456789ABCDEF"
    # UWAGA KONKURSOWA: dla 0 pętla while > 0 nie wykona się ani razu, więc zwracamy "0" od razu
    if liczba == 0:
        return "0"
    wynik = ""
    while liczba > 0:
        reszta = liczba % podstawa      # Kolejna cyfra powstaje od końca (od pozycji jedności)
        # UWAGA KONKURSOWA: doklejamy z LEWEJ strony, żeby nie trzeba było odwracać napisu
        wynik = cyfry[reszta] + wynik
        liczba = liczba // podstawa     # Ucinamy przetworzoną cyfrę całkowitym dzieleniem
    return wynik

def na_dziesietny(napis, podstawa):
    cyfry = "0123456789ABCDEF"
    tekst = napis.strip().upper()       # Ujednolicamy małe litery np. "1af" -> "1AF"
    if not tekst:
        return None
    wynik = 0
    for znak in tekst:
        wartosc = cyfry.find(znak)
        # UWAGA KONKURSOWA: w systemie o podstawie p każda cyfra musi mieć wartość 0..p-1
        if wartosc == -1 or wartosc >= podstawa:
            return None
        # Schemat Hornera pozwala uniknąć podnoszenia podstawy do kolejnych potęg
        wynik = wynik * podstawa + wartosc
    return wynik

# --- Uruchomienie programu przez użytkownika ---
tryb = int(input("Wybierz tryb (1 = DEC->baza, 2 = baza->DEC): "))
dane = input("Podaj liczbę lub zapis (np. 255 albo 1AF): ")
p = int(input("Podaj podstawę systemu (2..16): "))
if p < 2 or p > 16:
    print("Błąd: podstawa musi należeć do zakresu 2..16.")
elif tryb == 1:
    n = int(dane)
    if n < 0:
        print("Błąd: wersja podstawowa obsługuje liczby nieujemne (>= 0).")
    else:
        print(f"Liczba {n} w systemie o podstawie {p} to: {z_dziesietnego(n, p)}")
elif tryb == 2:
    dec = na_dziesietny(dane, p)
    if dec is None:
        print(f"Błąd: '{dane}' zawiera znak spoza systemu o podstawie {p}.")
    else:
        print(f"Zapis {dane.strip().upper()} (podstawa {p}) w systemie DEC to: {dec}")
else:
    print("Wybierz tryb 1 lub 2.")`
    },
    {
      id: 'kwadratowa',
      num: 2,
      cat: 'systemy',
      level: 'Rejon',
      title: 'Pierwiastki funkcji kwadratowej',
      summary: 'Oblicza wyróżnik delta = b^2 - 4ac i wyznacza miejsca zerowe równania ax^2 + bx + c = 0 (z obsługą równania liniowego dla a = 0).',
      complexity: 'Złożoność O(1) · Instrukcje warunkowe if/elif/else i obsługa przypadku a = 0.',
      whenToUse: 'Gdy zadanie każe rozwiązać równanie ax^2 + bx + c = 0 albo rozważyć wszystkie przypadki liczby rozwiązań (w tym zdegenerowane równanie liniowe dla a = 0).',
      pitfalls: [
        { title: 'Dzielenie przez 0 dla a = 0', testCase: 'a = 0, b = 2, c = -6', why: 'Wzór x0 = -b / (2 * a) wywołuje ZeroDivisionError. Trzeba wcześniej sprawdzić a == 0 i rozwiązać równanie liniowe bx + c = 0.' },
        { title: 'Równanie sprzeczne i tożsamościowe', testCase: 'a = 0, b = 0, c = 5 oraz a = 0, b = 0, c = 0', why: 'Gdy oba współczynniki a i b wynoszą 0, nie można dzielić przez b; dla c != 0 brak rozwiązań, a dla c == 0 jest ich nieskończenie wiele.' },
        { title: 'Niedokładność liczb zmiennoprzecinkowych', testCase: 'współczynniki ułamkowe (float)', why: 'W arytmetyce float delta teoretycznie równa 0 może wyjść np. -1e-16; w zadaniach z ułamkami warto porównywać |delta| < 1e-9.' }
      ],
      dryRun: {
        title: 'Przykłady wszystkich czterech przypadków',
        note: 'Sprawdź każdą gałąź instrukcji if/elif/else.',
        headers: ['(a, b, c)', 'delta', 'Gałąź', 'Wynik'],
        rows: [
          ['(1, -5, 6)', '25 - 24 = 1', 'delta > 0', 'x1 = 2.0, x2 = 3.0'],
          ['(1, -4, 4)', '16 - 16 = 0', 'delta == 0', 'x0 = 2.0'],
          ['(1, 0, 4)', '0 - 16 = -16', 'delta < 0', 'brak pierw. rzeczywistych'],
          ['(0, 2, -6)', '-', 'a == 0 (liniowe)', 'x = 3.0']
        ]
      },
      steps: [
        'Wczytaj trzy współczynniki rzeczywiste równania: a, b oraz c.',
        'Sprawdź, czy a == 0: wtedy równanie nie jest kwadratowe (dla b == 0 jest sprzeczne lub tożsamościowe, inaczej x = -c / b).',
        'Dla a != 0 oblicz wyróżnik: delta = b * b - 4 * a * c.',
        'Jeśli delta < 0: wypisz brak pierwiastków rzeczywistych.',
        'Jeśli delta == 0: oblicz i wypisz jeden pierwiastek podwójny x0 = -b / (2 * a).',
        'Jeśli delta > 0: oblicz p_delta = delta ** 0.5 oraz dwa pierwiastki x1 = (-b - p_delta) / (2 * a) i x2 = (-b + p_delta) / (2 * a).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek rozwiązywania równania ax^2 + bx + c = 0.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj a, b, c'], explain: 'Pobranie współczynników liczbowych (float), mogą być ujemne lub z częścią ułamkową.' },
          { id: 'c_a0', type: 'cond', col: 1, row: 2, text: ['a == 0 ?'], explain: 'Zabezpieczenie przed dzieleniem przez 0 w mianowniku 2*a: dla a == 0 to równanie liniowe bx + c = 0.' },
          { id: 'io_lin', type: 'io', col: 0, row: 3, text: ['Wypisz liniowe:', 'b=0? brak : x=-c/b'], explain: 'Obsługa równania liniowego: gdy także b == 0, mamy 0 lub nieskończenie rozwiązań; w przeciwnym razie x = -c / b.' },
          { id: 'op_delta', type: 'op', col: 1, row: 3, text: ['delta = b*b - 4*a*c'], explain: 'Obliczenie wyróżnika równania kwadratowego (delty), od którego znaku zależy liczba rozwiązań.' },
          { id: 'c_dneg', type: 'cond', col: 1, row: 4, text: ['delta < 0 ?'], explain: 'Sprawdzenie, czy wyróżnik jest ujemny (wtedy brak pierwiastków rzeczywistych).' },
          { id: 'io_none', type: 'io', col: 2, row: 4, text: ['Wypisz: brak', 'pierw. rzeczywistych'], explain: 'Dla ujemnej delty w liczbach rzeczywistych równanie nie ma miejsc zerowych.' },
          { id: 'c_dz', type: 'cond', col: 1, row: 5, text: ['delta == 0 ?'], explain: 'Sprawdzenie, czy wykres styka się z osią OX w dokładnie jednym punkcie.' },
          { id: 'io_one', type: 'io', col: 2, row: 5, text: ['x0 = -b / (2*a)', 'Wypisz x0'], explain: 'Obliczenie i wypisanie jednego pierwiastka podwójnego.' },
          { id: 'op_two', type: 'op', col: 1, row: 6, text: ['p = delta ** 0.5', 'x1, x2 = (-b +- p)/(2a)'], explain: 'Pierwiastek z delty liczymy bez modułu math przez potęgę 0.5, po czym wyznaczamy oba miejsca zerowe.' },
          { id: 'io_two', type: 'io', col: 1, row: 7, text: ['Wypisz x1 oraz x2'], explain: 'Wyświetlenie obu pierwiastków równania kwadratowego.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Zakończenie programu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_a0', route: 'down' },
          { from: 'c_a0', to: 'io_lin', route: 'left-down', label: 'TAK' },
          { from: 'c_a0', to: 'op_delta', route: 'down', label: 'NIE' },
          { from: 'op_delta', to: 'c_dneg', route: 'down' },
          { from: 'c_dneg', to: 'io_none', route: 'right-to-box', label: 'TAK' },
          { from: 'c_dneg', to: 'c_dz', route: 'down', label: 'NIE' },
          { from: 'c_dz', to: 'io_one', route: 'right-to-box', label: 'TAK' },
          { from: 'c_dz', to: 'op_two', route: 'down', label: 'NIE' },
          { from: 'op_two', to: 'io_two', route: 'down' },
          { from: 'io_two', to: 'stop', route: 'down' },
          { from: 'io_lin', to: 'stop', route: 'down-to-left' },
          { from: 'io_one', to: 'stop', route: 'down-to-right' },
          { from: 'io_none', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj kolejno trzy współczynniki a, b oraz c (mogą być liczbami ujemnymi lub ułamkami z kropką).',
        'Sprawdź wynik dla dwóch pierwiastków, jednego rozwiązania (delta = 0) lub braku rozwiązań rzeczywistych.'
      ],
      inputs: [
        { label: 'Współczynnik a', placeholder: 'np. 1', defaultValue: '1' },
        { label: 'Współczynnik b', placeholder: 'np. -5', defaultValue: '-5' },
        { label: 'Współczynnik c', placeholder: 'np. 6', defaultValue: '6' }
      ],
      presets: [
        { label: '2 pierwiastki (1, -5, 6)', values: ['1', '-5', '6'] },
        { label: '1 pierwiastek (1, -4, 4)', values: ['1', '-4', '4'] },
        { label: 'Brak pierwiastków (1, 0, 4)', values: ['1', '0', '4'] },
        { label: 'Równanie liniowe (0, 2, -6)', values: ['0', '2', '-6'] }
      ],
      expectedSample: 'x1 = 2.0, x2 = 3.0',
      code: `def pierwiastki_kwadratowe(a, b, c):
    # UWAGA KONKURSOWA: sprawdzamy a == 0 przed liczeniem delty, by uniknąć dzielenia przez 2*a = 0
    if a == 0:
        if b == 0:
            return "Brak rozwiązań (równanie sprzeczne)" if c != 0 else "Nieskończenie wiele rozwiązań (0 = 0)"
        x = -c / b
        return f"To równanie liniowe, jedno rozwiązanie: x = {round(x, 4)}"

    # Liczymy wyróżnik równania kwadratowego (deltę)
    delta = b * b - 4 * a * c
    print(f"Delta = {delta}")

    if delta < 0:
        return "Brak pierwiastków rzeczywistych (delta < 0)"
    elif delta == 0:
        x0 = -b / (2 * a)
        return f"Jeden pierwiastek podwójny: x0 = {round(x0, 4)}"
    else:
        # Pierwiastek kwadratowy bez biblioteki math: podnosimy do potęgi 0.5
        p_delta = delta ** 0.5
        x1 = (-b - p_delta) / (2 * a)
        x2 = (-b + p_delta) / (2 * a)
        return f"Dwa pierwiastki: x1 = {round(x1, 4)}, x2 = {round(x2, 4)}"

# --- Uruchomienie programu przez użytkownika ---
a = float(input("Podaj współczynnik a: "))
b = float(input("Podaj współczynnik b: "))
c = float(input("Podaj współczynnik c: "))
print(pierwiastki_kwadratowe(a, b, c))`
    },
    {
      id: 'newton-sqrt',
      num: 3,
      cat: 'systemy',
      level: 'Rejon + Woj.',
      title: 'Pierwiastkowanie (algorytm Newtona-Raphsona)',
      summary: 'Wyznacza przybliżony pierwiastek kwadratowy z liczby metodą kolejnych średnich (babilońską / Newtona-Raphsona) do zadanej dokładności.',
      complexity: 'Złożoność O(log(1/eps)) · Klasyczna metoda iteracyjna z warunkiem zatrzymania pętli.',
      whenToUse: 'Gdy trzeba obliczyć pierwiastek kwadratowy bez funkcji bibliotecznej math.sqrt() albo zrozumieć zbieżną metodę kolejnych przybliżeń z dokładnością eps.',
      pitfalls: [
        { title: 'Dzielenie przez x = 0 dla S = 0', testCase: 'S = 0, eps = 0.0001', why: 'Wyrażenie s / x przy x = 0 wywołuje ZeroDivisionError; zero trzeba obsłużyć osobnym if s == 0: return 0.0.' },
        { title: 'Liczba ujemna lub eps <= 0', testCase: 'S = -9 albo eps = 0', why: 'Dla ujemnego S nie istnieje pierwiastek rzeczywisty, a dla eps <= 0 pętla może kręcić się w nieskończoność.' },
        { title: 'Zbyt małe eps względem precyzji float', testCase: 'S = 2, eps = 1e-20', why: 'Typ float przechowuje tylko ok. 15-17 cyfr znaczących, więc warunek |x - s/x| > 1e-20 może nigdy nie stać się fałszywy.' }
      ],
      dryRun: {
        title: 'Śledzenie dla S = 25, eps = 0.0001',
        note: 'Boki prostokąta o polu 25 (x oraz 25/x) błyskawicznie zbiegają do kwadratu 5x5.',
        headers: ['Krok', 'x przed', '25 / x', '|x - 25/x|', 'nowe x (średnia)'],
        rows: [
          ['1', '12.5000', '2.0000', '10.5000', '7.2500'],
          ['2', '7.2500', '3.4483', '3.8017', '5.3491'],
          ['3', '5.3491', '4.6736', '0.6755', '5.0114'],
          ['4', '5.0114', '4.9886', '0.0228', '5.0000'],
          ['5', '5.0000', '5.0000', '0.000026', 'stop (<= 0.0001)']
        ]
      },
      steps: [
        'Wczytaj liczbę S (>= 0) oraz dokładność eps (> 0, np. 0.0001).',
        'Sprawdź poprawność wejścia: jeśli S < 0 lub eps <= 0, wypisz błąd i zakończ.',
        'Jeśli S == 0, ustaw x = 0.0 i przejdź do wypisania wyniku.',
        'Ustaw pierwsze przybliżenie startowe: x = S / 2.0 (gdyby wyszło 0, ustaw x = 1.0) i kroki = 0.',
        'Dopóki |x - S / x| > eps: oblicz nowe przybliżenie x = (x + S / x) / 2.0 i zwiększ kroki o 1.',
        'Po osiągnięciu dokładności wypisz liczbę kroków oraz przybliżony wynik x.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek algorytmu Newtona-Raphsona (babilońskiego).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj S, eps'], explain: 'Wczytujemy liczbę nieujemną S oraz żądaną dokładność przybliżenia eps.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['S < 0 lub', 'eps <= 0 ?'], explain: 'W liczbach rzeczywistych nie liczymy pierwiastka z liczby ujemnej, a dokładność musi być dodatnia.' },
          { id: 'io_bad', type: 'io', col: 0, row: 3, text: ['Wypisz: błąd danych'], explain: 'Komunikat o błędnych danych wejściowych.' },
          { id: 'c_zero', type: 'cond', col: 1, row: 3, text: ['S == 0 ?'], explain: 'Dla zera nie możemy dzielić przez x = 0, więc obsługujemy ten przypadek osobno.' },
          { id: 'op_zero', type: 'op', col: 2, row: 4, text: ['x = 0.0'], explain: 'Pierwiastek z zera wynosi dokładnie 0.0.' },
          { id: 'op_init', type: 'op', col: 1, row: 4, text: ['x = S / 2.0', 'kroki = 0'], explain: 'Startujemy od połowy S (dla małych ułamków x = 1.0, by uniknąć x == 0).' },
          { id: 'c_loop', type: 'cond', col: 1, row: 5, text: ['|x - S/x| > eps ?'], explain: 'Dopóki oba boki prostokąta o polu S (x oraz S/x) różnią się bardziej niż eps, poprawiamy przybliżenie.' },
          { id: 'op_step', type: 'op', col: 1, row: 6, text: ['x = (x + S/x) / 2.0', 'kroki += 1'], explain: 'Nowy bok prostokąta to średnia arytmetyczna dotychczasowych boków x i S/x.' },
          { id: 'io_out', type: 'io', col: 2, row: 6, text: ['Wypisz x oraz kroki'], explain: 'Wyświetlenie przybliżonego pierwiastka z S.' },
          { id: 'stop', type: 'oval', col: 2, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_bad', route: 'left-down', label: 'TAK' },
          { from: 'c_bad', to: 'c_zero', route: 'down', label: 'NIE' },
          { from: 'c_zero', to: 'op_zero', route: 'right-down', label: 'TAK' },
          { from: 'c_zero', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_step', route: 'down', label: 'TAK' },
          { from: 'op_step', to: 'c_loop', route: 'loop-left' },
          { from: 'op_zero', to: 'io_out', route: 'down' },
          { from: 'c_loop', to: 'io_out', route: 'gutter-right-to-right', label: 'NIE' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_bad', to: 'stop', route: 'down-to-left' }
        ]
      },
      howToRun: [
        'Podaj liczbę S (>= 0), z której chcesz wyciągnąć pierwiastek, oraz dokładność np. 0.0001.',
        'Obserwuj, jak w kilku krokach przybliżenie zbiega do dokładnego wyniku.'
      ],
      inputs: [
        { label: 'Liczba S (>= 0)', placeholder: 'np. 25', defaultValue: '25' },
        { label: 'Dokładność (np. 0.0001)', placeholder: 'np. 0.0001', defaultValue: '0.0001' }
      ],
      presets: [
        { label: 'Pierwiastek z 25', values: ['25', '0.0001'] },
        { label: 'Pierwiastek z 2 (dokładnie)', values: ['2', '0.00001'] },
        { label: 'Przypadek brzegowy: 0', values: ['0', '0.0001'] }
      ],
      expectedSample: '5.0',
      code: `def pierwiastek_newtona(s, dokladnosc):
    # UWAGA KONKURSOWA: dla s == 0 musimy wyjść od razu, bo w pętli dzielimy przez x
    if s == 0:
        return 0.0
    x = s / 2.0  # Pierwsze przybliżenie startowe
    if x == 0:
        x = 1.0
    kroki = 0
    # Powtarzamy poprawianie boku prostokąta o polu s, aż x i s/x będą blisko siebie
    while abs(x - s / x) > dokladnosc:
        x = (x + s / x) / 2.0  # Nowe przybliżenie to średnia arytmetyczna boków
        kroki += 1
    print(f"Liczba wykonanych przybliżeń: {kroki}")
    return x

# --- Uruchomienie programu przez użytkownika ---
liczba = float(input("Podaj liczbę nieujemną S: "))
eps = float(input("Podaj dokładność (np. 0.0001): "))
if liczba < 0 or eps <= 0:
    print("Błąd: podaj liczbę >= 0 i dokładność > 0.")
else:
    wynik = pierwiastek_newtona(liczba, eps)
    print(f"Przybliżony pierwiastek z {liczba} = {round(wynik, 6)}")`
    },
    {
      id: 'horner',
      num: 4,
      cat: 'systemy',
      level: 'Rejon + Woj.',
      title: 'Schemat Hornera',
      summary: 'Oblicza wartość wielomianu (albo zamienia liczbę z systemu o podstawie x na dziesiętny) w czasie liniowym bez wielokrotnego potęgowania.',
      complexity: 'Złożoność O(n) · Tylko 1 mnożenie i 1 dodawanie na każdy współczynnik.',
      whenToUse: 'Gdy trzeba szybko obliczyć wartość wielomianu bez potęgowania albo zamienić liczbę z dowolnego systemu o podstawie x na system dziesiętny.',
      pitfalls: [
        { title: 'Pominięcie zerowego współczynnika', testCase: '2x^3 + 5 -> trzeba wpisać "2 0 0 5"', why: 'Wpisanie "2 5" policzy wielomian liniowy 2x + 5 zamiast sześciennego! Brakujące potęgi muszą mieć wartość 0.' },
        { title: 'Odwrócona kolejność współczynników', testCase: '5 0 0 2 zamiast 2 0 0 5 dla x = 3', why: 'Schemat Hornera idzie od najwyższej potęgi (od lewej strony napisu) do wyrazu wolnego.' },
        { title: 'Wielomian stały (1 współczynnik)', testCase: 'wspolczynniki = [7], x = 99', why: 'Pętla range(1, 1) nie wykonuje się ani razu i poprawnie zwraca samo 7.' }
      ],
      dryRun: {
        title: 'Śledzenie dla 2x^3 - 3x^2 + 0x + 5 przy x = 3',
        note: 'W każdym obrocie mnożymy poprzedni wynik przez x = 3 i dodajemy kolejny współczynnik.',
        headers: ['Krok i', 'Współczynnik a[i]', 'Działanie wynik * 3 + a[i]', 'Nowy wynik'],
        rows: [
          ['start', 'a[0] = 2', 'wynik = 2', '2'],
          ['1', 'a[1] = -3', '2 * 3 + (-3)', '3'],
          ['2', 'a[2] = 0', '3 * 3 + 0', '9'],
          ['3', 'a[3] = 5', '9 * 3 + 5', '32']
        ]
      },
      steps: [
        'Wczytaj listę współczynników a[0..k] od najwyższej potęgi (albo kolejne cyfry liczby) oraz argument x.',
        'Jeśli lista jest pusta, wypisz komunikat o braku danych i zakończ.',
        'Ustaw wartość początkową: wynik = a[0] oraz indeks i = 1.',
        'Dopóki i < len(a): wykonaj wynik = wynik * x + a[i], a następnie zwiększ i o 1.',
        'Po przejściu wszystkich współczynników wypisz obliczoną wartość wynik.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 0, row: 0, text: ['START'], explain: 'Początek schematu Hornera.' },
          { id: 'io_in', type: 'io', col: 0, row: 1, text: ['Wczytaj listę a', 'oraz wartość x'], explain: 'Pobranie współczynników wielomianu od lewej strony (od najwyższej potęgi) i wartości x.' },
          { id: 'c_empty', type: 'cond', col: 0, row: 2, text: ['Lista pusta ?'], explain: 'Zabezpieczenie przed pustym napisem wejściowym bez żadnej liczby.' },
          { id: 'io_err', type: 'io', col: 1, row: 2, text: ['Wypisz: brak danych'], explain: 'Informacja, że nie podano żadnego współczynnika.' },
          { id: 'op_init', type: 'op', col: 0, row: 3, text: ['wynik = a[0]', 'i = 1'], explain: 'Zaczynamy od pierwszego współczynnika (lub pierwszej cyfry liczby), indeks pętli ustawiamy na 1.' },
          { id: 'c_loop', type: 'cond', col: 0, row: 4, text: ['i < len(a) ?'], explain: 'Sprawdzenie, czy zostały jeszcze kolejne współczynniki na liście.' },
          { id: 'op_step', type: 'op', col: 0, row: 5, text: ['wynik = wynik*x + a[i]', 'i += 1'], explain: 'Kluczowy krok Hornera: mnożymy dotychczasowy wynik przez x i dodajemy kolejny współczynnik.' },
          { id: 'io_out', type: 'io', col: 1, row: 4, text: ['Wypisz wynik'], explain: 'Wypisanie wartości wielomianu (lub liczby w systemie dziesiętnym).' },
          { id: 'stop', type: 'oval', col: 1, row: 5, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_empty', route: 'down' },
          { from: 'c_empty', to: 'io_err', route: 'right-to-box', label: 'TAK' },
          { from: 'c_empty', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_step', route: 'down', label: 'TAK' },
          { from: 'op_step', to: 'c_loop', route: 'loop-left' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_err', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Wpisz współczynniki wielomianu od najwyższej potęgi oddzielone spacjami (np. dla 2x^3 - 3x^2 + 0x + 5 wpisz: 2 -3 0 5).',
        'W drugim polu wpisz argument x (dla zamiany liczby binarnej na dziesiętną wpisz cyfry po spacji, a x = 2).'
      ],
      inputs: [
        { label: 'Współczynniki od lewej (po spacji)', placeholder: 'np. 2 -3 0 5', defaultValue: '2 -3 0 5' },
        { label: 'Wartość x (argument / podstawa)', placeholder: 'np. 3', defaultValue: '3' }
      ],
      presets: [
        { label: '2x^3 - 3x^2 + 5 dla x=3', values: ['2 -3 0 5', '3'] },
        { label: 'BIN 10110 na DEC (x=2)', values: ['1 0 1 1 0', '2'] },
        { label: 'HEX 1 F (31) dla x=16', values: ['1 15', '16'] }
      ],
      expectedSample: '32',
      code: `def horner(wspolczynniki, x):
    # UWAGA KONKURSOWA: brakujące potęgi wielomianu muszą mieć na liście współczynnik 0
    wynik = wspolczynniki[0]
    # Dla każdego kolejnego współczynnika mnożymy dotychczasowy wynik przez x i dodajemy współczynnik
    for i in range(1, len(wspolczynniki)):
        wynik = wynik * x + wspolczynniki[i]
    return wynik

# --- Uruchomienie programu przez użytkownika ---
tekst = input("Podaj współczynniki oddzielone spacją: ")
x = float(input("Podaj wartość x: "))
lista = [float(element) for element in tekst.split()]
if not lista:
    print("Nie podano żadnego współczynnika.")
else:
    wartosc = horner(lista, x)
    # Jeśli wynik jest całkowity (np. 32.0), wypiszemy go ładnie bez końcówki .0
    if wartosc == int(wartosc):
        wartosc = int(wartosc)
    print(f"Wartość wielomianu dla x = {x} wynosi: {wartosc}")`
    },
    {
      id: 'szybkie-potegowanie',
      num: 5,
      cat: 'systemy',
      level: 'Rejon + Woj.',
      title: 'Potęgowanie szybkie',
      summary: 'Oblicza a^n znacznie szybciej niż zwykła pętla mnożąca n razy, wykorzystując dzielenie wykładnika przez 2.',
      complexity: 'Złożoność O(log n) · Dla n = 1024 wystarczy około 10 kroków zamiast 1024.',
      whenToUse: 'Gdy wykładnik n jest bardzo duży (np. 10^9) i zwykła pętla mnożąca a przez siebie n razy przekroczyłaby limit czasu.',
      pitfalls: [
        { title: 'Przypadek n = 0', testCase: 'a = 7, n = 0', why: 'Każda liczba niezerowa do potęgi 0 wynosi 1; początkowe wynik = 1 i niewykonana pętla poprawnie dają 1.' },
        { title: 'Mylenie a = a * a z wynik = wynik * wynik', testCase: 'a = 3, n = 5 (poprawnie 243)', why: 'Kwadratujemy wyłącznie podstawę a, natomiast wynik mnożymy przez bieżące a tylko dla nieparzystego n.' },
        { title: 'Wykładnik ujemny w wersji całkowitej', testCase: 'a = 2, n = -3', why: 'Wersja z dzieleniem // 2 obsługuje n >= 0 (dla ujemnych trzeba policzyć 1 / potega(a, -n)).' }
      ],
      dryRun: {
        title: 'Śledzenie potęgowania szybkiego dla 3^5 (= 243)',
        note: '5 w systemie dwójkowym to 101, dlatego mnożymy wynik przy pierwszym i trzecim kroku.',
        headers: ['Krok', 'n', 'n % 2 == 1 ?', 'wynik po kroku', 'nowe a', 'nowe n = n // 2'],
        rows: [
          ['1', '5', 'TAK', '1 * 3 = 3', '9', '2'],
          ['2', '2', 'NIE', '3', '81', '1'],
          ['3', '1', 'TAK', '3 * 81 = 243', '6561', '0 (koniec)']
        ]
      },
      steps: [
        'Wczytaj podstawę potęgi a oraz wykładnik n (>= 0).',
        'Jeśli n < 0, wypisz komunikat o wymaganym n >= 0 i zakończ.',
        'Ustaw wartość początkową: wynik = 1 (element neutralny mnożenia).',
        'Dopóki n > 0: sprawdź, czy wykładnik n jest nieparzysty (n % 2 == 1).',
        'Jeśli tak, pomnóż wynik przez aktualną podstawę: wynik = wynik * a.',
        'Następnie zawsze podnieś podstawę do kwadratu (a = a * a) i podziel wykładnik całkowicie przez 2 (n = n // 2).',
        'Gdy n spadnie do 0, wypisz obliczony wynik a^n.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek szybkiego potęgowania binarnego.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj a, n (>=0)'], explain: 'Pobranie podstawy a oraz nieujemnego wykładnika całkowitego n.' },
          { id: 'c_neg', type: 'cond', col: 1, row: 2, text: ['n < 0 ?'], explain: 'Wersja podstawowa na liczbach całkowitych obsługuje wykładniki nieujemne.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: n >= 0'], explain: 'Komunikat o zbyt małym wykładniku.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['wynik = 1'], explain: 'Gdy n == 0, pętla się nie wykona i wynikiem od razu będzie a^0 = 1.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['n > 0 ?'], explain: 'Dopóki wykładnik nie jest zerem, skracamy go dwukrotnie w każdym kroku.' },
          { id: 'c_odd', type: 'cond', col: 1, row: 5, text: ['n % 2 == 1 ?'], explain: 'Sprawdzenie ostatniego bitu wykładnika: gdy n jest nieparzyste, dopisujemy aktualne a do wyniku.' },
          { id: 'op_mul', type: 'op', col: 2, row: 5, text: ['wynik = wynik * a'], explain: 'Pomnożenie wyniku przez bieżącą potęgę podstawy.' },
          { id: 'op_sq', type: 'op', col: 1, row: 6, text: ['a = a * a', 'n = n // 2'], explain: 'Podwajamy wykładnik w podstawie (a^2) i dzielimy wykładnik n przez 2 bez reszty.' },
          { id: 'io_out', type: 'io', col: 2, row: 4, text: ['Wypisz wynik'], explain: 'Wyświetlenie wartości potęgi i liczby kroków.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_neg', route: 'down' },
          { from: 'c_neg', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_neg', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'c_odd', route: 'down', label: 'TAK' },
          { from: 'c_odd', to: 'op_mul', route: 'right-to-box', label: 'TAK' },
          { from: 'c_odd', to: 'op_sq', route: 'down', label: 'NIE' },
          { from: 'op_mul', to: 'op_sq', route: 'down-to-right' },
          { from: 'op_sq', to: 'c_loop', route: 'loop-left' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'io_err', to: 'stop', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj podstawę potęgi a (liczba całkowita) oraz wykładnik n >= 0.',
        'Porównaj liczbę kroków z klasycznym mnożeniem w pętli.'
      ],
      inputs: [
        { label: 'Podstawa potęgi a', placeholder: 'np. 2', defaultValue: '2' },
        { label: 'Wykładnik n (>= 0)', placeholder: 'np. 10', defaultValue: '10' }
      ],
      presets: [
        { label: '2 do potęgi 10 (1 KiB)', values: ['2', '10'] },
        { label: '3 do potęgi 5', values: ['3', '5'] },
        { label: 'Przypadek brzegowy: 7^0', values: ['7', '0'] }
      ],
      expectedSample: '1024',
      code: `def szybkie_potegowanie(a, n):
    wynik = 1      # Element neutralny mnożenia
    kroki = 0
    while n > 0:
        # UWAGA KONKURSOWA: mnożymy wynik przez aktualne a tylko dla nieparzystego n (bit 1)
        if n % 2 == 1:
            wynik = wynik * a
        # Podnosimy podstawę do kwadratu i dzielimy wykładnik całkowicie przez 2
        a = a * a
        n = n // 2
        kroki += 1
    print(f"Liczba kroków pętli: {kroki}")
    return wynik

# --- Uruchomienie programu przez użytkownika ---
podstawa = int(input("Podaj podstawę a: "))
wykladnik = int(input("Podaj wykładnik n (>= 0): "))
if wykladnik < 0:
    print("Wersja podstawowa obsługuje wykładniki nieujemne (n >= 0).")
else:
    print(f"Wynik {podstawa}^{wykladnik} = {szybkie_potegowanie(podstawa, wykladnik)}")`
    },
    {
      id: 'suma-cyfr',
      num: 6,
      cat: 'liczby',
      level: 'Rejon',
      title: 'Suma cyfr w Pythonie',
      summary: 'Oblicza sumę cyfr oraz liczbę cyfr podanej liczby całkowitej metodą matematyczną (% 10 oraz // 10) bez zamiany na tekst.',
      complexity: 'Złożoność O(liczba cyfr) · Identyczny schemat jak zad. 11 z arkusza pomorskiego.',
      whenToUse: 'Gdy zadanie pyta o sumę cyfr, liczbę cyfr, iloczyn cyfr lub sprawdzenie cyfr liczby całkowitej bez zamiany na napis.',
      pitfalls: [
        { title: 'Liczba 0 ma jedną cyfrę, nie zero!', testCase: 'n = 0', why: 'Pętla while n > 0 nie wykona się ani razu; bez if n == 0: return 0, 1 program błędnie zwróci 0 cyfr.' },
        { title: 'Liczba ujemna bez abs()', testCase: 'n = -105', why: 'W Pythonie (-105) % 10 daje 5, a (-105) // 10 daje -11! Najpierw trzeba wykonać n = abs(n).' },
        { title: 'Użycie / zamiast // w Pythonie', testCase: 'n = 4729', why: 'Zwykłe dzielenie / zamienia int na float z ułamkiem (472.9) i psuje kolejne reszty % 10.' }
      ],
      dryRun: {
        title: 'Śledzenie dla liczby n = 4729',
        note: 'Modulo 10 pobiera ostatnią cyfrę, a dzielenie całkowite // 10 ją odcina.',
        headers: ['Krok', 'n przed //', 'n % 10', 'suma', 'ile_cyfr', 'n po // 10'],
        rows: [
          ['1', '4729', '9', '9', '1', '472'],
          ['2', '472', '2', '11', '2', '47'],
          ['3', '47', '7', '18', '3', '4'],
          ['4', '4', '4', '22', '4', '0 (koniec)']
        ]
      },
      steps: [
        'Wczytaj liczbę całkowitą n i zamień ją na wartość bezwzględną: n = abs(n).',
        'Jeśli n == 0, ustaw suma = 0 i ile_cyfr = 1 (zero ma jedną cyfrę).',
        'W przeciwnym razie ustaw liczniki początkowe: suma = 0 oraz ile_cyfr = 0.',
        'Dopóki n > 0: wyjmij ostatnią cyfrę (n % 10), dodaj ją do suma i zwiększ ile_cyfr o 1.',
        'Odetnij ostatnią cyfrę przez dzielenie całkowite: n = n // 10.',
        'Po wyjściu z pętli wypisz obliczoną sumę cyfr i ich liczbę.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek wyznaczania sumy i liczby cyfr.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj liczbę n'], explain: 'Pobranie dowolnej liczby całkowitej (dodatniej, ujemnej lub 0).' },
          { id: 'op_abs', type: 'op', col: 1, row: 2, text: ['n = abs(n)'], explain: 'Usunięcie ewentualnego minusa, aby reszta % 10 i dzielenie // 10 działały poprawnie.' },
          { id: 'c_zero', type: 'cond', col: 1, row: 3, text: ['n == 0 ?'], explain: 'Przypadek szczególny: liczba 0 ma jedną cyfrę o wartości 0.' },
          { id: 'op_z', type: 'op', col: 2, row: 3, text: ['suma = 0', 'ile_cyfr = 1'], explain: 'Dla n == 0 ustawiamy sumę 0 i jedną cyfrę bez wchodzenia do pętli.' },
          { id: 'op_init', type: 'op', col: 1, row: 4, text: ['suma = 0', 'ile_cyfr = 0'], explain: 'Zerujemy oba liczniki przed obcinaniem kolejnych cyfr.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 5, text: ['n > 0 ?'], explain: 'Dopóki w liczbie została choć jedna cyfra.' },
          { id: 'op_step', type: 'op', col: 1, row: 6, text: ['suma += n % 10', 'ile_cyfr+=1; n//=10'], explain: 'n % 10 zwraca cyfrę jedności, a n // 10 skraca liczbę o tę właśnie cyfrę.' },
          { id: 'io_out', type: 'io', col: 2, row: 5, text: ['Wypisz suma', 'oraz ile_cyfr'], explain: 'Wyświetlenie wyników analizy cyfr.' },
          { id: 'stop', type: 'oval', col: 2, row: 6, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_abs', route: 'down' },
          { from: 'op_abs', to: 'c_zero', route: 'down' },
          { from: 'c_zero', to: 'op_z', route: 'right-to-box', label: 'TAK' },
          { from: 'c_zero', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_step', route: 'down', label: 'TAK' },
          { from: 'op_step', to: 'c_loop', route: 'loop-left' },
          { from: 'op_z', to: 'io_out', route: 'down' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      howToRun: [
        'Wpisz dowolną liczbę całkowitą (także ujemną lub 0).',
        'Zobacz w wyniku zsumowane cyfry oraz ich liczbę.'
      ],
      inputs: [
        { label: 'Liczba całkowita n', placeholder: 'np. 4729', defaultValue: '4729' }
      ],
      presets: [
        { label: 'Liczba 4729 (suma 22)', values: ['4729'] },
        { label: 'Liczba ujemna -105', values: ['-105'] },
        { label: 'Przypadek brzegowy: 0', values: ['0'] }
      ],
      expectedSample: 'Suma cyfr = 22',
      code: `def analiza_cyfr(n):
    # UWAGA KONKURSOWA: bez abs() ujemne liczby psują resztę % 10 i // 10 w Pythonie
    n = abs(n)
    # Przypadek szczególny: liczba 0 ma jedną cyfrę równą 0
    if n == 0:
        return 0, 1
    suma = 0
    ile_cyfr = 0
    while n > 0:
        ostatnia = n % 10      # Wyciągamy ostatnią cyfrę liczby
        suma = suma + ostatnia # Dodajemy ją do sumy
        ile_cyfr += 1          # Zliczamy kolejną cyfrę
        n = n // 10            # Odcinamy ostatnią cyfrę
    return suma, ile_cyfr

# --- Uruchomienie programu przez użytkownika ---
liczba = int(input("Podaj liczbę całkowitą: "))
suma, ilosc = analiza_cyfr(liczba)
print(f"Dla liczby {liczba}: Suma cyfr = {suma}, Liczba cyfr = {ilosc}")`
    },
    {
      id: 'doskonala',
      num: 7,
      cat: 'liczby',
      level: 'Rejon',
      title: 'Liczby doskonałe w Pythonie',
      summary: 'Sprawdza, czy liczba jest równa sumie wszystkich swoich dzielników właściwych (mniejszych od niej samej), np. 6 = 1 + 2 + 3.',
      complexity: 'Złożoność O(n) (lub O(√n) przy parach dzielników) · Świetne ćwiczenie na pętle z warunkiem podzielności.',
      whenToUse: 'Gdy zadanie dotyczy dzielników właściwych (np. liczby doskonałe: 6, 28, 496; zaprzyjaźnione lub obfite/deficytowe).',
      pitfalls: [
        { title: 'Zapomnienie + 1 w range(1, n // 2 + 1)', testCase: 'n = 6 (dzielniki właściwe 1, 2, 3)', why: 'Funkcja range() nie obejmuje górnej granicy; bez + 1 pętla pominie największy dzielnik n // 2 = 3.' },
        { title: 'Wliczenie samej liczby n do sumy', testCase: 'n = 6', why: 'Dzielniki właściwe są ściśle mniejsze od n. Wliczenie 6 dałoby sumę 12 != 6.' },
        { title: 'Przypadek n = 1', testCase: 'n = 1', why: 'Jedynka nie ma dzielników właściwych (suma = 0 != 1), więc NIE jest liczbą doskonałą.' }
      ],
      dryRun: {
        title: 'Śledzenie dla liczby doskonałej n = 28',
        note: 'Sprawdzamy dzielniki od 1 do 28 // 2 = 14.',
        headers: ['Dzielnik d', '28 % d == 0 ?', 'lista dzielników', 'suma'],
        rows: [
          ['1', 'TAK', '[1]', '1'],
          ['2', 'TAK', '[1, 2]', '3'],
          ['4', 'TAK', '[1, 2, 4]', '7'],
          ['7', 'TAK', '[1, 2, 4, 7]', '14'],
          ['14', 'TAK', '[1, 2, 4, 7, 14]', '28 == 28 (JEST!)']
        ]
      },
      steps: [
        'Wczytaj liczbę całkowitą n.',
        'Jeśli n < 2, liczba od razu nie jest doskonała (dzielniki właściwe nie sumują się do n).',
        'Ustaw suma = 0, pustą listę dzielników oraz kandydat na dzielnik d = 1.',
        'Dopóki d <= n // 2: sprawdź, czy d dzieli n bez reszty (n % d == 0).',
        'Jeśli tak, dopisz d do listy dzielników i dodaj d do zmiennej suma.',
        'Zwiększ d o 1 i powtarzaj pętlę.',
        'Po pętli porównaj suma == n i wypisz dzielniki oraz odpowiedź (JEST / NIE jest doskonała).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sprawdzania liczby doskonałej.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj liczbę n'], explain: 'Pobranie liczby całkowitej do sprawdzenia.' },
          { id: 'c_lt2', type: 'cond', col: 1, row: 2, text: ['n < 2 ?'], explain: 'Liczby mniejsze od 2 (w tym 1 i ujemne) nie mają dzielników właściwych sumujących się do n.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['suma = 0; d = 1', 'dzielniki = []'], explain: 'Zaczynamy sprawdzanie potencjalnych dzielników od 1.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['d <= n // 2 ?'], explain: 'Największy dzielnik właściwy liczby n nie przekracza jej połowy (n // 2).' },
          { id: 'c_div', type: 'cond', col: 1, row: 5, text: ['n % d == 0 ?'], explain: 'Sprawdzenie podzielności bez reszty przez d.' },
          { id: 'op_add', type: 'op', col: 2, row: 5, text: ['Dodaj d do listy', 'suma += d'], explain: 'Znaleziony dzielnik właściwy zapamiętujemy i doliczamy do sumy.' },
          { id: 'op_inc', type: 'op', col: 1, row: 6, text: ['d += 1'], explain: 'Przejście do kolejnego kandydata na dzielnik.' },
          { id: 'c_eq', type: 'cond', col: 1, row: 7, text: ['suma == n ?'], explain: 'Liczba jest doskonała dokładnie wtedy, gdy suma jej dzielników właściwych równa się jej samej.' },
          { id: 'io_no', type: 'io', col: 0, row: 8, text: ['Wypisz: NIE jest', 'doskonała'], explain: 'Wyświetlenie dzielników i informacji, że n nie jest liczbą doskonałą.' },
          { id: 'io_yes', type: 'io', col: 2, row: 8, text: ['Wypisz: JEST', 'doskonała'], explain: 'Wyświetlenie dzielników i potwierdzenia (np. 6 lub 28).' },
          { id: 'stop', type: 'oval', col: 1, row: 9, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_lt2', route: 'down' },
          { from: 'c_lt2', to: 'io_no', route: 'left-down', label: 'TAK' },
          { from: 'c_lt2', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'c_div', route: 'down', label: 'TAK' },
          { from: 'c_div', to: 'op_add', route: 'right-to-box', label: 'TAK' },
          { from: 'c_div', to: 'op_inc', route: 'down', label: 'NIE' },
          { from: 'op_add', to: 'op_inc', route: 'down-to-right' },
          { from: 'op_inc', to: 'c_loop', route: 'loop-left' },
          { from: 'c_loop', to: 'c_eq', route: 'bypass-right-to-top', label: 'NIE' },
          { from: 'c_eq', to: 'io_no', route: 'left-down', label: 'NIE' },
          { from: 'c_eq', to: 'io_yes', route: 'right-down', label: 'TAK' },
          { from: 'io_no', to: 'stop', route: 'down-to-left' },
          { from: 'io_yes', to: 'stop', route: 'down-to-right' }
        ]
      },
      howToRun: [
        'Podaj liczbę całkowitą dodatnią (np. 6, 28, 496 lub dowolną inną).',
        'Program wypisze wszystkie znalezione dzielniki właściwe, ich sumę i werdykt.'
      ],
      inputs: [
        { label: 'Liczba naturalna n (> 0)', placeholder: 'np. 28', defaultValue: '28' }
      ],
      presets: [
        { label: 'Liczba doskonała 28', values: ['28'] },
        { label: 'Liczba doskonała 496', values: ['496'] },
        { label: 'Nie jest doskonała: 12', values: ['12'] }
      ],
      expectedSample: 'JEST liczbą doskonałą',
      code: `def czy_doskonala(n):
    if n < 2:
        return False, []
    dzielniki = []
    suma = 0
    # UWAGA KONKURSOWA: + 1 jest konieczne, bo range() nie obejmuje górnej granicy n // 2
    for d in range(1, n // 2 + 1):
        if n % d == 0:          # Jeśli d dzieli n bez reszty
            dzielniki.append(d) # Zapamiętujemy dzielnik do pokazania
            suma += d           # Dodajemy dzielnik do sumy
    return suma == n, dzielniki

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj liczbę naturalną n: "))
tak, lista = czy_doskonala(n)
print(f"Dzielniki właściwe: {lista} (suma = {sum(lista)})")
if tak:
    print(f"Liczba {n} JEST liczbą doskonałą.")
else:
    print(f"Liczba {n} NIE jest liczbą doskonałą.")`
    },
    {
      id: 'fibonacci',
      num: 8,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'Ciąg Fibonacciego w Pythonie',
      summary: 'Wypisuje n kolejnych wyrazów ciągu Fibonacciego w wersji iteracyjnej (bez powolnej rekurencji), gdzie F(1)=1, F(2)=1, a każdy kolejny to suma dwóch poprzednich.',
      complexity: 'Złożoność O(n) · Szybka wersja iteracyjna z dwiema zmiennymi pomocniczymi.',
      whenToUse: 'Gdy zadanie dotyczy ciągu kolejnych sum dwóch poprzednich wyrazów (np. wchodzenie po schodach po 1 lub 2 stopnie, liczba królików, dzielenie przez kolejne wyrazy).',
      pitfalls: [
        { title: 'Nadpisanie a przed obliczeniem b', testCase: 'a = b; b = a + b', why: 'Brak zmiennej pomocniczej nastepny powoduje liczenie b = b + b (potęgi dwójki 1, 2, 4, 8 zamiast ciągu Fibonacciego).' },
        { title: 'Różna numeracja startowa w zadaniach', testCase: 'F(0)=0, F(1)=1, F(2)=1 vs F(1)=1, F(2)=2', why: 'Zawsze sprawdzaj w treści zadania, jak zdefiniowano dwa pierwsze wyrazy ciągu.' },
        { title: 'Wolna rekurencja dla dużego n', testCase: 'n = 40', why: 'Wersja iteracyjna wyznacza F(40) w 40 krokach; naiwna rekurencja potrzebuje ponad 200 mln wywołań.' }
      ],
      dryRun: {
        title: 'Śledzenie okna (a, b) dla n = 6 wyrazów',
        note: 'W każdym kroku dopisujemy b i przesuwamy okno (a, b) -> (b, a + b).',
        headers: ['Krok', 'a przed', 'b przed (dodane)', 'nast = a + b', 'Nowa para (a, b)'],
        rows: [
          ['1', '0', '1', '1', '(1, 1)'],
          ['2', '1', '1', '2', '(1, 2)'],
          ['3', '1', '2', '3', '(2, 3)'],
          ['4', '2', '3', '5', '(3, 5)'],
          ['5', '3', '5', '8', '(5, 8)'],
          ['6', '5', '8', '13', '(8, 13)']
        ]
      },
      steps: [
        'Wczytaj liczbę wyrazów ile (>= 1) do wyznaczenia.',
        'Jeśli ile <= 0, wypisz prośbę o liczbę dodatnią i zakończ.',
        'Ustaw dwie zmienne pomocnicze a = 0, b = 1, pustą listę wyrazy oraz licznik i = 0.',
        'Dopóki i < ile: dopisz b do listy wyrazy i policz nastepny = a + b.',
        'Przesuń okno w prawo: a = b, b = nastepny oraz zwiększ i o 1.',
        'Po zakończeniu pętli wypisz wygenerowane wyrazy oraz ostatni wyraz F(ile).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek iteracyjnego wyznaczania ciągu Fibonacciego.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj ile (>=1)'], explain: 'Użytkownik podaje, ile pierwszych wyrazów ciągu chce zobaczyć.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['ile <= 0 ?'], explain: 'Liczba wyrazów musi wynosić co najmniej 1.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: podaj >= 1'], explain: 'Obsługa niepoprawnej liczby wyrazów.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['a = 0; b = 1', 'wyrazy = []; i = 0'], explain: 'Inicjujemy parę kolejnych wyrazów oraz licznik pętli.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['i < ile ?'], explain: 'Pętla wykona się dokładnie ile razy, dopisując po jednym wyrazie w każdym obrocie.' },
          { id: 'op_step', type: 'op', col: 1, row: 5, text: ['Dodaj b; nast = a+b', 'a=b; b=nast; i+=1'], explain: 'Aktualny wyraz to b; nowy wyraz powstaje jako suma a + b, a okno przesuwa się o krok.' },
          { id: 'io_out', type: 'io', col: 2, row: 4, text: ['Wypisz wyrazy', 'oraz F(ile)'], explain: 'Wyświetlenie całego ciągu oraz ostatniego wyrazu.' },
          { id: 'stop', type: 'oval', col: 1, row: 6, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_bad', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_step', route: 'down', label: 'TAK' },
          { from: 'op_step', to: 'c_loop', route: 'loop-left' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'io_err', to: 'stop', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'down-to-right' }
        ]
      },
      howToRun: [
        'Podaj liczbę n (ile wyrazów ciągu Fibonacciego wypisać, np. 10).',
        'Zobacz kolejne wyrazy oraz wartość ostatniego F(n).'
      ],
      inputs: [
        { label: 'Liczba wyrazów n (>= 1)', placeholder: 'np. 10', defaultValue: '10' }
      ],
      presets: [
        { label: 'Pierwsze 10 wyrazów', values: ['10'] },
        { label: 'Przypadek brzegowy: n = 1', values: ['1'] },
        { label: 'Większy test: n = 15', values: ['15'] }
      ],
      expectedSample: '1, 1, 2, 3, 5, 8, 13, 21, 34, 55',
      code: `def ciag_fibonacciego(n):
    # Zaczynamy od pary wyrazów F(0) = 0, F(1) = 1
    a = 0
    b = 1
    wyrazy = []
    for _ in range(n):
        wyrazy.append(b)  # Dodajemy aktualny wyraz F(i)
        nastepny = a + b  # UWAGA KONKURSOWA: zapisujemy sumę zanim nadpiszemy zmienną a
        a = b             # Przesuwamy okno o jeden krok w prawo
        b = nastepny
    return wyrazy

# --- Uruchomienie programu przez użytkownika ---
ile = int(input("Ile wyrazów ciągu Fibonacciego wypisać? "))
if ile <= 0:
    print("Podaj liczbę całkowitą dodatnią (>= 1).")
else:
    wynik = ciag_fibonacciego(ile)
    print("Kolejne wyrazy:", ", ".join(str(x) for x in wynik))
    print(f"Ostatni wyraz F({ile}) = {wynik[-1]}")`
    },
    {
      id: 'czy-pierwsza',
      num: 9,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'Czy pierwsza w Pythonie',
      summary: 'Sprawdza, czy liczba ma dokładnie dwa dzielniki (1 i samą siebie), przerywając pętlę na pierwiastku z n.',
      complexity: 'Złożoność O(√n) · Warunek d * d <= n pozwala zbadać duże liczby bez sprawdzania do końca.',
      whenToUse: 'Gdy trzeba sprawdzić, czy pojedyncza liczba n (także bardzo duża, np. 10^9) jest liczbą pierwszą.',
      pitfalls: [
        { title: 'Liczby 0 i 1 NIE są pierwsze', testCase: 'n = 0 oraz n = 1', why: 'Liczba pierwsza ma dokładnie dwa różne dzielniki naturalne (1 ma tylko jeden). Najmniejsza liczba pierwsza to 2.' },
        { title: 'Ostra nierówność d * d < n zamiast <=', testCase: 'n = 9, 25, 49, 121', why: 'Kwadraty liczb pierwszych mają jedyny dzielnik właściwy dokładnie na pierwiastku! Znak < błędnie uzna 49 za liczbę pierwszą.' },
        { title: 'Sprawdzanie dzielników aż do n - 1', testCase: 'duża liczba pierwsza (np. 10^9 + 7)', why: 'Złożoność O(n) jest milion razy wolniejsza niż warunek d * d <= n (czas O(pierwiastek z n)).' }
      ],
      dryRun: {
        title: 'Śledzenie dla n = 91 (pułapka konkursowa: wygląda na pierwszą!)',
        note: 'Sprawdzamy dzielniki d dopóki d * d <= 91 (czyli do 9).',
        headers: ['d', 'd * d <= 91 ?', '91 % d', 'Wynik'],
        rows: [
          ['2', '4 <= 91 (TAK)', '1', 'szukamy dalej'],
          ['3', '9 <= 91 (TAK)', '1', 'szukamy dalej'],
          ['4', '16 <= 91 (TAK)', '3', 'szukamy dalej'],
          ['5', '25 <= 91 (TAK)', '1', 'szukamy dalej'],
          ['6', '36 <= 91 (TAK)', '1', 'szukamy dalej'],
          ['7', '49 <= 91 (TAK)', '0', 'NIE pierwsza (91 = 7 * 13)']
        ]
      },
      steps: [
        'Wczytaj liczbę całkowitą n.',
        'Jeśli n < 2 (czyli 1, 0 lub ujemna), wypisz od razu, że NIE jest pierwsza.',
        'Ustaw dzielnik próbny d = 2.',
        'Dopóki d * d <= n (czyli d nie przekracza pierwiastka z n): sprawdź resztę n % d.',
        'Jeśli n % d == 0, znaleziono dzielnik właściwy: przerwij i wypisz, że NIE jest pierwsza.',
        'W przeciwnym razie zwiększ d o 1 i sprawdzaj dalej.',
        'Jeśli pętla skończyła się bez znalezienia dzielnika, wypisz, że n JEST liczbą pierwszą.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek testu pierwszości w czasie O(pierwiastek z n).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj liczbę n'], explain: 'Pobranie badanej liczby całkowitej.' },
          { id: 'c_lt2', type: 'cond', col: 1, row: 2, text: ['n < 2 ?'], explain: 'Z definicji liczba pierwsza musi być większa lub równa 2 (1 ma tylko jeden dzielnik).' },
          { id: 'io_lt2', type: 'io', col: 0, row: 3, text: ['Wypisz: NIE', '(wymagane n >= 2)'], explain: 'Natychmiastowa odpowiedź dla 0, 1 oraz liczb ujemnych.' },
          { id: 'op_d', type: 'op', col: 1, row: 3, text: ['d = 2'], explain: 'Najmniejszy możliwy dzielnik właściwy to 2.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['d * d <= n ?'], explain: 'Jeśli liczba ma dzielnik > 1, to co najmniej jeden z pary dzielników jest <= pierwiastek z n.' },
          { id: 'io_yes', type: 'io', col: 2, row: 4, text: ['Wypisz: JEST', 'liczbą pierwszą'], explain: 'Żaden dzielnik do pierwiastka z n nie wystąpił, więc liczba jest pierwsza.' },
          { id: 'c_div', type: 'cond', col: 1, row: 5, text: ['n % d == 0 ?'], explain: 'Sprawdzenie, czy d dzieli n bez reszty.' },
          { id: 'io_no', type: 'io', col: 2, row: 5, text: ['Wypisz: NIE', '(dzieli przez d)'], explain: 'Znaleźliśmy dzielnik d, więc przerywamy sprawdzanie.' },
          { id: 'op_inc', type: 'op', col: 1, row: 6, text: ['d += 1'], explain: 'Zwiększenie dzielnika próbnego i powrót do warunku pętli.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_lt2', route: 'down' },
          { from: 'c_lt2', to: 'io_lt2', route: 'left-down', label: 'TAK' },
          { from: 'c_lt2', to: 'op_d', route: 'down', label: 'NIE' },
          { from: 'op_d', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_yes', route: 'right-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'c_div', route: 'down', label: 'TAK' },
          { from: 'c_div', to: 'io_no', route: 'right-to-box', label: 'TAK' },
          { from: 'c_div', to: 'op_inc', route: 'down', label: 'NIE' },
          { from: 'op_inc', to: 'c_loop', route: 'loop-left' },
          { from: 'io_lt2', to: 'stop', route: 'down-to-left' },
          { from: 'io_no', to: 'stop', route: 'down-merge-top' },
          { from: 'io_yes', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj liczbę całkowitą (np. 97, 91, 1 lub 2).',
        'Program wskaże pierwszy znaleziony dzielnik albo potwierdzi, że liczba jest pierwsza.'
      ],
      inputs: [
        { label: 'Liczba całkowita n', placeholder: 'np. 97', defaultValue: '97' }
      ],
      presets: [
        { label: 'Liczba pierwsza 97', values: ['97'] },
        { label: 'Pułapka 91 (= 7 * 13)', values: ['91'] },
        { label: 'Przypadek brzegowy: 1', values: ['1'] }
      ],
      expectedSample: 'JEST liczbą pierwszą',
      code: `def czy_pierwsza(n):
    # Liczby mniejsze od 2 (0, 1 i ujemne) NIE są pierwsze
    if n < 2:
        return False, None
    d = 2
    # UWAGA KONKURSOWA: warunek <= (nie <!) jest konieczny dla kwadratów liczb pierwszych np. 49 = 7*7
    while d * d <= n:
        if n % d == 0:
            return False, d  # Znaleziono dzielnik właściwy - przerywamy od razu
        d += 1
    return True, None

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj liczbę do sprawdzenia: "))
pierwsza, dzielnik = czy_pierwsza(n)
if pierwsza:
    print(f"Liczba {n} JEST liczbą pierwszą.")
elif dzielnik is not None:
    print(f"Liczba {n} NIE jest pierwsza (dzieli się przez {dzielnik}).")
else:
    print(f"Liczba {n} NIE jest pierwsza (z definicji musi być >= 2).")`
    },
    {
      id: 'faktoryzacja',
      num: 10,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'Faktoryzacja liczby (rozkład na czynniki pierwsze)',
      summary: 'Rozkłada dowolną liczbę całkowitą >= 2 na iloczyn liczb pierwszych, wypisując je rosnąco.',
      complexity: 'Złożoność O(√n) · Wykorzystuje dzielenie wielokrotne przez ten sam czynnik przed zwiększeniem d.',
      whenToUse: 'Gdy zadanie prosi o rozkład liczby na czynniki pierwsze, liczbę różnych czynników pierwszych lub sprawdzenie, czy liczba ma czynnik większy od zadanego progu.',
      pitfalls: [
        { title: 'Zapomnienie if n > 1: po pętli', testCase: 'n = 97 albo n = 2026 (= 2 * 1013)', why: 'Po wyczerpaniu wszystkich małych dzielników <= pierwiastek z n może zostać jeden duży czynnik pierwszy > pierwiastek.' },
        { title: 'if zamiast while n % d == 0:', testCase: 'n = 360 (= 2^3 * 3^2 * 5)', why: 'Pojedyncze if dzieli przez 2 tylko raz i zgubi wielokrotne czynniki (np. kolejne dwójki i trójki).' },
        { title: 'Liczby mniejsze od 2', testCase: 'n = 1 albo n = 0', why: 'Nie mają rozkładu na czynniki pierwsze, więc wymagamy zabezpieczenia n < 2.' }
      ],
      dryRun: {
        title: 'Śledzenie rozkładu liczby n = 360',
        note: 'Dzielimy przez d dopóki n % d == 0, zanim zwiększymy d o 1.',
        headers: ['d', 'Dzielenia przez d', 'n po kroku', 'czynniki'],
        rows: [
          ['2', '360->180->90->45 (3 razy)', '45', '[2, 2, 2]'],
          ['3', '45->15->5 (2 razy)', '5', '[2, 2, 2, 3, 3]'],
          ['po pętli', '3*3=9 > 5, zostało n=5 > 1', '5', '[2, 2, 2, 3, 3, 5]']
        ]
      },
      steps: [
        'Wczytaj liczbę naturalną n (>= 2). Jeśli n < 2, wypisz komunikat i zakończ.',
        'Utwórz pustą listę czynniki = [] i zacznij dzielnik próbny od d = 2.',
        'Dopóki d * d <= n: sprawdzaj wewnętrzną pętlą, czy n dzieli się przez d (n % d == 0).',
        'Dopóki tak jest, dopisuj d do listy czynniki i dziel n całkowicie przez d (n = n // d).',
        'Gdy n nie dzieli się już przez d, zwiększ d o 1 i wróć do pętli zewnętrznej.',
        'Po wyjściu z pętli sprawdź: jeśli zostało n > 1, to n samo jest ostatnim czynnikiem pierwszym i należy je dopisać do listy.',
        'Wypisz rozkład w postaci iloczynu czynników.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek rozkładu liczby na czynniki pierwsze.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj n (>=2)'], explain: 'Pobranie liczby naturalnej co najmniej równej 2.' },
          { id: 'c_lt2', type: 'cond', col: 1, row: 2, text: ['n < 2 ?'], explain: 'Dla liczb mniejszych od 2 nie istnieje rozkład na czynniki pierwsze.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: podaj >= 2'], explain: 'Komunikat o błędzie danych wejściowych.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['czynniki = []', 'd = 2'], explain: 'Zaczynamy od pustej listy czynników i najmniejszej liczby pierwszej 2.' },
          { id: 'c_outer', type: 'cond', col: 1, row: 4, text: ['d * d <= n ?'], explain: 'Pętla zewnętrzna szuka kolejnych czynników pierwszych do pierwiastka z aktualnego n.' },
          { id: 'c_inner', type: 'cond', col: 1, row: 5, text: ['n % d == 0 ?'], explain: 'Pętla wewnętrzna dzieli n przez ten sam czynnik d tak długo, jak to możliwe.' },
          { id: 'op_div', type: 'op', col: 2, row: 5, text: ['Dodaj d do listy', 'n = n // d'], explain: 'Zapisanie czynnika d i skrócenie liczby n przez dzielenie całkowite.' },
          { id: 'op_inc', type: 'op', col: 1, row: 6, text: ['d += 1'], explain: 'Kiedy d już nie dzieli n, przechodzimy do kolejnej liczby.' },
          { id: 'c_n1', type: 'cond', col: 1, row: 7, text: ['n > 1 ?'], explain: 'Jeśli po pętli zostało n > 1 (np. dla liczby pierwszej 97), to jest ono ostatnim czynnikiem pierwszym.' },
          { id: 'op_last', type: 'op', col: 2, row: 7, text: ['Dodaj n do listy'], explain: 'Dopisanie ostatniego czynnika pierwszego.' },
          { id: 'io_out', type: 'io', col: 1, row: 8, text: ['Wypisz czynniki'], explain: 'Wyświetlenie iloczynu czynników pierwszych.' },
          { id: 'stop', type: 'oval', col: 1, row: 9, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_lt2', route: 'down' },
          { from: 'c_lt2', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_lt2', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_outer', route: 'down' },
          { from: 'c_outer', to: 'c_inner', route: 'down', label: 'TAK' },
          { from: 'c_inner', to: 'op_div', route: 'right-to-box', label: 'TAK' },
          { from: 'op_div', to: 'c_inner', route: 'loop-up-merge-top' },
          { from: 'c_inner', to: 'op_inc', route: 'down', label: 'NIE' },
          { from: 'op_inc', to: 'c_outer', route: 'loop-left' },
          { from: 'c_outer', to: 'c_n1', route: 'bypass-right-to-top', label: 'NIE' },
          { from: 'c_n1', to: 'op_last', route: 'right-to-box', label: 'TAK' },
          { from: 'c_n1', to: 'io_out', route: 'down', label: 'NIE' },
          { from: 'op_last', to: 'io_out', route: 'down-to-right' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_err', to: 'stop', route: 'down-to-left' }
        ]
      },
      howToRun: [
        'Wpisz liczbę naturalną >= 2 (np. 360 albo 2026).',
        'Zobacz rozkład w postaci iloczynu czynników pierwszych.'
      ],
      inputs: [
        { label: 'Liczba naturalna n (>= 2)', placeholder: 'np. 360', defaultValue: '360' }
      ],
      presets: [
        { label: 'Rozkład 360', values: ['360'] },
        { label: 'Rok 2026', values: ['2026'] },
        { label: 'Liczba pierwsza 97', values: ['97'] }
      ],
      expectedSample: '2 * 2 * 2 * 3 * 3 * 5',
      code: `def faktoryzacja(n):
    czynniki = []
    d = 2  # Zaczynamy próby od najmniejszej liczby pierwszej
    while d * d <= n:
        # Dopóki n dzieli się przez d, dzielimy i dopisujemy d do listy
        while n % d == 0:
            czynniki.append(d)
            n = n // d
        d += 1
    # UWAGA KONKURSOWA: bez if n > 1 zgubimy ostatni duży czynnik pierwszy (np. 1013 w 2026)
    if n > 1:
        czynniki.append(n)
    return czynniki

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj liczbę >= 2 do rozkładu: "))
if n < 2:
    print("Podaj liczbę całkowitą co najmniej 2.")
else:
    wynik = faktoryzacja(n)
    print(f"{n} = " + " * ".join(str(c) for c in wynik))`
    },
    {
      id: 'sito-eratostenesa',
      num: 11,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'Sito Eratostenesa w Pythonie',
      summary: 'Wyznacza wszystkie liczby pierwsze w przedziale od 2 do n poprzez wykreślanie wielokrotności kolejnych liczb pierwszych.',
      complexity: 'Złożoność O(n log log n) · Najszybszy klasyczny sposób znajdowania wielu liczb pierwszych naraz.',
      whenToUse: 'Gdy trzeba wypisać lub zliczyć WSZYSTKIE liczby pierwsze w przedziale [2..n] zamiast testować każdą liczbę z osobna.',
      pitfalls: [
        { title: 'Rozmiar tablicy [True] * n zamiast n + 1', testCase: 'n = 10 -> indeks 10 poza zakresem', why: 'Brak + 1 powoduje IndexError przy odwołaniu do ostatniej liczby czy_pierwsza[n].' },
        { title: 'Pozostawienie 0 i 1 jako True', testCase: 'n = 10', why: 'Na początku cała tablica jest True; trzeba ręcznie ustawić czy_pierwsza[0] = False i czy_pierwsza[1] = False.' },
        { title: 'Wykreślanie od 2 * p zamiast p * p', testCase: 'p = 5 (wykreśla 10, 15, 20 drugi raz)', why: 'Wszystkie mniejsze wielokrotności niż p * p zostały już wcześniej wykreślone przez mniejsze liczby pierwsze.' }
      ],
      dryRun: {
        title: 'Śledzenie Sita Eratostenesa dla n = 20',
        note: 'Ponieważ 5 * 5 = 25 > 20, kończymy wykreślanie już po p = 3.',
        headers: ['p', 'Start p * p', 'Wykreślone wielokrotności', 'Pozostałe (2..20)'],
        rows: [
          ['2', '4', '4, 6, 8, 10, 12, 14, 16, 18, 20', '2, 3, 5, 7, 9, 11, 13, 15, 17, 19'],
          ['3', '9', '9, 15 (12, 18 już wykreślone)', '2, 3, 5, 7, 11, 13, 17, 19'],
          ['koniec', '5*5=25 > 20', 'brak nowych', '8 liczb pierwszych']
        ]
      },
      steps: [
        'Wczytaj górną granicę przedziału n (od 2 do 5000). Jeśli poza zakresem, wypisz błąd.',
        'Utwórz tablicę czy_pierwsza o długości n + 1 wypełnioną wartościami True; ustaw indeksy 0 oraz 1 na False.',
        'Ustaw p = 2 i powtarzaj pętlę, dopóki p * p <= n.',
        'Jeśli czy_pierwsza[p] jest równe True, to p jest pierwsza: zacznij wykreślanie od w = p * p.',
        'Dopóki w <= n: oznacz czy_pierwsza[w] = False i przechodź do kolejnej wielokrotności (w += p).',
        'Po wykreśleniu wielokrotności zwiększ p o 1.',
        'Na końcu zbierz i wypisz wszystkie indeksy i od 2 do n, które nadal mają wartość True.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek Sita Eratostenesa.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj n (2..5000)'], explain: 'Pobranie górnej granicy przedziału liczb pierwszych.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['n < 2 lub', 'n > 5000 ?'], explain: 'Sprawdzenie poprawnego zakresu granicy przedziału.' },
          { id: 'io_err', type: 'io', col: 2, row: 2, text: ['Wypisz: zły zakres'], explain: 'Komunikat, aby podać liczbę od 2 do 5000.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['tab = [True]*(n+1)', 'tab[0]=tab[1]=F; p=2'], explain: 'Na starcie zakładamy, że liczby 2..n mogą być pierwsze.' },
          { id: 'c_outer', type: 'cond', col: 1, row: 4, text: ['p * p <= n ?'], explain: 'Wykreślanie zaczynamy od p*p, więc gdy p*p > n, wszystkie złożone do n są już wykreślone.' },
          { id: 'c_prime', type: 'cond', col: 1, row: 5, text: ['tab[p] == True ?'], explain: 'Wykreślamy wielokrotności tylko dla liczb, które same nie zostały wcześniej wykreślone.' },
          { id: 'op_w', type: 'op', col: 1, row: 6, text: ['w = p * p'], explain: 'Mniejsze wielokrotności p zostały już wykreślone przez mniejsze liczby pierwsze.' },
          { id: 'c_inner', type: 'cond', col: 1, row: 7, text: ['w <= n ?'], explain: 'Dopóki wielokrotność mieści się w przedziale 2..n.' },
          { id: 'op_mark', type: 'op', col: 0, row: 7, text: ['tab[w] = False', 'w += p'], explain: 'Wykreślamy liczbę złożoną w i przeskakujemy o p do następnej.' },
          { id: 'op_incp', type: 'op', col: 1, row: 8, text: ['p += 1'], explain: 'Przejście do kolejnego kandydata p.' },
          { id: 'io_out', type: 'io', col: 0, row: 8, text: ['Wypisz i: tab[i]==T'], explain: 'Zbieramy wszystkie niewykreślone indeksy jako liczby pierwsze.' },
          { id: 'stop', type: 'oval', col: 1, row: 9, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_err', route: 'right-to-box', label: 'TAK' },
          { from: 'c_bad', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_outer', route: 'down' },
          { from: 'c_outer', to: 'c_prime', route: 'down', label: 'TAK' },
          { from: 'c_prime', to: 'op_w', route: 'down', label: 'TAK' },
          { from: 'c_prime', to: 'op_incp', route: 'gutter-right-to-right', label: 'NIE' },
          { from: 'op_w', to: 'c_inner', route: 'down' },
          { from: 'c_inner', to: 'op_mark', route: 'left-to-box', label: 'TAK' },
          { from: 'op_mark', to: 'c_inner', route: 'loop-up-merge-top' },
          { from: 'c_inner', to: 'op_incp', route: 'down', label: 'NIE' },
          { from: 'op_incp', to: 'c_outer', route: 'loop-bottom-col-right' },
          { from: 'c_outer', to: 'io_out', route: 'outer-left-to-left', label: 'NIE' },
          { from: 'io_out', to: 'stop', route: 'down-to-left' },
          { from: 'io_err', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj górną granicę przedziału n (np. 50 lub 100).',
        'Program wypisze wszystkie liczby pierwsze od 2 do n oraz ich łączną ilość.'
      ],
      inputs: [
        { label: 'Górna granica n (2..5000)', placeholder: 'np. 50', defaultValue: '50' }
      ],
      presets: [
        { label: 'Liczby pierwsze do 50', values: ['50'] },
        { label: 'Liczby pierwsze do 100 (25 szt.)', values: ['100'] },
        { label: 'Przypadek brzegowy: n = 2', values: ['2'] }
      ],
      expectedSample: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47',
      code: `def sito_eratostenesa(n):
    # UWAGA KONKURSOWA: tablica ma rozmiar n + 1, a indeksy 0 i 1 od razu oznaczamy jako False
    czy_pierwsza = [True] * (n + 1)
    czy_pierwsza[0] = False  # 0 nie jest pierwsze
    czy_pierwsza[1] = False  # 1 nie jest pierwsze

    p = 2
    while p * p <= n:
        if czy_pierwsza[p]:
            # Wykreślamy wielokrotności p zaczynając od p*p (mniejsze już są wykreślone)
            wielokrotnosc = p * p
            while wielokrotnosc <= n:
                czy_pierwsza[wielokrotnosc] = False
                wielokrotnosc += p
        p += 1

    # Zbieramy indeksy, które pozostały oznaczone jako True
    return [i for i in range(2, n + 1) if czy_pierwsza[i]]

# --- Uruchomienie programu przez użytkownika ---
granica = int(input("Podaj górną granicę n (2..5000): "))
if granica < 2 or granica > 5000:
    print("Podaj n z zakresu od 2 do 5000.")
else:
    pierwsze = sito_eratostenesa(granica)
    print(f"Znaleziono {len(pierwsze)} liczb pierwszych do {granica}:")
    print(", ".join(str(x) for x in pierwsze))`
    },
    {
      id: 'euklides-odejmowanie',
      num: 12,
      cat: 'liczby',
      level: 'Rejon',
      title: 'Algorytm Euklidesa (wersja z odejmowaniem)',
      summary: 'Wyznacza NWD(a, b) przez wielokrotne odejmowanie mniejszej liczby od większej, aż obie staną się równe (wypisuje ślad kroków).',
      complexity: 'Złożoność O(max(a, b)) · Częsta na schematach blokowych, lecz wolniejsza przy dużej różnicy liczb.',
      whenToUse: 'Gdy arkusz podaje schemat blokowy Euklidesa z odejmowaniem i pyta o ślad kroków lub liczbę odejmowań (np. dla małych liczb jak 84 i 36).',
      pitfalls: [
        { title: 'Zero lub liczba ujemna powoduje pętlę nieskończoną', testCase: 'a = 12, b = 0', why: 'Wyrażenie 12 - 0 = 12 nigdy nie doprowadzi do warunku a == b! Wersja z odejmowaniem wymaga a > 0 i b > 0.' },
        { title: 'Bardzo powolne działanie dla dużej różnicy', testCase: 'a = 1 000 000, b = 1', why: 'Odejmowanie wykona 999 999 kroków, podczas gdy Euklides z modulo (#13) skończy w 1 dzieleniu!' },
        { title: 'Równe liczby na starcie', testCase: 'a = 16, b = 16', why: 'Warunek while a != b od razu jest fałszywy: 0 odejmowań, a wynikiem jest 16.' }
      ],
      dryRun: {
        title: 'Śledzenie odejmowania dla (84, 36)',
        note: 'W każdym kroku zmniejszamy większą liczbę o mniejszą.',
        headers: ['Krok', 'a przed', 'b przed', 'Działanie', 'Nowa para (a, b)'],
        rows: [
          ['1', '84', '36', 'a = 84 - 36', '(48, 36)'],
          ['2', '48', '36', 'a = 48 - 36', '(12, 36)'],
          ['3', '12', '36', 'b = 36 - 12', '(12, 24)'],
          ['4', '12', '24', 'b = 24 - 12', '(12, 12) -> NWD = 12']
        ]
      },
      steps: [
        'Wczytaj dwie liczby całkowite dodatnie a > 0 oraz b > 0.',
        'Jeśli któraś jest <= 0, wypisz błąd (odejmowanie nie zakończyłoby się dla zera).',
        'Ustaw licznik odejmowań kroki = 0.',
        'Dopóki liczby są różne (a != b): porównaj a > b.',
        'Jeśli a > b, zastąp a przez a - b; w przeciwnym razie zastąp b przez b - a.',
        'Zwiększ licznik kroki o 1 i powtarzaj pętlę.',
        'Gdy a == b, wypisz a jako wynik NWD(x, y) oraz liczbę wykonanych odejmowań.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek klasycznego algorytmu Euklidesa przez odejmowanie.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj a > 0, b > 0'], explain: 'Pobranie dwóch liczb naturalnych dodatnich.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['a <= 0 lub', 'b <= 0 ?'], explain: 'Dla zera lub liczby ujemnej pętla odejmowania trwałaby w nieskończoność.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: a, b > 0'], explain: 'Komunikat o wymaganym warunku dodatniości.' },
          { id: 'c_neq', type: 'cond', col: 1, row: 3, text: ['a != b ?'], explain: 'Dopóki liczby są różne, zmniejszamy większą o mniejszą; równe oznaczają gotowe NWD.' },
          { id: 'io_out', type: 'io', col: 2, row: 3, text: ['Wypisz NWD = a', 'oraz kroki'], explain: 'Gdy a == b, każda z nich jest równa największemu wspólnemu dzielnikowi.' },
          { id: 'c_gt', type: 'cond', col: 1, row: 4, text: ['a > b ?'], explain: 'Sprawdzenie, która z dwóch liczb jest w tym kroku większa.' },
          { id: 'op_a', type: 'op', col: 0, row: 4, text: ['a = a - b'], explain: 'Gdy a > b, od a odejmujemy b (NWD(a, b) == NWD(a - b, b)).' },
          { id: 'op_b', type: 'op', col: 2, row: 4, text: ['b = b - a'], explain: 'Gdy b > a, od b odejmujemy a.' },
          { id: 'op_k', type: 'op', col: 1, row: 5, text: ['kroki += 1'], explain: 'Zliczenie wykonanego odejmowania i powrót do sprawdzenia a != b.' },
          { id: 'stop', type: 'oval', col: 1, row: 6, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_bad', to: 'c_neq', route: 'down', label: 'NIE' },
          { from: 'c_neq', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'c_neq', to: 'c_gt', route: 'down', label: 'TAK' },
          { from: 'c_gt', to: 'op_a', route: 'left-to-box', label: 'TAK' },
          { from: 'c_gt', to: 'op_b', route: 'right-to-box', label: 'NIE' },
          { from: 'op_a', to: 'op_k', route: 'down-to-left' },
          { from: 'op_b', to: 'op_k', route: 'down-to-right' },
          { from: 'op_k', to: 'c_neq', route: 'loop-bottom-outer-left' },
          { from: 'io_err', to: 'stop', route: 'bypass-left-to-left', lane: 1 },
          { from: 'io_out', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj dwie liczby dodatnie a oraz b (np. 84 i 36 jak w arkuszu konkursowym).',
        'Porównaj liczbę odejmowań z liczbą kroków w algorytmie nr 13 (NWD modulo %).'
      ],
      inputs: [
        { label: 'Pierwsza liczba a (> 0)', placeholder: 'np. 84', defaultValue: '84' },
        { label: 'Druga liczba b (> 0)', placeholder: 'np. 36', defaultValue: '36' }
      ],
      presets: [
        { label: 'Konkursowe (84, 36)', values: ['84', '36'] },
        { label: 'Względnie pierwsze (35, 18)', values: ['35', '18'] },
        { label: 'Równe liczby (16, 16) - 0 kroków', values: ['16', '16'] }
      ],
      expectedSample: 'NWD(84, 36) = 12 (liczba odejmowań: 4)',
      code: `def euklides_odejmowanie(a, b):
    kroki = 0
    # UWAGA KONKURSOWA: bez a > 0 i b > 0 pętla a != b nigdy się nie zatrzyma (np. dla 12 i 0)
    while a != b:
        if a > b:
            a = a - b
        else:
            b = b - a
        kroki += 1
    return a, kroki

# --- Uruchomienie programu przez użytkownika ---
x = int(input("Podaj liczbę dodatnią a: "))
y = int(input("Podaj liczbę dodatnią b: "))
if x <= 0 or y <= 0:
    print("Wersja z odejmowaniem wymaga obu liczb dodatnich (> 0).")
else:
    nwd, ile = euklides_odejmowanie(x, y)
    print(f"NWD({x}, {y}) = {nwd} (liczba odejmowań: {ile})")`
    },
    {
      id: 'nwd-modulo',
      num: 13,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'NWD w Pythonie (szybki Euklides z modulo %)',
      summary: 'Zastępuje wielokrotne odejmowanie jedną resztą z dzielenia (a % b), dzięki czemu działa błyskawicznie nawet dla milionowych liczb.',
      complexity: 'Złożoność O(log min(a, b)) · Obowiązkowy wzorzec na zadania czasowe i Pythona.',
      whenToUse: 'Gdy trzeba szybko wyznaczyć NWD dużych liczb, policzyć NWW lub skrócić ułamek w zadaniach o limicie czasu.',
      pitfalls: [
        { title: 'NWD(0, 0) nie jest określone', testCase: 'a = 0, b = 0', why: 'Każda liczba dodatnia dzieli zero, więc nie ma największego wspólnego dzielnika; odrzucamy parę (0, 0).' },
        { title: 'Przypadek NWD(24, 0) = 24', testCase: 'a = 24, b = 0', why: 'Pętla while b != 0 nie wykonuje się ani razu i poprawnie zwraca a = 24.' },
        { title: 'Nadpisanie a zanim policzymy resztę', testCase: 'a = b; b = a % b (błąd!)', why: 'Bez zmiennej pomocniczej reszta (albo przypisania a, b = b, a % b) wyliczy b % b == 0 i zepsuje wynik.' }
      ],
      dryRun: {
        title: 'Śledzenie modulo dla (84, 36) - tylko 2 kroki zamiast 4 odejmowań!',
        note: 'Jedna reszta % zastępuje serię wielokrotnych odejmowań.',
        headers: ['Krok', 'a przed', 'b przed', 'reszta = a % b', 'Nowa para (a, b)'],
        rows: [
          ['1', '84', '36', '84 % 36 = 12', '(36, 12)'],
          ['2', '36', '12', '36 % 12 = 0', '(12, 0) -> NWD = 12']
        ]
      },
      steps: [
        'Wczytaj dwie liczby nieujemne a i b (co najmniej jedna musi być większa od 0).',
        'Jeśli dane są błędne (np. ujemne lub obie równe 0), wypisz komunikat i zakończ.',
        'Ustaw licznik dzieleń kroki = 0.',
        'Dopóki b != 0: oblicz resztę r = a % b.',
        'Podmień zmienne: nowe a staje się dotychczasowym b, a nowe b otrzymuje resztę r; zwiększ kroki o 1.',
        'Gdy b osiągnie 0, wypisz a jako wynik NWD oraz liczbę dzieleń.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek szybkiego algorytmu Euklidesa z operacją modulo.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj a>=0, b>=0'], explain: 'Wczytanie dwóch liczb nieujemnych.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['a<0, b<0 lub', 'a==0 i b==0 ?'], explain: 'NWD(0, 0) nie jest określone, a wersja podstawowa wymaga liczb >= 0.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: błędne dane'], explain: 'Komunikat o wymaganym wejściu nieujemnym z co najmniej jedną liczbą > 0.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 3, text: ['b != 0 ?'], explain: 'Dopóki druga liczba nie spadnie do zera, zamieniamy parę (a, b) na (b, a % b).' },
          { id: 'op_step', type: 'op', col: 1, row: 4, text: ['r = a % b; kroki += 1', 'a = b; b = r'], explain: 'Jedna reszta % zastępuje wiele odejmowań naraz, przyspieszając program do czasu logarytmicznego.' },
          { id: 'io_out', type: 'io', col: 2, row: 3, text: ['Wypisz NWD = a', 'oraz kroki'], explain: 'Gdy b == 0, wynik NWD znajduje się w zmiennej a.' },
          { id: 'stop', type: 'oval', col: 1, row: 5, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_bad', to: 'c_loop', route: 'down', label: 'NIE' },
          { from: 'c_loop', to: 'op_step', route: 'down', label: 'TAK' },
          { from: 'op_step', to: 'c_loop', route: 'loop-left' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'io_err', to: 'stop', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'down-to-right' }
        ]
      },
      howToRun: [
        'Wpisz dwie liczby nieujemne a i b (co najmniej jedna różna od zera).',
        'Porównaj dla pary 84 i 36: tutaj wystarczą zaledwie 2 dzielenia zamiast 4 odejmowań.'
      ],
      inputs: [
        { label: 'Liczba a (>= 0)', placeholder: 'np. 84', defaultValue: '84' },
        { label: 'Liczba b (>= 0)', placeholder: 'np. 36', defaultValue: '36' }
      ],
      presets: [
        { label: 'Konkursowe (84, 36)', values: ['84', '36'] },
        { label: 'Duża różnica (1000, 3)', values: ['1000', '3'] },
        { label: 'Przypadek brzegowy: (24, 0)', values: ['24', '0'] }
      ],
      expectedSample: 'NWD(84, 36) = 12 (liczba dzieleń: 2)',
      code: `def nwd_modulo(a, b):
    kroki = 0
    # Dopóki druga liczba nie spadnie do zera, zastępujemy parę (a, b) przez (b, a % b)
    while b != 0:
        reszta = a % b  # UWAGA KONKURSOWA: resztę % liczymy PRZED nadpisaniem zmiennej a
        a = b           # Nowym a staje się dotychczasowe b
        b = reszta      # Nowym b staje się reszta
        kroki += 1
    return a, kroki

# --- Uruchomienie programu przez użytkownika ---
x = int(input("Podaj liczbę a (>= 0): "))
y = int(input("Podaj liczbę b (>= 0): "))
if x < 0 or y < 0 or (x == 0 and y == 0):
    print("Podaj liczby nieujemne, z których przynajmniej jedna jest > 0.")
else:
    nwd, ile = nwd_modulo(x, y)
    print(f"NWD({x}, {y}) = {nwd} (liczba dzieleń: {ile})")`
    },
    {
      id: 'nww',
      num: 14,
      cat: 'liczby',
      level: 'Rejon + Woj.',
      title: 'NWW i skracanie ułamków (z użyciem NWD)',
      summary: 'Oblicza NWW(a, b) ze wzoru (a // NWD) * b oraz skraca ułamek zwykły a / b do postaci nieskracalnej (z obsługą znaku w mianowniku i zera).',
      complexity: 'Złożoność O(log min(|a|, |b|)) · Dzielenie przed mnożeniem chroni przed zbędnym powiększaniem liczb.',
      whenToUse: 'Gdy zadanie dotyczy jednoczesnych powtórzeń w czasie (co ile dni/minut spotkają się dwa zjawiska), dodawania ułamków lub zapisu a/b w najprostszej postaci.',
      steps: [
        'Wczytaj dwie liczby całkowite: licznik a oraz mianownik b.',
        'Jeśli b == 0, wypisz błąd mianownika w ułamku (nie można dzielić przez zero) i policz ewentualnie samo NWW(a, 0) = 0.',
        'Wyznacz największy wspólny dzielnik d = NWD(|a|, |b|) algorytmem Euklidesa z modulo %.',
        'Gdy a >= 0 i b >= 0, oblicz NWW jako 0 (gdy któraś równa 0) albo (a // d) * b.',
        'Skróć ułamek: podziel licznik i mianownik całkowicie przez d: l = a // d, m = b // d.',
        'Jeśli mianownik m < 0, zmień znak obu liczb (l = -l, m = -m), aby minus stał wyłącznie w liczniku, i wypisz NWD, NWW oraz ułamek l/m.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek wyznaczania NWD, NWW i ułamka nieskracalnego.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj licznik a,', 'mianownik b'], explain: 'Pobranie dwóch liczb całkowitych (mogą być ujemne).' },
          { id: 'c_b0', type: 'cond', col: 1, row: 2, text: ['b == 0 ?'], explain: 'UWAGA KONKURSOWA: mianownik ułamka nigdy nie może wynosić 0.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: NWW=0,', 'brak ułamka (b=0)'], explain: 'Bezpieczne zakończenie przy zerowym mianowniku.' },
          { id: 'op_nwd', type: 'op', col: 1, row: 3, text: ['d = NWD(|a|, |b|)', '(Euklides modulo %)'], explain: 'Wartości bezwzględne pozwalają bezpiecznie skracać także ułamki ujemne.' },
          { id: 'c_nneg', type: 'cond', col: 1, row: 4, text: ['a >= 0 i b > 0 ?'], explain: 'NWW klasycznie liczymy dla liczb naturalnych nieujemnych.' },
          { id: 'op_nww', type: 'op', col: 2, row: 4, text: ['nww = (a // d) * b'], explain: 'Najpierw dzielimy przez NWD, potem mnożymy przez b (dla a==0 wynik to 0).' },
          { id: 'op_norm', type: 'op', col: 1, row: 5, text: ['l = a // d; m = b // d', 'if m < 0: l=-l; m=-m'], explain: 'Po skróceniu przenosimy ewentualny minus z mianownika do licznika.' },
          { id: 'io_out', type: 'io', col: 1, row: 6, text: ['Wypisz NWD, NWW', 'oraz ułamek l/m'], explain: 'Wyświetlenie wyników.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_b0', route: 'down' },
          { from: 'c_b0', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_b0', to: 'op_nwd', route: 'down', label: 'NIE' },
          { from: 'op_nwd', to: 'c_nneg', route: 'down' },
          { from: 'c_nneg', to: 'op_nww', route: 'right-to-box', label: 'TAK' },
          { from: 'c_nneg', to: 'op_norm', route: 'down', label: 'NIE' },
          { from: 'op_nww', to: 'op_norm', route: 'down-to-right' },
          { from: 'op_norm', to: 'io_out', route: 'down' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_err', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Mianownik równy 0', testCase: 'a = 12, b = 0', why: 'Ułamek 12/0 nie istnieje (błąd ZeroDivisionError przy dzieleniu przez d = 12 w b // d = 0).' },
        { title: 'Minus w mianowniku', testCase: 'a = 12, b = -18', why: 'Bez normalizacji znaku program wypisze 2/-3 albo źle zadziała modulo Euklidesa dla b < 0; trzeba zastosować abs() i przenieść znak.' },
        { title: 'Mnożenie przed dzieleniem w NWW', testCase: 'duże liczby (np. w C++ > 10^9)', why: 'Zapis (a * b) // d przepełnia typ 32-bit/64-bit w C++; zapis (a // d) * b jest zawsze bezpieczniejszy.' }
      ],
      dryRun: {
        title: 'Śledzenie dla pary (24, 30)',
        note: 'Najpierw znajdujemy NWD(24, 30), potem równolegle liczymy NWW i skracamy ułamek 24/30.',
        headers: ['Etap', 'Obliczenie', 'Wartość pośrednia', 'Wynik'],
        rows: [
          ['1. NWD modulo', '30 % 24 = 6, 24 % 6 = 0', 'd = 6', 'NWD = 6'],
          ['2. NWW', '(24 // 6) * 30 = 4 * 30', '4 * 30', 'NWW = 120'],
          ['3. Skracanie 24/30', 'l = 24 // 6, m = 30 // 6', 'l = 4, m = 5', '4/5']
        ]
      },
      howToRun: [
        'Podaj dwie liczby całkowite: licznik a oraz mianownik b (np. 24 i 30 albo -18 i 24).',
        'Program poda NWD, NWW (dla nieujemnych) oraz ułamek po pełnym skróceniu.'
      ],
      inputs: [
        { label: 'Liczba a / licznik ułamka', placeholder: 'np. 24', defaultValue: '24' },
        { label: 'Liczba b / mianownik ułamka', placeholder: 'np. 30', defaultValue: '30' }
      ],
      presets: [
        { label: 'Konkursowe (24 i 30 -> NWW 120, 4/5)', values: ['24', '30'] },
        { label: 'Ujemny ułamek (-18 / 24 -> -3/4)', values: ['-18', '24'] },
        { label: 'Minus w mianowniku (12 / -18 -> -2/3)', values: ['12', '-18'] },
        { label: 'Brzegowy: mianownik 0 (12, 0)', values: ['12', '0'] }
      ],
      expectedSample: '4/5',
      code: `def nwd(a, b):
    # UWAGA KONKURSOWA: wartości bezwzględne są konieczne, gdy skracamy ułamki ujemne
    a = abs(a)
    b = abs(b)
    while b != 0:
        a, b = b, a % b
    return a

def nww(a, b):
    if a == 0 or b == 0:
        return 0
    # UWAGA KONKURSOWA: dzielenie przed mnożeniem chroni przed zbędnie dużymi liczbami
    return (a // nwd(a, b)) * b

def skroc_ulamek(licznik, mianownik):
    if mianownik == 0:
        return None
    if licznik == 0:
        return 0, 1
    d = nwd(licznik, mianownik)
    l = licznik // d
    m = mianownik // d
    # Przenosimy znak minus z mianownika do licznika
    if m < 0:
        l = -l
        m = -m
    return l, m

# --- Uruchomienie programu przez użytkownika ---
x = int(input("Podaj liczbę a (licznik): "))
y = int(input("Podaj liczbę b (mianownik): "))
if x >= 0 and y >= 0:
    print(f"NWD({x}, {y}) = {nwd(x, y)}, NWW({x}, {y}) = {nww(x, y)}")
skrocony = skroc_ulamek(x, y)
if skrocony is None:
    print("Błąd: mianownik ułamka nie może być równy 0.")
else:
    l, m = skrocony
    print(f"Ułamek {x}/{y} po skróceniu: {l}/{m}")`
    },
    {
      id: 'porownanie-3-liczb',
      num: 15,
      cat: 'tablice',
      level: 'Rejon',
      title: 'Porządkowanie 3-4 liczb (drzewo decyzyjne i min. porównań)',
      summary: 'Porządkuje rosnąco 3 liczby w dokładnie 3 porównaniach oraz 4 liczby w optymalnych 5 porównaniach (zgodnie z dolnym ograniczeniem drzewa decyzyjnego).',
      complexity: 'Złożoność O(1) · 3 porównania dla n=3 oraz optymalne 5 porównań dla n=4 (2^5 >= 4! = 24).',
      whenToUse: 'Gdy arkusz pyta o minimalną liczbę porównań w najgorszym przypadku albo o ułożenie 3 lub 4 liczb bez pętli sortującej.',
      steps: [
        'Wczytaj ciąg 3 lub 4 liczb całkowitych rozdzielonych spacjami.',
        'Dla 3 liczb (a, b, c) wykonaj 3 porównania z zamianą par: (a, b), następnie (b, c), i na końcu (a, b).',
        'Dla 4 liczb (a, b, c, d) porównaj najpierw dwie niezależne pary: (a, b) oraz (c, d) (2 porównania).',
        'W porównaniach 3 i 4 porównaj mniejsze z obu par (min = min(a, c)) oraz większe z obu par (max = max(b, d)).',
        'W 5. (ostatnim) porównaniu uporządkuj parę środkową (b, c) - to gwarantuje posortowanie wszystkich 24 możliwych kolejności!',
        'Wypisz posortowane liczby oraz dokładną liczbę wykonanych porównań.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek optymalnego porządkowania 3 lub 4 liczb.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj 3 lub 4', 'liczby po spacji'], explain: 'Pobranie 3 albo 4 liczb całkowitych.' },
          { id: 'c_len', type: 'cond', col: 1, row: 2, text: ['Ile liczb == 3 ?'], explain: 'Wybór sieci porównań dla n=3 (3 porównania) albo n=4 (5 porównań).' },
          { id: 'op_3', type: 'op', col: 0, row: 3, text: ['3 porównania:', '(a,b), (b,c), (a,b)'], explain: 'Trzy zamiany warunkowe ustawiają maksimum na c, potem minimum na a.' },
          { id: 'op_pairs', type: 'op', col: 1, row: 3, text: ['Kroki 1-2 (pary):', 'porządkuj (a,b) i (c,d)'], explain: 'Po 2 porównaniach a <= b oraz c <= d.' },
          { id: 'op_minmax', type: 'op', col: 1, row: 4, text: ['Kroki 3-4:', 'min(a,c) i max(b,d)'], explain: 'Mniejsza z mniejszych trafia na początek (a), większa z większych na koniec (d).' },
          { id: 'op_mid', type: 'op', col: 1, row: 5, text: ['Krok 5 (środek):', 'porządkuj (b, c)'], explain: 'UWAGA KONKURSOWA: 5 porównań to teoretyczne minimum drzewa decyzyjnego, bo 2^4 = 16 < 24 = 4! <= 2^5.' },
          { id: 'io_out', type: 'io', col: 1, row: 6, text: ['Wypisz kolejność', 'i liczbę porównań'], explain: 'Wyświetlenie posortowanego ciągu oraz kosztu porównań.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_len', route: 'down' },
          { from: 'c_len', to: 'op_3', route: 'left-down', label: 'TAK' },
          { from: 'c_len', to: 'op_pairs', route: 'down', label: 'NIE' },
          { from: 'op_pairs', to: 'op_minmax', route: 'down' },
          { from: 'op_minmax', to: 'op_mid', route: 'down' },
          { from: 'op_mid', to: 'io_out', route: 'down' },
          { from: 'op_3', to: 'io_out', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      pitfalls: [
        { title: 'Dlaczego 4 porównania nie wystarczą dla 4 liczb?', testCase: 'Dowolne 4 różne liczby (4! = 24 permutacje)', why: 'Każde porównanie daje odpowiedź TAK/NIE (2 gałęzie). Drzewo głębokości 4 ma maksymalnie 2^4 = 16 liści, a kolejności jest 24 - potrzeba minimum 5 porównań.' },
        { title: 'Wyznaczanie środkowej przez sumę a+b+c - min - max w C++', testCase: 'bardzo duże liczby lub ujemne', why: 'Suma a+b+c może przekroczyć zakres int w C++ i działa tylko dla 3 liczb. Sieć zamian działa także dla 4 liczb i dowolnych wartości.' },
        { title: 'Powtarzające się lub ujemne liczby', testCase: '-3 -10 0 -3', why: 'Warunki a > b zachowują stabilnie duplikaty bez specjalnych poprawek.' }
      ],
      dryRun: {
        title: 'Śledzenie 5 porównań dla 4 liczb: [9, 2, 7, 4]',
        note: 'Każdy krok porównuje wskazaną parę i zamienia ją miejscami, jeśli lewa > prawa.',
        headers: ['Porównanie', 'Badana para', 'Stan [a, b, c, d] po kroku', 'Co już wiemy'],
        rows: [
          ['1', '(a, b) = (9, 2)', '[2, 9, 7, 4]', '2 <= 9'],
          ['2', '(c, d) = (7, 4)', '[2, 9, 4, 7]', '4 <= 7'],
          ['3 (min)', '(a, c) = (2, 4)', '[2, 9, 4, 7]', 'a=2 jest najmniejsze'],
          ['4 (max)', '(b, d) = (9, 7)', '[2, 7, 4, 9]', 'd=9 jest największe'],
          ['5 (środek)', '(b, c) = (7, 4)', '[2, 4, 7, 9]', 'Cały ciąg posortowany']
        ]
      },
      howToRun: [
        'Wpisz 3 lub 4 liczby całkowite oddzielone spacjami (np. 14 5 29 albo 9 2 7 4).',
        'Zobacz wynik rosnący oraz dokładną liczbę porównań z sieci sortującej.'
      ],
      inputs: [
        { label: 'Podaj 3 lub 4 liczby (po spacji)', placeholder: 'np. 14 5 29', defaultValue: '14 5 29' }
      ],
      presets: [
        { label: '3 liczby: 3 porównania (14 5 29)', values: ['14 5 29'] },
        { label: '4 liczby: max 5 porównań (9 2 7 4)', values: ['9 2 7 4'] },
        { label: 'Ujemne i duplikat (-3 -10 0 -3)', values: ['-3 -10 0 -3'] }
      ],
      expectedSample: '5, 14, 29',
      code: `def uporzadkuj_3(a, b, c):
    # Sieć 3 porównań: wypycha największą na koniec (c), potem najmniejszą na początek (a)
    if a > b:
        a, b = b, a
    if b > c:
        b, c = c, b
    if a > b:
        a, b = b, a
    return [a, b, c], 3

def uporzadkuj_4(a, b, c, d):
    # UWAGA KONKURSOWA: minimalna liczba porównań w najgorszym przypadku dla 4 liczb to 5 (2^4 < 24 <= 2^5)
    if a > b:
        a, b = b, a   # Porównanie 1
    if c > d:
        c, d = d, c   # Porównanie 2
    if a > c:
        a, c = c, a   # Porównanie 3: a jest teraz globalnym minimum (b i d mogłyby stracić parę przy prostej zamianie)
    if b > d:
        b, d = d, b   # Porównanie 4: d jest teraz globalnym maksimum
    if b > c:
        b, c = c, b   # Porównanie 5: porządkujemy ostatnią parę środkową
    return [a, b, c, d], 5

# --- Uruchomienie programu przez użytkownika ---
liczby = [int(x) for x in input("Podaj 3 lub 4 liczby oddzielone spacją: ").split()]
if len(liczby) == 3:
    wynik, ile = uporzadkuj_3(liczby[0], liczby[1], liczby[2])
    print("Rosnąco:", ", ".join(str(x) for x in wynik))
    print(f"Liczba porównań (drzewo decyzyjne): {ile}")
elif len(liczby) == 4:
    wynik, ile = uporzadkuj_4(liczby[0], liczby[1], liczby[2], liczby[3])
    print("Rosnąco:", ", ".join(str(x) for x in wynik))
    print(f"Liczba porównań (optymalnie dla 4! = 24): {ile}")
else:
    print("Podaj dokładnie 3 lub 4 liczby całkowite.")`
    },
    {
      id: 'wydawanie-reszty',
      num: 16,
      cat: 'zachlanne',
      level: 'Rejon + Woj.',
      title: 'Programowanie zachłanne: wydawanie reszty',
      summary: 'Wydaje zadaną kwotę w polskich złotych jak najmniejszą liczbą banknotów i monet, biorąc zawsze największy możliwy nominał.',
      complexity: 'Złożoność O(liczba nominałów) · Wzór na konkursowe pytania o minimalną liczbę banknotów/monet.',
      whenToUse: 'Gdy zadanie dotyczy wydawania reszty w standardowym systemie monet (PLN: 500, 200, 100, 50, 20, 10, 5, 2, 1) najmniejszą liczbą sztuk.',
      pitfalls: [
        { title: 'Nieposortowane nominały', testCase: '[1, 2, 5, 10, ...] zamiast malejąco', why: 'Algorytm zachłanny zawsze musi zaczynać od największego nominału, inaczej wyda całą kwotę w jedynkach!' },
        { title: 'Niekanoniczny zestaw nominałów', testCase: 'nominały [4, 3, 1], kwota = 6', why: 'Zachłanny wybiera 4+1+1 (3 sztuki) zamiast optymalnego 3+3 (2 sztuki). Pełny kontrprzykład zobacz w #31.' },
        { title: 'Kwota równa 0', testCase: 'k = 0', why: 'Żaden nominał nie spełnia k >= nom, więc poprawny wynik to 0 banknotów i monet.' }
      ],
      dryRun: {
        title: 'Śledzenie wydawania kwoty 387 zł',
        note: 'Dla każdego nominału bierzemy maksymalną możliwą liczbę sztuk (//) i zostawiamy resztę (%).',
        headers: ['Nominał', 'kwota przed', 'ile = kwota // nom', 'kwota po = kwota % nom'],
        rows: [
          ['200 zł', '387', '1', '187'],
          ['100 zł', '187', '1', '87'],
          ['50 zł', '87', '1', '37'],
          ['20 zł', '37', '1', '17'],
          ['10 zł', '17', '1', '7'],
          ['5 zł, 2 zł', '7 -> 2 -> 0', '1 x 5 zł, 1 x 2 zł', '0 (łącznie: 7 szt.)']
        ]
      },
      steps: [
        'Wczytaj kwotę całkowitą k (w PLN). Jeśli k < 0, wypisz błąd i zakończ.',
        'Przygotuj listę polskich nominałów ułożoną ściśle malejąco: [500, 200, 100, 50, 20, 10, 5, 2, 1].',
        'Ustaw licznik sztuk = 0, pustą listę wynikową oraz indeks i = 0.',
        'Dopóki i < len(nominaly): sprawdź, czy pozostała kwota k >= nominaly[i].',
        'Jeśli tak: policz ile = k // nominaly[i], zmniejsz kwotę o resztę k = k % nominaly[i], dodaj ile do sztuk i zapisz nominał.',
        'Przejdź do kolejnego nominału (i += 1) i powtarzaj pętlę.',
        'Po przejściu wszystkich nominałów wypisz użyte banknoty/monety oraz łączną liczbę sztuk.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek algorytmu zachłannego wydawania reszty.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj kwotę k >= 0'], explain: 'Pobranie kwoty w złotych do rozmienienia.' },
          { id: 'c_bad', type: 'cond', col: 1, row: 2, text: ['k < 0 ?'], explain: 'Kwota do wydania nie może być ujemna.' },
          { id: 'io_err', type: 'io', col: 0, row: 2, text: ['Wypisz: kwota >= 0'], explain: 'Obsługa niepoprawnej kwoty ujemnej.' },
          { id: 'op_init', type: 'op', col: 1, row: 3, text: ['nom = [500..1]', 'sztuk = 0; i = 0'], explain: 'Lista nominałów musi być posortowana od największego do najmniejszego.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['i < len(nom) ?'], explain: 'Przeglądamy wszystkie kolejne nominały z listy.' },
          { id: 'io_out', type: 'io', col: 2, row: 4, text: ['Wypisz zestaw', 'i liczbę sztuk'], explain: 'Wyświetlenie dobranych nominałów oraz łącznej liczby sztuk.' },
          { id: 'c_fit', type: 'cond', col: 1, row: 5, text: ['k >= nom[i] ?'], explain: 'Sprawdzenie, czy aktualny nominał mieści się choć raz w pozostałej kwocie k.' },
          { id: 'op_take', type: 'op', col: 2, row: 5, text: ['ile = k // nom[i]', 'k %= nom[i]; dodaj'], explain: 'Wybieramy zachłannie tyle sztuk nominału, ile maksymalnie się zmieści, a k zmniejszamy o resztę.' },
          { id: 'op_inc', type: 'op', col: 1, row: 6, text: ['i += 1'], explain: 'Przejście do kolejnego, mniejszego nominału.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_bad', route: 'down' },
          { from: 'c_bad', to: 'io_err', route: 'left-to-box', label: 'TAK' },
          { from: 'c_bad', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'c_fit', route: 'down', label: 'TAK' },
          { from: 'c_fit', to: 'op_take', route: 'right-to-box', label: 'TAK' },
          { from: 'c_fit', to: 'op_inc', route: 'down', label: 'NIE' },
          { from: 'op_take', to: 'op_inc', route: 'down-to-right' },
          { from: 'op_inc', to: 'c_loop', route: 'loop-left' },
          { from: 'io_err', to: 'stop', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Podaj kwotę całkowitą w złotych (np. 387 zł).',
        'Zobacz, ile sztuk każdego nominału dobiera algorytm zachłanny.'
      ],
      inputs: [
        { label: 'Kwota do wydania w PLN (>= 0)', placeholder: 'np. 387', defaultValue: '387' }
      ],
      presets: [
        { label: 'Kwota 387 zł', values: ['387'] },
        { label: 'Kwota 99 zł', values: ['99'] },
        { label: 'Przypadek brzegowy: 0 zł', values: ['0'] }
      ],
      expectedSample: 'Łączna liczba banknotów i monet: 7',
      code: `def wydaj_reszte(kwota):
    # UWAGA KONKURSOWA: nominały muszą być malejąco; dla nietypowych zestawów jak [4, 3, 1] zachłanny zawodzi (#31)
    nominaly = [500, 200, 100, 50, 20, 10, 5, 2, 1]
    wynik = []
    lacznie_sztuk = 0

    for nom in nominaly:
        if kwota >= nom:
            ile = kwota // nom     # Ile sztuk tego nominału mieści się w reszcie
            kwota = kwota % nom    # Tyle zostaje jeszcze do wydania
            wynik.append((nom, ile))
            lacznie_sztuk += ile
    return wynik, lacznie_sztuk

# --- Uruchomienie programu przez użytkownika ---
k = int(input("Podaj kwotę do wydania (w PLN): "))
if k < 0:
    print("Kwota nie może być ujemna.")
else:
    zestaw, sztuk = wydaj_reszte(k)
    print(f"Wydanie {k} zł:")
    for nom, ile in zestaw:
        print(f" - {nom} zł x {ile}")
    print(f"Łączna liczba banknotów i monet: {sztuk}")`
    },
    {
      id: 'palindrom',
      num: 17,
      cat: 'teksty',
      level: 'Rejon',
      title: 'Czy palindrom w Pythonie',
      summary: 'Sprawdza metodą dwóch wskaźników (od początku i od końca), czy wyraz lub zdanie czytane wspak brzmi tak samo (po pominięciu spacji i wielkości liter).',
      complexity: 'Złożoność O(n) · Nie tworzy kopii całego tekstu i kończy pracę przy pierwszym niedopasowaniu.',
      whenToUse: 'Gdy zadanie każe sprawdzić, czy wyraz, zdanie lub liczba (zapisana jako napis) czytane od przodu i od tyłu brzmią tak samo.',
      pitfalls: [
        { title: 'Przedwczesny return True wewnątrz pętli!', testCase: '"KOREK" (K == K na brzegach, ale O != E)', why: 'Zwrócenie True po pierwszej zgodnej parze błędnie uzna "KOREK" za palindrom. True zwracamy dopiero PO zakończeniu całej pętli.' },
        { title: 'Wielkość liter i spacje w zdaniu', testCase: '"Kobyła ma mały bok"', why: 'Bez .lower() i pominięcia spacji znak "K" różni się od "k", a odstępy psują symetrię par.' },
        { title: 'Błąd indeksu prawy = len(s)', testCase: 'dowolny napis', why: 'Ostatni znak stoi pod indeksem len(s) - 1; użycie len(s) powoduje błąd IndexError.' }
      ],
      dryRun: {
        title: 'Śledzenie dwóch wskaźników dla "KAJAK" i "KOREK"',
        note: 'Sprawdzamy symetryczne pary dopóki lewy < prawy.',
        headers: ['Słowo', '(lewy, prawy)', 'Znaki', 'Decyzja'],
        rows: [
          ['KAJAK', '(0, 4)', 'K == K', 'przesuń na (1, 3)'],
          ['KAJAK', '(1, 3)', 'A == A', 'przesuń na (2, 2) -> STOP: JEST'],
          ['KOREK', '(0, 4)', 'K == K', 'przesuń na (1, 3)'],
          ['KOREK', '(1, 3)', 'O != E', 'return False -> NIE jest']
        ]
      },
      steps: [
        'Wczytaj wyraz lub zdanie tekst.',
        'Oczyść napis s: usuń spacje i zamień wielkie litery na małe (.lower()).',
        'Ustaw dwa wskaźniki: lewy = 0 (początek napisu) i prawy = len(s) - 1 (koniec napisu).',
        'Dopóki lewy < prawy: porównuj znaki s[lewy] i s[prawy].',
        'Jeśli s[lewy] != s[prawy], przerwij od razu i wypisz, że tekst NIE jest palindromem.',
        'W przeciwnym razie przesuń oba wskaźniki do środka (lewy += 1, prawy -= 1).',
        'Jeśli pętla przeszła do spotkania wskaźników bez różnic, wypisz, że tekst JEST palindromem.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sprawdzania palindromu metodą dwóch wskaźników.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj tekst'], explain: 'Pobranie słowa albo całego zdania.' },
          { id: 'op_clean', type: 'op', col: 1, row: 2, text: ['s = małe litery', 'bez spacji'], explain: 'Normalizacja napisu tak, aby wielkość liter i odstępy nie psuły porównania.' },
          { id: 'op_ptr', type: 'op', col: 1, row: 3, text: ['lewy = 0', 'prawy = len(s) - 1'], explain: 'Ustawienie dwóch wskaźników na przeciwnych końcach oczyszczonego tekstu.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['lewy < prawy ?'], explain: 'Dopóki wskaźniki nie spotkały się lub nie minęły w środku napisu.' },
          { id: 'io_yes', type: 'io', col: 2, row: 4, text: ['Wypisz: JEST', 'palindromem'], explain: 'Wszystkie symetryczne pary znaków były identyczne.' },
          { id: 'c_diff', type: 'cond', col: 1, row: 5, text: ['s[lewy] !=', 's[prawy] ?'], explain: 'Porównanie znaków stojących symetrycznie od początku i od końca.' },
          { id: 'io_no', type: 'io', col: 2, row: 5, text: ['Wypisz: NIE jest', 'palindromem'], explain: 'Wystarczy jedna różna para znaków, by natychmiast wykluczyć palindrom.' },
          { id: 'op_move', type: 'op', col: 1, row: 6, text: ['lewy += 1', 'prawy -= 1'], explain: 'Przesunięcie obu wskaźników o jedną pozycję ku środkowi.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_clean', route: 'down' },
          { from: 'op_clean', to: 'op_ptr', route: 'down' },
          { from: 'op_ptr', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_yes', route: 'right-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'c_diff', route: 'down', label: 'TAK' },
          { from: 'c_diff', to: 'io_no', route: 'right-to-box', label: 'TAK' },
          { from: 'c_diff', to: 'op_move', route: 'down', label: 'NIE' },
          { from: 'op_move', to: 'c_loop', route: 'loop-left' },
          { from: 'io_no', to: 'stop', route: 'down-merge-top' },
          { from: 'io_yes', to: 'stop', route: 'bypass-right-to-right' }
        ]
      },
      howToRun: [
        'Wpisz słowo albo całe zdanie (np. Kobyła ma mały bok).',
        'Zobacz wynik działania algorytmu dwóch wskaźników.'
      ],
      inputs: [
        { label: 'Słowo lub zdanie', placeholder: 'np. Kajak', defaultValue: 'Kobyła ma mały bok' }
      ],
      presets: [
        { label: 'Zdanie: Kobyła ma mały bok', values: ['Kobyła ma mały bok'] },
        { label: 'Nie-palindrom: KOREK', values: ['KOREK'] },
        { label: 'Słowo: Ala', values: ['Ala'] }
      ],
      expectedSample: 'JEST palindromem',
      code: `def czy_palindrom(tekst):
    # Zamieniamy wszystkie litery na małe i usuwamy spacje
    oczyszczony = ""
    for znak in tekst:
        if znak != " ":
            oczyszczony += znak.lower()

    # UWAGA KONKURSOWA: prawy startuje od len - 1, a return True stoi dopiero PO pętli while
    lewy = 0
    prawy = len(oczyszczony) - 1
    while lewy < prawy:
        if oczyszczony[lewy] != oczyszczony[prawy]:
            return False  # Pierwsza różna para wyklucza palindrom
        lewy += 1
        prawy -= 1
    return True

# --- Uruchomienie programu przez użytkownika ---
napis = input("Podaj wyraz lub zdanie: ")
if czy_palindrom(napis):
    print(f"Tekst '{napis}' JEST palindromem.")
else:
    print(f"Tekst '{napis}' NIE jest palindromem.")`
    },
    {
      id: 'anagramy',
      num: 18,
      cat: 'teksty',
      level: 'Rejon + Woj.',
      title: 'Czy anagramy w Pythonie',
      summary: 'Sprawdza z użyciem prostego zliczania liter w słowniku, czy oba napisy składają się z dokładnie tych samych znaków w innej kolejności.',
      complexity: 'Złożoność O(n) · Zliczanie wystąpień znaków bez konieczności sortowania.',
      whenToUse: 'Gdy trzeba sprawdzić, czy z liter jednego słowa/zdania da się ułożyć drugie przez samo przestawienie kolejności znaków.',
      pitfalls: [
        { title: 'Błędne użycie zbioru set()', testCase: '"aab" i "abb"', why: 'set("aab") == set("abb") daje True (oba mają {a, b}), ale to NIE są anagramy, bo liczba wystąpień liter jest różna!' },
        { title: 'Różne długości napisów po oczyszczeniu', testCase: '"tata" i "atata"', why: 'Dłuższy napis ma dodatkową literę "a", więc słowniki częstości różnią się wartością dla klucza "a".' },
        { title: 'Wielkie litery i spacje', testCase: '"Adam" i "da ma"', why: 'Trzeba ujednolicić litery przez .lower() i pominąć spacje przed zliczaniem.' }
      ],
      dryRun: {
        title: 'Porównanie słowników częstości dla "adam" i "dama"',
        note: 'Napisy są anagramami wtedy i tylko wtedy, gdy oba słowniki są identyczne.',
        headers: ['Napis', 'Zliczenie znaków (słownik)', 'Wynik porównania'],
        rows: [
          ['"adam"', '{"a": 2, "d": 1, "m": 1}', 'punkt odniesienia'],
          ['"dama"', '{"d": 1, "a": 2, "m": 1}', 'd1 == d2 -> SĄ anagramami'],
          ['"tata" vs "atata"', '{"t": 2, "a": 2} vs {"a": 3, "t": 2}', 'd1 != d2 -> NIE są']
        ]
      },
      steps: [
        'Wczytaj oba napisy a oraz b.',
        'Wywołaj funkcję policz_znaki(a), aby zliczyć wystąpienia każdej litery w słowniku d1 (pętla po znakach w małych literach z pominięciem spacji).',
        'Tak samo wywołaj funkcję policz_znaki(b), tworząc słownik częstości liter d2.',
        'Porównaj oba słowniki: czy d1 == d2 (te same klucze i identyczne liczby wystąpień).',
        'Jeśli są równe, wypisz, że napisy SĄ anagramami; w przeciwnym razie wypisz, że NIE są anagramami.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek badania anagramów metodą zliczania znaków.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj napisy a, b'], explain: 'Pobranie dwóch wyrazów lub fraz do porównania.' },
          { id: 'op_c1', type: 'op', col: 1, row: 2, text: ['d1 = policz_znaki(a)', '(małe, bez spacji)'], explain: 'Pętla przechodzi po znakach tekstu a, pomija spacje i zlicza każdą literę do słownika d1.' },
          { id: 'op_c2', type: 'op', col: 1, row: 3, text: ['d2 = policz_znaki(b)', '(małe, bez spacji)'], explain: 'Analogiczne zliczenie wszystkich niebędących spacją znaków napisu b do słownika d2.' },
          { id: 'c_eq', type: 'cond', col: 1, row: 4, text: ['d1 == d2 ?'], explain: 'Sprawdzenie, czy oba napisy mają identyczne zestawy liter o dokładnie takiej samej liczebności.' },
          { id: 'io_yes', type: 'io', col: 0, row: 5, text: ['Wypisz: SĄ', 'anagramami'], explain: 'Słowniki są identyczne, więc z liter jednego napisu da się ułożyć drugi.' },
          { id: 'io_no', type: 'io', col: 2, row: 5, text: ['Wypisz: NIE są', 'anagramami'], explain: 'Różnią się przynajmniej jedną literą lub liczbą jej wystąpień.' },
          { id: 'stop', type: 'oval', col: 1, row: 6, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_c1', route: 'down' },
          { from: 'op_c1', to: 'op_c2', route: 'down' },
          { from: 'op_c2', to: 'c_eq', route: 'down' },
          { from: 'c_eq', to: 'io_yes', route: 'left-down', label: 'TAK' },
          { from: 'c_eq', to: 'io_no', route: 'right-down', label: 'NIE' },
          { from: 'io_yes', to: 'stop', route: 'down-to-left' },
          { from: 'io_no', to: 'stop', route: 'down-to-right' }
        ]
      },
      howToRun: [
        'Wpisz pierwszy napis (np. adam) i drugi napis (np. dama).',
        'Program ignoruje spacje oraz wielkość liter.'
      ],
      inputs: [
        { label: 'Pierwszy wyraz/fraza', placeholder: 'np. adam', defaultValue: 'adam' },
        { label: 'Drugi wyraz/fraza', placeholder: 'np. dama', defaultValue: 'dama' }
      ],
      presets: [
        { label: 'Anagramy: adam / dama', values: ['adam', 'dama'] },
        { label: 'Fraza: krab / brak', values: ['krab', 'brak'] },
        { label: 'Nie są anagramami: tata / atata', values: ['tata', 'atata'] }
      ],
      expectedSample: 'SĄ anagramami',
      code: `def policz_znaki(tekst):
    # Zliczamy wystąpienia każdego znaku (pomijając spacje i wielkość liter)
    licznik = {}
    for znak in tekst.lower():
        if znak == " ":
            continue
        if znak in licznik:
            licznik[znak] += 1
        else:
            licznik[znak] = 1
    return licznik

def czy_anagramy(s1, s2):
    # UWAGA KONKURSOWA: porównujemy pełne słowniki zliczeń, nigdy zbiory set() (ignorują powtórzenia!)
    return policz_znaki(s1) == policz_znaki(s2)

# --- Uruchomienie programu przez użytkownika ---
a = input("Podaj pierwszy napis: ")
b = input("Podaj drugi napis: ")
if czy_anagramy(a, b):
    print(f"'{a}' i '{b}' SĄ anagramami.")
else:
    print(f"'{a}' i '{b}' NIE są anagramami.")`
    },
    {
      id: 'szyfr-cezara',
      num: 19,
      cat: 'teksty',
      level: 'Rejon + Woj.',
      title: 'Szyfr Cezara w Pythonie',
      summary: 'Przesuwa każdą literę alfabetu łacińskiego A-Z (oraz a-z) o podany klucz z zawijaniem przez modulo 26 (klucz ujemny służy do odszyfrowania).',
      complexity: 'Złożoność O(n) · Wykorzystuje kody ASCII ord() i chr() oraz modulo 26.',
      whenToUse: 'Gdy zadanie każe zaszyfrować lub odszyfrować napis stałym przesunięciem liter w alfabecie łacińskim A-Z (klucz dodatni lub ujemny).',
      pitfalls: [
        { title: 'Wyjście poza literę Z lub A', testCase: '"XYZ" z kluczem +3', why: 'Bez % 26 wzór chr(ord("X") + 3) wypisze "[", "\\" i "]" zamiast zawinąć się na "ABC"!' },
        { title: 'Duży lub ujemny klucz bez klucz % 26', testCase: 'klucz = 29 albo klucz = -3', why: 'Przesunięcie o 29 jest równoważne +3 (29 % 26 = 3). Redukcja przed pętlą obsługuje też deszyfrowanie ujemnym kluczem.' },
        { title: 'Przesuwanie spacji, cyfr i polskich znaków', testCase: '"ALA MA 2 KOTY"', why: 'Zaszyfrowanie spacji lub cyfry daje dziwne znaki ASCII; znaki spoza A-Z i a-z przepisujemy bez zmiany.' }
      ],
      dryRun: {
        title: 'Śledzenie szyfru Cezara dla "XYZ" z kluczem k = 3',
        note: 'Baza ord("A") = 65; każdą literę sprowadzamy do 0..25, dodajemy 3, bierzemy % 26 i wracamy przez + 65.',
        headers: ['Znak', 'ord - 65', '+ 3', '% 26', '+ 65 (chr)'],
        rows: [
          ['X', '23', '26', '0', '65 -> A'],
          ['Y', '24', '27', '1', '66 -> B'],
          ['Z', '25', '28', '2', '67 -> C']
        ]
      },
      steps: [
        'Wczytaj tekst do przekształcenia oraz całkowity klucz przesunięcia (dodatni szyfruje, ujemny deszyfruje).',
        'Zredukuj klucz do zakresu 0..25: p = klucz % 26, ustaw wynik = "" oraz indeks i = 0.',
        'Dopóki i < len(tekst): weź bieżący znak z = tekst[i].',
        'Jeśli z jest wielką literą ("A" <= z <= "Z"), przesuń jej kod od ord("A") o p modulo 26 i zamień przez chr().',
        'Jeśli z jest małą literą ("a" <= z <= "z"), wykonaj to samo względem bazy ord("a").',
        'Inne znaki (spacje, cyfry, znaki interpunkcyjne) dopisz bez zmian, a następnie zwiększ i o 1.',
        'Po przejściu całego napisu wypisz zaszyfrowany lub odszyfrowany wynik.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek szyfrowania lub deszyfrowania szyfrem Cezara.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj tekst, klucz'], explain: 'Pobranie tekstu oraz klucza przesunięcia (np. +3 lub -3).' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['p = klucz % 26', 'wynik = ""; i = 0'], explain: 'Redukcja dowolnego klucza (także ujemnego lub > 26) do przedziału 0..25.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 3, text: ['i < len(tekst) ?'], explain: 'Przetwarzamy napis znak po znaku od początku do końca.' },
          { id: 'io_out', type: 'io', col: 2, row: 3, text: ['Wypisz wynik'], explain: 'Wyświetlenie zaszyfrowanego albo odszyfrowanego napisu.' },
          { id: 'c_up', type: 'cond', col: 1, row: 4, text: ['"A" <= z <= "Z" ?'], explain: 'Sprawdzenie, czy znak z = tekst[i] jest wielką literą alfabetu łacińskiego.' },
          { id: 'op_up', type: 'op', col: 2, row: 4, text: ['b = ord("A")', 'przesuń znak o p mod 26'], explain: 'Przesunięcie wielkiej litery z zawijaniem po literze Z na początek alfabetu A.' },
          { id: 'c_low', type: 'cond', col: 1, row: 5, text: ['"a" <= z <= "z" ?'], explain: 'Sprawdzenie, czy znak jest małą literą a..z.' },
          { id: 'op_low', type: 'op', col: 2, row: 5, text: ['b = ord("a")', 'przesuń znak o p mod 26'], explain: 'Przesunięcie małej litery z zawijaniem po literze z.' },
          { id: 'op_oth', type: 'op', col: 0, row: 5, text: ['wynik += z'], explain: 'Spacje, cyfry i znaki przestankowe przepisujemy bez zmian.' },
          { id: 'op_inc', type: 'op', col: 1, row: 6, text: ['i += 1'], explain: 'Przejście do kolejnego znaku tekstu.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_out', route: 'right-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'c_up', route: 'down', label: 'TAK' },
          { from: 'c_up', to: 'op_up', route: 'right-to-box', label: 'TAK' },
          { from: 'c_up', to: 'c_low', route: 'down', label: 'NIE' },
          { from: 'c_low', to: 'op_low', route: 'right-to-box', label: 'TAK' },
          { from: 'c_low', to: 'op_oth', route: 'left-to-box', label: 'NIE' },
          { from: 'op_up', to: 'op_inc', route: 'outer-right-to-right' },
          { from: 'op_low', to: 'op_inc', route: 'down-join-right' },
          { from: 'op_oth', to: 'op_inc', route: 'down-to-left' },
          { from: 'op_inc', to: 'c_loop', route: 'loop-bottom-left' },
          { from: 'io_out', to: 'stop', route: 'bypass-right-to-right', lane: 1 }
        ]
      },
      howToRun: [
        'Wpisz tekst do zaszyfrowania (alfabet angielski A-Z, spacje i cyfry zostaną bez zmian).',
        'Podaj klucz całkowity (dodatni szyfruje w prawo, np. 3, a ujemny deszyfruje, np. -3).'
      ],
      inputs: [
        { label: 'Tekst jawny lub szyfrogram', placeholder: 'np. KONKURS XYZ', defaultValue: 'KONKURS XYZ' },
        { label: 'Klucz przesunięcia (np. 3 lub -3)', placeholder: 'np. 3', defaultValue: '3' }
      ],
      presets: [
        { label: 'Szyfruj +3: KONKURS XYZ', values: ['KONKURS XYZ', '3'] },
        { label: 'Odszyfruj -3: NRQNXUV ABC', values: ['NRQNXUV ABC', '-3'] },
        { label: 'Duży klucz +29 (= +3)', values: ['ABC', '29'] }
      ],
      expectedSample: 'NRQNXUV ABC',
      code: `def szyfr_cezara(tekst, klucz):
    wynik = ""
    # UWAGA KONKURSOWA: % 26 redukuje klucze > 26 (np. 29 -> 3) i ujemne (-3 -> 23) do zakresu 0..25
    przesuniecie = klucz % 26
    for znak in tekst:
        if "A" <= znak <= "Z":
            baza = ord("A")
            nowy_kod = (ord(znak) - baza + przesuniecie) % 26 + baza
            wynik += chr(nowy_kod)
        elif "a" <= znak <= "z":
            baza = ord("a")
            nowy_kod = (ord(znak) - baza + przesuniecie) % 26 + baza
            wynik += chr(nowy_kod)
        else:
            # Spacje, cyfry i znaki interpunkcyjne przepisujemy bez zmiany
            wynik += znak
    return wynik

# --- Uruchomienie programu przez użytkownika ---
napis = input("Podaj tekst: ")
klucz = int(input("Podaj klucz przesunięcia (np. 3 do szyfrowania, -3 do odszyfrowania): "))
print(f"Wynik: {szyfr_cezara(napis, klucz)}")`
    },
    {
      id: 'min-max-podium',
      num: 20,
      cat: 'tablice',
      level: 'Rejon',
      title: 'Szukanie min/max, jednoczesne min/max i podium (2. największa)',
      summary: 'Wyznacza minimum i maksimum w parach (ok. 1.5*n porównań zamiast 2*n) oraz drugą największą wartość (podium) z poprawną obsługą duplikatów i liczb ujemnych.',
      complexity: 'Złożoność O(n) · Jednoczesne min/max oszczędza 25% porównań względem dwóch osobnych pętli.',
      whenToUse: 'Gdy arkusz pyta o najmniejszą i największą wartość, liczbę porównań lub drugie miejsce na liście wyników (gdzie lider może pojawić się kilka razy).',
      steps: [
        'Wczytaj niepustą listę liczb całkowitych tab.',
        'Ustaw początek dla jednoczesnego min/max: jeśli len(tab) jest nieparzyste, mini = maks = tab[0] i start i = 1; inaczej porównaj pierwszą parę (i = 2).',
        'Przetwarzaj kolejne pary (tab[i], tab[i+1]): najpierw wyznacz mniejszą i większą w parze (1 porównanie), potem zaktualizuj mini i maks (2 porównania).',
        'Dla podium (druga największa) zainicjuj naj1 = tab[0] oraz naj2 = None.',
        'Dla kolejnych elementów x: jeśli x > naj1, przesuń naj2 = naj1 i naj1 = x; w przeciwnym razie jeśli x < naj1 oraz (naj2 is None lub x > naj2), ustaw naj2 = x.',
        'Wypisz mini, maks, liczbę porównań oraz drugą największą (albo komunikat o jej braku, gdy wszystkie są równe).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek wyznaczania min/max parami oraz podium.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie niepustej listy liczb całkowitych.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['Ustal mini, maks z tab[0]', 'naj1 = tab[0]; naj2 = None'], explain: 'UWAGA KONKURSOWA: nigdy nie inicjujemy mini/maks zerem, bo przy samych ujemnych wynik byłby błędny.' },
          { id: 'op_pairs', type: 'op', col: 1, row: 3, text: ['Szukaj min/max parami:', 'porównaj pary (~1.5n)'], explain: 'Porównywanie parami robi 3 porównania na każde 2 elementy zamiast 4.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 4, text: ['Następny x w tab ?'], explain: 'Przeglądanie listy w poszukiwaniu lidera naj1 i drugiego miejsca naj2.' },
          { id: 'io_out', type: 'io', col: 0, row: 4, text: ['Wypisz mini, maks', 'i podium (naj1, naj2)'], explain: 'Wyświetlenie skrajnych wartości, kosztu porównań i wicelidera.' },
          { id: 'c_gt', type: 'cond', col: 1, row: 5, text: ['x > naj1 ?'], explain: 'Czy bieżący element bije dotychczasowego rekordzistę?' },
          { id: 'op_shift', type: 'op', col: 2, row: 5, text: ['naj2 = naj1', 'naj1 = x'], explain: 'Dotychczasowy lider spada na 2. miejsce, a x staje się pierwszym.' },
          { id: 'c_lt', type: 'cond', col: 1, row: 6, text: ['x < naj1 i', 'x > naj2 (lub None)?'], explain: 'Warunek x < naj1 odrzuca powtórzonych liderów (np. drugie 9 w [9, 9, 5]).' },
          { id: 'op_n2', type: 'op', col: 2, row: 6, text: ['naj2 = x'], explain: 'Nowy kandydat na 2. miejsce na podium.' },
          { id: 'op_next', type: 'op', col: 1, row: 7, text: ['Przejdź do kolejnego x'], explain: 'Kontynuacja pętli po tablicy.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'op_pairs', route: 'down' },
          { from: 'op_pairs', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_out', route: 'left-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'c_gt', route: 'down', label: 'TAK' },
          { from: 'c_gt', to: 'op_shift', route: 'right-to-box', label: 'TAK' },
          { from: 'c_gt', to: 'c_lt', route: 'down', label: 'NIE' },
          { from: 'c_lt', to: 'op_n2', route: 'right-to-box', label: 'TAK' },
          { from: 'c_lt', to: 'op_next', route: 'down', label: 'NIE' },
          { from: 'op_shift', to: 'op_next', route: 'outer-right-to-right' },
          { from: 'op_n2', to: 'op_next', route: 'down-join-right' },
          { from: 'op_next', to: 'c_loop', route: 'loop-left' },
          { from: 'io_out', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Start od zera przy liczbach ujemnych', testCase: '[-10, -3, -7, -20]', why: 'Gdy ustawisz maks = 0, program zwróci 0 zamiast -3, choć 0 w ogóle nie ma na liście!' },
        { title: 'Duplikat maksimum na podium', testCase: '[9, 9, 5, 2]', why: 'Gdy zamiast ostrej nierówności x < naj1 użyjesz x <= naj1, drugie 9 nadpisze naj2 i podium pokaże (9, 9) zamiast (9, 5).' },
        { title: 'Brak drugiej unikalnej wartości', testCase: '[7, 7, 7]', why: 'Gdy wszystkie elementy są równe, naj2 pozostaje None i program powinien to uczciwie zgłosić.' }
      ],
      dryRun: {
        title: 'Śledzenie podium na liście [-5, 9, 9, 5, -2]',
        note: 'Sprawdź, dlaczego drugie 9 nie nadpisuje zmiennej naj2.',
        headers: ['Element x', 'Warunek', 'naj1 (1. miejsce)', 'naj2 (2. miejsce)'],
        rows: [
          ['-5 (start)', 'inicjalizacja tab[0]', '-5', 'None'],
          ['9', '9 > -5 (TAK)', '9', '-5'],
          ['9', '9 < 9 (FAŁSZ)', '9 (bez zmian)', '-5 (pominięte!)'],
          ['5', '5 < 9 i 5 > -5', '9', '5'],
          ['-2', '-2 < 9 i -2 > 5 (FAŁSZ)', '9', '5 (wynik)']
        ]
      },
      howToRun: [
        'Wpisz co najmniej jedną liczbę całkowitą oddzieloną spacją (np. -5 9 9 5 -2).',
        'Sprawdź liczbę porównań w metodzie par oraz wynik podium dla duplikatów i liczb ujemnych.'
      ],
      inputs: [
        { label: 'Liczby po spacji', placeholder: 'np. -5 9 9 5 -2', defaultValue: '-5 9 9 5 -2' }
      ],
      presets: [
        { label: 'Z duplikatem maksa (-5 9 9 5 -2)', values: ['-5 9 9 5 -2'] },
        { label: 'Same ujemne (-10 -3 -7 -3 -20)', values: ['-10 -3 -7 -3 -20'] },
        { label: 'Wszystkie równe (7 7 7)', values: ['7 7 7'] }
      ],
      expectedSample: 'Druga największa: 5',
      code: `def min_max_parami(tab):
    n = len(tab)
    porownania = 0
    # UWAGA KONKURSOWA: inicjalizujemy elementami tablicy (nigdy 0!), by działało dla ujemnych
    if n % 2 == 1:
        mini = tab[0]
        maks = tab[0]
        i = 1
    else:
        porownania += 1
        if tab[0] < tab[1]:
            mini, maks = tab[0], tab[1]
        else:
            mini, maks = tab[1], tab[0]
        i = 2

    while i + 1 < n:
        porownania += 1
        if tab[i] < tab[i + 1]:
            mniejszy, wiekszy = tab[i], tab[i + 1]
        else:
            mniejszy, wiekszy = tab[i + 1], tab[i]
        porownania += 2
        if mniejszy < mini:
            mini = mniejszy
        if wiekszy > maks:
            maks = wiekszy
        i += 2
    return mini, maks, porownania

def podium_druga_najwieksza(tab):
    # UWAGA KONKURSOWA: naj2 startuje jako None, żeby obsłużyć dowolne liczby ujemne i brak 2. wartości
    naj1 = tab[0]
    naj2 = None
    for x in tab[1:]:
        if x > naj1:
            naj2 = naj1
            naj1 = x
        elif x < naj1 and (naj2 is None or x > naj2):
            # Ostra nierówność x < naj1 pomija duplikaty lidera (np. [9, 9, 5] -> 5)
            naj2 = x
    return naj1, naj2

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    mn, mx, por = min_max_parami(dane)
    p1, p2 = podium_druga_najwieksza(dane)
    print(f"Minimum = {mn}, Maksimum = {mx} (porównań parami: {por})")
    if p2 is None:
        print(f"Największa: {p1}, Druga największa: brak (wszystkie wartości równe)")
    else:
        print(f"Największa: {p1}, Druga największa: {p2}")`
    },
    {
      id: 'mediana-dominanta',
      num: 21,
      cat: 'tablice',
      level: 'Rejon',
      title: 'Mediana i dominanta (moda) w ciągu liczb',
      summary: 'Wyznacza wartość środkową (medianę) po uprzednim posortowaniu ciągu oraz najczęstszą wartość (dominantę) ze słownika częstości z obsługą remisów.',
      complexity: 'Złożoność O(n log n) przez sortowanie (lub O(n^2) przy ręcznym sortowaniu) oraz O(n) dla dominanty.',
      whenToUse: 'Gdy zadanie dotyczy analizy wyników testu, ocen lub pomiarów: wartość środkowa (mediana) i wartość występująca najczęściej (dominanta/moda).',
      steps: [
        'Wczytaj niepusty ciąg liczb całkowitych tab.',
        'Utwórz posortowaną kopię ciągu s = sorted(tab) (mediana wymaga porządku rosnącego!).',
        'Sprawdź parzystość długości n = len(s): dla nieparzystego n mediana to s[n // 2], a dla parzystego średnia dwóch środkowych (s[n // 2 - 1] + s[n // 2]) / 2.',
        'Zlicz wystąpienia każdej liczby w słowniku częstości licznik.',
        'Znajdź największą częstość maks_cz = max(licznik.values()).',
        'Jeśli maks_cz == 1 (gdy n > 1), każda liczba wystąpiła raz (brak dominanty); inaczej wypisz wszystkie liczby o częstości równej maks_cz.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek obliczania mediany i dominanty.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie ciągu liczb całkowitych.' },
          { id: 'op_sort', type: 'op', col: 1, row: 2, text: ['Posortuj kopię s', 'n = len(s)'], explain: 'UWAGA KONKURSOWA: mediany nie wolno brać z nieposortowanej tablicy.' },
          { id: 'c_odd', type: 'cond', col: 1, row: 3, text: ['n % 2 == 1 ?'], explain: 'Dla parzystej liczby elementów nie ma jednego środka - bierzemy średnią z dwóch środkowych.' },
          { id: 'op_m1', type: 'op', col: 0, row: 3, text: ['med = s[n // 2]'], explain: 'Indeks n // 2 (np. dla 5 elementów indeks 2) wskazuje dokładny środek.' },
          { id: 'op_m2', type: 'op', col: 2, row: 3, text: ['med = (s[n//2 - 1]', '+ s[n//2]) / 2'], explain: 'Dla n = 6 bierzemy elementy o indeksach 2 i 3 i dzielimy przez 2.' },
          { id: 'op_freq', type: 'op', col: 1, row: 4, text: ['Zlicz częstości w słowniku', 'maks_cz = max częstości'], explain: 'Każda liczba staje się kluczem słownika, a wartością jest liczba jej powtórzeń.' },
          { id: 'op_mode', type: 'op', col: 1, row: 5, text: ['Zbierz wartości o częstości', '== maks_cz (remisy!)'], explain: 'Gdy kilka wartości ma tyle samo wystąpień (> 1), zbiór ma wiele dominant.' },
          { id: 'io_out', type: 'io', col: 1, row: 6, text: ['Wypisz medianę', 'oraz dominantę / brak'], explain: 'Wyświetlenie wyników statystycznych.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_sort', route: 'down' },
          { from: 'op_sort', to: 'c_odd', route: 'down' },
          { from: 'c_odd', to: 'op_m1', route: 'left-to-box', label: 'TAK' },
          { from: 'c_odd', to: 'op_m2', route: 'right-to-box', label: 'NIE' },
          { from: 'op_m1', to: 'op_freq', route: 'down-to-left' },
          { from: 'op_m2', to: 'op_freq', route: 'down-to-right' },
          { from: 'op_freq', to: 'op_mode', route: 'down' },
          { from: 'op_mode', to: 'io_out', route: 'down' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      pitfalls: [
        { title: 'Mediana z nieposortowanej listy', testCase: '[10, 2, 100]', why: 'Środkowy element przed sortowaniem to 2, ale po posortowaniu [2, 10, 100] prawdziwa mediana to 10!' },
        { title: 'Dzielenie // zamiast / przy parzystym n', testCase: '[2, 2, 4, 9]', why: 'Środek to (2 + 4) / 2 = 3.0; dla [2, 3] byłoby 2.5, a operator // obciąłby część dziesiętną.' },
        { title: 'Remisy w dominancie lub brak powtórzeń', testCase: '[5, 1, 5, 3, 1] oraz [10, 20, 30]', why: 'Przy remisie są dwie dominanty (1 i 5), a gdy każda wartość pojawia się raz, sztywny napis jednej mody wprowadza w błąd.' }
      ],
      dryRun: {
        title: 'Śledzenie dla ciągu [4, 2, 7, 2, 9, 2]',
        note: 'Długość n = 6 jest parzysta, więc bierzemy średnią z indeksów 2 i 3.',
        headers: ['Etap', 'Dane / słownik', 'Obliczenie', 'Wynik'],
        rows: [
          ['1. Sortowanie', '[2, 2, 2, 4, 7, 9]', 'n = 6 (parzyste)', 'indeksy 2 i 3: 2, 4'],
          ['2. Mediana', 's[2] = 2, s[3] = 4', '(2 + 4) / 2', 'Mediana = 3.0'],
          ['3. Słownik częstości', '{4:1, 2:3, 7:1, 9:1}', 'maks_cz = 3', 'Dominanta: [2]']
        ]
      },
      howToRun: [
        'Wpisz ciąg liczb całkowitych rozdzielonych spacjami (np. 4 2 7 2 9 2).',
        'Sprawdź wynik zarówno dla liczby parzystej, jak i nieparzystej oraz remisów mody.'
      ],
      inputs: [
        { label: 'Ciąg liczb po spacji', placeholder: 'np. 4 2 7 2 9 2', defaultValue: '4 2 7 2 9 2' }
      ],
      presets: [
        { label: 'Parzysta i jedna moda (4 2 7 2 9 2)', values: ['4 2 7 2 9 2'] },
        { label: 'Nieparzysta z remisem (5 1 5 3 1)', values: ['5 1 5 3 1'] },
        { label: 'Brak powtórzeń (10 20 30 40)', values: ['10 20 30 40'] }
      ],
      expectedSample: 'Mediana = 3.0',
      code: `def wyznacz_mediane(tab):
    # UWAGA KONKURSOWA: przed wyliczeniem mediany zawsze sortujemy dane rosnąco
    s = sorted(tab)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    # UWAGA KONKURSOWA: dla parzystego n dzielimy przez 2 (nie // 2!), bo mediana może być ułamkiem .5
    return (s[n // 2 - 1] + s[n // 2]) / 2

def wyznacz_dominante(tab):
    licznik = {}
    for x in tab:
        licznik[x] = licznik[x] + 1 if x in licznik else 1
    maks_cz = max(licznik.values())
    if maks_cz == 1 and len(tab) > 1:
        return [], 1
    # Zbieramy wszystkie wartości o największej liczbie wystąpień (obsługa remisów)
    mody = sorted(klucz for klucz, ile in licznik.items() if ile == maks_cz)
    return mody, maks_cz

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    med = wyznacz_mediane(dane)
    mody, ile = wyznacz_dominante(dane)
    print(f"Posortowane: {sorted(dane)}")
    print(f"Mediana = {med}")
    if not mody:
        print("Dominanta: brak (każda liczba wystąpiła dokładnie raz)")
    else:
        print(f"Dominanta = {mody} (liczba wystąpień: {ile})")`
    },
    {
      id: 'sortowanie-babelkowe',
      num: 22,
      cat: 'tablice',
      level: 'Rejon',
      title: 'Sortowanie bąbelkowe (Bubble Sort z flagą przerwania)',
      summary: 'Porównuje i zamienia sąsiednie elementy, wypychając w każdym przebiegu największy element na koniec; dzięki fladze zamiany przerywa pracę, gdy lista jest już posortowana.',
      complexity: 'Złożoność O(n^2) pesymistycznie i O(n) dla danych już posortowanych (dzięki fladze przerwania).',
      whenToUse: 'Gdy zadanie na etapie rejonowym prosi o podanie kolejności elementów po 1 lub 2 przebiegach sortowania albo o policzenie wykonanych zamian sąsiadów.',
      steps: [
        'Wczytaj listę liczb tab i ustal jej długość n = len(tab).',
        'Uruchom pętlę zewnętrzną i od 0 do n - 2 (maksymalnie n - 1 przebiegów).',
        'Na starcie każdego przebiegu ustaw flagę byla_zamiana = False.',
        'W pętli wewnętrznej j od 0 do n - 2 - i porównuj sąsiadów tab[j] oraz tab[j + 1].',
        'Jeśli tab[j] > tab[j + 1], zamień je miejscami i ustaw byla_zamiana = True.',
        'Po każdym przebiegu wypisz stan listy; jeśli byla_zamiana == False, przerwij pętlę od razu.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sortowania bąbelkowego z flagą wcześniejszego przerwania.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie ciągu liczb do posortowania rosnąco.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['n = len(tab); i = 0'], explain: 'Ustawienie licznika przebiegów i.' },
          { id: 'c_outer', type: 'cond', col: 1, row: 3, text: ['i < n - 1 ?'], explain: 'Po n - 1 przebiegach każdy element jest już na właściwym miejscu.' },
          { id: 'op_flag', type: 'op', col: 1, row: 4, text: ['byla_zamiana = False', 'j = 0'], explain: 'Zakładamy, że tablica jest już gotowa; pierwsza zamiana przestawi flagę na True.' },
          { id: 'c_inner', type: 'cond', col: 1, row: 5, text: ['j < n - 1 - i ?'], explain: 'UWAGA KONKURSOWA: ostatnie i elementów są już posortowane, więc nie sprawdzamy ich ponownie.' },
          { id: 'c_cmp', type: 'cond', col: 1, row: 6, text: ['tab[j] > tab[j+1] ?'], explain: 'Porównanie dwóch sąsiednich elementów (ostra nierówność zachowuje stabilność!).' },
          { id: 'op_swap', type: 'op', col: 2, row: 6, text: ['Zamień tab[j], tab[j+1]', 'byla_zamiana = True'], explain: 'Większy element przesuwa się w prawo jak bąbelek w górę.' },
          { id: 'op_incj', type: 'op', col: 1, row: 7, text: ['j += 1'], explain: 'Przejście do kolejnej pary sąsiadów.' },
          { id: 'c_done', type: 'cond', col: 1, row: 8, text: ['byla_zamiana', '== False ?'], explain: 'Jeśli w całym przebiegu nie było żadnej zamiany, lista jest już w pełni posortowana.' },
          { id: 'op_inci', type: 'op', col: 2, row: 8, text: ['i += 1'], explain: 'Rozpoczęcie kolejnego przebiegu.' },
          { id: 'io_out', type: 'io', col: 0, row: 8, text: ['Wypisz posortowaną', 'i liczbę zamian'], explain: 'Wyświetlenie gotowej tablicy oraz statystyk.' },
          { id: 'stop', type: 'oval', col: 1, row: 9, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_outer', route: 'down' },
          { from: 'c_outer', to: 'io_out', route: 'outer-left-to-left', label: 'NIE' },
          { from: 'c_outer', to: 'op_flag', route: 'down', label: 'TAK' },
          { from: 'op_flag', to: 'c_inner', route: 'down' },
          { from: 'c_inner', to: 'c_cmp', route: 'down', label: 'TAK' },
          { from: 'c_cmp', to: 'op_swap', route: 'right-to-box', label: 'TAK' },
          { from: 'c_cmp', to: 'op_incj', route: 'down', label: 'NIE' },
          { from: 'op_swap', to: 'op_incj', route: 'down-to-right' },
          { from: 'op_incj', to: 'c_inner', route: 'loop-left' },
          { from: 'c_inner', to: 'c_done', route: 'bypass-right-to-top', label: 'NIE' },
          { from: 'c_done', to: 'io_out', route: 'left-to-box', label: 'TAK' },
          { from: 'c_done', to: 'op_inci', route: 'right-to-box', label: 'NIE' },
          { from: 'op_inci', to: 'c_outer', route: 'loop-right', lane: 1 },
          { from: 'io_out', to: 'stop', route: 'down-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Wyjście poza zakres tablicy IndexError', testCase: 'range(n - i) zamiast range(n - 1 - i)', why: 'Kiedy j osiągnie ostatni indeks n - 1, odwołanie do tab[j + 1] wykracza poza tablicę i wywołuje błąd.' },
        { title: 'Brak flagi przerwania przy posortowanych danych', testCase: '[1, 2, 3, 4, 5]', why: 'Bez flagi byla_zamiana program mimo braku zamian wykonuje dalej wszystkie puste przebiegi O(n^2) zamiast O(n).' },
        { title: 'Znak >= zamiast > przy zamianie', testCase: '[3, 3, 1]', why: 'Zamiana równych elementów jest zbędna, zwiększa licznik zamian i niszczy stabilność sortowania.' }
      ],
      dryRun: {
        title: 'Śledzenie kolejnych przebiegów na liście [5, 1, 4, 2, 8]',
        note: 'W każdym pełnym przebiegu największy nieuporządkowany element dociera na swoje końcowe miejsce.',
        headers: ['Przebieg', 'Stan po przebiegu', 'Zamiany w przebiegu', 'byla_zamiana'],
        rows: [
          ['Start', '[5, 1, 4, 2, 8]', '-', '-'],
          ['1', '[1, 4, 2, 5, 8]', '3 (5<->1, 5<->4, 5<->2)', 'True'],
          ['2', '[1, 2, 4, 5, 8]', '1 (4<->2)', 'True'],
          ['3', '[1, 2, 4, 5, 8]', '0 (sprawdza i przerywa!)', 'False -> STOP']
        ]
      },
      howToRun: [
        'Wpisz ciąg liczb całkowitych po spacji (np. 5 1 4 2 8).',
        'Obserwuj stan tablicy po każdym przebiegu i zadziałanie flagi przerwania na posortowanym zestawie.'
      ],
      inputs: [
        { label: 'Liczby do posortowania (po spacji)', placeholder: 'np. 5 1 4 2 8', defaultValue: '5 1 4 2 8' }
      ],
      presets: [
        { label: 'Klasyczne (5 1 4 2 8)', values: ['5 1 4 2 8'] },
        { label: 'Już posortowane - 1 przebieg (1 2 3 4 5)', values: ['1 2 3 4 5'] },
        { label: 'Odwrotne - maks. zamian (5 4 3 2 1)', values: ['5 4 3 2 1'] }
      ],
      expectedSample: '[1, 2, 4, 5, 8]',
      code: `def sortowanie_babelkowe(tab):
    a = list(tab)
    n = len(a)
    porownania = 0
    zamiany = 0
    for i in range(n - 1):
        byla_zamiana = False
        # UWAGA KONKURSOWA: górna granica to n - 1 - i (nie n!), żeby a[j + 1] nie wyszło poza listę
        for j in range(n - 1 - i):
            porownania += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                zamiany += 1
                byla_zamiana = True
        print(f"Po przebiegu {i + 1}: {a}")
        if not byla_zamiana:
            # UWAGA KONKURSOWA: brak zamian oznacza posortowaną listę - przerywamy wcześniej
            break
    return a, porownania, zamiany

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    wynik, por, zam = sortowanie_babelkowe(dane)
    print(f"Posortowane: {wynik} (porównań: {por}, zamian: {zam})")`
    },
    {
      id: 'sortowanie-wybor',
      num: 23,
      cat: 'tablice',
      level: 'Rejon',
      title: 'Sortowanie przez wybór (Selection Sort ze śledzeniem)',
      summary: 'W każdym kroku znajduje indeks najmniejszego elementu w nieposortowanej części tablicy i zamienia go raz z elementem na bieżącej pozycji.',
      complexity: 'Złożoność O(n^2) porównań, ale maksymalnie n - 1 zamian w pamięci (najmniej zapisów wśród prostych sortowań).',
      whenToUse: 'Bardzo częste pytanie na arkuszach (m.in. WOM Rybnik zad. 30 i 34): śledzenie stanu tablicy po k krokach lub debugowanie pętli szukającej minimum.',
      steps: [
        'Wczytaj listę liczb tab i ustal jej długość n = len(tab).',
        'Dla kolejnej pozycji docelowej i od 0 do n - 2 załóż, że minimum stoi na i: idx_min = i.',
        'Przeglądaj pozostałe elementy j od i + 1 do n - 1.',
        'Jeśli tab[j] < tab[idx_min], zapamiętaj nowy indeks idx_min = j (bez zamieniania elementów w środku pętli!).',
        'Po zakończeniu wewnętrznej pętli, jeśli idx_min != i, zamień tab[i] z tab[idx_min] miejscami i wypisz stan tablicy.',
        'Po wszystkich przebiegach wypisz gotową tablicę, liczbę porównań i zamian.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sortowania przez wybór (Selection Sort).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie ciągu liczb całkowitych.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['n = len(tab); i = 0'], explain: 'Pozycja i wyznacza granicę między posortowanym przodem a resztą tablicy.' },
          { id: 'c_outer', type: 'cond', col: 1, row: 3, text: ['i < n - 1 ?'], explain: 'Gdy zostanie jeden ostatni element, stoi już na swoim miejscu.' },
          { id: 'op_min', type: 'op', col: 1, row: 4, text: ['idx_min = i', 'j = i + 1'], explain: 'Szukamy INDEKSU minimum, a nie samej wartości, by móc wykonać zamianę po pętli.' },
          { id: 'c_inner', type: 'cond', col: 1, row: 5, text: ['j < n ?'], explain: 'Sprawdzamy wszystkie elementy na prawo od pozycji i.' },
          { id: 'c_lt', type: 'cond', col: 1, row: 6, text: ['tab[j] < tab[idx_min] ?'], explain: 'Czy element na pozycji j jest mniejszy od dotychczasowego minimum?' },
          { id: 'op_upd', type: 'op', col: 2, row: 6, text: ['idx_min = j'], explain: 'Aktualizujemy sam indeks (nie zamieniamy jeszcze tablicy!).' },
          { id: 'op_incj', type: 'op', col: 1, row: 7, text: ['j += 1'], explain: 'Przejście do kolejnego elementu.' },
          { id: 'op_swap', type: 'op', col: 1, row: 8, text: ['Jeśli idx_min != i:', 'zamień i z idx_min; i+=1'], explain: 'UWAGA KONKURSOWA: najwyżej jedna zamiana na cały przebieg pętli zewnętrznej!' },
          { id: 'io_out', type: 'io', col: 0, row: 8, text: ['Wypisz posortowaną', 'i liczbę zamian'], explain: 'Wyświetlenie wyniku oraz liczby wykonanych kroków.' },
          { id: 'stop', type: 'oval', col: 1, row: 9, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_outer', route: 'down' },
          { from: 'c_outer', to: 'io_out', route: 'outer-left-to-left', label: 'NIE' },
          { from: 'c_outer', to: 'op_min', route: 'down', label: 'TAK' },
          { from: 'op_min', to: 'c_inner', route: 'down' },
          { from: 'c_inner', to: 'c_lt', route: 'down', label: 'TAK' },
          { from: 'c_lt', to: 'op_upd', route: 'right-to-box', label: 'TAK' },
          { from: 'c_lt', to: 'op_incj', route: 'down', label: 'NIE' },
          { from: 'op_upd', to: 'op_incj', route: 'down-to-right' },
          { from: 'op_incj', to: 'c_inner', route: 'loop-left' },
          { from: 'c_inner', to: 'op_swap', route: 'bypass-right-to-top', label: 'NIE' },
          { from: 'op_swap', to: 'c_outer', route: 'loop-right', lane: 1 },
          { from: 'io_out', to: 'stop', route: 'down-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Zamiana wewnątrz pętli j zamiast po pętli', testCase: '[7, 4, 9, 1, 3]', why: 'Częsty błąd w kodzie do debugowania! Prawdziwy Selection Sort robi co najwyżej 1 zamianę po wyjściu z pętli j, a nie przy każdym znalezieniu mniejszego.' },
        { title: 'Zapamiętanie wartości zamiast indeksu', testCase: '[7, 4, 9, 1, 3]', why: 'Znając samą wartość minimum = 1, nie wiesz, na którą pozycję (indeks 3) wstawić zamienianą liczbę 7.' },
        { title: 'Mylenie ze wstawianiem albo bąbelkowym na śladzie', testCase: '[7, 4, 9, 1, 3] po 1. kroku', why: 'Po 1. przebiegu element 1 i 7 zamieniają się miejscami: [1, 4, 9, 7, 3] (liczby 4 i 9 nie przesuwają się jak w bąbelkowym).' }
      ],
      dryRun: {
        title: 'Śledzenie dla zadania z WOM Rybnik: [7, 4, 9, 1, 3]',
        note: 'W każdym kroku szukamy najmniejszej wartości od indeksu i do końca i zamieniamy z pozycją i.',
        headers: ['Krok i', 'Minimum od i..n-1 (indeks)', 'Zamiana', 'Stan po kroku'],
        rows: [
          ['0', '1 (indeks 3)', 'tab[0]=7 <-> tab[3]=1', '[1, 4, 9, 7, 3]'],
          ['1', '3 (indeks 4)', 'tab[1]=4 <-> tab[4]=3', '[1, 3, 9, 7, 4]'],
          ['2', '4 (indeks 4)', 'tab[2]=9 <-> tab[4]=4', '[1, 3, 4, 7, 9]'],
          ['3', '7 (indeks 3)', 'brak (idx_min == 3)', '[1, 3, 4, 7, 9] (gotowe)']
        ]
      },
      howToRun: [
        'Podaj liczby do posortowania oddzielone spacjami (domyślnie test z arkusza WOM Rybnik: 7 4 9 1 3).',
        'Porównuj przebiegi krok po kroku z sortowaniem bąbelkowym (#22).'
      ],
      inputs: [
        { label: 'Liczby do posortowania (po spacji)', placeholder: 'np. 7 4 9 1 3', defaultValue: '7 4 9 1 3' }
      ],
      presets: [
        { label: 'WOM Rybnik zad. 34 (7 4 9 1 3)', values: ['7 4 9 1 3'] },
        { label: 'Z liczbami ujemnymi (0 -4 8 -4 2)', values: ['0 -4 8 -4 2'] },
        { label: 'Już posortowane - 0 zamian (1 2 3 4)', values: ['1 2 3 4'] }
      ],
      expectedSample: '[1, 3, 4, 7, 9]',
      code: `def sortowanie_przez_wybor(tab):
    a = list(tab)
    n = len(a)
    porownania = 0
    zamiany = 0
    for i in range(n - 1):
        idx_min = i  # Zapamiętujemy INDEKS najmniejszego elementu, nie jego wartość
        for j in range(i + 1, n):
            porownania += 1
            if a[j] < a[idx_min]:
                idx_min = j
        # UWAGA KONKURSOWA: zamiana odbywa się dopiero PO zakończeniu pętli wewnętrznej
        if idx_min != i:
            a[i], a[idx_min] = a[idx_min], a[i]
            zamiany += 1
        print(f"Krok {i + 1}: {a}")
    return a, porownania, zamiany

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    wynik, por, zam = sortowanie_przez_wybor(dane)
    print(f"Posortowane: {wynik} (porównań: {por}, zamian: {zam})")`
    },
    {
      id: 'sortowanie-zliczanie',
      num: 24,
      cat: 'tablice',
      level: 'Rejon + Woj.',
      title: 'Sortowanie przez zliczanie / kubełkowe (tablica częstości)',
      summary: 'Zlicza liczbę wystąpień każdej wartości z małego przedziału liczb całkowitych w tablicy liczników, co pozwala posortować dane w czasie liniowym O(n + k).',
      complexity: 'Złożoność O(n + k), gdzie k = max - min + 1 · Szybsze od O(n log n), gdy zakres wartości k jest niewielki.',
      whenToUse: 'Gdy dane wejściowe to liczby całkowite z wąskiego zakresu (np. oceny 1..6, wiek 0..120, punkty 0..100), albo gdy pytanie dotyczy tablicy częstości / sortowania liniowego.',
      steps: [
        'Wczytaj niepustą listę liczb całkowitych tab.',
        'Wyznacz minimum mini i maksimum maks oraz rozpiętość kubełków zakres = maks - mini + 1.',
        'Sprawdź zabezpieczenie pamięciowe: jeśli zakres > 10000, przerwij i ostrzeż przed zbyt wielką tablicą częstości.',
        'Utwórz tablicę liczniki wypełnioną zerami o długości zakres: [0] * zakres.',
        'Dla każdej liczby x z tab zwiększ kubełek przesunięty o minimum: liczniki[x - mini] += 1.',
        'Przejdź po kolejnych kubełkach k od 0 do zakres - 1 i dopisz liczbę (k + mini) dokładnie liczniki[k] razy do listy wynik.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sortowania przez zliczanie (Counting Sort).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie listy liczb całkowitych z wąskiego zakresu.' },
          { id: 'op_range', type: 'op', col: 1, row: 2, text: ['mini=min, maks=max(tab)', 'zakres = maks - mini + 1'], explain: 'Przesunięcie o mini (offset) pozwala bez błędu obsługiwać także liczby ujemne.' },
          { id: 'c_big', type: 'cond', col: 1, row: 3, text: ['zakres > 10000 ?'], explain: 'UWAGA KONKURSOWA: przy np. dwóch liczbach [1, 10^9] sortowanie przez zliczanie marnuje gigantyczną pamięć.' },
          { id: 'io_warn', type: 'io', col: 0, row: 3, text: ['Wypisz: zbyt duży', 'zakres kubełków!'], explain: 'Ostrzeżenie o nieopłacalności tej metody dla dużego rozstrzału wartości.' },
          { id: 'op_init', type: 'op', col: 1, row: 4, text: ['liczniki = [0] * zakres', 'wynik = []'], explain: 'Rozmiar tablicy to maks - mini + 1 (uwaga na +1!).' },
          { id: 'c_count', type: 'cond', col: 1, row: 5, text: ['Następne x w tab ?'], explain: 'Pierwszy przebieg liniowy O(n): zliczamy wszystkie elementy.' },
          { id: 'op_cnt', type: 'op', col: 2, row: 5, text: ['liczniki[x - mini] += 1'], explain: 'Indeksowanie przez (x - mini) mapuje najmniejszą wartość dokładnie na indeks 0.' },
          { id: 'op_build', type: 'op', col: 1, row: 6, text: ['Odtwórz wynik:', 'dodaj (k + mini) * ile'], explain: 'Drugi przebieg O(k + n): wypisujemy kubełki w kolejności rosnącej.' },
          { id: 'io_out', type: 'io', col: 1, row: 7, text: ['Wypisz wynik', 'i niezerowe kubełki'], explain: 'Wyświetlenie posortowanego ciągu i mapy częstości.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_range', route: 'down' },
          { from: 'op_range', to: 'c_big', route: 'down' },
          { from: 'c_big', to: 'io_warn', route: 'left-to-box', label: 'TAK' },
          { from: 'c_big', to: 'op_init', route: 'down', label: 'NIE' },
          { from: 'op_init', to: 'c_count', route: 'down' },
          { from: 'c_count', to: 'op_cnt', route: 'right-to-box', label: 'TAK' },
          { from: 'op_cnt', to: 'c_count', route: 'loop-up-merge-top' },
          { from: 'c_count', to: 'op_build', route: 'down', label: 'NIE' },
          { from: 'op_build', to: 'io_out', route: 'down' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_warn', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Zapomnienie + 1 przy rozmiarze tablicy liczników', testCase: 'zakres 0..5 -> długość 6, nie 5', why: 'Tablica [0] * maks kończy się na indeksie maks - 1 i powoduje IndexError dla największej wartości.' },
        { title: 'Liczby ujemne bez przesunięcia (offsetu)', testCase: '[-2, 3, -2, 0, 1, -1]', why: 'W Pythonie ujemny indeks liczniki[-2] odczyta element od końca tablicy zamiast zliczyć liczbę -2!' },
        { title: 'Ogromna rozpiętość danych (sparse array)', testCase: '[1, 100000]', why: 'Choć są tylko 2 liczby, tablica liczników wymaga 100 000 komórek pamięci (lepsze wtedy sortowanie przez porównania).' }
      ],
      dryRun: {
        title: 'Śledzenie dla ocen: [4, 2, 2, 5, 3, 2] (mini = 2, maks = 5)',
        note: 'Rozmiar tablicy = 5 - 2 + 1 = 4 kubełki (indeksy 0..3 odpowiadają ocenom 2..5).',
        headers: ['Kubełek k', 'Ocena = k + 2', 'Zliczona liczba', 'Co trafia do wyniku'],
        rows: [
          ['0', '2', '3', '2, 2, 2'],
          ['1', '3', '1', '3'],
          ['2', '4', '1', '4'],
          ['3', '5', '1', '5 -> wynik [2, 2, 2, 3, 4, 5]']
        ]
      },
      howToRun: [
        'Wpisz liczby całkowite o niewielkiej rozpiętości po spacji (np. oceny 4 2 2 5 3 2 albo z ujemnymi -2 3 -2 0 1 -1).',
        'Sprawdź też pułapkę zakresu dla pary 1 100000.'
      ],
      inputs: [
        { label: 'Liczby całkowite po spacji', placeholder: 'np. 4 2 2 5 3 2', defaultValue: '4 2 2 5 3 2' }
      ],
      presets: [
        { label: 'Oceny (4 2 2 5 3 2)', values: ['4 2 2 5 3 2'] },
        { label: 'Z ujemnymi / offset (-2 3 -2 0 1 -1)', values: ['-2 3 -2 0 1 -1'] },
        { label: 'Pułapka zakresu (1 100000)', values: ['1 100000'] }
      ],
      expectedSample: '[2, 2, 2, 3, 4, 5]',
      code: `def sortowanie_przez_zliczanie(tab):
    mini = min(tab)
    maks = max(tab)
    # UWAGA KONKURSOWA: + 1 jest obowiązkowe, a odjęcie mini (offset) chroni przed ujemnymi indeksami
    zakres = maks - mini + 1
    if zakres > 10000:
        return None, mini, {}

    liczniki = [0] * zakres
    for x in tab:
        liczniki[x - mini] += 1

    wynik = []
    kubelki = {}
    for k in range(zakres):
        ile = liczniki[k]
        if ile > 0:
            wartosc = k + mini
            kubelki[wartosc] = ile
            for _ in range(ile):
                wynik.append(wartosc)
    return wynik, mini, kubelki

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby całkowite po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    wynik, offset, kub = sortowanie_przez_zliczanie(dane)
    if wynik is None:
        print(f"Ostrzeżenie: rozpiętość danych > 10000 (użyj sortowania przez porównania, nie kubełkowego).")
    else:
        print(f"Kubełki (offset mini = {offset}): {kub}")
        print(f"Posortowane: {wynik}")`
    },
    {
      id: 'rekurencja-hanoi',
      num: 25,
      cat: 'rekurencja',
      level: 'Wojewódzki',
      title: 'Rekurencja: silnia, Fibonacci, Wieże Hanoi i kolejność wypisywania',
      summary: 'Pokazuje podstawy rekurencji na czterech klasykach: silnia n!, rekurencyjny Fibonacci z licznikiem wywołań (O(2^n)), Wieże Hanoi (2^n - 1 ruchów) oraz różnicę między wypisywaniem PRZED i PO wywołaniu.',
      complexity: 'Silnia O(n) · Wieże Hanoi O(2^n) (2^n - 1 ruchów) · Naiwny Fibonacci O(2^n).',
      whenToUse: 'Gdy funkcja w arkuszu wywołuje samą siebie, pojawia się pytanie o kolejność wypisanych liczb na stosie wywołań, albo o minimalną liczbę ruchów w Wieżach Hanoi.',
      steps: [
        'Wczytaj małą liczbę całkowitą n (od 1 do 10, by uniknąć długiego oczekiwania dla Fibonacciego i Hanoi).',
        'Zawsze najpierw sprawdź warunek bazowy (np. n == 0 lub n == 1), który przerywa rekurencję.',
        'W funkcji wypisz_przed_i_po(n): zapisz "PRZED n", wywołaj rekurencyjnie f(n - 1), a dopiero po powrocie zapisz "PO n".',
        'Oblicz silnię n! = n * silnia(n - 1) oraz rekurencyjnego Fibonacciego ze zliczaniem liczby wywołań.',
        'Rozwiąż Wieże Hanoi dla n krążków: przenieś n-1 na słupek pomocniczy, największy na docelowy, potem n-1 z pomocniczego na docelowy.',
        'Wypisz wszystkie wyniki i porównaj liczbę ruchów Hanoi ze wzorem 2^n - 1.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Wywołanie funkcji rekurencyjnej dla parametru n.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj n (1..10)'], explain: 'Pobranie małej liczby n (dla Hanoi i naiwnego Fibonacciego rośnie wykładniczo).' },
          { id: 'c_base', type: 'cond', col: 1, row: 2, text: ['n == 0 ?'], explain: 'UWAGA KONKURSOWA: brak warunku bazowego powoduje nieskończoną rekurencję (RecursionError).' },
          { id: 'op_ret', type: 'op', col: 0, row: 2, text: ['Zwróć (przypadek', 'bazowy!)'], explain: 'Zatrzymanie schodzenia w głąb i początek powrotów ze stosu wywołań.' },
          { id: 'io_pre', type: 'io', col: 1, row: 3, text: ['Wypisz PRZED: n', '(schodzi w dół)'], explain: 'Instrukcje przed wywołaniem rekurencyjnym wykonują się w kolejności malejącej: 3, 2, 1.' },
          { id: 'op_rec', type: 'op', col: 1, row: 4, text: ['Wywołaj f(n - 1)', '(na stos wywołań)'], explain: 'Bieżąca ramka funkcji czeka na stosie, aż zakończy się wywołanie f(n - 1).' },
          { id: 'io_post', type: 'io', col: 1, row: 5, text: ['Wypisz PO: n', '(wraca ze stosu)'], explain: 'Instrukcje po wywołaniu wykonują się podczas zdejmowania ramek ze stosu: 1, 2, 3.' },
          { id: 'op_more', type: 'op', col: 1, row: 6, text: ['Policz silnia, fib,', 'Hanoi (2^n - 1)'], explain: 'Wyznaczenie wyników pozostałych trzech klasycznych funkcji rekurencyjnych.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'c_base', route: 'down' },
          { from: 'c_base', to: 'op_ret', route: 'left-to-box', label: 'TAK' },
          { from: 'c_base', to: 'io_pre', route: 'down', label: 'NIE' },
          { from: 'io_pre', to: 'op_rec', route: 'down' },
          { from: 'op_rec', to: 'io_post', route: 'down' },
          { from: 'io_post', to: 'op_more', route: 'down' },
          { from: 'op_more', to: 'stop', route: 'down' },
          { from: 'op_ret', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Brak warunku bazowego (RecursionError)', testCase: 'silnia(n) bez if n <= 1:', why: 'Bez warunku zatrzymania funkcja wywołuje się bez końca dla 0, -1, -2... aż przepełni stos wywołań.' },
        { title: 'Mylenie wypisywania PRZED i PO wywołaniu', testCase: 'f(3) z print przed vs po f(n-1)', why: 'PRZED wypisuje 3, 2, 1 (schodzenie w głąb); PO wypisuje 1, 2, 3 (zdejmowanie ramek ze stosu).' },
        { title: 'Eksplozja wywołań Fibonacciego i Hanoi', testCase: 'fib_rek(30) lub hanoi(20)', why: 'Każde wywołanie dzieli się na 2 kolejne (O(2^n)): dla n=10 Hanoi wymaga już 1023 ruchów, a naiwny Fibonacci przelicza te same podproblemy setki razy.' }
      ],
      dryRun: {
        title: 'Śledzenie stosu wywołań dla wypisz_przed_i_po(3)',
        note: 'Kolejność PRZED jest malejąca, a kolejność PO (podczas powrotów) rosnąca.',
        headers: ['Etap', 'Aktywna funkcja', 'Głębokość stosu', 'Wypisany komunikat'],
        rows: [
          ['1', 'f(3) start', '1', 'PRZED 3'],
          ['2', 'f(2) start', '2', 'PRZED 2'],
          ['3', 'f(1) start', '3', 'PRZED 1'],
          ['4', 'f(0) baza', '4', 'return (stop schodzenia)'],
          ['5', 'f(1) powrót', '3', 'PO 1'],
          ['6', 'f(2) powrót', '2', 'PO 2'],
          ['7', 'f(3) powrót', '1', 'PO 3']
        ]
      },
      howToRun: [
        'Podaj małą liczbę całkowitą n od 1 do 10 (domyślnie 3).',
        'Sprawdź kolejność PRZED/PO, silnię, liczbę wywołań Fibonacciego i wszystkie ruchy Wież Hanoi.'
      ],
      inputs: [
        { label: 'Liczba n (1..10)', placeholder: 'np. 3', defaultValue: '3' }
      ],
      presets: [
        { label: 'n = 3 (7 ruchów Hanoi)', values: ['3'] },
        { label: 'n = 4 (15 ruchów Hanoi)', values: ['4'] },
        { label: 'Brzegowy: n = 1', values: ['1'] }
      ],
      expectedSample: 'Ruchów Hanoi: 7',
      code: `def silnia_rek(n):
    # UWAGA KONKURSOWA: warunek bazowy zatrzymuje rekurencję dla 0! = 1 i 1! = 1
    if n <= 1:
        return 1
    return n * silnia_rek(n - 1)

def fib_rek(n, licznik):
    licznik[0] += 1  # Zliczamy, jak szybko rośnie liczba wywołań O(2^n)
    if n <= 2:
        return 1
    return fib_rek(n - 1, licznik) + fib_rek(n - 2, licznik)

def wypisz_przed_i_po(n, slad):
    if n == 0:
        return
    slad.append(f"PRZED {n}")     # Wykonuje się w drodze W GŁĄB stosu
    wypisz_przed_i_po(n - 1, slad)
    slad.append(f"PO {n}")        # Wykonuje się podczas POWROTU ze stosu

def hanoi(n, skad, cel, pomoc, ruchy):
    if n == 0:
        return
    hanoi(n - 1, skad, pomoc, cel, ruchy)
    ruchy.append(f"{skad} -> {cel}")
    hanoi(n - 1, pomoc, cel, skad, ruchy)

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj liczbę n (1..10): "))
if n < 1 or n > 10:
    print("Podaj n z zakresu 1..10 (dla większych n rekurencja O(2^n) trwa za długo).")
else:
    slad = []
    wypisz_przed_i_po(n, slad)
    print("Ślad PRZED/PO:", " | ".join(slad))
    print(f"Silnia {n}! = {silnia_rek(n)}")
    wywolania = [0]
    fw = fib_rek(n, wywolania)
    print(f"Fibonacci({n}) = {fw} (wywołań rekurencyjnych: {wywolania[0]})")
    ruchy = []
    hanoi(n, "A", "C", "B", ruchy)
    print(f"Ruchów Hanoi: {len(ruchy)} (wzór 2^{n} - 1 = {2 ** n - 1})")
    if len(ruchy) <= 15:
        print("Ruchy:", ", ".join(ruchy))`
    },
    {
      id: 'wyszukiwanie-binarne',
      num: 26,
      cat: 'rekurencja',
      level: 'Wojewódzki',
      title: 'Wyszukiwanie binarne (iteracyjne i rekurencyjne)',
      summary: 'Znajduje element w posortowanej rosnąco tablicy przez dzielenie przedziału poszukiwań na połowę w każdym kroku. Zawiera wersję iteracyjną (ze śladem kroków) oraz rekurencyjną.',
      complexity: 'Złożoność O(log n) · Dla 1 000 000 elementów wystarczy maksymalnie 20 porównań.',
      whenToUse: 'Gdy tablica w zadaniu jest już posortowana (lub da się ją raz posortować) i szukamy konkretnej liczby albo pytają o maksymalną liczbę kroków dzielenia na pół.',
      steps: [
        'Wczytaj posortowaną rosnąco listę tab oraz szukany element cel (najpierw zweryfikuj, czy lista jest posortowana).',
        'Ustaw granice przedziału: lewy = 0 oraz prawy = len(tab) - 1.',
        'Powtarzaj pętlę, dopóki lewy <= prawy (ważne: znak <=, nie <!).',
        'Wyznacz środek: sr = (lewy + prawy) // 2 i porównaj tab[sr] z celem.',
        'Jeśli tab[sr] == cel, zwróć indeks sr; jeśli tab[sr] < cel, odrzuć lewą połowę (lewy = sr + 1); inaczej odrzuć prawą (prawy = sr - 1).',
        'Jeśli pętla się skończy (lewy > prawy), elementu nie ma w tablicy (zwróć -1).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek wyszukiwania binarnego (połówkowego).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj posortowaną tab', 'oraz szukany cel'], explain: 'UWAGA KONKURSOWA: wyszukiwanie binarne działa wyłącznie na posortowanych danych.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['lewy = 0; kroki = 0', 'prawy = len(tab) - 1'], explain: 'Początkowy przedział obejmuje całą tablicę (indeksy od 0).' },
          { id: 'c_loop', type: 'cond', col: 1, row: 3, text: ['lewy <= prawy ?'], explain: 'Dopóki przedział zawiera przynajmniej jeden element (także gdy lewy == prawy).' },
          { id: 'io_miss', type: 'io', col: 2, row: 3, text: ['Wypisz: brak (-1)'], explain: 'Przedział stał się pusty - szukana liczba nie istnieje w tablicy.' },
          { id: 'op_mid', type: 'op', col: 1, row: 4, text: ['sr = (lewy + prawy) // 2'], explain: 'Wyznaczenie indeksu środkowego elementu dzielącego przedział na pół.' },
          { id: 'c_eq', type: 'cond', col: 1, row: 5, text: ['tab[sr] == cel ?'], explain: 'Sprawdzenie, czy trafiliśmy w szukaną wartość.' },
          { id: 'io_found', type: 'io', col: 2, row: 5, text: ['Wypisz indeks sr', 'i liczbę kroków'], explain: 'Znaleziono szukany element.' },
          { id: 'c_lt', type: 'cond', col: 1, row: 6, text: ['tab[sr] < cel ?'], explain: 'Decyzja, w której połowie na pewno nie może być celu.' },
          { id: 'op_l', type: 'op', col: 2, row: 6, text: ['lewy = sr + 1'], explain: 'Skoro tab[sr] < cel, odrzucamy też sr (+1 zapobiega pętli nieskończonej).' },
          { id: 'op_r', type: 'op', col: 0, row: 6, text: ['prawy = sr - 1'], explain: 'Skoro tab[sr] > cel, szukamy wyłącznie po lewej stronie.' },
          { id: 'op_k', type: 'op', col: 1, row: 7, text: ['kroki += 1'], explain: 'Zwiększenie licznika sprawdzeń przed kolejnym zawężeniem.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'io_miss', route: 'right-to-box', label: 'NIE' },
          { from: 'c_loop', to: 'op_mid', route: 'down', label: 'TAK' },
          { from: 'op_mid', to: 'c_eq', route: 'down' },
          { from: 'c_eq', to: 'io_found', route: 'right-to-box', label: 'TAK' },
          { from: 'c_eq', to: 'c_lt', route: 'down', label: 'NIE' },
          { from: 'c_lt', to: 'op_l', route: 'right-to-box', label: 'TAK' },
          { from: 'c_lt', to: 'op_r', route: 'left-to-box', label: 'NIE' },
          { from: 'op_l', to: 'op_k', route: 'down-to-right' },
          { from: 'op_r', to: 'op_k', route: 'down-to-left' },
          { from: 'op_k', to: 'c_loop', route: 'loop-bottom-outer-left' },
          { from: 'io_miss', to: 'stop', route: 'bypass-right-to-right', lane: 1 },
          { from: 'io_found', to: 'stop', route: 'bypass-right-to-right', lane: 0 }
        ]
      },
      pitfalls: [
        { title: 'Warunek lewy < prawy zamiast lewy <= prawy', testCase: '1-elementowy przedział [43], cel = 43', why: 'Gdy lewy == prawy, ostra nierówność < kończy pętlę przed sprawdzeniem ostatniego kandydata i zwraca fałszywe -1.' },
        { title: 'Pętla nieskończona przez lewy = sr', testCase: 'cel większy od ostatniego elementu', why: 'Gdy prawy = lewy + 1, wyrażenie (lewy + prawy) // 2 daje lewy; brak +1 lub -1 zatrzymuje przedział w miejscu na zawsze.' },
        { title: 'Nieposortowana lista wejściowa', testCase: '[10, 2, 30, 4], cel = 2', why: 'Odrzucenie połowy tablicy opiera się na monotoniczności; na nieposortowanych danych algorytm potrafi zgubić istniejącą liczbę.' }
      ],
      dryRun: {
        title: 'Śledzenie dla tablicy 15 liczb (cel = 58)',
        note: 'Maksymalna liczba kroków dla n = 15 to floor(log2(15)) + 1 = 4.',
        headers: ['Krok', 'lewy', 'prawy', 'sr', 'tab[sr]', 'Decyzja'],
        rows: [
          ['1', '0', '14', '7', '43', '43 < 58 -> lewy = 8'],
          ['2', '8', '14', '11', '71', '71 > 58 -> prawy = 10'],
          ['3', '8', '10', '9', '58', '58 == 58 -> ZNALEZIONO (indeks 9)']
        ]
      },
      howToRun: [
        'W pierwszym polu podaj posortowany rosnąco ciąg liczb po spacji, a w drugim szukany cel.',
        'Porównaj wynik wersji iteracyjnej (z liczbą kroków) oraz wersji rekurencyjnej.'
      ],
      inputs: [
        { label: 'Posortowana lista liczb (po spacji)', placeholder: 'np. 3 8 12 19 25 31 37 43', defaultValue: '3 8 12 19 25 31 37 43 50 58 64 71 79 85 92' },
        { label: 'Szukana liczba (cel)', placeholder: 'np. 43', defaultValue: '43' }
      ],
      presets: [
        { label: '15 liczb, cel 43 (indeks 7)', values: ['3 8 12 19 25 31 37 43 50 58 64 71 79 85 92', '43'] },
        { label: 'Skrajny prawy: cel 92', values: ['3 8 12 19 25 31 37 43 50 58 64 71 79 85 92', '92'] },
        { label: 'Brak elementu: cel 40', values: ['3 8 12 19 25 31 37 43 50 58 64 71 79 85 92', '40'] }
      ],
      expectedSample: 'indeks 7',
      code: `def binarne_iter(tab, cel):
    lewy = 0
    prawy = len(tab) - 1
    kroki = 0
    # UWAGA KONKURSOWA: warunek <= jest konieczny, by sprawdzić także przedział 1-elementowy
    while lewy <= prawy:
        kroki += 1
        sr = (lewy + prawy) // 2
        print(f"Krok {kroki}: [{lewy}..{prawy}], sr={sr}, tab[sr]={tab[sr]}")
        if tab[sr] == cel:
            return sr, kroki
        elif tab[sr] < cel:
            # UWAGA KONKURSOWA: +1 i -1 eliminują już sprawdzony środek i chronią przed pętlą nieskończoną
            lewy = sr + 1
        else:
            prawy = sr - 1
    return -1, kroki

def binarne_rek(tab, cel, lewy, prawy):
    if lewy > prawy:
        return -1
    sr = (lewy + prawy) // 2
    if tab[sr] == cel:
        return sr
    elif tab[sr] < cel:
        return binarne_rek(tab, cel, sr + 1, prawy)
    else:
        return binarne_rek(tab, cel, lewy, sr - 1)

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj posortowaną rosnąco listę liczb: ").split()]
cel = int(input("Podaj szukaną liczbę: "))
if dane != sorted(dane):
    print("Błąd: lista musi być posortowana rosnąco!")
else:
    idx, ile = binarne_iter(dane, cel)
    idx_r = binarne_rek(dane, cel, 0, len(dane) - 1)
    if idx == -1:
        print(f"Brak liczby {cel} w tablicy (sprawdzeń: {ile}).")
    else:
        print(f"Iteracyjnie: indeks {idx} (kroki: {ile}) | Rekurencyjnie: indeks {idx_r}")`
    },
    {
      id: 'sortowanie-wstawianie',
      num: 27,
      cat: 'tablice',
      level: 'Wojewódzki',
      title: 'Sortowanie przez wstawianie (Insertion Sort)',
      summary: 'Działa jak układanie kart w dłoni: każdy kolejny element (klucz) wsuwa we właściwe miejsce wśród już posortowanych elementów po lewej stronie.',
      complexity: 'Złożoność O(n^2) pesymistycznie, ale O(n) dla danych już lub prawie posortowanych.',
      whenToUse: 'Gdy zadanie dotyczy porządkowania prawie posortowanych danych, wstawiania nowego elementu do uporządkowanej listy albo śledzenia kolejnych przesunięć elementów.',
      steps: [
        'Wczytaj listę liczb tab i ustal jej długość n = len(tab).',
        'Zacznij pętlę zewnętrzną od i = 1 (element tab[0] sam w sobie jest już posortowany).',
        'Zapamiętaj bieżący element klucz = tab[i] oraz ustaw j = i - 1.',
        'Dopóki j >= 0 oraz tab[j] > klucz: przesuń tab[j] o jedną pozycję w prawo (tab[j + 1] = tab[j]) i zmniejsz j o 1.',
        'Po wyjściu z pętli wstaw klucz w zwolnioną lukę: tab[j + 1] = klucz.',
        'Wypisz stan tablicy po każdym wstawieniu oraz końcową liczbę porównań i przesunięć.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek sortowania przez wstawianie (Insertion Sort).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj listę tab'], explain: 'Pobranie ciągu liczb całkowitych.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['n = len(tab)', 'i = 1'], explain: 'Jednoelementowy prefiks [tab[0]] jest już uporządkowany.' },
          { id: 'c_outer', type: 'cond', col: 1, row: 3, text: ['i < n ?'], explain: 'Dla każdego kolejnego elementu znajdujemy miejsce w lewej części tablicy.' },
          { id: 'io_out', type: 'io', col: 0, row: 3, text: ['Wypisz posortowaną', 'i przesunięcia'], explain: 'Wyświetlenie gotowej listy oraz statystyk.' },
          { id: 'op_key', type: 'op', col: 1, row: 4, text: ['klucz = tab[i]', 'j = i - 1'], explain: 'Zapamiętujemy klucz w osobnej zmiennej, ponieważ przesunięcia w prawo nadpiszą tab[i].' },
          { id: 'c_inner', type: 'cond', col: 1, row: 5, text: ['j >= 0 oraz', 'tab[j] > klucz ?'], explain: 'UWAGA KONKURSOWA: warunek j >= 0 MUSI stać przed tab[j], inaczej w Pythonie zadziała indeks -1.' },
          { id: 'op_shift', type: 'op', col: 2, row: 5, text: ['tab[j+1] = tab[j]', 'j -= 1'], explain: 'Przesuwamy większy element w prawo, aby zrobić miejsce dla klucza.' },
          { id: 'op_ins', type: 'op', col: 1, row: 6, text: ['tab[j+1] = klucz', 'i += 1'], explain: 'Wstawiamy klucz dokładnie za pierwszym elementem <= klucz (albo na indeks 0, gdy j == -1).' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_outer', route: 'down' },
          { from: 'c_outer', to: 'io_out', route: 'left-to-box', label: 'NIE' },
          { from: 'c_outer', to: 'op_key', route: 'down', label: 'TAK' },
          { from: 'op_key', to: 'c_inner', route: 'down' },
          { from: 'c_inner', to: 'op_shift', route: 'right-to-box', label: 'TAK' },
          { from: 'op_shift', to: 'c_inner', route: 'loop-up-merge-top' },
          { from: 'c_inner', to: 'op_ins', route: 'down', label: 'NIE' },
          { from: 'op_ins', to: 'c_outer', route: 'loop-right' },
          { from: 'io_out', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Odwrócona kolejność warunków w pętli while', testCase: 'while a[j] > klucz and j >= 0', why: 'W Pythonie gdy j = -1, najpierw odczyta a[-1] (ostatni element listy!) i zepsuje sortowanie; w C++ da wyjście poza tablicę.' },
        { title: 'Wstawienie w indeks j zamiast j + 1', testCase: '[8, 3] -> pętla kończy z j = -1', why: 'Pętla zmniejsza j po ostatnim udanym przesunięciu, więc wolna luka zawsze stoi na indeksie j + 1.' },
        { title: 'Zgubienie wartości tab[i] bez zmiennej klucz', testCase: 'dowolna nieposortowana lista', why: 'Pierwsze przesunięcie a[j + 1] = a[j] natychmiast nadpisuje a[i]; trzeba je wcześniej zapisać.' }
      ],
      dryRun: {
        title: 'Śledzenie kolejnych wstawień dla [8, 3, 5, 2]',
        note: 'Część po lewej od pionowej kreski jest po każdym kroku posortowana.',
        headers: ['Krok i', 'klucz', 'Przesunięcia w prawo', 'Stan tablicy'],
        rows: [
          ['1', '3', '8 -> indeks 1', '[3, 8 | 5, 2]'],
          ['2', '5', '8 -> indeks 2', '[3, 5, 8 | 2]'],
          ['3', '2', '8, 5, 3 -> w prawo', '[2, 3, 5, 8 |]']
        ]
      },
      howToRun: [
        'Podaj liczby całkowite po spacji (np. 8 3 5 2 9 1).',
        'Porównaj liczbę przesunięć na danych prawie posortowanych i odwrotnie posortowanych.'
      ],
      inputs: [
        { label: 'Liczby do posortowania (po spacji)', placeholder: 'np. 8 3 5 2 9 1', defaultValue: '8 3 5 2 9 1' }
      ],
      presets: [
        { label: 'Klasyczne (8 3 5 2 9 1)', values: ['8 3 5 2 9 1'] },
        { label: 'Prawie posortowane - O(n) (1 2 4 3 5)', values: ['1 2 4 3 5'] },
        { label: 'Odwrotne - maks. przesunięć (5 4 3 2 1)', values: ['5 4 3 2 1'] }
      ],
      expectedSample: '[1, 2, 3, 5, 8, 9]',
      code: `def sortowanie_przez_wstawianie(tab):
    a = list(tab)
    porownania = 0
    przesuniecia = 0
    for i in range(1, len(a)):
        klucz = a[i]  # Zapisujemy wstawiany element zanim nadpisze go przesunięcie
        j = i - 1
        # UWAGA KONKURSOWA: warunek j >= 0 musi stać PRZED a[j] > klucz (leniwa ewaluacja!)
        while j >= 0 and a[j] > klucz:
            porownania += 1
            a[j + 1] = a[j]
            przesuniecia += 1
            j -= 1
        if j >= 0:
            porownania += 1  # Ostatnie porównanie, które zatrzymało pętlę
        a[j + 1] = klucz     # UWAGA KONKURSOWA: wstawiamy pod indeks j + 1, nie j
        print(f"Po wstawieniu {klucz}: {a}")
    return a, porownania, przesuniecia

# --- Uruchomienie programu przez użytkownika ---
dane = [int(s) for s in input("Podaj liczby po spacji: ").split()]
if not dane:
    print("Podaj co najmniej jedną liczbę.")
else:
    wynik, por, przes = sortowanie_przez_wstawianie(dane)
    print(f"Posortowane: {wynik} (porównań: {por}, przesunięć: {przes})")`
    },
    {
      id: 'scalanie-ciagow',
      num: 28,
      cat: 'rekurencja',
      level: 'Wojewódzki',
      title: 'Scalanie dwóch posortowanych ciągów (dwa wskaźniki)',
      summary: 'Łączy dwa już posortowane ciągi A i B w jeden posortowany ciąg w czasie liniowym O(n + m), używając techniki dwóch wskaźników (podstawa Merge Sort).',
      complexity: 'Złożoność O(n + m) · Maksymalnie n + m - 1 porównań.',
      whenToUse: 'Gdy zadanie daje dwa posortowane pliki/listy i prosi o połączenie ich bez ponownego sortowania O((n+m) log(n+m)) albo jako etap algorytmu dziel i zwyciężaj (Merge Sort).',
      steps: [
        'Wczytaj dwa posortowane rosnąco ciągi A i B (mogą mieć różne długości lub być puste).',
        'Ustaw dwa wskaźniki i = 0 (początek A), j = 0 (początek B) oraz pustą listę wynik = [].',
        'Dopóki oba wskaźniki są wewnątrz swoich list (i < len(A) oraz j < len(B)): porównaj A[i] i B[j].',
        'Jeśli A[i] <= B[j], dopisz A[i] do wyniku i przesuń i += 1; w przeciwnym razie dopisz B[j] i przesuń j += 1.',
        'Po zakończeniu głównej pętli dopisz wszystkie pozostałe elementy (ogon) z niepustego jeszcze ciągu A lub B.',
        'Wypisz scalony ciąg oraz dokładną liczbę porównań.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek scalania dwóch posortowanych ciągów.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj posortowane', 'ciągi A i B'], explain: 'Pobranie dwóch list uporządkowanych rosnąco.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['i = 0; j = 0', 'wynik = []'], explain: 'Ustawienie dwóch wskaźników na pierwszych elementach obu ciągów.' },
          { id: 'c_both', type: 'cond', col: 1, row: 3, text: ['i < len(A) oraz', 'j < len(B) ?'], explain: 'Dopóki żaden z ciągów się nie wyczerpał, wybieramy mniejszy z bieżących elementów.' },
          { id: 'c_cmp', type: 'cond', col: 1, row: 4, text: ['A[i] <= B[j] ?'], explain: 'Znak <= zapewnia stabilność (równe elementy z A trafiają przed elementami z B).' },
          { id: 'op_a', type: 'op', col: 0, row: 4, text: ['Dodaj A[i] do wyniku', 'i += 1'], explain: 'Przenosimy mniejszy element z ciągu A i przesuwamy wskaźnik i.' },
          { id: 'op_b', type: 'op', col: 2, row: 4, text: ['Dodaj B[j] do wyniku', 'j += 1'], explain: 'Przenosimy mniejszy element z ciągu B i przesuwamy wskaźnik j.' },
          { id: 'op_next', type: 'op', col: 1, row: 5, text: ['Kolejna para wskaźników'], explain: 'Powrót do sprawdzenia, czy oba ciągi nadal mają elementy.' },
          { id: 'op_tail', type: 'op', col: 0, row: 6, text: ['Dopisz resztę A[i:]', 'lub B[j:] do wyniku'], explain: 'UWAGA KONKURSOWA: bez dopisania ogonów zgubisz większe elementy z dłuższego ciągu.' },
          { id: 'io_out', type: 'io', col: 1, row: 7, text: ['Wypisz scalony ciąg', 'i liczbę porównań'], explain: 'Wyświetlenie gotowego ciągu o długości n + m.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_both', route: 'down' },
          { from: 'c_both', to: 'op_tail', route: 'outer-left-to-left', label: 'NIE' },
          { from: 'c_both', to: 'c_cmp', route: 'down', label: 'TAK' },
          { from: 'c_cmp', to: 'op_a', route: 'left-to-box', label: 'TAK' },
          { from: 'c_cmp', to: 'op_b', route: 'right-to-box', label: 'NIE' },
          { from: 'op_a', to: 'op_next', route: 'down-merge-top' },
          { from: 'op_b', to: 'op_next', route: 'down-merge-top' },
          { from: 'op_next', to: 'c_both', route: 'loop-right' },
          { from: 'op_tail', to: 'io_out', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      pitfalls: [
        { title: 'Zapomnienie pętli dopisujących ogon', testCase: 'A = [1, 2], B = [10, 20, 30]', why: 'Główna pętla kończy się po wyczerpaniu A; bez przepisania B[j:] w wyniku zabraknie 10, 20 i 30.' },
        { title: 'Założenie równych długości list', testCase: 'A = [] (pusty), B = [4, 8, 12]', why: 'Pusta lista od razu kończy pętlę główną, a ogon musi poprawnie przepisać wszystkie elementy drugiej listy.' },
        { title: 'Nieposortowane ciągi na wejściu', testCase: 'A = [9, 2], B = [1, 5]', why: 'Wskaźniki biorą tylko bieżący przód list - wynik nie będzie posortowany, jeśli A lub B nie były wcześniej uporządkowane.' }
      ],
      dryRun: {
        title: 'Śledzenie dwóch wskaźników: A = [2, 5, 9], B = [1, 5, 7, 20]',
        note: 'Każde porównanie przenosi dokładnie jeden element do wyniku.',
        headers: ['(i, j)', 'Porównanie A[i] <= B[j]', 'Dopisywany element', 'wynik'],
        rows: [
          ['(0, 0)', '2 <= 1 (NIE)', 'B[0] = 1', '[1]'],
          ['(0, 1)', '2 <= 5 (TAK)', 'A[0] = 2', '[1, 2]'],
          ['(1, 1)', '5 <= 5 (TAK)', 'A[1] = 5', '[1, 2, 5]'],
          ['(2, 1)', '9 <= 5 (NIE)', 'B[1] = 5', '[1, 2, 5, 5]'],
          ['(2, 2)', '9 <= 7 (NIE)', 'B[2] = 7', '[1, 2, 5, 5, 7]'],
          ['(2, 3)', '9 <= 20 (TAK)', 'A[2] = 9', '[1, 2, 5, 5, 7, 9]'],
          ['koniec A', 'ogon B[3:]', '20', '[1, 2, 5, 5, 7, 9, 20]']
        ]
      },
      howToRun: [
        'W pierwszym polu wpisz posortowany ciąg A, a w drugim posortowany ciąg B (możesz zostawić jedno pole puste).',
        'Zobacz scalony wynik oraz liczbę wykonanych porównań (zawsze <= n + m - 1).'
      ],
      inputs: [
        { label: 'Posortowany ciąg A (po spacji)', placeholder: 'np. 2 5 9 14', defaultValue: '2 5 9 14' },
        { label: 'Posortowany ciąg B (po spacji)', placeholder: 'np. 1 5 7 20 25', defaultValue: '1 5 7 20 25' }
      ],
      presets: [
        { label: 'Różne długości i duplikat (2 5 9 14 | 1 5 7 20 25)', values: ['2 5 9 14', '1 5 7 20 25'] },
        { label: 'Rozłączne (1 2 3 | 10 20)', values: ['1 2 3', '10 20'] },
        { label: 'Jeden ciąg pusty (puste | 4 8 12)', values: ['', '4 8 12'] }
      ],
      expectedSample: '[1, 2, 5, 5, 7, 9, 14, 20, 25]',
      code: `def scal_posortowane(a, b):
    i = 0
    j = 0
    wynik = []
    porownania = 0
    while i < len(a) and j < len(b):
        porownania += 1
        # Znak <= zachowuje stabilność sortowania dla równych elementów
        if a[i] <= b[j]:
            wynik.append(a[i])
            i += 1
        else:
            wynik.append(b[j])
            j += 1

    # UWAGA KONKURSOWA: zawsze dopisujemy pozostały ogon z A lub z B
    while i < len(a):
        wynik.append(a[i])
        i += 1
    while j < len(b):
        wynik.append(b[j])
        j += 1
    return wynik, porownania

# --- Uruchomienie programu przez użytkownika ---
a = [int(s) for s in input("Podaj posortowany ciąg A: ").split()]
b = [int(s) for s in input("Podaj posortowany ciąg B: ").split()]
if a != sorted(a) or b != sorted(b):
    print("Błąd: oba ciągi wejściowe muszą być posortowane rosnąco!")
else:
    scalony, por = scal_posortowane(a, b)
    print(f"Scalony ciąg: {scalony}")
    print(f"Liczba porównań: {por} (czas liniowy O(n + m))")`
    },
    {
      id: 'zlozonosc-petle',
      num: 29,
      cat: 'rekurencja',
      level: 'Wojewódzki',
      title: 'Złożoność O(n^2) vs O(n log n) i wykrywanie pętli nieskończonych',
      summary: 'Porównuje na żywo liczbę operacji algorytmu kwadratowego O(n^2) z podejściem O(n log n) oraz demonstruje najczęstszą pułapkę pętli nieskończonej (while x != 0: x -= 2).',
      complexity: 'O(n^2) podwójne pętle vs O(n log n) sortowanie vs O(n) zbiór/tablica · Diagnoza pętli.',
      whenToUse: 'Gdy zadanie pyta, który algorytm zmieści się w limicie czasu dla dużego n (np. 100 000), albo każe wskazać dane wejściowe powodujące pętlę nieskończoną.',
      steps: [
        'Wczytaj rozmiar testu n (10..400) oraz wartość startową x dla symulatora pętli while x != 0: x -= 2.',
        'Policz dokładną liczbę porównań przy sprawdzaniu par metodą kwadratową: n * (n - 1) // 2 (O(n^2)).',
        'Porównaj ją z kosztem sortowania + jednego przejścia (około n * log2(n), O(n log n)) i zbioru O(n).',
        'Aby wykryć pętlę nieskończoną na kartce, sprawdź 3 rzeczy: czy zmienna sterująca się zmienia, czy idzie w stronę końca i czy nie może przeskoczyć warunku !=.',
        'Uruchom symulator while x != 0: x -= 2 z bezpiecznikiem 12 kroków i pokaż zachowanie dla x parzystego vs nieparzystego.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek diagnozy złożoności i zakończenia pętli.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj n oraz', 'start x dla pętli'], explain: 'Pobranie rozmiaru testu n oraz liczby startowej x.' },
          { id: 'op_cnt', type: 'op', col: 1, row: 2, text: ['Policz porównania:', 'O(n^2) vs O(n log n)'], explain: 'Zestawienie kosztu podwójnej pętli z sortowaniem i przejściem liniowym.' },
          { id: 'c_chg', type: 'cond', col: 1, row: 3, text: ['Czy zmienna pętli', 'się zmienia ?'], explain: 'Np. continue umieszczone przed i += 1 blokuje zmianę licznika na zawsze.' },
          { id: 'io_inf1', type: 'io', col: 2, row: 3, text: ['PĘTLA NIESKOŃCZONA', '(brak zmiany licznika)'], explain: 'Warunek pętli nigdy nie zmieni swojej wartości logicznej.' },
          { id: 'c_skip', type: 'cond', col: 1, row: 4, text: ['Czy może przeskoczyć', 'cel (warunek !=) ?'], explain: 'UWAGA KONKURSOWA: np. while x != 0: x -= 2 dla nieparzystego x = 5 przechodzi 5 -> 3 -> 1 -> -1!' },
          { id: 'io_inf2', type: 'io', col: 2, row: 4, text: ['PĘTLA NIESKOŃCZONA', '(np. x=5; x-=2 != 0)'], explain: 'Zastąpienie != przez > 0 usuwa tę pułapkę.' },
          { id: 'op_ok', type: 'op', col: 1, row: 5, text: ['Pętla zbliża się', 'i kończy w krokach'], explain: 'Zmienna nie przeskakuje warunku i osiąga stan końcowy.' },
          { id: 'io_out', type: 'io', col: 1, row: 6, text: ['Wypisz porównanie', 'i werdykt pętli'], explain: 'Wyświetlenie liczby kroków i wyniku diagnozy.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_cnt', route: 'down' },
          { from: 'op_cnt', to: 'c_chg', route: 'down' },
          { from: 'c_chg', to: 'io_inf1', route: 'right-to-box', label: 'NIE' },
          { from: 'c_chg', to: 'c_skip', route: 'down', label: 'TAK' },
          { from: 'c_skip', to: 'io_inf2', route: 'right-to-box', label: 'TAK' },
          { from: 'c_skip', to: 'op_ok', route: 'down', label: 'NIE' },
          { from: 'op_ok', to: 'io_out', route: 'down' },
          { from: 'io_out', to: 'stop', route: 'down' },
          { from: 'io_inf1', to: 'stop', route: 'bypass-right-to-right', lane: 1 },
          { from: 'io_inf2', to: 'stop', route: 'bypass-right-to-right', lane: 0 }
        ]
      },
      pitfalls: [
        { title: 'Algorytm O(n^2) dla dużego n (limit czasu)', testCase: 'n = 100 000 elementów', why: 'n^2 daje 10 miliardów operacji (przekroczenie limitu czasu), podczas gdy O(n log n) to ok. 1,7 mln operacji.' },
        { title: 'Warunek != zamiast > przy kroku różnym od 1', testCase: 'x = 5 w pętli while x != 0: x -= 2', why: 'Ciąg 5, 3, 1, -1, -3... mija zero i nigdy nie spełnia warunku wyjścia.' },
        { title: 'Instrukcja continue przed inkrementacją', testCase: 'while i < n: if cond: continue; i += 1', why: 'Skok continue pomija i += 1 i zamraża program na tej samej wartości i.' }
      ],
      dryRun: {
        title: 'Budżet operacji: ile kroków zajmuje algorytm dla różnych n?',
        note: 'Dla konkursu przyjmuje się orientacyjnie ok. 10^7 - 10^8 prostych operacji na sekundę.',
        headers: ['n', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)'],
        rows: [
          ['10', '~3', '10', '~33', '100'],
          ['100', '~7', '100', '~664', '10 000'],
          ['1 000', '~10', '1 000', '~10 000', '1 000 000'],
          ['100 000', '~17', '100 000', '~1 700 000', '10 000 000 000 (za wolno!)']
        ]
      },
      howToRun: [
        'Wpisz rozmiar testu n (np. 100) oraz start x dla testowanej pętli while x != 0: x -= 2.',
        'Wypróbuj x = 5 (pętla nieskończona) oraz x = 6 (poprawne zakończenie).'
      ],
      inputs: [
        { label: 'Rozmiar testu n (10..400)', placeholder: 'np. 100', defaultValue: '100' },
        { label: 'Start x dla while x != 0: x -= 2', placeholder: 'np. 5', defaultValue: '5' }
      ],
      presets: [
        { label: 'n=100, nieparzyste x=5 (pętla!)', values: ['100', '5'] },
        { label: 'n=250, parzyste x=6 (kończy się)', values: ['250', '6'] },
        { label: 'n=20, ujemne x=-3 (pętla!)', values: ['20', '-3'] }
      ],
      expectedSample: 'PĘTLA NIESKOŃCZONA',
      code: `def przyblizony_log2(n):
    k = 0
    w = 1
    while w < n:
        w *= 2
        k += 1
    return k

def porownaj_zlozonosc(n):
    # Dokładna liczba par (i, j) dla i < j w podwójnej pętli
    kroki_n2 = n * (n - 1) // 2
    # Przybliżona liczba kroków dla sortowania O(n log n) i przejścia liniowego O(n)
    kroki_nlogn = n * max(1, przyblizony_log2(n))
    return kroki_n2, kroki_nlogn, n

def sprawdz_petle_nieskonczona(start_x, limit=12):
    x = start_x
    slad = [x]
    kroki = 0
    # UWAGA KONKURSOWA: bezpiecznik limit przerywa symulację, by nie zawiesić przeglądarki
    while x != 0 and kroki < limit:
        x -= 2
        kroki += 1
        slad.append(x)
    if x == 0:
        return True, kroki, slad
    return False, kroki, slad

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj rozmiar testu n (10..400): "))
x0 = int(input("Podaj start x dla while x != 0: x -= 2: "))
if n < 10 or n > 400:
    print("Podaj n z zakresu 10..400.")
else:
    c_n2, c_nlogn, c_n = porownaj_zlozonosc(n)
    print(f"Dla n = {n}: O(n^2) = {c_n2} por., O(n log n) ~= {c_nlogn}, O(n) = {c_n}")
    konczy, k, slad = sprawdz_petle_nieskonczona(x0)
    print("Ślad x:", " -> ".join(str(v) for v in slad))
    if konczy:
        print(f"WERDYKT: pętla kończy się poprawnie po {k} krokach.")
    else:
        print("WERDYKT: PĘTLA NIESKOŃCZONA! (x przeskakuje 0 lub jest ujemne; zamień != na > 0).")`
    },
    {
      id: 'labirynt-plansza-2d',
      num: 30,
      cat: 'zachlanne',
      level: 'Finał',
      title: 'Labirynt / plansza 2D (wektory dw/dk, granice, BFS)',
      summary: 'Wyznacza najkrótszą ścieżkę w labiryncie siatkowym 2D (przeszukiwanie wszerz BFS bez importów), używając tablic wektorów kierunków dw/dk, kontroli granic oraz macierzy odwiedzonych pól.',
      complexity: 'Złożoność O(W * K), gdzie W to liczba wierszy, a K liczba kolumn planszy.',
      whenToUse: 'Gdy zadanie dotyczy planszy, szachownicy, pikseli obrazu lub labiryntu i pyta o najkrótszą drogę w 4 kierunkach albo czy da się dotrzeć z S do M.',
      steps: [
        'Wczytaj planszę 2D rozdzieloną średnikami (S = start, M = meta, # = ściana, . = wolne pole) i znajdź pozycję S.',
        'Zdefiniuj wektory 4 ruchów: dw = [-1, 1, 0, 0] (góra, dół) oraz dk = [0, 0, -1, 1] (lewo, prawo).',
        'Utwórz tablicę 2D odwiedzone (same False), ustaw odwiedzone[sw][sk] = True oraz kolejkę [(sw, sk, 0)] z indeksem glowa = 0.',
        'Dopóki glowa < len(kolejka): pobierz bieżące pole (w, k, d) i przesuń glowa += 1.',
        'Jeśli plansza[w][k] == "M", zwróć d jako najkrótszą możliwą liczbę kroków.',
        'W przeciwnym razie sprawdź wszystkich 4 sąsiadów (nw, nk): jeśli mieszczą się w granicach (0 <= nw < wys i 0 <= nk < szer), nie są ścianą "#" i nie były odwiedzone, oznacz odwiedzone = True i dopisz (nw, nk, d + 1) do kolejki.'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek przeszukiwania labiryntu metodą fali (BFS).' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj planszę 2D', '(S, M, #, .)'], explain: 'Pobranie siatki znaków (wiersze oddzielone średnikiem ;).' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['Znajdź S; odw[S]=True', 'kolejka=[(S,0)]; glowa=0'], explain: 'Zamiast importować deque, używamy zwykłej listy z indeksem głowy (0 importów).' },
          { id: 'c_q', type: 'cond', col: 1, row: 3, text: ['glowa <', 'len(kolejka) ?'], explain: 'Dopóki zostały jeszcze pola do odwiedzenia w fali BFS.' },
          { id: 'io_no', type: 'io', col: 2, row: 3, text: ['Wypisz: brak drogi'], explain: 'Kolejka opróżniła się zanim trafiliśmy na metę M.' },
          { id: 'op_pop', type: 'op', col: 1, row: 4, text: ['w,k,d = kolejka[glowa]', 'glowa += 1'], explain: 'Pobieramy najstarsze pole z kolejki - dzięki temu pola są sprawdzane rosnąco wg odległości d.' },
          { id: 'c_goal', type: 'cond', col: 1, row: 5, text: ['(w, k) == M ?'], explain: 'Pierwsze dotarcie do mety w BFS gwarantuje najkrótszą drogę!' },
          { id: 'io_yes', type: 'io', col: 2, row: 5, text: ['Wypisz najkrótszą', 'drogę: d kroków'], explain: 'Znaleziono optymalną ścieżkę z S do M.' },
          { id: 'op_nbr', type: 'op', col: 1, row: 6, text: ['4 kierunki (dw, dk):', 'granice, nie #, odw=T'], explain: 'UWAGA KONKURSOWA: oznaczaj odwiedzone od razu przy dodawaniu do kolejki!' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_q', route: 'down' },
          { from: 'c_q', to: 'io_no', route: 'right-to-box', label: 'NIE' },
          { from: 'c_q', to: 'op_pop', route: 'down', label: 'TAK' },
          { from: 'op_pop', to: 'c_goal', route: 'down' },
          { from: 'c_goal', to: 'io_yes', route: 'right-to-box', label: 'TAK' },
          { from: 'c_goal', to: 'op_nbr', route: 'down', label: 'NIE' },
          { from: 'op_nbr', to: 'c_q', route: 'loop-left' },
          { from: 'io_no', to: 'stop', route: 'bypass-right-to-right', lane: 1 },
          { from: 'io_yes', to: 'stop', route: 'bypass-right-to-right', lane: 0 }
        ]
      },
      pitfalls: [
        { title: 'Zapomnienie warunku 0 <= nw w Pythonie', testCase: 'pole na górnym brzegu (w = 0)', why: 'Ruch w górę daje nw = -1. Python nie zgłosi błędu, tylko po cichu przeniesie gracza na OSTATNI wiersz planszy!' },
        { title: 'Mylenie (wiersz, kolumna) z (x, y)', testCase: 'prostokątna plansza 3x5', why: 'Pierwszy indeks plansza[w][k] to numer wiersza (oś pionowa), a drugi to kolumna (oś pozioma).' },
        { title: 'Oznaczanie odwiedzone przy zdejmowaniu z kolejki', testCase: 'otwarta plansza bez ścian', why: 'To samo pole trafi do kolejki wielokrotnie i program mocno zwolni albo przekroczy pamięć; oznaczaj je przy wkładaniu.' }
      ],
      dryRun: {
        title: 'Fale BFS dla labiryntu 4x4: S..# ; .#.. ; ..#. ; ...M',
        note: 'Każda kolejna odległość d powstaje z sąsiadów poprzedniej fali.',
        headers: ['Odległość d', 'Nowo odwiedzone pola (wiersz, kolumna)'],
        rows: [
          ['0', '(0,0) [S]'],
          ['1', '(1,0), (0,1)'],
          ['2', '(2,0), (0,2)'],
          ['3', '(3,0), (2,1), (1,2)'],
          ['4', '(3,1), (1,3)'],
          ['5', '(3,2), (2,3)'],
          ['6', '(3,3) [M] -> META!']
        ]
      },
      howToRun: [
        'Podaj wiersze labiryntu oddzielone średnikiem ; (S = start, M = meta, # = ściana, . = wolne pole).',
        'Sprawdź zarówno najkrótszą drogę, jak i przypadek z zablokowaną metą.'
      ],
      inputs: [
        { label: 'Plansza 2D (wiersze po ;)', placeholder: 'np. S..#;.#..;..#.;...M', defaultValue: 'S..#;.#..;..#.;...M' }
      ],
      presets: [
        { label: 'Labirynt 4x4 (droga = 6)', values: ['S..#;.#..;..#.;...M'] },
        { label: 'Zablokowana meta (brak drogi)', values: ['S#.;###;..M'] },
        { label: 'Otwarta plansza 3x3 (droga = 4)', values: ['S..;...;..M'] }
      ],
      expectedSample: 'Najkrótsza droga: 6',
      code: `def najkrotsza_droga_bfs(plansza):
    wys = len(plansza)
    szer = len(plansza[0])
    start = None
    for w in range(wys):
        for k in range(szer):
            if plansza[w][k] == "S":
                start = (w, k)
    if start is None:
        return -1

    # Wektory kierunków: góra, dół, lewo, prawo
    dw = [-1, 1, 0, 0]
    dk = [0, 0, -1, 1]
    odwiedzone = [[False] * szer for _ in range(wys)]
    sw, sk = start
    odwiedzone[sw][sk] = True

    # Kolejka BFS na zwykłej liście z indeksem głowy (zero importów)
    kolejka = [(sw, sk, 0)]
    glowa = 0
    while glowa < len(kolejka):
        w, k, odl = kolejka[glowa]
        glowa += 1
        if plansza[w][k] == "M":
            return odl
        for i in range(4):
            nw = w + dw[i]
            nk = k + dk[i]
            # UWAGA KONKURSOWA: sprawdzamy 0 <= nw i 0 <= nk, bo Python pozwala na ujemny indeks -1!
            if 0 <= nw < wys and 0 <= nk < szer:
                if plansza[nw][nk] != "#" and not odwiedzone[nw][nk]:
                    # UWAGA KONKURSOWA: oznaczamy pole od razu przy dodaniu do kolejki
                    odwiedzone[nw][nk] = True
                    kolejka.append((nw, nk, odl + 1))
    return -1

# --- Uruchomienie programu przez użytkownika ---
opis = input("Podaj wiersze planszy oddzielone ';' (S, M, #, .): ")
siatka = [wiersz.strip() for wiersz in opis.split(";") if wiersz.strip()]
if not siatka or len({len(w) for w in siatka}) != 1:
    print("Błąd: wszystkie wiersze planszy muszą mieć taką samą długość.")
else:
    wynik = najkrotsza_droga_bfs(siatka)
    if wynik == -1:
        print("Nie istnieje droga ze startu S do mety M.")
    else:
        print(f"Najkrótsza droga: {wynik} kroków")`
    },
    {
      id: 'plecak-zachlanny',
      num: 31,
      cat: 'zachlanne',
      level: 'Finał',
      title: 'Plecak zachłanny i kontrprzykłady zachłanności (1, 3, 4 dla 6)',
      summary: 'Sortuje przedmioty malejąco po opłacalności (wartość / waga) dla problemu plecakowego (ułamkowego i dyskretnego 0/1) oraz udowadnia na nominałach [4, 3, 1], kiedy algorytm zachłanny przegrywa z optimum.',
      complexity: 'Plecak zachłanny O(n log n) przez sortowanie · Optymalność tylko dla wersji ułamkowej i kanonicznych nominałów.',
      whenToUse: 'Gdy zadanie dotyczy wyboru najopłacalniejszych przedmiotów do limitu wagi albo pyta: "czy algorytm zachłanny zawsze daje najlepszy wynik? Podaj kontrprzykład".',
      steps: [
        'Wczytaj pojemność plecaka W oraz kwotę do sprawdzenia kontrprzykładu na nominałach [4, 3, 1].',
        'Dla każdego przedmiotu policz opłacalność (wartość / waga) i posortuj listę malejąco po tym stosunku.',
        'W wersji ułamkowej (ciągłej) bierz całe przedmioty, a ostatni, który się nie mieści, potnij w proporcji W / waga.',
        'W wersji dyskretnej 0/1 sprawdź, że branie całych przedmiotów wg v/w nie zawsze daje największą możliwą sumę.',
        'Dla kontrprzykładu reszty: policz rozwiązanie zachłanne na [4, 3, 1] oraz znajdź najlepszy wynik siłowo (pętlą).',
        'Porównaj oba wyniki (np. dla 6 zł: zachłannie 4+1+1 = 3 monety, optymalnie 3+3 = 2 monety).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek analizy plecaka zachłannego i kontrprzykładu.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj pojemność W', 'i kwotę testową'], explain: 'Pobranie pojemności plecaka oraz kwoty do sprawdzenia nominałów [4, 3, 1].' },
          { id: 'op_sort', type: 'op', col: 1, row: 2, text: ['Oblicz v/w i posortuj', 'przedmioty malejąco'], explain: 'Bierzemy zawsze najbardziej wartościowy kilogram bagażu.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 3, text: ['Następny przedmiot', 'oraz W > 0 ?'], explain: 'Pakujemy dopóki zostały przedmioty i miejsce w plecaku.' },
          { id: 'op_cnt', type: 'op', col: 0, row: 3, text: ['Sprawdź resztę dla', 'nominałów [4, 3, 1]'], explain: 'Porównujemy podejście zachłanne z wynikiem optymalnym.' },
          { id: 'c_fit', type: 'cond', col: 1, row: 4, text: ['waga <= W ?'], explain: 'Czy bieżący przedmiot zmieści się w całości?' },
          { id: 'op_full', type: 'op', col: 2, row: 4, text: ['Weź cały przedmiot', 'W -= waga; zysk += v'], explain: 'Bierzemy cały przedmiot do plecaka.' },
          { id: 'op_frac', type: 'op', col: 1, row: 5, text: ['Ułamkowy: weź część', 'W/waga; ustaw W = 0'], explain: 'UWAGA KONKURSOWA: w plecaku ułamkowym zachłanność jest optymalna; w 0/1 już nie!' },
          { id: 'op_next', type: 'op', col: 1, row: 6, text: ['Przejdź do kolejnego'], explain: 'Kontynuacja pętli po posortowanej liście.' },
          { id: 'io_out', type: 'io', col: 0, row: 4, text: ['Wypisz plecak i', 'kontrprzykład (3 vs 2)'], explain: 'Pokazanie wyniku plecaka i porównania monet.' },
          { id: 'stop', type: 'oval', col: 1, row: 7, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_sort', route: 'down' },
          { from: 'op_sort', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_cnt', route: 'left-to-box', label: 'NIE' },
          { from: 'op_cnt', to: 'io_out', route: 'down' },
          { from: 'c_loop', to: 'c_fit', route: 'down', label: 'TAK' },
          { from: 'c_fit', to: 'op_full', route: 'right-to-box', label: 'TAK' },
          { from: 'c_fit', to: 'op_frac', route: 'down', label: 'NIE' },
          { from: 'op_full', to: 'op_next', route: 'outer-right-to-right' },
          { from: 'op_frac', to: 'op_next', route: 'down' },
          { from: 'op_next', to: 'c_loop', route: 'loop-right', lane: 1 },
          { from: 'io_out', to: 'stop', route: 'bypass-left-to-left' }
        ]
      },
      pitfalls: [
        { title: 'Zachłanna reszta dla nominałów niekanonicznych [1, 3, 4]', testCase: 'kwota = 6, nominały = [4, 3, 1]', why: 'Zachłanny bierze 4 + 1 + 1 (3 monety), podczas gdy optymalne rozwiązanie to 3 + 3 (2 monety)!' },
        { title: 'Plecak 0/1 (bez dzielenia przedmiotów)', testCase: 'W = 50: (10kg, 60zł), (20kg, 100zł), (30kg, 120zł)', why: 'Zachłanny bierze (10, 60) i (20, 100) = 160 zł, choć zestaw (20, 100) + (30, 120) daje aż 220 zł!' },
        { title: 'Sortowanie po samej wartości zamiast v / w', testCase: 'ciężki skarb 50kg / 120zł vs złoto 10kg / 60zł', why: 'Liczy się wartość za 1 kilogram (6 zł/kg bije 2,4 zł/kg), a nie sama kwota całkowita.' }
      ],
      dryRun: {
        title: 'Porównanie Zachłanny vs Optymalny (dla 6 zł i plecaka W = 50)',
        note: 'Jeden prosty kontrprzykład wystarcza, aby obalić poprawność algorytmu zachłannego.',
        headers: ['Problem', 'Wybór zachłanny', 'Wynik zachłanny', 'Optimum'],
        rows: [
          ['Reszta [4,3,1], kwota=6', '4 + 1 + 1', '3 monety (gorszy!)', '3 + 3 = 2 monety'],
          ['Plecak ułamkowy W=50', '10kg + 20kg + 2/3*30kg', '60+100+80 = 240 zł', '240 zł (tu optymalny)'],
          ['Plecak 0/1 W=50', '10kg + 20kg (reszta pusta)', '60+100 = 160 zł (gorszy!)', '20kg+30kg = 220 zł']
        ]
      },
      howToRun: [
        'Podaj pojemność plecaka W (domyślnie 50) oraz kwotę do testu nominałów [4, 3, 1] (domyślnie 6).',
        'Zobacz w konsoli zestawienie wyniku zachłannego i optymalnego.'
      ],
      inputs: [
        { label: 'Pojemność plecaka W', placeholder: 'np. 50', defaultValue: '50' },
        { label: 'Kwota do testu [4, 3, 1]', placeholder: 'np. 6', defaultValue: '6' }
      ],
      presets: [
        { label: 'Plecak W=50 i kontrprzykład 6 zł', values: ['50', '6'] },
        { label: 'Plecak W=30 i kwota 6 zł', values: ['30', '6'] },
        { label: 'Kwota 8 zł na nominałach [4, 3, 1]', values: ['40', '8'] }
      ],
      expectedSample: 'Kontrprzykład dla 6',
      code: `def plecak_zachlanny(przedmioty, pojemnosc):
    # UWAGA KONKURSOWA: sortujemy malejąco po stosunku wartość / waga (opłacalność za 1 kg)
    posortowane = sorted(przedmioty, key=lambda p: p[1] / p[0], reverse=True)
    w_zost = pojemnosc
    wartosc_ulamkowy = 0.0
    for waga, wart in posortowane:
        if w_zost <= 0:
            break
        if waga <= w_zost:
            wartosc_ulamkowy += wart
            w_zost -= waga
        else:
            wartosc_ulamkowy += wart * (w_zost / waga)
            w_zost = 0

    w_zost2 = pojemnosc
    wartosc_01 = 0
    for waga, wart in posortowane:
        if waga <= w_zost2:
            wartosc_01 += wart
            w_zost2 -= waga
    return wartosc_ulamkowy, wartosc_01

def reszta_zachlanna_vs_opt(kwota):
    nominaly = [4, 3, 1]
    reszta = kwota
    monety_z = []
    for nom in nominaly:
        while reszta >= nom:
            monety_z.append(nom)
            reszta -= nom

    # Szukamy dokładnego optimum (minimum monet) przez sprawdzenie kombinacji
    najlepszy = kwota + 1
    naj_zestaw = []
    for c4 in range(kwota // 4 + 1):
        for c3 in range((kwota - 4 * c4) // 3 + 1):
            c1 = kwota - 4 * c4 - 3 * c3
            ile = c4 + c3 + c1
            if ile < najlepszy:
                najlepszy = ile
                naj_zestaw = [4] * c4 + [3] * c3 + [1] * c1
    return monety_z, naj_zestaw

# --- Uruchomienie programu przez użytkownika ---
W = int(input("Podaj pojemność plecaka W: "))
kwota = int(input("Podaj kwotę do testu nominałów [4, 3, 1]: "))
zestaw = [(10, 60), (20, 100), (30, 120)]
z_ul, z_01 = plecak_zachlanny(zestaw, W)
print(f"Przedmioty (waga, wartość): {zestaw}")
print(f"Plecak ułamkowy (W={W}): {round(z_ul, 2)} zł | Plecak 0/1 zachłanny: {z_01} zł")
if W == 50:
    print("UWAGA: w wersji 0/1 optimum to 220 zł (20kg + 30kg), czyli zachłanność przegrała!")
mz, mo = reszta_zachlanna_vs_opt(kwota)
print(f"Reszta dla {kwota} zł na [4, 3, 1]: zachłannie {mz} ({len(mz)} szt.) vs optimum {mo} ({len(mo)} szt.)")
if len(mz) > len(mo):
    print(f"Kontrprzykład dla {kwota} potwierdzony: zachłanny daje więcej monet!")`
    },
    {
      id: 'kompresja-rle-ascii',
      num: 32,
      cat: 'teksty',
      level: 'Finał',
      title: 'Kompresja RLE i operacje na kodach ASCII',
      summary: 'Kompresuje i dekompresuje napis metodą RLE (z obsługą liczników wielocyfrowych typu 12A) oraz zlicza znaki według przedziałów kodów ASCII (cyfry 48-57, wielkie 65-90, małe 97-122, przesunięcie +/- 32).',
      complexity: 'Złożoność O(n) · Jedno przejście liniowe po napisie.',
      whenToUse: 'Gdy zadanie dotyczy bezstratnej kompresji długich serii takich samych znaków (np. grafika czarno-biała, łańcuchy liter) albo sprawdzania/zamiany wielkości liter przez kody ASCII.',
      steps: [
        'Wczytaj niepusty napis s (np. AAABBBBBBCCCCCCCA).',
        'Ustaw wynik = "", licznik serii licz = 1 oraz indeks i = 1.',
        'Dopóki i < len(s): porównaj bieżący znak s[i] z poprzednim s[i - 1].',
        'Jeśli są takie same, zwiększ licz += 1; w przeciwnym razie dopisz str(licz) + s[i - 1] do wyniku i zresetuj licz = 1.',
        'UWAGA: po zakończeniu pętli dopisz ostatnią grupę str(licz) + s[-1]!',
        'Pokaż dekompresję RLE (z wielocyfrową liczbą!) oraz analizę kodów ASCII (48-57, 65-90, 97-122).'
      ],
      flowchart: {
        nodes: [
          { id: 'start', type: 'oval', col: 1, row: 0, text: ['START'], explain: 'Początek kompresji bezstratnej RLE.' },
          { id: 'io_in', type: 'io', col: 1, row: 1, text: ['Wczytaj napis s'], explain: 'Pobranie tekstu do kompresji i analizy ASCII.' },
          { id: 'op_init', type: 'op', col: 1, row: 2, text: ['wynik = ""; licz = 1', 'i = 1'], explain: 'Pierwszy znak otwiera serię o długości 1.' },
          { id: 'c_loop', type: 'cond', col: 1, row: 3, text: ['i < len(s) ?'], explain: 'Przeglądamy napis od drugiego znaku do końca.' },
          { id: 'c_same', type: 'cond', col: 1, row: 4, text: ['s[i] == s[i-1] ?'], explain: 'Czy bieżący znak przedłuża aktualną serię?' },
          { id: 'op_inc', type: 'op', col: 0, row: 4, text: ['licz += 1'], explain: 'Taki sam znak powiększa długość serii.' },
          { id: 'op_emit', type: 'op', col: 2, row: 4, text: ['wynik += licz + s[i-1]', 'licz = 1'], explain: 'Zmiana znaku: zapisujemy zakończoną grupę i zaczynamy nową o długości 1.' },
          { id: 'op_next', type: 'op', col: 1, row: 5, text: ['i += 1'], explain: 'Przejście do kolejnego znaku.' },
          { id: 'op_last', type: 'op', col: 0, row: 6, text: ['Dopisz ostatnią grupę:', 'str(licz) + s[-1]'], explain: 'UWAGA KONKURSOWA: ostatnia seria kończy się razem z napisem i nie wywołuje gałęzi NIE w pętli!' },
          { id: 'io_out', type: 'io', col: 1, row: 7, text: ['Wypisz wynik RLE', 'i statystykę ASCII'], explain: 'Wyświetlenie kodu RLE, odtworzenia oraz klasyfikacji znaków ASCII.' },
          { id: 'stop', type: 'oval', col: 1, row: 8, text: ['STOP'], explain: 'Koniec algorytmu.' }
        ],
        edges: [
          { from: 'start', to: 'io_in', route: 'down' },
          { from: 'io_in', to: 'op_init', route: 'down' },
          { from: 'op_init', to: 'c_loop', route: 'down' },
          { from: 'c_loop', to: 'op_last', route: 'outer-left-to-left', label: 'NIE' },
          { from: 'c_loop', to: 'c_same', route: 'down', label: 'TAK' },
          { from: 'c_same', to: 'op_inc', route: 'left-to-box', label: 'TAK' },
          { from: 'c_same', to: 'op_emit', route: 'right-to-box', label: 'NIE' },
          { from: 'op_inc', to: 'op_next', route: 'down-merge-top' },
          { from: 'op_emit', to: 'op_next', route: 'down-merge-top' },
          { from: 'op_next', to: 'c_loop', route: 'loop-right' },
          { from: 'op_last', to: 'io_out', route: 'down-to-left' },
          { from: 'io_out', to: 'stop', route: 'down' }
        ]
      },
      pitfalls: [
        { title: 'Zgubienie ostatniej grupy po pętli', testCase: '"AAABBC"', why: 'Bez dopisania str(licz) + s[-1] po wyjściu z pętli wynikiem będzie tylko "3A2B" (zgubione "1C").' },
        { title: 'Dekoder czytający tylko jedną cyfrę licznika', testCase: '"12A2B1C"', why: 'Gdy seria ma >= 10 znaków, trzeba wczytywać całą liczbę (np. "12" = 1*10 + 2), a nie int("1") * "2".' },
        { title: 'Ujemna kompresja i zakres ASCII', testCase: '"ABCD" (4 -> 8 znaków) oraz "ą, ć, ę"', why: 'Bez powtórzeń RLE wydłuża napis dwukrotnie! Ponadto polskie litery mają kody > 127 (Unicode), poza podstawową tablicą ASCII (cyfry 48-57, A-Z 65-90, a-z 97-122).' }
      ],
      dryRun: {
        title: 'Śledzenie kompresji RLE dla "AAABBC" oraz ściąga ASCII',
        note: 'ASCII: cyfry 48-57 ("0"-"9"), wielkie 65-90 ("A"-"Z"), małe 97-122 ("a"-"z"), różnica A->a wynosi +32.',
        headers: ['i', 's[i] vs s[i-1]', 'licz po kroku', 'wynik'],
        rows: [
          ['1', 'A == A', '2', '""'],
          ['2', 'A == A', '3', '""'],
          ['3', 'B != A', '1', '"3A"'],
          ['4', 'B == B', '2', '"3A"'],
          ['5', 'C != B', '1', '"3A2B"'],
          ['po pętli', 'ostatnia grupa C', '1', '"3A2B1C"']
        ]
      },
      howToRun: [
        'Wpisz ciąg znaków do kompresji (np. AAABBBBBBCCCCCCCA albo serię 12 jednakowych liter).',
        'Sprawdź wynik RLE, dekompresję z powrotem do oryginału oraz rozbicie na przedziały kodów ASCII.'
      ],
      inputs: [
        { label: 'Napis do kompresji RLE i analizy ASCII', placeholder: 'np. AAABBBBBBCCCCCCCA', defaultValue: 'AAABBBBBBCCCCCCCA' }
      ],
      presets: [
        { label: 'Klasyczny (AAABBBBBBCCCCCCCA -> 3A6B7C1A)', values: ['AAABBBBBBCCCCCCCA'] },
        { label: 'Seria >= 10 (AAAAAAAAAAAABBC -> 12A2B1C)', values: ['AAAAAAAAAAAABBC'] },
        { label: 'Brak powtórzeń - wydłuża! (ABCD)', values: ['ABCD'] }
      ],
      expectedSample: '3A6B7C1A',
      code: `def kompresuj_rle(tekst):
    if not tekst:
        return ""
    wynik = ""
    licz = 1
    for i in range(1, len(tekst)):
        if tekst[i] == tekst[i - 1]:
            licz += 1
        else:
            wynik += str(licz) + tekst[i - 1]
            licz = 1
    # UWAGA KONKURSOWA: ostatnia seria kończy się wraz z napisem, trzeba ją dopisać po pętli!
    wynik += str(licz) + tekst[-1]
    return wynik

def dekompresuj_rle(kod):
    wynik = ""
    liczba = 0
    for znak in kod:
        if "0" <= znak <= "9":
            # UWAGA KONKURSOWA: budujemy całą liczbę wielocyfrową (np. "12" przed "A")
            liczba = liczba * 10 + (ord(znak) - ord("0"))
        else:
            wynik += znak * liczba
            liczba = 0
    return wynik

def analiza_ascii(tekst):
    cyfry = wielkie = male = inne = 0
    zamieniony = ""
    for z in tekst:
        kod = ord(z)
        if 48 <= kod <= 57:
            cyfry += 1
            zamieniony += z
        elif 65 <= kod <= 90:
            wielkie += 1
            zamieniony += chr(kod + 32)  # A (65) -> a (97): różnica +32
        elif 97 <= kod <= 122:
            male += 1
            zamieniony += chr(kod - 32)  # a (97) -> A (65): różnica -32
        else:
            inne += 1
            zamieniony += z
    return cyfry, wielkie, male, inne, zamieniony

# --- Uruchomienie programu przez użytkownika ---
napis = input("Podaj napis do kompresji RLE i analizy ASCII: ")
if not napis:
    print("Podaj niepusty napis.")
else:
    rle = kompresuj_rle(napis)
    odtworzony = dekompresuj_rle(rle)
    cyf, wie, mal, inn, zam = analiza_ascii(napis)
    print(f"RLE: {rle} (długość {len(napis)} -> {len(rle)})")
    print(f"Po dekompresji: {odtworzony} (zgodność: {odtworzony == napis})")
    print(f"ASCII -> cyfry(48-57): {cyf}, wielkie(65-90): {wie}, małe(97-122): {mal}, inne: {inn}")
    print(f"Zamiana wielkości (+/- 32): {zam}")`
    }
  ];

  // --- Wspólny generator schematów blokowych SVG i diagramów tekstowych ---
  const escXml = val => String(val == null ? '' : val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const SHAPE_DIMS = {
    oval: { w: 132, h: 38, sideW: 66, fill: '#EEF7F2', stroke: '#0F6244', text: '#0F6244', bold: true },
    io: { w: 188, h: 46, skew: 14, sideW: 87, fill: '#EBF1FA', stroke: '#1B3B6F', text: '#141923', bold: false },
    op: { w: 188, h: 46, sideW: 94, fill: '#F4F1EA', stroke: '#4A5362', text: '#141923', bold: false },
    cond: { w: 180, h: 60, sideW: 90, fill: '#FBF2EC', stroke: '#B44312', text: '#7C2D12', bold: true }
  };

  const COL_STEP = 232;
  const ROW_STEP = 88;

  const getPortCoords = (geo, dir) => {
    const halfH = geo.dim.h / 2;
    if (dir === 'top') return { x: geo.cx, y: geo.cy - halfH };
    if (dir === 'bottom') return { x: geo.cx, y: geo.cy + halfH };
    if (dir === 'left') return { x: geo.cx - geo.dim.sideW, y: geo.cy };
    return { x: geo.cx + geo.dim.sideW, y: geo.cy };
  };

  const computeEdgeGeometry = (edge, nodeGeo, bounds) => {
    const from = nodeGeo[edge.from];
    const to = nodeGeo[edge.to];
    if (!from || !to) return null;

    const lane = Number(edge.lane || 0);
    const route = edge.route || 'down';
    const pts = [];
    let endDir = 'down';
    let labelPos = null;

    const pBottomFrom = getPortCoords(from, 'bottom');
    const pTopFrom = getPortCoords(from, 'top');
    const pLeftFrom = getPortCoords(from, 'left');
    const pRightFrom = getPortCoords(from, 'right');

    const pTopTo = getPortCoords(to, 'top');
    const pLeftTo = getPortCoords(to, 'left');
    const pRightTo = getPortCoords(to, 'right');

    const outerLeftX = bounds.minBoxX - 24 - lane * 16;
    const outerRightX = bounds.maxBoxX + 24 + lane * 16;

    if (route === 'down') {
      pts.push(pBottomFrom, pTopTo);
      endDir = 'down';
      labelPos = { x: pBottomFrom.x, y: (pBottomFrom.y + pTopTo.y) / 2 };
    } else if (route === 'right-down') {
      pts.push(pRightFrom, { x: pTopTo.x, y: pRightFrom.y }, pTopTo);
      endDir = 'down';
      labelPos = { x: pRightFrom.x + 24, y: pRightFrom.y - 12 };
    } else if (route === 'left-down') {
      pts.push(pLeftFrom, { x: pTopTo.x, y: pLeftFrom.y }, pTopTo);
      endDir = 'down';
      labelPos = { x: pLeftFrom.x - 24, y: pLeftFrom.y - 12 };
    } else if (route === 'right-to-box') {
      pts.push(pRightFrom, pLeftTo);
      endDir = 'right';
      labelPos = { x: (pRightFrom.x + pLeftTo.x) / 2, y: pRightFrom.y - 12 };
    } else if (route === 'left-to-box') {
      pts.push(pLeftFrom, pRightTo);
      endDir = 'left';
      labelPos = { x: (pLeftFrom.x + pRightTo.x) / 2, y: pLeftFrom.y - 12 };
    } else if (route === 'down-to-left') {
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 16 };
    } else if (route === 'down-to-right') {
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 16 };
    } else if (route === 'down-merge-top') {
      const mergeY = pTopTo.y - 15;
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: mergeY }, { x: pTopTo.x, y: mergeY }, pTopTo);
      endDir = 'down';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 15 };
    } else if (route === 'loop-left') {
      const gutterX = Math.min(from.cx, to.cx) - 115 - lane * 14;
      pts.push(pLeftFrom, { x: gutterX, y: pLeftFrom.y }, { x: gutterX, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pLeftFrom.x - 24, y: pLeftFrom.y - 12 };
    } else if (route === 'loop-right') {
      pts.push(pRightFrom, { x: outerRightX, y: pRightFrom.y }, { x: outerRightX, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pRightFrom.x + 24, y: pRightFrom.y - 12 };
    } else if (route === 'gutter-right-to-left') {
      const gutterX = from.cx + 115;
      pts.push(pRightFrom, { x: gutterX, y: pRightFrom.y }, { x: gutterX, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pRightFrom.x + 18, y: pRightFrom.y - 12 };
    } else if (route === 'gutter-left-to-right') {
      const gutterX = from.cx - 115;
      pts.push(pLeftFrom, { x: gutterX, y: pLeftFrom.y }, { x: gutterX, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pLeftFrom.x - 18, y: pLeftFrom.y - 12 };
    } else if (route === 'loop-bottom-left') {
      const dropY = pBottomFrom.y + 18;
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: dropY }, { x: outerLeftX, y: dropY }, { x: outerLeftX, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 10 };
    } else if (route === 'loop-bottom-outer-left') {
      const dropY = pBottomFrom.y + 18;
      const innerLeftRail = bounds.minBoxX - 16 - lane * 14;
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: dropY }, { x: innerLeftRail, y: dropY }, { x: innerLeftRail, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 10 };
    } else if (route === 'outer-right-to-right') {
      const innerRightRail = bounds.maxBoxX + 16;
      pts.push(pRightFrom, { x: innerRightRail, y: pRightFrom.y }, { x: innerRightRail, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pRightFrom.x + 18, y: pRightFrom.y - 12 };
    } else if (route === 'down-join-right') {
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: pRightTo.y });
      endDir = 'none';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 16 };
    } else if (route === 'loop-bottom-col-right') {
      const dropY = pBottomFrom.y + 18;
      const colRightX = to.cx + COL_STEP;
      pts.push(pBottomFrom, { x: pBottomFrom.x, y: dropY }, { x: colRightX, y: dropY }, { x: colRightX, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pBottomFrom.x, y: pBottomFrom.y + 10 };
    } else if (route === 'loop-up-merge-top') {
      const upY = pTopTo.y - 18;
      pts.push(pTopFrom, { x: pTopFrom.x, y: upY }, { x: pTopTo.x, y: upY }, pTopTo);
      endDir = 'down';
      labelPos = { x: pTopFrom.x, y: upY - 8 };
    } else if (route === 'bypass-right-to-right') {
      pts.push(pRightFrom, { x: outerRightX, y: pRightFrom.y }, { x: outerRightX, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pRightFrom.x + 24, y: pRightFrom.y - 12 };
    } else if (route === 'bypass-left-to-left') {
      pts.push(pLeftFrom, { x: outerLeftX, y: pLeftFrom.y }, { x: outerLeftX, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pLeftFrom.x - 24, y: pLeftFrom.y - 12 };
    } else if (route === 'bypass-right-to-top') {
      const mergeY = pTopTo.y - 16;
      pts.push(pRightFrom, { x: outerRightX, y: pRightFrom.y }, { x: outerRightX, y: mergeY }, { x: pTopTo.x, y: mergeY }, pTopTo);
      endDir = 'down';
      labelPos = { x: pRightFrom.x + 24, y: pRightFrom.y - 12 };
    } else if (route === 'gutter-right-to-top') {
      const gutterX = from.cx + 115;
      const mergeY = pTopTo.y - 16;
      pts.push(pRightFrom, { x: gutterX, y: pRightFrom.y }, { x: gutterX, y: mergeY }, { x: pTopTo.x, y: mergeY }, pTopTo);
      endDir = 'down';
      labelPos = { x: pRightFrom.x + 18, y: pRightFrom.y - 12 };
    } else if (route === 'gutter-right-to-right') {
      const gutterX = from.cx + 115;
      pts.push(pRightFrom, { x: gutterX, y: pRightFrom.y }, { x: gutterX, y: pRightTo.y }, pRightTo);
      endDir = 'left';
      labelPos = { x: pRightFrom.x + 18, y: pRightFrom.y - 12 };
    } else if (route === 'outer-left-to-left') {
      pts.push(pLeftFrom, { x: outerLeftX, y: pLeftFrom.y }, { x: outerLeftX, y: pLeftTo.y }, pLeftTo);
      endDir = 'right';
      labelPos = { x: pLeftFrom.x - 24, y: pLeftFrom.y - 12 };
    } else if (route === 'outer-right-to-top') {
      const innerRightRail = bounds.maxBoxX + 16;
      const mergeY = pTopTo.y - 15;
      pts.push(pRightFrom, { x: innerRightRail, y: pRightFrom.y }, { x: innerRightRail, y: mergeY }, { x: pTopTo.x, y: mergeY }, pTopTo);
      endDir = 'down';
      labelPos = { x: pRightFrom.x + 18, y: pRightFrom.y - 12 };
    } else {
      pts.push(pBottomFrom, pTopTo);
      endDir = 'down';
      labelPos = { x: pBottomFrom.x, y: (pBottomFrom.y + pTopTo.y) / 2 };
    }

    return { pts, endDir, labelPos, label: edge.label || '' };
  };

  const renderArrowHead = (tip, dir) => {
    const len = 7.5;
    const half = 4.2;
    let p1;
    let p2;
    if (dir === 'down') {
      p1 = `${(tip.x - half).toFixed(1)},${(tip.y - len).toFixed(1)}`;
      p2 = `${(tip.x + half).toFixed(1)},${(tip.y - len).toFixed(1)}`;
    } else if (dir === 'right') {
      p1 = `${(tip.x - len).toFixed(1)},${(tip.y - half).toFixed(1)}`;
      p2 = `${(tip.x - len).toFixed(1)},${(tip.y + half).toFixed(1)}`;
    } else if (dir === 'left') {
      p1 = `${(tip.x + len).toFixed(1)},${(tip.y - half).toFixed(1)}`;
      p2 = `${(tip.x + len).toFixed(1)},${(tip.y + half).toFixed(1)}`;
    } else {
      p1 = `${(tip.x - half).toFixed(1)},${(tip.y + len).toFixed(1)}`;
      p2 = `${(tip.x + half).toFixed(1)},${(tip.y + len).toFixed(1)}`;
    }
    return `<polygon points="${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${p1} ${p2}" fill="#334155"/>`;
  };

  const renderNodeShape = (geo, interactive) => {
    const { node, cx, cy, dim } = geo;
    const hw = dim.w / 2;
    const hh = dim.h / 2;
    let shapeSvg = '';
    if (node.type === 'oval') {
      shapeSvg = `<rect x="${(cx - hw).toFixed(1)}" y="${(cy - hh).toFixed(1)}" width="${dim.w}" height="${dim.h}" rx="${hh}" ry="${hh}" fill="${dim.fill}" stroke="${dim.stroke}" stroke-width="2.1"/>`;
    } else if (node.type === 'io') {
      const sk = dim.skew;
      const pts = [
        `${(cx - hw + sk).toFixed(1)},${(cy - hh).toFixed(1)}`,
        `${(cx + hw).toFixed(1)},${(cy - hh).toFixed(1)}`,
        `${(cx + hw - sk).toFixed(1)},${(cy + hh).toFixed(1)}`,
        `${(cx - hw).toFixed(1)},${(cy + hh).toFixed(1)}`
      ].join(' ');
      shapeSvg = `<polygon points="${pts}" fill="${dim.fill}" stroke="${dim.stroke}" stroke-width="2"/>`;
    } else if (node.type === 'cond') {
      const pts = [
        `${cx.toFixed(1)},${(cy - hh).toFixed(1)}`,
        `${(cx + hw).toFixed(1)},${cy.toFixed(1)}`,
        `${cx.toFixed(1)},${(cy + hh).toFixed(1)}`,
        `${(cx - hw).toFixed(1)},${cy.toFixed(1)}`
      ].join(' ');
      shapeSvg = `<polygon points="${pts}" fill="${dim.fill}" stroke="${dim.stroke}" stroke-width="2"/>`;
    } else {
      shapeSvg = `<rect x="${(cx - hw).toFixed(1)}" y="${(cy - hh).toFixed(1)}" width="${dim.w}" height="${dim.h}" rx="7" fill="${dim.fill}" stroke="${dim.stroke}" stroke-width="2"/>`;
    }

    const lines = Array.isArray(node.text) ? node.text : [String(node.text || '')];
    const fontSize = node.type === 'oval' ? 12.5 : (node.type === 'cond' ? 11.2 : 11.3);
    const lineH = 14;
    const firstY = cy - ((lines.length - 1) * lineH) / 2 + 4;
    const textSvg = lines.map((line, i) =>
      `<text x="${cx.toFixed(1)}" y="${(firstY + i * lineH).toFixed(1)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="${dim.bold ? '700' : '600'}" fill="${dim.text}">${escXml(line)}</text>`
    ).join('');

    if (!interactive) {
      return `<g class="py-flow-node-static">${shapeSvg}${textSvg}</g>`;
    }
    const labelText = lines.join(' ');
    return `<g class="py-flow-node" data-node-id="${escXml(node.id)}" tabindex="0" role="button" aria-label="${escXml(labelText)}">${shapeSvg}${textSvg}</g>`;
  };

  function renderFlowchartSvg(algo, options) {
    const opts = options || {};
    const interactive = Boolean(opts.interactive);
    const fc = algo && algo.flowchart;
    if (!fc || !Array.isArray(fc.nodes) || !fc.nodes.length) return '';

    const nodeGeo = {};
    let minBoxX = Infinity;
    let maxBoxX = -Infinity;
    let minBoxY = Infinity;
    let maxBoxY = -Infinity;

    for (const node of fc.nodes) {
      const dim = SHAPE_DIMS[node.type] || SHAPE_DIMS.op;
      const cx = node.col * COL_STEP;
      const cy = node.row * ROW_STEP;
      nodeGeo[node.id] = { node, cx, cy, dim };
      minBoxX = Math.min(minBoxX, cx - dim.w / 2);
      maxBoxX = Math.max(maxBoxX, cx + dim.w / 2);
      minBoxY = Math.min(minBoxY, cy - dim.h / 2);
      maxBoxY = Math.max(maxBoxY, cy + dim.h / 2);
    }

    const bounds = { minBoxX, maxBoxX, minBoxY, maxBoxY };
    const edgeGeos = [];
    let minX = minBoxX;
    let maxX = maxBoxX;
    let minY = minBoxY;
    let maxY = maxBoxY;

    for (const edge of fc.edges || []) {
      const eg = computeEdgeGeometry(edge, nodeGeo, bounds);
      if (!eg) continue;
      edgeGeos.push(eg);
      for (const p of eg.pts) {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        maxY = Math.max(maxY, p.y);
      }
      if (eg.labelPos && eg.label) {
        minX = Math.min(minX, eg.labelPos.x - 18);
        maxX = Math.max(maxX, eg.labelPos.x + 18);
        minY = Math.min(minY, eg.labelPos.y - 14);
        maxY = Math.max(maxY, eg.labelPos.y + 10);
      }
    }

    const padX = interactive ? 20 : 28;
    const headerH = interactive ? 16 : 52;
    const legendH = interactive ? 16 : 56;
    const diagW = maxX - minX + padX * 2;
    const totalW = Math.max(diagW, interactive ? 320 : 620);
    const totalH = (maxY - minY) + headerH + legendH;
    const offsetX = padX - minX + (totalW - diagW) / 2;
    const offsetY = headerH - minY;

    const edgesSvg = edgeGeos.map(eg => {
      const shiftedPts = eg.pts.map(p => ({ x: p.x + offsetX, y: p.y + offsetY }));
      const ptsAttr = shiftedPts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const tip = shiftedPts[shiftedPts.length - 1];
      const lineSvg = `<polyline points="${ptsAttr}" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>`;
      const arrowSvg = eg.endDir === 'none' ? '' : renderArrowHead(tip, eg.endDir);
      let labelSvg = '';
      if (eg.label && eg.labelPos) {
        const lx = eg.labelPos.x + offsetX;
        const ly = eg.labelPos.y + offsetY;
        const isTak = eg.label === 'TAK';
        const fg = isTak ? '#0F6244' : '#B44312';
        const bd = isTak ? '#A7F3D0' : '#FDBA74';
        labelSvg = `<rect x="${(lx - 15).toFixed(1)}" y="${(ly - 9).toFixed(1)}" width="30" height="16" rx="4" fill="#FAF8F4" stroke="${bd}" stroke-width="1"/>` +
          `<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="${fg}">${escXml(eg.label)}</text>`;
      }
      return `${lineSvg}${arrowSvg}${labelSvg}`;
    }).join('');

    const shiftedGeo = {};
    for (const [id, geo] of Object.entries(nodeGeo)) {
      shiftedGeo[id] = { ...geo, cx: geo.cx + offsetX, cy: geo.cy + offsetY };
    }
    const nodesSvg = fc.nodes.map(n => renderNodeShape(shiftedGeo[n.id], interactive)).join('');

    if (interactive) {
      return `<svg class="py-flow-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW.toFixed(0)} ${totalH.toFixed(0)}" role="group" aria-label="${escXml('Interaktywny schemat blokowy: ' + algo.title)}">${edgesSvg}${nodesSvg}</svg>`;
    }

    const titleText = `#${algo.num}. ${algo.title}`;
    const titleFontSize = titleText.length > 58 ? 13 : 14.5;
    const titleMinW = Math.ceil(titleText.length * (titleFontSize * 0.54) + 56);
    const svgW = Math.max(totalW, titleMinW);
    const extraX = (svgW - totalW) / 2;
    const padEdgesSvg = extraX > 0 ? edgesSvg : edgesSvg;
    const bodyGroup = extraX > 0
      ? `<g transform="translate(${extraX.toFixed(1)}, 0)">${padEdgesSvg}${nodesSvg}</g>`
      : `${edgesSvg}${nodesSvg}`;
    const legendY = totalH - 34;
    const legendItems = [
      { kind: 'oval', label: 'START / STOP', fill: '#EEF7F2', stroke: '#0F6244', w: 22 },
      { kind: 'io', label: 'Wejście / Wyjście', fill: '#EBF1FA', stroke: '#1B3B6F', w: 22 },
      { kind: 'op', label: 'Operacja', fill: '#F4F1EA', stroke: '#4A5362', w: 22 },
      { kind: 'cond', label: 'Warunek (TAK/NIE)', fill: '#FBF2EC', stroke: '#B44312', w: 20 }
    ];
    const colSpan = (svgW - 40) / legendItems.length;
    const legendSvg = legendItems.map((it, idx) => {
      const ix = 24 + idx * colSpan;
      let icon = '';
      if (it.kind === 'oval') {
        icon = `<rect x="${ix.toFixed(1)}" y="${legendY}" width="22" height="14" rx="7" fill="${it.fill}" stroke="${it.stroke}" stroke-width="1.6"/>`;
      } else if (it.kind === 'io') {
        icon = `<polygon points="${(ix + 4).toFixed(1)},${legendY} ${(ix + 22).toFixed(1)},${legendY} ${(ix + 18).toFixed(1)},${legendY + 14} ${ix.toFixed(1)},${legendY + 14}" fill="${it.fill}" stroke="${it.stroke}" stroke-width="1.6"/>`;
      } else if (it.kind === 'cond') {
        icon = `<polygon points="${(ix + 11).toFixed(1)},${legendY} ${(ix + 21).toFixed(1)},${legendY + 7} ${(ix + 11).toFixed(1)},${legendY + 14} ${(ix + 1).toFixed(1)},${legendY + 7}" fill="${it.fill}" stroke="${it.stroke}" stroke-width="1.6"/>`;
      } else {
        icon = `<rect x="${ix.toFixed(1)}" y="${legendY}" width="22" height="14" rx="3" fill="${it.fill}" stroke="${it.stroke}" stroke-width="1.6"/>`;
      }
      return `${icon}<text x="${(ix + 28).toFixed(1)}" y="${legendY + 11}" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#334155">${escXml(it.label)}</text>`;
    }).join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW.toFixed(0)} ${totalH.toFixed(0)}" width="${svgW.toFixed(0)}" height="${totalH.toFixed(0)}" role="img" aria-label="${escXml('Schemat blokowy: ' + algo.title)}">` +
      `<rect width="100%" height="100%" rx="12" fill="#FAF8F4" stroke="#CBD5E1" stroke-width="1.5"/>` +
      `<text x="${(svgW / 2).toFixed(1)}" y="26" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${titleFontSize}" font-weight="700" fill="#0F172A">${escXml(titleText)}</text>` +
      `<line x1="20" y1="38" x2="${(svgW - 20).toFixed(1)}" y2="38" stroke="#E2E8F0" stroke-width="1"/>` +
      `${bodyGroup}` +
      `<line x1="20" y1="${legendY - 10}" x2="${(svgW - 20).toFixed(1)}" y2="${legendY - 10}" stroke="#E2E8F0" stroke-width="1"/>` +
      `${legendSvg}` +
      `</svg>`;
  }

  function renderTextFlowchart(algo) {
    const fc = algo && algo.flowchart;
    if (!fc || !Array.isArray(fc.nodes)) return '';
    const byId = Object.fromEntries(fc.nodes.map(n => [n.id, n]));
    const outs = {};
    for (const edge of fc.edges || []) {
      if (!outs[edge.from]) outs[edge.from] = [];
      outs[edge.from].push(edge);
    }
    const fmtNode = node => {
      const txt = (node.text || []).join(' ');
      if (node.type === 'oval') return `(( ${txt} ))`;
      if (node.type === 'io') return `/ ${txt} /`;
      if (node.type === 'cond') return `< ${txt} >`;
      return `[ ${txt} ]`;
    };
    const ordered = [...fc.nodes].sort((a, b) => (a.row - b.row) || (a.col - b.col));
    const lines = [];
    for (const node of ordered) {
      const edges = outs[node.id] || [];
      if (!edges.length) {
        lines.push(`${fmtNode(node)}`);
      } else {
        for (const e of edges) {
          const target = byId[e.to];
          const arrow = e.label ? `--(${e.label})-->` : '-------->';
          lines.push(`${fmtNode(node)}  ${arrow}  ${target ? fmtNode(target) : e.to}`);
        }
      }
    }
    return lines.join('\n');
  }

  window.KURATORYJNY_PYTHON_ALGO = {
    categories,
    algorithms,
    renderFlowchartSvg,
    renderTextFlowchart
  };
})();
