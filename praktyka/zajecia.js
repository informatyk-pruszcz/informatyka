function stepControls(article) {
  const list = article.querySelector('ol');
  if (!list?.children.length) return;
  const steps = Array.from(list.children), controls = document.createElement('div');
  controls.className = 'practice-steps';
  controls.innerHTML = '<button type="button" class="btn" data-mode aria-pressed="false">Jeden krok na ekranie</button>' +
    '<div data-pages hidden><button type="button" class="btn" data-prev>Wstecz</button> <span data-count role="status" aria-live="polite"></span> <button type="button" class="btn" data-next>Dalej</button></div>';
  list.before(controls);
  const mode = controls.querySelector('[data-mode]'), pages = controls.querySelector('[data-pages]');
  const prev = controls.querySelector('[data-prev]'), next = controls.querySelector('[data-next]');
  let index = 0;
  function show() {
    const single = mode.getAttribute('aria-pressed') === 'true';
    pages.hidden = !single;
    steps.forEach((step, i) => { step.hidden = single && i !== index; step.value = i + 1; });
    prev.disabled = index === 0; next.disabled = index === steps.length - 1;
    controls.querySelector('[data-count]').textContent = single ? 'Krok ' + (index + 1) + ' z ' + steps.length : '';
  }
  mode.onclick = () => { mode.setAttribute('aria-pressed', String(mode.getAttribute('aria-pressed') !== 'true')); show(); };
  prev.onclick = () => { index--; show(); if (prev.disabled) next.focus(); };
  next.onclick = () => { index++; show(); if (next.disabled) prev.focus(); };
}

function announce(el, message) {
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = message; });
}

function budgetPanel(host) {
  host.innerHTML = '<section aria-labelledby="budget-title"><h2 id="budget-title">Sprawdź mój arkusz</h2>' +
    '<p id="budget-hint">Zapisz swoją kopię w Excelu (format .xlsx, do 2 MB). Wybierz plik, aby dostać wskazówkę. Arkusz pozostaje na tym urządzeniu.</p>' +
    '<label for="budget-file">Moja kopia budżetu (.xlsx)</label><input type="file" id="budget-file" accept=".xlsx" aria-describedby="budget-hint budget-result">' +
    '<p id="budget-result" data-result role="status" aria-live="polite"></p><details><summary>Jak sprawdzić wynik w Excelu?</summary>' +
    '<p>Zwiększ jeden wydatek o 1 zł. Suma wydatków powinna wzrosnąć o 1 zł, a saldo spaść o 1 zł. Cofnij zmianę klawiszami Ctrl+Z. Wskaż wynik lub wyjaśnij go ustnie.</p></details></section>';
  const section = host.querySelector('section'), input = host.querySelector('input'), status = host.querySelector('[data-result]');
  let worker, timer, attempt = 0;
  function stop() { worker?.terminate(); worker = undefined; clearTimeout(timer); section.setAttribute('aria-busy', 'false'); }
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    const current = ++attempt;
    stop(); input.value = '';
    if (!/\.xlsx$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
      announce(status, 'Wybierz kopię budżetu w formacie XLSX (do 2 MB).'); return;
    }
    section.setAttribute('aria-busy', 'true');
    status.textContent = 'Odczytuję budżet…';
    function finish(message) { if (current === attempt) { stop(); announce(status, message); } }
    try {
      const bytes = await file.arrayBuffer();
      if (current !== attempt || !host.isConnected) return;
      worker = new Worker(new URL('./budzet-worker.js', import.meta.url));
      worker.onmessage = e => finish(e.data);
      worker.onerror = () => finish('Odczyt się nie udał. Spróbuj ponownie lub wykonaj próbę w Excelu.');
      timer = setTimeout(() => finish('Odczyt trwał zbyt długo. Wybierz kopię pliku startowego lub wykonaj próbę w Excelu.'), 15000);
      worker.postMessage(bytes, [bytes]);
    } catch { finish('Zapisz dokument jako skoroszyt XLSX i wybierz go ponownie.'); }
  };
  return () => { attempt++; stop(); };
}

