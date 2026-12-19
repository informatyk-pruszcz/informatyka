/* Test merytoryczny danych oraz przejścia ucznia w przeglądarce.
 * Uruchom: node tests/contest.cjs (lub z BASE_URL / BROWSER_EXE). */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-zadania-2024-2026.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-zadania-rozszerzone.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-zadania-zpe.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-podpowiedzi.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-algorytmy-python.js'), 'utf8'), context);
const { tasks, stages } = context.window.KURATORYJNY_2024_2026;
const { tasks: extraTasks, stages: extraStages } = context.window.KURATORYJNY_EXTRA;
const { tasks: zpeTasks, stages: zpeStages } = context.window.KURATORYJNY_ZPE;
const hintsMap = context.window.KURATORYJNY_HINTS;
const pythonAlgo = context.window.KURATORYJNY_PYTHON_ALGO;
// Walidacja 32 algorytmów Pythona (Paczka 1 + 2 + 3: komplet 32/32 pełnych pakietów 5-członowych) i notatnika Google Colab
assert.ok(pythonAlgo && Array.isArray(pythonAlgo.algorithms), 'Brak KURATORYJNY_PYTHON_ALGO.algorithms');
assert.equal(pythonAlgo.algorithms.length, 32, 'Wymagane dokładnie 32 algorytmy Pythona');
assert.equal(new Set(pythonAlgo.algorithms.map(a => a.id)).size, 32, 'Unikalne ID algorytmów Pythona');
for (const a of pythonAlgo.algorithms) {
  assert.ok(a.id && a.title && a.summary && a.complexity && a.level, `${a.id}: brak metadanych lub poziomu`);
  assert.ok(['Rejon', 'Rejon + Woj.', 'Wojewódzki', 'Finał'].includes(a.level), `${a.id}: nieznany poziom ${a.level}`);
  assert.ok(Array.isArray(a.steps) && a.steps.length >= 4, `${a.id}: brak listy kroków steps`);
  assert.ok(a.flowchart && Array.isArray(a.flowchart.nodes) && a.flowchart.nodes.length >= 5, `${a.id}: brak węzłów schematu blokowego`);
  assert.ok(Array.isArray(a.flowchart.edges) && a.flowchart.edges.length >= 4, `${a.id}: brak krawędzi schematu blokowego`);
  const nodeIds = new Set(a.flowchart.nodes.map(n => n.id));
  assert.equal(nodeIds.size, a.flowchart.nodes.length, `${a.id}: zduplikowane ID bloków`);
  assert.ok(a.flowchart.nodes.some(n => n.type === 'oval' && n.text.join(' ').includes('START')), `${a.id}: brak owalu START`);
  assert.ok(a.flowchart.nodes.some(n => n.type === 'oval' && n.text.join(' ').includes('STOP')), `${a.id}: brak owalu STOP`);
  for (const n of a.flowchart.nodes) {
    assert.ok(typeof n.explain === 'string' && n.explain.trim().length >= 8, `${a.id}/${n.id}: brak explain`);
    assert.ok(!/\u2014/.test(n.text.join(' ') + n.explain), `${a.id}/${n.id}: niedozwolony em-dash`);
  }
  for (const e of a.flowchart.edges) {
    assert.ok(nodeIds.has(e.from) && nodeIds.has(e.to), `${a.id}: błędna krawędź ${e.from}->${e.to}`);
  }
  assert.ok(typeof pythonAlgo.renderFlowchartSvg === 'function' && pythonAlgo.renderFlowchartSvg(a, { interactive: true }).includes('py-flow-svg'), `${a.id}: renderFlowchartSvg`);
  assert.ok(typeof pythonAlgo.renderTextFlowchart === 'function' && pythonAlgo.renderTextFlowchart(a).includes('START'), `${a.id}: renderTextFlowchart`);

  const svgFile = `algo-${String(a.num).padStart(2, '0')}-${a.id}.svg`;
  const svgPath = path.join(root, 'konkursy/img', svgFile);
  assert.ok(fs.existsSync(svgPath) && fs.statSync(svgPath).size > 200, `${a.id}: brak pliku SVG ${svgFile}`);
  const svgContent = fs.readFileSync(svgPath, 'utf8');
  assert.ok(svgContent.startsWith('<svg '), `${svgFile}: brak nagłówka <svg`);
  assert.ok(!/<script|<foreignObject|\bon[a-z]+\s*=|id="arrow"|\u2014/i.test(svgContent), `${svgFile}: niedozwolona konstrukcja SVG`);

  assert.ok(Array.isArray(a.howToRun) && a.howToRun.length >= 2, `${a.id}: brak instrukcji howToRun`);
  assert.ok(Array.isArray(a.inputs) && a.inputs.length >= 1, `${a.id}: brak pól wejściowych inputs`);
  assert.ok(Array.isArray(a.presets) && a.presets.length >= 2, `${a.id}: brak zestawów testowych presets`);
  assert.ok(/\bdef\s+[a-z0-9_]+\s*\(/i.test(a.code) && /input\(/.test(a.code) && /#/.test(a.code), `${a.id}: kod musi zawierać def, input() i komentarze #`);
  assert.ok(!/^\s*(import|from)\s+/m.test(a.code), `${a.id}: niedozwolony import w kodzie początkującego`);
  assert.ok(!/\u2014/.test(a.title + a.summary + a.code + a.howToRun.join('') + a.steps.join('')), `${a.id}: niedozwolony em-dash`);

  assert.ok(typeof a.whenToUse === 'string' && a.whenToUse.trim().length >= 20, `${a.id}: brak whenToUse`);
  assert.ok(Array.isArray(a.pitfalls) && a.pitfalls.length >= 3, `${a.id}: wymagane min. 3 pułapki w pitfalls`);
  assert.ok(a.dryRun && Array.isArray(a.dryRun.headers) && Array.isArray(a.dryRun.rows) && a.dryRun.rows.length >= 2, `${a.id}: brak tabeli dryRun`);
  assert.ok(a.code.includes('# UWAGA KONKURSOWA:'), `${a.id}: brak komentarza # UWAGA KONKURSOWA:`);
  assert.ok(!/\u2014/.test(a.whenToUse + JSON.stringify(a.pitfalls) + JSON.stringify(a.dryRun)), `${a.id}: niedozwolony em-dash w sekcjach dodatkowych`);
}
const nbPath = path.join(root, 'notebooks/algorytmy-konkursowe.ipynb');
const nbJson = JSON.parse(fs.readFileSync(nbPath, 'utf8'));
assert.equal(nbJson.nbformat, 4);
assert.equal(nbJson.cells.length, 65, 'Notatnik .ipynb powinien mieć 1 wstęp + 32*2 komórek');
for (const a of pythonAlgo.algorithms) {
  const svgFile = `algo-${String(a.num).padStart(2, '0')}-${a.id}.svg`;
  const mdCell = nbJson.cells.find(c => c.cell_type === 'markdown' && c.metadata?.id === `algo-md-${a.num}`);
  assert.ok(mdCell, `${a.id}: brak komórki algo-md-${a.num}`);
  const mdSrc = mdCell.source.join('');
  assert.ok(mdSrc.includes('### Lista kroków') && mdSrc.includes('### Schemat blokowy'), `${a.id}: brak listy kroków lub schematu w .ipynb`);
  assert.ok(mdSrc.includes(svgFile) && mdSrc.includes('<details>'), `${a.id}: brak obrazu ${svgFile} lub sekcji <details> w .ipynb`);
  assert.ok(mdSrc.includes('### Pułapki i przypadki brzegowe') && mdSrc.includes('### Śledzenie krok po kroku (dry run)'), `${a.id}: brak pułapek lub dry run w .ipynb`);
  assert.ok(nbJson.cells.some(c => c.cell_type === 'code' && c.source.join('').includes(a.code.split('\n')[0])), `${a.id}: brak komórki kodu w .ipynb`);
}
const html = fs.readFileSync(path.join(root, 'konkursy/kuratoryjny-trener.html'), 'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(inline);
vm.runInNewContext(inline.split('// --- STAN APLIKACJI')[0] + ';window.testBank = BANK;', context);
const all = context.window.testBank;
assert.equal(tasks.length, 152);
assert.equal(extraTasks.length, 165, 'Wymagane dokładnie 165 zadań w KURATORYJNY_EXTRA');
assert.equal(extraTasks.filter(q => q.stage === 'rejonowy20').length, 32);
assert.equal(extraTasks.filter(q => q.stage === 'final20').length, 16);
assert.equal(extraTasks.filter(q => q.stage === 'rejonowy21').length, 26);
assert.equal(extraTasks.filter(q => q.stage === 'final21').length, 16);
assert.equal(extraTasks.filter(q => ['rejonowy22', 'final22', 'rejonowy23', 'final23'].includes(q.stage)).length, 23);
assert.equal(extraTasks.filter(q => q.stage === 'slask26_27').length, 18);
assert.equal(zpeTasks.length, 26, 'Wymagane dokładnie 26 zadań w KURATORYJNY_ZPE');
assert.equal(zpeTasks.filter(q => q.stage === 'szkolny_zpe').length, 8);
assert.equal(zpeTasks.filter(q => q.stage === 'rejonowy_zpe').length, 10);
assert.equal(zpeTasks.filter(q => q.stage === 'final_zpe').length, 8);
assert.equal(all.length, 405);
assert.equal(new Set(all.map(q => q.id)).size, all.length, 'Unikalne ID, także wobec starszej bazy');
const allPdfStages = {
  ...stages,
  ...Object.fromEntries(Object.entries(extraStages).filter(([, source]) => source && source.file))
};
assert.equal(Object.keys(allPdfStages).length, 16, 'Wymagane 16 pomorskich arkuszy PDF (8 historycznych + 8 z 2024-2026)');
for (const [stage, source] of Object.entries(allPdfStages)) {
  assert.ok(all.filter(q => q.stage === stage).length >= 10, `Zbyt mało zadań dla etapu ${stage}`);
  const pdf = fs.readFileSync(path.join(root, 'konkursy/arkusze', source.file));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
}
assert.equal(extraStages.slask26_27?.file, undefined, 'slask26_27 nie może mieć lokalnego pliku PDF');
assert.ok(extraStages.slask26_27?.sourceNote, 'slask26_27 musi mieć sourceNote');
const legacyNoteIds = new Set(['rej22_10', 'rej22_15', 'rej22_21', 'rej23_10', 'rej23_11', 'rej23_13']);
for (const q of tasks) {
  assert.ok(q.hint && q.explain && q.source.page >= 2);
  assert.ok(['bin','algo','excel','hw','app','logic'].includes(q.cat));
  assert.equal(q.source.file, stages[q.stage].file);
  if (q.options) {
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
  } else assert.ok(q.accepted.length && q.accepted.every(a => a.length));
}
for (const q of extraTasks) {
  assert.ok(q.hint && q.explain, `${q.id}: brak hint lub explain`);
  assert.ok(['bin','algo','excel','hw','app','logic'].includes(q.cat), `${q.id}: nieznana kategoria`);
  if (q.stage === 'slask26_27') {
    assert.equal(q.source, undefined, `${q.id}: etap bez PDF nie może mieć item.source`);
    assert.ok(typeof q.sourceNote === 'string' && q.sourceNote.includes('WOM Rybnik II st.'), `${q.id}: brak etykiety WOM Rybnik II st.`);
  } else if (legacyNoteIds.has(q.id)) {
    assert.ok(typeof q.sourceNote === 'string' && q.sourceNote.length > 0, `${q.id}: brak sourceNote`);
  } else {
    assert.equal(q.source?.file, allPdfStages[q.stage]?.file, `${q.id}: błędny source.file`);
    assert.ok(Number.isInteger(q.source?.page) && q.source.page >= 1 && q.source.page <= 12, `${q.id}: niepoprawna strona PDF`);
  }
  if (q.options) {
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, `${q.id}: błędny indeks correct`);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
  } else {
    assert.ok(Array.isArray(q.accepted) && q.accepted.length && q.accepted.every(a => String(a).length > 0), `${q.id}: puste accepted`);
  }
  assert.ok(!/\u2014/.test(q.q + q.explain + q.hint + (q.sourceNote || '')), `${q.id}: niedozwolony znak em-dash`);
}
for (const q of zpeTasks) {
  assert.ok(q.hint && q.explain, `${q.id}: brak hint lub explain`);
  assert.ok(['bin','algo','excel','hw','app','logic'].includes(q.cat), `${q.id}: nieznana kategoria`);
  assert.ok(Boolean(zpeStages[q.stage]), `${q.id}: nieznany etap ZPE`);
  assert.equal(q.source, undefined, `${q.id}: zadanie ZPE nie może mieć item.source (PDF)`);
  assert.ok(typeof q.sourceNote === 'string' && q.sourceNote.includes('ZPE'), `${q.id}: brak etykiety ZPE w sourceNote`);
  if (q.options) {
    assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, `${q.id}: błędny indeks correct`);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
  } else {
    assert.ok(Array.isArray(q.accepted) && q.accepted.length && q.accepted.every(a => String(a).length > 0), `${q.id}: puste accepted`);
  }
  assert.ok(!/\u2014/.test(q.q + q.explain + q.hint + (q.sourceNote || '')), `${q.id}: niedozwolony znak em-dash`);
}
for (const reqVisId of ['rej20_8', 'fin20_12', 'rej21_8', 'rej21_9', 'fin21_5', 'rej22_22', 'rej23_10', 'rej23_18', 'fin23_12', 'ark_rejonowy24_12_a', 'ark_rejonowy26_18', 'ark_slask26_27_4', 'rej21_3', 'rej22_21', 'ark_slask26_27_28', 'rej21_4', 'ark_slask26_27_19', 'zpe_szk_7', 'zpe_szk_8', 'zpe_rej_3', 'zpe_rej_4', 'zpe_rej_7', 'zpe_rej_9', 'zpe_rej_10', 'zpe_fin_2', 'zpe_fin_3', 'zpe_fin_5', 'zpe_fin_6', 'zpe_fin_7']) {
  assert.ok(all.find(q => q.id === reqVisId)?.visual, `${reqVisId}: wymagane pole visual`);
}

// Walidacja statyczna 2-stopniowych podpowiedzi dla wszystkich 405 zadań
assert.equal(Object.keys(hintsMap).length, 405, 'Wymagane dokładnie 405 wpisów w KURATORYJNY_HINTS');
for (const q of all) {
  const h = hintsMap[q.id];
  assert.ok(h, `Brak wpisu podpowiedzi dla ${q.id}`);
  assert.ok(Array.isArray(q.hints) && q.hints.length === 2, `${q.id}: brak scalonych 2 wskazówek`);
  assert.ok(q.hints[0].trim().length >= 15 && q.hints[1].trim().length >= 15, `${q.id}: zbyt krótkie wskazówki`);
  assert.notEqual(q.hints[0].trim(), q.hints[1].trim(), `${q.id}: identyczne hint1 i hint2`);
  for (const field of [q.hints[0], q.hints[1], q.keyNote || '']) {
    assert.ok(!/<script|\bon[a-z0-9_]+\s*=|javascript\s*:/i.test(field), `${q.id}: niebezpieczny kod w podpowiedzi`);
  }
}
assert.ok(all.find(q => q.id === 'ark_rejonowy26_16')?.accepted?.includes('CV'), 'ark_rejonowy26_16 powinno akceptować CV wg klucza I 2026');
assert.ok(all.find(q => q.id === 'ark_szkolny25_12_c')?.accepted?.includes('bit'), 'ark_szkolny25_12_c powinno akceptować bit wg klucza XI 2025');
assert.ok(all.find(q => q.id === 'rej22_25')?.accepted?.includes('50 mbps'), 'rej22_25 powinno akceptować 50 mbps');

// Walidacja statyczna pól item.visual dla całej bazy 214 zadań
const VALID_VISUAL_TYPES = new Set(['image', 'excel', 'scratch', 'svg', 'group']);
const seenSvgIds = new Set();
const visualTypesFound = new Set();

function collectVisualTypes(visual, out = new Set()) {
  if (!visual) return out;
  out.add(visual.type);
  if (visual.type === 'group' && Array.isArray(visual.items)) {
    for (const sub of visual.items) collectVisualTypes(sub, out);
  }
  return out;
}

function validateVisualEntry(qid, visual, isTopLevel = true) {
  assert.ok(visual && typeof visual === 'object', `${qid}: visual musi być obiektem`);
  assert.ok(VALID_VISUAL_TYPES.has(visual.type), `${qid}: nieprawidłowy visual.type: ${visual.type}`);
  visualTypesFound.add(visual.type);
  if (isTopLevel) {
    assert.ok(typeof visual.caption === 'string' && visual.caption.trim().length > 0, `${qid}: wymagany niepusty visual.caption`);
  } else {
    assert.notEqual(visual.type, 'group', `${qid}: niedozwolone zagnieżdżenie group w group`);
  }

  if (visual.type === 'image') {
    assert.ok(typeof visual.alt === 'string' && visual.alt.trim().length > 0, `${qid}: wymagany niepusty visual.alt`);
    assert.match(String(visual.src || ''), /^img\/[a-z0-9-]+\.(png|jpg|jpeg|svg)$/, `${qid}: nieprawidłowa ścieżka visual.src: ${visual.src}`);
    const imgPath = path.join(root, 'konkursy', visual.src);
    assert.ok(fs.existsSync(imgPath) && fs.statSync(imgPath).size > 0, `${qid}: brak pliku obrazu ${visual.src}`);
    assert.ok(Number.isFinite(visual.width) && visual.width > 0, `${qid}: wymagana dodatnia szerokość image.width`);
    assert.ok(Number.isFinite(visual.height) && visual.height > 0, `${qid}: wymagana dodatnia wysokość image.height`);
  } else if (visual.type === 'svg') {
    assert.ok(typeof visual.ariaLabel === 'string' && visual.ariaLabel.trim().length > 0, `${qid}: wymagany niepusty visual.ariaLabel dla svg`);
    assert.ok(typeof visual.viewBox === 'string' && visual.viewBox.trim().length > 0, `${qid}: wymagany visual.viewBox`);
    assert.ok(typeof visual.body === 'string' && visual.body.trim().length > 0, `${qid}: wymagany niepusty visual.body`);
    assert.ok(!/<script/i.test(visual.body), `${qid}: niedozwolony <script w visual.body`);
    assert.ok(!/\bon[a-z0-9_]+\s*=/i.test(visual.body), `${qid}: niedozwolony atrybut on*= w visual.body`);
    assert.ok(!/javascript\s*:/i.test(visual.body), `${qid}: niedozwolone javascript: w visual.body`);
    const localIds = new Set();
    for (const match of visual.body.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)) {
      const idVal = match[1];
      assert.notEqual(idVal, 'arrow', `${qid}: niedozwolone wspólne id="arrow" w SVG`);
      assert.ok(!localIds.has(idVal), `${qid}: zduplikowane id="${idVal}" w jednym SVG`);
      assert.ok(!seenSvgIds.has(idVal), `${qid}: kolizja id="${idVal}" między zadaniami SVG`);
      localIds.add(idVal);
      seenSvgIds.add(idVal);
    }
  } else if (visual.type === 'scratch') {
    assert.ok(typeof visual.ariaLabel === 'string' && visual.ariaLabel.trim().length > 0, `${qid}: wymagany niepusty visual.ariaLabel dla scratch`);
    assert.ok(Array.isArray(visual.blocks) && visual.blocks.length > 0, `${qid}: wymagana niepusta tablica blocks w scratch`);
    for (const block of visual.blocks) {
      assert.ok(block && typeof block.kind === 'string' && block.kind.length > 0, `${qid}: blok scratch bez kind`);
      assert.ok(typeof block.cat === 'string' && block.cat.length > 0, `${qid}: blok scratch bez cat`);
      if (block.kind !== 'c-end') {
        assert.ok(typeof block.text === 'string' && block.text.trim().length > 0, `${qid}: blok scratch bez tekstu`);
      }
    }
  } else if (visual.type === 'excel') {
    assert.ok(Array.isArray(visual.cols) && visual.cols.length > 0, `${qid}: wymagane kolumny excel.cols`);
    assert.ok(Array.isArray(visual.rows) && visual.rows.length > 0, `${qid}: wymagane wiersze excel.rows`);
    for (const row of visual.rows) {
      assert.ok(row && row.n !== undefined && Array.isArray(row.cells) && row.cells.length > 0, `${qid}: nieprawidłowy wiersz excel`);
    }
  } else if (visual.type === 'group') {
    assert.ok(Array.isArray(visual.items) && visual.items.length >= 2, `${qid}: group musi zawierać co najmniej 2 elementy`);
    for (const sub of visual.items) validateVisualEntry(qid, sub, false);
  }
}

const visualTasks = all.filter(q => Boolean(q.visual));
for (const q of visualTasks) validateVisualEntry(q.id, q.visual, true);

// Pokrycie wszystkich 4 kategorii wizualnych (schematy blokowe, Scratch, Excel, zdjęcia/ilustracje)
assert.ok(visualTasks.some(q => q.cat === 'algo' && collectVisualTypes(q.visual).has('svg')), 'Brak schematów blokowych SVG w kategorii algo');
assert.ok(visualTypesFound.has('scratch'), 'Brak zadań z blokami Scratch (type: scratch)');
assert.ok(visualTypesFound.has('excel'), 'Brak zadań z tabelami Excel (type: excel)');
assert.ok(visualTypesFound.has('image'), 'Brak zadań ze zdjęciami/zrzutami ekranu (type: image)');
assert.ok(visualTasks.some(q => ['hw', 'app', 'logic'].includes(q.cat) && (collectVisualTypes(q.visual).has('image') || collectVisualTypes(q.visual).has('svg'))), 'Brak materiałów wizualnych w kategorii zdjęć/diagramów');

// Wyjątki wyłączone z automatu graficznego oraz zachowanie istniejących siatek 2026
assert.equal(all.find(q => q.id === 'rej22_18')?.visual, undefined, 'rej22_18 nie może mieć sprzecznej grafiki zegara');
assert.equal(all.find(q => q.id === 'ark_szkolny24_6')?.visual, undefined, 'ark_szkolny24_6 nie może mieć sprzecznego zrzutu listy');
for (const gridId of ['ark_rejonowy26_10_b', 'ark_rejonowy26_10_c']) {
  const item = all.find(q => q.id === gridId);
  assert.ok(item && (item.visual || /<figure class="task-figure">/.test(item.q)), `${gridId} musi zachować swoją ilustrację`);
}

const answer = id => tasks.find(q => q.id === `ark_${id}`)?.accepted?.[0];
const expected = (id, value) => assert.equal(answer(id), String(value), id);
expected('rejonowy24_8_a', 9*9*8/9);
expected('rejonowy24_8_b', 9*9*(8/9)**2);
expected('rejonowy24_10_a', (255).toString(2));
expected('rejonowy24_10_b', Math.floor(99/10).toString(2));
expected('rejonowy24_10_d', (127%26).toString(2));
expected('rejonowy24_19', 500*8/100);
expected('final24_6_a', 30-10+1-1);
expected('final24_10', Math.ceil(Math.log2(20)));
expected('final24_11', 7%3);
expected('rejonowy24xii_8_a', [...(100).toString(2)].filter(c=>c==='1').length);
expected('rejonowy24xii_8_b', [...Math.floor(987/65).toString(2)].filter(c=>c==='1').length);
expected('rejonowy24xii_12', 24*26**2+6*26+4);
expected('final25_1_a', 15*20);
expected('final25_1_b', 20*15*16/2);
const vig = (text, key, reverse=false) => [...text].map((c,i)=>String.fromCharCode(65+(c.charCodeAt(0)-65+(reverse?-1:1)*(key.charCodeAt(i%key.length)-65)+26)%26)).join('');
expected('rejonowy26_8_a', vig('CMYK','RGB'));
expected('rejonowy26_8_b', vig('CICU','BIT',true));
assert.equal(vig('HERZ', answer('rejonowy26_8_c')), 'JECB');
const distances = [];
for(let sy=0;sy<4;sy++) for(let sx=0;sx<4;sx++) {
  let sum=0;
  for(let y=0;y<4;y++) for(let x=0;x<4;x++) sum+=2*(Math.abs(sx-x)+Math.abs(sy-y));
  distances.push(sum);
}
expected('rejonowy26_10_c', Math.min(...distances));
assert.equal(distances.filter(d=>d===64).length,4);
expected('rejonowy26_14_a', (45).toString(2));
expected('final26_4_a', Math.floor(0xFE/0xD).toString(2));
expected('final26_4_b', (0xCB%0xA).toString(2));
// Walidacja matematyczna nowych zadań (rejonowy21, 2022-2023, slask26_27)
const extraById = id => extraTasks.find(q => q.id === id);
assert.equal((210).toString(2), '11010010');
assert.equal(105 % 2, 1);
assert.ok(extraById('rej21_7').accepted.includes('2, 0, 1'));
assert.equal(Math.min(98765 % 100, Math.floor(4321 / 100), 0b1000001, 0b1111111), 43);
assert.equal(Math.max(98765 % 100, Math.floor(4321 / 100), 0b1000001, 0b1111111), 127);
assert.equal(31 * 32 / 2, 496);
assert.equal(String(365 * 366 / 2).length, 5);
assert.ok(extraById('rej21_16').accepted.includes('496, 5-cyfrowa'));
assert.deepEqual([1 % 2, 4 % 4, 9 % 8], [1, 0, 1]);
assert.ok(extraById('rej23_10').accepted.includes('1, 0, 1, x mod y'));
assert.equal((0b10110110).toString(16).toUpperCase(), 'B6');
assert.equal((0b10111 + 1).toString(2), '11000');
assert.ok(extraById('ark_slask26_27_2').accepted.includes('11000'));
{
  let v = 13; const seq = [];
  for (let i = 0; i < 3; i++) { v = (v % 2 === 0) ? (v / 2) : (v + 1); seq.push(v); }
  assert.deepEqual(seq, [14, 7, 8]);
  assert.ok(extraById('ark_slask26_27_4').accepted.includes('14, 7, 8'));
}
{
  let a = 84, b = 36, subOps = 0;
  while (a !== b) { if (a > b) a -= b; else b -= a; subOps++; }
  let x = 84, y = 36, modOps = 0;
  while (y !== 0) { const r = x % y; x = y; y = r; modOps++; }
  assert.equal(`${subOps}, ${modOps}, ${a}`, '4, 2, 12');
  assert.ok(extraById('ark_slask26_27_33').accepted.includes('4, 2, 12'));
}
{
  const arr = [3,7,11,15,19,23,27,31,35,39,43,47,51,55,59];
  let l = 1, r = 15; const comps = [];
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    const val = arr[mid - 1];
    comps.push(val);
    if (val === 43) break;
    if (val < 43) l = mid + 1; else r = mid - 1;
  }
  assert.equal(comps.join(', '), '31, 47, 39, 43');
  assert.ok(extraById('ark_slask26_27_35').accepted.includes('31, 47, 39, 43'));
}
// Walidacja matematyczna uzupełnień 2020-2026
assert.equal(8 * (3 * 8 + 1) / 2, 100);
assert.ok(extraById('rej20_16').accepted.includes('100'));
assert.equal(parseInt('11011', 2), 27);
assert.ok(extraById('fin20_6_a').accepted.includes('27'));
assert.equal(parseInt('38', 16).toString(8), '70');
assert.ok(extraById('fin20_6_b').accepted.includes('70'));
{
  const macBits = '7A5E77F0481E'.split('').map(ch => parseInt(ch, 16).toString(2).padStart(4, '0')).join('');
  assert.equal([...macBits].filter(c => c === '1').length, 26);
  assert.ok(extraById('fin21_5').accepted.includes('26'));
}
assert.ok(extraById('rej23_18').accepted.includes('2, 3, 120'));
assert.ok(extraById('fin23_9').accepted.includes('1, M, 3, K'));
assert.equal((40 - 1) * 20, 780);
assert.ok(extraById('ark_rejonowy24_12_b').accepted.includes('780'));
assert.ok(extraById('ark_rejonowy24_13_a').accepted.includes('3'));
assert.ok(extraById('ark_rejonowy24_13_b').accepted.includes('8'));
// Walidacja matematyczna zadań otwartych ZPE
const zpeById = id => zpeTasks.find(q => q.id === id);
assert.equal(-40 + 90, 50);
assert.equal(30 - 50, -20);
assert.ok(zpeById('zpe_szk_7').accepted.includes('50, -20'));
{
  let x = -120;
  for (let i = 0; i < 5; i++) { x += 40; if (x > 0) x -= 10; }
  assert.equal(x, 60);
  assert.ok(zpeById('zpe_rej_10').accepted.includes('60'));
}
{
  let rem = 88, coins = 0;
  for (const nom of [50, 20, 10, 5, 2, 1]) { const c = Math.floor(rem / nom); coins += c; rem -= c * nom; }
  assert.equal(rem, 0);
  assert.equal(coins, 6);
  assert.ok(zpeById('zpe_fin_3').accepted.includes('6'));
}
assert.equal(Math.ceil(Math.log2(1000)), 10);
assert.ok(zpeById('zpe_fin_4').accepted.includes('10'));
{
  const rows = [
    { klasa: '8A', pts: 92 }, { klasa: '8B', pts: 88 }, { klasa: '8A', pts: 79 },
    { klasa: '8A', pts: 80 }, { klasa: '8B', pts: 95 }, { klasa: '7A', pts: 84 }
  ];
  assert.equal(rows.filter(r => r.klasa === '8A' && r.pts >= 80).length, 2);
  assert.ok(zpeById('zpe_fin_6').accepted.includes('2'));
}
console.log(`Dane: 152 + ${extraTasks.length} + ${zpeTasks.length} ZPE zadań, ${Object.keys(allPdfStages).length} PDF-ów, ${all.length} unikalnych ID, ${visualTasks.length} zadań z visual; obliczenia poprawne.`);

