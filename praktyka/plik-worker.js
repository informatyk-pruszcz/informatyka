importScripts('./vendor/jszip-3.10.1.min.js');

const MAX_UNCOMPRESSED_BYTES = 5 * 1024 * 1024;
const MAX_ZIP_ENTRIES = 2000;

function readEntryLimited(entry, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    const stream = entry.internalStream('uint8array');
    stream
      .on('data', chunk => {
        if (settled) return;
        total += chunk.byteLength;
        if (total > maxBytes) {
          settled = true;
          stream.pause();
          reject(new Error('LIMIT'));
          return;
        }
        chunks.push(chunk);
      })
      .on('error', err => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      })
      .on('end', () => {
        if (settled) return;
        settled = true;
        const merged = new Uint8Array(total);
        let offset = 0;
        for (const chunk of chunks) {
          merged.set(chunk, offset);
          offset += chunk.byteLength;
        }
        resolve(new TextDecoder('utf-8').decode(merged));
      })
      .resume();
  });
}

self.onmessage = async event => {
  try {
    const {kind, cardId, bytes} = event.data || {};
    const {inspectWordAnnouncement, inspectScratchProject} = await import('./sprawdz-pliki.js');
    const zip = await JSZip.loadAsync(bytes);

    if (Object.keys(zip.files).length > MAX_ZIP_ENTRIES) {
      self.postMessage('Archiwum zawiera zbyt wiele plików. Zapisz czystą kopię pracy i spróbuj ponownie.');
      return;
    }

    if (kind === 'docx') {
      const entry = zip.file('word/document.xml');
      if (!entry) {
        self.postMessage('Ten plik nie jest poprawnym dokumentem Word (.docx). Zapisz ogłoszenie jako DOCX i spróbuj ponownie.');
        return;
      }
      const xml = await readEntryLimited(entry, MAX_UNCOMPRESSED_BYTES);
      self.postMessage(inspectWordAnnouncement(xml).message);
      return;
    }

    if (kind === 'sb3') {
      const entry = zip.file('project.json');
      if (!entry) {
        self.postMessage('Ten plik nie jest poprawnym projektem Scratch 3 (.sb3). Wybierz w Scratchu Plik → Zapisz na swoim komputerze.');
        return;
      }
      const raw = await readEntryLimited(entry, MAX_UNCOMPRESSED_BYTES);
      self.postMessage(inspectScratchProject(JSON.parse(raw), cardId).message);
      return;
    }

    self.postMessage('Nieobsługiwany format pliku.');
  } catch (err) {
    if (err && err.message === 'LIMIT') {
      self.postMessage('Plik po rozpakowaniu jest zbyt duży do sprawdzenia w przeglądarce. Pokaż zapisaną pracę bezpośrednio nauczycielowi.');
      return;
    }
    self.postMessage('Nie udało się odczytać pliku. Upewnij się, że zapisałeś kopię we właściwym formacie i spróbuj ponownie.');
  }
};
