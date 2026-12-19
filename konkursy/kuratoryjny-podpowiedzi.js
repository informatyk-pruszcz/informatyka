/* 2-stopniowe podpowiedzi oraz uwagi z oficjalnych kluczy komisji i materiałów ZPE
 * dla wszystkich 405 zadań w Trenerze Kuratoryjnym (2020-2027 + ZPE). */
(() => {
  'use strict';
  window.KURATORYJNY_HINTS = {
  "sz21_1": {
    "hint1": "Przypomnij sobie, na jakiej technologii transmisji danych opiera się publiczny lub mobilny punkt dostępu (hotspot).",
    "hint2": "Zwróć uwagę na słowo „FAŁSZYWE” i sprawdź, czy opisany w jednym ze zdań sposób podłączenia pasuje do bezprzewodowej definicji punktu dostępu.",
    "keyNote": "Etap szkolny XI 2021, zad. 1 (1 pkt). Klucz potwierdza bezprzewodowy charakter hotspota (Wi-Fi); w bazie zmieniono kolejność opcji względem arkusza PDF."
  },
  "sz21_2": {
    "hint1": "Rozszyfruj oba człony angielskiego skrótu umieszczonego na laminacie płyty głównej.",
    "hint2": "Pierwszy człon oznacza centralną jednostkę obliczeniową komputera, a drugi — element odpowiadający za wymuszony obieg powietrza i chłodzenie.",
    "keyNote": "Etap szkolny XI 2021, zad. 2 (1 pkt). Komisja sprawdza znajomość oznaczeń złączy płyty głównej — gniazdo <code>CPU_FAN</code> zasila układ chłodzenia procesora."
  },
  "sz21_3": {
    "hint1": "Poszukaj w obrębie wydzielonego bloku cyfrowego po prawej stronie klawiatury klawisza funkcyjnego przełączającego jego tryb pracy.",
    "hint2": "Jego angielska nazwa łączy skrót od słowa oznaczającego liczby ze słowem oznaczającym blokadę, a aktywny tryb sygnalizuje osobna dioda na klawiaturze.",
    "keyNote": "Etap szkolny XI 2021, zad. 3 (1 pkt). W oficjalnym kluczu wymagana jest nazwa klawisza przełączającego tryb bloku numerycznego (<code>&lt;Num Lock&gt;</code>)."
  },
  "sz21_4": {
    "hint1": "Pomyśl o klawiszu w górnym rzędzie klawiatury, którego nazwa nawiązuje do „wydrukowania” bieżącej zawartości monitora.",
    "hint2": "Wciśnięcie tego klawisza nie uruchamia fizycznej drukarki, lecz zapisuje cały obraz pulpitu w schowku systemowym do wklejenia w edytorze grafiki.",
    "keyNote": "Etap szkolny XI 2021, zad. 4 (1 pkt). Klucz łączy narzędzie systemowe do zrzutów ekranu z pojedynczym klawiszem kopiującym cały pulpit do schowka."
  },
  "sz21_6": {
    "hint1": "Skojarz tę metodę cyberataku z angielskim słowem oznaczającym „łowienie”, bo przestępca zarzuca przynętę w wiadomości.",
    "hint2": "W nazwie tego zagrożenia na początku zamiast litery „f” występuje dwuznak „ph”, a celem fałszywej strony lub SMS-a jest wyłudzenie poufnych danych logowania.",
    "keyNote": "Etap szkolny XI 2021, zad. 6 (1 pkt). Klucz wskazuje angielski termin określający wyłudzanie danych przez podszywanie się; w bazie dopuszczono także spolszczoną pisownię."
  },
  "sz21_7": {
    "hint1": "Przypomnij sobie matematyczną definicję liczby pierwszej większej od 1 oraz liczbę jej dzielników naturalnych.",
    "hint2": "Zwróć uwagę na zakres pętli: zmienna <code>x</code> zaczyna od 1 i kończy na <code>N</code> włącznie, więc oba trywialne dzielniki także zostaną policzone.",
    "keyNote": "Etap szkolny XI 2021, zad. 7 (1 pkt). Komisja zwraca uwagę na granice pętli (od 1 do N włącznie) — częsty błąd to mylenie z zakresem od 2 do N−1, gdzie warunek wynosiłby 0."
  },
  "sz21_8": {
    "hint1": "Rozważ osobno trzy wielkości: długość geometryczną ekranu, ilość przechowywanych danych oraz częstotliwość pracy układu.",
    "hint2": "Wyeliminuj warianty mylące jednostkę gęstości punktów druku lub rozdzielczości obrazu z jednostką długości, a taktowanie skojarz z liczbą cykli na sekundę.",
    "keyNote": "Etap szkolny XI 2021, zad. 8 (1 pkt). W kluczu wymagane jest poprawne przyporządkowanie wszystkich trzech jednostek: długości dla przekątnej, pojemności dla pamięci i częstotliwości dla procesora."
  },
  "sz21_9": {
    "hint1": "Przypomnij sobie, jak w dawnych rękopisach i druku nazywano ozdobną pierwszą literę rozpoczynającą rozdział lub akapit.",
    "hint2": "W MS Word funkcję tę znajdziesz na karcie Wstawianie w grupie Tekst — jej nazwa to pojedynczy rzeczownik.",
    "keyNote": "Etap szkolny XI 2021, zad. 9 (1 pkt). Klucz testowy wymaga dokładnej nazwy funkcji formatowania akapitu z karty Wstawianie w edytorze tekstu."
  },
  "sz21_14": {
    "hint1": "Przelicz obie liczby dwójkowe na system dziesiętny, przypisując kolejnym bitom od prawej wagi będące potęgami dwójki: 1, 2, 4, 8, 16, 32, 64.",
    "hint2": "W podpunkcie (a) przetestuj podstawienie obu cyfr binarnych i porównaj wynik z 20, a w (b) najpierw zamień siedmiobitową liczbę dwójkową na dziesiętną, aby porównać ją z liczbą dwucyfrową kończącą się na 1.",
    "keyNote": "Etap szkolny XI 2021, zad. 14 (w oryginale 2 pkt: po 1 pkt za każdą poprawną cyfrę w (a) i (b)). Wersja testowa sprawdza obie części jednocześnie w jednym pytaniu wyboru."
  },
  "sz21_16": {
    "hint1": "Zastanów się, który typ wykresu traktuje obie kolumny danych jako wartości liczbowe na osiach poziomym i pionowym, a nie pierwszą jako etykiety kategorii.",
    "hint2": "Typową pułapką jest wykres liniowy — w nim wartości poziome są rozmieszczane w równych odstępach jak opisy tekstowe, zamiast zgodnie ze skalą liczbową.",
    "keyNote": "Etap szkolny XI 2021, zad. 16 (1 pkt). Klucz podkreśla rozróżnienie między wykresem kategorii (liniowym) a wykresem współrzędnych matematycznych w arkuszu kalkulacyjnym."
  },
  "rej22_1": {
    "hint1": "Przypomnij sobie, co koduje standard Unicode oraz gdzie w dokumentach internetowych pojawia się zapis <code>charset=\"utf-8\"</code>.",
    "hint2": "Chodzi o pliki przechowujące ciągi znaków (np. kod źródłowy stron lub notatki), a nie próbki audio, mapy bitowe czy kod maszynowy.",
    "keyNote": "Etap rejonowy I 2022, zad. 1 (1 pkt). Komisja sprawdza podstawową wiedzę o standardach kodowania znaków w dokumentach tekstowych i stronach WWW."
  },
  "rej22_3": {
    "hint1": "Zwróć uwagę na składnię nazw funkcji statystycznych w polskim Excelu oraz sposób zapisu zakresu obejmującego całą kolumnę.",
    "hint2": "Aby objąć wszystkie wiersze bez podawania numeru pierwszego i ostatniego wiersza, przed i po dwukropku wpisuje się samą literę kolumny; niepoprawna jest też polska nazwa funkcji w tej formie.",
    "keyNote": "Etap rejonowy I 2022, zad. 3 (1 pkt). Klucz sprawdza poprawny zapis zakresu całej kolumny w arkuszu (<code>kolumna:kolumna</code>) oraz nazwę standardowej funkcji minimum."
  },
  "rej22_4": {
    "hint1": "Policz kolejno: najpierw liczbę przeciwników jednej drużyny w grupie i etapy pucharowe, potem użyj wzoru na liczbę par w grupie 6-elementowej.",
    "hint2": "W fazie grupowej każda z 6 drużyn gra z pozostałymi pięcioma, a w jednej grupie liczba spotkań wynosi <code>n·(n−1)/2</code>; na koniec dodaj wszystkie mecze ćwierćfinałów, półfinałów i finału.",
    "keyNote": "Etap rejonowy I 2022, zad. 4 (w oryginale 3 pkt: po 1 pkt za każdą z trzech poprawnych liczb). Klucz wymaga podania wszystkich trzech wartości w odpowiedniej kolejności."
  },
  "rej22_5": {
    "hint1": "Przypomnij sobie liczbę oktetów w klasycznym adresie IP (np. <code>192.168.1.1</code>) oraz to, ile bajtów odpowiada jednemu oktetowi (8 bitom).",
    "hint2": "Uważaj na zamianę bitów na bajty (1 bajt = 8 bitów): pomnóż liczbę oktetów starszej wersji IP przez 1 bajt, a w nowszej wersji protokołu długość adresu w bitach rośnie czterokrotnie.",
    "keyNote": "Etap rejonowy I 2022, zad. 5 (1 pkt). Klucz zwraca uwagę na rozróżnienie między bitami a bajtami w adresacji IPv4 (4 B / 32 b) i IPv6 (16 B / 128 b)."
  },
  "rej22_8": {
    "hint1": "Zastanów się, jaka jest wartość neutralna mnożenia (od której trzeba zacząć iloczyn, żeby nie wyzerować wyniku) oraz jak działa górna granica w <code>range()</code>.",
    "hint2": "W Pythonie funkcja <code>range(start, stop)</code> nie obejmuje wartości <code>stop</code>, więc aby pętla objęła także samą liczbę <code>N</code>, drugi argument musi być o jeden większy.",
    "keyNote": "Etap rejonowy I 2022, zad. 8 (w oryginale 2 pkt za 4 luki w kodzie: 3–4 pop. = 2 pkt, 1–2 pop. = 1 pkt; dopuszczano też zapisy z <code>&lt;= N</code> w innych językach). W portalu skupiono się na dwóch kluczowych lukach w Pythonie."
  },
  "rej22_12": {
    "hint1": "Narysuj rzut kwadratowego pokoju i zaznacz osobno dwa narożniki sąsiednie względem przełącznika oraz jeden narożnik leżący po przekątnej.",
    "hint2": "Dwa komputery wymagają kabla wzdłuż jednej ściany każdy, natomiast do komputera w przeciwległym narożniku przewód poprowadzony przy ścianach musi pokonać dwie krawędzie pokoju.",
    "keyNote": "Etap rejonowy I 2022, zad. 12 (1 pkt). Klucz wymaga zsumowania tras wyłącznie wzdłuż krawędzi kwadratu (topologia gwiazdy bez prowadzenia kabli po przekątnej)."
  },
  "rej22_13": {
    "hint1": "Przetestuj w głowie działanie każdej z wymienionych formuł osobno dla liczb <code>0,5</code> i <code>2</code>, zanim wybierzesz pierwszą pasującą opcję.",
    "hint2": "Sprawdź w Excelu kolejno trzy zapisy: mnożenie wartości przez siebie, operator potęgowania <code>^</code> oraz funkcję potęgową — czy któryś z nich daje inny wynik?",
    "keyNote": "Etap rejonowy I 2022, zad. 13 (1 pkt). Pułapka jednokrotnego wyboru — wszystkie pojedyncze formuły z listy są poprawne składniowo i dają ten sam wynik, więc poprawna jest opcja zbiorcza."
  },
  "rej22_14": {
    "hint1": "W klasycznym algorytmie z operacjami <code>mod 10</code> i <code>div 10</code> jedna zmienna pełni rolę licznika kroków skracania liczby, a druga sumuje odcinane reszty z dzielenia przez 10.",
    "hint2": "Policz, ile razy trzeba podzielić liczbę czterocyfrową całkowicie przez 10, aby sprowadzić ją do zera, oraz jaka jest suma wszystkich jej cyfr.",
    "keyNote": "Etap rejonowy I 2022, zad. 14 (w oryginale 3 pkt: po 1 pkt za wyznaczenie pary <code>c, d</code>, przykładu <code>a</code> dającego te same wyniki oraz odpowiedź <code>NIE</code>). Portal sprawdza pierwszą część zadania (analizę dla <code>a = 2022</code>)."
  },
  "rej22_17": {
    "hint1": "Zapisz liczbę odcinków w kolejnych krokach począwszy od kroku 0 (<code>1</code>) i zauważ, przez jaką stałą liczbę mnoży się wynik w każdym kolejnym etapie.",
    "hint2": "Liczba elementów w <code>k</code>-tym kroku jest równa czwartej potędze z podstawą wynikającą z podziału odcinka (czyli <code>4</code> podniesione do potęgi równej numerowi kroku).",
    "keyNote": "Etap rejonowy I 2022, zad. 17 (w oryginale 2 pkt: 1 pkt za liczbę odcinków <code>4^4 = 256</code> oraz 1 pkt za długość krzywej <code>256/81</code>). W pytaniu otwartym na portalu sprawdzana jest sama liczba odcinków."
  },
  "rej22_18": {
    "hint1": "Każdą parę liczbową <code>GG:MM</code> rozbij na dwie litery: od pierwszej liczby (godziny) odejmij <code>1</code>, a drugą liczbę (minuty) odczytaj bez zmian z tabeli alfabetu.",
    "hint2": "Pamiętaj, że w 26-literowym alfabecie łacińskim brak polskich znaków (po <code>C=03</code> jest <code>D=04</code>, a po <code>S=19</code> mamy <code>T=20, U=21, V=22, W=23, X=24, Y=25</code>) — po odjęciu 1 z pierwszej liczby otrzymasz czwartą literę alfabetu.",
    "keyNote": "Etap rejonowy I 2022, zad. 18 (1 pkt za odszyfrowanie słowa). W arkuszu PDF kodowano słowo i szyfrogram <code>DYSKSSD</code>; w bazie portalu zrekonstruowano równoważny kryptogram dla 8-literowego wyrazu."
  },
  "rej22_19": {
    "hint1": "Oblicz każdą z czterech funkcji arkuszowych niezależnie: dzielenie całkowite odrzuca resztę, dwie kolejne przeliczają systemy liczbowe, a ostatnia zapisuje liczbę znakami rzymskimi.",
    "hint2": "Pułapka w drugiej formule: funkcja <code>DWÓJK.NA.DZIES</code> traktuje liczbę <code>100</code> z komórki A1 tak, jakby była zapisem w systemie dwójkowym (<code>100₂</code>), a nie liczbą sto; w trzeciej pamiętaj o cyfrach szesnastkowych od <code>A=10</code> wzwyż.",
    "keyNote": "Etap rejonowy I 2022, zad. 19 (adaptacja zadania z formułami Excela; w oryginale 2 pkt za 5 dopasowań z górnych arkuszy, 1 pkt za 3 poprawne). W wersji testowej połączono cztery funkcje w jedno pytanie wyboru."
  },
  "rej22_25": {
    "hint1": "Porównaj czas przesyłania danych w obu kierunkach — przy tym samym rozmiarze pliku prędkość jest odwrotnie proporcjonalna do czasu transferu.",
    "hint2": "Zamień 2 minuty na sekundy i sprawdź, ile razy dłużej trwało wysyłanie niż pobieranie, a następnie podziel prędkość pobierania przez ten współczynnik (lub policz rozmiar pliku w megabitach i podziel przez czas wysyłania).",
    "keyNote": "Etap rejonowy I 2022, zad. 25 (1 pkt). Oficjalny klucz podaje wartość z jednostką (<code>50 Mbs</code>); pytanie prosi o wynik w Mb/s, więc akceptowana jest sama liczba oraz warianty zapisu jednostki.",
    "acceptedExtra": [
      "50 mbs",
      "50 mbps"
    ]
  },
  "fin22_1": {
    "hint1": "Rozwiń angielski skrót <code>NFC</code> (Near Field Communication) i przypomnij sobie, w jakiej odległości od terminala przykłada się kartę płatniczą lub smartfon.",
    "hint2": "W odróżnieniu od Bluetooth (kilka–kilkanaście metrów) lub Wi-Fi (kilkadziesiąt metrów), technologia zbliżeniowa celowo ogranicza zasięg do ułamka metra ze względów bezpieczeństwa.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 1 (1 pkt). Klucz wymaga wskazania minimalnego zakresu działania komunikacji bliskiego zasięgu (poniżej metra)."
  },
  "fin22_2": {
    "hint1": "Przeanalizuj źródłosłów każdej z trzech angielskich nazw: „voice” (głos) w jednej z nich, „skim” (zbierać/kopiować z powierzchni) w drugiej oraz przekierowanie na „farmę” fałszywych serwerów w trzeciej.",
    "hint2": "Rozdziel atak wykorzystujący połączenie telefoniczne od ataku fizycznego na czytnik w bankomacie oraz ataku sieciowego podmieniającego adres strony (np. w DNS).",
    "keyNote": "Finał wojewódzki III 2022, test zad. 2 (w oryginale 2 pkt za 3 poprawne dopasowania, 1 pkt za 1 poprawne). Na portalu zestawiono wszystkie trzy pojęcia w pytaniu wyboru."
  },
  "fin22_3": {
    "hint1": "Najpierw policz, ile pól pozostanie na wszystkich 6 ścianach kostki po odrzuceniu czterech narożników z każdej ściany — ten wynik wyznaczy wykładnik potęgi dwójki na ostatnim polu.",
    "hint2": "Wykorzystaj przybliżenie <code>2¹⁰ = 1024 &gt; 1000</code>, aby oszacować wielkość otrzymanej potęgi względem miliarda (<code>10⁹</code>), oraz pamiętaj, że liczba <code>2ⁿ</code> zapisana binarnie zajmuje <code>n + 1</code> bitów (jeden bajt ma 8 bitów).",
    "keyNote": "Finał wojewódzki III 2022, test zad. 3 (w oryginale 2 pkt: 2 poprawne zdania = 2 pkt, 1 poprawne lub 1 błędne+poprawne = 1 pkt). Klucz zwraca uwagę, że <code>2³⁰ = 1024³</code> przekracza miliard i mieści się w 32 bitach (4 bajtach)."
  },
  "fin22_5": {
    "hint1": "Rozpoznaj najpierw, co zostaje w zmiennej <code>x</code> po zakończeniu pętli z odejmowaniem mniejszej liczby od większej (algorytm Euklidesa).",
    "hint2": "Związek między dwiema liczbami a ich największym wspólnym dzielnikiem to <code>NWW(x, y) = (x · y) / NWD(x, y)</code> — wyznacz największy wspólny dzielnik danych liczb, a potem podziel przez niego ich iloczyn.",
    "keyNote": "Finał wojewódzki III 2022, zad. 5 (w oryginale 3 pkt: po 1 pkt za wynik <code>105</code>, odpowiedź <code>NIE</code> oraz określenie celu algorytmu jako obliczanie NWW). Portal weryfikuje część obliczeniową."
  },
  "fin22_6": {
    "hint1": "Przypomnij sobie rolę symboli wieloznacznych: <code>?</code> zastępuje dokładnie jeden dowolny znak, natomiast <code>*</code> — dowolny ciąg znaków (nawet pusty).",
    "hint2": "Słowo początkowe musi znaleźć się na samym początku wzorca (bez gwiazdki przed nim), a dowolna dalsza część nazwy pliku ma być przed kropką i rozszerzeniem.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 6 (1 pkt). Klucz weryfikuje poprawne umiejscowienie symbolu wieloznacznego <code>*</code> pomiędzy prefiksem nazwy a rozszerzeniem pliku."
  },
  "fin22_8": {
    "hint1": "Oblicz wynik każdej kolejki osobno, pamiętając, że premia za „spare” (<code>/</code>) oraz „strike” (<code>X</code>) zależy od liczby kręgli strąconych w rzutach z następnych kolejek.",
    "hint2": "W 1. kolejce do podstawowych 10 punktów dodaj wynik pojedynczego rzutu z 2. kolejki (czyli pełny „strike”), a w 2. kolejce do 10 punktów dodaj sumę dwóch rzutów z 3. kolejki; na koniec zsumuj wszystkie trzy kolejki.",
    "keyNote": "Finał wojewódzki III 2022, zad. 8 (punktacja zasad gry w kręgle: osobno premia za strike i spare). Portal sprawdza łączny wynik punktowy w konkretnym przykładzie trzech kolejek."
  },
  "fin22_10": {
    "hint1": "Najpierw zamień wymiary kartki podane w calach na piksele, mnożąc długość każdego boku przez rozdzielczość wyrażoną w punktach na cal (<code>dpi</code>).",
    "hint2": "Oblicz całkowitą liczbę pikseli obrazu, pomnóż ją przez <code>3</code> bajty (składowe R, G, B), a otrzymaną liczbę bajtów zamień na megabajty (<code>1 MiB = 1024 · 1024 B</code> lub <code>1 MB = 10⁶ B</code>).",
    "keyNote": "Finał wojewódzki III 2022, test zad. 10 (1 pkt). Klucz dopuszcza oba przeliczniki (binarny ~2,52 MiB oraz dziesiętny 2,64 MB), które mieszczą się w tym samym przedziale."
  },
  "fin22_13": {
    "hint1": "Zastosuj regułę mnożenia w kombinatoryce (wariacje bez powtórzeń) dla kolejnych 8 pozycji tworzonego hasła.",
    "hint2": "Ponieważ znaki nie mogą się powtarzać, po wybraniu pierwszego znaku pula dostępnych znaków na kolejną pozycję maleje o jeden, aż do ósmej pozycji włącznie.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 13 (1 pkt). Komisja sprawdza odróżnienie wariacji bez powtórzeń od wariacji z powtórzeniami (gdzie wynik wynosiłby potęgę o podstawie 72)."
  },
  "rej23_4": {
    "hint1": "Zastanów się nad wszystkimi zadaniami małego pola po lewej stronie paska formuły — zarówno przy odczycie położenia kursora, jak i podczas nawigacji po arkuszu.",
    "hint2": "Sprawdź każdą z opisanych funkcji osobno i upewnij się, czy Pole nazwy nie łączy w sobie więcej niż jednego zastosowania.",
    "keyNote": "Zasada konkursowa: w pytaniach o elementy interfejsu arkusza warto zweryfikować każde opisane działanie osobno — brak wzajemnego wykluczania się funkcji często wskazuje na odpowiedź zbiorczą."
  },
  "rej23_6": {
    "hint1": "Wyeliminuj najpierw kroje pisma przeznaczone do zwykłego tekstu — zarówno szeryfowe do druku, jak i bezszeryfowe do czytania na ekranie.",
    "hint2": "Nazwy klasycznych czcionek symbolowych w systemie Windows kojarzą się z ikonami i znakami specjalnymi, a nie z typową typografią dokumentów biurowych.",
    "keyNote": "Zasada konkursowa: odróżniaj kroje tekstowe (szeryfowe i bezszeryfowe używane domyślnie w dokumentach) od zestawów glifów i piktogramów."
  },
  "rej23_7": {
    "hint1": "Przed wykonaniem dodawania i dzielenia sprowadź wszystkie liczby z wyrażenia do jednego, wygodnego systemu liczbowego — najprościej dziesiętnego.",
    "hint2": "Pamiętaj o wagach kolejnych potęg dwójki od prawej strony (1, 2, 4, 8), a po obliczeniu ilorazu zamień otrzymaną liczbę dziesiętną z powrotem na zapis binarny.",
    "keyNote": "Zasada konkursowa: w zadaniach mieszających systemy liczbowe najpierw sprowadź liczby do wspólnej podstawy, wykonaj działania arytmetyczne, a na końcu sprawdź format zapisu wymagany w poleceniu.",
    "acceptedExtra": [
      "100₂"
    ]
  },
  "rej23_9": {
    "hint1": "Zastanów się, którym standardowym znacznikiem w nagłówku dokumentu HTML dołącza się zasoby zewnętrzne powiązane ze stroną, takie jak arkusz stylów.",
    "hint2": "Wyklucz znacznik służący do wstawiania obrazka bezpośrednio w treści strony oraz nieistniejący w HTML5 wymyślony tag; kluczowy jest atrybut określający relację z dokumentem.",
    "keyNote": "Zasada konkursowa: w sekcji nagłówkowej HTML5 zewnętrzne zasoby powiązane z dokumentem (CSS, ikona karty) podpina się znacznikiem z atrybutem określającym relację oraz adresem docelowym."
  },
  "rej23_12": {
    "hint1": "Przypomnij sobie dwa podstawowe klawisze modyfikujące przy zaznaczaniu myszą: jeden buduje zaznaczenie ciągłe między dwoma punktami, a drugi dodaje niezależne elementy.",
    "hint2": "Częstą pułapką jest pomylenie zaznaczania ciągłego zakresu (od pierwszego do ostatniego elementu) z zaznaczaniem rozłącznym — ta sama zasada działa też w Eksploratorze plików.",
    "keyNote": "Zasada konkursowa: rozróżniaj zaznaczanie ciągłego bloku od zaznaczania wielu rozłącznych obszarów — ta sama konwencja skrótów obowiązuje w arkuszach i menedżerze plików."
  },
  "rej23_20": {
    "hint1": "Wykonuj algorytm krok po kroku zgodnie z definicją: rozbijaj bieżącą liczbę na pojedyncze cyfry, podnoś każdą do kwadratu i dodawaj wyniki.",
    "hint2": "Po pierwszym kroku sprawdź uważnie sumę kwadratów cyfr liczby 19 (nie myl dodawania samych cyfr z sumą ich kwadratów) i kontynuuj aż do uzyskania jedynki lub powtórzenia wcześniejszego wyniku.",
    "keyNote": "Zasada konkursowa: w zadaniach śledzenia algorytmu zapisuj kolejne wartości pośrednie na brudno — chroni to przed pomyleniem sumy cyfr z sumą ich kwadratów."
  },
  "fin23_2": {
    "hint1": "Pogrupuj rozszerzenia według przeznaczenia kontenera: oddziel formaty przechowujące wyłącznie ścieżkę foniczną od tych, które łączą obraz z dźwiękiem.",
    "hint2": "Uważaj na dwa często mylone formaty z listy: kontener o numerze wyższym niż popularny format muzyczny obsługuje film, a otwarty format strumieniowy służy do samego audio.",
    "keyNote": "Zasada konkursowa: odróżniaj formaty wyłącznie dźwiękowe od kontenerów multimedialnych zdolnych przenosić strumień wideo, nawet jeśli mają zbliżone nazwy."
  },
  "fin23_4": {
    "hint1": "Odczytaj kolejność składowych w zapisie <code>rgb(r, g, b)</code> i sprawdź, który kanał ma wartość maksymalną, a które są wyzerowane.",
    "hint2": "Pamiętaj, że każda składowa 0–255 zajmuje w zapisie 24-bitowym dokładnie jeden bajt (8 bitów), więc policz zapalone bity w binarnej reprezentacji maksymalnej wartości bajtu.",
    "keyNote": "Zasada konkursowa: w 24-bitowym modelu RGB każdy z trzech kanałów koduje się na 8 bitach, a wartość 255 odpowiada kompletnemu bajtowi zapalonych bitów."
  },
  "fin23_7": {
    "hint1": "Zastanów się, które pole nagłówka wiadomości e-mail służy do wysyłki kopii bez ujawniania listy adresatów innym uczestnikom korespondencji.",
    "hint2": "Częstą pułapką jest wybór zwykłej kopii wiadomości — w tym wariancie wszyscy odbiorcy nadal widzą swoje adresy e-mail, więc potrzebujesz wariantu ukrytego.",
    "keyNote": "Zasada konkursowa: przy wysyłce grupowej bez ujawniania adresów odbiorców należy stosować ukrytą kopię wiadomości zamiast zwykłego pola odbiorców lub jawnej kopii."
  },
  "fin23_8": {
    "hint1": "Przyporządkuj kolejno wagi z treści zadania do każdej z dziesięciu cyfr numeru PESEL, zsumuj iloczyny i wyznacz resztę z dzielenia przez 10, a osobno odczytaj parzystość dziesiątej cyfry.",
    "hint2": "Uważaj na dwa typowe błędy: pominięcie mnożenia przez wagi albo zatrzymanie się na samej reszcie <code>M</code> zamiast obliczenia wyrażenia <code>(10 - M) mod 10</code>.",
    "keyNote": "Zasada konkursowa: przy obliczaniu cyfry kontrolnej PESEL wykonuj dokładnie wzór końcowy <code>(10 - M) mod 10</code> i oddzielnie weryfikuj znaczenie dziesiątej cyfry dla płci."
  },
  "fin23_11": {
    "hint1": "Zauważ, że każda kolejna liczba trójkątna powstaje przez dodanie kolejnej liczby naturalnej, więc szukasz sumy kolejnych liczb od 1 do 10.",
    "hint2": "Możesz zsumować je po kolei albo skorzystać ze wzoru na sumę ciągu arytmetycznego <code>n · (n + 1) / 2</code> dla <code>n = 10</code>, pamiętając o podzieleniu przez 2.",
    "keyNote": "Zasada konkursowa: sumę kolejnych liczb naturalnych od 1 do <code>n</code> można szybko policzyć metodą parowania końców i zweryfikować przez ręczne dodanie."
  },
  "sz21_5": {
    "hint1": "Oddziel rozszerzenia plików graficznych i dźwiękowych od kontenerów multimedialnych zapisujących obraz ruchomy ze ścieżką audio.",
    "hint2": "Wyklucz formaty kojarzone wyłącznie ze zdjęciami, muzyką oraz dokumentami pakietu biurowego; poszukaj starszego formatu mobilnego i popularnego standardu MPEG-4.",
    "keyNote": "Etap szkolny XI 2021, zad. 5 (1 pkt). Klucz sprawdza rozpoznawanie typowych rozszerzeń plików wideo (uwaga: kolejność opcji A–D w bazie może się różnić względem wersji PDF)."
  },
  "sz21_10": {
    "hint1": "Przypomnij sobie budowę formularza wiadomości e-mail i funkcję ikony spinacza biurowego w programach pocztowych.",
    "hint2": "Pole UDW służy do ukrytych adresatów, temat i stopka zawierają sam tekst wiadomości, natomiast przesyłane pliki binarne dodawane są w osobnym miejscu.",
    "keyNote": "Etap szkolny XI 2021, zad. 10 (1 pkt). Klucz weryfikuje podstawową znajomość elementów wiadomości poczty elektronicznej (uwaga: w bazie kolejność opcji A–D zmieniono względem PDF)."
  },
  "sz21_11": {
    "hint1": "Porównaj trzy standardowe role udostępniania plików w chmurze Google pod kątem możliwości wprowadzania bezpośrednich zmian w treści slajdów.",
    "hint2": "Pierwsze dwie role ograniczają współpracownika wyłącznie do oglądania lub zostawiania uwag na marginesie, bez prawa modyfikowania samych obiektów prezentacji.",
    "keyNote": "Etap szkolny XI 2021, zad. 11 (1 pkt). Klucz sprawdza znajomość poziomów uprawnień przy pracy zespołowej w chmurze (kolejność opcji różni się od kolejności w PDF)."
  },
  "sz21_12": {
    "hint1": "Przypomnij sobie nadrzędny znacznik otwierający cały dokument strony WWW (tuż po deklaracji <code>&lt;!DOCTYPE html&gt;</code>) oraz jak zapisuje się znacznik zamykający w HTML.",
    "hint2": "Zamykający tag składa się z nawiasów ostrych, ukośnika oraz tej samej nazwy języka co otwarcie całego szkieletu dokumentu (zastosuj identyczną składnię jak w przykładzie z sekcją nagłówkową).",
    "keyNote": "Etap szkolny XI 2021, zad. 12 (w oryginale 2 pkt: po 1 pkt za wskazanie <code>&lt;head&gt;</code> i <code>&lt;/html&gt;</code> w tabeli struktury). W pytaniu otwartym na portalu sprawdzany jest kompletny znacznik zamykający z nawiasami."
  },
  "rej22_2": {
    "hint1": "Rozróżnij znaczniki sekcji strukturalnych strony od znaczników nagłówków akapitowych ponumerowanych od 1 do 6.",
    "hint2": "W HTML im mniejszy numer przy literze <code>h</code>, tym wyższa ranga i większy domyślny rozmiar czcionki; nie pomyl tego z sekcją metadanych ani z nagłówkiem semantycznym strony.",
    "keyNote": "Etap rejonowy I 2022, zad. 2 (1 pkt). Klucz sprawdza znajomość hierarchii znaczników nagłówków w HTML5 oraz odróżnienie ich od <code>&lt;head&gt;</code> i <code>&lt;header&gt;</code>."
  },
  "rej22_7": {
    "hint1": "Przeanalizuj każde ze zdań osobno: przelicz 1 cal na centymetry, przypomnij sobie zasady ergonomii, oszacuj <code>2³²</code> oraz temperaturę topnienia tworzyw do druku 3D.",
    "hint2": "W (1) przypomnij sobie dokładną zależność między calem a centymetrem (jak przy przekątnych ekranów), a w (3) oszacuj rząd wielkości potęgi <code>2³²</code>, wykorzystując fakt, że <code>2¹⁰ ≈ 1000</code>.",
    "keyNote": "Etap rejonowy I 2022, zad. 7 (w oryginale 2 pkt: 3–4 poprawne = 2 pkt, 1–2 poprawne = 1 pkt; wzorzec <code>F P F P</code>). Portal weryfikuje kompletny zestaw czterech ocen w jednym pytaniu wyboru."
  },
  "rej22_9": {
    "hint1": "Zapisz dwie lub trzy początkowe liczby z ciągu w systemie dwójkowym oraz sprawdź pierwszą liczbę ciągu pod kątem podzielności przez 4 i parzystości.",
    "hint2": "Zwróć uwagę na słowo „KAŻDEJ” w poleceniu — jeden kontrprzykład (np. pierwsza liczba ciągu dla podzielności przez 4 albo zera po jedynce w zapisie binarnym) pozwala odrzucić błędne opcje.",
    "keyNote": "Etap rejonowy I 2022, zad. 9 (w oryginale 1 pkt przy zaznaczeniu pierwszych dwóch z trzech zdań P/F). Na portalu oba prawdziwe zdania połączono w jedną poprawną odpowiedź."
  },
  "rej22_11": {
    "hint1": "Rozróżnij trzy oznaczenia prawne: symbol z literą C dotyczy ochrony dzieł twórczych, natomiast pozostałe dwa odnoszą się do nazw firm, logo i marek.",
    "hint2": "Zastanów się, który z dwóch symboli oznaczeń handlowych potwierdza formalną rejestrację w urzędzie patentowym (litera R), a który można stosować także bez takiej rejestracji.",
    "keyNote": "Etap rejonowy I 2022, zad. 11 (1 pkt). Klucz wymaga rozróżnienia ochrony prawnoautorskiej (©) od oznaczeń znaków towarowych (® zarejestrowany, ™ handlowy)."
  },
  "rej22_16": {
    "hint1": "Przypomnij sobie, jak działa addytywny model barw RGB (światło): czerń to brak świecenia wszystkich składowych, a biel to ich maksymalne natężenie.",
    "hint2": "Każda z trzech par znaków szesnastkowych przyjmuje wartości od <code>00</code> (0) do najwyższej dwucyfrowej wartości w systemie o podstawie 16 (odpowiadającej liczbie 255).",
    "keyNote": "Etap rejonowy I 2022, zad. 16 (1 pkt). Komisja sprawdza znajomość addytywnego modelu kolorów RGB w zapisie szesnastkowym (<code>#RRGGBB</code>)."
  },
  "rej22_20": {
    "hint1": "Przetłumacz dosłownie na język angielski sformułowanie podane w nawiasie w treści pytania („punkty na cal”) i utwórz z niego trzyliterowy skrót.",
    "hint2": "Pierwszy wyraz angielskiej nazwy oznacza drobne kropki obrazu, drugi oznacza „na”, a trzeci — anglosaską jednostkę długości równą 2,54 cm.",
    "keyNote": "Etap rejonowy I 2022, zad. 20 (1 pkt). Klucz jednoznacznie wskazuje trzyliterową jednostkę gęstości punktów druku/skanowania (<code>dpi</code>)."
  },
  "rej22_24": {
    "hint1": "Wyobraź sobie układ ekranu prelegenta w PowerPoincie: co jest potrzebne mówcy w trakcie wystąpienia, aby płynnie przejść do dalszej części prezentacji?",
    "hint2": "Prowadzący widzi aktualny slajd, notatki, licznik czasu, narzędzia rysowania oraz podgląd tego, co pojawi się za chwilę — nie ma natomiast osobnego okna podglądu materiału już omówionego.",
    "keyNote": "Etap rejonowy I 2022, zad. 24 (1 pkt). Klucz zwraca uwagę na obecność podglądu nadchodzącego slajdu i brak miniatury slajdu wcześniejszego w Widoku prowadzącego."
  },
  "fin22_9": {
    "hint1": "Zwróć uwagę na kolejność warstw na stronie: tekst ma leżeć na wierzchu, więc obrazek musi znaleźć się pod spodem.",
    "hint2": "W menu zawijania tekstu dwie opcje ustawiają grafikę jako swobodną warstwę niezależną od wierszy tekstu — wybierz tę, która umieszcza obiekt w warstwie tylnej, nie zasłaniając liter.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 9 (w oryginale dotyczyło ikony wyrównania tekstu w arkuszu; w portalu zmodyfikowano pytanie na opcję zawijania obrazu pod tekstem w MS Word, 1 pkt)."
  },
  "fin22_11": {
    "hint1": "Przeanalizuj każdy z trzech opisanych wyjątków ustawowych osobno — czy dotyczy osoby publicznej, sytuacji grupowej albo wcześniejszego wynagrodzenia za udział w sesji.",
    "hint2": "Zanim wybierzesz jeden konkretny wyjątek, sprawdź, czy opisane sytuacje (osoba publiczna, tło większego wydarzenia oraz odpłatne pozowanie) wykluczają się wzajemnie, czy wszystkie mieszczą się w ustawowym katalogu.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 11 (1 pkt). Pułapka wielokrotnych wyjątków ustawowych: wszystkie trzy wymienione przesłanki z art. 81 zwalniają z obowiązku uzyskania zgody."
  },
  "rej23_2": {
    "hint1": "Zastanów się, które z pojęć opisuje efekt uboczny algorytmów rekomendacji w sieci, a nie atak cybernetyczny czy element architektury sprzętowo-sieciowej.",
    "hint2": "Odrzuć pojęcia techniczne związane z wyłudzaniem danych, buforowaniem w pamięci oraz usługami zdalnych serwerów — szukasz określenia opisującego zamknięcie w jednorodnym świecie treści.",
    "keyNote": "Zasada konkursowa: odróżniaj zjawiska informacyjno-społeczne wywołane personalizacją algorytmów od pojęć z zakresu cyberbezpieczeństwa i infrastruktury komputerowej."
  },
  "rej23_5": {
    "hint1": "Przypomnij sobie, z jakim ruchem programistycznym wiąże się skrót GNU oraz co oznaczają podstawowe wolności licencji tego typu.",
    "hint2": "Wyklucz modele komercyjne i ograniczające użytkownika (wersje czasowe, programy z reklamami czy zakazy edukacyjne) — ta licencja pozwala na swobodne użycie, wgląd w kod i jego rozwijanie.",
    "keyNote": "Zasada konkursowa: licencje typu GPL gwarantują prawo do bezpłatnego uruchamiania, badania kodu źródłowego, kopiowania i modyfikowania programu w dowolnych zastosowaniach."
  },
  "rej23_16": {
    "hint1": "Zwróć uwagę na skalę działania obu efektów w programie do prezentacji: jeden działa pomiędzy kartami pokazu, a drugi wewnątrz pojedynczej karty.",
    "hint2": "Jeśli chcesz poruszyć pojedyncze zdjęcie lub punkt listy na ekranie, sięgasz po inne narzędzie niż przy zmianie jednego slajdu na następny — nie pomyl kierunków tej pary pojęć.",
    "keyNote": "Zasada konkursowa: w programach do prezentacji rozróżniaj efekty zmiany całych slajdów od efektów ruchu poszczególnych obiektów umieszczonych na slajdzie."
  },
  "rej23_17": {
    "hint1": "Spośród wymienionych urządzeń wskaż jedyne urządzenie typowo sieciowe odpowiedzialne za rozszerzanie zasięgu fal radiowych.",
    "hint2": "Odseparuj urządzenia peryferyjne (dźwięk, skanowanie) oraz zasilanie awaryjne — szukasz sprzętu, którego głównym zadaniem jest odbiór i dalsze rozgłaszanie sygnału bezprzewodowego.",
    "keyNote": "Zasada konkursowa: przyporządkowuj urządzenia komputerowe do ich roli (sieć, peryferia wejścia/wyjścia, zasilanie) i znaj angielskie odpowiedniki nazw urządzeń sieciowych."
  },
  "fin23_1": {
    "hint1": "Dopasowuj wymagania po kolei i wykorzystuj metodę eliminacji — w trzecim punkcie kluczowa jest obsługa kanału alfa (przezroczystości) oraz bezstratna kompresja.",
    "hint2": "Najczęstsza pułapka dotyczy trzeciego opisu: najpopularniejszy format zdjęć z aparatów kompresuje obraz stratnie i nie zapisuje przezroczystego tła, a sieć lokalna Wi-Fi to nie sieć komórkowa.",
    "keyNote": "Zasada konkursowa: w pytaniach wielokrotnego dopasowania rozstrzygające bywa jedno precyzyjne kryterium techniczne, np. obsługa przezroczystości i bezstratności w formacie graficznym."
  },
  "fin23_5": {
    "hint1": "Przypomnij sobie algorytm zamiany liczby dziesiętnej na dwójkową przez kolejne dzielenia przez 2: jak długo ma działać pętla i skąd bierze się kolejna cyfra binarna?",
    "hint2": "Warunek pętli musi pozwalać na jej wykonanie dla liczb dodatnich aż do wyzerowania wyniku dzielenia całkowitego, a druga luka wymaga operatora dającego wyłącznie 0 lub 1 przy podstawie 2.",
    "keyNote": "Zasada konkursowa: w algorytmie konwersji przez wielokrotne dzielenie pętla trwa, dopóki wartość pozostaje dodatnia, a kolejne cyfry od końca wyznacza operacja reszty z dzielenia przez podstawę systemu."
  },
  "fin23_6": {
    "hint1": "Sprawdź, które z podanych działań należą do standardowych metod zamykania okien w systemie Windows, a które to polecenie samego interpretera wiersza poleceń.",
    "hint2": "Zweryfikuj działanie skrótu zamykającego aktywne okno, przycisku w narożniku paska tytułu oraz komendy wpisywanej z klawiatury — sprawdź, czy którakolwiek z tych metod jest błędna.",
    "keyNote": "Zasada konkursowa: program konsolowy w Windows można zamknąć zarówno poleceniem zakończenia powłoki, jak i standardowymi mechanizmami zarządzania oknem systemu."
  },
  "fin23_10": {
    "hint1": "Odróżnij skróty nawigacyjne działające w obrębie bieżącego wiersza lub pojedynczego ekranu od skrótów obejmujących cały wielostronicowy dokument.",
    "hint2": "Klasyczna pułapka konkursowa polega na użyciu samych klawiszy początku i końca bez klawisza modyfikującego — bez niego kursor przemieszcza się tylko w obrębie jednej linii tekstu.",
    "keyNote": "Zasada konkursowa: w edytorach tekstu dodanie odpowiedniego klawisza modyfikującego rozszerza zasięg nawigacji z bieżącego wiersza lub wyrazu na cały dokument."
  },
  "ark_rejonowy24_1": {
    "hint1": "Zwróć uwagę na rozszerzenia plików po kropce — każde z nich określa zupełnie inny typ danych (grafikę, tekst, arkusz lub dźwięk).",
    "hint2": "Odrzuć popularne formaty graficzne, dokumenty tekstowe oraz arkusze kalkulacyjne; szukane rozszerzenie wywodzi się ze standardu MPEG-4 używanego dla nagrań audio.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 1 — 1 pkt): punktowane rozpoznanie formatu pliku dźwiękowego wśród rozszerzeń obrazu, tekstu i arkusza kalkulacyjnego."
  },
  "ark_rejonowy24_2": {
    "hint1": "Pomyśl o sytuacjach, w których autor publikuje zdjęcie, muzykę lub tekst w internecie i chce jasno określić zasady ich dalszego wykorzystania.",
    "hint2": "Ten zbiór licencji nie dotyczy zagadnień sieciowych ani bezpieczeństwa technicznego — reguluje zakres uprawnień odbiorcy względem cudzego dzieła.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 2 — 1 pkt): sprawdzenie znajomości zakresu licencji Creative Commons jako zasad korzystania z utworów objętych prawem autorskim."
  },
  "ark_rejonowy24_3": {
    "hint1": "Pomyśl o naturze zwykłego pliku PDF — zachowuje on wygląd dokumentu do czytania i druku, czyli kolejne statyczne strony.",
    "hint2": "Tekst, ilustracje i podział na strony zostają utrwalone, ale elementy zależne od czasu i odtwarzania dynamicznego między slajdami nie działają w statycznym dokumencie.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 3 — 1 pkt): poprawna identyfikacja ograniczeń zwykłego eksportu prezentacji do PDF w porównaniu z pokazem slajdów."
  },
  "ark_rejonowy24_5": {
    "hint1": "Rozróżnij urządzenia wyjściowe, które prezentują wynik pracy komputera, od urządzeń wejściowych przekazujących polecenia użytkownika.",
    "hint2": "Spośród czterech urządzeń aż trzy służą do wyświetlania obrazu, drukowania lub odtwarzania dźwięku — tylko jedno pozwala wpisywać znaki do terminala.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 5 — 1 pkt): wskazanie podstawowego urządzenia wejściowego służącego do wprowadzania tekstu."
  },
  "ark_rejonowy24_6_a": {
    "hint1": "Zastanów się, jaka operacja arytmetyczna na liczbie całkowitej i dzielniku 2 odróżnia liczby parzyste od nieparzystych.",
    "hint2": "Sumowanie, mnożenie czy dodawanie dwójki zmieniają wartość liczby, ale nie dają wyłącznie 0 lub 1; potrzebujesz funkcji arkusza wyznaczającej resztę z dzielenia.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 6 cz. I — 1 pkt z 3 pkt za całe zad. 6): wymagane użycie funkcji zwracającej resztę z dzielenia przez 2."
  },
  "ark_rejonowy24_6_b": {
    "hint1": "Zwróć uwagę na szczególny zestaw danych w komórkach — znajdują się tam wyłącznie wartości 0 i 1, bez żadnych innych liczb.",
    "hint2": "Sprawdź każdą z funkcji na takim zakresie: dodanie samych zer i jedynek daje dokładnie liczbę jedynek, a funkcje warunkowe potrafią zarówno zliczać, jak i sumować komórki o wartości równej 1.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 6 cz. II — 1 pkt z 3 pkt za całe zad. 6): dla zakresu zawierającego wyłącznie 0 i 1 równoważnie działają trzy metody zliczania jedynek."
  },
  "ark_rejonowy24_6_c": {
    "hint1": "Zastanów się, w którym typie wykresu w arkuszu kalkulacyjnym zarówno oś pozioma, jak i pionowa są osiami liczbowymi.",
    "hint2": "Wykresy pokazujące udziały procentowe w całości albo słupki kategorii nie odwzorowują par współrzędnych liczbowych na płaszczyźnie.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 6 cz. III — 1 pkt z 3 pkt za całe zad. 6): wymagane wskazanie wykresu punktowego XY do prezentacji par współrzędnych."
  },
  "ark_rejonowy24_7_a": {
    "hint1": "Dla każdego urządzenia w zestawie określ kierunek przepływu danych: czy komputer odbiera z niego sygnał, czy go na nie wysyła.",
    "hint2": "Wystarczy jedno urządzenie wyjściowe w parze (np. odtwarzające dźwięk lub drukujące), aby cały zestaw odpadł; tablet graficzny bez ekranu tylko przekazuje ruch rysika do komputera.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 7 — adaptacja grupy urządzeń wejściowych): w oryginalnym zadaniu za 3 pkt klasyfikowano 5 urządzeń (pełne 3 pkt, 1 błąd = 2 pkt, 2 błędy = 1 pkt)."
  },
  "ark_rejonowy24_7_b": {
    "hint1": "Szukasz urządzenia, które wykonuje dwie role naraz: przekazuje informacje z komputera do użytkownika i odbiera jego działania z powrotem.",
    "hint2": "Głośnik, klawiatura oraz zwykła drukarka działają tylko w jednym kierunku, natomiast poszukiwane urządzenie łączy funkcję wyświetlania obrazu z odczytem dotyku.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 7 — adaptacja części środkowej): w oryginalnym zadaniu za 3 pkt należało rozdzielić 5 urządzeń na wejściowe, pośrednie i wyjściowe (1 błąd = 2 pkt, 2 błędy = 1 pkt)."
  },
  "ark_rejonowy24_8_a": {
    "hint1": "Oblicz najpierw pole całego kwadratu wyjściowego, a potem ustal, jaka część tego pola przypada na jeden z dziewięciu mniejszych kwadratów.",
    "hint2": "Każdy mniejszy kwadrat ma bok trzy razy krótszy od dużego (czyli bok 3), więc od pola całości odejmij pole dokładnie jednego takiego wyciętego kwadratu.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 8 — 1 pkt za P1 z 2 pkt za zadanie): wymagane poprawne wyznaczenie pola P1 po pierwszym kroku konstrukcji dywanu Sierpińskiego."
  },
  "ark_rejonowy24_8_b": {
    "hint1": "Policz, ile nowych małych kwadratów zostaje wyciętych w drugim kroku i jakie jest pole pojedynczego takiego wycięcia.",
    "hint2": "Każdy z 8 pozostałych kwadratów ma pole 9 i dzieli się na 9 kwadracików o polu 1 — usuwasz po jednym takim kwadraciku z każdego z 8 miejsc (albo bierzesz 8/9 z poprzedniego wyniku).",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 8 — 1 pkt za P2 z 2 pkt za zadanie): obie części zadania (P1 oraz P2) są oceniane niezależnie po 1 pkt."
  },
  "ark_rejonowy24_9": {
    "hint1": "Odróżnij element powiązany odnośnikiem z konkretnym wyrazem w akapicie od stałego obszaru na dole każdej strony, takiego jak numeracja stron.",
    "hint2": "W edytorze tekstu wstawia się go z zakładki Odwołania, a jego nazwa wskazuje zarówno na funkcję wyjaśniającą, jak i położenie u dołu bieżącej strony.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 9 — 1 pkt): wymagane wskazanie przypisu dolnego jako elementu połączonego numerem z wyjaśnieniem u dołu strony."
  },
  "ark_rejonowy24_10_a": {
    "hint1": "Rozłóż liczbę na sumę kolejnych potęg dwójki (128, 64, 32, ...) albo wykorzystaj fakt, że 255 leży tuż poniżej kolejnej potęgi dwójki.",
    "hint2": "Skoro 2⁸ = 256, to liczba o 1 mniejsza ma w zapisie 8-bitowym wszystkie pozycje wypełnione maksymalną cyfrą systemu dwójkowego.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 10 — 2 pkt za całą tabelę konwersji): punktowane po 1 pkt za oba zadania w poziomie oraz 1 pkt za oba zadania w pionie.",
    "acceptedExtra": [
      "11111111₂",
      "11111111(2)",
      "1111 1111"
    ]
  },
  "ark_rejonowy24_10_b": {
    "hint1": "Najpierw wykonaj dzielenie całkowite (odrzucając resztę z dzielenia 99 przez 10), a dopiero potem zamień otrzymany wynik na system binarny.",
    "hint2": "Uważaj na pułapkę: nie zaokrąglaj wyniku dzielenia do najbliższej liczby całkowitej (<code>div</code> ucina część ułamkową), a przy konwersji na zapis dwójkowy użyj wag 8, 4, 2, 1.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 10 — 2 pkt za całą tabelę konwersji): 1 pkt za parę poziomą i 1 pkt za parę pionową; konieczne odróżnienie <code>div</code> od zaokrąglenia.",
    "acceptedExtra": [
      "1001₂",
      "1001(2)"
    ]
  },
  "ark_rejonowy24_10_c": {
    "hint1": "Przelicz najpierw ostatnią literę systemu szesnastkowego na wartość w systemie dziesiętnym, pamiętając, że litery oznaczają kolejne wartości od 10 do 15.",
    "hint2": "Otrzymana wartość dziesiętna jest największą liczbą możliwą do zapisania na czterech bitach (o wagach 8, 4, 2, 1), więc sprawdź, które bity muszą być zapalone.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 10 — 2 pkt za całą tabelę konwersji): 1 pkt za parę poziomą oraz 1 pkt za parę pionową; każda cyfra szesnastkowa odpowiada dokładnie czterem bitom.",
    "acceptedExtra": [
      "1111₂",
      "1111(2)"
    ]
  },
  "ark_rejonowy24_10_d": {
    "hint1": "Operator <code>mod</code> oznacza resztę z dzielenia całkowitego — wyznacz najpierw, ile pełnych razy 26 mieści się w 127 i jaka część zostaje.",
    "hint2": "Sprawdź iloczyn <code>4 × 26</code> (oraz czy piąta wielokrotność nie przekracza 127), odejmij go od 127, a otrzymaną resztę rozłóż na sumę potęg dwójki (16, 8, 4, 2, 1).",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 10 — 2 pkt za całą tabelę konwersji): 1 pkt za oba wpisy poziome i 1 pkt za oba pionowe; typowy błąd to pomylenie ilorazu całkowitego z resztą <code>mod</code>.",
    "acceptedExtra": [
      "10111₂",
      "10111(2)"
    ]
  },
  "ark_rejonowy24_11": {
    "hint1": "Przeanalizuj rolę trzech brakujących miejsc: wartości początkowej akumulatora przed pętlą, aktualizacji sumy o wczytaną liczbę <code>x</code> oraz wzoru na średnią arytmetyczną po pętli.",
    "hint2": "Zwróć uwagę na różnicę między zliczaniem elementów (dodawaniem 1) a sumowaniem wartości (dodawaniem <code>x</code>) oraz sprawdź, przez którą zmienną dzielisz na samym końcu.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 11 — 3 pkt, po 1 pkt za każdą z 3 luk): w zadaniu otwartym akceptowane są równoważne zapisy <code>suma = suma + x</code> oraz <code>suma += x</code>."
  },
  "ark_rejonowy24_14": {
    "hint1": "Pomyśl, czym zajmuje się aplikacja o nazwie „Obiektyw” działająca z poziomu aparatu smartfona lub przeglądarki grafiki.",
    "hint2": "Odrzuć czynności fizyczne i rozbudowę sprzętu komputerowego — to narzędzie wykorzystuje analizę obrazu do rozpoznawania obiektów oraz tekstu na zdjęciach.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 14 — 1 pkt): sprawdzenie znajomości praktycznego zastosowania narzędzia Google Lens."
  },
  "ark_rejonowy24_15_a": {
    "hint1": "Prześledź kolejne liczby z ciągu od lewej do prawej i zapisuj, w których momentach warunek zastąpienia zapamiętanej wartości jest spełniony.",
    "hint2": "Kiedy kolejne liczby zaczynają maleć, zapamiętana wartość nie ulega zmianie, a końcowe zero jedynie przerywa wczytywanie danych.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 15 cz. A — 1 pkt z 3 pkt za całe zad. 15): poprawne wyznaczenie wyniku działania algorytmu szukającego maksimum w ciągu."
  },
  "ark_rejonowy24_15_b": {
    "hint1": "Zastanów się nad dwiema kwestiami: jakie wartości przyjmuje pierwsza zapamiętana liczba oraz jaką rolę pełni zero w tym algorytmie.",
    "hint2": "Wartość zapamiętana startuje od liczby dodatniej i zmienia się tylko na jeszcze większą, a znacznik końca ciągu nie jest traktowany jako element do porównania.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 15 cz. B — 1 pkt z 3 pkt za całe zad. 15; cz. C w oryginale wymagała nazwania celu algorytmu: wyszukiwania największej liczby w ciągu)."
  },
  "ark_rejonowy24_16": {
    "hint1": "Poszukaj pojęcia opisującego komunikację przedmiotów codziennego użytku i inteligentnych czujników w sieci.",
    "hint2": "Trzy pozostałe odpowiedzi dotyczą wirtualnej rzeczywistości lub oprogramowania biurowego — właściwy termin wywodzi się od angielskiego skrótu oznaczającego sieć powiązanych obiektów fizycznych.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 16 — 1 pkt): identyfikacja pojęcia Internet rzeczy (IoT) opisującego sieć inteligentnych urządzeń."
  },
  "ark_rejonowy24_18": {
    "hint1": "Zastanów się, w jaki sposób w edytorze tekstu można podejrzeć niewidoczne normalnie znaki białe, takie jak spacje, tabulatory czy podziały wiersza.",
    "hint2": "Ten przełącznik nie sprawdza pisowni ani nie łączy się z przeglądarką czy drukarką — służy wyłącznie do diagnostyki formatowania na ekranie i nie pojawia się na wydruku.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 18 — 1 pkt): zarówno w MS Word, jak i w LibreOffice Writer przycisk ¶ włącza i wyłącza podgląd znaków niedrukowanych."
  },
  "ark_rejonowy24_19": {
    "hint1": "Pamiętaj o różnicy między megabajtami (MB) rozmiaru pliku a megabitami na sekundę (Mb/s) przepustowości łącza — przed podzieleniem trzeba ujednolicić jednostki.",
    "hint2": "Pomnóż rozmiar pliku przez 8, aby przejść na megabity, a dopiero otrzymaną wartość podziel przez przepustowość łącza; częsta pułapka to dzielenie 500 bezpośrednio przez 100.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 19 — 1 pkt): poprawna konwersja bajtów na bity (1 bajt = 8 bitów) przed obliczeniem czasu transferu.",
    "acceptedExtra": [
      "40s",
      "40 sek",
      "40 sek."
    ]
  },
  "ark_rejonowy24_20": {
    "hint1": "Skoro rozmiar pliku jest taki sam jak przy łączu 100 Mb/s, a łącze przyspieszyło trzykrotnie, czas transmisji musi zmaleć w takim samym stosunku.",
    "hint2": "Podziel łączną liczbę megabitów (4000) przez przepustowość nowego łącza (300); pamiętaj też, że szybsze łącze wyklucza wynik równy lub większy od czasu dla 100 Mb/s.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 20 — 1 pkt): przeliczenie rozmiaru pliku na megabity oraz dzielenie przez przepustowość 300 Mb/s."
  },
  "ark_rejonowy24_22": {
    "hint1": "Pogrupuj znane skróty informatyczne według dziedzin: formaty plików, podzespoły komputera, protokoły sieciowe oraz przestrzenie barw.",
    "hint2": "Jeden zestaw opisuje dokumenty i archiwa, inny pamięć i procesor, kolejny transmisję w sieci — szukasz skrótów używanych w grafice ekranowej i druku.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 22 — 1 pkt): poprawne rozpoznanie przestrzeni i modeli opisu koloru (RGB, CMYK, HSV)."
  },
  "ark_rejonowy24_23": {
    "hint1": "Pomyśl o logice uwierzytelniania dwuskładnikowego: co dzieje się, gdy ktoś wykradnie Twoje hasło, ale nie ma dostępu do Twojego telefonu?",
    "hint2": "Drugi składnik nie skanuje załączników i nie osłabia konta — stanowi niezależną barierę potwierdzającą, że loguje się właściwy właściciel konta.",
    "keyNote": "Oficjalny klucz (Etap rejonowy 2024, zad. 23 — adaptacja tematyczna): w oryginalnym arkuszu zadanie 23 obejmowało 4 dopasowania oceniane do 2 pkt (4 poprawne = 2 pkt, 2 poprawne = 1 pkt)."
  },
  "ark_final24_1": {
    "hint1": "Pomyśl o zabezpieczeniu formularzy w sieci przed działaniem zautomatyzowanych botów.",
    "hint2": "Ten skrót oznacza test wymagający np. zaznaczenia wskazanych fragmentów zdjęcia albo przepisania zniekształconego napisu.",
    "keyNote": "Klucz Finał 2024 (test, zad. 1): poprawna odpowiedź to CAPTCHA (1 pkt; w arkuszu testowym była to opcja A)."
  },
  "ark_final24_2": {
    "hint1": "Odrzuć firmy tworzące komercyjne pakiety biurowe oraz fundację znaną głównie z przeglądarki Firefox.",
    "hint2": "Szukana organizacja non-profit ma w nazwie słowo odnoszące się wprost do dokumentów.",
    "keyNote": "Klucz Finał 2024 (test, zad. 2): poprawna odpowiedź to The Document Foundation (1 pkt; w arkuszu testowym była to opcja D)."
  },
  "ark_final24_4_a": {
    "hint1": "Ta funkcja paska adresu pomaga szybko wrócić do wybranej witryny podczas kolejnej wizyty.",
    "hint2": "Gwiazdka w przeglądarce Firefox zapisuje sam adres WWW na liście ulubionych odsyłaczy, bez pobierania całej strony.",
    "keyNote": "Klucz Finał 2024 (zad. 4): w dopasowaniu ikon Firefoksa gwiazdka oznacza zakładkę (4 poprawne = 2 pkt, 2 poprawne = 1 pkt)."
  },
  "ark_final24_4_b": {
    "hint1": "Rozdziel bezpieczeństwo samej drogi przesyłania danych od zaufania wobec właściciela witryny.",
    "hint2": "Certyfikat chroni ruch przed podsłuchem w sieci, ale nie gwarantuje uczciwości twórców strony ani czystości pobieranych plików.",
    "keyNote": "Klucz Finał 2024 (zad. 4): ikona zweryfikowanego połączenia HTTPS była jedną z 4 ikon Firefoksa (4 poprawne = 2 pkt, 2 poprawne = 1 pkt)."
  },
  "ark_final24_5": {
    "hint1": "Przelicz na system dwójkowy liczby z podanych par i policz w każdej z nich liczbę cyfr 0 oraz 1.",
    "hint2": "Bez zer wiodących liczba musi mieć parzystą liczbę bitów: sprawdź wyłącznie liczby o zapisie dwubitowym oraz czterobitowym.",
    "keyNote": "Klucz Finał 2024 (zad. 5): poprawne liczby to 2 i 9 (wielokrotny wybór: +1 pkt za poprawną, −1 pkt za błędną, minimum 0 pkt)."
  },
  "ark_final24_6_a": {
    "hint1": "Najpierw ustal łączną liczbę adresów w całym zakresie, pamiętając o włączeniu pierwszego i ostatniego.",
    "hint2": "Liczba kolejnych liczb od początku do końca zakresu włącznie to <code>koniec − początek + 1</code>; od wyniku odejmij jeden adres zajęty przez drukarkę.",
    "keyNote": "Klucz Finał 2024 (zad. 6): za wskazanie liczby adresów dla laptopów (w kluczu opcja B) przyznawano 1 pkt (łącznie z drugą częścią 2 pkt).",
    "acceptedExtra": [
      "20 adresów"
    ]
  },
  "ark_final24_6_b": {
    "hint1": "Odrzuć gniazda służące do przesyłania dźwięku analogowego lub obrazu do monitora.",
    "hint2": "Szukaj ośmiopinowej wtyczki zatrzaskowej stosowanej na końcach przewodów typu skrętka w sieciach lokalnych.",
    "keyNote": "Klucz Finał 2024 (zad. 6): za podanie złącza Ethernet RJ-45 przyznawano osobny 1 pkt (łącznie z pierwszą częścią 2 pkt)."
  },
  "ark_final24_7_a": {
    "hint1": "W podanej regule występują dwa niezależne warunki połączone spójnikiem „lub”.",
    "hint2": "Sprawdź najpierw podzielność liczby 2000 przez 400 — spełnienie pierwszego członu warunku od razu przesądza o wyniku.",
    "keyNote": "Klucz Finał 2024 (zad. 7): całe zadanie oceniano do 4 pkt (warunek <code>rok % 100 == 0</code>, schemat <code>NIE TAK NIE TAK</code>, dla 2000: TAK)."
  },
  "ark_final24_7_b": {
    "hint1": "Sama podzielność przez 4 nie wystarcza dla lat kończących się dwoma zerami.",
    "hint2": "Sprawdź kolejno dwie rzeczy: czy 2100 dzieli się przez 400 oraz czy dzieli się bez reszty przez 100.",
    "keyNote": "Klucz Finał 2024 (zad. 7): dla roku 2100 prawidłowa odpowiedź to NIE (część zadania 7 punktowanego łącznie do 4 pkt)."
  },
  "ark_final24_8_a": {
    "hint1": "To określenie łączy w sobie słowo oznaczające sieć komputerową oraz zbiór zasad dobrego wychowania.",
    "hint2": "Połącz potoczne określenie sieci (<em>net</em>) ze słowem oznaczającym kodeks grzecznego zachowania w towarzystwie.",
    "keyNote": "Klucz Finał 2024 (zad. 8, A): wymagane hasło to NETYKIETA (w pełnym zestawie 7 haseł: 7=4 pkt, 5–6=3 pkt, 3–4=2 pkt, 1–2=1 pkt)."
  },
  "ark_final24_8_b": {
    "hint1": "Chodzi o działanie chroniące dane przed awarią dysku lub przypadkowym skasowaniem.",
    "hint2": "Podaj polską dwuwyrazową nazwę takiego rezerwowego duplikatu plików albo jego popularny angielski odpowiednik.",
    "keyNote": "Klucz Finał 2024 (zad. 8, E): wymagane hasło to BACKUP (w pełnym zestawie 7 haseł: 7=4 pkt, 5–6=3 pkt, 3–4=2 pkt, 1–2=1 pkt)."
  },
  "ark_final24_9": {
    "hint1": "Odrzuć opcje niszczące dane lub zmieniające wyłącznie rozszerzenie w nazwie pliku.",
    "hint2": "W Eksploratorze Windows potrzebujesz polecenia, które wyciągnie zawartość spakowanego folderu do wybranej lokalizacji.",
    "keyNote": "Klucz Finał 2024 (zad. 9): poprawne polecenie to „Wyodrębnij wszystkie” (1 pkt)."
  },
  "ark_final24_10": {
    "hint1": "Każdy znak daje dwie możliwości, więc wraz ze wzrostem długości kodu liczba kombinacji podwaja się.",
    "hint2": "Sprawdź kolejne potęgi dwójki (<code>2ⁿ</code>) i znajdź najmniejsze <code>n</code>, dla którego wynik wynosi co najmniej 20.",
    "keyNote": "Klucz Finał 2024 (zad. 10): poprawna odpowiedź to 5 bitów dla 20 uczniów (1 pkt; w arkuszu testowym była to opcja B).",
    "acceptedExtra": [
      "5 znaków",
      "5 bitów"
    ]
  },
  "ark_final24_11": {
    "hint1": "Zwróć uwagę na złożony operator przypisania z symbolem procentu.",
    "hint2": "Zapis <code>x %= y</code> działa tak samo jak <code>x = x % y</code>, czyli przypisuje resztę z dzielenia całkowitego 7 przez 3.",
    "keyNote": "Klucz Finał 2024 (zad. 11): wymagana odpowiedź w kluczu to <code>x = 1</code> (1 pkt).",
    "acceptedExtra": [
      "x = 1",
      "x=1"
    ]
  },
  "ark_szkolny24_1_a": {
    "hint1": "Zastanów się, czy dostęp powinien zależeć od samego posiadania odsyłacza, czy od zaproszenia konkretnych kont.",
    "hint2": "Wybierz tryb, w którym dokument otworzą tylko wybrane osoby dodane do uprawnień, a nie każdy przypadkowy odbiorca adresu.",
    "keyNote": "Zasada konkursowa: ustawienia udostępniania w chmurze dzielą się na dostęp dla wskazanych kont oraz szerszy dostęp przez sam odnośnik."
  },
  "ark_szkolny24_1_b": {
    "hint1": "Porównaj trzy poziomy uprawnień: samo czytanie, zgłaszanie uwag na marginesie oraz modyfikację treści.",
    "hint2": "Aby kolega mógł bezpośrednio dopisywać i zmieniać tekst dokumentu, potrzebuje roli z pełnym prawem zapisu.",
    "keyNote": "Zasada konkursowa: w pytaniach o współpracę nad dokumentem online trzeba odróżniać uprawnienia do odczytu, komentowania i pełnej edycji."
  },
  "ark_szkolny24_2": {
    "hint1": "Odróżnij obrót całego obrazka o kąt prosty od odbicia symetrycznego względem osi.",
    "hint2": "Odbicie lewej strony na prawą działa wzdłuż osi pionowej, czyli zamienia kierunki na osi poziomej.",
    "keyNote": "Zasada konkursowa: w zadaniach z edytora grafiki kluczowe jest rozróżnienie między obrotem obrazu a jego odbiciem wzdłuż wybranej osi."
  },
  "ark_szkolny24_3": {
    "hint1": "Zwróć uwagę, że w treści zadania chodzi naraz o dwa wymiary ułożenia tekstu wewnątrz komórki.",
    "hint2": "Zwykłe wyrównanie akapitu ustawia tylko położenie lewo–prawo; tutaj trzeba dodatkowo wyregulować położenie góra–dół.",
    "keyNote": "Zasada konkursowa: formatowanie komórek tabeli w edytorze tekstu rozróżnia wyrównanie poziome od ustawienia pionowego."
  },
  "ark_szkolny24_5": {
    "hint1": "Odrzuć skróty służące do zapisywania pliku, zamykania okna lub zmiany nazwy elementu.",
    "hint2": "Sam klawisz <kbd>F5</kbd> startuje prezentację od samego początku; z dodatkowym klawiszem modyfikującym uruchamia ją od aktualnego miejsca.",
    "keyNote": "Zasada konkursowa: w pytaniach o skróty klawiszowe warto kojarzyć podstawowy klawisz funkcji z jego wariantem rozszerzonym o klawisz modyfikujący."
  },
  "ark_szkolny24_6": {
    "hint1": "Wyeliminuj znaczniki służące do wstawiania nagłówka oraz grafiki na stronę.",
    "hint2": "Nazwa znacznika tej listy pochodzi od angielskiego określenia „ordered list”, czyli lista uporządkowana.",
    "keyNote": "Zasada konkursowa: w języku HTML skróty znaczników list pochodzą bezpośrednio od angielskich słów <em>ordered</em> i <em>unordered</em>."
  },
  "ark_szkolny24_7_a": {
    "hint1": "Przypisz każdej kolejnej pozycji binarnej od prawej strony odpowiednią potęgę liczby 2.",
    "hint2": "Kolejne wagi bitów od lewej to 8, 4, 2 i 1 — dodaj tylko te wagi, przy których stoi cyfra 1.",
    "keyNote": "Zasada konkursowa: przy zamianie liczby binarnej na dziesiętną sumuje się wagi potęg dwójki wyłącznie z pozycji zawierających jedynki.",
    "acceptedExtra": [
      "12₁₀"
    ]
  },
  "ark_szkolny24_7_b": {
    "hint1": "Nie porównuj samych ciągów cyfr, gdy liczby są zapisane w różnych systemach pozycyjnych.",
    "hint2": "Zamień obie liczby dwójkowe na system dziesiętny za pomocą wag 8, 4, 2, 1 i dopiero wtedy porównaj wszystkie cztery wartości.",
    "keyNote": "Zasada konkursowa: porównywanie liczb w różnych systemach liczbowych wymaga sprowadzenia ich do wspólnej podstawy."
  },
  "ark_szkolny24_8": {
    "hint1": "Prześledź na palcach wartości licznika przy pierwszej, drugiej i szesnastej wczytanej liczbie.",
    "hint2": "Gdy licznik startuje od 0, szesnasta liczba trafia pod numer 15; w chwili osiągnięcia wartości 16 komplet danych jest już zebrany.",
    "keyNote": "Zasada konkursowa: przy pętlach zliczających od zera sprawdzenie warunku brzegowego zapobiega błędowi o jeden obieg za dużo."
  },
  "ark_szkolny24_9": {
    "hint1": "Kosz przechowuje nie tylko samą zawartość usuniętego elementu, lecz także informację o jego pochodzeniu.",
    "hint2": "Działanie tej opcji polega na cofnięciu usunięcia i odtworzeniu poprzedniej ścieżki zapisu na dysku.",
    "keyNote": "Zasada konkursowa: zadania z obsługi systemu plików sprawdzają znajomość domyślnego zachowania operacji odzyskiwania danych z Kosza."
  },
  "ark_szkolny24_10": {
    "hint1": "To dosłowne polskie tłumaczenie słowa związanego z nawijaniem taśmy lub szpulą.",
    "hint2": "Krótki pionowy filmik publikowany m.in. na Instagramie ma w polskim interfejsie nazwę kojarzącą się z nawiniętą taśmą filmową.",
    "keyNote": "Zasada konkursowa: pytania o pojęcia z mediów społecznościowych sprawdzają polskie odpowiedniki popularnych angielskich nazw formatów.",
    "acceptedExtra": [
      "rolki"
    ]
  },
  "ark_szkolny24_13": {
    "hint1": "Zwróć uwagę na informację w pytaniu, że monitor ma wbudowane głośniki.",
    "hint2": "Cyfrowy interfejs multimedialny wysokiej rozdzielczości przenosi jednym przewodem jednocześnie sygnał wideo i audio.",
    "keyNote": "Zasada konkursowa: w pytaniach sprzętowych interfejsy multimedialne należy odróżniać od starszych złączy przesyłających wyłącznie sygnał wideo."
  },
  "ark_rejonowy24xii_1": {
    "hint1": "Format PDF służy do wiernego zapisu układu stron, ale obsługuje też wybrane elementy interaktywne.",
    "hint2": "Nie myl animacji i przejść slajdów z odsyłaczami — zwykłe linki do stron WWW po eksporcie wciąż działają.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 1): poprawna odpowiedź to TAK (w arkuszu opcja A; w całym zad. 1 po 1 pkt za część, łącznie 2 pkt)."
  },
  "ark_rejonowy24xii_3": {
    "hint1": "Przypis dolny służy do objaśnienia konkretnego fragmentu tekstu, a nie do powtarzania stałych danych na wszystkich stronach.",
    "hint2": "Szukaj specjalnego obszaru u samego dołu każdej strony dokumentu, przeznaczonego właśnie na powtarzalne oznaczenia i numerację.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 3): poprawna odpowiedź to stopka (1 pkt; w arkuszu testowym była to opcja D)."
  },
  "ark_rejonowy24xii_5": {
    "hint1": "Przy sortowaniu wielopoziomowym pierwszy poziom grupuje najszersze zbiory danych.",
    "hint2": "Ułóż poziomy sortowania od największej jednostki podziału terytorialnego do najmniejszej, a na końcu wstaw pojedynczą placówkę.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 5): kolejność sortowania to Powiat → Gmina → Nazwa szkoły (3 poprawne = 2 pkt, 1 poprawny = 1 pkt)."
  },
  "ark_rejonowy24xii_6_a": {
    "hint1": "Odrzuć polecenia usuwające dane, ukrywające kolumnę albo zmieniające kolejność wpisów.",
    "hint2": "Potrzebujesz narzędzia formatowania komórki, które automatycznie przenosi nadmiar napisu do nowej linii w jej wnętrzu.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 6): za wskazanie opcji „Zawijaj tekst” przyznawano 1 pkt (całe zad. 6 było za 3 pkt)."
  },
  "ark_rejonowy24xii_6_b": {
    "hint1": "Zastanów się, który z podanych wykresów służy do pokazywania udziałów części w całości, podobnie jak wykres kołowy.",
    "hint2": "Nazwa tego typu wykresu w arkuszu kalkulacyjnym pochodzi wprost od okrągłego kształtu z pustym środkiem.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 6): za wskazanie wykresu pierścieniowego (w arkuszu opcja C) przyznawano 1 pkt (całe zad. 6: 3 pkt)."
  },
  "ark_rejonowy24xii_6_c": {
    "hint1": "Zauważ znak procenta na końcu wartości i porównaj liczbę 31 z liczbą 8.",
    "hint2": "Podziel głosy jednego kandydata przez sumę wszystkich oddanych głosów, aby zobaczyć, co opisuje ta wartość.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 6): za określenie znaczenia etykiety (w arkuszu opcja H) przyznawano 1 pkt (całe zad. 6: 3 pkt)."
  },
  "ark_rejonowy24xii_7": {
    "hint1": "W przeciwieństwie do zwykłej kopii wiadomości to pole dba o prywatność listy adresatów.",
    "hint2": "Szukany trzyliterowy skrót w polskiej wersji poczty rozwija się jako „Ukryte do wiadomości”.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 7): hasło w krzyżówce to UDW (w całym zadaniu 7: 3–4 poprawne = 2 pkt, 1–2 = 1 pkt).",
    "acceptedExtra": [
      "Ukryte do wiadomości"
    ]
  },
  "ark_rejonowy24xii_8_a": {
    "hint1": "Wykonaj najpierw potęgowanie w systemie dziesiętnym, a potem rozłóż wynik na sumę potęg liczby 2.",
    "hint2": "Otrzymaną liczbę rozpisz za pomocą wag 64, 32, 16, 8, 4, 2, 1 i policz, ile z tych składników musisz użyć.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 8b): dla <code>10² = 100 = 1100100₂</code> poprawna liczba jedynek to 3 (1 pkt; całe zad. 8: 3 pkt).",
    "acceptedExtra": [
      "3 jedynki"
    ]
  },
  "ark_rejonowy24xii_8_b": {
    "hint1": "Operator <code>div</code> oznacza dzielenie całkowite — interesuje Cię tylko część całkowita ilorazu bez reszty.",
    "hint2": "Skoro <code>65 × 15 = 975</code>, oblicz iloraz całkowity 987 przez 65, a potem zapisz wynik jako sumę potęg dwójki (8, 4, 2, 1).",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 8c): dla <code>987 div 65 = 15 = 1111₂</code> poprawna liczba jedynek to 4 (1 pkt; całe zad. 8: 3 pkt).",
    "acceptedExtra": [
      "4 jedynki"
    ]
  },
  "ark_rejonowy24xii_8_c": {
    "hint1": "Operator <code>mod</code> wyznacza resztę z dzielenia całkowitego jednej liczby przez drugą.",
    "hint2": "Dzieląc liczbę całkowitą przez 10, otrzymujesz jako resztę jej cyfrę jedności; zamień tę cyfrę na system dwójkowy i policz jedynki.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 8d): dla <code>432 mod 10 = 2 = 10₂</code> poprawna liczba jedynek to 1 (1 pkt; całe zad. 8: 3 pkt).",
    "acceptedExtra": [
      "1 jedynka",
      "1 jedynkę"
    ]
  },
  "ark_rejonowy24xii_9_a": {
    "hint1": "Zwróć uwagę na wielkość litery przy jednostce — małe „b” oznacza bity, a duże „B” bajty.",
    "hint2": "Przelicz obie przepływności na tę samą jednostkę, pamiętając, że 1 bajt składa się z 8 bitów.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 9a): poprawny znak to <code>&lt;</code>, ponieważ <code>200 Mb/s &lt; 100 MB/s</code> (1 pkt; całe zad. 9: 3 pkt)."
  },
  "ark_rejonowy24xii_9_b": {
    "hint1": "Porównujesz dwie wielokrotności herca z różnymi przedrostkami: giga oraz mega.",
    "hint2": "Sprawdź, ile megaherców mieści się w jednym gigahercu (przelicznik wynosi tysiąc), i wyraź obie strony w tej samej jednostce.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 9b): poprawny znak to <code>=</code>, ponieważ <code>3 GHz = 3000 MHz</code> (1 pkt; całe zad. 9: 3 pkt)."
  },
  "ark_rejonowy24xii_9_c": {
    "hint1": "Aby porównać długości, wyraź prawą stronę w centymetrach zamiast w calach.",
    "hint2": "Pomnóż 10 przez podany w treści przelicznik 2,54 cm, a potem porównaj uzyskaną długość z 20 cm.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 9c): poprawny znak to <code>&lt;</code>, ponieważ <code>20 cm &lt; 10 cali</code> (1 pkt; całe zad. 9: 3 pkt)."
  },
  "ark_rejonowy24xii_10_a": {
    "hint1": "Rozbij obliczenia na trzy kroki: liczba pikseli jednego zdjęcia, rozmiar w bajtach jednego zdjęcia i rozmiar całej setki zdjęć.",
    "hint2": "Pomnóż <code>3000 × 4000 × 3 × 100</code>, a otrzymaną liczbę bajtów podziel przez miliard (<code>10⁹</code>).",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 10): poprawna wartość to 3,6 GB (1 pkt; w arkuszu opcja D; całe zad. 10: 2 pkt).",
    "acceptedExtra": [
      "3,6GB",
      "3.6GB"
    ]
  },
  "ark_rejonowy24xii_10_b": {
    "hint1": "Najpierw przelicz czas trwania nagrania z minut na sekundy, aby dopasować go do podanej szybkości zapisu.",
    "hint2": "Pomnóż 600 sekund przez 32 kB, a następnie podziel wynik w kilobajtach przez 1000 zgodnie z przelicznikiem z treści.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 10): poprawna wartość to 19,2 MB (1 pkt; w arkuszu opcja F; całe zad. 10: 2 pkt).",
    "acceptedExtra": [
      "19,2MB",
      "19.2MB"
    ]
  },
  "ark_rejonowy24xii_11_a": {
    "hint1": "Policz liczbę boków na podstawie liczby powtórzeń pętli oraz sprawdź łączny kąt obrotu po jej zakończeniu.",
    "hint2": "Skoro <code>5 × 72° = 360°</code>, duszek wykonuje dokładnie jeden pełny obrót wokół wielokąta bez przecinania boków.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 11): zadania ze Scratcha oceniano łącznie (3 poprawne dopasowania = 2 pkt, 1 poprawne = 1 pkt)."
  },
  "ark_rejonowy24xii_11_b": {
    "hint1": "Pomnóż liczbę powtórzeń przez kąt obrotu — tym razem suma skrętów przekracza jeden pełny obrót 360°.",
    "hint2": "Kąt 144° jest dwukrotnie większy od kąta zewnętrznego zwykłego pięciokąta, przez co kolejne odcinki krzyżują się w środku i tworzą ramiona.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 11): zadania ze Scratcha oceniano łącznie (3 poprawne dopasowania = 2 pkt, 1 poprawne = 1 pkt)."
  },
  "ark_rejonowy24xii_11_c": {
    "hint1": "Prześledź jedno powtórzenie pętli krok po kroku: dokąd duszek idzie i gdzie znajduje się przed wykonaniem obrotu?",
    "hint2": "Ruch o −100 cofa duszka dokładnie do punktu startowego po narysowaniu pojedynczego promienia, a dopiero tam zmienia się kierunek.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 11): zadania ze Scratcha oceniano łącznie (3 poprawne dopasowania = 2 pkt, 1 poprawne = 1 pkt)."
  },
  "ark_rejonowy24xii_12": {
    "hint1": "Podstaw wartość <code>26² = 676</code> i wykonaj kolejno mnożenia przed zsumowaniem składników.",
    "hint2": "Oblicz najpierw <code>24 × 676</code>, potem <code>6 × 26</code>, a na końcu dodaj oba iloczyny oraz liczbę 4.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 12): poprawny numer ostatniej kolumny XFD to 16384 (1 pkt; w arkuszu była to opcja C).",
    "acceptedExtra": [
      "16 384"
    ]
  },
  "ark_rejonowy24xii_13_a": {
    "hint1": "Przypomnij sobie, czy funkcja <code>range(start, stop)</code> w Pythonie obejmuje drugi podany argument.",
    "hint2": "Ponieważ pętla zatrzymuje się o jeden krok przed granicą <code>stop</code>, końcowy parametr musi być o 1 większy od ostatniego mianownika <code>N</code>.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 13): poprawna granica pętli <code>for</code> to <code>N+1</code> (po 1 pkt za element, całe zad. 13: 3 pkt)."
  },
  "ark_rejonowy24xii_13_b": {
    "hint1": "Porównaj działanie dwóch różnych operatorów dzielenia w Pythonie 3 na przykładzie <code>i = 2</code>.",
    "hint2": "Podwójny ukośnik wykonuje dzielenie całkowite i obcina część dziesiętną do zera dla <code>i &gt; 1</code>, a w szeregu potrzebne są ułamki.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 13): poprawna instrukcja w kluczu to <code>suma = suma + 1 / i</code> (po 1 pkt za element, całe zad. 13: 3 pkt)."
  },
  "ark_rejonowy24xii_14_a": {
    "hint1": "Zapisuj kolejno pary liczb po każdym odejmowaniu mniejszej wartości od większej.",
    "hint2": "Zacznij od pary (24, 40), zmniejsz 40 o 24, a potem w kolejnych krokach od większej liczby odejmuj mniejszą, aż obie będą jednakowe.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 14): dla 24/40 klucz wymagał NWD = 8, krok b) = 1 i krok c) = 2 (1 pkt za cały wiersz = 3 poprawne liczby).",
    "acceptedExtra": [
      "NWD = 8",
      "NWD=8"
    ]
  },
  "ark_rejonowy24xii_14_b": {
    "hint1": "Sprawdź warunek zakończenia algorytmu jeszcze przed wykonaniem pierwszego kroku pętli.",
    "hint2": "Ponieważ obie liczby wejściowe są identyczne od samego startu, pętla odejmowania ani razu się nie uruchomi.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 14): dla 16/16 klucz wymagał NWD = 16, krok b) = 0 i krok c) = 0 (1 pkt za cały wiersz = 3 poprawne liczby).",
    "acceptedExtra": [
      "0 odejmowań",
      "zero"
    ]
  },
  "ark_rejonowy24xii_15": {
    "hint1": "Odrzuć atrybuty odpowiadające za szerokość w pikselach albo opis dymka podpowiedzi.",
    "hint2": "Szukany atrybut łączy angielski skrót słowa oznaczającego kolumnę oraz wyraz określający rozciągłość komórki.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 15): tabela HTML była punktowana łącznie do 3 pkt (5–6 poprawnych = 3 pkt, 3–4 = 2 pkt, 1–2 = 1 pkt)."
  },
  "ark_rejonowy24xii_17": {
    "hint1": "Porównaj, ile informacji niesie pojedyncza cyfra w systemie o podstawie 2 oraz w systemie o podstawie 16.",
    "hint2": "Jedna cyfra szesnastkowa zastępuje nawet cztery cyfry dwójkowe — sprawdź, czy zapis o większej podstawie może wymagać więcej znaków niż zapis dwójkowy.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 17): klucz prawda/fałsz z konwersji systemów to A. P, B. P, C. F, D. F, E. F, F. P (5–6 = 3 pkt, 3–4 = 2 pkt, 1–2 = 1 pkt)."
  },
  "ark_rejonowy24xii_18": {
    "hint1": "Wypisz wszystkie trzy mecze rozgrywane przez drużynę C i ustal wynik każdego z nich na podstawie opisu.",
    "hint2": "Drużyna C przegrała spotkania z A i B (po 0 pkt), więc o jej dorobku decyduje wyłącznie trzeci mecz przeciwko drużynie D.",
    "keyNote": "Klucz Rejonowy XII 2024 (zad. 18): tabela meczów 8A–8D była punktowana łącznie do 3 pkt (5–6 poprawnych = 3 pkt, 3–4 = 2 pkt, 1–2 = 1 pkt).",
    "acceptedExtra": [
      "1 punkt",
      "1 pkt"
    ]
  },
  "ark_final25_1_a": {
    "hint1": "Prześledź, o ile rośnie zmienna w jednym obiegu pętli i ile razy pętla się wykonuje.",
    "hint2": "Skoro długość zaczyna od zera i w każdym z 15 powtórzeń zwiększa się o 20, pomnóż te dwie liczby.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 1a): poprawna odpowiedź 300 (po 1 pkt za każdą poprawną odpowiedź, łącznie 2 pkt za zad. 1)."
  },
  "ark_final25_1_b": {
    "hint1": "W kolejnych powtórzeniach duszek pokonuje coraz dłuższe odcinki: 20, 40, 60 i tak dalej aż do ostatniego kroku.",
    "hint2": "Zsumuj ciąg arytmetyczny o 15 wyrazach od 20 do 300, np. łącząc pierwszy wyraz z ostatnim w pary.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 1b): odpowiedź C = 2400 (po 1 pkt za każdą poprawną odpowiedź, łącznie 2 pkt za zad. 1)."
  },
  "ark_final25_2": {
    "hint1": "Zastanów się, jak nazywa się funkcja smartfona zamieniająca go w bezprzewodowy punkt łączności dla innych urządzeń.",
    "hint2": "Odrzuć opcje niezwiązane z udostępnianiem internetu (wyłączenie sieci, folder systemowy, element edytora tekstu) i wybierz angielską nazwę punktu dostępowego.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 2): pełne zadanie obejmowało dopasowanie 3 elementów (5G, Wi-Fi/hotspot, płatność zbliżeniowa — 1 pkt za 1 poprawne dopasowanie, 2 pkt za wszystkie 3). Tu sprawdzana jest funkcja punktu dostępu Wi-Fi."
  },
  "ark_final25_3_a": {
    "hint1": "W miejsce znaku zapytania możesz wpisać tylko jedną z dwóch cyfr systemu dwójkowego — sprawdź obie możliwości.",
    "hint2": "Przelicz na system dziesiętny dwa warianty pięciobitowej liczby: <code>10111₂</code> oraz <code>11111₂</code>, i wybierz ten mniejszy od 25.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 3a): 10111₂ < 25₁₀ (po 1 pkt za każdą poprawną odpowiedź, łącznie 2 pkt za zad. 3)."
  },
  "ark_final25_3_b": {
    "hint1": "W systemie szesnastkowym cyfra na lewo od jedności ma wagę 16, a wartości większe od 9 zapisuje się wielkimi literami.",
    "hint2": "Sprawdź, jaką wartość dziesiętną ma <code>19₁₆</code>, a następnie wskaż bezpośrednio kolejną cyfrę HEX, która da liczbę większą od 25.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 3b): w pełnym zadaniu za dowolną literę A–F przyznawano 1 pkt (łącznie 2 pkt za zad. 3). W tej wersji pytania wymagana jest najmniejsza cyfra HEX."
  },
  "ark_final25_4_a": {
    "hint1": "Przypomnij sobie różnicę między grafiką rastrową zapisywaną jako siatka pikseli a grafiką opartą na figurach geometrycznych.",
    "hint2": "Trzy z podanych formatów przechowują bitmapy; wybierz format wektorowy, który można skalować bez utraty ostrości.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 4): do grafiki wektorowej pasuje SVG; w pełnym zadaniu oceniano dopasowanie PNG, SVG i XCF (1 pkt za 1 poprawne, 2 pkt za wszystkie 3)."
  },
  "ark_final25_4_b": {
    "hint1": "Eksport do płaskich formatów obrazów zwykle scala elementy i nie zachowuje struktury roboczej programu graficznego.",
    "hint2": "Odrzuć format dźwiękowy, tekstowy plik tabelaryczny i typowy format zdjęć — wskaż natywny format projektu GIMP-a.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 4): projekt GIMP-a z warstwami to XCF; w pełnym zadaniu oceniano PNG, SVG i XCF (1 pkt za 1 poprawne, 2 pkt za wszystkie 3)."
  },
  "ark_final25_4_c": {
    "hint1": "Zastanów się, do jakiego rodzaju danych służy ten format i czy podczas kompresji traci szczegóły obrazu.",
    "hint2": "Jest to format oparty na siatce pikseli, który odtwarza obraz bez utraty jakości i potrafi zapisać kanał przezroczystości.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 4): opis pasuje do PNG; w pełnym zadaniu oceniano PNG, SVG i XCF (1 pkt za 1 poprawne, 2 pkt za wszystkie 3)."
  },
  "ark_final25_5_a": {
    "hint1": "Najpierw ustal, czy liczba początkowa jest parzysta, czy nieparzysta, aby wybrać odpowiednią regułę.",
    "hint2": "Ponieważ 3 jest liczbą nieparzystą, podstaw ją za <code>n</code> do wzoru <code>3n + 1</code> i wykonaj obliczenie.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 5): ciąg Collatza od 3 to 10, 5, 16, 8, 4, 2, 1 (1 pkt za ciąg; łącznie 4 pkt za zad. 5). Tu podajemy pierwszy krok po 3."
  },
  "ark_final25_5_b": {
    "hint1": "Każda potęga dwójki o dodatnim wykładniku jest liczbą parzystą, więc na każdym etapie dzielisz ją przez 2.",
    "hint2": "Jedno dzielenie przez 2 zmniejsza wykładnik potęgi o 1; policz, ile razy trzeba go zmniejszyć, aby dojść do <code>2⁰ = 1</code>.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 5): liczba kroków dla 2²⁰²⁵ wynosi 2025 (1 pkt; łącznie 4 pkt za całe zad. 5)."
  },
  "ark_final25_5_c": {
    "hint1": "Liczba parzysta dzieli się przez 2 bez reszty — poszukaj operatora wyznaczającego resztę z dzielenia.",
    "hint2": "W Pythonie znak <code>/</code> oznacza zwykłe dzielenie, a resztę daje operator modulo <code>%</code>; porównaj tę resztę z zerem.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 5): warunek parzystości to <code>if c % 2 == 0</code> lub <code>c % 2 != 1</code> (w C++ z nawiasami), pętla <code>while c != 1</code> lub <code>c &gt; 1</code> (łącznie 4 pkt za zad. 5)."
  },
  "ark_final25_6": {
    "hint1": "Typowa poczta elektroniczna ma ograniczenia maksymalnego rozmiaru załącznika (często około 20–25 MB).",
    "hint2": "Zamiast wysyłać ciężki plik bezpośrednio w wiadomości, umieść go na dysku sieciowym i zadbaj o dostęp dla odbiorcy.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 6): 1 pkt za poprawną odpowiedź dotyczącą udostępnienia pliku w chmurze przez link."
  },
  "ark_final25_7": {
    "hint1": "Porównaj stosunek szerokości do wysokości każdej rozdzielczości, dzieląc obie liczby przez wspólny dzielnik.",
    "hint2": "W standardzie 16:9 stosunek szerokości do wysokości wynosi około 1,78; oblicz ten iloraz dla każdej opcji i wskaż rozdzielczość o wyraźnie bardziej wydłużonych, panoramicznych proporcjach.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 7): 1 pkt za wskazanie rozdzielczości 2560 × 1080 (proporcje inne niż 16:9)."
  },
  "ark_final25_8": {
    "hint1": "Wypisz liczbę nowych kwadratów na poziomach 1, 2 i 3 i poszukaj prostej zależności między kolejnymi poziomami.",
    "hint2": "Skoro każdy końcowy kwadrat tworzy dwa nowe, liczba nowych kwadratów podwaja się na każdym poziomie — pomnóż wynik z poziomu 3 przez 2.",
    "keyNote": "Oficjalny klucz (Finał 2025, zad. 8): w arkuszu za zad. 8 przyznawano 1 pkt (klucz arkusza wskazuje hasło sieć / graf); w tym wariancie pytamy o liczbę nowych kwadratów na 4. poziomie drzewa Pitagorasa."
  },
  "ark_szkolny25_1": {
    "hint1": "Zastanów się, które słowo kluczowe odpowiada za instrukcję warunkową, a które służy do wczytywania, konwersji lub wypisywania danych.",
    "hint2": "Szukane słowo w języku angielskim oznacza „jeśli” i pozwala wykonać blok instrukcji tylko po spełnieniu warunku.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 1): 1 pkt za wskazanie instrukcji warunkowej <code>if</code>."
  },
  "ark_szkolny25_2": {
    "hint1": "Przelicz osobno liczbę oznaczającą dzień (13) oraz numer miesiąca (listopad) na system dwójkowy.",
    "hint2": "Rozłóż 13 oraz numer jedenastego miesiąca na sumę potęg dwójki (8, 4, 2, 1) i zapisz wyniki dokładnie w kolejności dzień–miesiąc.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 2): 1 pkt za poprawną parę binarną 1101–1011."
  },
  "ark_szkolny25_4": {
    "hint1": "Odrzuć pojęcia związane z wyłudzaniem haseł, porządkowaniem danych na dysku oraz trasowaniem pakietów w sieci.",
    "hint2": "Właściwy termin pochodzi z języka angielskiego i łączy słowa oznaczające dzielenie się (<em>sharing</em>) oraz rodzicielstwo (<em>parenting</em>).",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 4): 1 pkt za wskazanie pojęcia sharenting."
  },
  "ark_szkolny25_5": {
    "hint1": "Litery B, I oraz U w skrótach klawiszowych wywodzą się od angielskich nazw trzech podstawowych stylów czcionki.",
    "hint2": "Dopasuj kolejno znaczenia słów <em>bold</em>, <em>italic</em> oraz <em>underline</em>, pilnując kolejności skrótów z treści zadania.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 5): 1 pkt za poprawne dopasowanie wszystkich trzech skrótów (POGRUBIENIE – &lt;CTRL + B&gt;, KURSYWA – &lt;CTRL + I&gt;, PODKREŚLENIE – &lt;CTRL + U&gt;)."
  },
  "ark_szkolny25_6": {
    "hint1": "W Scratchu kierunek ruchu określa się kątami jak na tarczy zegara: od góry zgodnie z ruchem wskazówek zegara.",
    "hint2": "Skoro prawo to 90°, a dół to 180°, cofnij się o jeden kąt prosty względem kierunku w prawo, aby ustawić ruch w górę.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 6): 1 pkt za wskazanie kierunku ruchu do góry (0°)."
  },
  "ark_szkolny25_7": {
    "hint1": "W języku HTML odsyłacze tworzy się osobnym znacznikiem kotwicy, a nie znacznikiem akapitu czy grafiki.",
    "hint2": "Zwróć uwagę na poprawną nazwę znacznika odnośnika oraz właściwy atrybut przechowujący adres docelowy (nie <code>src</code>).",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 7): 1 pkt za wskazanie poprawnego zapisu linku <code>&lt;a href=\"...\"&gt;</code>."
  },
  "ark_szkolny25_9_a": {
    "hint1": "Odczytaj z tabelki kod dla każdej kolejnej litery słowa BAJT i zapisz je w tej samej kolejności.",
    "hint2": "Zapisz cztery grupy zer i jedynek dla liter B, A, J, T, rozdzielając kolejne znaki pojedynczymi spacjami.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 9a): 1 pkt za zakodowanie BAJT jako 1000 01 0111 1."
  },
  "ark_szkolny25_9_b": {
    "hint1": "Rozdziel podany ciąg w miejscach spacji na cztery osobne grupy i wyszukaj każdą z nich w słowniku.",
    "hint2": "Dopasowanie czterech kolejnych kodów da znany w grafice komputerowej i druku czteroliterowy skrót.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 9b): 1 pkt za odkodowanie ciągu 1010 11 1011 101 jako CMYK."
  },
  "ark_szkolny25_10": {
    "hint1": "Ten klawisz znajduje się zwykle po prawej stronie spacji i ułatwia obsługę wybranego elementu samą klawiaturą.",
    "hint2": "Zastanów się, jaka akcja myszą wyświetla listę poleceń przypisanych do aktywnego elementu (podobnie jak <kbd>Shift+F10</kbd>).",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 10): 1 pkt za wskazanie funkcji klawisza menu kontekstowego (w oryginalnym kluczu arkusza zad. 10 miało odpowiedź NIE za 1 pkt)."
  },
  "ark_szkolny25_11": {
    "hint1": "Trzy spośród wymienionych standardów dotyczą wyłącznie przewodowych połączeń obrazu, dysków lub wejść w komputerze.",
    "hint2": "Wskaż bezprzewodowy standard krótkiego zasięgu, którego nazwa pochodzi od przydomka historycznego króla Haralda Sinozębego.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 11): 1 pkt za odpowiedź bluetooth. Uwaga z klucza: jeśli podano skrót bt lub symbol, również przyznawano 1 pkt."
  },
  "ark_szkolny25_12_a": {
    "hint1": "Zwróć uwagę, które porty służą wyłącznie do przesyłania obrazu albo dźwięku, a które do uniwersalnej wymiany danych.",
    "hint2": "Odrzuć złącza monitorowe oraz gniazdo słuchawkowe; wybierz uniwersalny interfejs szeregowy służący do podłączania pamięci zewnętrznych i peryferiów.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 12a): 1 pkt za wskazanie złącza USB (po 1 pkt za każdy z trzech podpunktów zad. 12)."
  },
  "ark_szkolny25_12_b": {
    "hint1": "Zastanów się, w jakich formatach zapisuje się zdjęcia cyfrowe oraz proste animacje graficzne w internecie.",
    "hint2": "Trzy z wymienionych rozszerzeń dotyczą pojedynczych obrazów rastrowych; wybierz format przeznaczony do dokumentów wielostronicowych.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 12b): 1 pkt za wskazanie formatu dokumentu PDF (po 1 pkt za każdy z trzech podpunktów zad. 12)."
  },
  "ark_szkolny25_12_c": {
    "hint1": "W informatyce rozróżnia się jednostki oznaczone małą i dużą literą B — większa składa się z 8 podstawowych jednostek informacji.",
    "hint2": "Nie myl tej jednostki z bitem (małe b); podaj nazwę jednostki odpowiadającej wielkiej literze B, od której tworzy się przedrostki kB, MB czy GB.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 12c): 1 pkt za odpowiedź bajt. Uwaga z klucza: jeśli podano bit i/lub dodano pełny przedrostek lub skrót (k, M, G), również przyznawano 1 pkt.",
    "acceptedExtra": [
      "bit",
      "bity",
      "kB",
      "MB",
      "GB",
      "kilobajt",
      "kilobajty",
      "megabajt",
      "megabajty",
      "gigabajt",
      "gigabajty",
      "kb",
      "Mb",
      "Gb",
      "kilobit",
      "megabit",
      "gigabit"
    ]
  },
  "ark_szkolny25_13": {
    "hint1": "Pole nazwy leży na lewo od paska formuły i wskazuje położenie bieżącego zaznaczenia w arkuszu kalkulacyjnym.",
    "hint2": "Odróżnij wartość lub formułę wpisaną w komórce od jej współrzędnych złożonych z litery kolumny i numeru wiersza.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 13): 1 pkt za wskazanie adresu aktywnej komórki w polu nazwy."
  },
  "ark_szkolny25_14_a": {
    "hint1": "Sprawdź, jak zachowałby się wynik mnożenia kolejnych liczb, gdyby wartość początkowa zmiennej wynosiła zero.",
    "hint2": "Wybierz element neutralny mnożenia — liczbę, której pomnożenie przez dowolną wartość daje tę samą wartość.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 14a): 1 pkt za przypisanie iloczyn = 1 (w pełnym zadaniu osobny 1 pkt za warunek pętli licznik == 10)."
  },
  "ark_szkolny25_14_b": {
    "hint1": "Zanim zaczniesz obliczać iloczyn w pamięci, przyjrzyj się uważnie wszystkim czynnikom wymienionym w zadaniu.",
    "hint2": "Zwróć uwagę na pierwszy czynnik tego ciągu cyfr — jego obecność przesądza o wyniku całego mnożenia.",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 14b): 1 pkt za wynik 0 (iloczyn wszystkich cyfr 0..9 zawiera zero)."
  },
  "ark_szkolny25_15": {
    "hint1": "Oba symbole spotkasz przy nazwach marek, logo firm i produktów — nie dotyczą parametrów sprzętowych komputera.",
    "hint2": "Nie myl ich z symbolem © oznaczającym prawo autorskie; skróty te pochodzą od angielskiego określenia marki handlowej (<em>trademark</em>).",
    "keyNote": "Oficjalny klucz (Etap szkolny 2025, zad. 15): 1 pkt za powiązanie symboli ™ i ® ze znakami towarowymi."
  },
  "ark_rejonowy26_1": {
    "hint1": "Zastanów się, w jakim rodzaju programu tworzysz szablon listu lub zaproszenia, do którego potem wstawia się pola z danymi adresatów.",
    "hint2": "Korespondencja seryjna łączy dokument tekstowy z bazą danych (np. tabelą z arkusza), więc odrzuć programy graficzne, muzyczne i ustawienia płyty głównej.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 1): korespondencję seryjną przygotowuje się w edytorze tekstu, np. Word lub Writer (w arkuszu odpowiedź B, 1 pkt)."
  },
  "ark_rejonowy26_2": {
    "hint1": "Pomyśl, które narzędzie biurowe służy do pracy z wierszami, kolumnami i automatycznym grupowaniem liczb lub kategorii.",
    "hint2": "Tabela przestawna pozwala szybko sumować i filtrować zestawy danych bez ręcznego pisania wielu formuł — to funkcja programów tabelarycznych.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 2): tabele przestawne są narzędziem arkusza kalkulacyjnego, np. Excel lub Calc (w arkuszu odpowiedź A, 1 pkt)."
  },
  "ark_rejonowy26_3": {
    "hint1": "Odróżnij osadzenie pliku od wstawienia łącza — w przypadku łącza sama prezentacja przechowuje jedynie odwołanie do lokalizacji wideo.",
    "hint2": "Na innym komputerze odwołanie nie zadziała samo, jeśli brakuje docelowego nagrania lub zmieniła się ścieżka dostępu do niego.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 3): odpowiedź w arkuszu to TAK (1 pkt) — film wstawiony jako łącze wymaga przeniesienia pliku wideo na drugi komputer i zachowania poprawnego łącza."
  },
  "ark_rejonowy26_4": {
    "hint1": "Porównaj osadzenie z łączeniem: gdy obiekt jest osadzony, nie zależy już od zewnętrznego pliku źródłowego na dysku.",
    "hint2": "Osadzenie powoduje zapisanie zawartości dźwięku bezpośrednio wewnątrz prezentacji, co zwiększa jej rozmiar, ale ułatwia przenoszenie.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 4): odpowiedź w arkuszu to NIE (1 pkt — nie trzeba przenosić osobnego pliku), ponieważ osadzone nagranie znajduje się bezpośrednio w pliku prezentacji."
  },
  "ark_rejonowy26_5_a": {
    "hint1": "Domyślne zachowanie systemu Windows przy przeciąganiu myszą zależy od tego, czy folder źródłowy i docelowy leżą na tym samym dysku.",
    "hint2": "Przeciągnięcie między różnymi dyskami tworzy kopię, natomiast w obrębie jednego dysku lokalnego domyślna operacja zmienia lokalizację oryginału bez tworzenia duplikatu.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 5, cz. 1): na tym samym dysku domyślne przeciągnięcie bez klawiszy dodatkowych przenosi plik (w arkuszu odpowiedź D; po 1 pkt za każdą z 2 prawidłowych odpowiedzi, maks. 2 pkt)."
  },
  "ark_rejonowy26_5_b": {
    "hint1": "Przyjrzyj się klawiszom modyfikującym: jeden z nich wymusza przeniesienie, a inny pozostawia oryginał i tworzy jego kopię.",
    "hint2": "Podczas przeciągania z przytrzymanym właściwym klawiszem przy kursorze w Eksploratorze Windows pojawia się mały symbol „+” oznaczający kopiowanie.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 5, cz. 2): klawisz <kbd>Ctrl</kbd> przy przeciąganiu wymusza kopiowanie pliku (w arkuszu odpowiedź F; po 1 pkt za każdą z 2 prawidłowych odpowiedzi, maks. 2 pkt)."
  },
  "ark_rejonowy26_6": {
    "hint1": "Najpierw usuń pięć ostatnich cyfr z prawej strony liczby za pomocą dzielenia całkowitego przez odpowiednią potęgę dziesiątki.",
    "hint2": "Najpierw wykonaj dzielenie całkowite (<code>div</code>), które odetnie pięć ostatnich cyfr PPPPC, a potem z otrzymanego sześciocyfrowego początku RRMMDD weź resztę z dzielenia (<code>mod</code>), aby zachować dwie ostatnie cyfry.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 6): poprawny zapis to <code>(PESEL div 100000) mod 100</code> (w arkuszu odpowiedź C, 1 pkt)."
  },
  "ark_rejonowy26_7_a": {
    "hint1": "W polskim arkuszu kalkulacyjnym operacja dzielenia całkowitego ma nazwę opisową w języku polskim, a nie operator znany z Pythona.",
    "hint2": "Odrzuć funkcję zwracającą resztę z dzielenia oraz skrót <code>DIV</code> i operator <code>//</code>; wybierz polską funkcję wyznaczającą część całkowitą ilorazu.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 7, E1): <code>=CZ.CAŁK.DZIELENIA(A1;C1)</code> (po 1 pkt za każdą z dwóch formuł E1 i G1, razem 2 pkt)."
  },
  "ark_rejonowy26_7_b": {
    "hint1": "Resztę z dzielenia w arkuszu kalkulacyjnym oblicza nazwana funkcja z dwoma argumentami oddzielonymi średnikiem, a nie operator procenta.",
    "hint2": "Odrzuć zwykłe dzielenie i dodawanie komórek; poszukaj krótkiej trzyznakowej nazwy funkcji pochodzącej od pojęcia <em>modulo</em>.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 7, G1): <code>=MOD(A1;C1)</code> (po 1 pkt za każdą z dwóch formuł E1 i G1, razem 2 pkt)."
  },
  "ark_rejonowy26_8_a": {
    "hint1": "Powtarzaj litery klucza do długości tekstu jawnego i odczytaj numery wszystkich liter od 0 do 25 (A=0, Z=25).",
    "hint2": "Rozpisz klucz jako <code>RGBR</code> i dla każdej z czterech pozycji dodaj numer litery tekstu oraz klucza (dla pierwszej pary: 2 + 17 = 19), a sumę większą niż 25 pomniejsz o 26.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 8.A): zaszyfrowany tekst to <strong>T S Z B</strong> (1 pkt za w pełni prawidłową odpowiedź A; całe zad. 8 ma 4 pkt).",
    "acceptedExtra": [
      "T S Z B"
    ]
  },
  "ark_rejonowy26_8_b": {
    "hint1": "Przy odszyfrowywaniu szyfru Vigenère’a zamiast dodawać, odejmujesz numery liter powtórzonego klucza od numerów liter szyfrogramu.",
    "hint2": "Rozpisz klucz jako <code>BITB</code> (B=1, I=8, T=19); gdy po odjęciu na trzeciej pozycji otrzymasz liczbę ujemną, dodaj do niej 26 przed zamianą na literę.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 8.B): odszyfrowany tekst to <strong>B A J T</strong> (1 pkt za w pełni prawidłową odpowiedź B; całe zad. 8 ma 4 pkt).",
    "acceptedExtra": [
      "B A J T"
    ]
  },
  "ark_rejonowy26_8_c": {
    "hint1": "Skoro szyfrogram powstaje przez dodanie klucza do tekstu jawnego, to brakujący klucz odzyskasz przez odejmowanie.",
    "hint2": "Dla każdej z czterech pozycji oblicz różnicę: numer litery szyfrogramu minus numer litery tekstu jawnego (gdy wynik wyjdzie ujemny, dodaj 26).",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 8.C): odtworzony klucz to <strong>C A L C</strong> (1 pkt za w pełni prawidłową odpowiedź C; cz. D arkusza wymagała podziału słów na jednostki miary BIT, HERZ i modele barw CMYK, RGB).",
    "acceptedExtra": [
      "C A L C"
    ]
  },
  "ark_rejonowy26_9": {
    "hint1": "Chodzi o krótkie słowo zapożyczone z języka angielskiego, oznaczające tekstowe polecenie kierowane do modelu AI.",
    "hint2": "Wpisujesz je w oknie czatu z generatywną AI, aby określić zadanie, dane i format odpowiedzi; po angielsku wyraz ten oznacza „zachętę” lub „polecenie”.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 9): poprawna odpowiedź to <code>prompt</code> (1 pkt)."
  },
  "ark_rejonowy26_10_a": {
    "hint1": "Wyobraź sobie kształt połączeń na schemacie: wszystkie przewody rozchodzą się promieniście z jednego centralnego punktu.",
    "hint2": "W tej topologii komputery nie są spięte szeregowo w pętlę ani do jednej wspólnej szyny — każdy łączy się bezpośrednio z urządzeniem w środku.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 10, cz. 1): poprawna odpowiedź to topologia gwiazdy (w arkuszu odpowiedź A, 1 pkt; całe zad. 10 ma 3 pkt)."
  },
  "ark_rejonowy26_10_b": {
    "hint1": "Porównaj sumę odległości dla punktu na brzegu siatki oraz punktu położonego bliżej jej środka — skrajne położenie wydłuża kable do przeciwległej krawędzi.",
    "hint2": "W siatce parzystej 4×4 dwie wewnętrzne kolumny i dwa wewnętrzne wiersze dają identyczną, najmniejszą sumę odległości poziomych i pionowych.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 10, cz. 2): optymalnym miejscem jest dowolny z czterech punktów środkowych siatki (w arkuszu zaznaczenie U w dowolnym z czterech pól na środku, 1 pkt)."
  },
  "ark_rejonowy26_10_c": {
    "hint1": "Rozdziel trasę każdego kabla na składową poziomą (różnica kolumn) oraz pionową (różnica wierszy) i policz obie sumy oddzielnie.",
    "hint2": "W jednym wierszu odległości poziome od drugiej kolumny wynoszą kolejno 2 m, 0 m, 2 m i 4 m; pomnóż ich sumę przez 4 wiersze, a potem dodaj identyczną sumę dla odległości pionowych.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 10, cz. 3): łączna minimalna długość wynosi 64 m; w arkuszu konkursowym pytano, czy wystarczy 50 m przewodu (odpowiedź w kluczu: NIE, 1 pkt).",
    "acceptedExtra": [
      "64m"
    ]
  },
  "ark_rejonowy26_11": {
    "hint1": "Liczby binarne kończące się na dwie jedynki są nieparzyste i dają resztę 3 przy dzieleniu przez 4.",
    "hint2": "Dodawaj kolejno 4 do wartości 7, aby znaleźć dalsze liczby z zakresu 0–15 o takiej samej końcówce bitowej, a następnie zapisz je jako litery szesnastkowe (gdzie 10 to początek liter).",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 11): poprawne cyfry to B i F (po 1 pkt za każdą; przy 3 odpowiedziach w tym 1 niepoprawnej = 1 pkt, przy 4 lub więcej odpowiedziach = 0 pkt)."
  },
  "ark_rejonowy26_12": {
    "hint1": "Oddziel interfejsy transmisji obrazu, dźwięku i zasilania od standardów komunikacji sieciowej.",
    "hint2": "Szukasz zestawu łączącego przewodową kartę sieciową na skrętkę z bezprzewodową siecią lokalną.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 12): sieciowe połączenia to Ethernet (RJ-45) i Wi-Fi; w oryginalnym arkuszu analizowano połączenia i wtyczki (Bluetooth, brak Wi-Fi, 2 wtyczki; 3 poprawne = 2 pkt, 1 poprawna = 1 pkt)."
  },
  "ark_rejonowy26_13_a": {
    "hint1": "Funkcja <code>range()</code> w Pythonie 3 wymaga liczby całkowitej, więc zwykłe dzielenie zwracające ułamek wywoła błąd.",
    "hint2": "Odrzuć resztę z dzielenia oraz pusty zakres zerowy; wybierz operator dzielenia całkowitego w Pythonie 3.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 13, linia 6): w Pythonie 3 dzielenie całkowite to <code>//</code> (w arkuszu w ogólnym zapisie algorytmu podano <code>dl / 2</code> jako dzielenie, 1 pkt; całe zad. 13 ma 3 pkt)."
  },
  "ark_rejonowy26_13_b": {
    "hint1": "Instrukcja warunkowa przerywa pętlę i zwraca fałsz wtedy, gdy znaki z przeciwnych końców słowa nie są takie same.",
    "hint2": "W Pythonie warunek nierówności („jest różne od”) zapisuje się dwuznakowym operatorem złożonym z wykrzyknika i znaku równości.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 13, linia 7): warunek porównujący różne znaki to <code>x[i] != x[dl-i-1]</code> (1 pkt; całe zad. 13 ma 3 pkt)."
  },
  "ark_rejonowy26_13_c": {
    "hint1": "Skoro podczas pętli nie wykryto ani jednej niezgodnej pary znaków, badany napis spełnia definicję palindromu.",
    "hint2": "Funkcja logiczna po zakończeniu całej pętli powinna zwrócić wartość oznaczającą prawdę (w Pythonie pisaną wielką pierwszą literą).",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 13, linia 9): poprawna wartość zwracana po pętli to <code>True</code> (w kluczu arkusza uznawano także zapis <code>true</code> lub „prawda”, 1 pkt)."
  },
  "ark_rejonowy26_14_a": {
    "hint1": "Rozłóż liczbę 45 na sumę różnych potęg dwójki (32, 16, 8, 4, 2, 1) albo dziel ją kolejno przez 2 i czytaj reszty od końca.",
    "hint2": "Największa potęga dwójki mieszcząca się w 45 to 32 (reszta 13); sprawdź kolejno, które z wag 16, 8, 4, 2 i 1 dają brakującą sumę.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 14.A): <code>T = 101101</code> (1 pkt; całe zad. 14 ma 4 pkt)."
  },
  "ark_rejonowy26_14_b": {
    "hint1": "Każda liczba zapisana binarnie za pomocą samych jedynek jest o 1 mniejsza od kolejnej potęgi liczby 2.",
    "hint2": "Oblicz wartości postaci 2ⁿ − 1 dla kolejnych wykładników i wskaż wyłącznie te wyniki, które w systemie dziesiętnym mieszczą się między 10 a 99.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 14.B): <code>L = 15</code> lub <code>L = 31</code> lub <code>L = 63</code> (1 pkt; cz. C i D w arkuszu dotyczyły odpowiedzi NIE oraz opisu, że algorytm zamienia liczbę dziesiętną na zapis binarny)."
  },
  "ark_rejonowy26_15": {
    "hint1": "Zastanów się, który znacznik HTML odpowiada za wstawienie grafiki, a który za utworzenie klikalnego hiperłącza.",
    "hint2": "Atrybuty adresu docelowego i sposobu otwarcia karty należą do otwierającego znacznika odnośnika, który obejmuje obrazek — nigdy do znacznika zamykającego.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 15): atrybuty <code>href</code> i <code>target=\"_blank\"</code> umieszcza się w znaczniku <code>&lt;a&gt;</code> otaczającym <code>&lt;img&gt;</code> (w arkuszu odpowiedź A, 1 pkt)."
  },
  "ark_rejonowy26_16": {
    "hint1": "Jednoliterowe nazwy kolumn (od pierwszej do dwudziestej szóstej) kończą się na Z1, po czym zaczynają się kolumny dwuliterowe.",
    "hint2": "Po kolumnie Z1 (26) pierwsza seria 26 kolumn ma prefiks pierwszej litery alfabetu, a kolejna prefiks drugiej — policz, w której kolejnej serii wypada 100, i pamiętaj o numerze wiersza.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 16): poprawny adres to <strong>CV1</strong>; zgodnie z kluczem sama nazwa kolumny <strong>CV</strong> również jest uznawana za prawidłową odpowiedź (1 pkt).",
    "acceptedExtra": [
      "CV"
    ]
  },
  "ark_rejonowy26_17": {
    "hint1": "Odrzuć zestawy zawierające systemy operacyjne, edytory kodu oraz oprogramowanie biurowe do arkuszy i prezentacji.",
    "hint2": "Szukasz trójki aplikacji służących do tworzenia i edycji grafiki rastrowej oraz wektorowej.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 17): programy graficzne to GIMP, Inkscape, Paint (w arkuszu przyporządkowanie: edytory tekstu I, II, VI; grafika III, VII, VIII; systemy IV, V, IX; 3 poprawne = 2 pkt, 1 poprawna = 1 pkt)."
  },
  "ark_rejonowy26_19": {
    "hint1": "To pojęcie z zakresu psychologii i higieny cyfrowej, wywodzące się od angielskiego rozwinięcia <em>Fear Of Missing Out</em>.",
    "hint2": "Odrzuć terminy sprzętowe i edytorskie; skrót opisuje niepokój związany z obawą, że inni przeżywają coś ciekawego bez naszego udziału.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 19): FOMO to lęk przed tym, że ominie nas coś ważnego; w arkuszu zad. 19 stanowiło krzyżówkę z hasłami TITLE, PROFIL, IT, NO, EMO (3–4 poprawne = 2 pkt, 1–2 poprawne = 1 pkt)."
  },
  "ark_rejonowy26_20_a": {
    "hint1": "Wygląd komórki (np. kolor tła lub czcionki) ma się zmieniać dynamicznie w zależności od spełnienia określonego warunku.",
    "hint2": "Odrzuć opcje zmieniające strukturę siatki, widoczność nagłówków lub usuwające dane; wybierz narzędzie uzależniające styl od wartości.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 20, cz. 1): automatyczne wyróżnianie komórek według reguły zapewnia formatowanie warunkowe (w arkuszu odpowiedź A, 1 pkt; całe zad. 20 ma 2 pkt)."
  },
  "ark_rejonowy26_20_b": {
    "hint1": "Zwróć uwagę, który znak w oznaczeniach wszystkich klas ósmych pozostaje wspólny, a który ulega zmianie.",
    "hint2": "Pierwszy znak określa poziom klasy, natomiast litera na końcu oznacza oddział — filtr ma badać początek tekstu.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 20, cz. 2): filtr „Zaczyna się od...” (w kluczu dopuszczano też „Równa się...” z podaniem np. <code>8*</code>, 1 pkt; całe zad. 20 ma 2 pkt)."
  },
  "ark_rejonowy26_21_a": {
    "hint1": "Odróżnij pola wyboru jednokrotnego (okrągłe przyciski opcji) od kwadratowych pól wyboru wielokrotnego.",
    "hint2": "W ramach jednej nazwanej grupy przycisków <em>radio</em> wybranie nowej opcji automatycznie odznacza poprzednią.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 21): w jednej grupie pól <em>radio</em> można zaznaczyć tylko jedną odpowiedź (w arkuszu zad. 21 P/F: A. F, B. P, C. P, D. P; 3–4 poprawne = 2 pkt, 1–2 poprawne = 1 pkt)."
  },
  "ark_rejonowy26_21_b": {
    "hint1": "Pomyśl o trzech sposobach dołączania stylów CSS do dokumentu HTML: zewnętrzny arkusz, styl w nagłówku dokumentu oraz styl liniowy.",
    "hint2": "Sekcja <code>&lt;head&gt;</code> przechowuje metadane i reguły stylowania dla całego dokumentu, które przeglądarka wczytuje przed wyświetleniem treści.",
    "keyNote": "Klucz 2026 (etap rejonowy, zad. 21): tak, arkusz CSS w znaczniku <code>&lt;style&gt;</code> wewnątrz sekcji <code>&lt;head&gt;</code> poprawnie określa wygląd strony (w arkuszu zad. 21 P/F: A. F, B. P, C. P, D. P; 3–4 poprawne = 2 pkt, 1–2 poprawne = 1 pkt)."
  },
  "ark_final26_1": {
    "hint1": "Windows Hello to nowoczesny system logowania w systemie Windows wykorzystujący zarówno krótki kod lokalny, jak i biometrię.",
    "hint2": "Dwie z obsługiwanych metod wymagają odpowiedniego sprzętu (kamery na podczerwień lub czytnika linii papilarnych), a trzecia zastępuje długie hasło.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 1): Windows Hello obsługuje logowanie kodem PIN oraz biometrią — rozpoznawaniem twarzy i odciskiem palca."
  },
  "ark_final26_3": {
    "hint1": "Szukasz angielskiego terminu będącego połączeniem dwóch słów: <em>phone</em> (telefon) oraz <em>snubbing</em> (lekceważenie).",
    "hint2": "Nazwa zaczyna się od dwuznaku <code>ph</code> i kończy przyrostkiem <code>-ing</code>; opisuje sytuację zerkania w ekran smartfona podczas rozmowy z drugą osobą.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 3): poprawny termin to <code>phubbing</code>."
  },
  "ark_final26_4_a": {
    "hint1": "Przelicz najpierw obie liczby szesnastkowe na system dziesiętny, pamiętając wartości liter: D=13, E=14, F=15.",
    "hint2": "Po zamianie wykonaj dzielenie całkowite (<code>div</code> zwraca sam iloraz bez reszty), a otrzymaną liczbę dziesiętną zamień na zapis dwójkowy.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 4.a): FE₁₆ = 254, D₁₆ = 13, 254 div 13 = 19, czyli binarnie <strong>10011</strong>."
  },
  "ark_final26_4_b": {
    "hint1": "Operator <code>mod</code> oznacza resztę z dzielenia całkowitego; zamień najpierw obie liczby szesnastkowe na dziesiętne (A=10, B=11, C=12).",
    "hint2": "Dzielnikiem jest wartość 10, więc reszta z dzielenia liczby dziesiętnej przez 10 to jej ostatnia cyfra dziesiętna — zapisz tę resztę w systemie dwójkowym.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 4.b): CB₁₆ = 203, A₁₆ = 10, 203 mod 10 = 3, czyli binarnie <strong>11</strong> (akceptowany także zapis 4-bitowy <strong>0011</strong>)."
  },
  "ark_final26_5_a": {
    "hint1": "Przed sprawdzeniem pierwszego bitu suma końcowa jest jeszcze pusta, a pierwsza pozycja po prawej stronie odpowiada potędze 2⁰.",
    "hint2": "Gdyby początkowa waga wynosiła 0, mnożenie jej przez 2 na kolejnych pozycjach nigdy nie zmieniłoby jej wartości — wybierz zerowy wynik i jednostkową wagę startową.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 5.a): inicjalizacja algorytmu BIN→DEC od prawej strony to <code>wynik = 0; waga = 1</code>."
  },
  "ark_final26_5_b": {
    "hint1": "Zastanów się, jak zmieniają się wagi kolejnych pozycji w systemie dwójkowym, gdy idziesz od prawej strony ku lewej: 1, 2, 4, 8…",
    "hint2": "System binarny ma podstawę 2, więc każda kolejna pozycja na lewo ma dokładnie dwukrotnie większą wartość od poprzedniej.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 5.b): przy przejściu o jedną pozycję w lewo wagę należy pomnożyć przez 2 (<code>waga = 2 * waga</code>)."
  },
  "ark_final26_5_c": {
    "hint1": "Przypisz kolejnym bitom liczby <code>1110₂</code> od prawej strony wagi równe potęgom dwójki: 1, 2, 4, 8.",
    "hint2": "Dodaj do siebie wyłącznie wagi stojące pod cyfrą 1, a pozycję jedności z cyfrą 0 pomiń w sumowaniu.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 5.c): 1110₂ = 8 + 4 + 2 + 0 = <strong>14</strong>."
  },
  "ark_final26_6": {
    "hint1": "Szukasz kombinacji związanej z przejściem do nowej linii lub akapitu, ale wymuszającej rozpoczęcie kolejnej strony od razu.",
    "hint2": "Odrzuć skrót pogrubienia tekstu oraz zamknięcia okna; potrzebujesz klawisza zatwierdzającego nowy akapit w połączeniu z głównym klawiszem modyfikującym.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 6): podział strony w edytorze Microsoft Word wstawia skrót <kbd>Ctrl + Enter</kbd>."
  },
  "ark_final26_7": {
    "hint1": "Zagnieżdżona funkcja warunkowa przerywa sprawdzanie przy pierwszym spełnionym warunku, dlatego kolejność progów ma kluczowe znaczenie.",
    "hint2": "Jeśli zaczniesz od warunku niższego progu przy znaku <code>&gt;=</code>, wynik powyżej 90 spełni już pierwszy warunek i nie dotrze do drugiego — sprawdzaj progi od najwyższego.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 7): poprawna formuła najpierw sprawdza najwyższy próg 90, a dopiero w gałęzi fałszu próg 50: <code>=JEŻELI(A1&gt;=90;\"Laureat\";JEŻELI(A1&gt;=50;\"Finalista\";\"Uczestnik\"))</code>."
  },
  "ark_final26_9": {
    "hint1": "Zastanów się, z jakich urządzeń możesz otworzyć zapisane w chmurze dokumenty po zalogowaniu na swoje konto.",
    "hint2": "Dostęp do usług chmurowych działa przez przeglądarkę internetową oraz dedykowane aplikacje na laptopach, tabletach i smartfonach.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 9): poprawna odpowiedź to <strong>Nie</strong> — chmura umożliwia dostęp z różnych urządzeń (komputera, tabletu i smartfona)."
  },
  "ark_final26_10": {
    "hint1": "Pierwsze trzy litery oznaczają składowe barwy (czerwoną, zieloną i niebieską), a czwarta opisuje widoczność piksela lub warstwy.",
    "hint2": "Odrzuć parametry sieciowe, wymiary obrazu i taktowanie sprzętu; czwarta składowa steruje tym, czy obiekt zasłania tło w pełni, czy częściowo je przepuszcza.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 10): składnik A w modelu RGBA to kanał alfa, czyli stopień krycia / przezroczystości."
  },
  "ark_final26_11": {
    "hint1": "Zachowaj dokładną kolejność z pytania: najpierw długość ekranu, potem gęstość punktów na cal, następnie częstotliwość zegara, a na końcu przepustowość sieci.",
    "hint2": "Przekątna monitora wyrażana jest w angielskiej jednostce długości, rozdzielczość skanera to liczba punktów na cal, taktowanie procesora podaje się w gigahercach, a przepustowość internetu w megabitach na sekundę.",
    "keyNote": "Baza 2026 (etap wojewódzki — test, zad. 11): właściwa kolejność jednostek to <strong>Cale → dpi → GHz → Mb/s</strong>."
  },
  "rej21_2": {
    "hint1": "Odrzuć zestawy charakterystyczne dla edytorów tekstu, arkuszy kalkulacyjnych oraz pojedynczych obrazów rastrowych.",
    "hint2": "Szukaj zestawu łączącego format prezentacji LibreOffice Impress, dokument przenośny oraz nowoczesny format PowerPointa.",
    "keyNote": "Etap rejonowy III 2021, zad. 2 (1 pkt). Klucz wskazuje wyłącznie odpowiedź D (*.odp, *.pdf, *.pptx)."
  },
  "rej21_3": {
    "hint1": "Prześledź rozmiar pisaka w kolejnych powtórzeniach pętli bez zmiany pozycji x i y duszka.",
    "hint2": "Pierwsze przyłożenie pisaka stawia kropkę o rozmiarze 100, a kolejne stawiają na tym samym środku mniejsze kropki o rozmiarach 75, 50 i 25.",
    "keyNote": "Etap rejonowy III 2021, zad. 3 (1 pkt). Klucz potwierdza odpowiedź TAK (kolejne mniejsze kropki nakładają się na środek większych)."
  },
  "rej21_4": {
    "hint1": "Zwróć uwagę na dwa szczegóły: kopiowanie formuły w dół zmienia względne numery wierszy oraz czym różni się zapis A1 od napisu \"A1\".",
    "hint2": "Tabela danych D2:H4 musi pozostać nieruchoma dla wszystkich wierszy B1:B6, natomiast kryterium z kolumny A ma przesuwać się na A2, A3 itd. bez cudzysłowu.",
    "keyNote": "Etap rejonowy III 2021, zad. 4 (1 pkt). Klucz wskazuje C: bezwzględny zakres $D$2:$H$4 i względne kryterium A1 bez cudzysłowu."
  },
  "rej21_6": {
    "hint1": "Uważaj na wielkość litery „B” i „b”: rozmiar pliku podano w megabajtach, a prędkość łącza w megabitach na sekundę.",
    "hint2": "Pomnóż 750 MB przez 8, aby otrzymać rozmiar w megabitach, a następnie podziel wynik przez 100 Mb/s.",
    "keyNote": "Etap rejonowy III 2021, zad. 6 (1 pkt). Klucz wskazuje B (6000 Mb / 100 Mb/s = 60 s = ok. 1 minuty)."
  },
  "rej21_7": {
    "hint1": "Pierwszą brakującą cyfrę X odtworzysz, mnożąc pierwszy wynik div (105) przez 2 i dodając pierwszą resztę (0).",
    "hint2": "Cyfrę Z policz jako resztę z dzielenia 105 przez 2, a cyfrę Y odczytaj ze spisu reszt w kolejności od dołu do góry.",
    "keyNote": "Etap rejonowy III 2021, zad. 7 (3 pkt). Klucz: 210_D = 11010010_B oraz w wierszu 52 reszta 1 (po 1 pkt za każdą poprawną cyfrę)."
  },
  "rej21_9": {
    "hint1": "Ustal najpierw, jaką operację matematyczną realizuje pętla mnożąca z przez x dokładnie y razy.",
    "hint2": "Sprawdź osobno przypadek, w którym pętla ani razu nie zmienia wartości początkowej z = 1 (gdy y = 0 od samego początku).",
    "keyNote": "Etap rejonowy III 2021, zad. 9 (w oryginale 3 pkt: A=256, B=dwie zaznaczone opcje, C=\"Podnosi liczbę x do potęgi y\"). W B punkt przyznawano za pełne wskazanie obu warunków."
  },
  "rej21_11": {
    "hint1": "Przypomnij sobie, czy w zbiorze liczb rzeczywistych istnieje pierwiastek kwadratowy z liczby ujemnej.",
    "hint2": "Excel rozróżnia błąd niewłaściwego typu argumentu (#ARG!) od błędu niedozwolonej wartości liczbowej dla danej funkcji matematycznej.",
    "keyNote": "Etap rejonowy III 2021, zad. 11 (1 pkt). Klucz wskazuje B (ME: #LICZBA!, LOC: BŁĄD:502)."
  },
  "rej21_12": {
    "hint1": "Reszta z dzielenia przez 100 daje dwie ostatnie cyfry liczby, a dzielenie całkowite przez 100 odcina dwie ostatnie cyfry.",
    "hint2": "Przelicz dwie liczby binarne na dziesiętne (7-bitowa jedynka z przodu to 64, a siedem samych jedynek to 2^7 - 1) i porównaj wszystkie cztery wyniki.",
    "keyNote": "Etap rejonowy III 2021, zad. 12 (2 pkt). Klucz: MINI = 4321 div 100 (43), MAKS = 1111111_2 (127); wartości 98765 mod 100 i 1000001_2 są sobie równe (65)."
  },
  "rej21_14": {
    "hint1": "Pierwszy warunek wyłapał już lata dzielące się przez 400 (np. 2000), więc w kolejnej linii trzeba wykluczyć pozostałe pełne setki (np. 1900).",
    "hint2": "Gdy rok przejdzie przez oba warunki dla 400 i 100 i okaże się podzielny przez 4, jest rokiem przestępnym; w przeciwnym razie funkcja kończy się liczbą dni zwykłego lutego.",
    "keyNote": "Etap rejonowy III 2021, zad. 14 (3 pkt). Klucz: wiersz 3 daje 100, wiersz 4 daje 29, wiersz 5 daje 28 (po 1 pkt za każdą poprawną wartość)."
  },
  "rej21_15": {
    "hint1": "Uważaj na kolejność współrzędnych: w tym zadaniu pierwsza cyfra pary to numer kolumny, a dopiero druga to numer wiersza.",
    "hint2": "Sprawdź to na przykładzie z treści (H leży w 3. kolumnie i 2. wierszu, stąd 32), a następnie odczytaj osobno każdą z 4 liter słowa DYSK i 4 par kodu 31-23-45-52.",
    "keyNote": "Etap rejonowy III 2021, zad. 15 (2 pkt). Klucz: DYSK -> 41453452 (1 pkt), 31234552 -> CMYK (1 pkt)."
  },
  "rej21_16": {
    "hint1": "Zamiast dodawać 31 liczb po kolei, pogrupuj pierwszą i ostatnią liczbę (1 + 31), drugą i przedostatnią (2 + 30) itd.",
    "hint2": "Dla n dni suma 1 + 2 + ... + n wynosi n * (n + 1) / 2. Oblicz dokładnie wartość dla n = 31 oraz oszacuj rząd wielkości dla n = 365.",
    "keyNote": "Etap rejonowy III 2021, zad. 16 (2 pkt). Klucz: A = 496 (1 pkt), B = odpowiedź C: 5-cyfrowa (1 pkt)."
  },
  "rej21_17": {
    "hint1": "Przypomnij sobie, z jakiej karty w menu Excela wstawia się tabelę przestawną i co dzieje się z nią po zmianie danych źródłowych.",
    "hint2": "Tabela przestawna służy do podsumowywania i grupowania rekordów w tabeli, natomiast wykres przestawny to osobne narzędzie.",
    "keyNote": "Etap rejonowy III 2021, zad. 17 (1 pkt). Klucz wskazuje C jako zdanie fałszywe."
  },
  "rej21_18": {
    "hint1": "Poszukaj standardowego atrybutu HTML5 oznaczającego tekst alternatywny dla obrazu.",
    "hint2": "Nazwa atrybutu pochodzi od angielskiego słowa „alternative” i ma znaczenie również dla czytników ekranu.",
    "keyNote": "Etap rejonowy III 2021, zad. 18 (1 pkt). Klucz wskazuje A (atrybut alt)."
  },
  "rej21_19": {
    "hint1": "Przeanalizuj po kolei wszystkie trzy znaczniki w sekcji nagłówkowej: meta, title oraz link.",
    "hint2": "Kodowanie UTF-8 obsługuje polskie znaki diakrytyczne, a skrót CSS oznacza właśnie Cascading Style Sheets.",
    "keyNote": "Etap rejonowy III 2021, zad. 19 (2 pkt). Klucz: P P P (3 poprawne = 2 pkt, 2 poprawne = 1 pkt)."
  },
  "rej21_20": {
    "hint1": "Adres IPv4 składa się z czterech liczb z zakresu 0-255 oddzielonych kropkami.",
    "hint2": "W odpowiedzi polecenia ping pojawia się on w nawiasie kwadratowym tuż za nazwą domeny (nie myl go z wartością TTL ani czasem w ms).",
    "keyNote": "Etap rejonowy III 2021, zad. 20 (1 pkt). Klucz wymaga dokładnego zapisu 185.255.40.28 (0 punktów za dowolny błąd)."
  },
  "rej21_23": {
    "hint1": "Sprawdź, która kolumna jako główna dzieli tabelę na trzy spójne bloki od góry do dołu.",
    "hint2": "Wewnątrz każdej klasy wyniki maleją od 100% do 80%, a przy takim samym wyniku (np. Adam i Ewa w 8B lub Ewa i Jan w 8C) rozstrzyga kolejność alfabetyczna imion.",
    "keyNote": "Etap rejonowy III 2021, zad. 23 (2 pkt). Klucz: 1. Klasa - R, 2. Wynik - M, 3. Uczeń - R (1 pkt za kolejność pól + 1 pkt za wszystkie kierunki)."
  },
  "rej22_10": {
    "hint1": "Podziel ciąg rzutów na kolejne pary (Jasiu, Małgosia), pamiętając że na pozycji 1., 3., 5. rzuca Jasiu.",
    "hint2": "W środkowych czterech parach (4-3, 2-1, 2-3, 4-5) jest remis 2:2. Ostatnia para musi zakończyć grę remisem na kostce, a pierwsza dać Jasiowi prowadzenie.",
    "keyNote": "Etap rejonowy I 2022, zad. 10 (2 pkt). Klucz dla trzeciej gry („Wygrał Jasiu”): cyfra 6 na początku i cyfra 6 na końcu."
  },
  "rej22_15": {
    "hint1": "Przypomnij sobie, do czego służy połączenie dokumentu wzorcowego ze źródłem rekordów (listą adresatów) w Wordzie.",
    "hint2": "W każdym egzemplarzu wygenerowanym korespondencją seryjną układ treści wzorca jest taki sam, zmieniają się tylko wstawione pola z bazy.",
    "keyNote": "Etap rejonowy I 2022, zad. 15 (1 pkt). Klucz wskazuje A jako zdanie fałszywe."
  },
  "rej22_21": {
    "hint1": "Pełny obrót to 360 stopni, a pozycja „do góry nogami” oznacza obrót o połowę kąta pełnego.",
    "hint2": "Animację chodu daje przełączanie wyglądu duszka, a większy kąt pojedynczego obrotu zmniejsza liczbę potrzebnych kliknięć.",
    "keyNote": "Etap rejonowy I 2022, zad. 21 (3 pkt). Klucz: następny kostium (1 pkt), 12 (1 pkt), \"... w skrypcie I należy zwiększyć\" (1 pkt)."
  },
  "rej23_10": {
    "hint1": "Sprawdź krok po kroku warunek pętli: jeśli x od razu jest mniejsze od y, pętla nie odejmie ani razu.",
    "hint2": "Wielokrotne odejmowanie dzielnika y tak długo, aż zostanie liczba mniejsza od y, daje resztę z dzielenia.",
    "keyNote": "Etap rejonowy I 2023, zad. 10 (5 pkt; brak oficjalnego pliku klucza z 2023, wynik jednoznaczny matematycznie ze schematu)."
  },
  "rej23_11": {
    "hint1": "W zmiennej c gromadzimy iloczyn kolejnych mnożeń, więc jej wartość początkowa musi być elementem neutralnym mnożenia.",
    "hint2": "Pętla wykonuje się dokładnie b razy: w każdym kroku przemnażasz akumulator c przez podstawę potęgi, a na końcu zwracasz wynik.",
    "keyNote": "Etap rejonowy I 2023, zad. 11 (3 pkt; brak klucza z 2023, składnia funkcji jednoznaczna w Pythonie i C++)."
  },
  "rej23_13": {
    "hint1": "Przelicz wszystkie wyrażenia w obu kolumnach na zwykłe liczby dziesiętne (pamiętając, że 1 bajt = 8 bitów oraz maks. 6-bitowa to 111111_2).",
    "hint2": "W lewej kolumnie wartości to 15, 23, 1024 i 8, natomiast w prawej kolejno 111, 45, 33 oraz co najwyżej 63.",
    "keyNote": "Etap rejonowy I 2023, zad. 13 (2 pkt; brak klucza z 2023, wszystkie wartości jednoznaczne rachunkowo)."
  },
  "ark_slask26_27_1": {
    "hint1": "Podziel zapis ośmiobitowy na dwie grupy po cztery bity, zaczynając od prawej strony.",
    "hint2": "Zamień każdą czwórkę bitów na wartość od 0 do 15 i pamiętaj, że w systemie szesnastkowym 10 to A, a 11 to B.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 1 (1 pkt). Klucz: B (10110110₂ = B6₁₆)."
  },
  "ark_slask26_27_2": {
    "hint1": "Przelicz najpierw liczbę 10111₂ na system dziesiętny, dodając wagi 16, 8, 4, 2 i 1 dla jedynek.",
    "hint2": "Dodaj 1 do otrzymanej wartości dziesiętnej albo wykonaj binarne przeniesienie od prawej strony aż do pierwszego zera.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 2 (1 pkt). Klucz: 11000₂."
  },
  "ark_slask26_27_3": {
    "hint1": "Odróżnij kształt służący do obliczeń (prostokąt) oraz do sprawdzania warunku (romb) od bloku komunikacji z użytkownikiem.",
    "hint2": "Pochylony czworokąt odpowiada za wejście danych do algorytmu oraz wypisanie gotowego rezultatu.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 3 (1 pkt). Klucz: C (równoległobok = wejście/wyjście danych)."
  },
  "ark_slask26_27_4": {
    "hint1": "W każdym kolejnym przejściu pętli sprawdzaj parzystość aktualnej wartości liczby, a nie liczby początkowej.",
    "hint2": "Startujesz od nieparzystej liczby 13, więc najpierw ją zwiększasz o 1, potem wynik dzielisz przez 2, a w trzecim kroku znów sprawdzasz parzystość.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 4 (2 pkt: 2 p. za 14,7,8, 1 p. za dwie pierwsze wartości 14, 7)."
  },
  "ark_slask26_27_5": {
    "hint1": "Policz, z ilu liczb oddzielonych kropkami składa się klasyczny adres IPv4.",
    "hint2": "Sprawdź, czy każda z czterech liczb mieści się w zakresie jednego bajtu, czyli od 0 do 255 włącznie.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 5 (1 pkt). Klucz: C (172.16.254.1)."
  },
  "ark_slask26_27_6": {
    "hint1": "Każdy pojedynczy bit może przyjąć dwie różne wartości: 0 albo 1.",
    "hint2": "Oblicz wartość siódmej potęgi liczby 2, czyli 2 do potęgi 7.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 6 (1 pkt). Klucz: B (2⁷ = 128)."
  },
  "ark_slask26_27_7": {
    "hint1": "Przełącznik (switch) pracuje w warstwie łącza danych i kieruje ramki, kojarząc porty z fizycznymi adresami kart sieciowych.",
    "hint2": "Zastanów się, czy w gwieździe awaria jednego ramienia odcina pozostałe komputery oraz czy w magistrali sygnał płynie przez wnętrze komputera, czy wzdłuż wspólnego kabla z terminatorami.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 7 (3 pkt: po 1 p. za wskazanie). Klucz: Prawda; Fałsz; Fałsz."
  },
  "ark_slask26_27_9": {
    "hint1": "Ten trzyliterowy atrybut jest skrótem od angielskiego słowa oznaczającego tekst alternatywny.",
    "hint2": "Nie myl go ze ścieżką do pliku (src) ani z opisem dymka po najechaniu myszą (title).",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 9 (1 pkt). Klucz: alt."
  },
  "ark_slask26_27_10": {
    "hint1": "Rozwiń angielskie skróty: BY oznacza przez kogo utwór powstał, NC to NonCommercial, a SA to ShareAlike.",
    "hint2": "Zauważ, że jedno z czterech znaczeń (zakaz przeróbek, czyli ND) nie ma swojego skrótu wśród podanych liter A, B i C.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 10 (3 pkt). Klucz: A-2; B-3; C-1."
  },
  "ark_slask26_27_11": {
    "hint1": "Rozdziel cenę programu od dostępu do jego kodu źródłowego: darmowy program nie musi być otwartoźródłowy.",
    "hint2": "Sprawdź definicję Open Source (otwarty kod i prawo do dalszej dystrybucji, także odpłatnej) oraz wersje próbne programów komercyjnych.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 11 (3 pkt). Klucz: Prawda; Fałsz; Prawda."
  },
  "ark_slask26_27_19": {
    "hint1": "Zwróć uwagę na znak dolara $, który blokuje zmianę symbolu bezpośrednio po nim następującego podczas kopiowania.",
    "hint2": "Pierwsze odwołanie nie ma żadnego znaku $, więc przesunie się o jeden wiersz w dół, natomiast drugie ma zablokowaną zarówno kolumnę, jak i wiersz.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 19 (1 pkt). Klucz: C (=B3*$E$1)."
  },
  "ark_slask26_27_26": {
    "hint1": "Przyjrzyj się zapisowi po dwukropku przy operatorze określającym typ pliku w każdym z wariantów.",
    "hint2": "Operator typu pliku przyjmuje samo rozszerzenie dokumentu, bez dodatkowych znaków wieloznacznych i kropki.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 26 (1 pkt). Klucz: C."
  },
  "ark_slask26_27_27": {
    "hint1": "Modele językowe potrafią generować bardzo przekonująco brzmiące, lecz nieistniejące tytuły (tzw. halucynacje), nawet gdy zadasz im to samo pytanie kilka razy.",
    "hint2": "Wyklucz wszelkie sposoby sprawdzania faktów polegające na pytaniu tego samego modelu o potwierdzenie własnej wypowiedzi.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 27 (2 pkt; w oryginale wielokrotny wybór A, B, E bez C i D; w wersji trenera przekształcono na jednoznaczny wybór 4 zestawów działań)."
  },
  "ark_slask26_27_28": {
    "hint1": "Pierwszy ruch z kierunku 90 prowadzi poziomo w prawo, a następnie obrót przeciwny do ruchu wskazówek zegara (w lewo) kieruje duszka skośnie w górę.",
    "hint2": "Suma pięciu obrotów po 72° wynosi 360°, więc figura zamknie się dokładnie w punkcie startu (0, 0), stanowiącym lewy koniec pierwszego odcinka.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 28 (1 pkt). UWAGA do oryginalnego klucza PDF: klucz podaje odpowiedź A (pięciokąt pod linią startu, co odpowiada obrotowi w prawo), mimo że klocek na ilustracji arkusza ma strzałkę obrotu w lewo (który daje rysunek C). W trenerze opisano jednoznacznie wariant zgodny z geometrią Scratcha 3.0."
  },
  "ark_slask26_27_32": {
    "hint1": "Prześledź wartość zmiennej ile, gdy pętla trafia na drugą liczbę parzystą na liście (6) zamiast na pierwszą (4).",
    "hint2": "W linii z przypisaniem licznik jest nadpisywany stałą wartością 1, zamiast zwiększać swoją dotychczasową wartość o 1.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 32.1 i 32.2 (2 pkt: 1 p. za linię 6, 1 p. za ile += 1 / ile = ile + 1 / ile = 1 + ile; klucz zakazuje ile + 1, ile = ile + x, ile += x)."
  },
  "ark_slask26_27_33": {
    "hint1": "W wersji z odejmowaniem od większej liczby odejmuj mniejszą krok po kroku, aż obie zmienne staną się równe.",
    "hint2": "W wersji z resztą zapisuj kolejne pary (a, b) → (b, a mod b) i policz, ile razy trzeba było wyznaczyć resztę z dzielenia przed osiągnięciem b = 0.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 33.1-33.3 (3 pkt: po 1 p. za 4, 2 i 12)."
  },
  "ark_slask26_27_34": {
    "hint1": "W pierwszym kroku szukasz minimum w całej pięcioelementowej tablicy i zamieniasz je miejscami z elementem na pierwszej pozycji.",
    "hint2": "W drugim kroku pierwszy element jest już posortowany, więc szukasz najmniejszej liczby w pozostałej czwórce i zamieniasz ją z elementem na drugiej pozycji (nie przesuwając innych liczb).",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 34 (2 pkt). Klucz: C (1, 3, 9, 7, 4)."
  },
  "ark_slask26_27_35": {
    "hint1": "W pierwszym kroku środek przedziału 1..15 wypada na indeksie 8 (ósmej liczbie w tablicy), a po porównaniu z 43 odrzucasz pierwszą ósemkę elementów.",
    "hint2": "Nowy przedział to indeksy 9..15; dzielisz go całkowicie na pół (9 + 15) div 2, a jeśli wybrany element jest większy od 43, nowy prawy koniec ustawiasz na środek - 1.",
    "keyNote": "Śląsk 2026/2027, II stopień, zad. 35 (2 pkt za całość, 1 p. za dwa pierwsze elementy 31, 47)."
  },
  "rej20_1": {
    "hint1": "Zastanów się, jak zachowuje się zwykłe odwołanie typu A1, kiedy kopiujesz je o jeden wiersz niżej albo o jedną kolumnę w prawo.",
    "hint2": "W nazewnictwie arkuszy kalkulacyjnych brak znaku dolara oznacza odwołanie zależne od położenia względem nowej komórki, a więc przeciwne do bezwzględnego.",
    "keyNote": "Etap rejonowy I 2020, zad. 1 (1 pkt). Klucz: C (względny)."
  },
  "rej20_2": {
    "hint1": "Odrzuć wszystkie zapisy zawierające choć jeden znak dolara ($), bo służą one do blokowania kolumny lub wiersza.",
    "hint2": "Warianty $A1 oraz A$1 to adresy mieszane, natomiast $A$1 to adres całkowicie zablokowany (bezwzględny) - szukasz najprostszego zapisu.",
    "keyNote": "Etap rejonowy I 2020, zad. 2 (1 pkt). Klucz: A (A1)."
  },
  "rej20_3": {
    "hint1": "Klawisz Insert nie służy do wstawiania obiektów z dysku (obrazków ani symboli), lecz steruje zachowaniem kursora podczas pisania tekstu.",
    "hint2": "Gdy ten tryb jest przełączony, wpisywane litery przestają rozsuwać istniejące słowa w prawo i zaczynają zastępować znaki stojące za kursorem.",
    "keyNote": "Etap rejonowy I 2020, zad. 3 (1 pkt). Klucz: D (przełączenie wstawiania i nadpisywania)."
  },
  "rej20_4": {
    "hint1": "Porównaj zwykły plik edycji prezentacji z wariantem przeznaczonym wyłącznie do natychmiastowego odtwarzania slajdów na pełnym ekranie.",
    "hint2": "Chodzi o typ zapisu PowerPoint Show (*.ppsx), którego nazwa w polskim oknie \"Zapisz jako\" odpowiada uruchamianiu od razu w trybie wyświetlania.",
    "keyNote": "Etap rejonowy I 2020, zad. 4 (1 pkt). Klucz: B (pokaz)."
  },
  "rej20_5": {
    "hint1": "Atrament i tusz stosuje się w drukarkach atramentowych, a toner w laserowych - tutaj powstaje trójwymiarowa bryła z topionego tworzywa.",
    "hint2": "Tworzywo do druku 3D w technologii FDM ma postać nawiniętej na szpulę plastikowej żyłki (np. PLA lub ABS) podawanej do rozgrzanej głowicy.",
    "keyNote": "Etap rejonowy I 2020, zad. 5 (1 pkt). Klucz: B (filament)."
  },
  "rej20_6": {
    "hint1": "Ustal najpierw podmiot całego zdania (nazwę technologii łączności), a potem środek fizyczny, przez który biegnie sygnał.",
    "hint2": "Na końcu zdania musi znaleźć się urządzenie wytwarzające wiązkę światła (źródło), a tuż przed nim to, co jest prowadzone wewnątrz włókna szklanego.",
    "keyNote": "Etap rejonowy I 2020, zad. 6 (2 pkt). Klucz: A D C B."
  },
  "rej20_7": {
    "hint1": "Przelicz najpierw wartość środkowych sześciu bitów (010101), przypisując wagom od lewej odpowiednio 64, 32, 16, 8, 4, 2.",
    "hint2": "Ponieważ liczba ma być nieparzysta, najmłodszy bit (waga 1) musi być zapalony; najstarszy bit (waga 128) też musi wynosić 1, aby liczba była 3-cyfrowa (≥ 100).",
    "keyNote": "Etap rejonowy I 2020, zad. 7 (2 pkt: po 1 pkt za każdą cyfrę). Klucz: 1 010101 1 (171 w systemie dziesiętnym).",
    "acceptedExtra": [
      "10101011"
    ]
  },
  "rej20_8": {
    "hint1": "Aby narysować zamknięty wielokąt foremny (np. pięciokąt), duszek obraca się łącznie o 360 stopni; w pięcioramiennej gwieździe wykonuje dwa pełne obroty.",
    "hint2": "Podziel sumę dwóch pełnych obrotów (720 stopni) przez 5 powtórzeń pętli, pamiętając, że 72 stopnie dałyby zwykły pięciokąt.",
    "keyNote": "Etap rejonowy I 2020, zad. 8 (1 pkt). Klucz: C (144)."
  },
  "rej20_9": {
    "hint1": "Zwróć uwagę na pierwsze dwa argumenty funkcji range(start, stop, krok): start jest wliczany do wyników, a wartość stop już NIE zostaje wypisana.",
    "hint2": "Najmniejsza parzysta liczba dwucyfrowa to 10, a największa to 98 - gdyby górna granica wynosiła 101, pętla wypisałaby dodatkowo liczbę trzycyfrową 100.",
    "keyNote": "Etap rejonowy I 2020, zad. 9 (1 pkt). Klucz: D."
  },
  "rej20_10": {
    "hint1": "Prześledź każdą z liczb 2, 3, 4, 5 przez kolejne kroki I-VII: zwróć uwagę na krok II (specjalny dla x = 2) oraz warunek podzielności x mod i = 0.",
    "hint2": "Algorytm kończy się z napisem NIE, gdy znajdzie dzielnik mniejszy od x (tak staje się dla x = 4 przy i = 2); liczby pierwsze 2, 3 i 5 przechodzą bez dzielnika.",
    "keyNote": "Etap rejonowy I 2020, zad. 10 (2 pkt). Klucz: x=2 TAK, x=3 TAK, x=4 NIE, x=5 TAK."
  },
  "rej20_11": {
    "hint1": "Pomyśl o typowej myszy podłączanej przewodem do gniazda komputerowego oraz o bezprzewodowej myszy używanej bez dodatkowego kabla.",
    "hint2": "Zarówno standard przewodowy (USB), jak i technologia radiowa krótkiego zasięgu (Bluetooth) są powszechnie wykorzystywane do podłączania myszek.",
    "keyNote": "Etap rejonowy I 2020, zad. 11 (1 pkt). Klucz: B (obie odpowiedzi: Bluetooth i USB)."
  },
  "rej20_12": {
    "hint1": "Zestaw najpierw łatwiejsze programy pakietu Microsoft (Word, Excel, PowerPoint, Access), a potem dopasuj ich odpowiedniki w LibreOffice.",
    "hint2": "W pakiecie Open/LibreOffice edytor tekstu to Writer, arkusz to Calc (od calculate), prezentacje to Impress, a bazy danych to Base.",
    "keyNote": "Etap rejonowy I 2020, zad. 12 (2 pkt). Klucz: edytor (Word/Writer), arkusz (Excel/Calc), prezentacja (PowerPoint/Impress), baza (Access/Base)."
  },
  "rej20_13_a": {
    "hint1": "W polskim Excelu rozróżniaj pionowe prostokąty (wykres kolumnowy) od poziomych pasków (wykres słupkowy).",
    "hint2": "Ponieważ dane chłopców i dziewcząt nie stoją obok siebie w osobnych paskach, lecz są dołożone jedno za drugim w jednym pasku, jest to wersja skumulowana.",
    "keyNote": "Etap rejonowy I 2020, zad. 13a (1 pkt). Klucz: D (słupkowy skumulowany)."
  },
  "rej20_13_b": {
    "hint1": "Odczytaj z osi pionowej wykresu, które klasy z tabeli znalazły się na rysunku, i sprawdź, skąd pochodzą podpisy w legendzie.",
    "hint2": "Aby zachować nazwy serii z wiersza 1 (Dziewczęta, Chłopcy) i jednocześnie pominąć klasy 4-6, trzeba zaznaczyć wiersz nagłówka oraz dwa ostatnie wiersze tabeli.",
    "keyNote": "Etap rejonowy I 2020, zad. 13b (1 pkt). Klucz: A (A1:C1 oraz A5:C6)."
  },
  "rej20_14": {
    "hint1": "Zwykły znacznik <code>&lt;a&gt;</code> bez dodatkowych atrybutów otwiera stronę w tej samej karcie; szukasz poprawnego atrybutu HTML5 określającego okno docelowe.",
    "hint2": "Prawidłowa składnia HTML5 wykorzystuje atrybut target z wartością rozpoczynającą się od podkreślenia (_blank).",
    "keyNote": "Etap rejonowy I 2020, zad. 14 (1 pkt). Klucz: C (target=\"_blank\")."
  },
  "rej20_15": {
    "hint1": "Sprawdź osobno trzy elementy widoczne na stronie: numerację rzymską (I, II, III), wcięte punktory oraz same wiersze obu list.",
    "hint2": "W języku HTML5 listy tworzy się znacznikami <code>&lt;ol&gt;</code>, <code>&lt;ul&gt;</code> oraz <code>&lt;li&gt;</code> - czwarty podany znacznik jest nazwą wymyśloną.",
    "keyNote": "Etap rejonowy I 2020, zad. 15 (1 pkt). Klucz: A (<elem>)."
  },
  "rej20_16": {
    "hint1": "Rozpisz liczbę kart na każdym kolejnym piętrze od góry: 1. poziom to 2 karty, 2. poziom dodaje 2 daszki (4 karty) + 1 kartę podłogi = 5 kart itd.",
    "hint2": "Kolejne warstwy wymagają 2, 5, 8, 11, 14, 17, 20 i 23 kart - zsumuj osiem kolejnych wyrazów rosnących co 3.",
    "keyNote": "Etap rejonowy I 2020, zad. 16 (2 pkt; w kluczu akceptowano też 108 z podłogą pod całym domkiem lub 72 bez kart poziomych za 1 pkt). Klucz pełny: 100."
  },
  "rej20_17": {
    "hint1": "Najpierw podziel głębię 24 bity przez 8, aby ustalić, ile bajtów przypada na pojedynczy piksel.",
    "hint2": "Pomnóż 1000 x 1000 pikseli przez 3 bajty na piksel i zamień wynik w milionach bajtów na megabajty (MB, a nie megabity).",
    "keyNote": "Etap rejonowy I 2020, zad. 17 (1 pkt). Klucz: C (ok. 3 MB)."
  },
  "rej20_18_a": {
    "hint1": "Przelicz 10 cali na centymetry, pamiętając przybliżoną wartość 1 cala znaną z rozmiarów monitorów i tabletów.",
    "hint2": "Skoro 1 cal = 2,54 cm, to po pomnożeniu przez 10 otrzymasz ponad 25 cm - porównaj tę wartość z 20 cm.",
    "keyNote": "Etap rejonowy I 2020, zad. 18a (część zadania za 2 pkt). Klucz: >."
  },
  "rej20_18_b": {
    "hint1": "Ujednolić jednostki częstotliwości: zamień gigaherce (GHz) na megaherce (MHz), korzystając z przelicznika dziesiętnego 1000.",
    "hint2": "1 GHz to dokładnie 1000 MHz, więc przelicz 4 GHz na MHz i porównaj z liczbą 4000 po lewej stronie.",
    "keyNote": "Etap rejonowy I 2020, zad. 18b (część zadania za 2 pkt). Klucz: =."
  },
  "rej20_18_c": {
    "hint1": "Zwróć szczególną uwagę na wielkość liter w skrótach jednostek: MB/s to megabajty na sekundę, a Mb/s to megabity na sekundę.",
    "hint2": "Ponieważ 1 bajt zawiera 8 bitów, pomnóż 100 MB/s przez 8, aby otrzymać prędkość wyrażoną w Mb/s, i porównaj z 300 Mb/s.",
    "keyNote": "Etap rejonowy I 2020, zad. 18c (część zadania za 2 pkt). Klucz: >."
  },
  "rej20_19_a": {
    "hint1": "Prześledź wartości zmiennych a i b przy wczytywaniu dziesięciu liczb: licznik a rośnie za każdym razem o 1, a b zmienia się tylko wtedy, gdy nowa liczba c jest większa od b.",
    "hint2": "Po przejściu liczb 1, 2, 3, 4, 5 zmienna b ma wartość 5; sprawdź, czy którakolwiek z pozostałych liczb (5, 4, 3, 2, 1) spełnia warunek c &gt; 5.",
    "keyNote": "Etap rejonowy I 2020, zad. 19a (1 pkt). Klucz: 5."
  },
  "rej20_19_b": {
    "hint1": "Zastanów się, co zostaje w zmiennej b po sprawdzeniu wszystkich dziesięciu wczytanych liczb z użyciem warunku c &gt; b.",
    "hint2": "Zmienna b startuje od zera i jest zastępowana przez każdą większą wartość, dlatego na wyjściu daje ekstremum górne podanego ciągu.",
    "keyNote": "Etap rejonowy I 2020, zad. 19b (1 pkt). Klucz: znajdowanie największej liczby."
  },
  "rej20_19_c": {
    "hint1": "Nie zakładaj od razu, że po odwróceniu znaku na c &lt; b algorytm znajdzie najmniejszą liczbę (czyli 1) - sprawdź, jaka jest początkowa wartość zmiennej b!",
    "hint2": "Na początku ustawiono b = 0, a każda wczytana liczba w przykładzie jest większa lub równa 1, więc warunek c &lt; 0 nigdy nie będzie prawdziwy.",
    "keyNote": "Etap rejonowy I 2020, zad. 19c (1 pkt). Klucz: 0 (pułapka inicjalizacji b = 0)."
  },
  "rej20_20_a": {
    "hint1": "Pamiętaj, że używamy 26-literowego alfabetu łacińskiego pokazanego na kole (bez polskich znaków), a po literze Z alfabet zawija się z powrotem na A.",
    "hint2": "Przesuwaj kolejno każdą literę słowa SZYFR o jej pozycję: 1. literę S o +1, 2. literę Z o +2 (Z → A → B), 3. literę Y o +3 itd.",
    "keyNote": "Etap rejonowy I 2020, zad. 20a (1 pkt). Klucz: TBBJW."
  },
  "rej20_20_b": {
    "hint1": "Przy odszyfrowywaniu wykonujesz operację odwrotną: każdą literę cofasz w 26-literowym alfabecie o jej numer pozycji w słowie.",
    "hint2": "Kolejno: D cofnij o 1, G cofnij o 2, C cofnij o 3 (przechodząc przez A z powrotem do Z), E cofnij o 4, W o 5, a G o 6.",
    "keyNote": "Etap rejonowy I 2020, zad. 20b (1 pkt). Klucz: CEZARA."
  },
  "rej20_21": {
    "hint1": "Przeanalizuj każde z sześciu zdań osobno; szczególną uwagę zwróć na zakres stosowania szyfrowanego protokołu HTTPS oraz maksymalną wartość liczby 8-bitowej.",
    "hint2": "Na 8 bitach mieści się 256 różnych liczb, ale licząc od zera (00000000 = 0), największa z nich jest o jeden mniejsza od 256.",
    "keyNote": "Etap rejonowy I 2020, zad. 21 (3 pkt). Klucz: P F P F P P."
  },
  "rej20_22": {
    "hint1": "Obejrzyj dokładnie kształty siedmiu gniazd na boku laptopa i odrzuć gniazdo sieciowe z zatrzaskiem (2), prostokątne porty USB (4 i 6), kratkę chłodzenia (5) oraz szczelinę na karty SD (7).",
    "hint2": "Szukasz dwóch standardowych gniazd do przesyłania obrazu do projektora: 15-pinowego złącza analogowego po lewej oraz płaskiego cyfrowego gniazda multimedialnego obok portu sieciowego.",
    "keyNote": "Etap rejonowy I 2020, zad. 22 (2 pkt: +1 za dobry numer, -1 za błędny). Klucz: 1, 3 (D-SUB/VGA oraz HDMI)."
  },
  "rej20_23": {
    "hint1": "Przed porównaniem sprowadź obie liczby zapisane w systemie dwójkowym (C i D) do systemu dziesiętnego, sumując wagi zapalonych bitów od 128 w dół.",
    "hint2": "Obie liczby binarne mają po 8 bitów (zaczynają się od 128), ale C ma zapalone najstarsze bity (128+64+32+16), a D tylko 128 plus cztery najmłodsze bity.",
    "keyNote": "Etap rejonowy I 2020, zad. 23 (2 pkt). Klucz: A < D < C < B (123 < 143 < 240 < 321)."
  },
  "rej20_24": {
    "hint1": "Te przyciski rozwijane pozwalają szybko ograniczyć widoczne w tabeli wiersze, np. zostawiając tylko uczniów z jednej klasy.",
    "hint2": "Narzędzie włączane na karcie Dane (ikona lejka), które dopisuje strzałki w wierszu nagłówkowym, to Autofiltr.",
    "keyNote": "Etap rejonowy I 2020, zad. 24 (1 pkt). Klucz: A (filtruj)."
  },
  "rej20_25": {
    "hint1": "Sprawdź osobno dwie własności skryptu: kąt obrotu wynosi zawsze 90 stopni, a długość kolejnego ruchu rośnie co obrót o 10 kroków.",
    "hint2": "Kąt prosty wyklucza ośmiokąt i gwiazdę promieniową, a rosnąca długość boku (10, 20, 30, ...) nie pozwala zamknąć dwóch identycznych kwadratów, lecz rozwija kanciastą spiralę.",
    "keyNote": "Etap rejonowy I 2020, zad. 25 (1 pkt). Klucz: B."
  },
  "rej20_26": {
    "hint1": "Zapisz sumę długości odcinków po kolejnych obrotach: 10 + 20 + 30 + ... = 10 * (1 + 2 + 3 + ... + n) i sprawdź, kiedy przekroczy 1000.",
    "hint2": "Dzieląc przez 10, szukasz najmniejszej liczby n, dla której suma 1 + 2 + ... + n jest większa niż 100; sprawdź n = 13 (suma 91) oraz n = 14 (suma 105).",
    "keyNote": "Etap rejonowy I 2020, zad. 26 (1 pkt). Klucz: B (14 powtórzeń -> 1050 kroków)."
  },
  "fin20_1": {
    "hint1": "Skrót HTTP kończy się na Transfer Protocol, a dopisana na końcu litera S odróżnia odmianę bezpieczną (szyfrowaną) od nieszyfrowanej.",
    "hint2": "Wśród angielskich przymiotników na literę S chodzi o słowo oznaczające \"bezpieczny\", używane też w nazwach certyfikatów bezpieczeństwa.",
    "keyNote": "Finał II 2020, zad. 1 (1 pkt). Rozwiązanie zweryfikowane: C (Secure)."
  },
  "fin20_2": {
    "hint1": "W arkuszach kalkulacyjnych symbol % nie oznacza operacji modulo (jak w Pythonie lub C++), lecz zamianę liczby na ułamek procentowy.",
    "hint2": "Prawidłowa polska nazwa funkcji zwracającej resztę z dzielenia w MS Excel i LibreOffice Calc jest trzyznakowym skrótem od słowa modulo.",
    "keyNote": "Finał II 2020, zad. 2 (1 pkt). Rozwiązanie zweryfikowane: A (=MOD(A1;B1))."
  },
  "fin20_3": {
    "hint1": "Ułóż pojęcia od największej struktury (całego zbioru danych), przez jeden wiersz danych, aż do najmniejszej komórki z własną definicją zawartości.",
    "hint2": "Pojedynczy wiersz tabeli nazywamy rekordem, a jego składowe części to pola, z których każde ma określony typ (np. tekstowy lub liczbowy).",
    "keyNote": "Finał II 2020, zad. 3 (2 pkt). Rozwiązanie zweryfikowane: A, C, B, D."
  },
  "fin20_4": {
    "hint1": "Rozszerzona rzeczywistość (AR) zawsze nakłada cyfrowe informacje na obraz świata rzeczywistego oglądany np. przez kamerę lub okulary.",
    "hint2": "Trzy opisy mówią wprost o okularach, kamerze i łączeniu świata realnego z grafiką 3D; tylko jeden opisuje zwykłą konfigurację sprzętu przy biurku.",
    "keyNote": "Finał II 2020, zad. 4 (1 pkt). Rozwiązanie zweryfikowane: D."
  },
  "fin20_5": {
    "hint1": "Przypisz najpierw oczywiste formaty graficzne (JPG, PNG) i archiwa (ZIP, RAR, 7Z), a potem przyjrzyj się uważnie rozszerzeniom HTM, ICO oraz RTF.",
    "hint2": "ICO to format ikony (grafika), HTM to kod strony internetowej (kod źródłowy), a RTF to format dokumentu tekstowego (Rich Text Format).",
    "keyNote": "Finał II 2020, zad. 5 (2 pkt). Rozwiązanie zweryfikowane: Archiwa (7Z, RAR, ZIP), Tekstowe (ODT, RTF, TXT), Kody (C++, HTM, PY), Grafika (ICO, JPG, PNG)."
  },
  "fin20_6_a": {
    "hint1": "Rozpisz liczbę 123 w systemie o podstawie 4 według wzoru z przykładu: każda cyfra od prawej jest mnożona przez kolejną potęgę czwórki.",
    "hint2": "Oblicz kolejno: 1 * 4^2 + 2 * 4^1 + 3 * 4^0, pamiętając, że 4^0 = 1 oraz 4^2 = 16.",
    "keyNote": "Finał II 2020, zad. 6a (1 pkt). Obliczono: 16 + 8 + 3 = 27."
  },
  "fin20_6_b": {
    "hint1": "Podziel liczbę 56 przez podstawę systemu docelowego (8) i sprawdź wynik dzielenia całkowitego oraz resztę.",
    "hint2": "Ponieważ 56 dzieli się przez 8 dokładnie bez reszty (7 * 8 = 56), na pozycji jedności pojawi się cyfra 0, a na pozycji ósemek cyfra 7.",
    "keyNote": "Finał II 2020, zad. 6b (1 pkt). Obliczono: 56 = 7 * 8 + 0 -> 70."
  },
  "fin20_7": {
    "hint1": "Po wyznaczeniu kolejnej sumy c = a + b musisz przesunąć wartości zmiennych o jeden krok naprzód: dawne b staje się nowym a, a obliczone c staje się nowym b.",
    "hint2": "Zwróć uwagę na linijkę wypisania po zakończeniu pętli: w chwili wyjścia z pętli N-ty wyraz ciągu został właśnie wpisany do zmiennej b (natomiast a pamięta wyraz poprzedni).",
    "keyNote": "Finał II 2020, zad. 7 (2 pkt). Zweryfikowano dla N=3..10: a = b; print(b)."
  },
  "fin20_8": {
    "hint1": "Oddziel nazwy podzespołów dwóch największych producentów procesorów (AMD oraz Intel) od kart graficznych, pamięci RAM, monitorów i dysków.",
    "hint2": "GeForce to układ graficzny, GoodRAM to pamięć operacyjna, Samsung SSD to pamięć masowa, a Philips LCD to ekran - pozostają tylko dwie serie układów CPU.",
    "keyNote": "Finał II 2020, zad. 8 (2 pkt). Rozwiązanie zweryfikowane: AMD Ryzen 7 oraz Intel Core i9."
  },
  "fin20_9": {
    "hint1": "Odróżnij grafikę rastrową (siatkę kolorowych pikseli znaną ze zdjęć aparatów, plików JPG oraz programu GIMP) od grafiki opisywanej wzorami.",
    "hint2": "W grafice wektorowej każdy obiekt (odcinek, łuk, wielokąt) zapisuje się za pomocą równań figur i brył geometrycznych.",
    "keyNote": "Finał II 2020, zad. 9 (1 pkt). Rozwiązanie zweryfikowane: A."
  },
  "fin20_10_a": {
    "hint1": "Wykonuj pętlę dla y = 9876 krok po kroku: div 10 odcina ostatnią cyfrę liczby, a x zwiększa się za każdym razem o 1.",
    "hint2": "Policz, po ilu kolejnych dzieleniach całkowitych przez 10 z liczby 9876 zostanie zero: 987 → 98 → 9 → 0.",
    "keyNote": "Finał II 2020, zad. 10a (1 pkt). Zweryfikowano: 4 obroty pętli -> wynik 4."
  },
  "fin20_10_b": {
    "hint1": "Zauważ, że zmienna x rośnie zawsze o stałą wartość 1 niezależnie od tego, jakie cyfry znajdują się w zapisie liczby y.",
    "hint2": "Algorytm nie wyznacza reszt z dzielenia (mod), lecz liczy wyłącznie, ile razy można odrzucić ostatnią cyfrę, zanim liczba zmniejszy się do zera.",
    "keyNote": "Finał II 2020, zad. 10b (1 pkt). Zweryfikowano: zlicza liczbę cyfr."
  },
  "fin20_10_c": {
    "hint1": "Skoro algorytm wyznacza liczbę cyfr wprowadzonej liczby naturalnej, porównaj długość zapisu liczb 9876 oraz 1234.",
    "hint2": "Zarówno 9876, jak i 1234 składają się z dokładnie czterech cyfr, więc pętla wykona tyle samo powtórzeń.",
    "keyNote": "Finał II 2020, zad. 10c (1 pkt). Zweryfikowano: TAK (wynik także wynosi 4)."
  },
  "fin20_11_a": {
    "hint1": "Sprawdź na schemacie klawiatury, na której cyfrze leży każda litera słowa GIGABAJT i ile razy trzeba ją nacisnąć (np. I to trzecia litera na klawiszu 4 → 444).",
    "hint2": "Pamiętaj o obowiązkowej cyfrze rozdzielającej 1 pomiędzy dwiema sąsiednimi literami z tego samego klawisza: między G i I, I i G, A i B oraz B i A.",
    "keyNote": "Finał II 2020, zad. 11a (1 pkt). Zweryfikowano programowo: 414441421221258."
  },
  "fin20_11_b": {
    "hint1": "Podziel ciąg cyfr na granicy zmiany cyfry oraz w miejscach wystąpienia cyfry 1 (sama jedynka nie oznacza żadnej litery, tylko rozdziela sąsiednie znaki z jednego klawisza).",
    "hint2": "Pierwsze dwie grupy przed i po pierwszej jedynce to 55 (K) oraz 555 (L), następne dwie to 2 (A) i 9 (W) - odczytaj do końca wyraz związany z komputerem.",
    "keyNote": "Finał II 2020, zad. 11b (1 pkt). Zweryfikowano programowo: KLAWIATURA."
  },
  "fin20_12": {
    "hint1": "Sprawdź trzy rodzaje komórek osobno: 4 narożne pola kwadratu 4x4 (mają 3 żywych sąsiadów), wewnętrzne/brzegowe pola 4x4 (mają 5 lub 8 sąsiadów) oraz sąsiednie puste pola na zewnątrz.",
    "hint2": "Wewnątrz i na środkach boków 4x4 wszystkie pola umierają z zatłoczenia (≥ 5 sąsiadów), przeżywają tylko 4 narożniki, a tuż za każdym bokiem kwadratu rodzą się po 2 nowe komórki.",
    "keyNote": "Finał II 2020, zad. 12 (2 pkt). Zweryfikowano symulacją Conwaya w Node: 12 żywych komórek (Plansza A)."
  },
  "rej21_1": {
    "hint1": "Wyklucz podzespoły odpowiadające za dźwięk, wyświetlanie obrazu i pamięć krótkotrwałą komputera.",
    "hint2": "Podzespół odpowiedzialny za transmisję danych w sieci LAN/Wi-Fi może być wbudowany w płytę główną lub występować jako osobny moduł z gniazdem RJ-45.",
    "keyNote": "Etap rejonowy III 2021, zad. 1 (1 pkt). Klucz: D (sieciowa)."
  },
  "rej21_5": {
    "hint1": "Komentarz pojawia się zwykle w dymku na prawym marginesie, a pole tekstowe to ruchoma ramka; tutaj uwaga ma numer powiązany z konkretnym wyrazem.",
    "hint2": "Automatyczny numer w indeksie górnym przeniesiony pod poziomą kreskę u dołu strony jest standardową funkcją cytowania i objaśniania w edytorach tekstu.",
    "keyNote": "Etap rejonowy III 2021, zad. 5 (1 pkt). Klucz: D (przypis dolny)."
  },
  "rej21_8": {
    "hint1": "Rozpoznaj najpierw dwie najłatwiejsze ikony: niebieski symbol z literą W po lewej oraz żółty notes na spirali dokładnie pośrodku.",
    "hint2": "Czwarta ikona (kartka z wielką literą A) należy do wbudowanego w Windows programu WordPad, natomiast piąta z piórem to edytor Pages na komputery Mac i iPady.",
    "keyNote": "Etap rejonowy III 2021, zad. 8 (1 pkt). Klucz: 1 Word, 2 Writer, 3 Notatnik, 4 WordPad, 5 Pages."
  },
  "rej21_10_a": {
    "hint1": "Wykorzystaj długości słów widoczne w siatce: hasło 1 ma tylko 3 litery, hasło 2 ma 8 liter, hasło 3 ma 4 litery, a hasło 4 ma 9 liter.",
    "hint2": "Jednostka długości przekątnych ekranów w informatyce to CAL, a jednostka sterująca i wykonująca rozkazy z pamięci to PROCESOR.",
    "keyNote": "Etap rejonowy III 2021, zad. 10a (2 pkt z 3 pkt za krzyżówkę). Klucz: CAL, PROCESOR, EDGE, NETYKIETA."
  },
  "rej21_10_b": {
    "hint1": "Hasło 5 przecina trzy pionowe słowa (N z NETYKIETA, S z PROCESOR, A z CAL i E z EDGE), co ułatwia sprawdzenie każdej litery.",
    "hint2": "Darmowy program grafiki wektorowej (8 liter) to Inkscape, a europejskie rozporządzenie o ochronie danych osobowych z maja 2018 r. nosi czteroliterowy skrót.",
    "keyNote": "Etap rejonowy III 2021, zad. 10b (1 pkt z 3 pkt za krzyżówkę). Klucz: INKSCAPE, RODO."
  },
  "rej21_13": {
    "hint1": "Przypomnij sobie trzy najpopularniejsze skróty wielkości sieci: lokalnej, miejskiej (MAN) oraz rozległej (WAN).",
    "hint2": "Pierwsza litera oznacza \"Local\", druga \"Area\", a trzecia \"Network\".",
    "keyNote": "Etap rejonowy III 2021, zad. 13 (1 pkt). Klucz: LAN."
  },
  "rej21_21": {
    "hint1": "W układzie SI przedrostek \"mili\" oznacza jedną tysięczną (10^-3), więc odwrotnie w jednej pełnej sekundzie mieści się tysiąc milisekund.",
    "hint2": "Liczbę 1000 zapisuje się w skrócie literą K (kilo), w odróżnieniu od miliona (M - mega) czy miliarda (G - giga).",
    "keyNote": "Etap rejonowy III 2021, zad. 21 (1 pkt). Klucz: A (1K)."
  },
  "rej21_22": {
    "hint1": "Zwykłe naciśnięcie Delete przenosi plik do Kosza; aby od razu usunąć plik z dysku bez potwierdzenia przenoszenia do Kosza, przytrzymaj klawisz modyfikujący.",
    "hint2": "Na schemacie klawiatury znajdziesz ten klawisz po obu stronach dolnego rzędu liter (obok Z oraz znaku ?/), oznaczony pustą strzałką skierowaną w górę.",
    "keyNote": "Etap rejonowy III 2021, zad. 22 (1 pkt). Klucz: Klawisz <Shift>."
  },
  "rej21_24": {
    "hint1": "Zacznij od najbardziej charakterystycznego złącza: niebieskie gniazdo z trzema rzędami po 5 otworków (15 pinów) to najstarsze złącze analogowe z tej trójki.",
    "hint2": "Wąskie gniazdo B przypomina złącze w telewizorach i laptopach (HDMI), natomiast szerokie złącze C z dużą siatką pinów i poziomą szczeliną po prawej to DVI.",
    "keyNote": "Etap rejonowy III 2021, zad. 24 (2 pkt). Klucz: D-SUB -> A, DVI -> C, HDMI -> B."
  },
  "rej21_25": {
    "hint1": "Rozróżnij trzy usługi Google po symbolach: błękitna kula to globus 3D do oglądania zdjęć satelitarnych i terenu, żółty ludzik przenosi na poziom chodnika, a kolorowa pinezka pokazuje mapę drogową.",
    "hint2": "Po angielsku \"Ziemia\" to Earth, \"widok ulicy\" to Street View, a \"mapy\" to Maps - zachowaj kolejność: lewa chmurka, środek, dół.",
    "keyNote": "Etap rejonowy III 2021, zad. 25 (2 pkt). Klucz: chmurka z lewej Earth, środek Street View, na dole Maps."
  },
  "fin21_1": {
    "hint1": "Wyklucz podział na strony statyczne i dynamiczne (dotyczący sposobu generowania treści na serwerze lub w skrypcie), bo tu chodzi o dopasowanie wyglądu do ekranu.",
    "hint2": "Strona reagująca (\"odpowiadająca\") na szerokość okna przeglądarki smartfona lub monitora nosi nazwę wywodzącą się z angielskiego słowa responsive.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 1 (1 pkt). Klucz: C (responsywna)."
  },
  "fin21_2": {
    "hint1": "Rozwiń skrót Service Set Identifier - słowo \"identifier\" podpowiada, że nie jest to protokół przydzielania adresów ani narzędzie diagnostyczne.",
    "hint2": "To właśnie ta nazwa widnieje na liście dostępnych sieci Wi-Fi w Twoim telefonie lub komputerze i pozwala wybrać właściwy router.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 2 (1 pkt). Klucz: A."
  },
  "fin21_3": {
    "hint1": "Wyklucz programy całkowicie darmowe oraz wolne oprogramowanie na licencji GNU GPL (jak GIMP lub Linux) i darmowe sterowniki sprzętowe.",
    "hint2": "W modelu shareware twórca udostępnia program bezpłatnie na próbę (ograniczony funkcjami lub czasem), oczekując opłaty za dalsze pełne korzystanie.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 3 (2 pkt). Klucz: ostatnie dwie odpowiedzi - wersje demo oraz wersje trial."
  },
  "fin21_4": {
    "hint1": "Przyporządkuj kolejno rolę każdego podzespołu: baza łącząca wszystkie gniazda, układ wykonujący obliczenia, pamięć robocza ulotna oraz trwały nośnik plików.",
    "hint2": "Kluczowe jest rozróżnienie dwóch ostatnich luk: podczas pracy dane siedzą w szybkiej pamięci RAM, ale po wyłączeniu zasilania przetrwają wyłącznie na dysku SSD.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 4 (2 pkt). Klucz: C D B A."
  },
  "fin21_5": {
    "hint1": "Rozpisz każdą z 12 cyfr szesnastkowych (7, A, 5, E, 7, 7, F, 0, 4, 8, 1, E) na 4 bity w systemie dwójkowym (gdzie A=10, E=14, F=15).",
    "hint2": "Możesz liczyć od razu jedynki w każdej cyfrze: 0 ma 0 jedynek; 1, 4, 8 to potęgi dwójki (po 1 jedynce); 5 i A mają po 2; 7 i E po 3; a F ma wszystkie 4 jedynki.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 5 (1 pkt). Klucz: 26."
  },
  "fin21_6": {
    "hint1": "Sprawdź pierwszą kolumnę tabeli (A=40, B=24, C=16) pod kątem obu działań arytmetycznych: reszty z dzielenia (mod) oraz dzielenia całkowitego (div).",
    "hint2": "40 podzielone całkowicie przez 24 daje 1, a nie 16 (16 to reszta z dzielenia!); pozostałe dwa zdania opisują warunek stopu i wynik algorytmu Euklidesa.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 6 (2 pkt). Klucz: F P P."
  },
  "fin21_7": {
    "hint1": "Pamiętaj, że elementem neutralnym mnożenia jest 1 (ustawienie wyniku na 0 wyzerowałoby cały iloczyn), a 0! = 1 powinno zostać zwrócone od razu na początku.",
    "hint2": "Sprawdź każdą z pięciu luk w Pythonie: wynik=1, if N == 0, range(1, N+1), wynik * i, a na końcu zwróć obliczoną zmienną wynik.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 7 (3 pkt). Klucz: 1, ==, 1, *, wynik."
  },
  "fin21_8_a": {
    "hint1": "Znajdź najmniejszą 11-cyfrową liczbę binarną bez wiodącego zera (jedynka i dziesięć zer, czyli 2^10) i porównaj ją z największą liczbą 3-cyfrową dziesiętną.",
    "hint2": "2^10 = 1024 jest większe od 999, więc każda taka liczba binarna przewyższa dowolną 3-cyfrową liczbę dziesiętną.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 8a (część zadania za 2 pkt). Klucz: >."
  },
  "fin21_8_b": {
    "hint1": "Porównaj pojemność dwóch optycznych nośników danych: starszego formatu na muzykę i mniejsze pliki oraz nowszego formatu używanego do filmów.",
    "hint2": "Standardowa płyta CD mieści ok. 700 MB, podczas gdy jednowarstwowa płyta DVD mieści ok. 4,7 GB (prawie 7 razy więcej).",
    "keyNote": "Finał wojewódzki IV 2021, zad. 8b (część zadania za 2 pkt). Klucz: <."
  },
  "fin21_8_c": {
    "hint1": "Zastanów się, który format fotograficzny jest określany jako \"cyfrowy negatyw\" (bezstratny zapis z matrycy), a który używa kompresji stratnej.",
    "hint2": "Plik JPG odrzuca część szczegółów niewidocznych dla oka i mocno zmniejsza objętość, natomiast plik RAW zachowuje pełne dane z sensora i jest znacznie cięższy.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 8c (część zadania za 2 pkt). Klucz: >."
  },
  "fin21_9": {
    "hint1": "Odrzuć program do nagrywania dźwięku z mikrofonu (rejestrator głosu) oraz asystenta z systemu Apple (Siri).",
    "hint2": "W aplikacjach Microsoft 365 (Word, OneNote, Edge) funkcja czytająca tekst na głos i ułatwiająca skupienie na czytaniu nosi nazwę z przymiotnikiem \"immersyjny\".",
    "keyNote": "Finał wojewódzki IV 2021, zad. 9 (1 pkt). Klucz: A (czytnik immersyjny)."
  },
  "fin21_10": {
    "hint1": "Jest to popularny w korespondencji internetowej i biznesowej czteroliterowy skrót pochodzący z języka angielskiego.",
    "hint2": "Litery A-S-A-P rozwijają się jako \"As Soon As Possible\", co wyraża prośbę o pilną reakcję.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 10 (1 pkt). Klucz: B (jak najszybciej)."
  },
  "fin21_11": {
    "hint1": "Ta nazwa zainspirowała twórców najpopularniejszej wyszukiwarki internetowej i oznacza skończoną, choć ogromną potęgę dziesiątki.",
    "hint2": "W systemie dziesiętnym liczba googol zapisuje się jako jedynka i dokładnie sto zer po niej (nie myl jej z potęgą dwójki).",
    "keyNote": "Finał wojewódzki IV 2021, zad. 11 (1 pkt). Klucz: D (10^100)."
  },
  "fin21_12_a": {
    "hint1": "Śledź wartość zmiennej wynik w trakcie podawania liczb 2, 4, 6, 4, 2, 1, 3, 5, 3, 1, 0: zmienia się wyłącznie wtedy, gdy kolejna liczba jest mniejsza od dotychczasowej.",
    "hint2": "Najpierw wynik przyjmuje wartość 2, a gdy wchodzi liczba 1, warunek x &lt; wynik zmienia wynik na 1; końcowe zero tylko przerywa pętlę.",
    "keyNote": "Finał wojewódzki IV 2021, zad. 12a (1 pkt). Klucz: 1."
  },
  "fin21_12_b": {
    "hint1": "Zwróć uwagę na warunek w drugim rombie: x &lt; wynik decyduje o tym, kiedy zapamiętujemy nowo wczytaną liczbę.",
    "hint2": "Zastępowanie poprzedniej wartości wyłącznie przez mniejsze liczby sprawia, że na koniec zostaje najmniejsza z nich (zero jest tylko znacznikiem końca danych).",
    "keyNote": "Finał wojewódzki IV 2021, zad. 12b (1 pkt). Klucz: wyświetla najmniejszą liczbę w ciągu zakończonym liczbą 0."
  },
  "fin21_12_c": {
    "hint1": "Sprawdź, czy zmienna wynik jest ustawiana na sztywno na zero przed pętlą, czy otrzymuje pierwszą liczbę podaną przez użytkownika.",
    "hint2": "Ponieważ wynik startuje od pierwszej wczytanej liczby, porównanie x &lt; wynik zadziała poprawnie nawet wtedy, gdy wszystkie liczby będą ujemne (a 0 nadal zakończy pętlę).",
    "keyNote": "Finał wojewódzki IV 2021, zad. 12c (1 pkt). Klucz: TAK."
  },
  "rej22_6": {
    "hint1": "Przypomnij sobie numerację systemów Microsoft Windows po wersji 10 z 2015 roku i odrzuć numery odpowiadające rocznikom kalendarzowym.",
    "hint2": "Najnowsza główna edycja systemu z odświeżonym wyśrodkowanym menu Start zadebiutowała w październiku 2021 roku z kolejnym numerem po dziesiątce.",
    "keyNote": "Etap rejonowy I 2022, zad. 6 (1 pkt). Klucz wskazuje odpowiedź B (Windows 11)."
  },
  "rej22_22": {
    "hint1": "Najłatwiej zacząć od dwóch ikon zawierających wyraźne litery na środku, a potem odróżnić dwa symbole kamery po kolorach i kształcie.",
    "hint2": "Ikona z zielonym pierścieniem i kursorem oznacza platformę webinarową, biała kamera na niebieskim tle to ZOOM, a wielokolorowa kamera należy do pakietu Google.",
    "keyNote": "Etap rejonowy I 2022, zad. 22 (1 pkt). Klucz wymaga poprawnego połączenia wszystkich pięciu ikon z nazwami komunikatorów."
  },
  "rej22_23": {
    "hint1": "Podziel pytanie na dwie części: najpierw rozpoznaj na krawędzi laptopa szerokie gniazdo z zatrzaskiem i symbolem strzałek, potem dobierz tryb dwóch niezależnych ekranów.",
    "hint2": "Tryb „duplikuj” wyświetla ten sam obraz na obu ekranach (uczniowie widzieliby dziennik), a „tylko projektor” wygasza ekran laptopa.",
    "keyNote": "Etap rejonowy I 2022, zad. 23 (2 pkt: 1 pkt za wskazanie portu Ethernet oraz 1 pkt za odpowiedź C - rozszerz)."
  },
  "fin22_4": {
    "hint1": "Sprawdź kolejno prawdziwość trzech twierdzeń o grafice wektorowej w Scratchu, zdjęciach HEIC i programie Blender, zanim ocenisz opis drukarki 3D.",
    "hint2": "Drukarka 3D po przesłaniu pliku G-code wykonuje ruchy mechaniczne niezależnie od mocy obliczeniowej układu graficznego komputera.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 4 (1 pkt). Klucz wskazuje zdanie D jako fałszywe."
  },
  "fin22_7": {
    "hint1": "Przypomnij sobie kształt wtyczek na końcach przewodów do monitora (HDMI), sieci przewodowej (RJ-45) i starszego portu szeregowego przed wyborem kabla peryferyjnego.",
    "hint2": "Domowe i biurowe skanery oraz drukarki podłącza się bezpośrednio do komputera przez uniwersalny interfejs szeregowy z prostokątną płaską wtyczką na jednym końcu.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 7 (1 pkt). Klucz wskazuje czwarte zdjęcie od lewej (przewód USB)."
  },
  "fin22_12": {
    "hint1": "Zwróć uwagę na środowisko zadania: chodzi o polski arkusz kalkulacyjny (Excel/Calc), a nie o składnię języka Python czy wymyśloną angielską nazwę.",
    "hint2": "Funkcja zwracająca całkowitą część ilorazu ma polską nazwę ze skrótem oznaczającym część całkowitą i przyjmuje dwa argumenty rozdzielone średnikiem.",
    "keyNote": "Finał wojewódzki III 2022, test zad. 12 (1 pkt). Klucz wskazuje odpowiedź B (=CZ.CAŁK.DZIELENIA(A1;B1))."
  },
  "rej23_1": {
    "hint1": "Spójrz na zrzut ekranu Eksploratora plików w Windows: gałąź z niebieską gwiazdką leży bezpośrednio nad folderem Ten komputer i Dokumenty.",
    "hint2": "W górnej wstążce okna widoczny jest przycisk „Przypnij do paska Szybki dostęp”, służący do szybkiego otwierania często używanych zasobów dyskowych.",
    "keyNote": "Etap rejonowy I 2023, zad. 1 (1 pkt). Klucz wskazuje odpowiedź C (plików i folderów)."
  },
  "rej23_3": {
    "hint1": "Porównaj długość pierwszego i ostatniego wiersza wewnątrz ramki oraz szerokość wolnych przestrzeni po ich lewej i prawej stronie.",
    "hint2": "W tekście wyjustowanym krótki ostatni wiersz zaczynałby się od lewej krawędzi; tutaj ostatni wiersz stoi dokładnie na osi symetrii ramki.",
    "keyNote": "Etap rejonowy I 2023, zad. 3 (1 pkt). Klucz wskazuje odpowiedź D (wyśrodkowany)."
  },
  "rej23_8": {
    "hint1": "Przeczytaj nazwy z listy Elementy (Quadro RTX 4000) oraz etykiety w kolumnie Szczegóły dotyczące pamięci GDDR6 i gniazda PCI Express x16.",
    "hint2": "Firma NVIDIA produkuje układy GPU i akceleratory obrazu, a wpis o systemie Windows w górnej części informuje jedynie, na jakim systemie pracuje to urządzenie.",
    "keyNote": "Etap rejonowy I 2023, zad. 8 (1 pkt). Klucz wskazuje odpowiedź B (karta graficzna)."
  },
  "rej23_14": {
    "hint1": "Zwróć szczególną uwagę na liczbę liter podaną w każdym haśle: np. 4-literowa jednostka informacji (8 bitów) wyklucza 3-literowy „bit”.",
    "hint2": "Sprawdź, która z przeglądarek w wariantach została stworzona przez firmę Apple (6 liter) oraz jakim skrótem określamy tryb braku połączenia z siecią.",
    "keyNote": "Etap rejonowy I 2023, zad. 14 (4 pkt). Klucz: pionowo BAJT, TAB, SAFARI; poziomo OFF, INSTAGRAM, PROCESOR (w siatce PDF dla SAFARI brakowało dwóch kratek)."
  },
  "rej23_15": {
    "hint1": "Zanim wybierzesz jedną nazwę, sprawdź wszystkie trzy aplikacje z opcji B, C i D: czy któraś z nich należy do innego producenta niż Microsoft?",
    "hint2": "Movie Maker działał w starszych wersjach Windows, Edytor wideo był częścią aplikacji Zdjęcia w Windows 10, a Clipchamp to obecny edytor Microsoftu w Windows 11.",
    "keyNote": "Etap rejonowy I 2023, zad. 15 (1 pkt). Klucz wskazuje odpowiedź A (każda wymieniona obok)."
  },
  "rej23_18": {
    "hint1": "Policz osobno dwie wielkości z rysunku: ile jednakowych trójkątów tworzy całą figurę (A) oraz ile boków ma pojedynczy trójkąt (B).",
    "hint2": "Kąt obrotu C to kąt zewnętrzny trójkąta równobocznego (suma trzech obrotów w wewnętrznej pętli zamyka figurę i daje pełny kąt 360 stopni).",
    "keyNote": "Etap rejonowy I 2023, zad. 18 (2 pkt: 1 pkt za A=2 i B=3 oraz 1 pkt za C=120).",
    "acceptedExtra": [
      "A=2, B=3, C=120",
      "A=2 B=3 C=120",
      "2; 3; 120"
    ]
  },
  "rej23_20_5g": {
    "hint1": "Ułóż chronologicznie skróty standardów sieci komórkowej: od trzeciej generacji (HSPA+/H+), przez czwartą (LTE), aż do piątej generacji.",
    "hint2": "Nazwa tej technologii zaczyna się od cyfry oznaczającej piątą generację (5) i litery G (Generation).",
    "keyNote": "Etap rejonowy I 2023, zad. 20 (1 pkt). Klucz wskazuje odpowiedź C (5G). Użyto bezpiecznego ID rej23_20_5g, bo rej23_20 zajmuje zad. 19."
  },
  "fin23_2_alfa": {
    "hint1": "Przypomnij sobie różnicę między formatami rastrowymi: jeden z nich powstał dla sieci Web jako bezstratny następca GIF z obsługą przezroczystego tła.",
    "hint2": "Spójrz też na ikonkę pierwszego formatu w menu Painta: za kwiatkiem widać szaro-białą szachownicę symbolizującą przezroczystość.",
    "keyNote": "Finał wojewódzki III 2023, test zad. 2 (1 pkt). Klucz wskazuje format PNG."
  },
  "fin23_4_porty": {
    "hint1": "Rozpoznaj najbardziej charakterystyczne złącza na panelu: potrójny blok kolorowych gniazd okrągłych po prawej służy do dźwięku, a wysokie gniazdo z zatrzaskiem nr 5 to sieć.",
    "hint2": "Płaskie prostokątne gniazda USB oznaczone numerem 4 obsługują urządzenia peryferyjne takie jak drukarka, a porty 2 (niebieski) i 3 (biały) przesyłają obraz.",
    "keyNote": "Finał wojewódzki III 2023, test zad. 4 (2 pkt). Klucz: 1=klawiatura/mysz, 2 lub 3=monitor/projektor, 4=drukarka, 5=sieć, 6=głośniki i mikrofon."
  },
  "fin23_9": {
    "hint1": "Pamiętaj o zasadzie z treści: z każdego iloczynu cyfry i wagi bierzesz do sumy wyłącznie cyfrę jedności, a 10. cyfra (przedostatnia) decyduje o płci.",
    "hint2": "W drugim numerze PESEL sprawdź sumę dziewięciu znanych składników (44) i dobierz dziewiątą cyfrę (o wadze 1) tak, aby 10 minus cyfra jedności sumy dało 3.",
    "keyNote": "Finał wojewódzki III 2023, test zad. 9 (2 pkt). Klucz: (1) 1 M, (2) 3 K.",
    "acceptedExtra": [
      "1M, 3K",
      "1M 3K",
      "1 m, 3 k"
    ]
  },
  "fin23_12": {
    "hint1": "Pierwszy blok wejścia ma wczytać początkowego kandydata na maksimum, aby później w pętli porównywać z nim kolejne i - 1 liczb.",
    "hint2": "Sprawdź przykład dla i = 5: po wczytaniu pierwszej liczby z pięciu pozostają jeszcze 4 przejścia pętli, więc licznik i zatrzymuje się w momencie osiągnięcia 1.",
    "keyNote": "Finał wojewódzki III 2023, test zad. 12 (3 pkt). Klucz: Wprowadź m, i == 1, x > m (lub x >= m).",
    "acceptedExtra": [
      "Wprowadź m, 1, >",
      "Wprowadź m, 1, >="
    ]
  },
  "ark_szkolny24_4": {
    "hint1": "Zauważ, że wszystkie komórki przechowują tę samą wartość 0,25, a zmienia się wyłącznie sposób jej wyświetlania.",
    "hint2": "Rozpoznaj po kolei: zapis z ukośnikiem (1/4), zapis ze znakiem % oraz zapis godzinowy odpowiadający ćwiartce doby.",
    "keyNote": "Etap szkolny XI 2024, zad. 4 (2 pkt za połączenie A4, A5, A6 z formatami). W Excelu 0,25 doby to dokładnie 6 godzin (06:00:00)."
  },
  "ark_szkolny24_11": {
    "hint1": "Zwróć uwagę na charakterystyczne symbole: zieloną kwadratową twarz oraz koło z mechanizmem korbowym.",
    "hint2": "Pierwsza ikona z przeplatającą się pętlą należy do twórców modelu GPT, środkowy zielony pikselowy motyw to gra o otwartym świecie, a ostatnia to platforma z grami.",
    "keyNote": "Etap szkolny XI 2024, zad. 11 (2 pkt za połączenie trzech ikon z ich opisami)."
  },
  "ark_szkolny24_12": {
    "hint1": "Przypomnij sobie rok oficjalnej premiery systemu Windows 11 i porównaj go z datą tego arkusza (listopad 2024 r.).",
    "hint2": "Windows 11 zadebiutował jesienią 2021 roku, więc od tamtej daty do listopada 2024 roku minęły dokładnie trzy lata.",
    "keyNote": "Etap szkolny XI 2024, zad. 12 (1 pkt). Premiera Windows 11 odbyła się 5 października 2021 r., co w listopadzie 2024 r. dawało odpowiedź B (3 lata temu)."
  },
  "ark_rejonowy24_4": {
    "hint1": "Przyjrzyj się uważnie literze oraz kopercie widocznej na niebieskiej ikonie z arkusza.",
    "hint2": "Ikona Microsoft OneNote ma fioletowy kolor i literę N, natomiast pokazany znak z literą O i kopertą należy do innego programu pakietu Microsoft.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 4, 1 pkt): poprawna odpowiedź B. Niebieska ikona z literą O należy do programu Microsoft Outlook, a nie OneNote."
  },
  "ark_rejonowy24_12_a": {
    "hint1": "Podziel kąt pełny (360 stopni) przez wprowadzony kąt obrotu, aby ustalić, po ilu odcinkach kierunek duszka robi pełne okrążenie.",
    "hint2": "Obrót o 60° daje sześć boków na obieg (sześciokątna spirala), 90° daje cztery boki (kąty proste), a 120° daje trzy boki (spirala trójkątna).",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 12 cz. 1, 2 pkt za 3 dopasowania): 60° -> spirala sześciokątna (I), 90° -> spirala prostokątna (III), 120° -> spirala trójkątna (II)."
  },
  "ark_rejonowy24_12_b": {
    "hint1": "Zwróć uwagę na kolejność bloków w pętli: najpierw duszek przesuwa się o aktualną wartość zmiennej długość, a dopiero potem zwiększa ją o 10.",
    "hint2": "Kolejne 12 odcinków ma długości 10, 20, 30, ..., 120 kroków. Dodaj pierwszy z ostatnim (10 + 120) i pomnóż przez połowę liczby składników.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 12 cz. 2, 1 pkt): 780 kroków.",
    "acceptedExtra": [
      "780 krokow"
    ]
  },
  "ark_rejonowy24_13_a": {
    "hint1": "Sprawdź urządzenia U położone bezpośrednio przy krawędziach kwadratów K sąsiadujących z przełącznikiem P.",
    "hint2": "Najbliżej przełącznika P leżą cztery urządzenia oddalone od niego dokładnie o jeden bok kwadratu K.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 13 cz. 1, 1 pkt z 3 pkt): najkrótszy kabel ma długość 3 metry.",
    "acceptedExtra": [
      "3m"
    ]
  },
  "ark_rejonowy24_13_b": {
    "hint1": "Porównaj trasę do skrajnych narożnych urządzeń U idącą po krawędziach prostokąta z trasą wykorzystującą przeciwprostokątną trójkąta T.",
    "hint2": "Z przełącznika P do skrajnego rogu najpierw przechodzisz bok kwadratu K (3 m), a potem zamiast dwóch przyprostokątnych (3 + 4 = 7 m) idziesz skrótem po przeciwprostokątnej (5 m).",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 13 cz. 2, 1 pkt z 3 pkt): najdłuższy kabel ma długość 8 metrów.",
    "acceptedExtra": [
      "8m",
      "8 metrow"
    ]
  },
  "ark_rejonowy24_13_c": {
    "hint1": "Pogrupuj 14 urządzeń według odległości od P: 4 najbliższe, 4 narożniki kwadratów K, 2 środkowe po bokach oraz 4 skrajne narożniki sali.",
    "hint2": "Policz sumę długości: 4 × 3 m (najbliższe) + 4 × 6 m (narożniki K) + 2 × 7 m (środkowe na bokach) + 4 × 8 m (narożne na skrajach).",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 13 cz. 3, 1 pkt z 3 pkt): D (80-100 metrów; dokładna suma to 82 m)."
  },
  "ark_rejonowy24_17": {
    "hint1": "Zwróć uwagę na czarną ikonę z nutą pośrodku oraz fioletowo-różową dymkową ikonę z piorunem po prawej stronie.",
    "hint2": "Pierwsza po lewej to aparat fotograficzny, druga to biała litera f, trzecia to nuta muzyczna, czwarta to dymek z błyskawicą, a piąta to zielona słuchawka.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 17, 1 pkt): od lewej Instagram, Facebook, TikTok, Messenger, WhatsApp."
  },
  "ark_rejonowy24_21": {
    "hint1": "Porównaj wielkość liter nagłówka „Rejonowe Komisje Konkursowe:” (znacznik h2) z wielkością liter pozycji listy poniżej oraz sprawdź, czy lista ma kropki czy numery.",
    "hint2": "Pozycje listy są mniejsze od nagłówka h2 (większy numer poziomu nagłówka oznacza mniejszą czcionkę), a liczby 1-6 oznaczają listę uporządkowaną.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 21, 2 pkt - po 1 pkt za każdy znacznik): <h3> oraz <ol>."
  },
  "ark_rejonowy24_24": {
    "hint1": "Zwróć uwagę na nazwy widoczne na opakowaniach (Core i9 oraz Ryzen 9) i mały kwadratowy układ widoczny przez okienko prawego pudełka.",
    "hint2": "Serie Intel Core oraz AMD Ryzen to najpopularniejsze rodziny głównych układów obliczeniowych komputerów stacjonarnych.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2024, zad. 24, 1 pkt): B (procesorami)."
  },
  "ark_final24_3": {
    "hint1": "Sprawdź uważnie nie tylko liczbę w kolumnie „Rozmiar”, ale także jednostkę (KB, MB czy GB).",
    "hint2": "Program o rozmiarze przekraczającym 1 GB (ponad 1000 MB) zajmuje więcej miejsca niż pozycje mające 971 MB, 818 MB czy 746 MB.",
    "keyNote": "Oficjalny klucz (Finał III 2024, zad. 3, 1 pkt): GIMP 2.10.32-1 (rozmiar 1,19 GB)."
  },
  "ark_final24_8_c": {
    "hint1": "Zwróć uwagę na długość każdego wyrazu w kratkach krzyżówki oraz na litery z pionowego hasła KONKURS, przez które muszą przechodzić wyrazy.",
    "hint2": "Liczba kratek i litery hasła narzucają dokładnie: 4-literowe pojęcie B z drugą literą O, 5-literową firmę C z drugą literą N, 4-literowy model D kończący się na K oraz 4-literową jednostkę F z trzecią literą R.",
    "keyNote": "Oficjalny klucz (Finał III 2024, zad. 8, 4 pkt za 7 haseł): A. NETYKIETA, B. FOMO, C. INTEL, D. CMYK, E. BACKUP, F. HERC, G. RASTROWA."
  },
  "ark_rejonowy24xii_1_u": {
    "hint1": "Zastanów się, czy standardowy plik PDF działa jak dynamiczny pokaz slajdów, czy utrwala nieruchomy wygląd kolejnych stron.",
    "hint2": "Zwykły eksport do PDF zamienia każdy slajd w statyczną stronę, więc efekty ruchu i przejść nie są zachowywane.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 1 cz. 1, 1 pkt z 2 pkt): odpowiedź A."
  },
  "ark_rejonowy24xii_2": {
    "hint1": "Sprawdź dokładnie każdy szczegół wyglądu tekstu na białej kartce: pochylenie liter, położenie małych cyfr oraz linię przechodzącą przez jeden z wyrazów.",
    "hint2": "Cały zapis jest pochylony (kursywa), cyfry 1 i 2 występują raz u dołu, raz u góry symbolu x, a wyraz „nie” został przekreślony poziomą kreską.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 2, 1 pkt): zakreślone przyciski to Kursywa (I), Przekreślenie (abc), Indeks dolny (x₂) oraz Indeks górny (x²)."
  },
  "ark_rejonowy24xii_4_a": {
    "hint1": "Funkcje LEWY(tekst) i PRAWY(tekst) bez drugiego argumentu zwracają odpowiednio pierwszy oraz ostatni znak tekstu.",
    "hint2": "W komórce A2 znajduje się napis „MA”: porównaj pierwszą literę (M) z ostatnią literą (A) i sprawdź drugą gałąź funkcji JEŻELI.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 4 cz. 1, 1 pkt z 2 pkt): komórka B2 = 0."
  },
  "ark_rejonowy24xii_4_b": {
    "hint1": "Porównaj pierwszą i ostatnią literę wyrazu wpisanego w komórce A3.",
    "hint2": "Wyraz „ALA” zaczyna się i kończy literą A, więc warunek równości funkcji LEWY i PRAWY jest spełniony.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 4 cz. 2, 1 pkt z 2 pkt): komórka B3 = 1."
  },
  "ark_rejonowy24xii_7_u": {
    "hint1": "Sprawdź poprawne brzmienie polskiej ustawy o własności intelektualnej z 1994 r. oraz skrót europejskiego rozporządzenia o ochronie danych.",
    "hint2": "Druga litera słowa poziomego u góry to U (z UDW), szósta litera w środku krzyżuje się z czwartą literą pionowego skrótu o ochronie danych osobowych.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 7, 2 pkt za 4 hasła): AUTORSKIM, WINDOWS, RODO, UDW."
  },
  "ark_rejonowy24xii_16": {
    "hint1": "Zwróć uwagę na kolejność charakterystycznych kształtów: gwiazdka AI na początku, ozdobny znak &amp;, aparat fotograficzny, kamera wideo, uśmiechnięty duszek na kółkach i biret akademicki na końcu.",
    "hint2": "Pierwsza po lewej to gwiazdka czatu AI, trzecia przypomina obiektyw aparatu, czwarta to kamera do wideorozmów, piąta to nawigacja drogowa, a szósta symbolizuje wyszukiwarkę naukową.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 16, 2 pkt): od lewej Gemini, Arts & Culture, Lens, Meet, Waze, Scholar."
  },
  "ark_rejonowy24xii_17_u": {
    "hint1": "Sprawdź osobno każde zdanie: czym różni się fotografia rastrowa od grafiki wektorowej oraz czy światłowód korzysta z przewodu.",
    "hint2": "Duplex i definicja fake news są prawdziwe; natomiast zdjęcia smartfonów to grafika rastrowa, światłowód jest kablem, a silne hasło powinno być długie i złożone.",
    "keyNote": "Oficjalny klucz (Etap rejonowy XII 2024, zad. 17, 3 pkt za A-F): A. P, B. P, C. F, D. F, E. F (zdanie F znajduje się w osobnym pytaniu)."
  },
  "ark_final25_2_u": {
    "hint1": "Przyjrzyj się pierwszemu oznaczeniu 5G ze strzałkami transmisji oraz wachlarzowi fal radiowych pośrodku.",
    "hint2": "Ikona 5G oznacza transmisję danych przez sieć komórkową, łuki ułożone w wachlarz oznaczają Wi-Fi, a koncentryczne okręgi na końcu symbolizują udostępnianie internetu.",
    "keyNote": "Oficjalny klucz (Finał I 2025, zad. 2, 2 pkt): kolejno B, A, C."
  },
  "ark_final25_5_u": {
    "hint1": "Pętla ma wykonywać kolejne przekształcenia tak długo, aż zmienna C osiągnie wartość końcową równą 1.",
    "hint2": "Skoro zaczynamy od C &gt; 1 i zatrzymujemy się dokładnie przy C = 1, pętla musi trwać dopóki C jest różne od 1 (albo większe od 1).",
    "keyNote": "Oficjalny klucz (Finał I 2025, zad. 5, 1 pkt z 4 pkt za warunek pętli): while C != 1 lub while C > 1."
  },
  "ark_szkolny25_3": {
    "hint1": "Jedna z czterech nazw na liście jest podchwytliwa, ponieważ Microsoft nigdy nie wydał systemu o tym numerze.",
    "hint2": "Po wersji Windows 8.1 firma Microsoft przeszła od razu do numeru 10 (którego wsparcie zakończono 14 października 2025 r.).",
    "keyNote": "Etap szkolny XI 2025, zad. 3 (1 pkt). Microsoft pominął numer Windows 9, a wsparcie Windows 10 zakończyło się 14 października 2025 r."
  },
  "ark_szkolny25_8": {
    "hint1": "Odróżnij funkcję samej aplikacji do wiadomości (obok pola wpisywania SMS) od funkcji klawiatury ekranowej.",
    "hint2": "Ikona fali dźwiękowej przy polu wiadomości nagrywa plik głosowy do wysłania, natomiast mikrofon na pasku klawiatury zamienia mowę na wpisane litery.",
    "keyNote": "Etap szkolny XI 2025, zad. 8 (1 pkt). Górna ikona fali w aplikacji Wiadomości służy do nagrania głosówki (A), a dolny mikrofon klawiatury do dyktowania tekstu (B)."
  },
  "ark_szkolny25_14_u": {
    "hint1": "Policz, jaką wartość ma zmienna licznik po pierwszym, drugim i dziesiątym wczytaniu liczby.",
    "hint2": "Startując od zera i zwiększając licznik o 1 po każdej z 10 liczb, po ostatniej liczbie osiągnie on wartość równą liczbie wszystkich danych.",
    "keyNote": "Etap szkolny XI 2025, zad. 14 cz. A (1 pkt za warunek licznik == 10, osobny punkt za iloczyn = 1)."
  },
  "ark_rejonowy26_8_d": {
    "hint1": "Oddziel skróty opisujące składniki koloru (na ekranie oraz w druku) od jednostek informacji i częstotliwości.",
    "hint2": "RGB (Red-Green-Blue) oraz CMYK (Cyan-Magenta-Yellow-blacK) opisują kolory; pozostałe dwa słowa oznaczają jednostkę ilości informacji i jednostkę częstotliwości (herc).",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2026, zad. 8 cz. D, 1 pkt z 4 pkt): jednostki miary BIT, HERZ; modele barw CMYK, RGB."
  },
  "ark_rejonowy26_18": {
    "hint1": "Zwróć uwagę na kształt bloków w obrysie: najwyższy element to pętla obejmująca resztę, a wewnątrz niej znajduje się drugi blok obejmujący dwa mniejsze polecenia.",
    "hint2": "Zewnętrzną pętlą jest blok E (zawsze), wewnątrz niego duszek najpierw się przesuwa (D), potem sprawdza warunek krawędzi (A), a po dotknięciu zmienia zmienną kierunek (C) i ustawia kierunek duszka (B).",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2026, zad. 18, 2 pkt): od góry E, D, A, C, B (klucz dopuszcza również zamianę B z C)."
  },
  "ark_rejonowy26_19_u": {
    "hint1": "Sprawdź nazwę usługi rządowej kojarzonej z podpisem zaufanym oraz angielski znacznik HTML umieszczany w sekcji head.",
    "hint2": "Znacznik tytułu strony to 5-literowe słowo angielskie, a trzecia litera T krzyżuje się z ośmioliterową nazwą globalnej sieci.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2026, zad. 19, 2 pkt za 4 hasła): PROFIL, TITLE, FOMO, INTERNET."
  },
  "ark_rejonowy26_21_u": {
    "hint1": "Rozwiń angielski skrót CAD i przypomnij sobie, czy archiwa lub dokumenty wysyłane e-mailem można zaszyfrować hasłem.",
    "hint2": "CAD oznacza projektowanie wspomagane komputerowo (np. rysunki techniczne i modele 3D), natomiast np. plik ZIP lub PDF wysłany jako załącznik można zabezpieczyć hasłem.",
    "keyNote": "Oficjalny klucz (Etap rejonowy I 2026, zad. 21, 2 pkt za A-D): A. Fałsz, B. Prawda, C. Prawda, D. Prawda."
  },
  "ark_final26_2": {
    "hint1": "Odrzuć zbiór niepisanych zasad grzeczności w sieci oraz akt ustrojowy państwa i sprawdź, która ustawa reguluje ochronę wizerunku.",
    "hint2": "Przepisy o ochronie wizerunku (art. 81) znajdują się w polskiej ustawie regulującej także prawa twórców utworów.",
    "keyNote": "Finał II 2026, zad. 2 (1 pkt). Przypis w arkuszu odsyła do Dz.U. 1994 nr 24 poz. 83 (Ustawa o prawie autorskim i prawach pokrewnych)."
  },
  "ark_final26_5_d": {
    "hint1": "Prześledź wyjścia N obu rombów: z rombu II gałąź N kończy algorytm wypisaniem wyniku, natomiast z rombu III gałąź N kieruje do dodania wagi x.",
    "hint2": "Pętla kończy się, gdy nie ma już cyfr w liczbie (gałąź N z bloku II). Jeśli cyfra z prawej to 0 (gałąź T z III), pomijamy dodawanie do wyniku, a gdy nie jest zerem (gałąź N z III), dodajemy x.",
    "keyNote": "Finał II 2026, zad. 5 cz. B (1 pkt z 3 pkt za zadanie 5): II = „Czy liczba składa się z cyfr?”, III = „Czy ostatnia cyfra liczby (z prawej strony) to 0?”."
  },
  "ark_final26_5_e": {
    "hint1": "Zobacz, który blok wykonuje się tylko w jednej gałęzi rombu III (dla bitu różnego od zera), a który po zejściu obu gałęzi przed powrotem na początek pętli.",
    "hint2": "Dodawanie wagi x do wyniku wykonuje się wyłącznie wtedy, gdy ostatnia cyfra wynosi 1 (blok IV na gałęzi N), natomiast obcięcie obsłużonej cyfry (blok I) wykonuje się po każdej iteracji.",
    "keyNote": "Finał II 2026, zad. 5 cz. C (1 pkt z 3 pkt za zadanie 5): I = „Usuń ostatnią cyfrę z liczby (z prawej strony)”, IV = „wynik = wynik + x”."
  },
  "ark_final26_8": {
    "hint1": "Zastanów się, jak uniwersalnym standardem jest współczesne złącze USB-C w tabletach i laptopach.",
    "hint2": "Port USB-C w iPadzie obsługuje zasilanie (Power Delivery), przesyłanie obrazu do zewnętrznego ekranu oraz transfer danych z pamięci masowych USB.",
    "keyNote": "Finał II 2026, zad. 8 (1 pkt). Przypis w arkuszu odsyła do specyfikacji Apple iPad (USB-C z ładowaniem, obsługą DisplayPort i pamięci zewnętrznych)."
  },
  "zpe_szk_1": {
    "hint1": "Pomyśl o angielskich rozwinięciach pierwszych liter: Personal (osobista), Local (lokalna), Metropolitan (miejska), Wide (rozległa).",
    "hint2": "Najmniejszy zasięg ma sieć osobista wokół jednego stanowiska (np. Bluetooth), potem lokalna w budynku, miejska, a największy rozległa.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Sieci komputerowe (1 pkt): klasyfikacja sieci według zasięgu geograficznego."
  },
  "zpe_szk_2": {
    "hint1": "Dwa spośród tych skrótów służą do odbierania poczty, a tylko jeden do jej wysyłania (Simple Mail Transfer Protocol).",
    "hint2": "Odrzuć protokół stron WWW oraz protokoły pobierania i synchronizacji skrzynki odbiorczej; szukaj czteroliterowego skrótu zaczynającego się od S.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Komunikacja w Internecie (1 pkt): rozróżnienie ról protokołów pocztowych."
  },
  "zpe_szk_3": {
    "hint1": "Dokładną frazę ujmuje się w cudzysłów, a znak wykluczenia wpisuje się bezpośrednio przed odrzucanym słowem bez spacji.",
    "hint2": "Sprawdź uważnie różnicę między dwiema opcjami z cudzysłowem: spacja po minusie sprawia, że wyszukiwarka traktuje myślnik jak zwykły separator, a nie operator wykluczenia.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Wyszukiwanie informacji (1 pkt): składnia operatorów dokładnej frazy i wykluczenia."
  },
  "zpe_szk_4": {
    "hint1": "Tryb prywatny chroni wyłącznie ślady na lokalnym urządzeniu, nie tworzy tunelu anonimizującego w sieci.",
    "hint2": "Rozdziel to, co zostaje zapisane na dysku komputera (historia, ciasteczka sesji), od tego, co nadal widzi serwer docelowy i router szkolny.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Wyszukiwanie informacji (1 pkt): realne granice działania trybu prywatnego w przeglądarce."
  },
  "zpe_szk_5": {
    "hint1": "Jednostka herc (Hz) oznacza liczbę cykli (zdarzeń) przypadających na jedną sekundę.",
    "hint2": "W przypadku monitora chodzi o tempo odrysowywania całego obrazu w ciągu sekundy, a nie o liczbę pikseli ani przekątną ekranu.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Komputer jako narzędzie pracy (1 pkt): odróżnienie odświeżania (Hz) od rozdzielczości (px) i przekątnej (cale)."
  },
  "zpe_szk_6": {
    "hint1": "Ploter to urządzenie wyjściowe wykorzystywane m.in. przez architektów, geodetów i pracownie reklamowe.",
    "hint2": "Skaner zamienia papier na plik cyfrowy (wejście), a ploter odwrotnie: przenosi precyzyjny projekt cyfrowy dużego formatu na papier lub folię (wyjście).",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Komputer jako narzędzie pracy (1 pkt): rola plotera jako urządzenia wyjściowego."
  },
  "zpe_szk_7": {
    "hint1": "Blok „zmień x o …” dodaje podaną liczbę do dotychczasowego x, a „zmień y o …” dodaje ją do dotychczasowego y.",
    "hint2": "Policz osobno dwie proste sumy z liczbami ujemnymi: -40 + 90 dla osi poziomej oraz 30 + (-50) dla osi pionowej.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Scratch (1 pkt): przesuwanie duszka w kartezjańskim układzie współrzędnych sceny."
  },
  "zpe_szk_8": {
    "hint1": "Zastanów się, które cechy można ustawić dla pojedynczej litery w środku wyrazu, a które dotyczą zawsze całego bloku tekstu zakończonego klawiszem Enter.",
    "hint2": "Odrzuć każdy zestaw, w którym pojawia się choćby jedna cecha znakowa (np. czcionka, rozmiar, pogrubienie, kolor, kursywa).",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Opracowywanie tekstów (1 pkt): rozróżnienie formatowania znakowego i akapitowego w MS Word 2016."
  },
  "zpe_rej_1": {
    "hint1": "Porównaj działanie protokołów POP3 i IMAP: jeden pobiera pocztę lokalnie, a drugi pracuje na skrzynce przechowywanej na serwerze.",
    "hint2": "Jeśli chcesz widzieć te same foldery i status przeczytania na laptopie oraz telefonie, wybierz protokół synchronizujący pocztę bezpośrednio na serwerze.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Komunikacja w Internecie (1 pkt): praktyczna różnica między IMAP a POP3."
  },
  "zpe_rej_2": {
    "hint1": "Pamiętaj o poprawnych nazwach operatorów dla domeny i typu pliku oraz o tym, że po dwukropku nie stawiamy spacji.",
    "hint2": "Ograniczenie do witryny zapisuje się za pomocą site:, a do formatu pliku przez filetype: bez odstępu po dwukropku.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Wyszukiwanie i wykorzystywanie informacji (1 pkt): łączenie operatorów zaawansowanych."
  },
  "zpe_rej_3": {
    "hint1": "Znak $ blokuje tylko ten element adresu (kolumnę albo wiersz), przed którym stoi bezpośrednio.",
    "hint2": "Skopiowanie z B2 do D5 przesuwa o 2 kolumny w prawo i 3 wiersze w dół: w pierwszym czynniku zmieni się tylko numer wiersza, a w drugim tylko litera kolumny.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Arkusz kalkulacyjny (2 pkt): adresowanie mieszane ($A2 i B$1) przy kopiowaniu w dwóch kierunkach."
  },
  "zpe_rej_4": {
    "hint1": "Gdy zaznaczysz dwie kolejne liczby, Excel rozpoznaje różnicę między nimi jako stały krok ciągu arytmetycznego.",
    "hint2": "Oblicz różnicę między drugą a pierwszą komórką i dodawaj ją kolejno do poprzedniego wyrazu trzy razy.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Arkusz kalkulacyjny (1 pkt): mechanizm autouzupełniania serii liczbowych w MS Excel 2016."
  },
  "zpe_rej_5": {
    "hint1": "Domyślnie w Excelu prawie wszystkie komórki mają zaznaczony atrybut „Zablokuj”, lecz sam atrybut nie działa bez włączenia mechanizmu ochrony arkusza.",
    "hint2": "Poszukaj na karcie Recenzja polecenia, które aktywuje reguły blokowania i pozwala zabezpieczyć strukturę arkusza hasłem.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Arkusz kalkulacyjny (1 pkt): dwuetapowe blokowanie komórek (atrybut + Chroń arkusz)."
  },
  "zpe_rej_6": {
    "hint1": "Nazwa tego tabulatora nawiązuje bezpośrednio do znaku oddzielającego część całkowitą od ułamkowej.",
    "hint2": "Tabulator lewostronny wyrównałby pierwszą cyfrę, środkowy środek napisu, a do kolumny z kwotami potrzebny jest tabulator ustawiający przecinki jeden pod drugim.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Opracowywanie tekstów (1 pkt): rodzaje tabulatorów na linijce MS Word 2016."
  },
  "zpe_rej_7": {
    "hint1": "Porównaj sposób zapisu informacji o linii w obu formatach: współrzędne węzłów i równania krzywych kontra mapa kolorowych kwadracików.",
    "hint2": "Gdy powiększasz plik rastrowy, powiększasz jego piksele (pojawiają się schodki); w pliku wektorowym program przelicza kształt ze wzoru dla nowej skali.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Grafika i multimedia (1 pkt): skalowalność grafiki wektorowej (krzywe Béziera) vs rastrowej."
  },
  "zpe_rej_8": {
    "hint1": "Proces odwrotny (zamiana wektorów na siatkę pikseli) nazywa się rasteryzacją.",
    "hint2": "Szukasz nazwy operacji tworzącej ścieżki wektorowe z mapy bitowej (w menu Ścieżka programu Inkscape nazywanej również trasowaniem bitmapy).",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Grafika i multimedia (1 pkt): pojęcie wektoryzacji (trasowania) i rasteryzacji."
  },
  "zpe_rej_9": {
    "hint1": "Prześledź kolejność dwóch instrukcji ruchu: dodanie 5 do x, a zaraz potem warunek sprawdzający czujnik koloru.",
    "hint2": "Jeśli ruch o +5 wprowadzi duszka w czerwoną ścianę, warunek wewnątrz „jeżeli” okaże się prawdziwy i wykona się cofnięcie o taką samą odległość.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Scratch (1 pkt): obsługa kolizji z wykorzystaniem czujnika dotykania koloru."
  },
  "zpe_rej_10": {
    "hint1": "Zapisz w brudnopisie wartość x po każdym z 5 obiegów pętli. Pamiętaj, że warunek <code>x &gt; 0</code> NIE jest spełniony dla x = 0.",
    "hint2": "W pierwszych trzech obiegach x rośnie kolejno do -80, -40 oraz 0 bez cofania; dopiero w czwartym i piątym obiegu warunek <code>x &gt; 0</code> odejmuje po 10.",
    "keyNote": "Uzupełnienie ZPE · Zajęcia komputerowe (P11OGTMgn), dział Scratch (2 pkt): dokładne śledzenie zmiennej x w pętli z ostrą nierównością (&gt;)."
  },
  "zpe_fin_1": {
    "hint1": "Porównaj pierwsze dwa oktety każdego adresu z trzema zakresami prywatnymi podanymi w treści zadania.",
    "hint2": "Sprawdź, czy pierwszy oktet należy do 10, 192.168 lub 172.16..172.31; adres spoza tych trzech pul jest adresem publicznym w Internecie.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Sieci komputerowe (1 pkt): rozpoznawanie prywatnych pul IPv4 (RFC 1918) i adresów publicznych."
  },
  "zpe_fin_2": {
    "hint1": "W masce 255.255.255.0 bajty równe 255 wskazują, które oktety adresu IP muszą być identyczne w obrębie jednej podsieci.",
    "hint2": "Porównaj pierwsze trzy liczby każdego z trzech adresów IP (ostatni oktet po kropce identyfikuje tylko konkretny komputer wewnątrz sieci).",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Sieci komputerowe (2 pkt): wyznaczanie przynależności hostów do wspólnej podsieci przy masce /24."
  },
  "zpe_fin_3": {
    "hint1": "Odejmuj kolejno największy możliwy nominał od 88 zł i policz, ile nominałów zużyłeś aż do zera.",
    "hint2": "Po wydaniu 50 zł zostaje 38 zł, po 20 zł zostaje 18 zł, po 10 zł zostaje 8 zł; rozpisz resztę 8 zł na dostępne monety i zlicz wszystkie sztuki.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), projekt Automat biletowy (2 pkt): działanie algorytmu zachłannego wydawania reszty dla polskiego systemu nominałów."
  },
  "zpe_fin_4": {
    "hint1": "W każdym kroku przedział zmniejsza się co najmniej o połowę: sprawdź, która najmniejsza potęga dwójki jest nie mniejsza od 1000.",
    "hint2": "Zajrzyj do tabeli potęg w brudnopisie: 2^9 = 512 nie wystarczy na 1000 elementów, natomiast kolejna potęga (2^10) pokrywa całą tablicę.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), projekt Zgadywanie liczby (2 pkt): złożoność logarytmiczna wyszukiwania binarnego w tablicy posortowanej."
  },
  "zpe_fin_5": {
    "hint1": "W tabeli bazy danych kolumny nazywamy polami (atrybutami), a wiersze mają swoją osobną nazwę; kolumna unikalnych identyfikatorów to klucz.",
    "hint2": "Jeden wiersz opisujący konkretny obiekt to rekord, a kolumna gwarantująca niepowtarzalny numer każdego wiersza to klucz podstawowy.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Bazy danych (1 pkt): podstawowe pojęcia modelu relacyjnego (tabela, rekord, pole, klucz podstawowy)."
  },
  "zpe_fin_6": {
    "hint1": "Operator AND wymaga spełnienia OBU warunków jednocześnie; zwróć uwagę na znak <code>&gt;=</code> (większe lub równe 80).",
    "hint2": "Najpierw wybierz z tabeli tylko wiersze z klasą 8A, a następnie odrzuć te, w których liczba punktów jest mniejsza niż 80 (dokładnie 80 nadal spełnia warunek).",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Bazy danych / SQL (2 pkt): filtrowanie wierszy klauzulą WHERE ze spójnikiem AND i operatorem <code>&gt;=</code>."
  },
  "zpe_fin_7": {
    "hint1": "Każda komórka w pamięci RAM ma swój unikalny numer (adres), a nazwa szukanej magistrali pochodzi wprost od tego słowa.",
    "hint2": "Magistrala danych przenosi same wartości, sterująca przesyła komendy odczytu/zapisu, a trzecia wskazuje lokalizację komórki w pamięci.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział Komputer jako narzędzie pracy (1 pkt): podział magistral systemowych CPU."
  },
  "zpe_fin_8": {
    "hint1": "Tryb awaryjny jest narzędziem diagnostycznym i naprawczym systemu operacyjnego.",
    "hint2": "Nie usuwa danych użytkownika ani nie przyspiesza sprzętu; uruchamia jedynie niezbędne minimum sterowników, aby można było cofnąć błędną zmianę.",
    "keyNote": "Uzupełnienie ZPE · Informatyka (P10SDXILu), dział System operacyjny (1 pkt): rola sterowników urządzeń i trybu awaryjnego w naprawie systemu."
  }
};
})();