async function resolveBaseUrl() {
  if (process.env.BASE_URL) {
    return { base: process.env.BASE_URL.replace(/\/$/, ''), server: null };
  }
  for (const candidate of ['http://127.0.0.1:4239/informatyka', 'http://127.0.0.1:4239']) {
    try {
      const res = await fetch(`${candidate}/konkursy/kuratoryjny-trener.html`, { signal: AbortSignal.timeout(800) });
      if (res.ok) return { base: candidate, server: null };
    } catch {}
  }
  const { startServer } = await import('../scripts/serve.mjs');
  const server = await startServer(0);
  return { base: server.url.replace(/\/$/, ''), server };
}

function resolveBrowserExe() {
  if (process.env.BROWSER_EXE) return process.env.BROWSER_EXE;
  try {
    const pwExe = chromium.executablePath();
    if (pwExe && fs.existsSync(pwExe)) return pwExe;
  } catch {}
  if (process.platform === 'win32' && process.env.LOCALAPPDATA) {
    const pwRoot = path.join(process.env.LOCALAPPDATA, 'ms-playwright');
    if (fs.existsSync(pwRoot)) {
      for (const dir of fs.readdirSync(pwRoot)) {
        if (!dir.startsWith('chromium_headless_shell-')) continue;
        for (const sub of ['chrome-headless-shell-win64', 'chrome-win']) {
          const candidate = path.join(pwRoot, dir, sub, 'chrome-headless-shell.exe');
          if (fs.existsSync(candidate)) return candidate;
        }
      }
    }
    const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
    if (fs.existsSync(edge)) return edge;
  }
  return undefined;
}

