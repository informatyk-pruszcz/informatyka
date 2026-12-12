/* 2-stopniowe podpowiedzi oraz uwagi z oficjalnych kluczy komisji
 * dla wszystkich 214 zadań w Trenerze Kuratoryjnym (2021–2026). */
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
  }
};
})();
