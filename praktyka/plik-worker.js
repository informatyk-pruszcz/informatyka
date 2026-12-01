const MAX_UNCOMPRESSED_BYTES = 5 * 1024 * 1024;

self.onmessage = async event => {
  try {
    const {kind, cardId, bytes} = event.data || {};
    importScripts('./vendor/jszip-3.10.1.min.js');
    const {inspectWordAnnouncement, inspectScratchProject} = await import('./sprawdz-pliki.js');
    const zip = await JSZip.loadAsync(bytes);

    if (kind === 'docx') {
      const entry = zip.file('word/document.xml');
      if (!entry) {
        self.postMessage('Ten plik nie jest poprawnym dokumentem Word (.docx). Zapisz ogłoszenie jako DOCX i spróbuj ponownie.');
        return;
      }
      const xml = await entry.async('string');
      if (xml.length > MAX_UNCOMPRESSED_BYTES) {
        self.postMessage('Plik jest zbyt duży do sprawdzenia w przeglądarce. Pokaż zapisany dokument nauczycielowi w Wordzie.');
        return;
      }
      self.postMessage(inspectWordAnnouncement(xml).message);
      return;
    }

    if (kind === 'sb3') {
      const entry = zip.file('project.json');
      if (!entry) {
        self.postMessage('Ten plik nie jest poprawnym projektem Scratch 3 (.sb3). Wybierz w Scratchu Plik → Zapisz na swoim komputerze.');
        return;
      }
      const raw = await entry.async('string');
      if (raw.length > MAX_UNCOMPRESSED_BYTES) {
        self.postMessage('Projekt jest zbyt duży do szybkiego odczytu. Pokaż działanie skryptu nauczycielowi w Scratchu.');
        return;
      }
      self.postMessage(inspectScratchProject(JSON.parse(raw), cardId).message);
      return;
    }

    self.postMessage('Nieobsługiwany format pliku.');
  } catch {
    self.postMessage('Nie udało się odczytać pliku. Upewnij się, że zapisałeś kopię we właściwym formacie i spróbuj ponownie.');
  }
};