(async () => {
  const { base, server } = await resolveBaseUrl();
  const executablePath = resolveBrowserExe();
  const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  try {
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const pageErrors = [];
    const consoleErrors = [];
    const failedRequests = [];
    const attachMonitor = p => {
      p.on('pageerror', e => pageErrors.push(e.message));
      p.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
      p.on('response', res => { if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`); });
      p.on('requestfailed', req => failedRequests.push(`FAILED ${req.url()} (${req.failure()?.errorText || 'unknown'})`));
    };
    context.on('page', attachMonitor);
    const page = await context.newPage();
    const key = 'inf_pruszcz_konkurs_kuratoryjny_v1';
    // Istniejący postęp i brudnopis muszą przetrwać rozszerzenie bazy,
    // ale przed wyborem ucznia brudnopis musi pozostać ukryty w oknie wyboru sesji.
    await page.addInitScript(({key,oldId})=>{
      if(!localStorage.getItem(key) && !sessionStorage.getItem('inf_pruszcz_test_seeded')) {
        localStorage.setItem(key,JSON.stringify({solvedIds:[oldId],points:7,scratchpad:'Mój wcześniejszy brudnopis'}));
        sessionStorage.setItem('inf_pruszcz_test_seeded','1');
      }
    },{key,oldId:all[0].id});
    await page.goto(base+'/konkursy/kuratoryjny-trener.html');
    await page.locator('#session-dialog[open]').waitFor();
    assert.equal(await page.locator('#scratchpad-text').inputValue(),'','Brudnopis nie może być widoczny przed decyzją ucznia');
    assert.equal(await page.locator('#stat-pts').textContent(),'0');
    await page.locator('#btn-session-resume').click();
    assert.equal(await page.locator('#bank-list .question-card').count(),405);
    assert.equal(await page.locator('a[href*="arkusze/undefined"]').count(), 0, 'Brak uszkodzonych linków arkusze/undefined');
    assert.equal(await page.locator('#stat-pts').textContent(),'7');
    assert.equal(await page.locator('#scratchpad-text').inputValue(),'Mój wcześniejszy brudnopis');
    // Przełącznik czytelnej czcionki SPE (theme.js) oraz poprawność naprawionych zadań HTML
    await page.locator('#spe-font-toggle').waitFor();
    assert.equal(await page.locator('[data-qid="rej23_9"] img').count(),0,'rej23_9 nie może renderować surowego <img>');
    assert.match(await page.locator('[data-qid="rej23_9"]').textContent(),/<link rel="icon"/);
    assert.match(await page.locator('[data-qid="rej23_7"]').textContent(),/1000₂ \+ 12₁₀/);
    for(const [stage, source] of Object.entries(allPdfStages)) {
      await page.locator(`[data-stage="${stage}"]`).click();
      const stageCount = all.filter(q => q.stage === stage).length;
      assert.equal(await page.locator('#bank-list .question-card').count(), stageCount, `Nieprawidłowa liczba kart dla etapu ${stage}`);
      // Na hostingu wystarczy sygnatura i rozmiar; unikamy pobierania kilkunastu MB.
      const response=await page.request.get(base+'/konkursy/arkusze/'+source.file,{headers:{Range:'bytes=0-4'}});
      assert.ok([200,206].includes(response.status()));
      assert.equal((await response.body()).subarray(0,5).toString(),'%PDF-');
      if(response.status()===206) assert.equal(Number(response.headers()['content-range'].split('/')[1]),fs.statSync(path.join(root,'konkursy/arkusze',source.file)).size);
    }
    await page.locator('[data-stage="slask26_27"]').click();
    assert.equal(await page.locator('#bank-list .question-card').count(), 18);
    assert.equal(await page.locator('#bank-list a[href*="arkusze/"]').count(), 0, 'slask26_27 nie może mieć linków do arkusze/');
    assert.match(await page.locator('[data-qid="ark_slask26_27_1"] .q-source').textContent(), /WOM Rybnik II st\./);
    for (const [zStage, expectedCount] of [['szkolny_zpe', 8], ['rejonowy_zpe', 10], ['final_zpe', 8]]) {
      await page.locator(`[data-stage="${zStage}"]`).click();
      assert.equal(await page.locator('#bank-list .question-card').count(), expectedCount, `Nieprawidłowa liczba kart dla ${zStage}`);
      assert.equal(await page.locator('#bank-list a[href*="arkusze/"]').count(), 0, `${zStage} nie może mieć linków do arkusze/`);
    }
    assert.match(await page.locator('[data-qid="zpe_fin_1"] .q-source').textContent(), /ZPE/);
    await page.locator('[data-stage="final26"]').click();
    await page.locator('[data-cat="bin"]').click();
    assert.equal(await page.locator('#bank-list .question-card').count(),tasks.filter(q=>q.stage==='final26'&&q.cat==='bin').length);
    await page.locator('[data-cat="all"]').click();
    await page.locator('[data-stage="all"]').click();

    // Weryfikacja wszystkich zadań wizualnych (visual + istniejące ark_rejonowy26_10_b/c)
    const visualIdsToVerify = [...new Set([...visualTasks.map(q => q.id), 'ark_rejonowy26_10_b', 'ark_rejonowy26_10_c'])];
    for (const qid of visualIdsToVerify) {
      const q = all.find(item => item.id === qid);
      const card = page.locator(`[data-qid="${qid}"]`);
      await card.scrollIntoViewIfNeeded();
      const figCount = await card.locator('.task-figure').count();
      assert.ok(figCount >= 1, `${qid}: brak .task-figure w DOM`);
      const capTexts = await card.locator('.task-figure figcaption').allTextContents();
      assert.ok(capTexts.some(t => t.trim().length > 0), `${qid}: brak lub pusty <figcaption>`);

      const types = collectVisualTypes(q?.visual);
      if (!q?.visual && (qid === 'ark_rejonowy26_10_b' || qid === 'ark_rejonowy26_10_c')) {
        types.add('svg');
      }
      if (types.has('group')) {
        assert.ok(await card.locator('.task-figure .task-figure-group').count() >= 1, `${qid}: brak .task-figure-group`);
      }
      if (types.has('image')) {
        await card.locator('.task-figure img').evaluateAll(async imgs => {
          if (!imgs.length) throw new Error('Brak elementu <img>');
          for (const img of imgs) {
            if (!img.complete) {
              await new Promise((resolve, reject) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', () => reject(new Error('Błąd ładowania obrazu: ' + img.getAttribute('src'))), { once: true });
              });
            }
            await img.decode().catch(() => {});
            if (!img.complete || img.naturalWidth <= 0) {
              throw new Error('Obraz niezaładowany lub naturalWidth === 0: ' + img.getAttribute('src'));
            }
          }
        });
      }
      if (types.has('svg') || types.has('scratch')) {
        const svgMetrics = await card.locator('.task-figure svg').evaluateAll(svgs =>
          svgs.map(svg => {
            const r = svg.getBoundingClientRect();
            return { w: r.width, h: r.height, ariaLabel: svg.getAttribute('aria-label') || '' };
          })
        );
        assert.ok(svgMetrics.length >= 1, `${qid}: brak elementu <svg>`);
        for (const m of svgMetrics) {
          assert.ok(m.w > 0 && m.h > 0, `${qid}: <svg> ma zerowe wymiary (${m.w}x${m.h})`);
          assert.ok(m.ariaLabel.trim().length > 0, `${qid}: <svg> bez aria-label`);
        }
      }
      if (types.has('excel')) {
        const wrapMetrics = await card.locator('.task-figure .task-table-wrap').evaluateAll(wraps =>
          wraps.map(w => ({
            tabindex: w.getAttribute('tabindex'),
            role: w.getAttribute('role'),
            ariaLabel: w.getAttribute('aria-label') || ''
          }))
        );
        assert.ok(wrapMetrics.length >= 1, `${qid}: brak .task-table-wrap`);
        for (const w of wrapMetrics) {
          assert.equal(w.tabindex, '0', `${qid}: .task-table-wrap musi mieć tabindex="0"`);
          assert.equal(w.role, 'region', `${qid}: .task-table-wrap musi mieć role="region"`);
          assert.ok(w.ariaLabel.trim().length > 0, `${qid}: .task-table-wrap musi mieć niepusty aria-label`);
        }
        const tableMetrics = await card.locator('.task-figure .task-table-wrap table.excel-grid').evaluateAll(tables =>
          tables.map(t => {
            const r = t.getBoundingClientRect();
            return { w: r.width, h: r.height, rows: t.querySelectorAll('tr').length, cells: t.querySelectorAll('th, td').length };
          })
        );
        assert.ok(tableMetrics.length >= 1, `${qid}: brak tabeli .excel-grid w .task-table-wrap`);
        for (const t of tableMetrics) {
          assert.ok(t.w > 0 && t.h > 0 && t.rows > 0 && t.cells > 0, `${qid}: tabela .excel-grid nie wyrenderowała się poprawnie`);
        }
      }
    }

    // Regresje antyspoilerowe na wyrenderowanym .task-figure (tekst SVG, aria-label, figcaption)
    const getRenderedFigureText = async qid => page.locator(`[data-qid="${qid}"] .task-figure`).evaluateAll(figs =>
      figs.map(fig => {
        const aria = [...fig.querySelectorAll('[aria-label]')].map(el => el.getAttribute('aria-label') || '');
        const captions = [...fig.querySelectorAll('figcaption')].map(el => el.textContent || '');
        const svgTexts = [...fig.querySelectorAll('svg text, svg tspan')].map(el => el.textContent || '');
        return [fig.textContent || '', ...aria, ...captions, ...svgTexts].join('\n');
      }).join('\n')
    );
    const figText8a = await getRenderedFigureText('ark_rejonowy24_8_a');
    assert.ok(!figText8a.includes('72'), 'ark_rejonowy24_8_a: .task-figure nie może zdradzać odpowiedzi 72');
    const figText8b = await getRenderedFigureText('ark_rejonowy24_8_b');
    assert.ok(!figText8b.includes('64'), 'ark_rejonowy24_8_b: .task-figure nie może zdradzać odpowiedzi 64');
    const figText5b = await getRenderedFigureText('ark_final26_5_b');
    assert.ok(!/2\s*\*\s*x/i.test(figText5b), 'ark_final26_5_b: .task-figure nie może zdradzać 2 * x');

    // Kontrola układu, dostępności (axe-core WCAG 2.1 AA) i braku poziomego przewijania
    // na 1366x900 (jasny + ciemny) oraz 390x844 (jasny + SPE)
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const waitTransitions = () => page.evaluate(() => Promise.race([
      Promise.all(document.getAnimations().filter(a => a.playState === 'running').map(a => a.finished.catch(() => {}))),
      new Promise(resolve => setTimeout(resolve, 400))
    ]));
    const assertAxeClean = async label => {
      await waitTransitions();
      if (!await page.evaluate(() => Boolean(window.axe))) {
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      }
      const violations = await page.evaluate(async () => {
        const res = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
        return res.violations
          .filter(v => v.impact === 'critical' || v.impact === 'serious')
          .map(v => `${v.id} (${v.impact}): ${v.nodes.map(n => n.target.join(' ')).join(', ')}`);
      });
      assert.deepEqual(violations, [], `${label}: krytyczne/poważne naruszenia axe-core WCAG 2.1 AA`);
    };
    const assertNoOverflow = async label => {
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      assert.ok(metrics.scrollWidth <= metrics.innerWidth + 1, `${label}: poziome przelewanie (${metrics.scrollWidth} > ${metrics.innerWidth})`);
    };

    await page.setViewportSize({ width: 1366, height: 900 });
    await page.locator('.hero-card').scrollIntoViewIfNeeded();
    await assertNoOverflow('1366x900 light');

    // 1366x900 dark mode
    await page.locator('#theme').click();
    assert.equal(await page.evaluate(() => document.body.classList.contains('dark')), true, 'Tryb ciemny nie został włączony');
    await waitTransitions();
    await assertNoOverflow('1366x900 dark');
    await assertAxeClean('1366x900 dark');

    // 390x844 light mode
    await page.locator('#theme').click();
    assert.equal(await page.evaluate(() => document.body.classList.contains('dark')), false, 'Tryb jasny nie został przywrócony');
    await waitTransitions();
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoOverflow('390x844 light');

    // 390x844 SPE mode (spe-font + data-spe-scale="130" + spe-spacing)
    await page.locator('#spe-comfort-toggle').scrollIntoViewIfNeeded();
    await page.locator('#spe-comfort-toggle').click();
    await page.locator('#spe-comfort-panel').waitFor({ state: 'visible' });
    await page.locator('#spe-opt-font').check();
    await page.locator('[data-spe-scale-btn="130"]').click();
    await page.locator('#spe-opt-spacing').check();
    await page.locator('#spe-comfort-panel .spe-panel-close').click();
    assert.equal(await page.evaluate(() =>
      document.body.classList.contains('spe-font') &&
      document.documentElement.dataset.speScale === '130' &&
      document.body.classList.contains('spe-spacing')
    ), true, 'Nie udało się włączyć pełnego trybu SPE');
    for (const qid of visualIdsToVerify) {
      await page.locator(`[data-qid="${qid}"]`).scrollIntoViewIfNeeded();
    }
    await waitTransitions();
    await assertNoOverflow('390x844 SPE');
    await assertAxeClean('390x844 SPE');

    // Przywrócenie domyślnych ustawień SPE oraz widoku desktop przed testami punktacji
    await page.locator('#spe-comfort-toggle').scrollIntoViewIfNeeded();
    await page.locator('#spe-comfort-toggle').click();
    await page.locator('#spe-comfort-panel').waitFor({ state: 'visible' });
    await page.locator('#spe-opt-reset').click();
    await page.locator('#spe-comfort-panel .spe-panel-close').click();
    await page.setViewportSize({ width: 1366, height: 900 });

    // Dla każdego nowego zadania: błąd daje wskazówkę 1/2 (z możliwością 2/2); odkrycie nie daje punktów;
    // poprawna odpowiedź zalicza raz, także po ponownym kliknięciu.
    const check = await page.evaluate(({tasks,key,hintsMap})=>{
      const before=JSON.parse(localStorage.getItem(key) || '{"solvedIds":[],"points":0}');
      const strip = s => String(s || '').replace(/<[^>]+>/g, '');
      for(const q of tasks) {
        const card=document.querySelector(`[data-qid="${q.id}"]`);
        const fb=card.querySelector('.feedback-box');
        const fail=message=>{throw new Error(q.id+': '+message)};
        const beforePoints=(JSON.parse(localStorage.getItem(key) || '{"points":0}')).points;
        if(q.options) card.querySelector(`[data-opt="${(q.correct+1)%q.options.length}"]`).click();
        else {card.querySelector('input').value='błędna odpowiedź';card.querySelector('.btn-check-text').click();}
        const expectedHint = hintsMap[q.id]?.hint1 || q.hint;
        if(!strip(fb.innerHTML).includes(strip(expectedHint))) fail('brak właściwej wskazówki 1/2');
        if(!card.querySelector('.btn-hint-next')) fail('brak przycisku wskazówki 2/2');
        if(card.classList.contains('solved-ok')) fail('zaliczono błędną odpowiedź');
        card.querySelector('.btn-show-explain').click();
        if(!fb.innerHTML.includes(q.explain)) fail('brak rozwiązania');
        if(hintsMap[q.id]?.keyNote && !card.querySelector('.key-note')) fail('brak uwagi z klucza (.key-note)');
        if(JSON.parse(localStorage.getItem(key) || '{"points":0}').points!==beforePoints) fail('punkty za podgląd');
        for(let n=0;n<2;n++) {
          if(q.options) card.querySelector(`[data-opt="${q.correct}"]`).click();
          else {card.querySelector('input').value=q.accepted[0];card.querySelector('.btn-check-text').click();}
        }
        if(!card.classList.contains('solved-ok')) fail('niezaliczone');
        if(card.querySelectorAll('.solved-label').length!==1) fail('brak/duplikacja odznaki');
        if(JSON.parse(localStorage.getItem(key)).points!==beforePoints+q.pts) fail('duplikacja punktów');
      }
      return {before,after:JSON.parse(localStorage.getItem(key))};
    },{tasks,key,hintsMap});
    assert.equal(check.after.solvedIds.length,153);
    assert.equal(check.after.points,159);
    await page.reload();
    assert.equal(await page.locator('#stat-solved').textContent(),'153');
    assert.equal(await page.locator('.solved-ok').count(),153);
    // Weryfikacja wszystkich 40 nowych zadań w przeglądarce
    const extraPtsSum = extraTasks.reduce((sum, q) => sum + q.pts, 0);
    const checkExtra = await page.evaluate(({extraTasks,key,hintsMap})=>{
      const strip = s => String(s || '').replace(/<[^>]+>/g, '');
      for(const q of extraTasks) {
        const card=document.querySelector(`[data-qid="${q.id}"]`);
        const fb=card.querySelector('.feedback-box');
        const fail=message=>{throw new Error(q.id+': '+message)};
        const beforePoints=(JSON.parse(localStorage.getItem(key) || '{"points":0}')).points;
        if(q.options) card.querySelector(`[data-opt="${(q.correct+1)%q.options.length}"]`).click();
        else {card.querySelector('input').value='błędna odpowiedź';card.querySelector('.btn-check-text').click();}
        const expectedHint = hintsMap[q.id]?.hint1 || q.hint;
        if(!strip(fb.innerHTML).includes(strip(expectedHint))) fail('brak właściwej wskazówki 1/2');
        if(!card.querySelector('.btn-hint-next')) fail('brak przycisku wskazówki 2/2');
        card.querySelector('.btn-show-explain').click();
        if(!fb.innerHTML.includes(q.explain)) fail('brak rozwiązania');
        if(hintsMap[q.id]?.keyNote && !card.querySelector('.key-note')) fail('brak uwagi z klucza (.key-note)');
        if(JSON.parse(localStorage.getItem(key) || '{"points":0}').points!==beforePoints) fail('punkty za podgląd');
        if(q.options) card.querySelector(`[data-opt="${q.correct}"]`).click();
        else {card.querySelector('input').value=q.accepted[0];card.querySelector('.btn-check-text').click();}
        if(!card.classList.contains('solved-ok')) fail('niezaliczone');
        if(JSON.parse(localStorage.getItem(key)).points!==beforePoints+q.pts) fail('błąd punktacji');
      }
      return JSON.parse(localStorage.getItem(key));
    },{extraTasks,key,hintsMap});
    assert.equal(checkExtra.solvedIds.length, 318);
    assert.equal(checkExtra.points, 159 + extraPtsSum);
    // Weryfikacja wszystkich 26 nowych zadań ZPE w przeglądarce
    const zpePtsSum = zpeTasks.reduce((sum, q) => sum + q.pts, 0);
    const checkZpe = await page.evaluate(({zpeTasks,key,hintsMap})=>{
      const strip = s => String(s || '').replace(/<[^>]+>/g, '');
      for(const q of zpeTasks) {
        const card=document.querySelector(`[data-qid="${q.id}"]`);
        const fb=card.querySelector('.feedback-box');
        const fail=message=>{throw new Error(q.id+': '+message)};
        const beforePoints=(JSON.parse(localStorage.getItem(key) || '{"points":0}')).points;
        if(q.options) card.querySelector(`[data-opt="${(q.correct+1)%q.options.length}"]`).click();
        else {card.querySelector('input').value='błędna odpowiedź';card.querySelector('.btn-check-text').click();}
        const expectedHint = hintsMap[q.id]?.hint1 || q.hint;
        if(!strip(fb.innerHTML).includes(strip(expectedHint))) fail('brak właściwej wskazówki 1/2');
        if(!card.querySelector('.btn-hint-next')) fail('brak przycisku wskazówki 2/2');
        card.querySelector('.btn-show-explain').click();
        if(!fb.innerHTML.includes(q.explain)) fail('brak rozwiązania');
        if(hintsMap[q.id]?.keyNote && !card.querySelector('.key-note')) fail('brak uwagi z klucza (.key-note)');
        if(JSON.parse(localStorage.getItem(key) || '{"points":0}').points!==beforePoints) fail('punkty za podgląd');
        if(q.options) card.querySelector(`[data-opt="${q.correct}"]`).click();
        else {card.querySelector('input').value=q.accepted[0];card.querySelector('.btn-check-text').click();}
        if(!card.classList.contains('solved-ok')) fail('niezaliczone');
        if(JSON.parse(localStorage.getItem(key)).points!==beforePoints+q.pts) fail('błąd punktacji');
      }
      return JSON.parse(localStorage.getItem(key));
    },{zpeTasks,key,hintsMap});
    assert.equal(checkZpe.solvedIds.length, 344);
    assert.equal(checkZpe.points, 159 + extraPtsSum + zpePtsSum);
    // Przejście z Kompendium do zadania ZPE
    await page.locator('[data-mode="compendium"]').click();
    await page.locator('[data-jump-task="zpe_rej_3"]').click();
    await page.locator('[data-qid="zpe_rej_3"]').waitFor({ state: 'visible' });
    // Wąski ekran i długi wzór Excela nie mogą poszerzać całej strony.
    await page.locator('[data-stage="final26"]').click();
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Brak poziomego przewijania');
    await page.locator('[data-mode="generator"]').click();
    assert.equal(await page.locator('[data-gtype]').count(),8);
    await page.locator('#btn-gen-check').isVisible();
    await page.locator('[data-mode="exam"]').click();
    await page.locator('#exam-start-20').click();
    assert.equal(await page.locator('#exam-questions-slot .question-card').count(),10);
    assert.equal(await page.locator('#exam-hints-count').textContent(), '0', 'Licznik wskazówek powinien startować od 0');
    await page.locator('#exam-questions-slot .question-card').first().locator('.btn-hint').click();
    assert.equal(await page.locator('#exam-hints-count').textContent(), '1', 'Po 1. wskazówce licznik powinien wynosić 1');
    await page.locator('#exam-questions-slot .question-card').first().locator('.btn-hint').click();
    assert.equal(await page.locator('#exam-hints-count').textContent(), '2', 'Po 2. wskazówce licznik powinien wynosić 2');
    await page.locator('#exam-start-20').click();
    assert.equal(await page.locator('#exam-hints-count').textContent(), '0', 'Nowe losowanie powinno zresetować licznik wskazówek');
    const sampledIds = await page.locator('#exam-questions-slot .question-card').evaluateAll(cards=>cards.map(c=>c.dataset.qid));
    assert.equal(new Set(sampledIds).size,10);
    assert.ok(sampledIds.every(id=>all.some(q=>q.id===id)));
    await page.locator('[data-mode="bank"]').click();
    await page.setViewportSize({width:1366,height:900});
    await page.locator('[data-stage="rejonowy26"]').click();
    const shotDir = path.join(root,'../contest-sources');
    if (fs.existsSync(shotDir)) {
      await page.screenshot({path:path.join(shotDir,'trainer-desktop.png')});
      await page.locator('[data-qid="ark_rejonowy26_10_b"]').screenshot({path:path.join(shotDir,'trainer-question.png')});
    }
    // Nowa karta przy zmianie grupy: dialog wyboru sesji i bezpieczny start od zera
    const freshTab = await context.newPage();
    await freshTab.goto(base+'/konkursy/kuratoryjny-trener.html');
    await freshTab.locator('#session-dialog[open]').waitFor();
    assert.equal(await freshTab.locator('#scratchpad-text').inputValue(),'');
    await freshTab.locator('#btn-session-fresh').click();
    assert.equal(await freshTab.locator('#stat-pts').textContent(),'0');
    assert.equal(await freshTab.locator('#scratchpad-text').inputValue(),'');
    // Przepływ 2-stopniowych podpowiedzi na starszym (sz21_1) i nowszym (ark_rejonowy26_16) zadaniu oraz wariant CV
    for (const qid of ['sz21_1', 'ark_rejonowy26_16']) {
      const card = freshTab.locator(`[data-qid="${qid}"]`);
      await card.scrollIntoViewIfNeeded();
      if (qid === 'sz21_1') {
        await card.locator('[data-opt="1"]').click();
      } else {
        await card.locator('.ans-input').fill('ZZ1');
        await card.locator('.btn-check-text').click();
      }
      await card.locator('.btn-hint-next').waitFor({ state: 'visible' });
      assert.equal(await card.locator('.hint-step-2').count(), 0, `${qid}: krok 2/2 nie może być widoczny przed kliknięciem`);
      await card.locator('.btn-hint-next').click();
      await card.locator('.hint-step-2').waitFor({ state: 'visible' });
      await card.locator('.btn-show-explain').click();
      await card.locator('.key-note').waitFor({ state: 'visible' });
    }
    await freshTab.locator('[data-qid="ark_rejonowy26_16"] .ans-input').fill('CV');
    await freshTab.locator('[data-qid="ark_rejonowy26_16"] .btn-check-text').click();
    await freshTab.locator('[data-qid="ark_rejonowy26_16"].solved-ok').waitFor();
    await freshTab.close();
    // 5. zakładka: Konsola Python (32 algorytmy + pakiety 5-członowe + Colab + responsywność + WCAG)
    await page.locator('[data-mode="python"]').click();
    assert.equal(await page.locator('.py-algo-btn').count(), 32, 'W zakładce Python powinno być 32 algorytmy');
    await page.locator('[data-pycat="tablice"]').click();
    assert.equal(await page.locator('.py-algo-btn').count(), 7, 'Kategoria Tablice powinna mieć 7 algorytmów');
    await page.locator('[data-pycat="rekurencja"]').click();
    assert.equal(await page.locator('.py-algo-btn').count(), 4, 'Kategoria Rekurencja powinna mieć 4 algorytmy');
    await page.locator('[data-pycat="zachlanne"]').click();
    assert.equal(await page.locator('.py-algo-btn').count(), 3, 'Kategoria Zachłanne i 2D powinna mieć 3 algorytmy');
    await page.locator('[data-pycat="teksty"]').click();
    assert.equal(await page.locator('.py-algo-btn').count(), 4, 'Kategoria Teksty powinna mieć 4 algorytmy');
    await page.locator('[data-pycat="all"]').click();
    await page.locator('[data-algoid="labirynt-plansza-2d"]').click();
    assert.match(await page.locator('.py-workbench h3').textContent(), /Labirynt/);
    assert.equal(await page.locator('.py-wb-head .py-level-badge').textContent(), 'Finał');
    await page.locator('.py-when-box').waitFor();
    assert.ok((await page.locator('.py-pitfalls-list li').count()) >= 3, 'Brak pułapek w pakiecie #30');
    assert.ok((await page.locator('.py-dryrun-table tbody tr').count()) >= 5, 'Brak tabeli dry run w pakiecie #30');
    await page.locator('.py-flow-svg .py-flow-node[data-node-id="op_nbr"]').click();
    assert.match(await page.locator('#py-flow-explain').textContent(), /odwiedzone od razu/);
    const colabMaze = await page.locator('.py-colab-bar a[href*="colab.research.google.com"]').getAttribute('href');
    assert.ok(colabMaze && colabMaze.includes('algorytmy-konkursowe.ipynb#scrollTo=algo-md-30'), 'Brak kotwicy #scrollTo=algo-md-30');
    await assertNoOverflow('Python tab #30 1366x900');
    await assertAxeClean('Python tab #30 1366x900 light');
    await page.locator('#theme').click();
    await assertAxeClean('Python tab #30 1366x900 dark');
    await page.locator('#theme').click();

    await page.locator('[data-algoid="kwadratowa"]').click();
    assert.match(await page.locator('.py-workbench h3').textContent(), /kwadratowej/i);
    assert.ok((await page.locator('.py-pitfalls-list li').count()) >= 3, 'Brak pułapek w pakiecie #2');
    assert.ok((await page.locator('.py-dryrun-table tbody tr').count()) >= 4, 'Brak tabeli dry run w pakiecie #2');
    await assertNoOverflow('Python tab #2 1366x900');
    await assertAxeClean('Python tab #2 1366x900 light');

    await page.locator('[data-algoid="min-max-podium"]').click();
    assert.match(await page.locator('.py-workbench h3').textContent(), /podium/i);
    assert.equal(await page.locator('.py-wb-head .py-level-badge').textContent(), 'Rejon');
    await page.locator('.py-when-box').waitFor();
    assert.ok((await page.locator('.py-pitfalls-list li').count()) >= 3, 'Brak pułapek w pakiecie #20');
    assert.ok((await page.locator('.py-dryrun-table tbody tr').count()) >= 4, 'Brak tabeli dry run w pakiecie #20');
    await page.locator('.py-flow-svg .py-flow-node[data-node-id="op_shift"]').click();
    assert.match(await page.locator('#py-flow-explain').textContent(), /2\. miejsce/);
    await assertNoOverflow('Python tab #20 1366x900');
    await assertAxeClean('Python tab #20 1366x900 light');
    await page.locator('#theme').click();
    await assertAxeClean('Python tab #20 1366x900 dark');
    await page.locator('#theme').click();

    await page.locator('[data-algoid="nwd-modulo"]').click();
    assert.match(await page.locator('.py-workbench h3').textContent(), /NWD w Pythonie/);
    assert.ok((await page.locator('.py-steps-list li').count()) >= 4, 'Brak listy kroków dla algorytmu Pythona');
    assert.ok((await page.locator('.py-flow-svg .py-flow-node').count()) >= 5, 'Brak interaktywnych bloków schematu');
    await page.locator('.py-flow-svg .py-flow-node[data-node-id="op_step"]').click();
    const explainClick = await page.locator('#py-flow-explain').textContent();
    assert.match(explainClick, /Jedna reszta %/);
    assert.equal(await page.locator('.py-flow-svg .py-flow-node.active').getAttribute('data-node-id'), 'op_step');
    await page.locator('.py-flow-svg .py-flow-node[data-node-id="c_loop"]').focus();
    await page.keyboard.press('Enter');
    assert.match(await page.locator('#py-flow-explain').textContent(), /Dopóki druga liczba nie spadnie do zera/);
    assert.equal(await page.locator('.py-flow-svg .py-flow-node.active').getAttribute('data-node-id'), 'c_loop');
    await page.locator('[data-pypreset="1"]').click();
    assert.equal(await page.locator('#py-in-0').inputValue(), '1000');
    await page.locator('#py-code-editor').fill('print("TEST")');
    await page.locator('#btn-py-reset').click();
    assert.match(await page.locator('#py-code-editor').inputValue(), /def nwd_modulo/);
    const colabHref = await page.locator('.py-colab-bar a[href*="colab.research.google.com"]').getAttribute('href');
    assert.ok(colabHref && colabHref.includes('algorytmy-konkursowe.ipynb#scrollTo=algo-md-13'), 'Brak kotwicy algorytmu w linku Google Colab');
    assert.equal((await page.request.get(base + '/notebooks/algorytmy-konkursowe.ipynb')).status(), 200);
    await assertNoOverflow('Python tab 1366x900');
    await assertAxeClean('Python tab 1366x900 light');
    await page.locator('#theme').click();
    await assertAxeClean('Python tab 1366x900 dark');
    await page.locator('#theme').click();

    await page.locator('[data-algoid="min-max-podium"]').click();
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoOverflow('Python tab #20 390x844');
    await page.locator('#spe-comfort-toggle').scrollIntoViewIfNeeded();
    await page.locator('#spe-comfort-toggle').click();
    await page.locator('#spe-comfort-panel').waitFor({ state: 'visible' });
    await page.locator('#spe-opt-font').check();
    await page.locator('[data-spe-scale-btn="130"]').click();
    await page.locator('#spe-comfort-panel .spe-panel-close').click();
    await assertNoOverflow('Python tab #20 390x844 SPE');
    await assertAxeClean('Python tab #20 390x844 SPE');
    await page.locator('#spe-comfort-toggle').scrollIntoViewIfNeeded();
    await page.locator('#spe-comfort-toggle').click();
    await page.locator('#spe-comfort-panel').waitFor({ state: 'visible' });
    await page.locator('#spe-opt-reset').click();
    await page.locator('#spe-comfort-panel .spe-panel-close').click();
    await page.setViewportSize({ width: 1366, height: 900 });

    // Dwie nowe podstrony: Prezentacja i Mini-podręcznik
    for (const subPath of ['konkursy/prezentacja-etap-rejonowy.html', 'konkursy/mini-podrecznik-etap-rejonowy.html']) {
      const subPage = await context.newPage();
      await subPage.goto(base + '/' + subPath);
      await subPage.locator('#theme').waitFor();
      await subPage.locator('#spe-comfort-toggle').waitFor();
      await subPage.locator('a[data-portal-return][href*="kuratoryjny-trener.html"]').waitFor();
      const headChecks = await subPage.evaluate(() => ({
        referrer: document.querySelector('meta[name="referrer"]')?.getAttribute('content') || '',
        csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.getAttribute('content') || '',
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || ''
      }));
      assert.equal(headChecks.referrer, 'strict-origin-when-cross-origin', `${subPath}: brak meta referrer`);
      assert.match(headChecks.csp, /base-uri 'self'/, `${subPath}: brak CSP`);
      assert.ok(headChecks.canonical.startsWith('https://'), `${subPath}: brak canonical`);
      await subPage.evaluate(async () => {
        for (const img of document.querySelectorAll('img')) {
          if (!img.complete) {
            await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error(img.src)); });
          }
          if (img.naturalWidth <= 0) throw new Error('Broken image: ' + img.src);
        }
      });
      if (subPath.includes('mini-podrecznik')) {
        const keyToggle = subPage.locator('details.answer-key-toggle');
        await keyToggle.scrollIntoViewIfNeeded();
        assert.equal(await keyToggle.getAttribute('open'), null, 'Klucz odpowiedzi w podręczniku musi być domyślnie zwinięty');
        await keyToggle.locator('summary').click();
        assert.notEqual(await keyToggle.getAttribute('open'), null, 'Klucz odpowiedzi powinien się rozwinąć po kliknięciu');
      }
      await subPage.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const checkSub = async label => {
        await subPage.evaluate(() => Promise.race([
          Promise.all(document.getAnimations().filter(a => a.playState === 'running').map(a => a.finished.catch(() => {}))),
          new Promise(r => setTimeout(r, 400))
        ]));
        const m = await subPage.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
        assert.ok(m.sw <= m.iw + 1, `${label}: overflow (${m.sw} > ${m.iw})`);
        const v = await subPage.evaluate(async () => {
          const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
          return r.violations.filter(x => x.impact === 'critical' || x.impact === 'serious').map(x => `${x.id}: ${x.nodes.map(n => n.target.join(' ')).join(', ')}`);
        });
        assert.deepEqual(v, [], `${label}: axe violations`);
      };
      await checkSub(`${subPath} 1366 light`);
      await subPage.locator('#theme').click();
      assert.equal(await subPage.evaluate(() => document.body.classList.contains('dark')), true);
      await checkSub(`${subPath} 1366 dark`);
      await subPage.locator('#theme').click();
      await subPage.setViewportSize({ width: 390, height: 844 });
      await checkSub(`${subPath} 390 light`);
      await subPage.close();
    }

    // Powrót do portalu oraz weryfikacja linków w szczegółach pozycji i w nagłówku trenera
    await page.goto(base+'/#item/konkurs-kuratoryjny-trener');
    await page.locator('#main a[href*="prezentacja-etap-rejonowy.html"]').waitFor();
    await page.locator('#main a[href*="mini-podrecznik-etap-rejonowy.html"]').waitFor();
    await page.goto(base+'/#contest');
    const portalCard = page.locator('a.material-card[href*="kuratoryjny-trener.html"]');
    await portalCard.waitFor();
    assert.match(await portalCard.textContent(),/405 ćwiczeń/);
    await portalCard.click();
    await page.waitForFunction(()=>document.getElementById('bank-description')?.textContent.includes('405 ćwiczeń'));
    assert.match(await page.locator('#bank-description').textContent(),/405 ćwiczeń/);
    await page.locator('.hero-cross-links a[href*="prezentacja-etap-rejonowy.html"]').waitFor();
    await page.locator('.hero-cross-links a[href*="mini-podrecznik-etap-rejonowy.html"]').waitFor();
    await page.locator('.back-link').click();
    await portalCard.waitFor();
    assert.deepEqual(pageErrors, [], `Błędy JS (pageerror): ${pageErrors.join(' | ')}`);
    assert.deepEqual(consoleErrors, [], `Błędy konsoli: ${consoleErrors.join(' | ')}`);
    assert.deepEqual(failedRequests, [], `Nieudane żądania sieciowe: ${failedRequests.join(' | ')}`);
    console.log(`Przeglądarka: filtry, ${Object.keys(allPdfStages).length} PDF-ów, ${visualIdsToVerify.length} grafik/tabel/SVG, ${152 + extraTasks.length} odpowiedzi, ${pythonAlgo.algorithms.length} algorytmów Pythona, 2 podstrony, 1366/390 px, dark i SPE — OK.`);
  } finally {
    await browser.close();
    if (server) await server.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
