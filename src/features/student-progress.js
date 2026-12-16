// Lokalny eksport/import postępów ucznia (.json) oraz Karta Osiągnięć do druku (A4/PDF).
// Zgodność z RODO: brak kont i wysyłania danych na serwer; ścisła biała lista kluczy ucznia.

const BACKUP_FORMAT = 'informatyka-postep-ucznia-v1';
const MAX_IMPORT_BYTES = 512 * 1024;
const MAX_KEYS = 100;
const MAX_VALUE_LEN = 65536;

const EXACT_ALLOWED_KEYS = new Set([
  'informatyka-theme',
  'informatyka-spe-font',
  'informatyka-spe-scale',
  'informatyka-spe-spacing',
  'informatyka-spe-focus',
  'informatyka-ws-progress-v1',
  'informatyka-ws-extra-v1',
  'informatyka-review-5-word-v1',
  'informatyka-kl5-tasma-v1',
  'html-pracownia-v1',
  'python-pracownia-session-v1',
  'pracownia-klawiatury-lekcja-v2',
  'pracownia-klawiatury-lekcja-v2-uczen',
  'ipj_tasks_state',
  'ipj_avatar',
  'ipj_nick',
  'k5-pp-2-1-v2',
  'k5-album1-v2',
  'k5-album2-v2',
  'ppt-podzespoly-v1',
  'ppt-swieta-parallax-v1',
  'k7-gimp31-v1'
]);

const ALLOWED_PREFIXES = [
  'inf_pruszcz_',
  'inf-pruszcz-',
  'inf-pilots:',
  'informatyka-trasa-v1-'
];

const FORBIDDEN_EXACT = new Set([
  'informatyka-db-v1',
  'informatyka-sync-v1'
]);

export function isAllowedStudentKey(key) {
  if (typeof key !== 'string' || !key || key.length > 120) return false;
  if (FORBIDDEN_EXACT.has(key)) return false;
  if (/^firebase/i.test(key)) return false;
  if (/-edits-v\d+$/i.test(key)) return false;
  if (EXACT_ALLOWED_KEYS.has(key)) return true;
  return ALLOWED_PREFIXES.some(prefix => key.startsWith(prefix));
}

function readStorageEntries(storage) {
  const out = {};
  try {
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (!isAllowedStudentKey(k)) continue;
      const v = storage.getItem(k);
      if (typeof v === 'string' && v.length <= MAX_VALUE_LEN) out[k] = v;
    }
  } catch {}
  return out;
}

export function buildProgressSnapshot() {
  return {
    format: BACKUP_FORMAT,
    exportedAt: new Date().toISOString(),
    local: readStorageEntries(window.localStorage),
    session: readStorageEntries(window.sessionStorage)
  };
}

export function validateProgressSnapshot(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Plik nie zawiera poprawnego obiektu JSON.');
  }
  if (raw.format !== BACKUP_FORMAT) {
    throw new Error('Nieznany format pliku kopii postępu ucznia.');
  }
  const cleanBucket = bucket => {
    const res = {};
    if (!bucket || typeof bucket !== 'object' || Array.isArray(bucket)) return res;
    const entries = Object.entries(bucket);
    if (entries.length > MAX_KEYS) throw new Error('Plik zawiera zbyt wiele wpisów.');
    for (const [k, v] of entries) {
      if (!isAllowedStudentKey(k)) continue;
      if (typeof v !== 'string' || v.length > MAX_VALUE_LEN) {
        throw new Error(`Nieprawidłowa wartość dla klucza „${k}”.`);
      }
      res[k] = v;
    }
    return res;
  };
  const local = cleanBucket(raw.local);
  const session = cleanBucket(raw.session);
  const count = Object.keys(local).length + Object.keys(session).length;
  if (count === 0) {
    throw new Error('Plik kopii nie zawiera żadnych obsługiwanych wpisów postępu ucznia.');
  }
  return { format: BACKUP_FORMAT, exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : '', local, session, count };
}

