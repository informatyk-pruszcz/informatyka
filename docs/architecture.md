# Architektura i mapa zmian

Portal pozostaje statyczną aplikacją JS na GitHub Pages pod `/informatyka/`. Nie dodano frameworka ani usługi AI w czasie korzystania przez ucznia.

| Obszar | Pliki |
|---|---|
| Routing, biblioteka, panel | `app.js`; ładowanie kart wydzielone do `src/features/worksheet-host.js` |
| Ustalony rozkład tematów | `curriculum.js`; ID i tytuły są kontrolowane przy walidacji nowych rekordów |
| Pilot VII 3.2 | `content/lessons/7/topic-7-3-2.json` → generator → `src/content/generated.js` → adapter `src/content/lessons.js` |
| Pozostałe notatki | `notes-grade*.js`, `notes-audit.js`, `notes-python-audit.js` |
| Katalog kart | `worksheet-catalog.js`; importuje rekordy modułowe i zachowuje istniejące ID |
| Renderowanie kart | `worksheets-grade5.js`, `worksheets-478.js`; samodzielna karta GIMP pod dotychczasowym adresem |
| Quiz i komponent linku | `fast-check.js`, `src/components/practice-link.js` |
| Metryka tematu | `curriculum-metadata.js`; pobiera dane modułowej lekcji również dla jej karty |
| Biblioteka nauczyciela | `cloud.js`, `core.js`, Firebase; zapis nauczyciela nadal zastępuje wersję bazową w `libraryItems()` |
| Wygląd | `portal-design.css`, `styles.css`, `theme.js`; style konkretnego laboratorium pozostają obok karty |

Adapter buduje notatkę, quiz, metrykę oraz wpis karty z tego samego rekordu. Dane publiczne nie zawierają kluczy poufnych sprawdzianów. Wygenerowany JS jest śledzony, żeby GitHub Pages działało bez budowania na serwerze. Walidacja odrzuca nieaktualny wynik generatora.

Nie migracja całego katalogu: stare lekcje nadal działają w dotychczasowym modelu. `praktyka/karty.js` pozostaje źródłem istniejących kart praktycznych; nie dodawaj tam drugiej kopii tematu VII 3.2. Kolejne rekordy wydzielaj przy rzeczywistej zmianie lekcji.

Główny warsztat ma własny README i źródła. Publiczne repo nie wymaga ich do uruchomienia testów; brak dokumentu źródłowego należy zgłosić podczas tworzenia nowego materiału.
