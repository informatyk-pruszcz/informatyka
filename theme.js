// Wszystkie podstrony korzystają z ustawienia motywu oraz Panelu Komfortu Nauki SPE (W3C COGA), także między kartami.
(() => {
  const KEYS = {
    theme: 'informatyka-theme',
    font: 'informatyka-spe-font',
    scale: 'informatyka-spe-scale',
    spacing: 'informatyka-spe-spacing',
    focus: 'informatyka-spe-focus'
  };
  const VALID_SCALES = ['100', '115', '130'];
  const button = document.getElementById('theme');

  const supportsDark = Boolean(
    button ||
    document.body.classList.contains('portal-shell') ||
    document.body.classList.contains('portal-editor') ||
    document.body.dataset.lessonUi ||
    document.body.hasAttribute('data-supports-dark') ||
    document.querySelector('link[href*="lesson-theme.css"]')
  );

  function readStore(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function writeStore(key, value) {
    try {
      if (value === null || value === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {}
  }

  function applyTheme(value) {
    const dark = supportsDark && value === 'dark';
    document.body.classList.toggle('dark', dark);
    if (!button) return;
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', 'Ciemny motyw');
    button.title = dark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw';
    button.textContent = button.dataset.compact !== undefined ? (dark ? '☀' : '☾') : 'Ciemny motyw';
  }

  let fontButton = document.getElementById('spe-font-toggle');
  if (!fontButton) {
    if (button && button.parentElement) {
      fontButton = document.createElement('button');
      fontButton.id = 'spe-font-toggle';
      fontButton.type = 'button';
      if (button.className) fontButton.className = button.className;
      fontButton.classList.add('spe-font-toggle');
      if (button.dataset.compact !== undefined) fontButton.dataset.compact = '';
      button.insertAdjacentElement('beforebegin', fontButton);
    } else {
      const bar = document.querySelector('[data-portal-bar]');
      if (bar) {
        fontButton = document.createElement('button');
        fontButton.id = 'spe-font-toggle';
        fontButton.type = 'button';
        fontButton.className = 'btn spe-font-toggle';
        const host =
          bar.querySelector('.topbar-stats, .top-actions, .portal-nav-right, .bar-spacer, .nav-actions, .topbar-inner, .top-nav-inner') ||
          (bar.children.length === 1 && bar.firstElementChild.matches('div') ? bar.firstElementChild : bar);
        host.appendChild(fontButton);
      }
    }
  }

  // Przycisk Panelu Komfortu SPE (W3C COGA) umieszczany obok przełącznika czcionki SPE
  let comfortButton = document.getElementById('spe-comfort-toggle');
  if (!comfortButton && fontButton && fontButton.parentElement) {
    comfortButton = document.createElement('button');
    comfortButton.id = 'spe-comfort-toggle';
    comfortButton.type = 'button';
    comfortButton.className = fontButton.className;
    comfortButton.classList.add('spe-comfort-toggle');
    if (fontButton.dataset.compact !== undefined) comfortButton.dataset.compact = '';
    comfortButton.setAttribute('aria-expanded', 'false');
    comfortButton.setAttribute('aria-controls', 'spe-comfort-panel');
    comfortButton.setAttribute('aria-label', 'Panel Komfortu Nauki SPE');
    comfortButton.title = 'Panel Komfortu Nauki SPE: rozmiar tekstu, odstępy, tryb skupienia i lektor';
    comfortButton.textContent = comfortButton.dataset.compact !== undefined ? 'SPE' : 'Komfort SPE';
    fontButton.insertAdjacentElement('afterend', comfortButton);
  }

  // Budowa lekkiego, dostępnego Panelu Komfortu Nauki (SPE · W3C COGA) bez użycia innerHTML
  function makeEl(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'className') node.className = v;
      else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
    }
    children.forEach(ch => { if (ch !== null && ch !== undefined) node.append(ch); });
    return node;
  }

  let panel = document.getElementById('spe-comfort-panel');
  let optFont = null;
  let optSpacing = null;
  let optFocus = null;
  let scaleButtons = [];
  let speakBtn = null;
  let stopSpeakBtn = null;
  let speechStatus = null;
  let resetBtn = null;

  if (!panel && comfortButton) {
    const closeBtn = makeEl('button', {
      type: 'button',
      className: 'spe-panel-close',
      'aria-label': 'Zamknij panel komfortu SPE'
    }, '×');

    const titleEl = makeEl('p', { id: 'spe-panel-title', className: 'spe-panel-title' },
      makeEl('strong', {}, 'Komfort nauki (SPE · COGA)')
    );
    const headEl = makeEl('div', { className: 'spe-panel-head' }, titleEl, closeBtn);

    // 1. Rozmiar tekstu (100% / 115% / 130%)
    const scaleGroup = makeEl('div', {
      className: 'spe-scale-group',
      role: 'group',
      'aria-label': 'Rozmiar tekstu'
    });
    scaleButtons = VALID_SCALES.map(val => {
      const b = makeEl('button', {
        type: 'button',
        className: 'spe-scale-btn',
        'data-spe-scale-btn': val,
        'aria-pressed': String(val === '100')
      }, `${val}%`);
      scaleGroup.append(b);
      return b;
    });
    const scaleRow = makeEl('div', { className: 'spe-panel-section' },
      makeEl('span', { className: 'spe-section-label' }, 'Rozmiar tekstu'),
      scaleGroup
    );

    // 2. Przełączniki czytelności i skupienia
    function makeToggleRow(id, labelText, hintText) {
      const input = makeEl('input', { type: 'checkbox', id });
      const textWrap = makeEl('span', { className: 'spe-toggle-copy' },
        makeEl('strong', {}, labelText),
        makeEl('small', {}, hintText)
      );
      const row = makeEl('label', { className: 'spe-toggle-row', for: id }, input, textWrap);
      return { row, input };
    }

    const fontRow = makeToggleRow('spe-opt-font', 'Czcionka SPE (Atkinson)', 'Wyraźne litery I/l/1, b/d, 0/O');
    const spacingRow = makeToggleRow('spe-opt-spacing', 'Większe odstępy i bez kursywy', 'Sparowane odstępy liter, wyrazów i interlinii');
    const focusRow = makeToggleRow('spe-opt-focus', 'Tryb skupienia', 'Ukrywa boczne menu, ozdobniki i animacje');
    optFont = fontRow.input;
    optSpacing = spacingRow.input;
    optFocus = focusRow.input;

    const togglesWrap = makeEl('div', { className: 'spe-panel-section spe-toggles' },
      fontRow.row, spacingRow.row, focusRow.row
    );

    // 3. Lektor głosowy (Web Speech API pl-PL — lokalnie w przeglądarce)
    speakBtn = makeEl('button', { type: 'button', id: 'spe-opt-speak', className: 'spe-action-btn primary' }, 'Czytaj na głos');
    stopSpeakBtn = makeEl('button', { type: 'button', id: 'spe-opt-stop', className: 'spe-action-btn', hidden: '' }, 'Zatrzymaj');
    speechStatus = makeEl('p', { id: 'spe-speech-status', className: 'spe-speech-status', role: 'status', 'aria-live': 'polite' });
    const speechControls = makeEl('div', { className: 'spe-speech-row' }, speakBtn, stopSpeakBtn);
    const speechHint = makeEl('p', { className: 'spe-panel-hint' }, 'Zaznacz fragment tekstu lub kliknij, aby odsłuchać treść lekcji.');
    const speechWrap = makeEl('div', { className: 'spe-panel-section' },
      makeEl('span', { className: 'spe-section-label' }, 'Lektor głosowy (PL)'),
      speechControls,
      speechHint,
      speechStatus
    );

    // 4. Reset ustawień SPE
    resetBtn = makeEl('button', { type: 'button', id: 'spe-opt-reset', className: 'spe-reset-btn' }, 'Przywróć domyślne ustawienia SPE');
    const footEl = makeEl('div', { className: 'spe-panel-foot' }, resetBtn);

    panel = makeEl('section', {
      id: 'spe-comfort-panel',
      className: 'spe-comfort-panel',
      'aria-labelledby': 'spe-panel-title',
      hidden: ''
    }, headEl, scaleRow, togglesWrap, speechWrap, footEl);

    document.body.appendChild(panel);

    closeBtn.addEventListener('click', () => closePanel(true));
  }

  function updateComfortBadge() {
    if (!comfortButton) return;
    const activeCount = [
      document.body.classList.contains('spe-font'),
      (document.documentElement.dataset.speScale || '100') !== '100',
      document.body.classList.contains('spe-spacing'),
      document.body.classList.contains('spe-focus')
    ].filter(Boolean).length;
    comfortButton.classList.toggle('has-active', activeCount > 0);
    comfortButton.setAttribute(
      'aria-label',
      activeCount > 0 ? `Panel Komfortu Nauki SPE (aktywne ułatwienia: ${activeCount})` : 'Panel Komfortu Nauki SPE'
    );
  }

  function applyFont(value) {
    const enabled = value === 'on';
    document.documentElement.classList.toggle('spe-font', enabled);
    document.body.classList.toggle('spe-font', enabled);
    if (fontButton) {
      fontButton.setAttribute('aria-pressed', String(enabled));
      fontButton.setAttribute('aria-label', 'Czytelna czcionka SPE (Atkinson Hyperlegible)');
      fontButton.title = enabled
        ? 'Wyłącz czytelną czcionkę SPE (Atkinson Hyperlegible)'
        : 'Włącz czytelną czcionkę SPE (Atkinson Hyperlegible)';
      fontButton.textContent = fontButton.dataset.compact !== undefined ? 'Aa' : 'Czcionka SPE';
    }
    if (optFont) optFont.checked = enabled;
    updateComfortBadge();
  }

  function applyScale(value) {
    const safe = VALID_SCALES.includes(value) ? value : '100';
    if (safe === '100') delete document.documentElement.dataset.speScale;
    else document.documentElement.dataset.speScale = safe;
    scaleButtons.forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.speScaleBtn === safe));
    });
    updateComfortBadge();
    if (typeof positionPanel === 'function') positionPanel();
  }

  function applySpacing(value) {
    const enabled = value === 'on';
    document.documentElement.classList.toggle('spe-spacing', enabled);
    document.body.classList.toggle('spe-spacing', enabled);
    if (optSpacing) optSpacing.checked = enabled;
    updateComfortBadge();
  }

  let syncSidebarRef = null;
  function applyFocus(value) {
    const enabled = value === 'on';
    document.documentElement.classList.toggle('spe-focus', enabled);
    document.body.classList.toggle('spe-focus', enabled);
    if (enabled) document.body.classList.remove('menu-open');
    if (optFocus) optFocus.checked = enabled;
    if (typeof syncSidebarRef === 'function') syncSidebarRef();
    updateComfortBadge();
    if (typeof positionPanel === 'function') positionPanel();
  }

  // ===== Otwieranie, pozycjonowanie i zamykanie panelu =====
  function positionPanel() {
    if (!panel || !comfortButton || panel.hidden) return;
    const rect = comfortButton.getBoundingClientRect();
    const vw = window.innerWidth;
    const panelW = Math.min(336, vw - 24);
    const left = Math.max(12, Math.min(rect.right - panelW, vw - panelW - 12));
    const top = Math.max(12, Math.min(rect.bottom + 8, window.innerHeight - 200));
    panel.style.left = `${Math.round(left)}px`;
    panel.style.top = `${Math.round(top)}px`;
    panel.style.width = `${Math.round(panelW)}px`;
  }

  function openPanel() {
    if (!panel || !comfortButton) return;
    panel.hidden = false;
    comfortButton.setAttribute('aria-expanded', 'true');
    positionPanel();
    const firstCtrl = panel.querySelector('button, input');
    if (firstCtrl) firstCtrl.focus();
  }

  function closePanel(restoreFocus = false) {
    if (!panel || !comfortButton || panel.hidden) return;
    panel.hidden = true;
    comfortButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus) comfortButton.focus();
  }

  if (comfortButton && panel) {
    comfortButton.addEventListener('click', () => {
      if (panel.hidden) openPanel();
      else closePanel(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        closePanel(true);
      }
    });
    document.addEventListener('click', e => {
      if (panel.hidden) return;
      if (panel.contains(e.target) || comfortButton.contains(e.target)) return;
      closePanel(false);
    });
    window.addEventListener('resize', positionPanel);
  }

  // ===== Lektor głosowy (Web Speech API, pl-PL, bezpieczne dzielenie na zdania) =====
  let speechSession = 0;
  let speaking = false;

  function setSpeakingUI(active, msg) {
    speaking = active;
    if (speakBtn) speakBtn.textContent = active ? 'Czytam…' : 'Czytaj na głos';
    if (speakBtn) speakBtn.disabled = active;
    if (stopSpeakBtn) stopSpeakBtn.hidden = !active;
    if (speechStatus && msg !== undefined) speechStatus.textContent = msg;
  }

  function stopSpeech(announce = false) {
    speechSession++;
    try {
      if ('speechSynthesis' in window && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch {}
    setSpeakingUI(false, announce ? 'Zatrzymano lektora.' : '');
  }

  function extractReadableText() {
    const sel = window.getSelection ? window.getSelection().toString().trim() : '';
    if (sel.length >= 3) return { text: sel, fromSelection: true };

    const root = document.querySelector('main') || document.body;
    const clone = root.cloneNode(true);
    clone.querySelectorAll('script, style, noscript, svg, nav, [hidden], [aria-hidden="true"], #spe-comfort-panel, .skip, .skip-link, .portal-skip, .toast').forEach(n => n.remove());
    const raw = (clone.textContent || '').replace(/\s+/g, ' ').trim();
    return { text: raw, fromSelection: false };
  }

  function splitIntoChunks(text, maxLen = 360) {
    const sentences = text.split(/(?<=[.!?…:;])\s+/).filter(Boolean);
    const chunks = [];
    let buf = '';
    for (const s of sentences) {
      if ((buf + ' ' + s).trim().length <= maxLen) {
        buf = (buf + ' ' + s).trim();
      } else {
        if (buf) chunks.push(buf);
        if (s.length <= maxLen) {
          buf = s;
        } else {
          for (let i = 0; i < s.length; i += maxLen) chunks.push(s.slice(i, i + maxLen));
          buf = '';
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks.slice(0, 60);
  }

  function startSpeech() {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      setSpeakingUI(false, 'Twoja przeglądarka nie obsługuje lektora głosowego.');
      return;
    }
    const { text, fromSelection } = extractReadableText();
    if (!text) {
      setSpeakingUI(false, 'Brak tekstu do odczytania na tej stronie.');
      return;
    }
    stopSpeech(false);
    const mySession = ++speechSession;
    const chunks = splitIntoChunks(text);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const plVoice = voices.find(v => /^pl([-_]|$)/i.test(v.lang)) || null;

    setSpeakingUI(true, fromSelection ? 'Czytam zaznaczony fragment…' : 'Czytam treść strony…');

    let idx = 0;
    const speakNext = () => {
      if (mySession !== speechSession) return;
      if (idx >= chunks.length) {
        setSpeakingUI(false, 'Zakończono odczyt.');
        return;
      }
      const utt = new SpeechSynthesisUtterance(chunks[idx++]);
      utt.lang = 'pl-PL';
      utt.rate = 0.95;
      if (plVoice) utt.voice = plVoice;
      utt.onend = () => { if (mySession === speechSession) speakNext(); };
      utt.onerror = () => {
        if (mySession === speechSession) setSpeakingUI(false, 'Przerwano odczyt głosowy.');
      };
      try {
        window.speechSynthesis.speak(utt);
      } catch {
        setSpeakingUI(false, 'Nie udało się uruchomić lektora.');
      }
    };
    speakNext();
  }

  if (speakBtn) speakBtn.addEventListener('click', startSpeech);
  if (stopSpeakBtn) stopSpeakBtn.addEventListener('click', () => stopSpeech(true));
  window.addEventListener('hashchange', () => { if (speaking) stopSpeech(false); });
  window.addEventListener('beforeunload', () => { if (speaking) stopSpeech(false); });

  // ===== Wczytanie zapisanych preferencji =====
  let initialTheme = readStore(KEYS.theme);
  if (!initialTheme) {
    initialTheme = readStore('html-theme');
    if (initialTheme) writeStore(KEYS.theme, initialTheme);
  }
  const initialFont = readStore(KEYS.font);
  const initialScale = readStore(KEYS.scale) || '100';
  const initialSpacing = readStore(KEYS.spacing);
  const initialFocus = readStore(KEYS.focus);

  // ===== Zdarzenia kontrolek =====
  if (button) {
    button.addEventListener('click', () => {
      const value = document.body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(value);
      writeStore(KEYS.theme, value);
    });
  }

  if (fontButton) {
    fontButton.addEventListener('click', () => {
      const value = document.body.classList.contains('spe-font') ? 'off' : 'on';
      applyFont(value);
      writeStore(KEYS.font, value);
    });
  }

  if (optFont) {
    optFont.addEventListener('change', () => {
      const value = optFont.checked ? 'on' : 'off';
      applyFont(value);
      writeStore(KEYS.font, value);
    });
  }

  scaleButtons.forEach(b => {
    b.addEventListener('click', () => {
      const val = b.dataset.speScaleBtn || '100';
      applyScale(val);
      writeStore(KEYS.scale, val);
    });
  });

  if (optSpacing) {
    optSpacing.addEventListener('change', () => {
      const value = optSpacing.checked ? 'on' : 'off';
      applySpacing(value);
      writeStore(KEYS.spacing, value);
    });
  }

  if (optFocus) {
    optFocus.addEventListener('change', () => {
      const value = optFocus.checked ? 'on' : 'off';
      applyFocus(value);
      writeStore(KEYS.focus, value);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      stopSpeech(false);
      applyFont('off');
      applyScale('100');
      applySpacing('off');
      applyFocus('off');
      writeStore(KEYS.font, 'off');
      writeStore(KEYS.scale, '100');
      writeStore(KEYS.spacing, 'off');
      writeStore(KEYS.focus, 'off');
      if (speechStatus) speechStatus.textContent = 'Przywrócono domyślne ustawienia SPE.';
    });
  }

  // ===== Dostępność menu mobilnego i trybu skupienia w portalu =====
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar && menuBtn && document.body.classList.contains('portal-shell')) {
    menuBtn.setAttribute('aria-controls', 'sidebar');
    const mq = window.matchMedia('(max-width: 800px)');
    const syncSidebar = () => {
      const focusActive = document.body.classList.contains('spe-focus');
      const open = !focusActive && document.body.classList.contains('menu-open');
      const hiddenOnMobile = mq.matches && !open;
      sidebar.inert = focusActive || hiddenOnMobile;
      menuBtn.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
      if (backdrop) backdrop.hidden = !(mq.matches && open);
    };
    syncSidebarRef = syncSidebar;
    syncSidebar();
    mq.addEventListener('change', syncSidebar);
    new MutationObserver(syncSidebar).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  applyTheme(initialTheme);
  applyFont(initialFont);
  applyScale(initialScale);
  applySpacing(initialSpacing);
  applyFocus(initialFocus);

  window.addEventListener('storage', e => {
    if (e.key === KEYS.theme || e.key === null) applyTheme(e.key === null ? readStore(KEYS.theme) : e.newValue);
    if (e.key === KEYS.font || e.key === null) applyFont(e.key === null ? readStore(KEYS.font) : e.newValue);
    if (e.key === KEYS.scale || e.key === null) applyScale(e.key === null ? (readStore(KEYS.scale) || '100') : e.newValue);
    if (e.key === KEYS.spacing || e.key === null) applySpacing(e.key === null ? readStore(KEYS.spacing) : e.newValue);
    if (e.key === KEYS.focus || e.key === null) applyFocus(e.key === null ? readStore(KEYS.focus) : e.newValue);
  });
})();