export function applyProgressSnapshot(snapshot) {
  let restored = 0;
  for (const [k, v] of Object.entries(snapshot.local)) {
    try {
      window.localStorage.setItem(k, v);
      restored++;
    } catch {}
  }
  for (const [k, v] of Object.entries(snapshot.session)) {
    try {
      window.sessionStorage.setItem(k, v);
      restored++;
    } catch {}
  }
  // Powiadom theme.js o ewentualnej zmianie motywu i ustawień SPE
  try { window.dispatchEvent(new StorageEvent('storage', { key: null })); } catch {}
  return restored;
}

export function clearStudentProgress() {
  let removed = 0;
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      const toRemove = [];
      for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i);
        if (isAllowedStudentKey(k)) toRemove.push(k);
      }
      toRemove.forEach(k => {
        storage.removeItem(k);
        removed++;
      });
    } catch {}
  }
  try { window.dispatchEvent(new StorageEvent('storage', { key: null })); } catch {}
  return removed;
}

function safeJson(raw) {
  try { return JSON.parse(raw); } catch { return null; }
}

function countTruthy(obj) {
  if (!obj || typeof obj !== 'object') return 0;
  return Object.values(obj).filter(Boolean).length;
}

export function summarizeProgress() {
  const snap = buildProgressSnapshot();
  const all = { ...snap.session, ...snap.local };
  const items = [];

  // Pracownia HTML
  if (all['html-pracownia-v1']) {
    const d = safeJson(all['html-pracownia-v1']);
    const done = Array.isArray(d?.done) ? d.done.length : countTruthy(d?.done || d?.completed);
    items.push({ area: 'Pracownia HTML (Klasa VII)', detail: done ? `Ukończone ćwiczenia: ${done}` : 'Zapisany stan sesji' });
  }
  // Pracownia Python
  if (all['python-pracownia-session-v1']) {
    const d = safeJson(all['python-pracownia-session-v1']);
    const done = Array.isArray(d?.done) ? d.done.length : countTruthy(d?.done || d?.completed);
    items.push({ area: 'Pracownia Python (Klasy VII–VIII)', detail: done ? `Ukończone zadania: ${done}` : 'Zapisany stan sesji' });
  }
  // Trening klawiatury
  if (all['pracownia-klawiatury-lekcja-v2']) {
    const d = safeJson(all['pracownia-klawiatury-lekcja-v2']);
    const done = Array.isArray(d?.done) ? d.done.length : countTruthy(d?.done || d?.stars);
    items.push({ area: 'Trening klawiatury (Klasy IV–V)', detail: done ? `Zaliczone ćwiczenia: ${done}` : 'Zapisany postęp treningu' });
  }
  // Karty pracy Klasa V Dział 1
  if (all['informatyka-ws-progress-v1']) {
    const d = safeJson(all['informatyka-ws-progress-v1']);
    const n = d && typeof d === 'object' ? Object.keys(d).length : 0;
    items.push({ area: 'Karty Word — Klasa V (Dział 1)', detail: n ? `Zapisane karty: ${n}` : 'Zapisany postęp' });
  }
  if (all['informatyka-review-5-word-v1']) {
    items.push({ area: 'Powtórzenie Word — Klasa V', detail: 'Zapisane odhaczenia i stan powtórki' });
  }
  // Karty PowerPoint Klasa V Dział 2
  const ppCards = [
    ['k5-pp-2-1-v2', 'PowerPoint 2.1 — Tekst i obraz'],
    ['k5-album1-v2', 'PowerPoint 2.2 — Album (Karta 1)'],
    ['k5-album2-v2', 'PowerPoint 2.2 — Album (Karta 2)'],
    ['informatyka-kl5-tasma-v1', 'PowerPoint 2.3 — Bezszwowa Taśma'],
    ['ppt-podzespoly-v1', 'PowerPoint 2.5 — Podzespoły komputera'],
    ['ppt-swieta-parallax-v1', 'PowerPoint 2.5 — Za kulisami Świąt']
  ];
  for (const [k, label] of ppCards) {
    if (!all[k]) continue;
    const d = safeJson(all[k]);
    const done = countTruthy(d?.checks);
    items.push({ area: label, detail: done ? `Odhaczone kroki: ${done}` : 'Rozpoczęta karta pracy' });
  }
  // Karty Klasa IV, VI, Konkursy, Pozostałe
  const namedCards = [
    ['inf_pruszcz_klasa4_cyber_detektywi_v1', 'Klasa IV — Cyber-Detektywi'],
    ['inf-pruszcz-k5-atlas-odkrywcy-v1', 'Klasa V — Karta Atlasu Odkrywcy'],
    ['inf-pruszcz-k5-misja-grafika-v1', 'Klasa V — Misja Grafika'],
    ['inf_pruszcz_klasa6_lekcja2_1', 'Klasa VI — Excel: Plan lekcji'],
    ['inf_pruszcz_klasa6_lekcja2_3_turniej', 'Klasa VI — Excel: Turniej szkolny'],
    ['inf_pruszcz_konkurs_kuratoryjny_v1', 'Trener Konkursu Kuratoryjnego'],
    ['inf_pruszcz_k8_lab_ai_v1', 'Klasa VIII — Laboratorium AI (Klasyfikator opinii)'],
    ['informatyka-ws-extra-v1', 'Karty pracy (Klasy IV–VIII)']
  ];
  for (const [k, label] of namedCards) {
    if (!all[k]) continue;
    const d = safeJson(all[k]);
    const done = countTruthy(d?.checks || d?.done || d?.completed);
    items.push({ area: label, detail: done ? `Wykonane kroki / zadania: ${done}` : 'Zapisany stan pracy' });
  }
  if (all['ipj_tasks_state']) {
    const d = safeJson(all['ipj_tasks_state']);
    const done = countTruthy(d);
    items.push({ area: 'Konkurs — Internetowe Prawo Jazdy', detail: done ? `Ukończone punkty: ${done}` : 'Zapisana checklista' });
  }
  const pilotCount = Object.keys(all).filter(k => k.startsWith('inf-pilots:')).length;
  if (pilotCount > 0) {
    items.push({ area: 'Ćwiczenia interaktywne (Pilotaże)', detail: `Zapisane moduły: ${pilotCount}` });
  }
  if (all['inf_pruszcz_viz_v1']) {
    const d = safeJson(all['inf_pruszcz_viz_v1']);
    const completed = Object.values(d?.completed || {}).filter(Boolean).length;
    const binaryHits = Number(d?.binarySolved || 0);
    const parts = [];
    if (completed) parts.push(`sprawdzone wizualizacje: ${completed}`);
    if (binaryHits) parts.push(`rozwiązane wyzwania binarne: ${binaryHits}`);
    items.push({ area: 'Wizualizacje 3D i Wykresy', detail: parts.length ? parts.join(' · ') : 'Zapisana aktywność w symulatorach' });
  }

  const speActive = [];
  if (all['informatyka-spe-font'] === 'on') speActive.push('Czcionka SPE');
  if (all['informatyka-spe-scale'] && all['informatyka-spe-scale'] !== '100') speActive.push(`Rozmiar ${all['informatyka-spe-scale']}%`);
  if (all['informatyka-spe-spacing'] === 'on') speActive.push('Większe odstępy');
  if (all['informatyka-spe-focus'] === 'on') speActive.push('Tryb skupienia');

  const totalKeys = Object.keys(snap.local).length + Object.keys(snap.session).length;
  return { items, speActive, totalKeys, snapshot: snap };
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') node.className = v;
    else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  children.forEach(ch => { if (ch !== null && ch !== undefined) node.append(ch); });
  return node;
}

