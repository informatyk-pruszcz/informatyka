const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const XLSX = require('../praktyka/vendor/xlsx-0.20.3.min.js');
const JSZip = require('../praktyka/vendor/jszip-3.10.1.min.js');

test('XLSX z karty: wskazówki dla liczby, zakresu, różnych formuł, zmian cen i innego pliku', async () => {
  const {inspectBudget} = await import('../praktyka/budzet.js');
  const book = XLSX.read(fs.readFileSync(path.join(__dirname,'../praktyka/budzet-start.xlsx')), {type:'buffer'});
  const tab = book.Sheets[book.SheetNames[0]];
  assert.equal(inspectBudget(book).code,'constant');
  assert.equal(inspectBudget({SheetNames:[],Sheets:{}}).code,'file');
  for (const formula of ['SUM(B7:B9)','SUM(B7:B10)+B10','B7+15+B9+B10']) {
    tab.B11.f = formula; assert.equal(inspectBudget(book).code,'range');
  }
  tab.B11.f = 'SUM(B7:B10)'; assert.equal(inspectBudget(book).code,'first');
  tab.B7.v = 30; assert.equal(inspectBudget(book).code,'second');
  tab.B8.v = 8;
  for (const formula of ['SUM(B7:B10)','$B$10+B9+B8+B7','SUM(B7:B8,B9:B10)']) {
    tab.B11.f = formula; assert.equal(inspectBudget(book).code,'ok');
  }
  tab.B13.f = 'B5+B11'; assert.equal(inspectBudget(book).code,'balance');
  tab.B13.f = 'SUM(B2:B4)-SUM(B7:B10)'; assert.equal(inspectBudget(book).code,'ok');
  tab.B11.f = 'SUMPRODUCT(B7:B10)'; assert.equal(inspectBudget(book).code,'manual');
});

test('Robot: pierwsza próba, pusty program, kwadrat, prostokąt i wielokrotny obwód', async () => {
  const {traceProgram,validProgram,startingProgram} = await import('../praktyka/trasa.js');
  const p = startingProgram();
  assert(!traceProgram(p,'square').complete);
  assert.equal(traceProgram({repeat:2,steps:[]},'square').distance,0);
  p.repeat = 4; p.steps[0].value = 3;
  assert(traceProgram(p,'square').complete);
  assert(!traceProgram(p,'rectangle').complete);
  p.repeat = 8; assert(!traceProgram(p,'square').complete);
  p.repeat = 2; p.steps[0].value = 5; p.steps.push({type:'move',value:3},{type:'turn',value:'right'});
  assert(traceProgram(p,'rectangle').complete);
  assert(!validProgram({repeat:1000,steps:[]}));
});

test('Każda karta dziedziczy metrykę swojego rocznika i prowadzi od właściwej notatki', async () => {
  const {practicalCards, practicalLink} = await import('../praktyka/karty.js?v=cele1');
  const {skillChooser,catalogTags,catalogSection} = await import('../praktyka/wybor.js');
  const {validateDatabase} = await import('../core.js');
  assert.doesNotThrow(() => validateDatabase({version:1,items:practicalCards}));
  for (const c of practicalCards) {
    assert(c.minutes > 0 && c.minutes <= 25);
    assert(c.study.assessment && c.study.point && c.study.program && c.study.support);
    assert(c.study.basis.includes(c.grades[0] === 4 ? '2026' : 'dotychczasowa'));
    assert(practicalLink(c.topicId).includes('#item/'+c.id)); assert(skillChooser(c.grades[0]).includes(c.skill));
  }
  const loops = practicalCards.filter(c => c.id.startsWith('praktyka-petla-'));
  assert.equal(new Set(loops.map(c => c.study.assessment)).size,3);
  assert.equal(new Set(practicalCards.map(c => c.study.support)).size,practicalCards.length);
  assert.deepEqual(catalogTags({tags:['EXCEL','Excel','Excel2016','Excel z tabelą przestawną','SUMA']}),['Excel','SUMA']);
  assert.equal(catalogSection('Arkusz Kalkulacyjny'),catalogSection('1. Arkusz kalkulacyjny'));
});

test('DOCX ogłoszenia V 1.4: wykrywa zawijanie, brak zdania, brak podpisu i poprawną pracę', async () => {
  const {inspectWordAnnouncement} = await import('../praktyka/sprawdz-pliki.js');
  const zip = await JSZip.loadAsync(fs.readFileSync(path.join(__dirname, '../praktyka/ogloszenie-start.docx')));
  const startXml = await zip.file('word/document.xml').async('string');

  assert.equal(inspectWordAnnouncement('<w:document><w:body><w:p><w:r><w:t>Inny tekst</w:t></w:r></w:p></w:body></w:document>').code, 'file');
  assert.equal(inspectWordAnnouncement(startXml).code, 'wrap');

  const noImgXml = startXml.replace(/<w:drawing>[\s\S]*?<\/w:drawing>/, '');
  assert.equal(inspectWordAnnouncement(noImgXml).code, 'no-image');

  const wrappedXml = startXml.replace('<wp:wrapNone/>', '<wp:wrapSquare wrapText="bothSides"/>');
  assert.equal(inspectWordAnnouncement(wrappedXml).code, 'sentence');

  const withSentenceXml = wrappedXml.replace(
    'Otwarcie w piątek.',
    'Najpierw obejrzymy modele z klocków. Otwarcie w piątek.'
  );
  assert.equal(inspectWordAnnouncement(withSentenceXml).code, 'caption');

  const completeXml = withSentenceXml.replace(
    'Podpis ilustracji: ________________________',
    'Podpis ilustracji: Ilustracja: Informatyka w akcji'
  );
  assert.equal(inspectWordAnnouncement(completeXml).code, 'ok');

  // Tolerancja drobnej literówki (SPE) w zdaniu redakcji
  const speTypoXml = wrappedXml
    .replace('Otwarcie w piątek.', 'Najpierw obejrzymi modele z klockow. Otwarcie w piątek.')
    .replace('Podpis ilustracji: ________________________', 'Podpis ilustracji: Informatyka w akcji');
  assert.equal(inspectWordAnnouncement(speTypoXml).code, 'ok');
});

