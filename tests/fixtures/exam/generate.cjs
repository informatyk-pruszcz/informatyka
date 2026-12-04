// Publiczne, całkowicie fikcyjne dane. To nie są szkolne arkusze ani ich klucze.
const fs = require('node:fs');
const path = require('node:path');
const XLSX = require('../../../praktyka/vendor/xlsx-0.20.3.min.js');
for (const [index, group] of [...'ABC'].entries()) {
  for (const role of ['Uczen', 'Nauczyciel']) {
    const sheet = XLSX.utils.aoa_to_sheet([
      ['FIKCYJNY PLIK TESTOWY — nie używać do oceniania'],
      ['Grupa', group], ['Przedmiot', 'Liczba'], ['Papierowe gwiazdy', index + 2],
      ['Papierowe koła', index + 4], ['Razem', null]
    ]);
    if (role === 'Nauczyciel') sheet.B6 = { t: 'n', f: 'SUM(B4:B5)', v: 2 * index + 6 };
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Test');
    fs.writeFileSync(path.join(__dirname, `${group}-${role}.xlsx`), XLSX.write(workbook, {type:'buffer',bookType:'xlsx'}));
  }
}
console.log('Utworzono sześć fikcyjnych plików XLSX w tests/fixtures/exam.');
