import {esc} from '../core.js';
import {curriculum} from '../curriculum.js';
import {practicalCards} from './karty.js';

const otherSkills = {
  4: [['Kopiuję plik między folderami','#item/karta-4-1-urzadzenia-pliki','Pliki i foldery']],
  5: [['Tworzę czytelny slajd','#item/karta-5-2-1-prezentacja','PowerPoint']],
  6: [['Porównuję dane na wykresie','#item/karta-6-2-4-wykresy','Excel']],
  7: [['Buduję pierwszą stronę WWW','#item/karta-7-2-1-pierwsza-strona','HTML'],['Pracuję na warstwach obrazu','#item/karta-7-3-1-gimp','GIMP']],
  8: [['Kopiuję formuły ze stałym adresem','#item/karta-8-1-rentownosc-excel','Excel'],['Naprawiam błędy w Pythonie','./python-lab/#naprawa','Napraw kod']]
};
export function skillChooser(grade) {
  const entries = practicalCards.filter(c => c.grades.includes(Number(grade))).map(c => [c.skill, '#item/' + c.id, c.minutes + ' min']);
  const links = entries.concat(otherSkills[grade] || []).map(([label, href, detail]) =>
    '<a href="' + esc(href) + '"><strong>' + esc(label) + '</strong><small>' + esc(detail) + '</small></a>');
  return '<section class="skill-choices" aria-labelledby="skill-question"><h2 id="skill-question">Co chcesz przećwiczyć?</h2><div>' + links.join('') + '</div></section>';
}
export function catalogTags(item, tool = '') {
  const tags = new Set();
  for (const tag of item.tags || []) {
    const name = tag.trim();
    const isExcel = /^(?:(?:ms|microsoft)\s*)?excel(?:\s*(?:20\d\d(?: pl)?|z tabelą przestawną))?$|^arkusz\s*kalkulacyjny$/i.test(name);
    if (name) tags.add(isExcel ? 'Excel' : name);
  }
  if (/\bexcel\b/i.test(tool)) tags.add('Excel');
  return [...tags];
}
const gradeSections = Object.fromEntries([4, 5, 6, 7, 8].map(g => [
  g, [...new Set(curriculum.filter(t => t.grade === g).map(t => t.section))]
]));
const allCurriculumSections = [...new Set(curriculum.map(t => t.section))];
const stripNum = s => String(s || '').trim().replace(/^\d+\.\s*/, '').toLocaleLowerCase('pl');

const gradeSectionAliases = {
  4: [
    [/^(?:klawiatura|edytor tekstu)$/i, '4. Edytor tekstu']
  ],
  5: [
    [/^(?:klawiatura|edytor tekstu)$/i, '1. Klawiatura zamiast pióra. Piszemy w edytorze tekstu'],
    [/^(?:3\.\s*)?programowanie w scratchu$/i, '3. Kocie sztuczki. Więcej funkcji programu Scratch']
  ],
  6: [
    [/^(?:1\.\s*ja w sieci(?:\..+)?|warsztat pisania)$/i, '1. Nie daj się złapać. Jak bezpiecznie korzystać z internetu?'],
    [/^(?:\d+\.\s*)?arkusz kalkulacyjny(?: i analiza danych)?$/i, '2. Nie tylko kalkulator. Tabele i wykresy w arkuszu kalkulacyjnym'],
    [/^(?:\d+\.\s*)?programowanie w scratchu$/i, '3. Po nitce do kłębka. Tworzenie gier w programie Scratch']
  ],
  7: [
    [/^(?:edytor tekstu|warsztat pisania)$/i, '4. Praca z dokumentem tekstowym']
  ],
  8: [
    [/^(?:\d+\.\s*)?arkusz kalkulacyjny(?: i analiza danych)?$/i, '1. Arkusz kalkulacyjny'],
    [/^(?:(?:\d+\.\s*)?programowanie w języku python|algorytmika i programowanie)$/i, '2. Programowanie w języku Python']
  ]
};

export function catalogSection(section, grade = '') {
  const raw = String(section || '').trim();
  if (!raw) return '';
  const g = Number(grade);
  if (gradeSections[g]) {
    const exact = gradeSections[g].find(s => s.toLocaleLowerCase('pl') === raw.toLocaleLowerCase('pl'));
    if (exact) return exact;
    for (const [re, target] of gradeSectionAliases[g] || []) {
      if (re.test(raw)) return target;
    }
    const base = stripNum(raw);
    const byName = gradeSections[g].find(s => stripNum(s) === base);
    if (byName) return byName;
    return raw;
  }
  if (/^(?:\d+\.\s*)?arkusz kalkulacyjny(?: i analiza danych)?$/i.test(raw)) return '1. Arkusz kalkulacyjny';
  if (/^(?:(?:\d+\.\s*)?programowanie w języku python|algorytmika i programowanie)$/i.test(raw)) return '2. Programowanie w języku Python';
  if (/^komputer i ty$/i.test(raw)) return '1. Komputer i Ty';
  if (/^programowanie w scratchu$/i.test(raw)) return '5. Programowanie w Scratchu';
  if (/^3\.\s*programowanie w scratchu$/i.test(raw)) return '3. Kocie sztuczki. Więcej funkcji programu Scratch';
  if (/^1\.\s*ja w sieci\./i.test(raw)) return '1. Nie daj się złapać. Jak bezpiecznie korzystać z internetu?';
  if (/^strony www$/i.test(raw)) return '2. Strony WWW';
  return raw;
}

export function sortCatalogSections(sections, grade = '') {
  const g = Number(grade);
  const order = gradeSections[g] || allCurriculumSections;
  const rank = new Map(order.map((s, idx) => [s, idx]));
  return [...sections].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a) : (/^powtórzenie$/i.test(a) ? 2000 : 1000);
    const rb = rank.has(b) ? rank.get(b) : (/^powtórzenie$/i.test(b) ? 2000 : 1000);
    if (ra !== rb) return ra - rb;
    return a.localeCompare(b, 'pl', {numeric: true});
  });
}
