export const grade7Notes = {
  "topic-7-1-1": {
    "summary": "Tajny kod maszyn od zera: 4 żarówki (0 i 1), metoda monet i kod ASCII",
    "pending": false,
    "source": "Na podstawie konspektu lekcji nauczyciela (1.1 Komputer w życiu człowieka, program „Lubię to!”) oraz rozkładu klasy VII.",
    "body": "<h2>Tajny kod maszyn: 0 i 1, metoda monet i kod ASCII</h2><p><strong>Temat oficjalny:</strong> 1.1. Komputer w życiu człowieka (System binarny i kod ASCII)</p><p><a href=\"./klasa7/prezentacja-tajny-kod-ascii.html\"><strong>Otwórz 12-slajdową interaktywną prezentację (4 żarówki, metoda monet, droga litery A, Flipper 8-bit i pakiet A4)</strong></a></p><h2>Twoja misja na dziś</h2><blockquote>Od kompletnego zera zobaczysz, jak komputer zapisuje liczby i litery za pomocą samych włączników światła (0 i 1), zamienisz zwykłą liczbę na kod binarny metodą monet oraz prześledzisz całą drogę litery A z klapek na ekran.</blockquote><h2>Klucz do głowy</h2><h3>1. 4 żarówki (0 i 1) oraz magiczne ×2</h3><p><strong>Co to jest:</strong> Komputer w środku ma miliardy małych włączników światła. Świeci żarówka = <strong>1</strong> (dodajemy jej wartość). Zgaszona = <strong>0</strong> (pomijamy).</p><p><strong>Skąd się biorą wagi 1, 2, 4, 8?</strong> Zawsze zaczynamy od prawej od <strong>1</strong> i w lewo za każdym razem mnożymy przez <strong>2 (×2)</strong>:</p><pre><code>4 żarówki:  8  ←×2←  4  ←×2←  2  ←×2←  1   (liczby 0-15)\n8 żarówek: 128  64  32  16  8  4  2  1     (1 bajt: liczby 0-255)</code></pre><img src=\"./k7-binary.svg\" alt=\"Karty od lewej: 8, 4, 2, 1. Kod 1011: odkryte 8, 2 i 1; karta 4 zakryta. Suma 11.\"><p><strong>Jak odczytać kod z żarówek?</strong> Dodaj tylko liczby tych żarówek, które świecą (mają 1):</p><pre><code>Żarówki:  8  4  2  1\nKod:      1  0  1  1\nWynik:    8 +   2 + 1 = 11  (czyli 1011₂ = 11)</code></pre><h3>2. Metoda płacenia monetami (jak zamienić zwykłą liczbę na 0 i 1)</h3><p>Wyobraź sobie, że masz tylko 4 magiczne monety: <strong>8 zł, 4 zł, 2 zł i 1 zł</strong> (po jednej sztuce). Chcesz zapłacić <strong>13 zł</strong>. Zawsze zaczynasz od największej monety po lewej:</p><ol><li>Czy <strong>8</strong> zmieści się w 13? <strong>TAK</strong> -> bierzesz monetę (piszesz <strong>1</strong>), zostaje 13 - 8 = <strong>5</strong>!</li><li>Czy <strong>4</strong> zmieści się w 5? <strong>TAK</strong> -> bierzesz monetę (piszesz <strong>1</strong>), zostaje 5 - 4 = <strong>1</strong>!</li><li>Czy <strong>2</strong> zmieści się w 1? <strong>NIE</strong> -> za duża, pomijasz (piszesz <strong>0</strong>), nadal zostaje <strong>1</strong>.</li><li>Czy <strong>1</strong> zmieści się w 1? <strong>TAK</strong> -> bierzesz monetę (piszesz <strong>1</strong>), zostaje <strong>0</strong>!</li></ol><p><strong>Gotowy wynik:</strong> 13 = <strong>1101₂</strong> (sprawdzenie: 8 + 4 + 1 = 13).</p><h3>3. Droga litery A krok po kroku i słownik ASCII</h3><p><strong>Co to jest ASCII:</strong> Komputer nie zna alfabetu, zna tylko liczby. Dlatego ludzie zrobili wspólną książkę telefoniczną dla liter, czyli tabelę <strong>ASCII</strong>. Jedna zwykła litera zajmuje <strong>1 bajt (8 żarówek / 8 bitów)</strong>.</p><p><strong>Droga litery A od klapek na ekran:</strong></p><pre><code>Krok 1 (8 klapek):    01000001  (świecą tylko klapki 64 i 1)\nKrok 2 (dodajemy):    64 + 1 = 65\nKrok 3 (tabela):      Komputer szuka numeru 65 w słowniku ASCII\nKrok 4 (ekran):       Na monitorze pojawia się wielkie A!</code></pre><p><strong>Prosty skrót hakera dla wielkich liter A-Z:</strong> wszystkie zaczynają się od <code>010...</code> (świeci klapka <strong>64</strong>), a reszta to numer litery w alfabecie (A = 64 + 1 = 65, B = 64 + 2 = 66, C = 64 + 3 = 67).</p><details><summary><strong>Mini-tabela kodów ASCII (do ćwiczeń i wyścigu)</strong></summary><pre><code>! = 33   0 = 48   1 = 49   2 = 50   3 = 51   4 = 52   5 = 53   6 = 54   7 = 55   8 = 56   9 = 57\nA = 65   B = 66   C = 67   D = 68   E = 69   F = 70   G = 71   H = 72   I = 73   J = 74   K = 75\nL = 76   M = 77   N = 78   O = 79   P = 80   Q = 81   R = 82   S = 83   T = 84   U = 85   V = 86\nW = 87   X = 88   Y = 89   Z = 90</code></pre></details><h2>Złota zasada</h2><blockquote><strong>Zapamiętaj:</strong> Świeci żarówka (1) = dodajemy jej wagę. Zgaszona (0) = pomijamy. Wagi od prawej zawsze mnożymy przez 2 (1, 2, 4, 8...). 1 bajt (1 B) to dokładnie 8 bitów (8 żarówek) i wystarcza na 1 literę w kodzie ASCII.</blockquote><h2>Mini-słowniczek</h2><ul><li><strong>Bit (b):</strong> Jedna żarówka (cyfra 0 albo 1). Najmniejsza porcja informacji w komputerze.</li><li><strong>Bajt (B):</strong> Paczka dokładnie ośmiu żarówek (8 bitów). Pozwala zapisać 256 liczb: od 0 do 255.</li><li><strong>Kod ASCII:</strong> Słownik (tabela), który zamienia liczby z 0 i 1 na litery, cyfry i znaki na ekranie.</li></ul><h2>Strefa akcji (Bilet wyjścia)</h2><p>Sprawdź się bez zaglądania do notatki, a potem kliknij pytania w Fast Check poniżej:</p><ol><li>Prawda czy fałsz? Jeden bajt (1 B) składa się z dokładnie 8 bitów (8 żarówek). [ P / F ]</li><li>Wyzwanie 10 sekund: jaką liczbę pokazują żarówki 0101₂?</li><li>Metoda monet: jak zapłacisz 13 zł monetami 8, 4, 2, 1?</li><li>Z gwiazdką: jaką literę pokazuje kod 01000001₂?</li></ol>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Jeden bajt (1 B) składa się z dokładnie 8 bitów.",
        "a": "Prawda. 1 B = 8 b (osiem żarówek o wagach: 128, 64, 32, 16, 8, 4, 2, 1)."
      },
      {
        "q": "Wyzwanie 10 sekund: jaką liczbę pokazują żarówki 0101₂?",
        "a": "5, ponieważ świecą żarówki 4 i 1 (4 + 1 = 5)."
      },
      {
        "q": "Metoda monet: jak zapisać liczbę 13 za pomocą czterech monet (8, 4, 2, 1)?",
        "a": "1101₂. Bierzemy 8 (zostaje 5), bierzemy 4 (zostaje 1), pomijamy 2 (0) i bierzemy 1. Sprawdzenie: 8 + 4 + 1 = 13."
      },
      {
        "q": "Do czego komputerowi potrzebna jest tabela kodów ASCII?",
        "a": "Do zamiany liczb (zer i jedynek) na konkretne litery, cyfry i znaki wyświetlane na ekranie (np. 01000001 -> 65 -> A)."
      }
    ]
  },
  "topic-7-2-1": {
    "summary": "Pierwszy znacznik, pierwszy efekt!",
    "pending": false,
    "source": "Na podstawie materiału nauczyciela, rozkładu klasy VII i istniejących ćwiczeń Pracowni HTML. Autorskie objaśnienia i ilustracje.",
    "body": "<h2>🚀 Pierwszy znacznik, pierwszy efekt!</h2><p><strong>Temat oficjalny:</strong> 2.1. Zasady tworzenia stron internetowych | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Jak zamienić zwykłe zdanie w nagłówek? Napiszesz HTML i zobaczysz wynik w naszej pracowni.</blockquote><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 HTML opisuje treść</h3><p><strong>Co to jest:</strong> HTML oznacza elementy strony za pomocą znaczników.</p><p><strong>Przykład:</strong> Tytuł hobby umieść między <code>&lt;h1&gt;</code> i <code>&lt;/h1&gt;</code>.</p><pre><code>&lt;h1&gt;Moje hobby&lt;/h1&gt;\n&lt;p&gt;Lubię jeździć na rowerze.&lt;/p&gt;</code></pre><p><a href=\"./html-lab/#pierwszy-naglowek\">Ćwicz: Pierwszy nagłówek →</a> Następnie <a href=\"./html-lab/#akapity\">Dwa zdania, dwa akapity →</a></p><p>Sam Enter w kodzie <strong>nie tworzy akapitu</strong> na stronie.</p><h3>2. 🔹 Znaczniki mają kolejność</h3><p><strong>Co to jest:</strong> Elementy mogą znajdować się wewnątrz innych elementów.</p><p><strong>Przykład:</strong> Wyróżnij słowo wewnątrz akapitu.</p><pre><code>&lt;p&gt;Zakładam &lt;strong&gt;kask&lt;/strong&gt;.&lt;/p&gt;</code></pre><p>Najpierw zamknij strong, potem p.</p><p><a href=\"./html-lab/#hierarchia\">Ćwicz: Tytuł i śródtytuł →</a> · <a href=\"./html-lab/#wyroznienia\">Ważne słowa →</a> · <a href=\"./html-lab/#napraw-zagniezdzenie\">Detektyw błędów →</a></p><h3>3. 🔹 Dokument ma head i body</h3><p><strong>Co to jest:</strong> head zawiera informacje, a body widoczną treść.</p><p><strong>Przykład:</strong> title nazywa kartę; h1 jest nagłówkiem strony.</p><pre><code>&lt;!DOCTYPE html&gt;\n&lt;html lang=\"pl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"UTF-8\"&gt;\n  &lt;title&gt;Mój klub&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;Klub odkrywców&lt;/h1&gt;\n  &lt;p&gt;Uczymy się tworzyć strony.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre><p><strong>DOCTYPE</strong> wskazuje HTML5. <strong>UTF-8</strong> pozwala poprawnie zapisywać polskie znaki.</p><p><a href=\"./html-lab/#szkielet\">Ćwicz: Cały dokument HTML5 →</a></p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Otwórz → wpisz treść → zamknij → sprawdź.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Znacznik:</strong> Oznaczenie elementu, np. nagłówka.</li><li><strong>Atrybut:</strong> Dodatkowa informacja w znaczniku.</li></ul><h2>🛠️ W PRACOWNI</h2><ol><li>Otwórz wskazane ćwiczenie. Przeczytaj jego polecenie.</li><li>Wpisz kod w edytorze. Obserwuj podgląd na żywo.</li><li>Kliknij <strong>Sprawdź</strong>. Popraw wskazane elementy.</li><li>Jeśli utkniesz, skorzystaj z podpowiedzi.</li></ol><h2>📎 ŚCIĄGA HTML — miej pod ręką</h2><p>W pracowni znajdziesz także przycisk <strong>Ściąga HTML</strong>.</p><ul><li><strong>główny nagłówek</strong><pre><code>&lt;h1&gt;Tytuł&lt;/h1&gt;</code></pre></li><li><strong>śródtytuł</strong><pre><code>&lt;h2&gt;Część strony&lt;/h2&gt;</code></pre></li><li><strong>akapit</strong><pre><code>&lt;p&gt;Treść.&lt;/p&gt;</code></pre></li><li><strong>ważna treść</strong><pre><code>&lt;strong&gt;Ważne&lt;/strong&gt;</code></pre></li><li><strong>nacisk na słowo</strong><pre><code>&lt;em&gt;Naprawdę&lt;/em&gt;</code></pre></li><li><strong>lista punktowana</strong><pre><code>&lt;ul&gt;&lt;li&gt;Woda&lt;/li&gt;&lt;/ul&gt;</code></pre></li><li><strong>lista numerowana</strong><pre><code>&lt;ol&gt;&lt;li&gt;Start&lt;/li&gt;&lt;/ol&gt;</code></pre></li><li><strong>link do strony</strong><pre><code>&lt;a href=\"https://zpe.gov.pl/\"&gt;Materiały&lt;/a&gt;</code></pre></li><li><strong>obraz z opisem</strong><pre><code>&lt;img src=\"park.svg\" alt=\"Drzewa w parku\"&gt;</code></pre></li><li><strong>link do części strony</strong><pre><code>&lt;a href=\"#plan\"&gt;Plan&lt;/a&gt;</code></pre></li><li><strong>cel powyższego linku</strong><pre><code>&lt;h2 id=\"plan\"&gt;Plan&lt;/h2&gt;</code></pre></li><li><strong>tabela: tr to wiersz, th nagłówek, td dane</strong><pre><code>&lt;table&gt;&lt;tr&gt;&lt;th&gt;Czas&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;10:00&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></pre></li></ul><p><strong>Uwaga:</strong> img i meta nie mają znaczników zamykających.</p><p><strong>Dla chętnych:</strong> header, main, footer opisują części strony.</p><pre><code>&lt;header&gt;&lt;h1&gt;Nasz klub&lt;/h1&gt;&lt;/header&gt;\n&lt;main&gt;&lt;p&gt;Tu działamy.&lt;/p&gt;&lt;/main&gt;\n&lt;footer&gt;&lt;p&gt;Projekt szkolny&lt;/p&gt;&lt;/footer&gt;</code></pre><p><strong>CSS</strong> zmienia wygląd. Przykład koloru z pracowni:</p><pre><code>&lt;h1 style=\"color: teal;\"&gt;Nasz klub&lt;/h1&gt;</code></pre><h2>🎮 STREFA AKCJI</h2><p>Dwie minuty dla Ciebie. Spróbuj bez zaglądania do notatki.</p><ol><li>Prawda czy fałsz? title i h1 mają tę samą rolę. [ P / F ]</li><li>Wyzwanie 10 sekund: jak zamkniesz znacznik p?</li><li>Z gwiazdką: popraw <code>&lt;p&gt;&lt;strong&gt;Witaj!&lt;/p&gt;&lt;/strong&gt;</code>.</li></ol>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? title i h1 mają tę samą rolę.",
        "a": "Fałsz. title opisuje kartę, h1 główny nagłówek treści."
      },
      {
        "q": "Wyzwanie 10 sekund: jak zamkniesz znacznik p?",
        "a": "Wpisz </p>."
      },
      {
        "q": "Z gwiazdką: popraw <p><strong>Witaj!</p></strong>.",
        "a": "<p><strong>Witaj!</strong></p>"
      }
    ]
  },
  "topic-7-2-2": {
    "summary": "Zbuduj stronę swojego klubu!",
    "pending": false,
    "source": "Na podstawie materiału nauczyciela, rozkładu klasy VII i istniejących ćwiczeń Pracowni HTML. Autorskie objaśnienia i ilustracje.",
    "body": "<h2>🚀 Zbuduj stronę swojego klubu!</h2><p><strong>Temat oficjalny:</strong> 2.2. Tworzenie własnej strony internetowej | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Połącz nagłówki, listy, obraz i link. Zbudujesz stronę fikcyjnego klubu oraz pobierzesz gotowy plik.</blockquote><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Zaplanuj treść</h3><p><strong>Co to jest:</strong> Plan określa kolejność informacji na stronie.</p><p><strong>Przykład:</strong> Nazwa klubu → opis → wyposażenie → obraz.</p><p><strong>ul</strong> tworzy listę punktowaną. <strong>ol</strong> tworzy listę numerowaną.</p><p>Każdy punkt umieść w <strong>li</strong>.</p><p><a href=\"./html-lab/#lista-punktowana\">Ćwicz: Lista rzeczy na wycieczkę →</a> · <a href=\"./html-lab/#lista-numerowana\">Instrukcja krok po kroku →</a></p><h3>2. 🔹 Dodaj obraz i odsyłacz</h3><p><strong>Co to jest:</strong> Obraz ilustruje treść; odsyłacz wskazuje inne miejsce.</p><p><strong>Przykład:</strong> Użyj obrazu dostępnego w naszej pracowni.</p><pre><code>&lt;img src=\"park.svg\" alt=\"Drzewa i ścieżka w parku\" width=\"320\"&gt;\n&lt;a href=\"https://zpe.gov.pl/\"&gt;Materiały do nauki&lt;/a&gt;</code></pre><p><strong>src</strong> wskazuje obraz. <strong>alt</strong> opisuje jego treść.</p><p><strong>href</strong> wskazuje cel linku.</p><p><a href=\"./html-lab/#obraz\">Ćwicz: Obraz, który coś opowiada →</a> · <a href=\"./html-lab/#link\">Klikalny odsyłacz →</a> · <a href=\"./html-lab/#kotwica\">Skok do części strony →</a></p><blockquote>Linki zewnętrzne są nieaktywne w podglądzie pracowni. Sprawdzisz je w pobranym pliku HTML. Kotwice działają w podglądzie.</blockquote><h3>3. 🔹 Połącz i sprawdź</h3><p><strong>Co to jest:</strong> Testowanie polega na sprawdzaniu działania kolejnych elementów.</p><p><strong>Przykład:</strong> Dodaj listę, sprawdź ją, dopiero potem dodaj obraz.</p><p><a href=\"./html-lab/#case-hobby\">Projekt: Strona o pasji →</a></p><ol><li>Uzupełnij title, h1 oraz dwa akapity.</li><li>Dodaj h2 i listę ul z trzema punktami.</li><li>Wstaw park.svg i własny opis alt.</li><li>Kliknij <strong>Sprawdź</strong> i przeczytaj wymagania.</li><li>Pobierz HTML. Otwórz plik w przeglądarce.</li></ol><p>Pracownia dołącza obraz do eksportowanego pliku.</p><p><strong>Kolejny krok:</strong> <a href=\"./html-lab/#tabela\">Tabela, która porządkuje dane →</a> → <a href=\"./html-lab/#case-wydarzenie\">Zaproszenie na wydarzenie →</a></p><p><strong>Dla chętnych:</strong> <a href=\"./html-lab/#css\">Pierwszy kolor z CSS →</a> · <a href=\"./html-lab/#sekcje\">Strona ma swoje części →</a> · <a href=\"./html-lab/#case-przewodnik\">Mały przewodnik →</a></p><p><a href=\"./html-lab/#napraw-wizytowke\">Sprawdź się: Serwis naprawy stron →</a></p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Obraz: src i alt. Link: href i czytelny opis.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Odsyłacz:</strong> Klikalny element prowadzący do celu.</li><li><strong>Kotwica:</strong> Cel linku wewnątrz tej samej strony.</li></ul><h2>📎 ŚCIĄGA HTML — miej pod ręką</h2><p>W pracowni znajdziesz także przycisk <strong>Ściąga HTML</strong>.</p><ul><li><strong>główny nagłówek</strong><pre><code>&lt;h1&gt;Tytuł&lt;/h1&gt;</code></pre></li><li><strong>śródtytuł</strong><pre><code>&lt;h2&gt;Część strony&lt;/h2&gt;</code></pre></li><li><strong>akapit</strong><pre><code>&lt;p&gt;Treść.&lt;/p&gt;</code></pre></li><li><strong>ważna treść</strong><pre><code>&lt;strong&gt;Ważne&lt;/strong&gt;</code></pre></li><li><strong>nacisk na słowo</strong><pre><code>&lt;em&gt;Naprawdę&lt;/em&gt;</code></pre></li><li><strong>lista punktowana</strong><pre><code>&lt;ul&gt;&lt;li&gt;Woda&lt;/li&gt;&lt;/ul&gt;</code></pre></li><li><strong>lista numerowana</strong><pre><code>&lt;ol&gt;&lt;li&gt;Start&lt;/li&gt;&lt;/ol&gt;</code></pre></li><li><strong>link do strony</strong><pre><code>&lt;a href=\"https://zpe.gov.pl/\"&gt;Materiały&lt;/a&gt;</code></pre></li><li><strong>obraz z opisem</strong><pre><code>&lt;img src=\"park.svg\" alt=\"Drzewa w parku\"&gt;</code></pre></li><li><strong>link do części strony</strong><pre><code>&lt;a href=\"#plan\"&gt;Plan&lt;/a&gt;</code></pre></li><li><strong>cel powyższego linku</strong><pre><code>&lt;h2 id=\"plan\"&gt;Plan&lt;/h2&gt;</code></pre></li><li><strong>tabela: tr to wiersz, th nagłówek, td dane</strong><pre><code>&lt;table&gt;&lt;tr&gt;&lt;th&gt;Czas&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;10:00&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></pre></li></ul><p><strong>Uwaga:</strong> img i meta nie mają znaczników zamykających.</p><p><strong>Dla chętnych:</strong> header, main, footer opisują części strony.</p><pre><code>&lt;header&gt;&lt;h1&gt;Nasz klub&lt;/h1&gt;&lt;/header&gt;\n&lt;main&gt;&lt;p&gt;Tu działamy.&lt;/p&gt;&lt;/main&gt;\n&lt;footer&gt;&lt;p&gt;Projekt szkolny&lt;/p&gt;&lt;/footer&gt;</code></pre><p><strong>CSS</strong> zmienia wygląd. Przykład koloru z pracowni:</p><pre><code>&lt;h1 style=\"color: teal;\"&gt;Nasz klub&lt;/h1&gt;</code></pre><h2>🎮 STREFA AKCJI</h2><p>Dwie minuty dla Ciebie. Spróbuj bez zaglądania do notatki.</p><ol><li>Prawda czy fałsz? Obraz img potrzebuje znacznika <code>&lt;/img&gt;</code>. [ P / F ]</li><li>Wyzwanie 10 sekund: do czego służy alt?</li><li>Z gwiazdką: link ma href=\"#plan\". Jak oznaczysz jego cel?</li></ol>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Obraz img potrzebuje znacznika </img>.",
        "a": "Fałsz. img nie ma znacznika zamykającego."
      },
      {
        "q": "Wyzwanie 10 sekund: do czego służy alt?",
        "a": "Opisuje treść obrazu dla osoby, która go nie widzi."
      },
      {
        "q": "Z gwiazdką: link ma href=\"#plan\". Jak oznaczysz jego cel?",
        "a": "Dodaj id=\"plan\" do elementu docelowego, np. <h2 id=\"plan\">Plan</h2>."
      }
    ]
  },
  "topic-7-4-1": {
    "summary": "Redaktor w akcji: uporządkuj swój tekst!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Redaktor w akcji: uporządkuj swój tekst!</h2><p><strong>Temat oficjalny:</strong> 4.1 Opracowywanie tekstu | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Poprawisz tekst i szybko odnajdziesz wybrane słowa. Przygotujesz czytelną notatkę dla innych.</blockquote><img src=\"./k7-document.svg\" alt=\"Napisz treść, uporządkuj dokument, sprawdź całość.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Zasady edytorskie</h3><p><strong>Co to jest:</strong> To reguły poprawnego zapisu i porządkowania tekstu.</p><p><strong>Przykład:</strong> Postaw spację po przecinku. Nie stawiaj jej przed przecinkiem.</p><h3>2. 🔹 Znajdź i zamień</h3><p><strong>Co to jest:</strong> To narzędzie wyszukuje tekst i zastępuje go innym.</p><p><strong>Przykład:</strong> Zamień nazwę klubu w ogłoszeniu. Sprawdź każdą zmianę.</p><h3>3. 🔹 Synonimy i statystyka</h3><p><strong>Co to jest:</strong> Synonimy ograniczają powtórzenia. Statystyka pokazuje liczbę słów i znaków.</p><p><strong>Przykład:</strong> Sprawdź długość ogłoszenia. Dobierz zamiennik pasujący do zdania.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Wyrównuj akapit narzędziem, zamiast dodawać kolejne spacje.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Akapit:</strong> Fragment tekstu zakończony klawiszem Enter.</li><li><strong>Synonim:</strong> Wyraz o podobnym znaczeniu.</li></ul><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Napisz trzy zdania o fikcyjnym klubie.</li><li>Wyrównaj akapity odpowiednim narzędziem.</li><li>Zamień nazwę klubu i przeczytaj wynik.</li><li>Sprawdź liczbę słów.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? „Znajdź i zamień” może zastąpić wybrane słowo.",
        "a": "Prawda. Przed zamianą wszystkich wystąpień sprawdź kontekst."
      },
      {
        "q": "Wyzwanie 10 sekund: Jak sprawdzisz liczbę słów w dokumencie?",
        "a": "Otwórz statystykę dokumentu lub narzędzie liczenia słów."
      },
      {
        "q": "Z gwiazdką: Dlaczego po automatycznej zamianie trzeba przeczytać tekst?",
        "a": "Zamienione słowo może nie pasować znaczeniem lub formą."
      }
    ]
  },
  "topic-7-4-2": {
    "summary": "Tekst spotyka obraz: zbuduj czytelną stronę!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Tekst spotyka obraz: zbuduj czytelną stronę!</h2><p><strong>Temat oficjalny:</strong> 4.2 Wstawianie obrazów i innych obiektów do dokumentu tekstowego | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Uzupełnisz dokument obrazem i tabelą. Rozmieścisz je tak, aby pomagały zrozumieć treść.</blockquote><img src=\"./k7-document.svg\" alt=\"Napisz treść, uporządkuj dokument, sprawdź całość.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Obraz w dokumencie</h3><p><strong>Co to jest:</strong> To ilustracja uzupełniająca informacje zapisane słowami.</p><p><strong>Przykład:</strong> Dodaj zdjęcie rośliny do jej krótkiego opisu.</p><h3>2. 🔹 Tabela</h3><p><strong>Co to jest:</strong> To dane uporządkowane w wierszach i kolumnach.</p><p><strong>Przykład:</strong> Porównaj terminy spotkań klubu w prostej tabeli.</p><h3>3. 🔹 Obiekt osadzony i połączony</h3><p><strong>Co to jest:</strong> Osadzony znajduje się w dokumencie. Połączony odwołuje się do źródła.</p><p><strong>Przykład:</strong> Przeniesienie pliku źródłowego może utrudnić aktualizację połączonego obiektu.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Ilustracja pomaga czytać. Nie zasłaniaj nią tekstu.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Obiekt:</strong> Element wstawiony do dokumentu.</li><li><strong>Plik źródłowy:</strong> Plik, z którego pochodzi dany obiekt.</li></ul><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Wpisz opis fikcyjnego wydarzenia.</li><li>Dodaj pasującą ilustrację, którą możesz wykorzystać.</li><li>Wstaw tabelę: godzina i zajęcia.</li><li>Sprawdź, czy tekst i obiekty są czytelne.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Obraz powinien zasłaniać ważne zdania.",
        "a": "Fałsz. Treść i ilustracja muszą pozostać czytelne."
      },
      {
        "q": "Wyzwanie 10 sekund: Jak nazwiesz układ danych w wierszach i kolumnach?",
        "a": "Tabela."
      },
      {
        "q": "Z gwiazdką: Co może się stać po przeniesieniu źródła połączonego obiektu?",
        "a": "Połączenie może przestać działać; aktualizacja może wymagać wskazania źródła."
      }
    ]
  },
  "topic-7-4-3": {
    "summary": "Wiele stron, jeden porządek!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Wiele stron, jeden porządek!</h2><p><strong>Temat oficjalny:</strong> 4.3 Dokument wielostronicowy | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Uporządkujesz dokument zajmujący kilka stron. Dodasz powtarzalne informacje i automatyczne numery.</blockquote><img src=\"./k7-document.svg\" alt=\"Napisz treść, uporządkuj dokument, sprawdź całość.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Marginesy</h3><p><strong>Co to jest:</strong> To odstępy między treścią a krawędziami strony.</p><p><strong>Przykład:</strong> Zostaw wolne miejsce przy brzegach szkolnego opracowania.</p><h3>2. 🔹 Nagłówek i stopka</h3><p><strong>Co to jest:</strong> To obszary u góry i u dołu strony.</p><p><strong>Przykład:</strong> Umieść nazwę opracowania w nagłówku, a numer w stopce.</p><h3>3. 🔹 Automatyczna numeracja</h3><p><strong>Co to jest:</strong> To numery stron wstawiane i aktualizowane przez edytor.</p><p><strong>Przykład:</strong> Po dodaniu strony edytor aktualizuje kolejne numery.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Numery wstawiaj automatycznie. Po zmianach obejrzyj cały dokument.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Nagłówek strony:</strong> Obszar u góry strony dokumentu.</li><li><strong>Stopka:</strong> Obszar u dołu strony dokumentu.</li></ul><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Otwórz dokument zajmujący kilka stron.</li><li>Ustaw czytelne marginesy.</li><li>Dodaj nazwę opracowania w nagłówku i numerację w stopce.</li><li>Obejrzyj każdą stronę przed zapisaniem.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Numer każdej strony trzeba wpisywać ręcznie.",
        "a": "Fałsz. Użyj automatycznej numeracji."
      },
      {
        "q": "Wyzwanie 10 sekund: Jak nazywa się odstęp treści od krawędzi strony?",
        "a": "Margines."
      },
      {
        "q": "Z gwiazdką: Dlaczego automatyczne numery pomagają po dodaniu nowej strony?",
        "a": "Edytor aktualizuje numerację; nie poprawiasz każdego numeru ręcznie."
      }
    ]
  },
  "topic-7-4-4": {
    "summary": "Wasza redakcja: przygotuj e-gazetkę!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Wasza redakcja: przygotuj e-gazetkę!</h2><p><strong>Temat oficjalny:</strong> 4.4 Przygotowanie e-gazetki – zadanie projektowe | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Połączysz teksty, obrazy i tabele w szkolną e-gazetkę. Wykorzystasz umiejętności z poprzednich trzech lekcji.</blockquote><img src=\"./k7-document.svg\" alt=\"Napisz treść, uporządkuj dokument, sprawdź całość.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Plan redakcji</h3><p><strong>Co to jest:</strong> To ustalony układ treści i podział pracy.</p><p><strong>Przykład:</strong> Ustalcie, kto pisze, dobiera ilustracje i sprawdza dokument.</p><h3>2. 🔹 Czytelny dokument</h3><p><strong>Co to jest:</strong> To tekst oraz obiekty rozmieszczone w uporządkowany sposób.</p><p><strong>Przykład:</strong> Zastosuj podobny wygląd tytułów i czytelne marginesy.</p><h3>3. 🔹 Kontrola przed oddaniem</h3><p><strong>Co to jest:</strong> To sprawdzenie treści, układu i numeracji stron.</p><p><strong>Przykład:</strong> Przeczytajcie teksty i obejrzyjcie wszystkie strony gazetki.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Najpierw plan, potem skład, na końcu wspólna kontrola.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Redakcja:</strong> Zespół przygotowujący treści gazetki.</li><li><strong>Korekta:</strong> Wyszukiwanie i poprawianie błędów tekstu.</li></ul><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Ustalcie temat gazetki i podzielcie zadania.</li><li>Połączcie krótkie teksty i dozwolone ilustracje.</li><li>Dodajcie nagłówek, stopkę i automatyczną numerację.</li><li>Sprawdźcie treść i układ, a potem zapiszcie pracę.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Podział zadań pomaga przygotować wspólną gazetkę.",
        "a": "Prawda. Ustalcie również osobę sprawdzającą całość."
      },
      {
        "q": "Wyzwanie 10 sekund: Podaj dwa elementy, które sprawdzisz przed oddaniem.",
        "a": "Na przykład pisownię, czytelność obrazów, marginesy lub numerację."
      },
      {
        "q": "Z gwiazdką: Co zrobisz, gdy obraz zasłania fragment artykułu?",
        "a": "Zmień jego położenie lub rozmiar i ponownie sprawdź tekst."
      }
    ]
  },
  "topic-7-5-1": {
    "summary": "Twój pokaz: zainteresuj widza pomysłem!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Twój pokaz: zainteresuj widza pomysłem!</h2><p><strong>Temat oficjalny:</strong> 5.1 Praca nad prezentacją multimedialną | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Zaplanujesz prezentację z czytelnymi slajdami. Dobierzesz multimedia oraz oszczędnie zastosujesz efekty.</blockquote><img src=\"./k7-media.svg\" alt=\"Zaplanuj kolejność, połącz treść i multimedia, sprawdź odtwarzanie.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Struktura prezentacji</h3><p><strong>Co to jest:</strong> To kolejność slajdów: wstęp, rozwinięcie i podsumowanie.</p><p><strong>Przykład:</strong> Pokaż temat, przedstaw najważniejsze informacje, a potem je podsumuj.</p><h3>2. 🔹 Multimedia</h3><p><strong>Co to jest:</strong> To różne formy przekazu, na przykład obraz i dźwięk.</p><p><strong>Przykład:</strong> Dobierz ilustrację, która pomaga wyjaśnić temat slajdu.</p><h3>3. 🔹 Animacja i przejście</h3><p><strong>Co to jest:</strong> Animacja dotyczy elementu. Przejście dotyczy zmiany slajdów.</p><p><strong>Przykład:</strong> Pojawienie się podpisu to animacja. Zmiana slajdu to przejście.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Slajd pokazuje hasła. Ty wyjaśniasz ich znaczenie.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Pokaz slajdów:</strong> Odtwarzanie prezentacji dla odbiorców.</li><li><strong>Przejście:</strong> Efekt podczas zmiany slajdów.</li></ul><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Zaplanuj wstęp, rozwinięcie oraz podsumowanie.</li><li>Wpisz krótkie hasła i dodaj pasujące multimedia.</li><li>Sprawdź zgodę lub licencję na cudze materiały.</li><li>Uruchom pokaz. Oceń czytelność i działanie efektów.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Animacja i przejście zawsze oznaczają to samo.",
        "a": "Fałsz. Animacja dotyczy elementu; przejście dotyczy slajdów."
      },
      {
        "q": "Wyzwanie 10 sekund: Wymień dwa multimedia poza tekstem.",
        "a": "Na przykład obraz i dźwięk albo obraz i film."
      },
      {
        "q": "Z gwiazdką: Dlaczego warto uruchomić pokaz przed wystąpieniem?",
        "a": "Sprawdzisz kolejność slajdów, czytelność i działanie multimediów."
      }
    ]
  },
  "topic-7-5-2": {
    "summary": "Z ujęć do opowieści: zmontuj film!",
    "pending": false,
    "source": "Na podstawie notatek nauczyciela z działów 4–5 i nazw tematów rozkładu klasy VII. Temat 4.4: autorska synteza umiejętności z lekcji 4.1–4.3.",
    "body": "<h2>🚀 Z ujęć do opowieści: zmontuj film!</h2><p><strong>Temat oficjalny:</strong> 5.2 Podstawowy montaż filmu | <strong>Data:</strong> ....................</p><h2>🎯 TWOJA MISJA NA DZIŚ</h2><blockquote>Połączysz krótkie ujęcia w zrozumiały film. Przytniesz zbędne fragmenty i dopasujesz dźwięk.</blockquote><img src=\"./k7-media.svg\" alt=\"Zaplanuj kolejność, połącz treść i multimedia, sprawdź odtwarzanie.\"><h2>🧠 KLUCZ DO GŁOWY</h2><h3>1. 🔹 Montaż wideo</h3><p><strong>Co to jest:</strong> To wybieranie, przycinanie i łączenie fragmentów filmu.</p><p><strong>Przykład:</strong> Ułóż ujęcia z wycieczki w kolejności wydarzeń.</p><h3>2. 🔹 Ścieżka dźwiękowa</h3><p><strong>Co to jest:</strong> To dźwięk towarzyszący obrazowi w filmie.</p><p><strong>Przykład:</strong> Dopasuj głośność muzyki, aby było słychać wypowiedź.</p><h3>3. 🔹 Zapis filmu</h3><p><strong>Co to jest:</strong> To przygotowanie pliku do odtwarzania poza edytorem.</p><p><strong>Przykład:</strong> Zapisz film, a potem otwórz go w odtwarzaczu.</p><h2>⭐ ZŁOTA ZASADA (PRO-TIP)</h2><blockquote><strong>💡 ZAPAMIĘTAJ:</strong> Przytnij, połącz, odsłuchaj. Sprawdź gotowy plik.</blockquote><h2>📖 MINI-SŁOWNICZEK TRUDNYCH SŁÓW</h2><ul><li><strong>Ujęcie:</strong> Fragment nagrania z kamery.</li><li><strong>MP4:</strong> Popularny format pliku multimedialnego.</li></ul><p><strong>Uwaga:</strong> MP4 jest popularny, ale zgodność zależy od urządzenia i sposobu zapisu. Sprawdź gotowy plik przed pokazem.</p><h2>🛠️ WYPRÓBUJ KROK PO KROKU</h2><ol><li>Wybierz krótkie nagrania, których możesz użyć.</li><li>Ułóż je w kolejności. Przytnij zbędne fragmenty.</li><li>Dodaj dozwolony dźwięk i sprawdź jego głośność.</li><li>Zapisz film i sprawdź odtwarzanie na docelowym urządzeniu.</li></ol><h2>🎮 STREFA AKCJI</h2><p>Sprawdź się w dwie minuty w quizie Fast Check poniżej.</p>",
    "quiz": [
      {
        "q": "Prawda czy fałsz? Montaż pozwala usunąć niepotrzebny fragment nagrania.",
        "a": "Prawda. Możesz przyciąć ujęcie."
      },
      {
        "q": "Wyzwanie 10 sekund: Co poprawisz, gdy muzyka zagłusza wypowiedź?",
        "a": "Zmniejsz głośność muzyki i ponownie odsłuchaj film."
      },
      {
        "q": "Z gwiazdką: Dlaczego przed dodaniem cudzej muzyki sprawdzisz prawa użycia?",
        "a": "Aby upewnić się, że możesz ją wykorzystać i na jakich warunkach."
      }
    ]
  }
};
