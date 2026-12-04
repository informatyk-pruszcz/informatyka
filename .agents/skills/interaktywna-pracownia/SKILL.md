---
name: interaktywna-pracownia
description: "Zaprojektuj lub rozbuduj interaktywne ćwiczenie tego portalu: manipulację, symulator albo zadanie z kodem. Użyj do nowych zachowań ucznia, nie do samej redakcji notatki."
---

Zacznij od [architektury](../../../docs/architecture.md), bieżącej karty i celu. Jeżeli cel lub wymaganie nie są określone, zastosuj [lekcja-spe](../lekcja-spe/SKILL.md). Przy pliku startowym korzystaj z istniejącej procedury [projektuj-lekcje](../projektuj-lekcje/SKILL.md).

Opisz czynność ucznia i obserwowalny skutek. Dobieraj cykl przewidywania, próby, porównania i własnej zmiany do tematu. W programowaniu można użyć PRIMM; dla innej dziedziny opisuj konkretną adaptację zamiast deklarować udowodnioną skuteczność. Uczniowi pozostaw wybór, który zmienia wynik.

Przed implementacją określ stany startu, próby, błędu, podpowiedzi, sukcesu i resetu oraz wymagany zakres zachowania po F5. Zapisuj stan pod stabilnym, wersjonowanym kluczem; zachowaj zgodność istniejącego postępu. Przy eksporcie określ format, walidację importu i sposób odtworzenia pracy. „Nowy uczeń” ma usuwać właściwy stan i zatrzymywać animację lub wykonanie.

Wykorzystaj obecne komponenty i styl portalu. Manipulacja powinna mieć kontrolki klawiaturowe, tekstowe opisy efektu i stale dostępną pauzę przy ruchu. Stopniowane wskazówki mają pomagać rozpoznać błąd. Informacja zwrotna nie może opierać się wyłącznie na kolorze, dźwięku lub animacji.

Rozdziel treść rekordu od logiki modułu według [modelu treści](../../../docs/content-model.md). Domyślnie korzystaj z lokalnych obliczeń w przeglądarce, jeśli wystarczają do celu. Odpowiedzi treningowe widoczne w kodzie nie są tajnym kluczem sprawdzianu. Nie wykonuj dowolnego kodu odpowiedzi przez `eval` i nie dodawaj płatnego API bez potrzeby wynikającej ze zlecenia.

Odbierz zachowanie przez [odbior-portalu](../odbior-portalu/SKILL.md). Symulator ma prowadzić do dowodu umiejętności: własnego kodu, GIF-a, arkusza albo uzasadnionej decyzji. Zgłoszenie sukcesu w UI nie zastępuje weryfikacji tego produktu.
