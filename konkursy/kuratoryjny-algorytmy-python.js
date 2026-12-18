/* 19 klasycznych algorytmów konkursowych w czystym Pythonie 3 (bez bibliotek).
 * Poziom: klasa 8 / początek liceum, funkcje def + wywołania z input(),
 * komentarze linia po linii oraz zestawy danych testowych. */
(() => {
  'use strict';

  const categories = {
    all: 'Wszystkie (19)',
    systemy: '1. Systemy liczbowe i obliczenia',
    liczby: '2. Liczby, cyfry i dzielniki',
    klasyczne: '3. NWD, NWW, porównywanie i zachłanne',
    teksty: '4. Teksty i szyfry'
  };

  const algorithms = [
    {
      id: 'dec-to-base',
      num: 1,
      cat: 'systemy',
      title: 'Z dziesiętnego na dowolny system liczbowy',
      summary: 'Zamienia liczbę całkowitą nieujemną z systemu dziesiętnego na system o podstawie od 2 do 16 (np. dwójkowy, ósemkowy, szesnastkowy).',
      complexity: 'Złożoność O(log n) · Pewniak konkursowy: dzielenie całkowite // i reszta % w pętli.',
      howToRun: [
        'W pierwszym polu wpisz liczbę dziesiętną (np. 255), a w drugim podstawę docelową od 2 do 16 (np. 2, 8 lub 16).',
        'Kliknij „Uruchom w Pythonie”, aby zobaczyć kolejne reszty z dzielenia i gotowy wynik.'
      ],
      inputs: [
        { label: 'Liczba dziesiętna (n >= 0)', placeholder: 'np. 255', defaultValue: '255' },
        { label: 'Podstawa systemu (2..16)', placeholder: 'np. 16', defaultValue: '16' }
      ],
      presets: [
        { label: '255 na HEX (16)', values: ['255', '16'] },
        { label: '45 na BIN (2)', values: ['45', '2'] },
        { label: 'Przypadek brzegowy: 0 na BIN', values: ['0', '2'] }
      ],
      expectedSample: 'FF',
      code: `def z_dziesietnego(liczba, podstawa):
    # Zestaw wszystkich możliwych cyfr dla systemów od 2 do 16
    cyfry = "0123456789ABCDEF"
    # Przypadek szczególny: zero w każdym systemie zapisujemy jako "0"
    if liczba == 0:
        return "0"
    wynik = ""  # Tu będziemy doklejać kolejne cyfry od lewej strony
    while liczba > 0:
        reszta = liczba % podstawa      # Reszta daje następną cyfrę od końca
        wynik = cyfry[reszta] + wynik   # Doklejamy cyfrę na początek napisu
        liczba = liczba // podstawa     # Dzielimy całkowicie, ucinając resztę
    return wynik

# --- Uruchomienie programu przez użytkownika ---
n = int(input("Podaj liczbę dziesiętną (>= 0): "))
p = int(input("Podaj podstawę systemu (od 2 do 16): "))
if n < 0 or p < 2 or p > 16:
    print("Błąd: podaj liczbę >= 0 oraz podstawę z zakresu 2..16.")
else:
    print(f"Liczba {n} w systemie o podstawie {p} to: {z_dziesietnego(n, p)}")`
    },
    {
      id: 'kwadratowa',
      num: 2,
      cat: 'systemy',
      title: 'Pierwiastki funkcji kwadratowej',
      summary: 'Oblicza wyróżnik delta = b^2 - 4ac i wyznacza miejsca zerowe równania ax^2 + bx + c = 0 (z obsługą równania liniowego dla a = 0).',
      complexity: 'Złożoność O(1) · Instrukcje warunkowe if/elif/else i obsługa przypadku a = 0.',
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
        { label: 'Brak pierwiastków (1, 0, 4)', values: ['1', '0', '4'] }
      ],
      expectedSample: 'x1 = 2.0, x2 = 3.0',
      code: `def pierwiastki_kwadratowe(a, b, c):
    # Najpierw sprawdzamy, czy równanie w ogóle jest kwadratowe (a != 0)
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
      title: 'Pierwiastkowanie (algorytm Newtona-Raphsona)',
      summary: 'Wyznacza przybliżony pierwiastek kwadratowy z liczby metodą kolejnych średnich (babilońską / Newtona-Raphsona) do zadanej dokładności.',
      complexity: 'Złożoność O(log(1/eps)) · Klasyczna metoda iteracyjna z warunkiem zatrzymania pętli.',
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
    # Dla zera pierwiastek wynosi dokładnie 0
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
      title: 'Schemat Hornera',
      summary: 'Oblicza wartość wielomianu (albo zamienia liczbę z systemu o podstawie x na dziesiętny) w czasie liniowym bez wielokrotnego potęgowania.',
      complexity: 'Złożoność O(n) · Tylko 1 mnożenie i 1 dodawanie na każdy współczynnik.',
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
    # Zaczynamy od pierwszego współczynnika (najwyższa potęga)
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
      title: 'Potęgowanie szybkie',
      summary: 'Oblicza a^n znacznie szybciej niż zwykła pętla mnożąca n razy, wykorzystując dzielenie wykładnika przez 2.',
      complexity: 'Złożoność O(log n) · Dla n = 1024 wystarczy około 10 kroków zamiast 1024.',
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
        # Jeśli wykładnik jest nieparzysty, mnożymy wynik przez aktualną podstawę a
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
      title: 'Suma cyfr w Pythonie',
      summary: 'Oblicza sumę cyfr oraz liczbę cyfr podanej liczby całkowitej metodą matematyczną (% 10 oraz // 10) bez zamiany na tekst.',
      complexity: 'Złożoność O(liczba cyfr) · Identyczny schemat jak zad. 11 z arkusza pomorskiego.',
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
    # Dla liczb ujemnych bierzemy wartość bezwzględną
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
      title: 'Liczby doskonałe w Pythonie',
      summary: 'Sprawdza, czy liczba jest równa sumie wszystkich swoich dzielników właściwych (mniejszych od niej samej), np. 6 = 1 + 2 + 3.',
      complexity: 'Złożoność O(n) (lub O(√n) przy parach dzielników) · Świetne ćwiczenie na pętle z warunkiem podzielności.',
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
    # Sprawdzamy dzielniki od 1 do połowy liczby (większe oprócz samej n nie istnieją)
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
      title: 'Ciąg Fibonacciego w Pythonie',
      summary: 'Wypisuje n kolejnych wyrazów ciągu Fibonacciego w wersji iteracyjnej (bez powolnej rekurencji), gdzie F(1)=1, F(2)=1, a każdy kolejny to suma dwóch poprzednich.',
      complexity: 'Złożoność O(n) · Szybka wersja iteracyjna z dwiema zmiennymi pomocniczymi.',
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
        nastepny = a + b  # Kolejny wyraz to suma dwóch poprzednich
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
      title: 'Czy pierwsza w Pythonie',
      summary: 'Sprawdza, czy liczba ma dokładnie dwa dzielniki (1 i samą siebie), przerywając pętlę na pierwiastku z n.',
      complexity: 'Złożoność O(√n) · Warunek d * d <= n pozwala zbadać duże liczby bez sprawdzania do końca.',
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
    # Szukamy dzielnika tylko do pierwiastka z n (warunek d * d <= n bez ułamków)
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
      title: 'Faktoryzacja liczby (rozkład na czynniki pierwsze)',
      summary: 'Rozkłada dowolną liczbę całkowitą >= 2 na iloczyn liczb pierwszych, wypisując je rosnąco.',
      complexity: 'Złożoność O(√n) · Wykorzystuje dzielenie wielokrotne przez ten sam czynnik przed zwiększeniem d.',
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
    # Jeśli po pętli zostało n > 1, to samo n jest ostatnim czynnikiem pierwszym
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
      title: 'Sito Eratostenesa w Pythonie',
      summary: 'Wyznacza wszystkie liczby pierwsze w przedziale od 2 do n poprzez wykreślanie wielokrotności kolejnych liczb pierwszych.',
      complexity: 'Złożoność O(n log log n) · Najszybszy klasyczny sposób znajdowania wielu liczb pierwszych naraz.',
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
    # Tworzymy tablicę wartości True; indeks oznacza konkretną liczbę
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
      title: 'Algorytm Euklidesa (wersja z odejmowaniem)',
      summary: 'Wyznacza NWD(a, b) przez wielokrotne odejmowanie mniejszej liczby od większej, aż obie staną się równe (wypisuje ślad kroków).',
      complexity: 'Złożoność O(max(a, b)) · Częsta na schematach blokowych, lecz wolniejsza przy dużej różnicy liczb.',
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
    # Dopóki liczby są różne, od większej odejmujemy mniejszą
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
      cat: 'klasyczne',
      title: 'NWD w Pythonie (szybki Euklides z modulo %)',
      summary: 'Zastępuje wielokrotne odejmowanie jedną resztą z dzielenia (a % b), dzięki czemu działa błyskawicznie nawet dla milionowych liczb.',
      complexity: 'Złożoność O(log min(a, b)) · Obowiązkowy wzorzec na zadania czasowe i Pythona.',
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
        reszta = a % b  # Liczymy resztę z dzielenia a przez b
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
      cat: 'klasyczne',
      title: 'NWW w Pythonie (najmniejsza wspólna wielokrotność)',
      summary: 'Oblicza NWW(a, b) ze wzoru (a // NWD(a, b)) * b, wykorzystując funkcję NWD jako podprogram.',
      complexity: 'Złożoność O(log min(a, b)) · Dzielenie przed mnożeniem zapobiega zbędnemu powiększaniu liczb.',
      howToRun: [
        'Podaj dwie liczby nieujemne a i b (np. 24 i 30 z arkuszy kuratoryjnych).',
        'Sprawdź zarówno NWD, jak i wynikową najmniejszą wspólną wielokrotność.'
      ],
      inputs: [
        { label: 'Liczba a (>= 0)', placeholder: 'np. 24', defaultValue: '24' },
        { label: 'Liczba b (>= 0)', placeholder: 'np. 30', defaultValue: '30' }
      ],
      presets: [
        { label: 'Zadanie z arkusza (24, 30)', values: ['24', '30'] },
        { label: 'Liczby względnie pierwsze (7, 9)', values: ['7', '9'] },
        { label: 'Przypadek brzegowy: (12, 0)', values: ['12', '0'] }
      ],
      expectedSample: 'NWW(24, 30) = 120',
      code: `def nwd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def nww(a, b):
    # Jeśli którakolwiek liczba to 0, NWW wynosi 0
    if a == 0 or b == 0:
        return 0
    # Najpierw dzielimy przez NWD, a dopiero potem mnożymy przez b
    return (a // nwd(a, b)) * b

# --- Uruchomienie programu przez użytkownika ---
x = int(input("Podaj liczbę a (>= 0): "))
y = int(input("Podaj liczbę b (>= 0): "))
if x < 0 or y < 0:
    print("Podaj liczby nieujemne (>= 0).")
else:
    print(f"NWD({x}, {y}) = {nwd(x, y)}")
    print(f"NWW({x}, {y}) = {nww(x, y)}")`
    },
    {
      id: 'porownanie-3-liczb',
      num: 15,
      cat: 'klasyczne',
      title: 'Porównanie 3 liczb',
      summary: 'Wyznacza najmniejszą, środkową i największą spośród trzech podanych liczb za pomocą samych porównań warunkowych.',
      complexity: 'Złożoność O(1) · Klasyczna logika if/elif oraz algorytm szukania maksimum/minimum.',
      howToRun: [
        'Wpisz dowolne trzy liczby całkowite (mogą się powtarzać albo być ujemne).',
        'Zobacz minimum, maksimum oraz kolejność rosnącą wszystkich trzech liczb.'
      ],
      inputs: [
        { label: 'Liczba a', placeholder: 'np. 14', defaultValue: '14' },
        { label: 'Liczba b', placeholder: 'np. 5', defaultValue: '5' },
        { label: 'Liczba c', placeholder: 'np. 29', defaultValue: '29' }
      ],
      presets: [
        { label: 'Różne (14, 5, 29)', values: ['14', '5', '29'] },
        { label: 'Ujemne (-3, -10, 0)', values: ['-3', '-10', '0'] },
        { label: 'Równe (8, 8, 2)', values: ['8', '8', '2'] }
      ],
      expectedSample: 'Rosnąco: 5, 14, 29',
      code: `def porownaj_trzy(a, b, c):
    # Szukamy maksimum ręcznie (bez wbudowanego max)
    najwieksza = a
    if b > najwieksza:
        najwieksza = b
    if c > najwieksza:
        najwieksza = c

    # Szukamy minimum ręcznie (bez wbudowanego min)
    najmniejsza = a
    if b < najmniejsza:
        najmniejsza = b
    if c < najmniejsza:
        najmniejsza = c

    # Środkową wyznaczamy prostym odejmowaniem (albo przez zamiany par)
    srodkowa = (a + b + c) - najmniejsza - najwieksza
    return najmniejsza, srodkowa, najwieksza

# --- Uruchomienie programu przez użytkownika ---
x = int(input("Podaj pierwszą liczbę: "))
y = int(input("Podaj drugą liczbę: "))
z = int(input("Podaj trzecią liczbę: "))
mini, mid, maks = porownaj_trzy(x, y, z)
print(f"Najmniejsza: {mini}, Największa: {maks}")
print(f"Rosnąco: {mini}, {mid}, {maks}")`
    },
    {
      id: 'wydawanie-reszty',
      num: 16,
      cat: 'klasyczne',
      title: 'Programowanie zachłanne: wydawanie reszty',
      summary: 'Wydaje zadaną kwotę w polskich złotych jak najmniejszą liczbą banknotów i monet, biorąc zawsze największy możliwy nominał.',
      complexity: 'Złożoność O(liczba nominałów) · Wzór na konkursowe pytania o minimalną liczbę banknotów/monet.',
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
    # Polskie nominały ułożone ściśle malejąco (od największego)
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
      title: 'Czy palindrom w Pythonie',
      summary: 'Sprawdza metodą dwóch wskaźników (od początku i od końca), czy wyraz lub zdanie czytane wspak brzmi tak samo (po pominięciu spacji i wielkości liter).',
      complexity: 'Złożoność O(n) · Nie tworzy kopii całego tekstu i kończy pracę przy pierwszym niedopasowaniu.',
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

    # Dwa wskaźniki: lewy idzie od początku, prawy od końca napisu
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
      title: 'Czy anagramy w Pythonie',
      summary: 'Sprawdza z użyciem prostego zliczania liter w słowniku, czy oba napisy składają się z dokładnie tych samych znaków w innej kolejności.',
      complexity: 'Złożoność O(n) · Zliczanie wystąpień znaków bez konieczności sortowania.',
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
    # Dwa napisy są anagramami wtedy i tylko wtedy, gdy mają identyczne zestawy zliczeń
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
      title: 'Szyfr Cezara w Pythonie',
      summary: 'Przesuwa każdą literę alfabetu łacińskiego A-Z (oraz a-z) o podany klucz z zawijaniem przez modulo 26 (klucz ujemny służy do odszyfrowania).',
      complexity: 'Złożoność O(n) · Wykorzystuje kody ASCII ord() i chr() oraz modulo 26.',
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
    # Redukujemy dowolny klucz (także większy od 26 lub ujemny) do zakresu 0..25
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
    }
  ];

  window.KURATORYJNY_PYTHON_ALGO = { categories, algorithms };
})();
