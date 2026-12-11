/* Zadania treningowe opracowane na podstawie ośmiu arkuszy przekazanych
 * przez nauczyciela. Numer i strona odsyłają do oryginału. Rozwiązania są
 * opracowaniem dydaktycznym, a punkty treningowe nie są oficjalnym kluczem.
 * Starsza baza i identyfikatory postępów pozostają bez zmian. */
(() => {
  'use strict';
  const stages = {
    rejonowy24: { label: 'Etap rejonowy (I 2024)', file: 'EtapRejonowy2024.pdf' },
    final24: { label: 'Finał wojewódzki (III 2024)', file: 'Final2024Test.pdf' },
    szkolny24: { label: 'Etap szkolny (XI 2024)', file: 'EtapSzkolnyTest2024.pdf' },
    rejonowy24xii: { label: 'Etap rejonowy (XII 2024)', file: 'EtapRejonowy2024XII.pdf' },
    final25: { label: 'Finał wojewódzki (I 2025)', file: 'Final2025Test.pdf' },
    szkolny25: { label: 'Etap szkolny (XI 2025)', file: 'EtapSzkolnyTest2025.pdf' },
    rejonowy26: { label: 'Etap rejonowy (I 2026)', file: 'EtapRejonowy2026.pdf' },
    final26: { label: 'Finał wojewódzki (II 2026)', file: 'Final2026Test.pdf' }
  };
  const tasks = [];
  let stage = '';
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const code = text => `<pre class="code-box">${esc(text)}</pre>`;
  function task(number, page, cat, q, answer, hint, explain, distractors) {
    const item = { id: `ark_${stage}_${number}`, stage, cat, pts: 1, q, hint, explain,
      source: { file: stages[stage].file, number: String(number).replace(/_/g, '.'), page } };
    if (distractors) {
      // Stała kolejność odpowiedzi także po odświeżeniu, różne pozycje rozwiązania.
      const position = [...item.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % (distractors.length + 1);
      item.options = [...distractors];
      item.options.splice(position, 0, answer);
      item.correct = position;
    } else {
      item.accepted = (Array.isArray(answer) ? answer : [answer]).map(String);
      item.placeholder = 'Wpisz odpowiedź…';
    }
    tasks.push(item);
  }

  // ETAP REJONOWY – STYCZEŃ 2024
  stage = 'rejonowy24';
  task('1',2,'app','Który plik jest plikiem dźwiękowym?', 'nagranie.m4a', 'Przyjrzyj się rozszerzeniom. Jedno oznacza kontener używany do nagrań audio.', 'M4A jest rozszerzeniem pliku audio. JPG to obraz, TXT to tekst, a XLSX to skoroszyt.', ['zdjecie.jpg','notatka.txt','budzet.xlsx']);
  task('2',2,'app','Czego dotyczą licencje Creative Commons?', 'Warunków korzystania z utworów objętych prawem autorskim', 'Licencja określa, co wolno zrobić z cudzym utworem.', 'Licencje CC pozwalają autorowi określić warunki udostępniania jego utworu, np. wymóg podania autora. Nie oznaczają rezygnacji ze wszystkich praw.', ['Wyłącznie szyfrowania haseł','Wyłącznie napraw komputerów','Przydzielania adresów IP']);
  task('3',2,'app','Eksportujesz prezentację do zwykłego PDF-u. Co przestanie działać jak w pokazie slajdów?', 'Animowane przejścia między slajdami', 'PDF zachowuje wygląd stron, ale nie działa jak pokaz slajdów.', 'Zwykły PDF zachowuje statyczny układ stron. Animowane przejścia prezentacji nie są odtwarzane.', ['Widoczny tekst','Statyczne ilustracje','Podział na strony']);
  task('5',2,'hw','Które urządzenie służy przede wszystkim do wprowadzania tekstu do terminala?', 'Klawiatura', 'Szukasz urządzenia wejściowego, którym wpiszesz polecenie.', 'Klawiatura przekazuje naciśnięcia klawiszy komputerowi. Monitor wyświetla wynik.', ['Monitor','Głośnik','Drukarka']);
  task('6_a',3,'excel','W A2 jest liczba całkowita. Która formuła zwróci 0 dla parzystej, a 1 dla nieparzystej?', '<code>=MOD(A2;2)</code>', 'Parzysta liczba dzieli się przez 2 bez reszty.', 'MOD zwraca resztę z dzielenia. Przy dzieleniu całkowitej liczby przez 2 wynosi ona 0 albo 1.', ['<code>=SUMA(A2;2)</code>','<code>=A2*2</code>','<code>=A2+2</code>']);
  task('6_b',3,'excel','W B2:B10 są wyłącznie zera i jedynki. Który zestaw formuł poprawnie zlicza jedynki?', 'Wszystkie trzy: SUMA, LICZ.JEŻELI z kryterium 1 i SUMA.JEŻELI z kryterium 1', 'Dodanie samych zer i jedynek daje tyle, ile jest jedynek.', 'Dla tego zakresu zadziałają <code>=SUMA(B2:B10)</code>, <code>=LICZ.JEŻELI(B2:B10;1)</code> i <code>=SUMA.JEŻELI(B2:B10;1)</code>. Ta równoważność zależy od danych: są tu tylko 0 i 1.', ['Tylko SUMA','Tylko ŚREDNIA','Żadna z tych funkcji']);
  task('6_c',3,'excel','Chcesz zaznaczyć punkty o współrzędnych (x, y), np. (2, 5) i (7, 3). Który wykres wybierzesz?', 'Punktowy (XY)', 'Obie osie muszą przedstawiać wartości liczbowe.', 'Wykres punktowy XY umieszcza punkt zgodnie z jego liczbowymi współrzędnymi x i y.', ['Kołowy','Pierścieniowy','Kolumnowy skumulowany']);
  task('7_a',3,'hw','Który zestaw zawiera wyłącznie urządzenia wejściowe?', 'Kamera, mikrofon i tablet graficzny bez ekranu', 'Urządzenie wejściowe przekazuje dane do komputera.', 'Kamera przekazuje obraz, mikrofon dźwięk, a tablet graficzny położenie rysika.', ['Drukarka i głośniki','Monitor i projektor','Głośniki i mikrofon']);
  task('7_b',3,'hw','Które urządzenie jest jednocześnie wejściowe i wyjściowe?', 'Ekran dotykowy', 'Szukasz urządzenia, które wyświetla dane i odbiera reakcję użytkownika.', 'Ekran wyświetla obraz (wyjście), a warstwa dotykowa odczytuje dotyk (wejście).', ['Zwykły głośnik','Sama klawiatura','Sama drukarka']);
  task('8_a',4,'logic','Dywan Sierpińskiego: kwadrat ma bok 9. Dzielisz go na 9 równych kwadratów i usuwasz środkowy. Jakie pole pozostaje?', '72', 'Całość ma pole 9 × 9. Usuwasz jedną dziewiątą.', 'Pole całości: 81. Pole środka: 3 × 3 = 9. Zostaje <strong>81 − 9 = 72</strong>.');
  task('8_b',4,'logic','Po pierwszym kroku dywanu Sierpińskiego zostało pole 72. Z każdego z 8 pozostałych kwadratów ponownie usuwasz środkową dziewiątą część. Jakie pole zostaje?', '64', 'W każdym kroku pozostaje 8/9 poprzedniego pola.', '<strong>72 × 8/9 = 64</strong>. Usunięto osiem małych kwadratów o polu 1.');
  task('9',4,'app','Jak nazywa się objaśnienie umieszczone na dole strony i połączone numerem z fragmentem tekstu?', ['przypis dolny','przypis'], 'To nie stopka: objaśnienie dotyczy konkretnego miejsca w tekście.', '<strong>Przypis dolny</strong> zawiera np. objaśnienie lub źródło. Odsyła do niego numer w tekście.');
  task('10_a',4,'bin','Zapisz liczbę dziesiętną 255 w systemie dwójkowym.', '11111111', '255 jest o 1 mniejsze od 2⁸.', '<strong>255 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1</strong>, więc zapis to 11111111₂.');
  task('10_b',4,'bin','Oblicz <code>99 div 10</code> i zapisz wynik binarnie. <em>div oznacza dzielenie całkowite.</em>', '1001', 'Najpierw pomiń resztę z dzielenia, potem użyj wag 8, 4, 2, 1.', '99 div 10 = 9. Ponieważ 9 = 8 + 1, wynik to <strong>1001₂</strong>.');
  task('10_c',4,'bin','Zapisz cyfrę szesnastkową F za pomocą czterech bitów.', '1111', 'W HEX po 9 są A=10, B=11, …', 'F₁₆ = 15₁₀ = 8 + 4 + 2 + 1 = <strong>1111₂</strong>.');
  task('10_d',4,'bin','Oblicz <code>127 mod 26</code>. Wynik zapisz binarnie.', '10111', 'Znajdź największą wielokrotność 26 nieprzekraczającą 127.', '4 × 26 = 104, więc reszta to 127 − 104 = 23. 23 = 16 + 4 + 2 + 1, czyli <strong>10111₂</strong>.');
  task('11',5,'algo','Algorytm oblicza średnią N liczb. Uzupełnij trzy miejsca oznaczone <code>?</code>:'+code('N = int(input())\nsuma = ?\nfor i in range(N):\n    x = float(input())\n    suma = ?\nwynik = ?\nprint(wynik)'), '<code>0; suma + x; suma / N</code>', 'Na początku niczego jeszcze nie dodano. Średnia to suma podzielona przez liczbę danych.', 'Zaczynamy od 0, dodajemy każde x, a po N liczbach dzielimy sumę przez N. Zakładamy N &gt; 0.', ['<code>1; suma * x; suma / N</code>','<code>0; suma + 1; suma * N</code>','<code>N; x; suma + N</code>']);
  task('14',6,'app','Która czynność pasuje do narzędzia Google Lens?', 'Rozpoznawanie tekstu na zdjęciu', 'Nazwa Lens znaczy „obiektyw”. Narzędzie analizuje obraz.', 'Lens może odczytywać tekst z obrazu i pomagać w wyszukiwaniu informacji o widocznych obiektach.', ['Fizyczny pomiar zapachu','Zwiększanie pojemności RAM','Wymiana procesora']);
  task('15_a',7,'algo','Algorytm zapamiętuje pierwszą dodatnią liczbę. Każdą większą od zapamiętanej wpisuje na jej miejsce. Zero kończy wprowadzanie. Jaki wynik otrzymasz dla: <code>1, 2, 3, 4, 5, 4, 3, 2, 1, 0</code>?', '5', 'Śledź największą dotąd zapamiętaną liczbę. Zero tylko kończy dane.', 'Algorytm wyznacza maksimum. Zapamiętuje kolejno 1, 2, 3, 4, 5. Późniejsze liczby nie są większe, więc wynik to <strong>5</strong>.');
  task('15_b',7,'algo','Algorytm wyznacza maksimum z co najmniej jednej dodatniej liczby. Zero kończy dane i nie bierze udziału w obliczeniu. Czy wynik może wynosić 0?', 'Nie', 'Jakie wartości mogą być zapamiętane jako maksimum?', 'Maksimum zbioru dodatnich liczb jest dodatnie. Zero jest znacznikiem końca, a nie jedną z liczb do porównania.', ['Tak']);
  task('16',7,'hw','Jak nazywa się sieć urządzeń, np. czujników i żarówek, wymieniających dane przez internet?', 'Internet rzeczy (IoT)', 'Chodzi o połączone urządzenia codziennego użytku.', 'Internet rzeczy obejmuje urządzenia, które zbierają lub wymieniają dane, np. inteligentne czujniki.', ['Rzeczywistość wirtualna','Arkusz kalkulacyjny','Formatowanie tekstu']);
  task('18',8,'app','Co pokazuje przycisk ¶ w edytorze tekstu?', 'Znaki niedrukowane, np. końce akapitów', 'Przycisk pomaga zobaczyć strukturę dokumentu.', 'Włączenie ¶ ujawnia m.in. znaki końca akapitu, spacji i tabulatorów. Nie dodaje ich do wydruku.', ['Wyłącznie błędy ortograficzne','Historię przeglądarki','Podgląd drukarki 3D']);
  task('19',8,'hw','Wysyłasz 500 MB przez łącze 100 Mb/s. Ile sekund potrzeba w idealnych warunkach? Przyjmij 1 MB = 8 Mb i brak narzutu transmisji.', ['40','40 s','40 sekund'], 'Bajt to 8 bitów. Ujednolić jednostki trzeba przed dzieleniem.', '500 MB × 8 = 4000 Mb. <strong>4000 ÷ 100 = 40 s</strong>. Rzeczywisty transfer może trwać dłużej.');
  task('20',8,'hw','Pobierasz ten sam plik 500 MB przez łącze 300 Mb/s. Jaki jest idealny czas pobierania?', '13⅓ sekundy', 'Plik ma 4000 megabitów. Podziel przez 300.', '<strong>4000 ÷ 300 = 13⅓ s</strong>, czyli około 13,33 s, bez narzutu transmisji.', ['4 sekundy','40 sekund','150 sekund']);
  task('22',9,'app','Który zestaw zawiera wyłącznie modele opisu koloru?', 'RGB, CMYK, HSV', 'Modele koloru opisują składniki barwy, a nie rozmiar pliku.', 'RGB, CMYK i HSV opisują kolory na różne sposoby. RGB wykorzystuje czerwień, zieleń i błękit.', ['PDF, ZIP, DOCX','CPU, RAM, SSD','HTTP, FTP, TCP']);
  task('23',10,'hw','Oprócz hasła wpisujesz jednorazowy kod z aplikacji uwierzytelniającej. Co daje drugi składnik?', 'Dodatkowe potwierdzenie tożsamości', 'Samo przejęte hasło nie powinno wystarczyć do zalogowania.', 'Uwierzytelnianie dwuskładnikowe łączy np. znane hasło z dostępem do aplikacji generującej kod. Kodów nie udostępniaj innym.', ['Publicznie pokazuje hasło','Wyłącza ochronę konta','Zamienia każdy załącznik w bezpieczny']);

  // FINAŁ – 2024
  stage = 'final24';
  task('1',2,'hw','Jak nazywa się test na stronie, który ma odróżnić człowieka od automatycznego programu?', 'CAPTCHA', 'Czasem prosi o wybranie obrazków lub przepisanie znaków.', 'CAPTCHA ogranicza automatyczne nadużycia. Nie jest programem antywirusowym.', ['Bluetooth','HDMI','Cache']);
  task('2',2,'app','Która organizacja stoi za rozwojem LibreOffice?', 'The Document Foundation', 'Nazwa organizacji nawiązuje do dokumentów.', 'The Document Foundation wspiera projekt LibreOffice, obejmujący m.in. Writer, Calc i Impress.', ['Mozilla Foundation','Microsoft','Apple']);
  task('4_a',3,'app','Do czego służy ikona gwiazdki przy adresie strony w przeglądarce?', 'Dodania strony do zakładek', 'Chcesz łatwo wrócić do adresu innym razem.', 'Zakładka zapisuje odsyłacz do strony. Nie jest kopią całej witryny.', ['Usunięcia wszystkich plików','Wyłączenia monitora','Wysłania hasła']);
  task('4_b',3,'hw','Przy adresie HTTPS widzisz informację o szyfrowanym połączeniu. Co z niej wynika?', 'Połączenie jest szyfrowane; nadal trzeba sprawdzić adres i wiarygodność strony', 'Szyfrowanie chroni transmisję. Czy mówi wszystko o właścicielu strony?', 'HTTPS chroni przesyłane dane. Także oszukańcza witryna może korzystać z HTTPS, więc sama kłódka nie dowodzi uczciwości strony.', ['Strona nigdy nie może oszukiwać','Każdy plik ze strony jest bezpieczny','Hasło można bezpiecznie podać każdej takiej stronie']);
  task('5',3,'bin','Które liczby od 1 do 9 mają tyle samo zer i jedynek w zapisie binarnym bez zer wiodących?', '2 i 9', 'Sprawdź zapisy dwubitowe i czterobitowe.', '<strong>2 = 10₂</strong> i <strong>9 = 1001₂</strong>. Pozostałe liczby od 1 do 9 nie spełniają warunku.', ['1 i 3','4 i 8','3 i 7']);
  task('6_a',3,'hw','Pula adresów urządzeń obejmuje 192.168.0.10–192.168.0.30, oba końce włącznie. Jeden adres zajmuje drukarka. Ile pozostaje dla laptopów?', '20', 'Policz oba końce zakresu, a potem odejmij drukarkę.', '30 − 10 + 1 = 21 adresów. Po odjęciu drukarki zostaje <strong>20</strong> adresów dla laptopów.');
  task('6_b',3,'hw','Którym złączem zwykle zakończony jest przewód Ethernet w szkolnej sieci?', 'RJ-45 (8P8C)', 'To przewód sieciowy, nie przewód obrazu ani słuchawek.', 'W przewodowej sieci Ethernet na skrętce używa się złącza 8P8C, potocznie nazywanego RJ-45.', ['Mini-jack','HDMI','VGA']);
  task('7_a',4,'algo','Rok jest przestępny, gdy dzieli się przez 400 lub dzieli się przez 4, ale nie przez 100. Czy rok 2000 jest przestępny?', 'Tak', 'Sprawdź szczególny warunek dotyczący 400.', '2000 dzieli się przez 400, więc jest przestępny. Ten warunek rozstrzyga mimo podzielności przez 100.', ['Nie']);
  task('7_b',4,'algo','Stosując tę samą regułę: czy rok 2100 jest przestępny?', 'Nie', 'Podzielność przez 4 nie wystarczy, gdy rok dzieli się przez 100.', '2100 dzieli się przez 100, ale nie przez 400. Dlatego <strong>nie jest przestępny</strong>.', ['Tak']);
  task('8_a',5,'hw','Jak nazywamy zasady uprzejmego zachowania w internecie?', ['netykieta','netykietą'], 'Nazwa łączy sieć i etykietę.', '<strong>Netykieta</strong> obejmuje np. szacunek do rozmówców i unikanie spamu.');
  task('8_b',5,'hw','Jak nazywa się dodatkowy zapis plików, który pomaga odzyskać je po utracie oryginałów?', ['kopia zapasowa','backup'], 'Synchronizacja jedynej kopii nie zawsze wystarcza, np. po omyłkowym usunięciu.', '<strong>Kopia zapasowa (backup)</strong> pozwala odzyskać dane. Warto przechowywać ją oddzielnie od oryginału.');
  task('9',5,'app','W Windows chcesz rozpakować archiwum ZIP. Które polecenie wybierzesz?', 'Wyodrębnij wszystkie', 'Rozpakowanie tworzy dostępne osobno pliki z archiwum.', 'Polecenie <strong>Wyodrębnij wszystkie</strong> pozwala wybrać folder i wypakować zawartość ZIP-u.', ['Zmień nazwę na .jpg','Formatuj dysk','Opróżnij Kosz']);
  task('10',5,'logic','Nadajesz 20 uczniom różne kody o tej samej długości. Używasz tylko liter A i B. Jaka jest najmniejsza liczba znaków w kodzie?', '5', 'Dla długości n masz 2ⁿ różnych kodów.', '2⁴ = 16 to za mało. <strong>2⁵ = 32</strong> wystarczy dla 20 uczniów. Potrzeba 5 znaków.');
  task('11',5,'algo','Jaka wartość pozostanie w x po wykonaniu kodu Python?'+code('x = 7\ny = 3\nx %= y'), '1', 'Operator %= zastępuje x resztą z dzielenia przez y.', '7 = 2 × 3 + 1. Instrukcja <code>x %= y</code> znaczy <code>x = x % y</code>, więc x = <strong>1</strong>.');

  // ETAP SZKOLNY – LISTOPAD 2024
  stage = 'szkolny24';
  task('1_a',2,'hw','Udostępniasz dokument wyłącznie wskazanym osobom. Jaki dostęp ogólny ustawisz?', 'Ograniczony', 'Link nie powinien otwierać dokumentu każdemu, kto go otrzyma.', 'Dostęp ograniczony pozwala wskazać konkretne konta. Ustawienie „Każda osoba mająca link” jest szersze.', ['Każda osoba mająca link','Publiczny dla całego internetu','Opublikuj bez ograniczeń']);
  task('1_b',2,'app','Kolega ma dopisywać tekst do wspólnego dokumentu. Jaką rolę mu nadać?', 'Edytor', 'Odczyt i komentowanie nie pozwalają swobodnie zmieniać treści.', '<strong>Edytor</strong> może zmieniać dokument. Przeglądający tylko czyta, a komentujący dodaje komentarze.', ['Przeglądający','Tylko czytelnik','Komentujący']);
  task('2',2,'app','Chcesz uzyskać lustrzane odbicie rysunku lewo–prawo w Paint. Wybierzesz:', 'Przerzuć w poziomie', 'Odbicie lewo–prawo to nie obrót całej kartki.', 'Przerzucenie w poziomie zamienia lewą i prawą stronę obrazu, nie zamienia góry z dołem.', ['Obróć o 90°','Przerzuć w pionie','Powiększ o 200%']);
  task('3',2,'app','Tekst ma znaleźć się dokładnie na środku komórki tabeli: poziomo i pionowo. Co ustawisz?', 'Wyśrodkowanie w obu kierunkach', 'Samo wyśrodkowanie akapitu zmienia tylko położenie poziome.', 'W narzędziach tabeli wybierz wyrównanie do środka komórki w pionie oraz poziomie.', ['Tylko pogrubienie','Tylko wyrównanie do prawej','Tylko zmianę koloru']);
  task('5',3,'app','Który skrót uruchamia pokaz PowerPoint od bieżącego slajdu?', 'Shift + F5', 'F5 bez dodatkowego klawisza rozpoczyna pokaz od pierwszego slajdu.', '<kbd>Shift</kbd> + <kbd>F5</kbd> rozpoczyna pokaz od aktualnie wybranego slajdu.', ['Ctrl + S','Alt + F4','F2']);
  task('6',3,'app','Który znacznik HTML tworzy listę numerowaną?', '<code>&lt;ol&gt;</code>', 'Szukasz listy uporządkowanej. Jej elementy zapisuje się w li.', '<code>&lt;ol&gt;</code> tworzy listę numerowaną, a <code>&lt;ul&gt;</code> punktowaną. Elementy obu list to <code>&lt;li&gt;</code>.', ['<code>&lt;ul&gt;</code>','<code>&lt;h1&gt;</code>','<code>&lt;img&gt;</code>']);
  task('7_a',4,'bin','Zapisz 1100₂ w systemie dziesiętnym.', '12', 'Wagi cyfr od lewej to 8, 4, 2, 1.', 'Jedynki stoją przy 8 i 4. <strong>8 + 4 = 12</strong>.');
  task('7_b',4,'bin','Która liczba jest największa: 1100₂, 10₁₀, 1111₂, 14₁₀?', '1111₂', 'Sprowadź wszystkie liczby do tego samego systemu.', 'Wartości dziesiętne to kolejno 12, 10, 15 i 14. Największa to <strong>15 = 1111₂</strong>.', ['1100₂','10₁₀','14₁₀']);
  task('8',4,'algo','Program ma zebrać 16 liczb. Licznik zaczyna od 0 i zwiększa się po każdym odczycie. Kiedy należy wykonać kolejny odczyt?', '<code>licznik &lt; 16</code>', 'Gdy odczytano już 16 liczb, następny odczyt byłby siedemnastym.', 'Dla licznika 0–15 odczytujemy dane. Po zwiększeniu do 16 kończymy. Warunek <code>&lt;= 16</code> spowodowałby jeden odczyt za dużo.', ['<code>licznik &lt;= 16</code>','<code>licznik &gt; 16</code>','<code>licznik == 0</code>']);
  task('9',4,'app','W Koszu Windows wybierasz Przywróć. Dokąd zwykle trafi plik?', 'Do folderu, z którego został usunięty', 'Przywrócenie odtwarza wcześniejsze położenie.', 'Polecenie Przywróć przywraca plik do pierwotnej lokalizacji, o ile jest dostępna.', ['Zawsze na Pulpit','Zawsze do folderu Muzyka','Wyłącznie do chmury']);
  task('10',5,'app','Jak po polsku zwykle nazywa się format krótkiego filmu „reel” w mediach społecznościowych?', ['rolka'], 'Nazwa kojarzy się z nawiniętą taśmą filmową.', 'To <strong>rolka</strong>. Długość filmów i funkcje aplikacji mogą się zmieniać, dlatego tu ćwiczymy nazwę formatu.');
  task('13',5,'hw','Co może przesyłać połączenie HDMI między komputerem a monitorem z głośnikami?', 'Obraz i dźwięk', 'To cyfrowe połączenie multimedialne.', 'HDMI może przenosić zarówno obraz, jak i dźwięk, gdy obsługują je połączone urządzenia.', ['Wyłącznie obraz','Wyłącznie dźwięk','Wyłącznie ruch myszy']);

  // ETAP REJONOWY – GRUDZIEŃ 2024
  stage = 'rejonowy24xii';
  task('1',2,'app','Czy hiperłącza z prezentacji mogą pozostać klikalne po poprawnym eksporcie do PDF-u?', 'Tak', 'Statyczny wygląd strony nie oznacza, że dokument nie może zawierać linków.', 'PDF może zachować hiperłącza. Nie należy mylić odsyłaczy z animacjami i przejściami slajdów.', ['Nie']);
  task('3',2,'app','Na dole każdej strony mają się powtarzać numer strony i kod ucznia. Gdzie je umieścisz?', 'W stopce', 'Przypis objaśnia fragment tekstu, a tu chodzi o powtarzalny element strony.', '<strong>Stopka</strong> znajduje się u dołu strony. Numer strony można wstawić jako automatyczne pole.', ['W przypisie dolnym','W indeksie górnym','Wyłącznie w tytule dokumentu']);
  task('5',3,'excel','Chcesz uporządkować szkoły: najpierw powiatami, w każdym powiecie gminami, a w każdej gminie nazwami. Jaka kolejność kluczy sortowania będzie poprawna?', 'Powiat → Gmina → Nazwa szkoły', 'Zacznij od największej grupy, a potem przejdź do mniejszych.', 'Najpierw grupujemy według powiatu. Drugi klucz porządkuje gminy wewnątrz powiatu, trzeci nazwy szkół wewnątrz gminy.', ['Nazwa szkoły → Gmina → Powiat','Gmina → Nazwa szkoły → Powiat','Nazwa szkoły → Powiat → Gmina']);
  task('6_a',4,'excel','Nagłówek „Liczba głosów” ma mieścić się w dwóch wierszach tej samej komórki. Która opcja pomoże?', 'Zawijaj tekst', 'Nie musisz tworzyć drugiej komórki.', '<strong>Zawijaj tekst</strong> rozkłada zawartość na wiersze wewnątrz komórki. Wysokość wiersza musi wystarczyć do jej pokazania.', ['Usuń wiersz','Sortuj malejąco','Ukryj kolumnę']);
  task('6_b',4,'excel','Wykres udziałów wygląda jak koło z otworem pośrodku. Jak się nazywa?', 'Pierścieniowy', 'Kształt przypomina pierścień.', '<strong>Wykres pierścieniowy</strong> przedstawia udziały części w całości. Otwór w środku odróżnia go od zwykłego kołowego.', ['Punktowy','Radarowy','Liniowy']);
  task('6_c',4,'excel','W wyborach oddano 26 głosów, a Jasiu dostał 8. Na wykresie widnieje przy nim 31%. Co przedstawia etykieta?', 'Udział procentowy głosów Jasia w całości', 'Porównaj liczbę głosów kandydata z łączną liczbą głosów.', '8 ÷ 26 × 100% ≈ 30,77%, po zaokrągleniu <strong>31%</strong>. To nie liczba głosów, tylko udział.', ['Dokładną liczbę głosów','Numer kandydata','Liczbę nieobecnych']);
  task('7',4,'app','Które pole e-maila pozwala ukryć adresy odbiorców przed innymi adresatami?', ['UDW','BCC'], 'Skrót po polsku oznacza „Ukryte do wiadomości”.', '<strong>UDW (BCC)</strong> ukrywa listę tych odbiorców przed pozostałymi adresatami. Pole DW tego nie robi.');
  task('8_a',5,'bin','Ile jedynek jest w binarnym zapisie wyniku 10²?', '3', 'Najpierw oblicz potęgę w systemie dziesiętnym.', '10² = 100. 100 = 64 + 32 + 4 = 1100100₂, więc są <strong>3 jedynki</strong>.');
  task('8_b',5,'bin','Ile jedynek ma binarny zapis wyniku <code>987 div 65</code>?', '4', '65 × 15 = 975. Reszty nie zamieniaj na część ułamkową.', '987 div 65 = 15. 15 = 1111₂, więc są <strong>4 jedynki</strong>.');
  task('8_c',5,'bin','Ile jedynek ma binarny zapis wyniku <code>432 mod 10</code>?', '1', 'Reszta z dzielenia dodatniej liczby przez 10 to jej ostatnia cyfra.', '432 mod 10 = 2. 2 = 10₂, więc jest <strong>1 jedynka</strong>.');
  task('9_a',5,'hw','Wstaw właściwy znak: <code>200 Mb/s ? 100 MB/s</code>.', '&lt;', '1 bajt to 8 bitów. Wielkość litery B ma znaczenie.', '100 MB/s = 800 Mb/s, dlatego <strong>200 Mb/s &lt; 100 MB/s</strong>.', ['=','&gt;']);
  task('9_b',5,'hw','Wstaw właściwy znak: <code>3 GHz ? 3000 MHz</code>.', '=', 'Przedrostki giga i mega różnią się tu tysiąckrotnie.', '1 GHz = 1000 MHz, więc <strong>3 GHz = 3000 MHz</strong>.', ['&lt;','&gt;']);
  task('9_c',5,'hw','Wstaw właściwy znak: <code>20 cm ? 10 cali</code>. Przyjmij 1 cal = 2,54 cm.', '&lt;', 'Zamień cale na centymetry przed porównaniem.', '10 × 2,54 cm = 25,4 cm. <strong>20 cm &lt; 25,4 cm</strong>.', ['=','&gt;']);
  task('10_a',5,'bin','Masz 100 nieskompresowanych zdjęć 3000 × 4000 pikseli. Każdy piksel zajmuje 3 bajty. Pomijamy nagłówki. Ile GB zajmują wszystkie? Przyjmij 1 GB = 1 000 000 000 B.', ['3,6','3.6','3,6 GB','3.6 GB'], 'Policz piksele jednego zdjęcia, potem bajty, a na końcu 100 zdjęć.', '3000 × 4000 × 3 × 100 = 3 600 000 000 B, czyli <strong>3,6 GB</strong>.');
  task('10_b',5,'bin','Nagranie zajmuje 32 kB na sekundę. Ile MB zajmie 10 minut? Przyjmij 1000 kB = 1 MB.', ['19,2','19.2','19,2 MB','19.2 MB'], '10 minut to 600 sekund. Najpierw pomnóż, potem zamień jednostki.', '600 × 32 kB = 19 200 kB = <strong>19,2 MB</strong>.');
  task('11_a',6,'algo','Duszek Scratch z opuszczonym pisakiem powtarza 5 razy: przesuń o 100 kroków, obróć o 72°. Co rysuje?', 'Pięciokąt foremny', 'Pięć równych odcinków, a suma obrotów wynosi 360°.', '5 × 72° = 360°. Równe odcinki i równe skręty tworzą <strong>pięciokąt foremny</strong>.', ['Kwadrat','Trójkąt','Gwiazdę pięcioramienną']);
  task('11_b',6,'algo','Duszek powtarza 5 razy: przesuń o 100 kroków, obróć o 144°. Pisak jest opuszczony. Co powstaje?', 'Gwiazda pięcioramienna', 'Większy skręt powoduje przecinanie wcześniejszych odcinków.', 'Obrót 144° po każdym z pięciu równych odcinków daje <strong>gwiazdę pięcioramienną</strong>.', ['Pięciokąt foremny','Koło','Kwadrat']);
  task('11_c',6,'algo','Duszek powtarza 5 razy: idź 100, idź −100, obróć 72°. Pisak jest opuszczony. Co się dzieje?', 'Rysuje pięć odcinków wychodzących ze wspólnego punktu', 'Po drugim ruchu duszek jest z powrotem tam, gdzie zaczął dany odcinek.', 'Ruchy 100 i −100 wzajemnie się cofają. Po każdym powrocie następuje obrót, więc powstaje pięć promieni.', ['Rysuje okrąg','Wcale się nie porusza','Rysuje pięciokąt bez wracania do środka']);
  task('12',6,'excel','Kolumny Excela oznaczamy literami A=1, …, Z=26. Numer XFD oblicz jako <code>24×26² + 6×26 + 4</code>. Która to kolumna?', '16384', '26² = 676. Uważaj, aby nie pomylić kolumny z numerem wiersza.', '24 × 676 + 6 × 26 + 4 = 16 224 + 156 + 4 = <strong>16 384</strong>.');
  task('13_a',7,'algo','Program ma dodawać 1/1 + 1/2 + … + 1/N. Co wpiszesz w miejsce znaku zapytania?'+code('suma = 0\nfor i in range(1, ?):\n    suma = suma + 1 / i'), ['N+1','N + 1','1+N','1 + N'], 'Druga granica range nie wchodzi do pętli.', 'Aby ostatnią wartością i było N, wpisz <code>N + 1</code>. Przykład: range(1, 5) daje 1, 2, 3, 4.');
  task('13_b',7,'algo','Dlaczego w Pythonie do sumowania 1/1 + 1/2 + … używamy <code>1 / i</code>, a nie <code>1 // i</code>?', 'Operator / zachowuje wynik ułamkowy', 'Sprawdź różnicę pomiędzy 1/2 i 1//2.', '<code>1 / 2 = 0.5</code>, natomiast <code>1 // 2 = 0</code>. W tej sumie potrzebujemy ułamków.', ['Operator // zawsze dodaje liczby','Operator / porównuje teksty','Oba zapisy zawsze dają to samo']);
  task('14_a',7,'algo','Algorytm Euklidesa: od większej liczby odejmuj mniejszą aż będą równe. Jaki NWD otrzymasz dla 24 i 40?', '8', 'Zapisuj kolejne pary, nie zmieniając obu liczb jednocześnie.', '(24,40) → (24,16) → (8,16) → (8,8). Wynik: <strong>NWD = 8</strong>.');
  task('14_b',7,'algo','Ile odejmowań wykona algorytm Euklidesa dla x=16 i y=16, jeśli kończy od razu po stwierdzeniu równości?', '0', 'Warunek zakończenia jest spełniony już na początku.', 'Liczby od razu są równe. NWD wynosi 16, a liczba odejmowań to <strong>0</strong>.');
  task('15',8,'app','Komórka tabeli HTML ma obejmować trzy kolumny. Jaki atrybut wpiszesz w znaczniku td?', '<code>colspan="3"</code>', '„Column” oznacza kolumnę, a „span” — rozpiętość.', '<code>&lt;td colspan="3"&gt;</code> obejmuje trzy kolumny. <code>rowspan</code> dotyczy wierszy.', ['<code>rowspan="3"</code>','<code>width="3"</code>','<code>title="3"</code>']);
  task('17',9,'bin','Czy binarny zapis dodatniej liczby, bez zer wiodących, może być krótszy od jej zapisu szesnastkowego?', 'Nie', 'Jedna cyfra HEX może zastąpić nawet cztery cyfry binarne.', 'System szesnastkowy zapisuje więcej wartości jedną cyfrą. Zapis BIN może mieć tę samą długość (np. 1) albo być dłuższy.', ['Tak']);
  task('18',9,'logic','Cztery drużyny grają każdy z każdym po jednym meczu. Za wygraną są 3 pkt, remis 1, porażkę 0. A wygrywa wszystkie mecze; B pokonuje C i D; C remisuje z D. Ile punktów ma C?', '1', 'C przegrywa z A i B. Zostaje mecz z D.', 'Dwie porażki dają 0 punktów, a remis z D daje 1. Drużyna C zdobywa <strong>1 punkt</strong>.');

  // FINAŁ – STYCZEŃ 2025
  stage = 'final25';
  task('1_a',2,'algo','Duszek wykonuje poniższy skrypt Scratch. Ile wynosi zmienna długość na końcu?', '300', 'Zmienna rośnie o 20 przy każdym z 15 powtórzeń.', '<strong>15 × 20 = 300</strong>. To długość ostatniego odcinka, nie całej drogi.');
  task('1_b',2,'algo','Ile wynosi łączna droga duszka w tym skrypcie?', '2400', 'Dodaj 20 + 40 + … + 300. Możesz sparować pierwszy wyraz z ostatnim.', '20 × (1 + 2 + … + 15) = 20 × (15 × 16 ÷ 2) = <strong>2400 kroków</strong>. To liczba czterocyfrowa.');
  task('2',2,'hw','Telefon udostępnia internet innym urządzeniom przez swoją sieć Wi-Fi. Jak nazywa się ta funkcja?', 'Hotspot / punkt dostępu', 'Telefon pełni tu rolę punktu, do którego łączą się inne urządzenia.', '<strong>Hotspot</strong> pozwala udostępnić połączenie, np. z sieci komórkowej, innym urządzeniom przez Wi-Fi.', ['Tryb samolotowy','Kosz','Przypis dolny']);
  task('3_a',3,'bin','Wstaw 0 lub 1 tak, aby <code>1?111₂ &lt; 25₁₀</code>.', '0', 'Porównaj dwie możliwe liczby: 10111₂ i 11111₂.', '10111₂ = 23, a 11111₂ = 31. Tylko <strong>0</strong> daje liczbę mniejszą od 25.');
  task('3_b',3,'bin','Wstaw <strong>najmniejszą</strong> cyfrę HEX w miejsce ?, tak aby <code>25₁₀ &lt; 1?₁₆</code>.', 'A', 'Liczba 19₁₆ jest równa 25. Potrzebujesz większej.', '1A₁₆ = 16 + 10 = 26. <strong>A</strong> jest najmniejszą pasującą cyfrą. W oryginale, bez wymogu najmniejszej, pasują także B–F.');
  task('4_a',3,'app','Który format służy do grafiki wektorowej?', 'SVG', 'Grafika wektorowa opisuje figury, a nie wyłącznie siatkę pikseli.', 'SVG opisuje grafikę wektorową. Obraz można skalować bez typowej pikselizacji krawędzi.', ['JPG','BMP','PNG']);
  task('4_b',3,'app','Chcesz zapisać projekt GIMP-a z warstwami do dalszej edycji. Który format wybierzesz?', 'XCF', 'Eksport do płaskiego obrazu może utracić warstwy projektu.', '<strong>XCF</strong> to format projektu GIMP-a, zachowujący m.in. warstwy.', ['MP3','CSV','JPG']);
  task('4_c',3,'app','Który opis pasuje do PNG?', 'Format rastrowy z kompresją bezstratną', 'Kompresja bezstratna pozwala odtworzyć zapisane dane obrazu.', 'PNG jest rastrowy i stosuje kompresję bezstratną. Może również przechowywać przezroczystość.', ['Wyłącznie format dźwięku','Format wykonywalnego programu','Wyłącznie grafika wektorowa']);
  task('5_a',4,'algo','Reguła Collatza: parzystą liczbę dzielimy przez 2, nieparzystą zastępujemy 3n+1. Jaką liczbę otrzymasz bezpośrednio po 3?', '10', 'Trójka jest nieparzysta, więc wybierz właściwą gałąź.', '<strong>3 × 3 + 1 = 10</strong>. Dalsze wartości to 5, 16, 8, 4, 2, 1.');
  task('5_b',4,'algo','Collatz: startujesz od 2²⁰²⁵. Ile przekształceń doprowadzi do 1? Parzyste liczby dzielisz przez 2.', '2025', 'Każde dzielenie przez 2 zmniejsza wykładnik potęgi o 1.', '2²⁰²⁵ → 2²⁰²⁴ → … → 2¹ → 2⁰ = 1. Potrzeba <strong>2025</strong> dzieleń.');
  task('5_c',4,'algo','Który warunek w Pythonie sprawdza, czy C jest parzyste?', '<code>C % 2 == 0</code>', 'Sprawdź resztę z dzielenia, nie iloraz.', '<code>%</code> zwraca resztę, a <code>==</code> porównuje. Reszta 0 oznacza liczbę parzystą.', ['<code>C / 2 == 0</code>','<code>C + 2 == 0</code>','<code>C % 2 == 1</code>']);
  task('6',5,'hw','Praca multimedialna zajmuje około 100 MB. Jak najwygodniej przekazać ją nauczycielowi e-mailem?', 'Wysłać link do plików w chmurze i sprawdzić uprawnienia nauczyciela', 'Duży załącznik może przekroczyć limit poczty.', 'Umieść pliki w uzgodnionej chmurze, udostępnij nauczycielowi i wyślij odsyłacz. Sprawdź, czy może je otworzyć.', ['Wpisać pliki w pole UDW','Zmienić rozszerzenie na TXT','Wysyłać tę samą wiadomość wiele razy']);
  task('7',5,'hw','Która rozdzielczość <strong>nie ma</strong> proporcji 16:9?', '2560 × 1080', 'Skróć stosunek szerokości do wysokości.', '1920:1080, 2560:1440 i 3840:2160 skracają się do 16:9. <strong>2560:1080 = 64:27</strong>.', ['1920 × 1080','2560 × 1440','3840 × 2160']);
  task('8',5,'logic','Uproszczony trening drzewa Pitagorasa: poziom 1 ma jeden kwadrat. Każdy końcowy kwadrat tworzy dwa nowe. Na poziomach 2 i 3 dochodzą 2 i 4 kwadraty. Ile nowych dojdzie na poziomie 4?', '8', 'Liczba nowych kwadratów podwaja się na każdym poziomie.', 'Kolejne liczby nowych kwadratów to 1, 2, 4, <strong>8</strong>. Łącznie po poziomie 4 jest 1+2+4+8 = 15 kwadratów.');

  // ETAP SZKOLNY – LISTOPAD 2025
  stage = 'szkolny25';
  task('1',2,'algo','Która konstrukcja w Pythonie wybiera działanie zależnie od spełnienia warunku?', '<code>if</code>', 'Jej nazwa po angielsku znaczy „jeśli”.', '<code>if</code> sprawdza warunek. Można dodać <code>else</code>, aby wykonać inne polecenia, gdy warunek jest fałszywy.', ['<code>print</code>','<code>input</code>','<code>int</code>']);
  task('2',2,'bin','Data etapu szkolnego to 13 listopada. Jak zapisać dzień i miesiąc binarnie, w kolejności dzień–miesiąc?', '1101–1011', '13 = 8+4+1. Listopad to miesiąc 11.', '13₁₀ = 1101₂, a 11₁₀ = 1011₂. Poprawna para to <strong>1101–1011</strong>.', ['1011–1101','1111–1010','1100–1001']);
  task('4',2,'hw','Jak nazywa się publikowanie przez rodziców informacji i zdjęć dotyczących ich dzieci w internecie?', 'Sharenting', 'Słowo łączy sharing (dzielenie się) i parenting (rodzicielstwo).', '<strong>Sharenting</strong> oznacza udostępnianie przez rodziców treści dotyczących dzieci. Warto chronić ich prywatność i brać pod uwagę ich zdanie.', ['Phishing','Defragmentacja','Routing']);
  task('5',2,'app','Dopasuj skróty w Wordzie: Ctrl+B, Ctrl+I, Ctrl+U.', 'Pogrubienie, kursywa, podkreślenie', 'Litery pochodzą od bold, italic i underline.', '<kbd>Ctrl+B</kbd> — pogrubienie; <kbd>Ctrl+I</kbd> — kursywa; <kbd>Ctrl+U</kbd> — podkreślenie.', ['Podkreślenie, pogrubienie, kursywa','Kopiowanie, wklejanie, wycinanie','Zapis, druk, zamknięcie']);
  task('6',3,'algo','Jaki kierunek w Scratchu oznacza ruch do góry?', ['0','0°','0 stopni'], 'W Scratchu prawo to 90°, a dół to 180°.', 'W Scratchu <strong>0° oznacza górę</strong>, 90° prawo, −90° lewo, 180° dół.');
  task('7',3,'app','Który kod tworzy klikalny odsyłacz?', '<code>&lt;a href="https://example.org"&gt;Otwórz&lt;/a&gt;</code>', 'Adres odsyłacza jest wartością atrybutu href.', 'Znacznik <code>a</code> z <code>href</code> tworzy link. Tekst pomiędzy otwarciem i zamknięciem jest jego etykietą.', ['<code>&lt;p href="https://example.org"&gt;Otwórz&lt;/p&gt;</code>','<code>&lt;a src="https://example.org"&gt;Otwórz&lt;/a&gt;</code>','<code>&lt;img href="https://example.org"&gt;</code>']);
  task('9_a',4,'logic','Kod Morse’a: kropka=0, kreska=1. Korzystaj z tabelki: <code>B=1000, A=01, J=0111, T=1</code>. Zakoduj BAJT, oddzielając litery spacjami.', ['1000 01 0111 1','1000,01,0111,1','1000, 01, 0111, 1'], 'Przepisz kod każdej litery w kolejności słowa. Zachowaj granice liter.', 'B → 1000, A → 01, J → 0111, T → 1. Wynik: <strong>1000 01 0111 1</strong>.');
  task('9_b',4,'logic','Odszyfruj <code>1010 11 1011 101</code>. Tabelka: <code>C=1010, M=11, Y=1011, K=101</code>.', 'CMYK', 'Każda grupa oddzielona spacją oznacza jedną literę.', 'Kolejne grupy to C, M, Y, K. <strong>CMYK</strong> to również nazwa modelu koloru.');
  task('10',4,'hw','Do czego służy klawisz menu kontekstowego na klawiaturze Windows?', 'Otwiera menu podobne do kliknięcia prawym przyciskiem myszy', 'Szukasz poleceń dotyczących wybranego elementu.', 'Klawisz menu wyświetla menu kontekstowe aktywnego elementu. Często można też użyć <kbd>Shift+F10</kbd>.', ['Zawsze wyłącza komputer','Zawsze wpisuje literę M','Uruchamia nagrywanie ekranu']);
  task('11',5,'hw','Jak nazywa się standard łączenia urządzeń na krótki dystans, np. bezprzewodowych słuchawek z telefonem?', 'Bluetooth', 'Nazwa nawiązuje do przydomka Haralda Sinozębego.', '<strong>Bluetooth</strong> służy do bezprzewodowej komunikacji na niewielkich odległościach.', ['HDMI','SATA','VGA']);
  task('12_a',5,'hw','Do którego złącza podłączysz typowy zewnętrzny dysk USB?', 'USB', 'Złącza HDMI i VGA służą głównie do przesyłania obrazu.', '<strong>USB</strong> umożliwia podłączenie zewnętrznego nośnika danych.', ['HDMI','VGA','Mini-jack']);
  task('12_b',5,'app','Który format z zestawu GIF, HEIC, JPG, PDF jest formatem dokumentu, a nie typowym formatem samego obrazu?', 'PDF', 'Dokument może zawierać tekst i wiele obrazów na stronach.', '<strong>PDF</strong> opisuje dokumenty stronowe. Może zawierać obrazy, ale nie jest odpowiednikiem JPG czy GIF.', ['GIF','HEIC','JPG']);
  task('12_c',5,'bin','Jaka jednostka oznaczana dużą literą B jest używana do podawania rozmiaru plików?', ['bajt','bajty','byte'], 'Nie myl dużego B z małym b oznaczającym bit.', '<strong>Bajt (B)</strong> to 8 bitów. Rozmiary plików podaje się też np. w kB, MB lub GB.');
  task('13',5,'excel','Co zwykle pokazuje pole nazwy po lewej stronie paska formuły, gdy wybierzesz pojedynczą, nienazwaną komórkę?', 'Adres aktywnej komórki, np. C7', 'Wartość komórki i jej adres to różne informacje.', 'Pole nazwy pokazuje adres, np. <strong>C7</strong>. Zawartość komórki lub formułę zobaczysz na pasku formuły.', ['Wyłącznie wynik obliczenia','Hasło użytkownika','Nazwę drukarki']);
  task('14_a',6,'algo','Algorytm mnoży 10 wczytanych liczb. Jaką wartość początkową nadać zmiennej iloczyn?', '1', 'Wybierz liczbę, która nie zmienia wyniku mnożenia.', 'Zaczynamy od <strong>1</strong>, bo 1 × x = x. Start od 0 spowodowałby wynik 0 niezależnie od kolejnych liczb.');
  task('14_b',6,'algo','Mnożysz kolejno wszystkie cyfry dziesiętne: 0, 1, 2, …, 9. Jaki otrzymasz wynik?', '0', 'Czy wśród czynników jest zero?', 'Iloczyn zawiera 0. Każda liczba pomnożona przez zero daje <strong>0</strong>.');
  task('15',6,'app','Z czym związane są symbole ™ oraz ® spotykane przy nazwach produktów?', 'Ze znakami towarowymi', 'Nie myl ich z symbolem ©.', '™ wskazuje znak towarowy, a ® znak zarejestrowany. Symbol © odnosi się do prawa autorskiego.', ['Z rozmiarem pamięci RAM','Z temperaturą procesora','Wyłącznie z prawem do kopiowania całej książki']);

  // ETAP REJONOWY – STYCZEŃ 2026
  stage = 'rejonowy26';
  task('1',2,'app','W którym programie przygotujesz korespondencję seryjną, np. wiele zaproszeń z różnymi nazwiskami?', 'W edytorze tekstu, np. Word lub Writer', 'Łączysz wzór dokumentu z danymi adresatów.', 'Word i Writer obsługują korespondencję seryjną. Dane można pobrać np. z tabeli arkusza.', ['Wyłącznie w Paint','Wyłącznie w odtwarzaczu muzyki','W ustawieniach BIOS']);
  task('2',2,'excel','W którym rodzaju programu skorzystasz z tabel przestawnych do podsumowania danych?', 'W arkuszu kalkulacyjnym, np. Excel lub Calc', 'Tabela przestawna grupuje dane i oblicza ich podsumowania.', 'Tabela przestawna w Excelu lub Calcu pozwala np. podsumować sprzedaż według kategorii bez ręcznego dodawania każdej pozycji.', ['W odtwarzaczu audio','Wyłącznie w Notatniku','W menedżerze haseł']);
  task('3',2,'app','Prezentacja zawiera film jako <strong>łącze do osobnego pliku</strong>. Przenosisz ją na szkolny komputer. Co trzeba zrobić?', 'Przenieść też film i zadbać o poprawne łącze', 'Łącze wskazuje plik, ale nie zawiera jego zawartości.', 'Jeśli film jest połączony, sama prezentacja go nie przenosi. Trzeba dostarczyć film i sprawdzić odtwarzanie na drugim komputerze. Sposób wstawiania zależy od programu i ustawień.', ['Wystarczy zmienić kolor slajdu','Plik filmu na pewno jest już w prezentacji','Trzeba usunąć wszystkie slajdy']);
  task('4',2,'app','Piosenka została <strong>osadzona wewnątrz pliku prezentacji</strong>. Co oznacza osadzenie?', 'Dane nagrania są częścią pliku prezentacji', 'Osadzenie różni się od łącza do pliku na dysku.', 'Osadzone nagranie jest zapisane w prezentacji, więc nie wymaga osobnego źródłowego pliku MP3. Warto sprawdzić odtwarzanie w docelowym programie.', ['Prezentacja zawiera tylko ścieżkę do nagrania','Piosenka zostaje automatycznie opublikowana','Nagranie zmienia się w obraz']);
  task('5_a',3,'app','Przeciągasz plik między dwoma zwykłymi folderami na <strong>tym samym lokalnym dysku</strong> Windows, bez klawiszy dodatkowych. Co zwykle się stanie?', 'Plik zostanie przeniesiony', 'Domyślne działanie zależy od tego, czy to ten sam dysk.', 'W obrębie tego samego dysku zwykłe przeciąganie standardowo przenosi plik. Między dyskami domyślnie go kopiuje.', ['Plik zawsze zostanie skopiowany','Plik zostanie skompresowany','Plik zostanie usunięty bezpowrotnie']);
  task('5_b',3,'app','Który klawisz przytrzymasz podczas przeciągania pliku w Windows, aby wymusić kopiowanie?', 'Ctrl', 'Kopiowanie ma zostawić oryginał w starym miejscu.', '<kbd>Ctrl</kbd> podczas przeciągania wymusza kopiowanie. <kbd>Shift</kbd> wymusza przeniesienie.', ['Alt','Shift','Caps Lock']);
  task('6',3,'logic','Numer PESEL ma układ RRMMDDPPPPC. Po cyfrach dnia jest pięć cyfr. Która operacja wydobywa dzień DD z liczbowego zapisu?', '<code>(PESEL div 100000) mod 100</code>', 'Najpierw odetnij pięć cyfr po prawej. Potem zachowaj dwie ostatnie.', '<code>div 100000</code> usuwa PPPPC. <code>mod 100</code> wybiera dwie ostatnie cyfry z RRMMDD. Ćwiczymy na opisie, bez wpisywania prawdziwego PESEL-u.', ['<code>(PESEL mod 100000) div 100</code>','<code>(PESEL mod 100) div 100000</code>','<code>(PESEL div 100) mod 100000</code>']);
  task('7_a',3,'excel','Jak zapisać w polskim Excelu dzielenie całkowite dodatnich wartości A1 i C1?', '<code>=CZ.CAŁK.DZIELENIA(A1;C1)</code>', 'Szukasz funkcji odpowiadającej div, a nie operatora Pythona.', 'Funkcja <code>CZ.CAŁK.DZIELENIA</code> zwraca część całkowitą ilorazu. Dla 17 i 5 otrzymasz 3.', ['<code>=A1//C1</code>','<code>=DIV(A1;C1)</code>','<code>=MOD(A1;C1)</code>']);
  task('7_b',3,'excel','Jaka polska formuła Excela oblicza resztę z dzielenia A1 przez C1?', '<code>=MOD(A1;C1)</code>', 'Odpowiednikiem tej operacji w Pythonie jest %.', '<code>MOD</code> zwraca resztę. Dla A1=17 i C1=5 wynikiem jest 2.', ['<code>=A1%C1</code>','<code>=SUMA(A1;C1)</code>','<code>=A1/C1</code>']);
  const vigenere = '<div class="task-note">Szyfr Vigenère’a: A=0, B=1, …, Z=25. Dodaj numer litery tekstu i klucza, a wynik większy od 25 zmniejsz o 26. Klucz powtarzaj. Przy odszyfrowaniu odejmuj klucz; do wyniku ujemnego dodaj 26.</div>';
  task('8_a',5,'logic','Zaszyfruj <strong>CMYK</strong> kluczem <strong>RGB</strong>. Użyj alfabetu A–Z bez polskich liter.'+vigenere, 'TSZB', 'Rozpisz klucz jako RGBR. Dla pierwszej litery: C=2, R=17.', 'C+R: 2+17=19 → T; M+G: 12+6=18 → S; Y+B: 24+1=25 → Z; K+R: 10+17=27 → 1 → B. Wynik: <strong>TSZB</strong>.');
  task('8_b',5,'logic','Odszyfruj <strong>CICU</strong> kluczem <strong>BIT</strong>.'+vigenere, 'BAJT', 'Powtórz klucz jako BITB. Odejmuj numery liter klucza od szyfrogramu.', 'C−B=1 → B; I−I=0 → A; C−T=−17, po dodaniu 26:9 → J; U−B=19 → T. Odpowiedź: <strong>BAJT</strong>.');
  task('8_c',5,'logic','Tekst <strong>HERZ</strong> zaszyfrowano jako <strong>JECB</strong>. Klucz ma cztery litery. Odtwórz go.'+vigenere, 'CALC', 'Od numeru litery szyfrogramu odejmij numer litery tekstu jawnego.', 'J−H=2 → C; E−E=0 → A; C−R=−15+26=11 → L; B−Z=−24+26=2 → C. Klucz: <strong>CALC</strong>.');
  task('9',6,'app','Jak nazywa się instrukcja lub pytanie, które wpisujesz do systemu generatywnej AI?', ['prompt'], 'To polecenie opisujące oczekiwane zadanie.', '<strong>Prompt</strong> to polecenie dla systemu AI. Może wskazywać cel, dane i oczekiwany format odpowiedzi.');
  task('10_a',6,'hw','Każdy komputer ma osobny kabel do centralnego przełącznika. Jak nazywa się taka topologia?', 'Gwiazda', 'Wszystkie połączenia zbiegają się w jednym urządzeniu.', 'To <strong>topologia gwiazdy</strong>. Komputery łączą się z centralnym przełącznikiem, nie tworzą wspólnej pętli.', ['Pierścień','Magistrala','Spirala']);
  const grid = '<figure class="task-figure"><svg viewBox="0 0 360 250" role="img" aria-label="Siatka 4 na 4: w każdym z szesnastu punktów komputer. Odstęp sąsiednich punktów w pionie i poziomie wynosi 2 metry."><path d="M90 35H270 M90 95H270 M90 155H270 M90 215H270 M90 35V215 M150 35V215 M210 35V215 M270 35V215" fill="none" stroke="#64748b" stroke-width="3"/>'+[0,1,2,3].map(y=>[0,1,2,3].map(x=>`<circle cx="${90+x*60}" cy="${35+y*60}" r="12" fill="#2563eb" stroke="white" stroke-width="2"/>`).join('')).join('')+'<text x="120" y="19" text-anchor="middle" fill="#0f172a" font-size="16">2 m</text><text x="48" y="70" fill="#0f172a" font-size="16">2 m</text></svg><figcaption>Każdy punkt to komputer. Kabel biegnie wzdłuż odcinków siatki.</figcaption></figure>';
  task('10_b',6,'logic','Szesnaście komputerów stoi w siatce 4×4, co 2 m. Switch stoi przy jednym z nich. Każdy komputer ma osobny kabel najkrótszą trasą po siatce; przy switchu przyjmij 0 m. Gdzie umieścić switch, by suma długości była najmniejsza?'+grid, 'W dowolnym z czterech środkowych punktów', 'Porównaj sumę odległości od skrajnej kolumny i od jednej z dwóch środkowych.', 'Dwie środkowe kolumny minimalizują sumę odległości poziomych. Dwa środkowe wiersze minimalizują pionowe. Ich przecięcia dają <strong>cztery równoważne miejsca</strong>.', ['Wyłącznie w lewym górnym rogu','W dowolnym narożniku','W każdym punkcie suma jest identyczna']);
  task('10_c',6,'logic','W tej samej siatce 4×4 z odstępami 2 m switch stoi w środkowym punkcie (drugi wiersz, druga kolumna). Jaka jest łączna minimalna długość osobnych kabli do 16 komputerów? Przy samym switchu licz 0 m.'+grid, ['64','64 m'], 'Odległości do kolumn to 2, 0, 2, 4 m. Ta suma powtarza się w czterech wierszach. Dodaj odległości pionowe.', 'Poziomo: (2+0+2+4) × 4 = 32 m. Pionowo również 32 m. Razem <strong>64 m</strong>. Szpula 50 m nie wystarczy.');
  task('11',6,'bin','Które cyfry HEX, poza 3 i 7, mają zapis binarny kończący się na 11?', 'B i F', 'Wartości kończące się na 11 dają resztę 3 przy dzieleniu przez 4.', '3=0011₂, 7=0111₂, <strong>B=1011₂</strong>, <strong>F=1111₂</strong>. Każda następna jest większa o 4.', ['A i E','8 i C','0 i 4']);
  task('12',7,'hw','Która para może służyć do połączenia komputera z siecią lokalną?', 'Ethernet przez RJ-45 oraz Wi-Fi', 'Jedno połączenie jest przewodowe, drugie radiowe.', 'Ethernet na skrętce i Wi-Fi służą do połączeń sieciowych. Dostęp do internetu zależy jeszcze od konfiguracji sieci.', ['HDMI i VGA','Mini-jack i głośniki','Zasilacz i bateria']);
  const palindromCode = code('def palindrom(x):\n    for i in range(len(x) ? 2):\n        if x[i] ? x[len(x) - i - 1]:\n            return False\n    return ?');
  task('13_a',7,'algo','Python 3: sprawdzasz palindrom. Który zapis pozwoli pętli przejść przez połowę indeksów słowa?'+palindromCode, '<code>range(len(x) // 2)</code>', 'range potrzebuje liczby całkowitej. Operator / w Pythonie 3 zwraca liczbę typu float.', '<code>//</code> wykonuje dzielenie całkowite. Dla długości 5 porównasz pary 0–4 i 1–3. Środkowej litery nie trzeba porównywać. <a href="https://docs.python.org/3/tutorial/introduction.html" target="_blank" rel="noopener">Dokumentacja Pythona</a>.', ['<code>range(len(x) / 2)</code>','<code>range(len(x) % 2)</code>','<code>range(0)</code>']);
  task('13_b',7,'algo','Wstaw operator w warunku funkcji palindromu:'+code('if x[i] ? x[len(x)-i-1]:\n    return False'), '!=', 'Zwracamy False wtedy, gdy porównywane litery do siebie nie pasują.', '<code>!=</code> znaczy „różne”. Jeśli choć jedna para liter jest różna, słowo nie jest palindromem.');
  task('13_c',7,'algo','Porównano wszystkie pary liter i żadna się nie różniła. Co powinna zwrócić funkcja sprawdzająca palindrom?'+palindromCode, 'True', 'Wszystkie wymagane porównania zakończyły się zgodnością.', 'Funkcja zwraca <code>True</code>. Uwaga: ten return umieszczamy <strong>po pętli</strong>, żeby sprawdzić wszystkie pary.', ['False','Zawsze 0','Losową literę']);
  task('14_a',8,'bin','Zamień 45 na zapis dwójkowy bez zer wiodących.', '101101', 'Użyj wag 32, 16, 8, 4, 2, 1.', '45 = 32 + 8 + 4 + 1. Zatem <strong>101101₂</strong>.');
  task('14_b',8,'bin','Które dwucyfrowe liczby dziesiętne mają w zapisie binarnym same jedynki?', '15, 31, 63', 'Liczby z samych jedynek mają postać 2ⁿ−1. Szukaj wartości od 10 do 99.', '2⁴−1=15, 2⁵−1=31, 2⁶−1=63. Kolejna, 127, ma już trzy cyfry dziesiętne.', ['10, 20, 30','16, 32, 64','11, 22, 33']);
  task('15',9,'app','Chcesz, aby obrazek był linkiem otwieranym w nowej karcie. Gdzie umieścisz <code>href</code> oraz <code>target="_blank"</code>?', 'W znaczniku a otaczającym img', 'Obrazek wyświetla img, a nawigację obsługuje a.', 'Przykład: <code>&lt;a href="https://example.org" target="_blank" rel="noopener"&gt;&lt;img src="logo.jpg" alt="Strona szkoły"&gt;&lt;/a&gt;</code>. Wartość <code>_blank</code> zaczyna się od podkreślenia.', ['Oba wyłącznie w img','Oba w zamykającym /a','W dowolnym p, bez znacznika a']);
  task('16',9,'excel','W pierwszym wierszu kolejne komórki mają wartości 1, 2, …, 100. Z1 zawiera 26, AA1 — 27. Jaki adres ma komórka ze 100?', 'CV1', 'Po BZ (78) jest CA (79). Litera C daje trzy pełne grupy po 26.', '100 = 3 × 26 + 22. Trzecia litera to C, a 22. to V. Kolumna <strong>CV</strong>, wiersz 1: <strong>CV1</strong>.');
  task('17',9,'app','Który zestaw zawiera wyłącznie programy do grafiki?', 'GIMP, Inkscape, Paint', 'Odróżnij edytory obrazu od systemów operacyjnych i edytorów kodu.', 'GIMP i Paint służą do grafiki rastrowej, a Inkscape do wektorowej.', ['Windows, Linux, macOS','Notatnik, Notepad++, Visual Studio Code','Excel, Calc, PowerPoint']);
  task('19',10,'hw','Co oznacza skrót FOMO?', 'Lęk przed tym, że ominie nas coś ważnego', 'Rozwinięcie brzmi Fear Of Missing Out.', '<strong>FOMO</strong> to obawa przed pominięciem ważnych wydarzeń lub informacji. Może skłaniać do częstego sprawdzania telefonu.', ['Sposób formatowania tabel','Typ przewodu HDMI','Model procesora']);
  task('20_a',11,'excel','Chcesz automatycznie wyróżniać komórki spełniające regułę, np. wynik większy niż 80. Jakiej funkcji interfejsu użyjesz?', 'Formatowanie warunkowe', 'Wygląd komórki ma zależeć od jej zawartości.', '<strong>Formatowanie warunkowe</strong> stosuje wygląd według reguły. Po zmianie danych wyróżnienie może się zmienić.', ['Scal komórki','Usuń arkusz','Zamroź okienka']);
  task('20_b',11,'excel','Oznaczenia klas to teksty: 7A, 8A, 8B, 6C. Jaki filtr pokaże tylko klasy ósme?', 'Zaczyna się od: 8', 'Wspólna jest pierwsza cyfra, a ostatnia litera może być różna.', 'Filtr tekstowy <strong>„Zaczyna się od 8”</strong> pozostawi 8A i 8B.', ['Kończy się na: A','Zawiera: C','Równa się: 7A']);
  task('21_a',11,'app','W formularzu okrągłe pola należą do jednej grupy radio. Ile odpowiedzi z tej grupy można jednocześnie zaznaczyć?', 'Jedną', 'Porównaj wybór radio z niezależnymi polami checkbox.', 'Pola radio w tej samej grupie pozwalają wybrać <strong>jedną</strong> odpowiedź. Checkboxy mogą pozwolić na wiele.', ['Zawsze wszystkie','Dokładnie trzy','Dowolnie wiele']);
  task('21_b',11,'app','Czy CSS zapisany wewnątrz znacznika style w sekcji head może określać wygląd strony?', 'Tak', 'Head może zawierać informacje i style dokumentu.', 'Arkusz CSS można umieścić w <code>&lt;style&gt;</code> wewnątrz <code>&lt;head&gt;</code> lub dołączyć z osobnego pliku.', ['Nie']);

  // FINAŁ – LUTY 2026
  stage = 'final26';
  task('1',2,'hw','Które metody może obsługiwać Windows Hello na odpowiednio wyposażonym komputerze?', 'PIN, rozpoznawanie twarzy i odcisk palca', 'Dwie z metod wymagają odpowiednich czujników.', 'Windows Hello obsługuje PIN oraz, przy odpowiednim sprzęcie, biometrię: twarz lub odcisk palca.', ['Wyłącznie zwykłe hasło wpisywane do pliku TXT','Wyłącznie numer telefonu','Wyłącznie kod z karty graficznej']);
  task('3',2,'hw','Podczas rozmowy ktoś ignoruje rozmówcę i skupia się na telefonie. Jak nazywa się takie zachowanie?', ['phubbing'], 'Nazwa łączy phone (telefon) i snubbing (lekceważenie).', '<strong>Phubbing</strong> to lekceważenie rozmówcy na rzecz telefonu.');
  task('4_a',3,'bin','Oblicz <code>FE₁₆ div D₁₆</code>. Podaj wynik binarnie.', '10011', 'F=15, E=14, D=13. Najpierw zamień obie liczby na dziesiętne.', 'FE₁₆ = 15×16+14 = 254; D₁₆ = 13. 254 div 13 = 19. <strong>19 = 10011₂</strong>.');
  task('4_b',3,'bin','Oblicz <code>CB₁₆ mod A₁₆</code>. Podaj wynik binarnie.', ['11','0011'], 'C=12, B=11, A=10. Szukasz reszty, nie ilorazu.', 'CB₁₆ = 12×16+11 = 203. 203 mod 10 = 3. <strong>3 = 11₂</strong> (lub 0011 na czterech bitach).');
  task('5_a',3,'algo','Zamieniasz zapis binarny na dziesiętny, czytając bity od prawej. Do wyniku dodajesz wagę tylko dla bitu 1. Jak zaczniesz?', '<code>wynik = 0; waga = 1</code>', 'Nic jeszcze nie dodano. Najbardziej prawy bit ma wagę 2⁰.', 'Suma zaczyna od 0, a prawa pozycja ma wagę 1. Kolejne wagi to 2, 4, 8…', ['<code>wynik = 1; waga = 0</code>','<code>wynik = 0; waga = 0</code>','<code>wynik = 2; waga = 10</code>']);
  task('5_b',3,'algo','Przy zamianie BIN→DEC po obsłużeniu jednego bitu przesuwasz się o jedną pozycję w lewo. Co robisz z wagą?', 'Mnożę ją przez 2', 'Kolejne pozycje binarne mają wartości 1, 2, 4, 8…', 'Każda kolejna pozycja ma dwukrotnie większą wagę. Zapis operacji: <code>waga = 2 * waga</code>.', ['Zawsze ustawiam 0','Mnożę przez 10','Odejmuję 1']);
  task('5_c',3,'bin','Algorytm dodaje wagi jedynek w zapisie 1110₂. Jaki wynik dziesiętny wypisze?', '14', 'Sprawdź pozycje 8, 4, 2, 1.', '1110₂ = 8 + 4 + 2 + 0 = <strong>14</strong>.');
  task('6',4,'app','Który skrót w Wordzie wstawia podział strony?', 'Ctrl + Enter', 'Nie trzeba naciskać Enter wiele razy.', '<kbd>Ctrl+Enter</kbd> wstawia podział strony. Dalszy tekst zaczyna się na następnej stronie.', ['Ctrl + B','Alt + F4','Shift + F5']);
  task('7',4,'excel','W A1 są punkty. Od 90 ma być „Laureat”, od 50 do 89 „Finalista”, poniżej 50 „Uczestnik”. Która formuła jest poprawna?', '<code>=JEŻELI(A1&gt;=90;"Laureat";JEŻELI(A1&gt;=50;"Finalista";"Uczestnik"))</code>', 'Gdy sprawdzasz progi za pomocą ≥, zacznij od najwyższego.', 'Najpierw sprawdzamy 90. Dopiero gdy to fałsz, sprawdzamy 50. Inaczej wynik 95 mógłby otrzymać zbyt niski status.', ['<code>=JEŻELI(A1&gt;=50;"Finalista";JEŻELI(A1&gt;=90;"Laureat";"Uczestnik"))</code>','<code>=JEŻELI(A1&lt;90;"Laureat";"Uczestnik")</code>','<code>=JEŻELI(A1=50;"Laureat";"Finalista")</code>']);
  task('9',5,'app','Czy chmura, np. Dysk Google, służy wyłącznie do pracy na komputerze stacjonarnym?', 'Nie', 'Dostęp do plików może zapewniać przeglądarka lub aplikacja mobilna.', 'Pliki w chmurze można otwierać również na telefonie, korzystając z właściwej aplikacji lub przeglądarki i uprawnień.', ['Tak']);
  task('10',5,'app','Co oznacza składnik A w modelu koloru RGBA?', 'Kanał alfa, czyli stopień krycia / przezroczystości', 'RGB opisuje trzy składowe koloru. A dodaje informację o widoczności.', 'Kanał <strong>alfa</strong> określa krycie. W zapisie CSS rgba wartość alfa 0 to pełna przezroczystość, a 1 — pełne krycie.', ['Adres IP','Wysokość obrazu','Częstotliwość procesora']);
  task('11',5,'hw','Dopasuj jednostki do: przekątnej ekranu, rozdzielczości skanowania, taktowania CPU i szybkości łącza.', 'Cale → dpi → GHz → Mb/s', 'Rozróżnij długość, gęstość punktów, częstotliwość i liczbę bitów na sekundę.', '<strong>Cale</strong> — przekątna; <strong>dpi</strong> — liczba punktów na cal; <strong>GHz</strong> — częstotliwość; <strong>Mb/s</strong> — megabity na sekundę.', ['GHz → cale → dpi → MB','dpi → Mb/s → cale → GHz','Mb/s → GHz → dpi → cale']);

  const arrDown = (x, y) => `<polygon points="${x},${y} ${x-4},${y-7} ${x+4},${y-7}" fill="#334155"/>`;
  const arrRight = (x, y) => `<polygon points="${x},${y} ${x-7},${y-4} ${x-7},${y+4}" fill="#334155"/>`;
  const arrUp = (x, y) => `<polygon points="${x},${y} ${x-4},${y+7} ${x+4},${y+7}" fill="#334155"/>`;
  const svgFont = `font-family="'Segoe UI', Inter, Arial, sans-serif" fill="#0f172a"`;

  const flowRejonowy24_15 = {
    type: 'svg',
    viewBox: '0 0 430 468',
    wide: true,
    ariaLabel: 'Schemat blokowy algorytmu: wczytuje niezerowe liczby dodatnie x, zapamiętuje największą w zmiennej liczba i po wpisaniu 0 wypisuje wynik.',
    caption: 'Schemat blokowy algorytmu wyznaczania maksimum z ciągu zakończonego zerem (Etap rejonowy I 2024, zad. 15).',
    body: [
      `<rect x="150" y="10" width="120" height="36" rx="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="210" y="33" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="210" y1="46" x2="210" y2="62" stroke="#334155" stroke-width="2"/>` + arrDown(210, 62),
      `<polygon points="150,62 282,62 270,100 138,100" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="210" y="86" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Wprowadź x</text>`,
      `<line x1="210" y1="100" x2="210" y2="114" stroke="#334155" stroke-width="2"/>` + arrDown(210, 114),
      `<polygon points="210,114 270,137 210,160 150,137" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="210" y="142" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>x == 0</text>`,
      `<polyline points="270,137 325,137 325,54 210,54" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(210, 62),
      `<text x="282" y="131" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<line x1="210" y1="160" x2="210" y2="176" stroke="#334155" stroke-width="2"/>` + arrDown(210, 176),
      `<text x="195" y="172" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="145" y="176" width="130" height="34" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="210" y="198" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>liczba = x</text>`,
      `<line x1="210" y1="210" x2="210" y2="230" stroke="#334155" stroke-width="2"/>` + arrDown(210, 230),
      `<polygon points="150,230 282,230 270,268 138,268" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="210" y="254" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Wprowadź x</text>`,
      `<line x1="210" y1="268" x2="210" y2="282" stroke="#334155" stroke-width="2"/>` + arrDown(210, 282),
      `<polygon points="210,282 270,305 210,328 150,305" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="210" y="310" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>x == 0</text>`,
      `<polyline points="270,305 345,305 345,346" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(345, 346),
      `<text x="282" y="299" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="285,346 415,346 403,384 273,384" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="345" y="370" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz liczba</text>`,
      `<line x1="345" y1="384" x2="345" y2="404" stroke="#334155" stroke-width="2"/>` + arrDown(345, 404),
      `<rect x="285" y="404" width="120" height="36" rx="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="345" y="427" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`,
      `<polyline points="150,305 120,305 120,334" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(120, 334),
      `<text x="132" y="299" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="120,334 185,357 120,380 55,357" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="120" y="362" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>x &gt; liczba</text>`,
      `<polyline points="185,357 205,357 205,400" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(205, 400),
      `<text x="190" y="351" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<rect x="140" y="400" width="130" height="34" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="205" y="422" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>liczba = x</text>`,
      `<polyline points="205,434 205,454 24,454 24,220 210,220" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(210, 220),
      `<polyline points="55,357 24,357" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<text x="36" y="351" font-size="12" font-weight="700" ${svgFont}>N</text>`
    ].join('')
  };

  const flowFinal24_7 = {
    type: 'svg',
    viewBox: '0 0 490 426',
    wide: true,
    ariaLabel: 'Schemat blokowy sprawdzania roku przestępnego: rok % 4 == 0, rok % 100 == 0 oraz rok % 400 == 0 z blokami Wypisz TAK i Wypisz NIE.',
    caption: 'Schemat blokowy sprawdzania roku przestępnego (Finał 2024, zad. 7; % oznacza resztę z dzielenia mod).',
    body: [
      `<rect x="115" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="175" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="175" y1="44" x2="175" y2="58" stroke="#334155" stroke-width="2"/>` + arrDown(175, 58),
      `<polygon points="118,58 244,58 232,94 106,94" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="175" y="81" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Podaj rok</text>`,
      `<line x1="175" y1="94" x2="175" y2="108" stroke="#334155" stroke-width="2"/>` + arrDown(175, 108),
      `<polygon points="175,108 245,134 175,160 105,134" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="175" y="139" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 4 == 0</text>`,
      `<polyline points="105,134 62,134 62,190" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(62, 190),
      `<text x="80" y="128" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="16,190 118,190 108,226 6,226" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="62" y="213" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz NIE</text>`,
      `<polyline points="245,134 275,134 275,166" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(275, 166),
      `<text x="253" y="128" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="275,166 355,192 275,218 195,192" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="275" y="197" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 100 == 0</text>`,
      `<polyline points="195,192 175,192 175,244" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(175, 244),
      `<text x="180" y="186" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="129,244 231,244 221,280 119,280" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="175" y="267" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz TAK</text>`,
      `<polyline points="355,192 365,192 365,224" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(365, 224),
      `<text x="357" y="186" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="365,224 445,250 365,276 285,250" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="365" y="255" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 400 == 0</text>`,
      `<polyline points="285,250 296,250" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<polyline points="285,250 278,250 278,300" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(278, 300),
      `<text x="276" y="244" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="234,300 332,300 322,336 224,336" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="278" y="323" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz NIE</text>`,
      `<polyline points="445,250 435,250" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<polyline points="445,250 434,250 434,300" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<line x1="445" y1="250" x2="434" y2="250" stroke="#334155" stroke-width="2"/>`,
      `<text x="448" y="244" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="388,300 486,300 476,336 378,336" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="434" y="323" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz TAK</text>`,
      `<polyline points="62,226 62,360 434,360 434,336" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<line x1="175" y1="280" x2="175" y2="360" stroke="#334155" stroke-width="2"/>`,
      `<line x1="278" y1="336" x2="278" y2="360" stroke="#334155" stroke-width="2"/>`,
      `<line x1="220" y1="360" x2="220" y2="380" stroke="#334155" stroke-width="2"/>` + arrDown(220, 380),
      `<rect x="160" y="380" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="220" y="402" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`
    ].join('')
  };
  // Poprawka prostego prowadzenia gałęzi T w flowFinal24_7 (bez podwójnej linii):
  flowFinal24_7.body = [
    `<rect x="115" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
    `<text x="175" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
    `<line x1="175" y1="44" x2="175" y2="58" stroke="#334155" stroke-width="2"/>` + arrDown(175, 58),
    `<polygon points="118,58 244,58 232,94 106,94" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
    `<text x="175" y="81" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Podaj rok</text>`,
    `<line x1="175" y1="94" x2="175" y2="108" stroke="#334155" stroke-width="2"/>` + arrDown(175, 108),
    `<polygon points="175,108 245,134 175,160 105,134" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
    `<text x="175" y="139" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 4 == 0</text>`,
    `<polyline points="105,134 62,134 62,190" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(62, 190),
    `<text x="80" y="128" font-size="12" font-weight="700" ${svgFont}>N</text>`,
    `<polygon points="16,190 118,190 108,226 6,226" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
    `<text x="62" y="213" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz NIE</text>`,
    `<polyline points="245,134 275,134 275,166" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(275, 166),
    `<text x="253" y="128" font-size="12" font-weight="700" ${svgFont}>T</text>`,
    `<polygon points="275,166 355,192 275,218 195,192" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
    `<text x="275" y="197" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 100 == 0</text>`,
    `<polyline points="195,192 175,192 175,244" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(175, 244),
    `<text x="180" y="186" font-size="12" font-weight="700" ${svgFont}>N</text>`,
    `<polygon points="129,244 231,244 221,280 119,280" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
    `<text x="175" y="267" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz TAK</text>`,
    `<polyline points="355,192 365,192 365,224" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(365, 224),
    `<text x="357" y="186" font-size="12" font-weight="700" ${svgFont}>T</text>`,
    `<polygon points="365,224 445,250 365,276 285,250" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
    `<text x="365" y="255" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>rok % 400 == 0</text>`,
    `<polyline points="285,250 278,250 278,300" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(278, 300),
    `<text x="275" y="244" font-size="12" font-weight="700" ${svgFont}>N</text>`,
    `<polygon points="234,300 332,300 322,336 224,336" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
    `<text x="278" y="323" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz NIE</text>`,
    `<polyline points="445,250 455,250 455,300" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(455, 300),
    `<text x="448" y="244" font-size="12" font-weight="700" ${svgFont}>T</text>`,
    `<polygon points="400,300 486,300 476,336 390,336" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
    `<text x="438" y="323" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz TAK</text>`,
    `<polyline points="62,226 62,360 438,360 438,336" fill="none" stroke="#334155" stroke-width="2"/>`,
    `<line x1="175" y1="280" x2="175" y2="360" stroke="#334155" stroke-width="2"/>`,
    `<line x1="278" y1="336" x2="278" y2="360" stroke="#334155" stroke-width="2"/>`,
    `<line x1="220" y1="360" x2="220" y2="380" stroke="#334155" stroke-width="2"/>` + arrDown(220, 380),
    `<rect x="160" y="380" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
    `<text x="220" y="402" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`
  ].join('');

  const flowSzkolny25_14 = {
    type: 'svg',
    viewBox: '0 0 430 432',
    wide: true,
    ariaLabel: 'Schemat blokowy algorytmu mnożenia dziesięciu liczb: licznik = 0, iloczyn = kropki, pętla wczytująca liczbę i warunek licznik równy kropki.',
    caption: 'Schemat blokowy algorytmu mnożenia 10 liczb z maskowanymi polami (Etap szkolny XI 2025, zad. 14).',
    body: [
      `<rect x="145" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="205" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="205" y1="44" x2="205" y2="60" stroke="#334155" stroke-width="2"/>` + arrDown(205, 60),
      `<rect x="120" y="60" width="170" height="46" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="205" y="80" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>licznik = 0</text>`,
      `<text x="205" y="98" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>iloczyn = .....</text>`,
      `<line x1="205" y1="106" x2="205" y2="128" stroke="#334155" stroke-width="2"/>` + arrDown(205, 128),
      `<polygon points="124,128 298,128 286,166 112,166" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="205" y="152" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Wprowadź: liczba</text>`,
      `<line x1="205" y1="166" x2="205" y2="184" stroke="#334155" stroke-width="2"/>` + arrDown(205, 184),
      `<rect x="98" y="184" width="214" height="46" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="205" y="204" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>iloczyn = iloczyn * liczba</text>`,
      `<text x="205" y="222" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>licznik = licznik + 1</text>`,
      `<line x1="205" y1="230" x2="205" y2="246" stroke="#334155" stroke-width="2"/>` + arrDown(205, 246),
      `<polygon points="205,246 285,274 205,302 125,274" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="205" y="279" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>licznik == .....</text>`,
      `<polyline points="125,274 42,274 42,116 205,116" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(205, 116),
      `<text x="72" y="268" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polyline points="285,274 340,274 340,322" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(340, 322),
      `<text x="302" y="268" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="276,322 416,322 404,360 264,360" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="340" y="346" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz: iloczyn</text>`,
      `<line x1="340" y1="360" x2="340" y2="380" stroke="#334155" stroke-width="2"/>` + arrDown(340, 380),
      `<rect x="280" y="380" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="340" y="402" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`
    ].join('')
  };

  const flowRejonowy26_14 = {
    type: 'svg',
    viewBox: '0 0 490 448',
    wide: true,
    ariaLabel: 'Schemat blokowy zamiany liczby dodatniej L na zapis binarny w tekście T przez dopisywanie reszt L mod 2 z lewej strony i dzielenie L = L div 2.',
    caption: 'Schemat blokowy algorytmu tworzącego napis T z kolejnych reszt z dzielenia L przez 2 (Etap rejonowy I 2026, zad. 14).',
    body: [
      `<rect x="200" y="10" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="260" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="260" y1="44" x2="260" y2="58" stroke="#334155" stroke-width="2"/>` + arrDown(260, 58),
      `<polygon points="196,58 336,58 324,94 184,94" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="260" y="81" text-anchor="middle" font-size="14" font-weight="600" ${svgFont}>Podaj liczbę L</text>`,
      `<line x1="260" y1="94" x2="260" y2="110" stroke="#334155" stroke-width="2"/>` + arrDown(260, 110),
      `<rect x="172" y="110" width="176" height="40" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="260" y="128" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Niech tekst T</text>`,
      `<text x="260" y="144" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>będzie pusty.</text>`,
      `<line x1="260" y1="150" x2="260" y2="174" stroke="#334155" stroke-width="2"/>` + arrDown(260, 174),
      `<polygon points="260,174 320,198 260,222 200,198" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="260" y="203" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>L &gt; 0</text>`,
      `<polyline points="320,198 410,198 410,248" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(410, 248),
      `<text x="344" y="192" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="348,248 482,248 470,286 336,286" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="410" y="272" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz tekst T</text>`,
      `<line x1="410" y1="286" x2="410" y2="306" stroke="#334155" stroke-width="2"/>` + arrDown(410, 306),
      `<rect x="350" y="306" width="120" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="410" y="328" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`,
      `<polyline points="200,198 182,198 182,228" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(182, 228),
      `<text x="184" y="192" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="182,228 256,254 182,280 108,254" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="182" y="259" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>L mod 2 == 0</text>`,
      `<polyline points="108,254 98,254 98,302" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(98, 302),
      `<text x="95" y="248" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<rect x="26" y="302" width="144" height="48" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="98" y="322" text-anchor="middle" font-size="12" font-weight="600" ${svgFont}>Dodaj cyfrę 0 z lewej</text>`,
      `<text x="98" y="339" text-anchor="middle" font-size="12" font-weight="600" ${svgFont}>strony do tekstu T.</text>`,
      `<polyline points="256,254 266,254 266,302" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(266, 302),
      `<text x="260" y="248" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="194" y="302" width="144" height="48" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="266" y="322" text-anchor="middle" font-size="12" font-weight="600" ${svgFont}>Dodaj cyfrę 1 z lewej</text>`,
      `<text x="266" y="339" text-anchor="middle" font-size="12" font-weight="600" ${svgFont}>strony do tekstu T.</text>`,
      `<polyline points="98,350 98,366 266,366 266,350" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<line x1="182" y1="366" x2="182" y2="384" stroke="#334155" stroke-width="2"/>` + arrDown(182, 384),
      `<rect x="122" y="384" width="120" height="36" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="182" y="407" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>L = L div 2</text>`,
      `<polyline points="122,402 12,402 12,162 260,162" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(260, 162)
    ].join('')
  };

  const flowFinal26_5 = (maskWeight) => ({
    type: 'svg',
    viewBox: '0 0 490 388',
    wide: true,
    ariaLabel: `Schemat blokowy algorytmu zamiany liczby binarnej na dziesiętną z polami I, II, III, IV${maskWeight ? ' oraz zamaskowaną aktualizacją wagi x' : ' oraz blokiem x = 2 * x'}.`,
    caption: maskWeight
      ? 'Schemat blokowy zamiany zapisu binarnego na dziesiętny (Finał 2026, zad. 5; zmienna x oznacza wagę kolejnej pozycji binarnej).'
      : 'Schemat blokowy zamiany zapisu binarnego na dziesiętny z blokami I–IV (Finał 2026, zad. 5).',
    body: [
      `<rect x="265" y="10" width="110" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="320" y="32" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>START</text>`,
      `<line x1="320" y1="44" x2="320" y2="58" stroke="#334155" stroke-width="2"/>` + arrDown(320, 58),
      `<polygon points="260,58 392,58 380,94 248,94" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="320" y="81" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Podaj liczbę</text>`,
      `<line x1="320" y1="94" x2="320" y2="110" stroke="#334155" stroke-width="2"/>` + arrDown(320, 110),
      `<rect x="255" y="110" width="130" height="44" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="320" y="129" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>wynik = .....</text>`,
      `<text x="320" y="146" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>x = .....</text>`,
      `<line x1="320" y1="154" x2="320" y2="180" stroke="#334155" stroke-width="2"/>` + arrDown(320, 180),
      `<polygon points="320,180 374,210 320,240 266,210" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="320" y="216" text-anchor="middle" font-size="16" font-weight="700" ${svgFont}>II</text>`,
      `<polyline points="374,210 422,210 422,256" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(422, 256),
      `<text x="386" y="204" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<polygon points="366,256 482,256 470,294 354,294" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>`,
      `<text x="418" y="280" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>Wypisz wynik</text>`,
      `<line x1="418" y1="294" x2="418" y2="318" stroke="#334155" stroke-width="2"/>` + arrDown(418, 318),
      `<rect x="363" y="318" width="110" height="34" rx="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>`,
      `<text x="418" y="340" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>STOP</text>`,
      `<polyline points="266,210 215,210 215,244" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(215, 244),
      `<text x="238" y="204" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polygon points="215,244 269,274 215,304 161,274" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>`,
      `<text x="215" y="280" text-anchor="middle" font-size="16" font-weight="700" ${svgFont}>III</text>`,
      `<polyline points="269,274 298,274 298,320" fill="none" stroke="#334155" stroke-width="2"/>` + arrDown(298, 320),
      `<text x="278" y="268" font-size="12" font-weight="700" ${svgFont}>N</text>`,
      `<rect x="248" y="320" width="100" height="36" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="298" y="344" text-anchor="middle" font-size="16" font-weight="700" ${svgFont}>IV</text>`,
      `<polyline points="161,274 82,274 82,250" fill="none" stroke="#334155" stroke-width="2"/>` + arrUp(82, 250),
      `<text x="128" y="268" font-size="12" font-weight="700" ${svgFont}>T</text>`,
      `<polyline points="248,338 82,338 82,274" fill="none" stroke="#334155" stroke-width="2"/>`,
      `<rect x="22" y="218" width="120" height="32" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="82" y="239" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>${maskWeight ? 'x = .....' : 'x = 2 * x'}</text>`,
      `<line x1="82" y1="218" x2="82" y2="202" stroke="#334155" stroke-width="2"/>` + arrUp(82, 202),
      `<rect x="22" y="166" width="120" height="36" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>`,
      `<text x="82" y="190" text-anchor="middle" font-size="16" font-weight="700" ${svgFont}>I</text>`,
      `<polyline points="142,184 220,184 220,166 320,166" fill="none" stroke="#334155" stroke-width="2"/>` + arrRight(320, 166)
    ].join('')
  });

  const scratchRej24xii_11 = (blocks, ariaLabel, caption) => ({
    type: 'scratch',
    ariaLabel,
    caption,
    blocks
  });

  const final25Visual = {
    type: 'group',
    caption: 'Skrypt w języku Scratch oraz kształt spiralnej gwiazdy (Finał 2025, zad. 1; bez podanych długości odcinków).',
    items: [
      {
        type: 'scratch',
        ariaLabel: 'Skrypt Scratch: po kliknięciu zielonej flagi idź do x 0 y 0, wyczyść wszystko, przyłóż pisak, ustaw długość na 0, powtórz 15 razy zmień długość o 20, przesuń o długość kroków i obróć w prawo o 144 stopnie, na końcu zatrzymaj wszystko.',
        caption: 'Skrypt Scratch dla 15 powtórzeń.',
        blocks: [
          { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
          { kind: 'stack', cat: 'motion', text: 'Idź do x: [0] y: [0]' },
          { kind: 'stack', cat: 'pen', text: 'wyczyść wszystko' },
          { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
          { kind: 'stack', cat: 'variables', text: 'ustaw [długość ▾] na [0]' },
          { kind: 'c-start', cat: 'control', text: 'powtórz [15] razy' },
          { kind: 'stack', cat: 'variables', text: 'zmień [długość ▾] o [20]' },
          { kind: 'stack', cat: 'motion', text: 'przesuń o [długość] kroków' },
          { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [144] stopni' },
          { kind: 'c-end', cat: 'control' },
          { kind: 'cap', cat: 'control', text: 'zatrzymaj [wszystko ▾]' }
        ]
      },
      {
        type: 'svg',
        viewBox: '0 0 240 240',
        ariaLabel: 'Spiralna pięcioramienna gwiazda o rosnących ramionach narysowana przez duszka Scratch.',
        caption: 'Kształt rysowanej spiralnej gwiazdy.',
        body: [
          `<polyline points="113.2,118.8 117.4,105.9 125.8,131.7 92.9,107.8 147.1,107.8 92.2,147.7 117.4,70.3 146.8,160.6 58.9,96.8 181.1,96.8 71.3,176.6 117.4,34.6 167.7,189.5 25.0,85.8 215.0,85.8 50.3,205.4" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`,
          `<circle cx="113.2" cy="118.8" r="4" fill="#c2410c"/>`
        ].join('')
      }
    ]
  };

  const rej24Venn = {
    type: 'svg',
    viewBox: '0 0 420 205',
    ariaLabel: 'Diagram Venna: dwa zachodzące na siebie zbiory Urządzenia wejściowe (input) oraz Urządzenia wyjściowe (output) ze wspólną częścią pośrodku.',
    caption: 'Diagram Venna ilustrujący podział na urządzenia wejściowe, wyjściowe oraz wejściowo-wyjściowe (Etap rejonowy I 2024, zad. 7).',
    body: [
      `<ellipse cx="145" cy="90" rx="120" ry="68" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="2.5"/>`,
      `<ellipse cx="275" cy="90" rx="120" ry="68" fill="rgba(180,83,9,0.10)" stroke="#b45309" stroke-width="2.5"/>`,
      `<text x="95" y="86" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Tylko</text>`,
      `<text x="95" y="103" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>wejście</text>`,
      `<text x="210" y="86" text-anchor="middle" font-size="12" font-weight="700" ${svgFont}>Wejście</text>`,
      `<text x="210" y="102" text-anchor="middle" font-size="12" font-weight="700" ${svgFont}>i wyjście</text>`,
      `<text x="325" y="86" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Tylko</text>`,
      `<text x="325" y="103" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>wyjście</text>`,
      `<text x="145" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8" font-family="'Segoe UI', Inter, Arial, sans-serif">Urządzenia wejściowe (input)</text>`,
      `<text x="285" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309" font-family="'Segoe UI', Inter, Arial, sans-serif">Urządzenia wyjściowe (output)</text>`
    ].join('')
  };

  const rej24Sierpinski = (showP1) => ({
    type: 'svg',
    viewBox: '0 0 460 175',
    wide: true,
    ariaLabel: showP1
      ? 'Dywan Sierpińskiego: krok zerowy to czarny kwadrat o boku a=9 (pole P0=81), krok pierwszy ma wycięty środkowy kwadrat (P1=72), krok drugi jest pustym polem do uzupełnienia.'
      : 'Dywan Sierpińskiego: krok zerowy to czarny kwadrat o boku a=9 (pole P0=81), krok pierwszy ma wycięty środkowy kwadrat (P1=?), krok drugi jest pustym polem.',
    caption: showP1
      ? 'Dywan Sierpińskiego dla boku a = 9: krok zerowy (P₀ = 81), krok pierwszy (P₁ = 72) i krok drugi (P₂ = ?).'
      : 'Dywan Sierpińskiego dla boku a = 9: krok zerowy (P₀ = 81), krok pierwszy (P₁ = ?) i krok drugi.',
    body: [
      `<text x="30" y="75" text-anchor="middle" font-size="14" font-weight="700" ${svgFont}>a=9</text>`,
      `<rect x="52" y="24" width="90" height="90" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>`,
      `<text x="97" y="138" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Krok zerowy</text>`,
      `<text x="97" y="156" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>P₀ = 81</text>`,
      `<rect x="190" y="24" width="90" height="90" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>`,
      `<rect x="220" y="54" width="30" height="30" fill="#ffffff"/>`,
      `<text x="235" y="138" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Krok pierwszy</text>`,
      `<text x="235" y="156" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>${showP1 ? 'P₁ = 72' : 'P₁ = ?'}</text>`,
      `<rect x="330" y="24" width="90" height="90" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>`,
      `<text x="375" y="77" text-anchor="middle" font-size="22" font-weight="700" ${svgFont}>?</text>`,
      `<text x="375" y="138" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Krok drugi</text>`,
      `<text x="375" y="156" text-anchor="middle" font-size="13" font-weight="600" ${svgFont}>P₂ = ?</text>`
    ].join('')
  });

  const crosswordCells = [
    [2,0],[2,1],[3,1],[4,1],[5,1],[2,2],[5,2],[2,3],[5,3],
    [0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[2,5]
  ].map(([c, r]) => `<rect x="${16 + c * 28}" y="${16 + r * 28}" width="28" height="28" fill="#f8fafc" stroke="#334155" stroke-width="2"/>`).join('');

  const rej24Crossword = {
    type: 'svg',
    viewBox: '0 0 430 202',
    wide: true,
    ariaLabel: 'Siatka krzyżówki binarnej z arkusza: dwa słowa poziome (4-bitowe i 8-bitowe) oraz dwa pionowe (6-bitowe i 4-bitowe).',
    caption: 'Siatka krzyżówki binarnej z arkusza (Etap rejonowy I 2024, zad. 10 — kontekst układu; w zad. 10.d użyto działania 127 mod 26).',
    body: [
      crosswordCells,
      `<text x="262" y="42" font-size="13" font-weight="700" ${svgFont}>Poziomo:</text>`,
      `<text x="262" y="62" font-size="12" ${svgFont}>• wiersz górny: 4 bity (99 div 10)</text>`,
      `<text x="262" y="80" font-size="12" ${svgFont}>• wiersz dolny: 8 bitów (255)</text>`,
      `<text x="262" y="112" font-size="13" font-weight="700" ${svgFont}>Pionowo:</text>`,
      `<text x="262" y="132" font-size="12" ${svgFont}>• prawa kolumna: 4 bity (F₁₆)</text>`,
      `<text x="262" y="150" font-size="12" ${svgFont}>• lewa kolumna: układ 6 pól</text>`
    ].join('')
  };

  const rej26_20Tabela = {
    type: 'image',
    src: 'img/rej26-20-tabela.png',
    width: 680,
    height: 588,
    alt: 'Tabela MS Excel A1:B9 z kolumnami Kod ucznia i Wynik, w której wyniki 80%, 90% oraz 100% zostały automatycznie wyróżnione na zielono.',
    caption: 'Tabela wyników uczniów w MS Excel (Etap rejonowy I 2026, zad. 20).'
  };

  const rej24xii_6Visual = {
    type: 'image',
    src: 'img/rej24xii-6-wybory.png',
    width: 860,
    height: 526,
    alt: 'Zrzut ekranu z programu MS Excel: wstążka Wyrównanie, tabela wyników wyborów A1:B6 (Jasiu 8, Małgosia 7, Adam 6, Ewa 5, Łącznie 26) oraz wykres udziałów z etykietą 31% przy Jasiu.',
    caption: 'Arkusz wyborów klasowych ze wstążką i wykresem (Etap rejonowy XII 2024, zad. 6).'
  };

  const VISUALS = {
    ark_rejonowy24_2: {
      type: 'image',
      src: 'img/rej24-2-cc.png',
      width: 600,
      height: 245,
      alt: 'Plakietka licencji Creative Commons z symbolami CC, BY, NC oraz SA.',
      caption: 'Grafika licencji Creative Commons z arkusza (Etap rejonowy I 2024, zad. 2).'
    },
    ark_rejonowy24_6_a: {
      type: 'excel',
      cols: ['A', 'B'],
      rows: [
        { n: 1, cells: ['x', 'y'], header: true },
        { n: 2, cells: ['1', '1'] },
        { n: 3, cells: ['2', '0'] },
        { n: 4, cells: ['3', '1'] },
        { n: 5, cells: ['4', '0'] },
        { n: 6, cells: ['5', '1'] }
      ],
      activeCell: 'B2',
      caption: 'Fragment arkusza MS Excel (Etap rejonowy I 2024, zad. 6): dla liczb x w A2:A6 kolumna B zawiera 1 dla nieparzystych i 0 dla parzystych.'
    },
    ark_rejonowy24_6_b: {
      type: 'excel',
      cols: ['A', 'B'],
      rows: [
        { n: 1, cells: ['x', 'y'], header: true },
        { n: 2, cells: ['1', '1'] },
        { n: 3, cells: ['2', '0'] },
        { n: 4, cells: ['3', '1'] },
        { n: 5, cells: ['4', '0'] },
        { n: 6, cells: ['5', '1'] },
        { n: 7, cells: ['6', '0'] },
        { n: 8, cells: ['7', '1'] },
        { n: 9, cells: ['8', '0'] },
        { n: 10, cells: ['9', '1'] }
      ],
      caption: 'Przykładowa tabela w MS Excel z zakresem B2:B10 zawierającym wyłącznie zera i jedynki.'
    },
    ark_rejonowy24_6_c: {
      type: 'image',
      src: 'img/rej24-6-wykres-xy.png',
      width: 760,
      height: 301,
      alt: 'Wykres z arkusza konkursowego pokazujący zależność dwóch serii liczbowych.',
      caption: 'Przykładowy wykres z arkusza konkursowego (Etap Rejonowy 2024, zad. 6) — porównaj układ punktów i osi.'
    },
    ark_rejonowy24_7_a: rej24Venn,
    ark_rejonowy24_7_b: rej24Venn,
    ark_rejonowy24_8_a: rej24Sierpinski(false),
    ark_rejonowy24_8_b: rej24Sierpinski(true),
    ark_rejonowy24_10_a: rej24Crossword,
    ark_rejonowy24_10_b: rej24Crossword,
    ark_rejonowy24_10_c: rej24Crossword,
    ark_rejonowy24_10_d: rej24Crossword,
    ark_rejonowy24_15_a: flowRejonowy24_15,
    ark_rejonowy24_15_b: flowRejonowy24_15,
    ark_rejonowy24_18: {
      type: 'image',
      src: 'img/rej24-18-paski-word-writer.png',
      width: 900,
      height: 659,
      alt: 'Dwa zrzuty pasków narzędzi edytorów tekstu: Microsoft Word oraz LibreOffice Writer z przyciskiem ¶.',
      caption: 'Paski narzędzi programów Microsoft Word i LibreOffice Writer (Etap rejonowy I 2024, zad. 18).'
    },
    ark_final24_4_a: {
      type: 'image',
      src: 'img/fin24-4-firefox.png',
      width: 900,
      height: 188,
      alt: 'Pasek adresu przeglądarki Firefox z numerowanymi elementami od 1 do 4.',
      caption: 'Pasek adresu przeglądarki Firefox (Finał 2024, zad. 4).'
    },
    ark_final24_4_b: {
      type: 'image',
      src: 'img/fin24-4-firefox.png',
      width: 900,
      height: 188,
      alt: 'Pasek adresu przeglądarki Firefox z numerowanymi elementami od 1 do 4.',
      caption: 'Pasek adresu przeglądarki Firefox z oznaczeniem połączenia HTTPS (Finał 2024, zad. 4).'
    },
    ark_final24_6_b: {
      type: 'image',
      src: 'img/fin24-6-zlacza.png',
      width: 840,
      height: 155,
      alt: 'Trzy zdjęcia końcówek kabli i wtyczek komputerowych z arkusza konkursowego.',
      caption: 'Końcówki kabli z arkusza konkursowego (Finał 2024, zad. 6).'
    },
    ark_final24_7_a: flowFinal24_7,
    ark_final24_7_b: flowFinal24_7,
    ark_final24_9: {
      type: 'image',
      src: 'img/fin24-9-win11-zip.png',
      width: 680,
      height: 961,
      alt: 'Menu kontekstowe systemu Windows 11 dla pliku skompresowanego ZIP.',
      caption: 'Menu kontekstowe archiwum ZIP w systemie Windows 11 (Finał 2024, zad. 9).'
    },
    ark_szkolny24_2: {
      type: 'image',
      src: 'img/sz24-2-paint.png',
      width: 840,
      height: 484,
      alt: 'Okno programu Paint z rozwiniętym menu Obróć oraz dwoma symetrycznymi dymkami komiksowymi.',
      caption: 'Menu Obróć i rysunek dwóch chmurek w programie Paint (Etap szkolny XI 2024, zad. 2).'
    },
    ark_szkolny24_3: {
      type: 'image',
      src: 'img/sz24-3-tabela.png',
      width: 860,
      height: 179,
      alt: 'Tabela terminów konkursu oraz siatka 9 ikon wyrównania tekstu w komórce.',
      caption: 'Tabela oraz przyciski wyrównania w komórce (Etap szkolny XI 2024, zad. 3).'
    },
    ark_szkolny24_5: {
      type: 'image',
      src: 'img/sz24-5-powerpoint-stopka.png',
      width: 760,
      height: 99,
      alt: 'Pasek stanu w stopce programu Microsoft PowerPoint z ikonami widoków (Normalny, Sortowanie slajdów, Widok do czytania, Pokaz slajdów) oraz suwakiem powiększenia.',
      caption: 'Stopka okna programu Microsoft PowerPoint (Etap szkolny XI 2024, zad. 5).'
    },
    ark_szkolny24_13: {
      type: 'image',
      src: 'img/sz24-13-zlacza.png',
      width: 800,
      height: 249,
      alt: 'Zdjęcia trzech końcówek kabli wideo i multimedialnych: DVI, HDMI oraz VGA.',
      caption: 'Złącza DVI, HDMI i VGA z arkusza konkursowego (Etap szkolny XI 2024, zad. 13).'
    },
    ark_rejonowy24xii_5: {
      type: 'image',
      src: 'img/rej24xii-5-sortowanie.png',
      width: 900,
      height: 499,
      alt: 'Tabela szkół z kolumnami Nazwa szkoły, Powiat i Gmina oraz 3-poziomowe okno Sortuj według.',
      caption: 'Tabela szkół i 3-poziomowe okno Sortuj według (Etap rejonowy XII 2024, zad. 5).'
    },
    ark_rejonowy24xii_6_a: rej24xii_6Visual,
    ark_rejonowy24xii_6_b: rej24xii_6Visual,
    ark_rejonowy24xii_6_c: rej24xii_6Visual,
    ark_rejonowy24xii_11_a: scratchRej24xii_11([
      { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
      { kind: 'stack', cat: 'pen', text: 'wyczyść wszystko' },
      { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
      { kind: 'stack', cat: 'motion', text: 'Idź do x: [0] y: [0]' },
      { kind: 'c-start', cat: 'control', text: 'powtórz [5] razy' },
      { kind: 'stack', cat: 'motion', text: 'przesuń o [100] kroków' },
      { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [72] stopni' },
      { kind: 'c-end', cat: 'control' },
      { kind: 'cap', cat: 'control', text: 'zatrzymaj [wszystko ▾]' }
    ], 'Skrypt Scratch: po kliknięciu zielonej flagi wyczyść wszystko, przyłóż pisak, idź do x 0 y 0, powtórz 5 razy przesuń o 100 kroków i obróć w prawo o 72 stopnie, zatrzymaj wszystko.', 'Skrypt Scratch z obrotem o 72° (Etap rejonowy XII 2024, zad. 11).'),
    ark_rejonowy24xii_11_b: scratchRej24xii_11([
      { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
      { kind: 'stack', cat: 'pen', text: 'wyczyść wszystko' },
      { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
      { kind: 'stack', cat: 'motion', text: 'Idź do x: [0] y: [0]' },
      { kind: 'c-start', cat: 'control', text: 'powtórz [5] razy' },
      { kind: 'stack', cat: 'motion', text: 'przesuń o [100] kroków' },
      { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [144] stopni' },
      { kind: 'c-end', cat: 'control' },
      { kind: 'cap', cat: 'control', text: 'zatrzymaj [wszystko ▾]' }
    ], 'Skrypt Scratch: po kliknięciu zielonej flagi wyczyść wszystko, przyłóż pisak, idź do x 0 y 0, powtórz 5 razy przesuń o 100 kroków i obróć w prawo o 144 stopnie, zatrzymaj wszystko.', 'Skrypt Scratch z obrotem o 144° (Etap rejonowy XII 2024, zad. 11).'),
    ark_rejonowy24xii_11_c: scratchRej24xii_11([
      { kind: 'hat', cat: 'events', text: 'kiedy kliknięto ⚑' },
      { kind: 'stack', cat: 'pen', text: 'wyczyść wszystko' },
      { kind: 'stack', cat: 'pen', text: 'Przyłóż pisak' },
      { kind: 'stack', cat: 'motion', text: 'Idź do x: [0] y: [0]' },
      { kind: 'c-start', cat: 'control', text: 'powtórz [5] razy' },
      { kind: 'stack', cat: 'motion', text: 'przesuń o [100] kroków' },
      { kind: 'stack', cat: 'motion', text: 'przesuń o [-100] kroków' },
      { kind: 'stack', cat: 'motion', text: 'obróć ↻ o [72] stopni' },
      { kind: 'c-end', cat: 'control' },
      { kind: 'cap', cat: 'control', text: 'zatrzymaj [wszystko ▾]' }
    ], 'Skrypt Scratch: po kliknięciu zielonej flagi wyczyść wszystko, przyłóż pisak, idź do x 0 y 0, powtórz 5 razy przesuń o 100 kroków, przesuń o -100 kroków i obróć w prawo o 72 stopnie, zatrzymaj wszystko.', 'Skrypt Scratch z ruchami 100 i -100 kroków (Etap rejonowy XII 2024, zad. 11).'),
    ark_rejonowy24xii_12: {
      type: 'image',
      src: 'img/rej24xii-12-xfd.png',
      width: 720,
      height: 627,
      alt: 'Prawy dolny róg arkusza Excel z zaznaczoną ostatnią komórką XFD1048576 i widocznymi kolumnami XFB, XFC, XFD.',
      caption: 'Prawy dolny róg arkusza z komórką XFD1048576 (Etap rejonowy XII 2024, zad. 12).'
    },
    ark_rejonowy24xii_15: {
      type: 'image',
      src: 'img/rej24xii-15-html-tabela.png',
      width: 860,
      height: 290,
      alt: 'Zrzut ekranu z przeglądarki przedstawiający tabelę HTML: pierwszy wiersz z nagłówkiem Wojewódzki Konkurs z Informatyki rozciągniętym nad trzema kolumnami etap szkolny, etap rejonowy i finał wojewódzki.',
      caption: 'Wygląd tabeli HTML w przeglądarce (Etap rejonowy XII 2024, zad. 15).'
    },
    ark_final25_1_a: final25Visual,
    ark_final25_1_b: final25Visual,
    ark_final25_2: {
      type: 'image',
      src: 'img/fin25-2-ikony-sieci.png',
      width: 760,
      height: 115,
      alt: 'Trzy ikony łączności z paska stanu smartfona z arkusza konkursowego.',
      caption: 'Ikony połączeń sieciowych na smartfonie (Finał 2025, zad. 2).'
    },
    ark_final25_8: {
      type: 'svg',
      viewBox: '0 0 540 165',
      wide: true,
      ariaLabel: 'Trzy pierwsze kroki drzewa Pitagorasa: poziom 1 ma 1 kwadrat, poziom 2 dodaje 2 obrócone kwadraty, poziom 3 dodaje kolejne 4 mniejsze kwadraty.',
      caption: 'Pierwsze trzy poziomy drzewa Pitagorasa: 1, potem +2, potem +4 nowe kwadraty (Finał 2025, zad. 8).',
      body: [
        `<polygon points="58.0,132.0 92.0,132.0 92.0,98.0 58.0,98.0" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>`,
        `<text x="75" y="152" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Poziom 1 (1)</text>`,
        `<polygon points="218.0,132.0 252.0,132.0 252.0,98.0 218.0,98.0" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>`,
        `<polygon points="218.0,98.0 235.0,81.0 218.0,64.0 201.0,81.0" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>`,
        `<polygon points="235.0,81.0 252.0,98.0 269.0,81.0 252.0,64.0" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>`,
        `<text x="235" y="152" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Poziom 2 (+2)</text>`,
        `<polygon points="413.0,132.0 447.0,132.0 447.0,98.0 413.0,98.0" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>`,
        `<polygon points="413.0,98.0 430.0,81.0 413.0,64.0 396.0,81.0" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>`,
        `<polygon points="396.0,81.0 396.0,64.0 379.0,64.0 379.0,81.0" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>`,
        `<polygon points="396.0,64.0 413.0,64.0 413.0,47.0 396.0,47.0" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>`,
        `<polygon points="430.0,81.0 447.0,98.0 464.0,81.0 447.0,64.0" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>`,
        `<polygon points="447.0,64.0 464.0,64.0 464.0,47.0 447.0,47.0" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>`,
        `<polygon points="464.0,64.0 464.0,81.0 481.0,81.0 481.0,64.0" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>`,
        `<text x="430" y="152" text-anchor="middle" font-size="13" font-weight="700" ${svgFont}>Poziom 3 (+4)</text>`
      ].join('')
    },
    ark_szkolny25_6: {
      type: 'image',
      src: 'img/sz25-6-scratch-kierunek.png',
      width: 760,
      height: 965,
      alt: 'Scena programu Scratch z duszkiem kotem, współrzędnymi oraz otwartą tarczą kierunku ustawioną na 90 (strzałka w prawo).',
      caption: 'Ustawienia kierunku duszka w programie Scratch (Etap szkolny XI 2025, zad. 6).'
    },
    ark_szkolny25_10: {
      type: 'image',
      src: 'img/sz25-10-klawisze.png',
      width: 680,
      height: 330,
      alt: 'Zdjęcie dwóch klawiszy na klawiaturze: po lewej klawisz Windows, po prawej klawisz menu kontekstowego.',
      caption: 'Klawisz Windows oraz klawisz menu kontekstowego (Etap szkolny XI 2025, zad. 10).'
    },
    ark_szkolny25_13: {
      type: 'image',
      src: 'img/sz25-13-pole-nazwy.png',
      width: 720,
      height: 276,
      alt: 'Fragment arkusza MS Excel z podpowiedzią „Pole nazwy” po lewej stronie paska formuły.',
      caption: 'Pole nazwy po lewej stronie paska formuły w MS Excel (Etap szkolny XI 2025, zad. 13).'
    },
    ark_szkolny25_14_a: flowSzkolny25_14,
    ark_szkolny25_14_b: flowSzkolny25_14,
    ark_szkolny25_15: {
      type: 'image',
      src: 'img/sz25-15-intel-inside.png',
      width: 500,
      height: 499,
      alt: 'Naklejka „intel inside” z symbolami zarejestrowanego znaku towarowego ® oraz znaku towarowego ™.',
      caption: 'Naklejka „intel inside” z symbolami ® i ™ (Etap szkolny XI 2025, zad. 15).'
    },
    ark_rejonowy26_7_a: {
      type: 'excel',
      cols: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
      rows: [
        { n: 1, cells: ['7', ':', '2', '=', '3', 'reszty', '1'] }
      ],
      highlight: ['E1', 'G1'],
      caption: 'Wiersz 1 arkusza MS Excel (Etap rejonowy I 2026, zad. 7): dzielenie A1 przez C1, iloraz całkowity w E1 i reszta w G1.'
    },
    ark_rejonowy26_7_b: {
      type: 'excel',
      cols: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
      rows: [
        { n: 1, cells: ['7', ':', '2', '=', '3', 'reszty', '1'] }
      ],
      highlight: ['E1', 'G1'],
      caption: 'Wiersz 1 arkusza MS Excel (Etap rejonowy I 2026, zad. 7): reszta z dzielenia A1 przez C1 w komórce G1.'
    },
    ark_rejonowy26_12: {
      type: 'image',
      src: 'img/rej26-12-kable.png',
      width: 780,
      height: 377,
      alt: 'Symbole połączeń bezprzewodowych oraz zdjęcia czterech końcówek kabli z arkusza konkursowego.',
      caption: 'Symbole połączeń bezprzewodowych i końcówki przewodów (Etap rejonowy I 2026, zad. 12).'
    },
    ark_rejonowy26_14_a: flowRejonowy26_14,
    ark_rejonowy26_14_b: flowRejonowy26_14,
    ark_rejonowy26_16: {
      type: 'excel',
      cols: ['T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'AA', 'AB'],
      rows: [
        { n: 1, cells: ['20', '21', '22', '23', '24', '25', '26', '27', '28'] }
      ],
      highlight: ['Z1', 'AA1'],
      caption: 'Fragment pierwszego wiersza arkusza MS Excel z przejściem od kolumny Z do AA (Etap rejonowy I 2026, zad. 16).'
    },
    ark_rejonowy26_17: {
      type: 'image',
      src: 'img/rej26-17-ikony-programy.png',
      width: 880,
      height: 210,
      alt: 'Dziewięć ikon programów komputerowych i systemów operacyjnych oznaczonych numerami rzymskimi I–IX.',
      caption: 'Ikony programów i systemów operacyjnych (Etap rejonowy I 2026, zad. 17).'
    },
    ark_rejonowy26_20_a: rej26_20Tabela,
    ark_rejonowy26_20_b: {
      type: 'group',
      caption: 'Tabela wyników uczniów oraz rozwinięte menu „Filtry tekstu” w MS Excel (Etap rejonowy I 2026, zad. 20).',
      items: [
        rej26_20Tabela,
        {
          type: 'image',
          src: 'img/rej26-20-filtr.png',
          width: 760,
          height: 528,
          alt: 'Rozwinięte menu filtrowania kolumny Kod ucznia w MS Excel z podmenu Filtry tekstu: Równa się, Nie równa się, Zaczyna się od, Kończy się na, Zawiera, Nie zawiera.',
          caption: 'Menu „Filtry tekstu” w MS Excel.'
        }
      ]
    },
    ark_final26_5_a: flowFinal26_5(false),
    ark_final26_5_b: flowFinal26_5(true),
    ark_final26_5_c: flowFinal26_5(false),
    ark_final26_7: {
      type: 'excel',
      cols: ['A', 'B'],
      rows: [
        { n: 1, cells: ['95', 'Laureat'] },
        { n: 2, cells: ['90', 'Laureat'] },
        { n: 3, cells: ['75', 'Finalista'] },
        { n: 4, cells: ['50', 'Finalista'] },
        { n: 5, cells: ['45', 'Uczestnik'] }
      ],
      caption: 'Fragment arkusza MS Excel z przykładowymi punktami w kolumnie A oraz oczekiwanym tytułem w kolumnie B.'
    }
  };

  for (const item of tasks) {
    if (VISUALS[item.id]) item.visual = VISUALS[item.id];
  }

  window.KURATORYJNY_2024_2026 = { stages, tasks };
})();
