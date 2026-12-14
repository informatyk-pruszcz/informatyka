# DESIGN.md — Informatyka w akcji

## Kierunek wizualny i suwaki

- **Design Read:** Pracownia edukacyjna dla klas IV–VIII (w tym uczniów ze SPE / ZPE), styl nowoczesnego minimalistycznego studia edukacyjnego.
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
- **Motyw przewodni (Identity Motif):** Czysty jasny papier pracowni szkolnej (`#fcfbf7`) zestawiony z głębokim kobaltem (`#143fd9`) oraz żywymi modułami 3D i wykresami osadzonymi bezpośrednio w lekcjach.

## Paleta kolorów (maks. 2 neutralne bazy + 1 akcent główny + 1 akcent pomocniczy)

### Tryb jasny (`:root`)
- `--portal-paper`: `#fcfbf7` (tło główne)
- `--portal-surface`: `#ffffff` (powierzchnia kart, paska bocznego i symulatorów)
- `--portal-ink`: `#101d39` (tekst główny, kontrast 16.14:1)
- `--portal-muted`: `#475569` (opisy pomocnicze, kontrast 7.32:1+)
- `--portal-line`: `#d4dce8` (subtelne podziały, kontrast aktywnych kontrolek wzmacniany obramowaniem `#64748b`)
- `--portal-tint`: `#ebefff` (wyróżnienie aktywnej nawigacji)
- `--portal-blue`: `#143fd9` (akcent główny, kontrast 7.66:1)
- `--portal-warm`: `#b45309` (ciepły akcent pomocniczy do podświetleń 3D/wykresów, kontrast 5.02:1)

### Tryb ciemny (`body.dark`)
- `--portal-paper`: `#0f172a`
- `--portal-surface`: `#172238`
- `--portal-ink`: `#f1f5f9` (kontrast 16.30:1)
- `--portal-muted`: `#b8c7dc` (kontrast 9.26:1+)
- `--portal-line`: `#334463`
- `--portal-tint`: `#243554`
- `--portal-blue`: `#9bb4ff` (kontrast 7.84:1; tekst na przycisku głównym `#0f172a`: 8.81:1)
- `--portal-warm`: `#fbbf24` (kontrast 9.51:1)

## Typografia i dostępność (SPE / ZPE)
- Domyślny krój bezszeryfowy z wyraźnym rozróżnieniem znaków oraz przełącznik 1 kliknięciem na lokalną czcionkę **Atkinson Hyperlegible** (`fonts/`, bez CDN).
- Panel Komfortu SPE (W3C COGA): rozmiar tekstu (`100% / 115% / 130%`), większe odstępy bez długiej kursywy, tryb skupienia (ukrywający panele poboczne i zatrzymujący wszelkie animacje w tym obrót scen 3D) oraz lektor głosowy PL.
- Wszystkie elementy interaktywne: `cursor: pointer`, wyraźny `:focus-visible`, obsługa klawiaturą (`Tab`, `Enter`, `Space`, `Escape`, strzałki w scenie 3D), minimalne pola dotyku `44×44 px` na urządzeniach mobilnych.
- Zakaz stosowania znaku pauzy (`—`) w nowo pisanych tekstach interfejsu oraz dekoracyjnych emoji w przyciskach i nagłówkach UI.
