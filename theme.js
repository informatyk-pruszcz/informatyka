// Wszystkie podstrony korzystają z ustawienia motywu i czytelnej czcionki SPE, także w drugiej karcie.
(() => {
  const themeKey = 'informatyka-theme';
  const fontKey = 'informatyka-spe-font';
  const button = document.getElementById('theme');

  const supportsDark = Boolean(
    button ||
    document.body.classList.contains('portal-shell') ||
    document.body.classList.contains('portal-editor') ||
    document.body.dataset.lessonUi ||
    document.body.hasAttribute('data-supports-dark') ||
    document.querySelector('link[href*="lesson-theme.css"]')
  );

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

  function applyFont(value) {
    const enabled = value === 'on';
    document.documentElement.classList.toggle('spe-font', enabled);
    document.body.classList.toggle('spe-font', enabled);
    if (!fontButton) return;
    fontButton.setAttribute('aria-pressed', String(enabled));
    fontButton.setAttribute('aria-label', 'Czytelna czcionka SPE (Atkinson Hyperlegible)');
    fontButton.title = enabled
      ? 'Wyłącz czytelną czcionkę SPE (Atkinson Hyperlegible)'
      : 'Włącz czytelną czcionkę SPE (Atkinson Hyperlegible)';
    fontButton.textContent = fontButton.dataset.compact !== undefined ? 'Aa' : 'Czcionka SPE';
  }

  let initialTheme;
  let initialFont;
  try {
    initialTheme = localStorage.getItem(themeKey);
    if (!initialTheme) {
      initialTheme = localStorage.getItem('html-theme');
      if (initialTheme) localStorage.setItem(themeKey, initialTheme);
    }
    initialFont = localStorage.getItem(fontKey);
  } catch {}

  applyTheme(initialTheme);
  applyFont(initialFont);

  if (button) {
    button.addEventListener('click', () => {
      const value = document.body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(value);
      try { localStorage.setItem(themeKey, value); } catch {}
    });
  }

  if (fontButton) {
    fontButton.addEventListener('click', () => {
      const value = document.body.classList.contains('spe-font') ? 'off' : 'on';
      applyFont(value);
      try { localStorage.setItem(fontKey, value); } catch {}
    });
  }

  window.addEventListener('storage', e => {
    if (e.key === themeKey || e.key === null) applyTheme(e.newValue);
    if (e.key === fontKey || e.key === null) applyFont(e.newValue);
  });

  // Dostępność menu mobilnego portalu: wykluczenie ukrytego #sidebar z kolejności Tab (inert) oraz tło przyciemniające.
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar && menuBtn && document.body.classList.contains('portal-shell')) {
    menuBtn.setAttribute('aria-controls', 'sidebar');
    const mq = window.matchMedia('(max-width: 800px)');
    const syncSidebar = () => {
      const open = document.body.classList.contains('menu-open');
      const hiddenOnMobile = mq.matches && !open;
      sidebar.inert = hiddenOnMobile;
      menuBtn.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
      if (backdrop) backdrop.hidden = !(mq.matches && open);
    };
    syncSidebar();
    mq.addEventListener('change', syncSidebar);
    new MutationObserver(syncSidebar).observe(document.body, {attributes: true, attributeFilter: ['class']});
  }
})();
