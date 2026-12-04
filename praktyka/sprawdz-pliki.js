// Lokalne sprawdzanie kopii pracy ucznia: Word (.docx) dla V 1.4 oraz Scratch (.sb3) dla klas IV–VI.
// Pliki ucznia są analizowane wyłącznie w przeglądarce, bez wysyłania na serwer.

function result(code, message) {
  return {code, message};
}

function safeFromCodePoint(cp) {
  return Number.isInteger(cp) && cp >= 0 && cp <= 0x10FFFF ? String.fromCodePoint(cp) : '';
}

function decodeXmlEntities(text) {
  return String(text || '')
    .replace(/&#(\d+);/g, (_, n) => safeFromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => safeFromCodePoint(parseInt(h, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

function extractWordText(xml) {
  const withBreaks = String(xml || '')
    .replace(/<w:tab\b[^>]*\/?>/gi, ' ')
    .replace(/<w:br\b[^>]*\/?>/gi, '\n')
    .replace(/<\/w:p>/gi, '\n');
  const runs = [...withBreaks.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>|\n/gi)]
    .map(m => (m[0] === '\n' ? '\n' : decodeXmlEntities(m[1])));
  return runs.join('').replace(/[ \t]+/g, ' ').replace(/\n+/g, '\n').trim();
}

export function inspectWordAnnouncement(xml) {
  if (typeof xml !== 'string' || !xml.includes('<w:document')) {
    return result('file', 'Nie rozpoznano treści dokumentu Word. Zapisz kopię ogłoszenia jako plik DOCX i wybierz ją ponownie.');
  }
  const text = extractWordText(xml);
  const lower = text.toLocaleLowerCase('pl');
  const isAnnouncement = lower.includes('wystawa') || lower.includes('robot') || /14[.:]00/.test(lower) || /sal[ai]\s*12/.test(lower);
  if (!isAnnouncement) {
    return result('file', 'Wybierz swoją kopię ogłoszenia z tej karty (wystawa.docx na bazie ogloszenie-start.docx).');
  }

  const hasImage = /<(?:w:drawing|pic:pic|v:imagedata)\b/i.test(xml);
  if (!hasImage) {
    return result('no-image', 'W dokumencie nie znaleziono ilustracji robota. Otwórz plik startowy i ustaw zawijanie obrazu zamiast go usuwać.');
  }

  const drawings = [...xml.matchAll(/<w:drawing\b[\s\S]*?<\/w:drawing>/gi)].map(m => m[0]);
  const picDrawings = drawings.filter(d => /<pic:pic\b/i.test(d));
  const wrapScope = picDrawings.length ? picDrawings.join('\n') : xml;
  const hasWrapNone = /<wp:wrapNone\b/i.test(wrapScope);
  const hasSafeWrap = /<(?:wp:wrapSquare|wp:wrapTight|wp:wrapThrough|wp:wrapTopAndBottom|wp:inline)\b/i.test(wrapScope);
  if (hasWrapNone || !hasSafeWrap) {
    return result('wrap', 'Obraz nadal ma ustawienie „Przed tekstem” lub „Za tekstem” i może zakrywać godzinę. Zaznacz robota (albo naciśnij Alt+F10) i wybierz Formatowanie → Zawijaj tekst → Kwadrat.');
  }

  const hasDay = /pi[aą]tek/i.test(lower);
  const hasHour = /14[.:]00/.test(lower);
  const hasRoom = /sal[ai]\s*12/.test(lower);
  if (!hasDay || !hasHour || !hasRoom) {
    return result('missing-info', 'Sprawdź, czy w ogłoszeniu nadal widać wszystkie trzy informacje: dzień (piątek), godzinę (14.00) i salę (12).');
  }

  const hasEditorialSentence =
    /najpierw\s+obejrzym\w*\s+model\w*\s+z\s+klock/i.test(lower) ||
    lower.split('\n').some(line => /najpierw/i.test(line) && /model/i.test(line) && /klock/i.test(line));
  if (!hasEditorialSentence) {
    return result('sentence', 'Zawijanie obrazu wygląda dobrze! Dopisz jeszcze zdanie redakcji: „Najpierw obejrzymy modele z klocków.” przed godziną otwarcia, zapisz plik i sprawdź ponownie.');
  }

  const hasUnderscorePlaceholder = /_{4,}/.test(text);
  const hasKnownSource = /informatyka\s+w\s+akcji|rysunek\s+nauczyciela/i.test(lower);
  const hasCustomCaption = /(?:podpis\s+ilustracji|ilustracja|autor)\s*:\s*["„”'«»]?\s*[\p{L}\p{N}][\p{L}\p{N}\s.,-]{2,}/iu.test(lower);
  if (hasUnderscorePlaceholder || (!hasKnownSource && !hasCustomCaption)) {
    return result('caption', 'Układ i dopisane zdanie są gotowe. Uzupełnij jeszcze podpis źródła ilustracji (usuń podkreślniki i wpisz np. „Ilustracja: Informatyka w akcji”).');
  }

  const squareNote = /<wp:wrapSquare\b/i.test(wrapScope) ? ' (Zawijaj tekst: Kwadrat)' : '';
  return result('ok', 'Gotowe! Obraz nie zakrywa już tekstu' + squareNote + ', dopisane zdanie i godzina 14.00 są w dokumencie, a ilustracja ma podpis źródła. Otwórz jeszcze plik w Wordzie i pokaż nauczycielowi efekt.');
}

function collectChainOpcodes(blocks, startId, visited = new Set(), depth = 0) {
  if (depth > 64) return [];
  const opcodes = [];
  let currentId = startId;
  while (currentId && typeof currentId === 'string' && !visited.has(currentId)) {
    visited.add(currentId);
    const block = blocks[currentId];
    if (!block || typeof block !== 'object') break;
    if (block.opcode) opcodes.push(block.opcode);
    const inputs = block.inputs || {};
    for (const key of ['SUBSTACK', 'SUBSTACK2']) {
      const ref = inputs[key];
      if (Array.isArray(ref) && typeof ref[1] === 'string') {
        opcodes.push(...collectChainOpcodes(blocks, ref[1], visited, depth + 1));
      }
    }
    currentId = block.next;
  }
  return opcodes;
}

function isConnectedToEvent(blocks, blockId) {
  const seen = new Set();
  let cur = blockId;
  let steps = 0;
  while (cur && typeof cur === 'string' && !seen.has(cur) && steps < 256) {
    seen.add(cur);
    steps++;
    const b = blocks[cur];
    if (!b || typeof b !== 'object') return false;
    if (typeof b.opcode === 'string' && /^event_when/.test(b.opcode)) return true;
    cur = b.parent;
  }
  const reachable = new Set();
  function walk(id, depth) {
    if (!id || typeof id !== 'string' || reachable.has(id) || depth > 64) return;
    reachable.add(id);
    const b = blocks[id];
    if (!b || typeof b !== 'object') return;
    if (b.next) walk(b.next, depth + 1);
    for (const key of ['SUBSTACK', 'SUBSTACK2']) {
      const ref = b.inputs?.[key];
      if (Array.isArray(ref) && typeof ref[1] === 'string') walk(ref[1], depth + 1);
    }
  }
  for (const [id, b] of Object.entries(blocks)) {
    if (b && typeof b === 'object' && typeof b.opcode === 'string' && /^event_when/.test(b.opcode)) {
      walk(id, 0);
    }
  }
  return reachable.has(blockId);
}

function extractBroadcastName(input) {
  if (!Array.isArray(input)) return '';
  for (const part of input) {
    if (Array.isArray(part) && part[0] === 11 && typeof part[1] === 'string') {
      return part[1].trim();
    }
  }
  return '';
}

function extractRepeatCount(input) {
  if (!Array.isArray(input)) return null;
  for (const part of input) {
    if (Array.isArray(part) && part.length >= 2 && part[1] !== '' && part[1] !== null && Number.isFinite(Number(part[1]))) {
      return Number(part[1]);
    }
  }
  return null;
}

function isMoveOpcode(op) {
  return /^motion_(movesteps|changexby|changeyby|gotoxy|glidesecstoxy|glideto)$/.test(op);
}

function isTurnOpcode(op) {
  return /^motion_(turnright|turnleft|pointindirection)$/.test(op);
}

export function inspectScratchProject(project, cardId = 'praktyka-petla-4') {
  if (!project || typeof project !== 'object' || !Array.isArray(project.targets)) {
    return result('file', 'Nie rozpoznano projektu Scratch 3. Zapisz projekt jako plik .sb3 (Plik → Zapisz na swoim komputerze) i wybierz go ponownie.');
  }

  const allTargets = project.targets.filter(t => t && typeof t === 'object' && t.blocks && typeof t.blocks === 'object');
  const sprites = allTargets.filter(t => !t.isStage);
  if (!sprites.length) {
    return result('empty', 'Projekt nie zawiera jeszcze żadnego duszka ze skryptem.');
  }

  const allBlocks = [];
  const spriteBlocks = [];
  for (const target of allTargets) {
    for (const [id, block] of Object.entries(target.blocks)) {
      if (block && typeof block === 'object' && block.opcode) {
        const entry = {target, id, block};
        allBlocks.push(entry);
        if (!target.isStage) spriteBlocks.push(entry);
      }
    }
  }

  if (!spriteBlocks.length) {
    return result('empty', 'Duszek nie ma jeszcze ułożonych bloków. Zbuduj skrypt w Scratchu, zapisz plik .sb3 i spróbuj ponownie.');
  }

  if (cardId === 'praktyka-petla-6') {
    const sent = [];
    const connectedSent = [];
    const received = [];
    for (const {target, id, block} of allBlocks) {
      if (block.opcode === 'event_broadcast' || block.opcode === 'event_broadcastandwait') {
        const name = extractBroadcastName(block.inputs?.BROADCAST_INPUT).toLocaleLowerCase('pl');
        sent.push(name);
        if (isConnectedToEvent(target.blocks, id)) connectedSent.push(name);
      }
      if (block.opcode === 'event_whenbroadcastreceived') {
        const field = block.fields?.BROADCAST_OPTION;
        const name = Array.isArray(field) && typeof field[0] === 'string' ? field[0].trim() : '';
        const reaction = collectChainOpcodes(target.blocks, block.next);
        received.push({name: name.toLocaleLowerCase('pl'), rawName: name, reaction});
      }
    }

    if (!sent.length) {
      return result('no-broadcast', 'Brakuje bloku nadającego komunikat („nadaj komunikat …”). Dodaj go pod zieloną flagą lub zdarzeniem startowym.');
    }
    if (!connectedSent.length) {
      return result('no-event', 'Blok „nadaj komunikat …” jest gotowy. Połącz go ze zdarzeniem startowym (np. „kiedy kliknięto zieloną flagę”), aby komunikat faktycznie się wysłał.');
    }
    if (!received.length) {
      return result('no-receiver', 'Masz nadawcę komunikatu, ale brakuje odbiorcy („kiedy otrzymam …”). Dodaj drugi skrypt reagujący na komunikat.');
    }
    const matched = received.filter(r => r.name && connectedSent.includes(r.name));
    if (!matched.length) {
      return result('mismatch', 'Nazwa nadawanego komunikatu różni się od nazwy w bloku „kiedy otrzymam …”. Ustaw tę samą nazwę (np. „Start”) w obu skryptach.');
    }
    const active = matched.find(r => r.reaction.length > 0);
    if (!active) {
      return result('no-reaction', 'Komunikat „' + (matched[0].rawName || 'Start') + '” jest dobrze połączony, ale pod blokiem „kiedy otrzymam” brakuje polecenia reakcji (np. przesuń o 30 kroków).');
    }
    const hasMove = active.reaction.some(op => isMoveOpcode(op) || isTurnOpcode(op));
    return result('ok', 'Gotowe! Projekt zawiera nadawcę i odbiorcę komunikatu „' + (active.rawName || 'Start') + '”' + (hasMove ? ' wraz z reakcją ruchu duszka' : ' wraz z reakcją duszka') + '. Uruchom zieloną flagę w Scratchu i pokaż efekt nauczycielowi.');
  }

  const hasEvent = allBlocks.some(({block}) => /^event_when/.test(block.opcode));
  const loops = spriteBlocks.filter(({block}) => block.opcode === 'control_repeat');
  const hasPenDown = spriteBlocks.some(({target, id, block}) => block.opcode === 'pen_penDown' && isConnectedToEvent(target.blocks, id));

  if (cardId === 'praktyka-petla-5' && !hasPenDown) {
    return result('no-pen', 'Dodaj rozszerzenie Pióro i połącz blok „przyłóż pisak” ze zdarzeniem startowym, aby duszek zostawiał ślad rysowanej figury.');
  }

  if (!loops.length) {
    return result('no-loop', 'Brakuje bloku pętli „powtórz … razy”. Umieść powtarzany ruch i obrót wewnątrz bloku powtarzania.');
  }

  const loopInfo = loops.map(({target, id, block}) => {
    const subRef = block.inputs?.SUBSTACK;
    const body = Array.isArray(subRef) && typeof subRef[1] === 'string'
      ? collectChainOpcodes(target.blocks, subRef[1])
      : [];
    return {
      count: extractRepeatCount(block.inputs?.TIMES),
      hasMove: body.some(isMoveOpcode),
      hasTurn: body.some(isTurnOpcode),
      hasEventParent: isConnectedToEvent(target.blocks, id),
      bodyCount: body.length
    };
  });

  const validLoop = loopInfo.find(l => l.hasMove && l.hasTurn && l.hasEventParent && (l.count === null || l.count >= 2))
    || loopInfo.find(l => l.hasMove && l.hasTurn && l.hasEventParent)
    || loopInfo.find(l => l.hasMove && l.hasTurn);
  if (!validLoop) {
    return result('loop-body', 'Masz blok „powtórz”, ale wewnątrz pętli potrzebne są zarówno blok ruchu (np. przesuń o … kroków), jak i obrotu (np. obróć o 90 stopni).');
  }

  if (!hasEvent || !validLoop.hasEventParent) {
    return result('no-event', 'Pętla z ruchem i obrotem jest gotowa. Połącz ją bezpośrednio ze zdarzeniem startowym (np. „kiedy kliknięto zieloną flagę”) na początku tego samego skryptu.');
  }

  if (validLoop.count !== null && validLoop.count < 2) {
    return result('repeat-count', 'Liczba powtórzeń w pętli musi wynosić co najmniej 2 (np. 4 dla kwadratu). Popraw wartość w bloku „powtórz … razy”.');
  }

  if (cardId === 'praktyka-petla-5') {
    const countInfo = validLoop.count ? ' (liczba powtórzeń: ' + validLoop.count + ')' : '';
    return result('ok', 'Gotowe! Projekt używa rozszerzenia Pióro („przyłóż pisak”) oraz pętli z ruchem i obrotem' + countInfo + '. Uruchom projekt w Scratchu i sprawdź narysowaną figurę.');
  }

  const countInfo = validLoop.count ? ' (liczba powtórzeń: ' + validLoop.count + ')' : '';
  return result('ok', 'Gotowe! Skrypt uruchamia się ze zdarzenia i powtarza parę poleceń ruchu oraz obrotu w pętli' + countInfo + '. Pokaż nauczycielowi działanie programu w Scratchu.');
}