function triggerJsonDownload(snapshot) {
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `informatyka-postep-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printAchievementCard(summary, studentLabel, classLabel) {
  let host = document.getElementById('student-cert-print');
  if (!host) {
    host = document.createElement('section');
    host.id = 'student-cert-print';
    host.className = 'student-cert-print';
    host.setAttribute('aria-hidden', 'true');
    document.body.appendChild(host);
  }
  host.textContent = '';

  const today = new Date().toLocaleDateString('pl-PL');
  const who = (studentLabel || '').trim() || '................................................';
  const kl = (classLabel || '').trim() || '........';

  const list = summary.items.length
    ? el('ul', { className: 'cert-list' }, ...summary.items.map(it =>
        el('li', {}, el('strong', {}, `${it.area}: `), it.detail)
      ))
    : el('p', { className: 'cert-empty' }, 'Brak zapisanych modułów w tej przeglądarce — uczeń może dołączyć kartę po wykonaniu ćwiczeń.');

  host.append(
    el('div', { className: 'cert-frame' },
      el('p', { className: 'cert-kicker' }, 'INFORMATYKA W AKCJI · PRACOWNIA SZKOLNA (KLASY IV–VIII)'),
      el('h1', { className: 'cert-title' }, 'Karta Osiągnięć Ucznia'),
      el('p', { className: 'cert-meta' },
        el('strong', {}, 'Uczeń: '), who, '   |   ',
        el('strong', {}, 'Klasa: '), kl, '   |   ',
        el('strong', {}, 'Data: '), today
      ),
      el('h2', { className: 'cert-sub' }, 'Zapisane aktywności na stanowisku'),
      list,
      el('p', { className: 'cert-note' }, 'Dokument wygenerowany lokalnie w przeglądarce bez rejestracji konta i bez przesyłania danych osobowych na serwer (RODO).'),
      el('div', { className: 'cert-sign' },
        el('span', {}, 'Podpis ucznia: ....................................'),
        el('span', {}, 'Potwierdzenie nauczyciela: ....................................')
      )
    )
  );

  const cleanup = () => {
    document.body.classList.remove('printing-cert');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  document.body.classList.add('printing-cert');
  window.print();
  setTimeout(cleanup, 1200);
}

export function openProgressModal(dialogEl, contentEl, onToast) {
  const renderBody = (statusMsg = '', isErr = false) => {
    const summary = summarizeProgress();
    contentEl.textContent = '';

    const closeBtn = el('button', { type: 'button', className: 'close', 'aria-label': 'Zamknij okno', id: 'close-dialog' }, '×');
    closeBtn.onclick = () => dialogEl.close();
    const head = el('div', { className: 'dialog-head' },
      el('h2', { id: 'dialog-title' }, 'Mój postęp — kopia JSON i Karta Osiągnięć'),
      closeBtn
    );

    const lead = el('p', { className: 'prog-lead' },
      'Twoje postępy zapisują się wyłącznie na tym urządzeniu (bez konta i bez wysyłania danych na serwer). Jeśli przesiadasz się na inny komputer w pracowni, pobierz plik ',
      el('code', {}, '.json'),
      ' i wczytaj go na nowym stanowisku.'
    );

    // Lista wykrytych osiągnięć
    const listBox = el('div', { className: 'prog-summary-box' });
    listBox.append(el('h3', {}, `Wykryte aktywności (${summary.items.length})`));
    if (summary.items.length) {
      const ul = el('ul', { className: 'prog-list' });
      summary.items.forEach(it => {
        ul.append(el('li', {}, el('strong', {}, `${it.area} `), el('span', { className: 'prog-detail' }, `— ${it.detail}`)));
      });
      listBox.append(ul);
    } else {
      listBox.append(el('p', { className: 'muted', style: 'margin:0' }, 'Na tym komputerze nie zapisano jeszcze żadnych ukończonych kart ani pracowni. Wykonaj zadanie albo wczytaj plik .json z poprzedniej lekcji.'));
    }
    if (summary.speActive.length) {
      listBox.append(el('p', { className: 'prog-spe-note' }, el('strong', {}, 'Aktywne ułatwienia SPE: '), summary.speActive.join(' · ')));
    }

    // Status
    const statusEl = el('p', {
      id: 'prog-status',
      className: isErr ? 'prog-status error' : 'prog-status',
      role: 'status',
      'aria-live': 'polite'
    }, statusMsg);

    // Przyciski JSON
    const fileInput = el('input', { type: 'file', id: 'prog-import-file', accept: '.json,application/json', hidden: '' });
    const btnExport = el('button', { type: 'button', id: 'prog-export-btn', className: 'btn primary' }, '⬇ Pobierz postęp (.json)');
    const btnImport = el('button', { type: 'button', id: 'prog-import-btn', className: 'btn' }, '⬆ Wczytaj postęp (.json)');
    const btnClear = el('button', { type: 'button', id: 'prog-clear-btn', className: 'btn danger' }, '🗑 Wyczyść postęp na tym stanowisku');

    btnExport.onclick = () => {
      const snap = buildProgressSnapshot();
      const total = Object.keys(snap.local).length + Object.keys(snap.session).length;
      if (total === 0) {
        renderBody('Brak zapisanych postępów do wyeksportowania. Rozpocznij kartę lub pracownię.', true);
        return;
      }
      triggerJsonDownload(snap);
      if (onToast) onToast(`Zapisano plik kopii postępu (${total} wpisów).`);
      renderBody(`Pobrano plik kopii postępu (${total} wpisów). Możesz go przenieść na inne stanowisko.`);
    };

    btnImport.onclick = () => fileInput.click();
    fileInput.onchange = async e => {
      const file = e.target.files?.[0];
      fileInput.value = '';
      if (!file) return;
      try {
        if (file.size > MAX_IMPORT_BYTES) throw new Error('Plik jest za duży (maksymalnie 512 KB).');
        const parsed = JSON.parse(await file.text());
        const valid = validateProgressSnapshot(parsed);
        const restored = applyProgressSnapshot(valid);
        if (onToast) onToast(`Wczytano postęp ucznia (${restored} wpisów).`);
        renderBody(`Wczytano postęp z pliku (${restored} wpisów). Możesz kontynuować pracę!`);
      } catch (err) {
        renderBody(`Nie wczytano pliku: ${err.message}`, true);
      }
    };

    btnClear.onclick = () => {
      if (!window.confirm('Wyczyścić zapisane postępy ucznia na tym komputerze? Materiały portalu i panel nauczyciela pozostaną nietknięte.')) return;
      const removed = clearStudentProgress();
      if (onToast) onToast(`Wyczyszczono postępy ucznia (${removed} wpisów).`);
      renderBody(`Wyczyszczono lokalne postępy ucznia (${removed} wpisów). Stanowisko gotowe dla kolejnego ucznia.`);
    };

    const jsonActions = el('div', { className: 'actions' }, btnExport, btnImport, btnClear, fileInput);

    // Sekcja Karty Osiągnięć do druku (A4 / PDF)
    const nameIn = el('input', { type: 'text', id: 'cert-student-name', placeholder: 'np. Janek K. (opcjonalnie, nie zapisuje się)', maxlength: '60', autocomplete: 'off' });
    const classIn = el('input', { type: 'text', id: 'cert-student-class', placeholder: 'np. Va', maxlength: '12', autocomplete: 'off' });
    const btnPrint = el('button', { type: 'button', id: 'prog-print-cert', className: 'btn' }, '🖨️ Drukuj Kartę Osiągnięć (A4 / PDF)');
    btnPrint.onclick = () => {
      dialogEl.close();
      printAchievementCard(summarizeProgress(), nameIn.value, classIn.value);
    };

    const certBox = el('div', { className: 'prog-cert-box' },
      el('h3', {}, 'Karta Osiągnięć do druku (A4 / Zapisz jako PDF)'),
      el('p', { className: 'muted', style: 'margin:0 0 10px' }, 'Wpisane poniżej imię służy wyłącznie do jednorazowego wydruku — nie jest nigdzie zapisywane.'),
      el('div', { className: 'prog-cert-fields' },
        el('label', { className: 'field' }, 'Podpis na karcie (opcjonalnie)', nameIn),
        el('label', { className: 'field' }, 'Klasa', classIn)
      ),
      el('div', { className: 'actions', style: 'margin-bottom:0' }, btnPrint)
    );

    contentEl.append(head, lead, listBox, statusEl, jsonActions, certBox);
  };

  renderBody();
  if (!dialogEl.open) dialogEl.showModal();
}
