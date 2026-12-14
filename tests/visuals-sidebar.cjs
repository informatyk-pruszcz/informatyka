/**
 * Test E2E i WCAG 2.1 AA dla nowego minimalistycznego UI, drzewa klas w #sidebar
 * oraz 4 interaktywnych wizualizacji 3D i wykresów na żywo (offline, SPE/ZPE).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const axePath = require.resolve('axe-core/axe.min.js');

(async () => {
  const { startServer } = await import('../scripts/serve.mjs');
  const server = await startServer();
  const base = server.url;
  const exe =
    process.env.BROWSER_EXE ||
    (process.platform === 'win32' && fs.existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe')
      ? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
      : undefined);

  const browser = await chromium.launch({ ...(exe ? { executablePath: exe } : {}), headless: true });

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    const errors = [];
    const externalHosts = [];
    const failedLocal = [];

    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
    });
    page.on('request', (req) => {
      const u = req.url();
      if (/^https?:\/\//i.test(u)) {
        const host = new URL(u).hostname;
        if (host !== '127.0.0.1' && host !== 'localhost') externalHosts.push(u);
      }
    });
    page.on('response', (res) => {
      const u = res.url();
      if (/^https?:\/\/(127\.0\.0\.1|localhost)/.test(u) && res.status() >= 400) {
        failedLocal.push(`${res.status()} ${u}`);
      }
    });

    // 1. #home: domyślnie zwinięte klasy w #sidebar, brak przewijania paska na 1280x720
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.locator('.grade-grid').waitFor();
    const collapsedCheck = await page.evaluate(() => {
      const panels = [...document.querySelectorAll('.sidebar-grade-panel')];
      const sb = document.getElementById('sidebar');
      return {
        count: panels.length,
        allHidden: panels.every((p) => p.hidden),
        sbScroll: sb.scrollHeight <= sb.clientHeight + 2,
      };
    });
    assert.equal(collapsedCheck.count, 5, 'Powinno być 5 klas w #sidebar');
    assert.equal(collapsedCheck.allHidden, true, 'Wszystkie podlisty klas powinny być domyślnie zwinięte');
    assert.equal(collapsedCheck.sbScroll, true, 'Pasek boczny na #home nie powinien się przewijać przy 1280x720');

    // Rozwiń Klasę VII -> Notatki z lekcji -> kliknij temat 3.3
    await page.locator('[data-grade-toggle="7"]').click();
    await page.locator('#sidebar-grade-panel-7').waitFor({ state: 'visible' });
    const g7Panel = page.locator('#sidebar-grade-panel-7');
    await g7Panel.locator('[data-subgroup="notes"] summary').click();
    await g7Panel.locator('[data-subgroup="tasks"] summary').click();
    assert.ok((await g7Panel.locator('.sidebar-sublist a').count()) > 10);
    await g7Panel.locator('a[href="#item/topic-7-3-3"]').click();
    await page.waitForFunction(() => location.hash === '#item/topic-7-3-3');

    // 2. Testuj wszystkie 4 moduły wizualizacji (R-26 / R-35: kliknięcie każdej kontrolki zmienia stan)
    // Moduł 1A: Model 3D podpórki (topic-7-3-3)
    await page.locator('.viz-panel canvas.viz-canvas').waitFor({ state: 'visible' });
    const cadBefore = await page.locator('#cad-readout').textContent();
    await page.locator('#cad-w').fill('80');
    await page.locator('#cad-w').dispatchEvent('input');
    const cadAfter = await page.locator('#cad-readout').textContent();
    assert.notEqual(cadBefore, cadAfter, 'Suwak szerokości bryły 3D nie zmienił odczytu');
    await page.locator('[data-view="top"]').click();
    await page.locator('#cad-rot-l').click();
    await page.locator('#cad-pause').click();

    // Moduł 1B: Warstwy 3D (topic-4-3-3)
    await page.goto(base + '#item/topic-4-3-3', { waitUntil: 'networkidle' });
    await page.locator('#lay-spread').waitFor({ state: 'visible' });
    await page.locator('#lay-spread').fill('95');
    await page.locator('#lay-spread').dispatchEvent('input');
    await page.locator('#lay-rot-front').click();
    assert.equal(await page.locator('#lay-spread').inputValue(), '0');

    // Moduł 2: Model 3D podzespołów komputera (topic-4-1-1)
    await page.goto(base + '#item/topic-4-1-1', { waitUntil: 'networkidle' });
    await page.locator('#pc-parts-btns').waitFor({ state: 'visible' });
    await page.locator('[data-part="ram"]').click();
    assert.match(await page.locator('#pc-readout').textContent(), /Pamięć RAM/);
    await page.locator('#pc-flow-btn').click();
    await page.locator('#pc-reset-btn').click();

    // Moduł 3A: Dynamiczne wykresy Excel (topic-6-2-3)
    await page.goto(base + '#item/topic-6-2-3', { waitUntil: 'networkidle' });
    await page.locator('#chart-formulas').waitFor({ state: 'visible' });
    const fBefore = await page.locator('#chart-formulas').textContent();
    await page.locator('#chart-row-0').fill('350');
    await page.locator('#chart-row-0').dispatchEvent('input');
    assert.notEqual(fBefore, await page.locator('#chart-formulas').textContent(), 'Suwak wykresu nie przeliczył =SUMA');
    await page.locator('[data-chart="pie"]').click();
    assert.ok((await page.locator('.viz-svg-stage path').count()) === 4, 'Wykres kołowy powinien mieć 4 wycinki');

    // Moduł 3B: Sortowanie przez wybór (topic-8-2-5)
    await page.goto(base + '#item/topic-8-2-5', { waitUntil: 'networkidle' });
    await page.locator('#algo-step').waitFor({ state: 'visible' });
    const aBefore = await page.locator('#algo-readout').textContent();
    await page.locator('#algo-step').click();
    assert.notEqual(aBefore, await page.locator('#algo-readout').textContent());
    await page.locator('#algo-shuffle').click();
    await page.locator('#algo-reset').click();

    // Moduł 4A: Sieć LAN / Internet (topic-7-1-2)
    await page.goto(base + '#item/topic-7-1-2', { waitUntil: 'networkidle' });
    await page.locator('#net-cable-off').waitFor({ state: 'visible' });
    await page.locator('#net-cable-off').check();
    await page.locator('#net-www-btn').click();
    assert.match(await page.locator('#net-readout').textContent(), /kabel do Internetu jest odpięty/);
    await page.locator('#net-lan-btn').click();
    assert.match(await page.locator('#net-readout').textContent(), /Drukarka LAN/);

    // Moduł 4B: Karty binarne 8-4-2-1 (topic-7-1-1) + zapis do Mojego postępu
    await page.goto(base + '#item/topic-7-1-1', { waitUntil: 'networkidle' });
    await page.locator('#bin-cards').waitFor({ state: 'visible' });
    await page.locator('#bin-cards button').nth(1).click(); // 1011 (11) -> 1111 (15)
    assert.match(await page.locator('#bin-readout').textContent(), /1111₂.*15/);
    await page.locator('#bin-mode-btn').click();
    assert.equal(await page.locator('#bin-cards button').count(), 8);

    // Zapis w inf_pruszcz_viz_v1 i obecność w oknie „Mój postęp”
    await page.reload({ waitUntil: 'networkidle' });
    await page.locator('#student-progress-btn').click();
    await page.locator('#dialog[open]').waitFor({ state: 'visible' });
    assert.match(await page.locator('.prog-list').textContent(), /Wizualizacje 3D i Wykresy/);
    await page.locator('#close-dialog').click();

    // 3. Mobile drawer (390x844) + Escape + brak poziomego przewijania + axe-core WCAG 2.1 AA
    const auditRoutes = ['', '#item/topic-7-3-3', '#item/topic-6-2-3', '#item/topic-7-1-1', '#item/topic-4-1-1'];
    const modes = [
      { name: 'light', dark: false, spe: false },
      { name: 'dark', dark: true, spe: false },
      { name: 'spe', dark: false, spe: true },
    ];

    for (const vp of [
      { width: 1366, height: 900 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(vp);
      for (const mode of modes) {
        for (const hash of auditRoutes) {
          await page.goto(base + hash, { waitUntil: 'networkidle' });
          await page.waitForSelector(hash ? '.viz-panel' : '.grade-grid');
          await page.evaluate(({ dark, spe }) => {
            localStorage.setItem('informatyka-theme', dark ? 'dark' : 'light');
            localStorage.setItem('informatyka-spe-font', spe ? 'on' : 'off');
            localStorage.setItem('informatyka-spe-scale', spe ? '115' : '100');
            localStorage.setItem('informatyka-spe-focus', spe ? 'on' : 'off');
            window.dispatchEvent(new StorageEvent('storage', { key: null }));
          }, mode);
          await page.waitForTimeout(160);

          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.ok(overflow <= 0, `Poziomy overflow (${overflow} px) dla ${hash || '#home'} przy ${vp.width}px [${mode.name}]`);

          await page.addScriptTag({ path: axePath });
          const violations = await page.evaluate(async () => {
            const res = await axe.run(document, {
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
            });
            return res.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }));
          });
          assert.deepEqual(
            violations,
            [],
            `Naruszenia axe-core na ${hash || '#home'} (${vp.width}px, ${mode.name}): ${JSON.stringify(violations)}`
          );
        }
      }
    }

    // Sprawdź obsługę mobilnej szuflady na 390x844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      localStorage.setItem('informatyka-spe-focus', 'off');
      window.dispatchEvent(new StorageEvent('storage', { key: 'informatyka-spe-focus' }));
    });
    await page.locator('#menu').click();
    assert.equal(await page.evaluate(() => document.body.classList.contains('menu-open')), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.body.classList.contains('menu-open')), false);

    assert.deepEqual(externalHosts, [], `Wykryto zewnętrzne żądania CDN: ${externalHosts.join(', ')}`);
    assert.deepEqual(failedLocal, [], `Błędy HTTP na lokalnych zasobach: ${failedLocal.join(', ')}`);
    assert.deepEqual(errors, [], `Błędy JS/konsoli: ${errors.join(' | ')}`);

    console.log('PASS: UI minimalistyczne, drzewo klas w #sidebar, 4 wizualizacje 3D/wykresy, SPE, 0 CDN, 0 px overflow, 0 naruszeń WCAG 2.1 AA.');
  } finally {
    await browser.close();
    await server.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