test('SB3 Scratch IV–VI: sprawdza pętle, Pióro i komunikaty Start', async () => {
  const {inspectScratchProject} = await import('../praktyka/sprawdz-pliki.js');
  assert.equal(inspectScratchProject(null, 'praktyka-petla-4').code, 'file');
  assert.equal(inspectScratchProject({targets: [{isStage: false, blocks: {}}]}, 'praktyka-petla-4').code, 'empty');

  const loopOnlyMove = {
    targets: [{
      isStage: false,
      blocks: {
        a: {opcode: 'event_whenflagclicked', next: 'b'},
        b: {opcode: 'control_repeat', inputs: {TIMES: [1, [6, '4']], SUBSTACK: [2, 'c']}},
        c: {opcode: 'motion_movesteps', next: null}
      }
    }]
  };
  assert.equal(inspectScratchProject(loopOnlyMove, 'praktyka-petla-4').code, 'loop-body');

  const squareProject = {
    targets: [{
      isStage: false,
      blocks: {
        a: {opcode: 'event_whenflagclicked', next: 'b'},
        b: {opcode: 'control_repeat', inputs: {TIMES: [1, [6, '4']], SUBSTACK: [2, 'c']}},
        c: {opcode: 'motion_movesteps', next: 'd'},
        d: {opcode: 'motion_turnright', next: null}
      }
    }]
  };
  assert.equal(inspectScratchProject(squareProject, 'praktyka-petla-4').code, 'ok');
  assert.equal(inspectScratchProject(squareProject, 'praktyka-petla-5').code, 'no-pen');

  // Luźna zielona flaga niepołączona z pętlą nie powinna dawać 'ok'
  const detachedLoop = {
    targets: [{
      isStage: false,
      blocks: {
        a: {opcode: 'event_whenflagclicked', next: null},
        b: {opcode: 'control_repeat', inputs: {TIMES: [1, [6, '4']], SUBSTACK: [2, 'c']}},
        c: {opcode: 'motion_movesteps', next: 'd'},
        d: {opcode: 'motion_turnright', next: null}
      }
    }]
  };
  assert.equal(inspectScratchProject(detachedLoop, 'praktyka-petla-4').code, 'no-event');

  const penProject = structuredClone(squareProject);
  penProject.targets[0].blocks.p = {opcode: 'pen_penDown', next: 'b'};
  penProject.targets[0].blocks.a.next = 'p';
  assert.equal(inspectScratchProject(penProject, 'praktyka-petla-5').code, 'ok');

  const broadcastMismatch = {
    targets: [{
      isStage: false,
      blocks: {
        s1: {opcode: 'event_whenflagclicked', next: 's2'},
        s2: {opcode: 'event_broadcast', inputs: {BROADCAST_INPUT: [1, [11, 'Start', 'id1']]}},
        r1: {opcode: 'event_whenbroadcastreceived', fields: {BROADCAST_OPTION: ['Koniec', 'id2']}, next: 'r2'},
        r2: {opcode: 'motion_movesteps', next: null}
      }
    }]
  };
  assert.equal(inspectScratchProject(broadcastMismatch, 'praktyka-petla-6').code, 'mismatch');

  const broadcastOk = structuredClone(broadcastMismatch);
  broadcastOk.targets[0].blocks.r1.fields.BROADCAST_OPTION = ['Start', 'id1'];
  assert.equal(inspectScratchProject(broadcastOk, 'praktyka-petla-6').code, 'ok');
});

test('Zasoby czcionki SPE (Atkinson Hyperlegible) i nowi agenci audytowi są gotowi offline', () => {
  const root = path.join(__dirname, '..');
  for (const font of [
    'fonts/atkinson-hyperlegible-latin-400-normal.woff2',
    'fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2',
    'fonts/atkinson-hyperlegible-latin-700-normal.woff2',
    'fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2',
    'fonts/ATKINSON-LICENSE',
    'praktyka/vendor/jszip-3.10.1.min.js',
    'praktyka/vendor/JSZIP-LICENSE'
  ]) {
    assert(fs.statSync(path.join(root, font)).size > 0, font);
  }
  for (const agent of ['audytor-spe.toml', 'straznik-bezpieczenstwa.toml']) {
    const raw = fs.readFileSync(path.join(root, '.codex/agents', agent), 'utf8');
    assert.match(raw, /^name\s*=\s*"[^"]+"/m);
    assert.match(raw, /^description\s*=\s*"[^"]+"/m);
    assert.match(raw, /developer_instructions\s*=\s*"""[\s\S]+"""/);
  }
});