function zipFilePanel(host, {kind, cardId, titleId, title, lead, label, inputId, accept, maxSize, extPattern, extHint, loadingText, helpSummary, helpText}) {
  const hintId = inputId + '-hint';
  const resultId = inputId + '-result';
  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', titleId);
  section.innerHTML =
    '<h2 id="' + titleId + '">' + title + '</h2>' +
    '<p id="' + hintId + '">' + lead + '</p>' +
    '<label for="' + inputId + '">' + label + '</label>' +
    '<input type="file" id="' + inputId + '" accept="' + accept + '" aria-describedby="' + hintId + ' ' + resultId + '">' +
    '<p id="' + resultId + '" data-result role="status" aria-live="polite"></p>' +
    '<details><summary>' + helpSummary + '</summary><p>' + helpText + '</p></details>';
  host.append(section);
  const input = section.querySelector('input'), status = section.querySelector('[data-result]');
  let worker, timer, attempt = 0;
  function stop() { worker?.terminate(); worker = undefined; clearTimeout(timer); section.setAttribute('aria-busy', 'false'); }
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    const current = ++attempt;
    stop(); input.value = '';
    if (!extPattern.test(file.name) || file.size > maxSize) {
      announce(status, extHint); return;
    }
    section.setAttribute('aria-busy', 'true');
    status.textContent = loadingText;
    function finish(message) { if (current === attempt) { stop(); announce(status, message); } }
    try {
      const bytes = await file.arrayBuffer();
      if (current !== attempt || !section.isConnected) return;
      worker = new Worker(new URL('./plik-worker.js', import.meta.url));
      worker.onmessage = e => finish(e.data);
      worker.onerror = () => finish('Odczyt się nie udał. Spróbuj ponownie lub pokaż zapisaną pracę nauczycielowi.');
      timer = setTimeout(() => finish('Odczyt trwał zbyt długo. Sprawdź zapisany plik bezpośrednio w programie.'), 15000);
      worker.postMessage({kind, cardId, bytes}, [bytes]);
    } catch { finish(extHint); }
  };
  return () => { attempt++; stop(); };
}

function docxPanel(host) {
  return zipFilePanel(host, {
    kind: 'docx',
    cardId: 'praktyka-ogloszenie',
    titleId: 'docx-title',
    title: 'Sprawdź moje ogłoszenie (.docx)',
    lead: 'Zapisz swoją kopię w Wordzie jako wystawa.docx (do 5 MB). Wybierz plik, aby sprawdzić zawijanie obrazu, dopisane zdanie i podpis źródła. Plik pozostaje wyłącznie na tym urządzeniu.',
    label: 'Moja kopia ogłoszenia (.docx)',
    inputId: 'docx-file',
    accept: '.docx',
    maxSize: 5 * 1024 * 1024,
    extPattern: /\.docx$/i,
    extHint: 'Wybierz dokument Worda w formacie DOCX (do 5 MB).',
    loadingText: 'Sprawdzam dokument Worda…',
    helpSummary: 'Jak sprawdzić wynik w Wordzie?',
    helpText: 'Zapisz i zamknij plik, a następnie otwórz go ponownie. Zaznacz obraz robota (lub naciśnij Alt+F10) i sprawdź na karcie Formatowanie, czy wybrano Zawijaj tekst → Kwadrat oraz czy wyraźnie widać godzinę 14.00, salę 12 i podpis.'
  });
}

function scratchPanel(host, cardId) {
  const hintByCard = {
    'praktyka-petla-4': 'Sprawdzarka szuka zdarzenia startowego połączonego z blokiem „powtórz … razy” zawierającym ruch i obrót duszka.',
    'praktyka-petla-5': 'Sprawdzarka szuka rozszerzenia Pióro („przyłóż pisak”), zdarzenia startowego oraz pętli „powtórz … razy” z ruchem i obrotem.',
    'praktyka-petla-6': 'Sprawdzarka szuka nadawcy komunikatu („nadaj komunikat”), odbiorcy o tej samej nazwie („kiedy otrzymam”) oraz reakcji duszka.'
  };
  return zipFilePanel(host, {
    kind: 'sb3',
    cardId,
    titleId: 'sb3-title',
    title: 'Sprawdź mój projekt Scratch (.sb3)',
    lead: 'Jeśli pracujesz w Scratchu, zapisz projekt na komputerze (Plik → Zapisz na swoim komputerze, do 10 MB) i wybierz plik .sb3, aby otrzymać wskazówkę. Plik pozostaje na tym urządzeniu.',
    label: 'Mój projekt Scratch (.sb3)',
    inputId: 'sb3-file',
    accept: '.sb3',
    maxSize: 10 * 1024 * 1024,
    extPattern: /\.sb3$/i,
    extHint: 'Wybierz projekt Scratch 3 w formacie SB3 (do 10 MB).',
    loadingText: 'Odczytuję bloki projektu Scratch…',
    helpSummary: 'Co sprawdza ten podgląd?',
    helpText: (hintByCard[cardId] || hintByCard['praktyka-petla-4']) + ' Zawsze uruchom projekt zieloną flagą w Scratchu i pokaż efekt nauczycielowi.'
  });
}

export function mountPractical(id, host) {
  stepControls(host.closest('article'));
  if (id === 'praktyka-budzet') return budgetPanel(host);
  if (id === 'praktyka-ogloszenie') return docxPanel(host);
  if (!id.startsWith('praktyka-petla-')) return;
  let disposed = false, closeLoop;
  const loopHost = document.createElement('div');
  loopHost.textContent = 'Otwieranie planszy…';
  host.append(loopHost);
  const closeScratch = scratchPanel(host, id);
  import('./petla.js').then(module => {
    if (!disposed && loopHost.isConnected) closeLoop = module.mountLoop(loopHost, id);
  }).catch(() => { if (!disposed) loopHost.textContent = 'Odśwież stronę, aby ponownie otworzyć planszę.'; });
  return () => { disposed = true; closeLoop?.(); closeScratch?.(); };
}
