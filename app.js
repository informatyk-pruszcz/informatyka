import {lessonMetadata} from './curriculum-metadata.js';
import {aiWriting} from './ai-writing.js';
import {grade5Worksheets,extraWorksheets,isWorksheet,isExtraWorksheet} from './worksheet-catalog.js';
let lessonRenderId = 0;
import {mountWorksheet as loadWorksheet} from './src/features/worksheet-host.js';
import {modularNotes} from './src/content/lessons.js';
import {notePracticeLink} from './src/components/practice-link.js';
function mountWorksheet(id,host,renderId){return loadWorksheet(id,host,{isCurrent:()=>renderId===lessonRenderId,toast});}
import {practicalCards, practicalLink} from './praktyka/karty.js';
import {skillChooser, catalogTags, catalogSection, sortCatalogSections} from './praktyka/wybor.js';
let releasePractical;
let releaseVisuals;
let visualsModPromise = null;
const loadVisuals = () => (visualsModPromise ??= import('./src/features/interactive-visuals.js'));
const allWorksheets = [...grade5Worksheets, ...extraWorksheets, ...practicalCards];
const noteContents = {...modularNotes};
let notesLoaded = false, notesPromise = null;
function ensureNotes() {
  if (notesLoaded) return Promise.resolve();
  return (notesPromise ??= Promise.all([
    import('./notes-grade4.js'),
    import('./notes-grade5.js'),
    import('./notes-grade6.js'),
    import('./notes-grade7.js'),
    import('./notes-audit.js')
  ]).then(([g4, g5, g6, g7, au]) => {
    Object.assign(noteContents, g4.noteContents, g5.grade5Notes, g6.grade6Notes, g7.grade7Notes, au.auditNotes, modularNotes);
    notesLoaded = true;
  }));
}
let examMod = null, examModPromise = null;
const loadExam = () => (examModPromise ??= import('./exam.js').then(m => (examMod = m)));
let wordExamModPromise = null;
const loadWordExam = () => (wordExamModPromise ??= import('./word-exam.js?v=20261204'));
let fastCheckModPromise = null;
const loadFastCheck = () => (fastCheckModPromise ??= import('./fast-check.js'));
let practicalModPromise = null;
const loadPractical = () => (practicalModPromise ??= import('./praktyka/zajecia.js'));
let progressModPromise = null;
const loadProgress = () => (progressModPromise ??= import('./src/features/student-progress.js'));
import {curriculum} from './curriculum.js';
for (const topic of curriculum.filter(t => t.grade === 8 && t.chapter === '1')) {
  const fragment = topic.number.replace('.', '-');
  noteContents['topic-8-' + fragment] = {
    pending: false,
    summary: 'Interaktywna lekcja z podglądami arkusza i quizem.',
    body: '<p>Obejrzyj trzy przykłady i sprawdź swoje odpowiedzi.</p><p><a href="./arkusz-viii.html#' + fragment + '">Otwórz lekcję ' + topic.number + ' w pracowni arkusza →</a></p>',
    source: 'Opracowanie na podstawie notatek nauczyciela.'
  };
}
for (const [id, anchor, summary] of [
  ['3','cpp','C++ zamiast Pythona: od kodu źródłowego do sortowania tablicy.'],
  ['4-1','4-1','Przygotujcie wyniki zawodów, zdjęcia i wspólną relację.'],
  ['4-2','4-2','Zaplanuj ruch postaci i przetestuj granice planszy.']
]) {
  noteContents['topic-8-'+id]={pending:false,summary,body:'<p>'+summary+'</p><p><a href="./projekty-viii.html#'+anchor+'">Otwórz notatkę i Fast Check →</a></p>',source:'Na podstawie notatki nauczyciela do programu „Lubię to!”.'};
}
import {seed} from './seed.js';
import {TYPES,esc,checkAnswer,gaps,contestStatus,validURL,embedURL,validateDatabase,sanitize} from './core.js';
import {connectCloud} from './cloud.js';
const EXAM_ID = 'system-excel8-access';
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const KEY='informatyka-db-v1',META='informatyka-sync-v1';
let data=structuredClone(seed),grade='',type='',tag='',section='',query='',fromSearch=false,admin=false,cloud=null,remote=null,revision=0,dirty=false,toastTimer;
try{const saved=localStorage.getItem(KEY);if(saved)data=validateDatabase(JSON.parse(saved));const m=JSON.parse(localStorage.getItem(META)||'{}');revision=m.revision||0;dirty=!!m.dirty;}catch{setTimeout(()=>toast('Nie udało się odczytać lokalnej bazy. Wczytano materiały startowe.'),200);}
// This built-in tool is shipped with the site, independently of the editable Firebase library.
const HTML_LAB={id:'builtin-html-lab',type:'code',grades:[7],title:'Pracownia HTML — od pierwszego znacznika do własnej strony',section:'2. Strony WWW',tags:['HTML','CSS','od podstaw'],summary:'15 ćwiczeń i 3 projekty. Wpisuj kod, oglądaj efekt na żywo i korzystaj z podpowiedzi.',body:'<p>Interaktywna pracownia HTML z podglądem na żywo, sprawdzaniem kodu i zapisem postępu.</p><p><a class="btn primary" href="./html-lab/">Otwórz Pracownię HTML →</a></p>'};
const PYTHON_LAB={id:'builtin-python-lab',type:'code',grades:[7,8],title:'Pracownia Python — od pierwszego programu do własnej gry',section:'Programowanie w języku Python',tags:['Python','od podstaw','programowanie'],summary:'24 ćwiczenia: kod, działająca konsola, podpowiedzi błędów i 3 projekty. Zapis oraz wczytywanie kodu i postępu.',body:'<p>Interaktywna pracownia Python w przeglądarce: 24 ćwiczenia, 12 zadań „Napraw kod” oraz 3 projekty.</p><p><a class="btn primary" href="./python-lab/">Otwórz Pracownię Python →</a></p>'};
const KURATORYJNY_TRENER = {
  id: 'konkurs-kuratoryjny-trener', type: 'contest', grades: [6, 7, 8],
  title: 'Trener i Generator Zadań — Kuratoryjny Konkurs Informatyczny (Klasy 6–8)', section: 'Konkursy',
  tags: ['konkurs kuratoryjny', 'generator zadań', 'algorytmy', 'Excel', 'Python', 'systemy liczbowe'],
  summary: '405 ćwiczeń z 17 arkuszy pomorskich (2020–2026), Śląska II st. i uzupełnienia ZPE, konsola Python (32 algorytmy + Google Colab), 8 generatorów, prezentacja i mini-podręcznik A4.',
  body: '<p>Interaktywne centrum przygotowawcze do Kuratoryjnego Konkursu Informatycznego dla klas 6–8: 405 ćwiczeń na podstawie arkuszy pomorskich z lat 2020–2026, rozszerzenia Śląsk II st. oraz e-podręczników ZPE, konsola Python 3 z 32 klasycznymi algorytmami (z komentarzami, schematami, pułapkami, własnym input() i notatnikiem Google Colab), 8 generatorów, trening na czas (20 lub 60 minut) i brudnopis.</p><p><a class="btn primary" href="./konkursy/kuratoryjny-trener.html">Uruchom Trener i Konsolę Python →</a> <a class="btn" href="./konkursy/prezentacja-etap-rejonowy.html">Prezentacja (19 slajdów)</a> <a class="btn" href="./konkursy/mini-podrecznik-etap-rejonowy.html">Mini-podręcznik A4 (32 str.)</a></p>',
  prep: './konkursy/kuratoryjny-trener.html',
  start: '2026-09-01',
  end: '2027-06-30'
};
const INTERNETOWE_PRAWO_JAZDY = {
  id: 'konkurs-internetowe-prawo-jazdy', type: 'contest', grades: [4],
  title: 'Internetowe Prawo Jazdy', section: 'Konkursy',
  tags: ['bezpieczeństwo w sieci', 'komiks', 'lapbook'],
  summary: 'Przygotuj komiks lub lapbook o bezpiecznym internecie. Odznaczaj wykonane zadania na checkliście. Wystawa prac: 25 listopada 2026 r.',
  body: '<p>Karta konkursowa i checklista ucznia do projektu komiksu lub lapbooka o bezpieczeństwie w sieci.</p><p><a class="btn primary" href="./konkursy/internetowe-prawo-jazdy.html">Otwórz kartę konkursu →</a></p>',
  prep: './konkursy/internetowe-prawo-jazdy.html',
  start: '2026-11-01',
  end: '2026-11-23'
};
const TYPING_LAB={id:'builtin-typing-lab',type:'task',grades:[4,5],title:'Pracownia klawiatury — polskie znaki i symbole',section:'Klawiatura',tags:['klawiatura','polskie znaki','trening'],summary:'4 poziomy, 20 ćwiczeń. Poznaj AltGr, Shift i położenie znaków. Ćwicz bez presji czasu.',body:'<p>Ćwicz polski układ programisty (prawy Alt, Shift i znaki specjalne) bez presji czasu.</p><p><a class="btn primary" href="./klawiatura.html">Otwórz Pracownię klawiatury →</a></p>'};
const PISMA_WORD={id:'builtin-pisma-word',type:'task',grades:[4,5,6,7,8],title:'Pracownia pism w MS Word 2016 — 9 wzorów od zaproszenia po odwołanie',section:'Edytor tekstu',tags:['Word','pisma urzędowe','sierotki','formatowanie'],summary:'9 wzorów pism (kl. IV–VIII): makieta kartki A4 z rentgenem ¶, inspektor skrótów MS Word 2016, lista 4 warstw i kopiowacz formuły Ctrl+H.',body:'<p>Interaktywna pracownia 9 pism w MS Word 2016 dla klas IV–VIII: od zaproszenia i ogłoszenia, przez podanie, zaświadczenie i protokół, po list otwarty, reklamację, list motywacyjny i odwołanie.</p><p><a class="btn primary" href="./pisma-word.html">Otwórz Pracownię pism Word →</a></p>'};
const BUILTIN_ITEMS=[HTML_LAB,PYTHON_LAB,TYPING_LAB,PISMA_WORD,KURATORYJNY_TRENER,INTERNETOWE_PRAWO_JAZDY];
const BUILTIN_IDS=new Set(BUILTIN_ITEMS.map(x=>x.id));
function topicNotes(){return curriculum.map(t=>({id:`topic-${t.grade}-${t.number.replace('.','-')}`,type:'note',grades:[t.grade],title:t.title,section:t.section,tags:t.optional?['Temat dodatkowy']:[],summary:`Temat ${t.number} · ${t.hours} godz. · Notatka do uzupełnienia`,body:'<p>Ten temat pochodzi z rozkładu materiału. Notatka z lekcji jest w przygotowaniu.</p>',source:`Układ i nazwa tematu według dostarczonego rozkładu materiału dla klasy ${t.grade}.`,pending:true,...(noteContents[`topic-${t.grade}-${t.number.replace('.','-')}`]||{})}));}
function visibleSaved() {
 return data.items.filter(i=>i.id!==EXAM_ID && (admin || !i.draft));
}
function restorePublished(items) {
 const drafts=data.items.filter(i=>i.draft);
 const ids=new Set(drafts.map(i=>i.id));
 return {version:1,items:[...drafts,...items.filter(i=>!ids.has(i.id))]};
}
function libraryItems(){const visible=visibleSaved(),saved=new Map(visible.map(i=>[i.id,i])),topics=topicNotes(),wsIds=new Set(allWorksheets.map(w=>w.id)),ids=new Set([...BUILTIN_IDS,...topics.map(i=>i.id),...wsIds]);return [...BUILTIN_ITEMS,...allWorksheets.map(w=>saved.get(w.id)||w),saved.get(aiWriting.id)||aiWriting,...topics.map(i=>saved.get(i.id)||i),...visible.filter(i=>!ids.has(i.id)&&i.id!==aiWriting.id)];}
const studyFields={basis:'Wersja podstawy',point:'Punkt podstawy',year:'Rok szkolny',tool:'Narzędzie',product:'Efekt pracy',assessment:'Sposób sprawdzenia',program:'Program i temat',support:'Dostosowanie pracy'};
const selectedLesson = {
  'builtin-html-lab':'topic-7-2-1', 'builtin-python-lab':'topic-8-2-1', 'builtin-typing-lab':'topic-4-4-1',
  'karta-4-1-urzadzenia-pliki':'topic-4-1-3', 'karta-4-2-korzystanie-z-internetu':'topic-4-2-5',
  'powtorzenie-4-2-cyber-detektywi':'topic-4-2-5', 'karta-4-3-1-grafika':'topic-4-3-1',
  'karta-4-3-3-warstwy':'topic-4-3-3', 'powtorzenie-4-3-grafika':'topic-4-3-4', 'karta-4-3-4-swiateczna-tapeta':'topic-4-3-4',
  'karta-5-1-2-zupa':'topic-5-1-2', 'karta-5-1-2-tosty':'topic-5-1-2', 'karta-5-1-3-planer':'topic-5-1-3',
  'karta-5-misja-grafika':'topic-5-1-4', 'karta-5-atlas-odkrywcy':'topic-5-1-5',
  'powtorzenie-5-1-edytor-tekstu':'topic-5-1-1', 'karta-5-2-1-prezentacja':'topic-5-2-1',
  'karta-5-2-2-album':'topic-5-2-2', 'karta-5-2-3-bezszwowa-tasma':'topic-5-2-3',
  'karta-5-2-5-podzespoly':'topic-5-2-5', 'karta-5-2-6-za-kulisami-swiat':'topic-5-2-5',
  'karta-6-2-1-plan-lekcji':'topic-6-2-1', 'karta-6-2-2-porzadki':'topic-6-2-2',
  'karta-6-2-3-budzet':'topic-6-2-3', 'karta-6-2-3-turniej':'topic-6-2-3', 'karta-6-2-4-wykresy':'topic-6-2-4',
  'karta-7-2-1-pierwsza-strona':'topic-7-2-1', 'karta-7-3-1-gimp':'topic-7-3-1', 'karta-7-3-2-swiateczny-gif':'topic-7-3-2',
  'karta-8-1-kosztorys-balu':'topic-8-1-1', 'karta-8-1-rentownosc-excel':'topic-8-1-2',
  'karta-8-1-tabele-przestawne':'topic-8-1-4', 'karta-8-1-misja-vat':'topic-8-1-4',
  'karta-8-2-zrzutka-ekipy':'topic-8-2-2',
  'karta-8-4-laboratorium-ai':'topic-8-4-1'
};
function materialStudy(item) {
  const card = practicalCards.find(c => c.id === item.id);
  return {...lessonMetadata(selectedLesson[item.id] || item), ...card?.study, ...item.study};
}
function studyInfo(item) {
 const info=materialStudy(item);
 return Object.keys(studyFields).some(k=>info[k]) ? '<details class="notice"><summary>Plan i kryteria lekcji</summary><dl>'+Object.entries(studyFields).filter(([k])=>info[k]).map(([k,v])=>'<dt><strong>'+v+'</strong></dt><dd>'+esc(info[k])+'</dd>').join('')+'</dl></details>' : '';
}
const classNumerals = {4: 'IV', 5: 'V', 6: 'VI', 7: 'VII', 8: 'VIII'};
function gradeText(grades){if(grades.length===5)return 'Klasy IV–VIII';return (grades.length===1?'Klasa ':'Klasy ')+grades.map(g=>classNumerals[g]||g).join(', ');}
function topicFor(i){return curriculum.find(t=>i.id===`topic-${t.grade}-${t.number.replace('.','-')}`);}
function notesOutline(items){let html='';for(const g of (route().startsWith('class/') && grade ? [Number(grade)] : [4,5,6,7,8])){const notes=items.filter(i=>i.type==='note'&&i.grades.includes(g));if(!notes.length)continue;html+=`<section class="notes-class"><h2>Klasa ${classNumerals[g]||g} — notatki z lekcji</h2><p class="muted">Działy i tematy według rozkładu materiału. Liczba godzin dotyczy całego tematu.</p>`;const chapters=[...new Set(curriculum.filter(t=>t.grade===g).map(t=>t.section))];for(const chapter of [...chapters,'Pozostałe notatki nauczyciela']){const group=notes.filter(i=>chapter==='Pozostałe notatki nauczyciela'?!topicFor(i):topicFor(i)?.section===chapter);if(!group.length)continue;html+=`<section class="notes-chapter"><h3>${esc(chapter)}</h3><ol>${group.map(i=>{const t=topicFor(i);return `<li><a href="#item/${esc(i.id)}"><span class="topic-number">${esc(t?.number||'•')}</span><span><strong>${esc(i.title)}</strong><small>${t?`${t.hours} godz.${t.optional?' · Temat dodatkowy':''} · `:''}${i.pending?'Do uzupełnienia':'Notatka dostępna'}</small></span><span aria-hidden="true">→</span></a></li>`;}).join('')}</ol></section>`;}html+='</section>';}return html;}

const colors={4:['#e8f3ec','#4a9070'],5:['#eaf0ff','#6b8cc6'],6:['#fff1da','#b88c36'],7:['#eeeafa','#9672bb'],8:['#fceae5','#c87c65']};
const gradeNames={4:'Pierwsze kroki z komputerem',5:'Twórz i eksperymentuj',6:'Odkrywaj możliwości',7:'Projektuj i programuj',8:'Rozwiązuj wyzwania'};
const icons={note:'▤',task:'↗',review:'↻',code:'</>',contest:'♜',fact:'✦'};
function color(g){return `--tint:${colors[g]?.[0]||'#eaf3ed'};--ink:${colors[g]?.[1]||'#32856b'}`;}
function toast(msg){const el=$('#toast');el.textContent=msg;el.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.style.display='none',5000);}
function status(msg){$('#storage-status').textContent='● '+msg;}
function persist(next){if(!admin||!cloud?.isTeacher())return false;validateDatabase(next);try{localStorage.setItem(KEY,JSON.stringify(next));localStorage.setItem(META,JSON.stringify({revision,dirty:true}));data=next;dirty=true;status('Zmiany zapisane na tym urządzeniu');return true;}catch(e){toast('Nie zapisano: '+e.message+'. Wyeksportuj bazę i sprawdź pamięć przeglądarki.');return false;}}
function syncMeta(){try{localStorage.setItem(META,JSON.stringify({revision,dirty}));}catch{status('Brak miejsca na zapis ustawień');}}
function route(){return (location.hash||'#home').slice(1);}
function nav(to){if(location.hash==='#'+to)navigate();else location.hash=to;}
function intro(title,desc,kicker='TWOJA PRACOWNIA'){return `<div class="page-intro"><span class="eyebrow">${esc(kicker)}</span><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>`;}
function card(i){const gl=gradeText(i.grades);return `<a class="material-card" href="${i===KURATORYJNY_TRENER?'./konkursy/kuratoryjny-trener.html':i===INTERNETOWE_PRAWO_JAZDY?'./konkursy/internetowe-prawo-jazdy.html':i===HTML_LAB?'./html-lab/':i===PYTHON_LAB?'./python-lab/':i===TYPING_LAB?'./klawiatura.html':i===PISMA_WORD?'./pisma-word.html':'#item/'+esc(i.id)}" style="${color(i.grades[0])}"><div class="card-top"><span class="material-icon">${esc(icons[i.type])}</span><span class="pill">${gl}</span></div><div class="body"><span class="tag">${esc(i.tags.map(t=>'#'+t).join(' '))}</span><h3>${esc(i.title)}</h3><p>${esc(i.summary)}</p>${i.type==='contest'?`<div><span class="status">${contestStatus(i)}</span> ${i.demo?'<span class="pill">Przykład</span>':''}</div>`:''}<div class="card-foot"><span>${esc(i.type==='contest'?'Termin: '+i.end:TYPES[i.type])}</span><b aria-hidden="true">↗</b></div></div></a>`;}

const homeProjects = [
  {id: 'karta-4-3-1-grafika', title: 'Zaprojektuj własną odznakę', summary: 'Ułóż rysunek z pikseli na planszy 16 × 16 i pobierz go jako obraz PNG.'},
  {id: 'karta-6-2-3-budzet', title: 'Zaplanuj swoje kieszonkowe', summary: 'Zmień kwotę w symulatorze i zobacz, ile zostaje po wydatkach. Potem zbuduj własny budżet w arkuszu.'},
  {id: 'karta-7-2-1-pierwsza-strona', title: 'Zbuduj stronę o swoim hobby', summary: 'Zmień nagłówek i treść w HTML. Zobacz efekt na żywo, a potem otwórz własną stronę w przeglądarce.'}
];
function home() {
  const gradeLinks = Object.entries(classNumerals).map(([grade, numeral]) =>
    `<a href="#class/${grade}"><span>Klasa</span><strong>${numeral}</strong><span class="class-sub">${esc(gradeNames[grade] || '')}</span></a>`
  ).join('');
  const featured = homeProjects.flatMap(project => {
    const worksheet = allWorksheets.find(item => item.id === project.id);
    return worksheet ? [{...worksheet, ...project}] : [];
  });
  return `<section class="class-start">
    <div><h1>Zacznij od swojej klasy.</h1><p>Notatki z lekcji, karty pracy, interaktywne wizualizacje 3D, dynamiczne wykresy i pracownie dla klas IV–VIII.</p></div>
    <img src="./pracownia.jpg" width="1024" height="512" fetchpriority="high" decoding="async" alt="Uczniowie przy komputerach w szkolnej pracowni.">
  </section>
  <h2 class="class-band" id="choose-grade">Wybierz klasę</h2>
  <section class="grade-grid class-choices" aria-labelledby="choose-grade">${gradeLinks}</section>
  <nav class="workshop-links" aria-label="Pracownie i narzędzia online">
    <a href="./html-lab/">Pracownia HTML (kl. 7)</a>
    <a href="./python-lab/">Pracownia Python (kl. 7–8)</a>
    <a href="./klawiatura.html">Trening klawiatury (kl. 4–5)</a>
    <a href="./pisma-word.html">Pracownia pism Word (kl. IV–VIII)</a>
    <a href="./konkursy/kuratoryjny-trener.html">Trener Konkursu Kuratoryjnego</a>
    <a href="./pilots/">Ćwiczenia praktyczne</a>
  </nav>
  <section aria-labelledby="home-projects"><div class="section-heading"><h2 id="home-projects">Na dobry początek</h2><a class="text-link" href="#library">Wszystkie materiały</a></div>
  <div class="material-grid">${featured.map(card).join('')}</div></section>`;
}
let basisFilter="",readyOnly=false;
function displayTags(item){return catalogTags(item, materialStudy(item).tool);}
function filtered(){return libraryItems().filter(i=>(!readyOnly||!i.pending)&&(!basisFilter||(materialStudy(i).basis||"").includes(basisFilter))&&(!grade||i.grades.includes(Number(grade)))&&(!type||i.type===type||([HTML_LAB,PYTHON_LAB].includes(i)&&type==='task'))&&(!tag||displayTags(i).includes(tag))&&(!section||catalogSection(i.section,grade)===section)&&(!query||[i.title,i.summary,i.section,...i.tags].join(' ').toLocaleLowerCase('pl').includes(query.toLocaleLowerCase('pl'))));}
function listing(){const r=route(),isClass=r.startsWith('class/');const isGeneral=['library','code'].includes(r)||isClass;
 let title=isClass?'Klasa '+(classNumerals[grade] || grade):r==='code'?'Ćwiczenia z kodem':r==='contest'?'Konkursy':r==='fact'?'Ciekawostki':'Materiały do lekcji';
 const desc=r==='code'?'Pisz kod, oglądaj efekt na żywo i ucz się na własnych próbach.':r==='contest'?'Pomysły na wyzwania i miejsce na ogłoszenia Twojego nauczyciela.':r==='fact'?'Technologia z bliska. Krótkie historie i pomysły warte odkrycia.':'Wybierz temat i ucz się we własnym tempie.';
 const scope=libraryItems().filter(i=>(!grade||i.grades.includes(+grade))&&(r==='contest'?i.type==='contest':r==='fact'?i.type==='fact':['note','task','review','code'].includes(i.type)));
 const tags=[...new Set(scope.flatMap(displayTags))].sort(),sections=sortCatalogSections([...new Set(scope.map(i=>catalogSection(i.section,grade)).filter(Boolean))],grade);
 return intro(title,desc,isClass?gradeNames[grade]:'ODKRYWAJ I DZIAŁAJ')+(isClass&&r==='class/'+grade?skillChooser(grade):'')+(isGeneral&&r!=='code'?`<div class="tabs" role="group" aria-label="Rodzaj materiału">${['','note','task','review','code'].map(t=>`<button data-type="${t}" class="${type===t?'active':''}" aria-pressed="${type===t}">${t?TYPES[t]:'Wszystkie'}</button>`).join('')}${isClass&&['5','8'].includes(grade)?'<a class="btn" href="#class/'+grade+'/exam">Sprawdzian wiadomości</a>':''}</div>`:'')+`<div class="filters">${!isClass?`<select id="filter-grade" aria-label="Filtr klasy"><option value="">Wszystkie klasy</option>${[4,5,6,7,8].map(g=>`<option ${grade==g?'selected':''} value="${g}">Klasa ${classNumerals[g]}</option>`).join('')}</select>`:''}<select id="filter-tag" aria-label="Filtr tagów"><option value="">Wszystkie tagi</option>${tags.map(t=>`<option ${tag===t?'selected':''}>${esc(t)}</option>`).join('')}</select><select id="filter-section" aria-label="Filtr działów"><option value="">Wszystkie działy</option>${sections.map(t=>`<option ${section===t?'selected':''}>${esc(t)}</option>`).join('')}</select><details class="more-filters"${basisFilter||readyOnly?' open':''}><summary>Więcej filtrów</summary><div class="more-filters-panel"><select id="basis-filter" aria-label="Podstawa programowa"><option value="">Wszystkie podstawy</option>${["2026","dotychczasowa"].map(x=>`<option value="${x}" ${x===basisFilter?"selected":""}>Podstawa ${x}</option>`).join("")}</select><label><input type="checkbox" id="ready-filter" ${readyOnly?"checked":""}> Gotowe materiały</label></div></details><button class="btn" id="clear-filters">Wyczyść filtry</button><span class="count" id="result-count"></span></div>${query?`<p class="muted">Szukasz: „${esc(query)}”</p>`:''}<h2 class="sr-only">Lista materiałów</h2><div id="results" class="material-grid"></div>`;
}
function updateResults(){let items=filtered();if(!['fact','contest'].includes(route())&&!query)items=items.filter(i=>!['fact','contest'].includes(i.type));$('#result-count').textContent=`Materiały: ${items.length}`;$('#results').classList.toggle('notes-results',type==='note');$('#results').innerHTML=items.length?(type==='note'?notesOutline(items):items.map(card).join('')):'<div class="empty"><h3>Jeszcze nic tu nie znaleźliśmy</h3><p>Zmień wyszukiwaną frazę lub wyczyść filtry.</p></div>';}
function detail(id){const i=libraryItems().find(x=>x.id===id);if(!i)return intro('Nie znaleziono materiału','Materiał mógł zostać usunięty. Wybierz inny w bibliotece.')+'<a class="btn" href="#library">Wróć do materiałów</a>';const ws5=isWorksheet(i.id),wsX=isExtraWorksheet(i.id),ws=ws5||wsX,isBuiltin=BUILTIN_IDS.has(i.id);const chapterWs=i.type==='note'?allWorksheets.filter(w=>w.grades.some(g=>i.grades.includes(g))&&w.section===i.section && !w.topicId):[];const wsLinks=chapterWs.length?`<section class="ws-lesson-links"><h3>📎 Interaktywne karty pracy i ćwiczenia do tego działu</h3><div class="ws-lesson-links-grid">${chapterWs.map(w=>`<a class="ws-lesson-link-card" href="#item/${esc(w.id)}"><span>${esc(w.title)}</span><b aria-hidden="true">→</b></a>`).join('')}</div></section>`:'';const backGrade=(grade&&i.grades.includes(Number(grade)))?grade:i.grades[0];const gl=gradeText(i.grades);const backLabel=i.type==='contest'?'Konkursy':i.type==='fact'?'Ciekawostki':i.type==='code'?'Ćwiczenia z kodem':'Klasa '+(classNumerals[backGrade]||backGrade);const prepHref=i.prep?validURL(i.prep):'';const rulesHref=i.rules?validURL(i.rules):'';return `<div class="detail ${ws?'ws-detail':''}"><a class="text-link" href="#${i.type==='contest'?'contest':i.type==='fact'?'fact':i.type==='code'?'code':'class/'+backGrade}">← ${backLabel}</a><div class="detail-head"><div class="meta"><span class="pill">${esc(TYPES[i.type])}</span><span class="pill">${gl}</span><span class="tag">${esc(i.tags.map(t=>'#'+t).join(' '))}</span></div><h1>${esc(i.title)}</h1><p class="muted">${esc(i.summary)}</p></div><article class="article ${i.type==='note'?'lesson-note':''} ${ws?'ws-article':''}">${notePracticeLink(i)}${practicalLink(i.id)}${i.image?`<img src="${esc(validURL(i.image))}" alt="Ilustracja do materiału ${esc(i.title)}">`:''}${i.type==='contest'?`<div class="notice"><span class="status">${contestStatus(i)}</span> &nbsp; Nabór: ${esc(i.start||'—')} – ${esc(i.end||'—')}${i.demo?'<p>Przykład demonstracyjny — to nie jest rzeczywisty nabór.</p>':''}</div>`:''}${ws?'<div id="worksheet-host" role="region" aria-label="Karta pracy">Otwieranie karty…</div>':sanitize(i.body)}<div id="interactive-visual-slot"></div>${practicalCards.some(c=>c.id===i.id)?'<div id="practice-activity" class="practice-activity"></div>':''}${studyInfo(i)}${window.pilotLinks?.(i.id)||''}${wsLinks}${i.type==='code'&&i.code?exercise(i):''}<div id="fast-check-slot"></div>${i.type==='contest'?`<div class="actions">${rulesHref?`<a class="btn" href="${esc(rulesHref)}" ${rulesHref.startsWith('./')?'':'target="_blank" rel="noopener noreferrer"'}>Regulamin ↗</a>`:'<span class="muted">Regulamin: do uzupełnienia przez nauczyciela.</span>'}${prepHref?`<a class="btn" href="${esc(prepHref)}" ${prepHref.startsWith('./')?'':'target="_blank" rel="noopener noreferrer"'}>Materiały przygotowawcze ↗</a>`:''}</div>`:''}${i.embed?`<div class="notice">Narzędzie zewnętrzne ładuje treści od innego dostawcy.<div class="actions"><button class="btn" id="load-embed">Wczytaj ćwiczenie / film</button></div><div id="embed-slot"></div></div>`:''}</article><p class="source">${esc(i.source||'Materiał nauczyciela.')}</p>${admin&&!isBuiltin?`<button class="btn" data-edit="${esc(i.id)}">Edytuj materiał</button>`:''}</div>`;}
function exercise(i){let idx=0;const code=esc(i.code).replace(/\{\{(LUKA_\d+)\}\}/g,(_,k)=>`<input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${k.replace('_',' ')} wystąpienie ${++idx}" data-gap="${k}" placeholder="${k.replace('LUKA_','luka ')}" maxlength="100">`);return `<section class="exercise"><span class="pill">${esc(i.language)} · ${gaps(i.code).length} luki</span><div class="code-area" aria-label="Kod z lukami">${code}</div><div class="actions"><button class="btn primary" id="check-code">Sprawdź kod ✓</button><button class="btn" id="hint-code">Podpowiedź</button><button class="btn" id="reset-code">Spróbuj od nowa</button></div><div id="code-feedback" role="status" aria-live="polite"></div>${i.language==='HTML'?'<h3>Podgląd Twojej strony</h3><iframe id="html-preview" class="preview" sandbox="" title="Bezpieczny podgląd kodu HTML"></iframe>':'<small>To ćwiczenie sprawdza uzupełnione luki. Kod Python nie jest wykonywany.</small>'}</section>`;}
function bindExercise(i){const inputs=$$('[data-gap]');function preview(){if(!$('#html-preview'))return;const answers=Object.fromEntries(inputs.map(el=>[el.dataset.gap,el.value.trim()]));const content=i.code.replace(/\{\{(LUKA_\d+)\}\}/g,(_,k)=>answers[k]||'');$('#html-preview').srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><style>body{font-family:system-ui;padding:16px}</style>`+content;}
 inputs.forEach(el=>el.addEventListener('input',()=>{inputs.filter(x=>x.dataset.gap===el.dataset.gap).forEach(x=>{x.value=el.value;x.className='';x.removeAttribute('aria-invalid');});$('#code-feedback').textContent='';preview();}));
 $('#check-code').onclick=()=>{let good=0;inputs.forEach(el=>{const ok=checkAnswer(el.value,i.answers[el.dataset.gap],i.ignoreCase);el.className=ok?'good':'bad';el.setAttribute('aria-invalid',String(!ok));if(ok)good++;});$('#code-feedback').innerHTML=`<div class="feedback ${good===inputs.length?'':'error'}">${good===inputs.length?'✓ Świetnie! Wszystkie luki są poprawne.':`Poprawne odpowiedzi: ${good} z ${inputs.length}. Sprawdź pola oznaczone na czerwono.`}</div>`;preview();};
 $('#hint-code').onclick=()=>$('#code-feedback').innerHTML=`<div class="feedback">${esc(i.hint||'Zajrzyj do notatki z tego działu i spróbuj ponownie.')}</div>`;
 $('#reset-code').onclick=()=>{inputs.forEach(el=>{el.value='';el.className='';el.removeAttribute('aria-invalid');});$('#code-feedback').textContent='';preview();inputs[0]?.focus();};preview();}
let authState = 'loading';
function adminPage(){
 if (!admin) return intro('Panel nauczyciela','Zaloguj się kontem przypisanym do tej pracowni.') + (!cloud
   ? '<div class="notice">'+(authState==='loading'?'Łączenie z usługą logowania…':'Logowanie niedostępne. Sprawdź połączenie i odśwież stronę.')+'</div>'
   : `<form id="login" class="login"><label class="field">E-mail nauczyciela<input name="email" type="email" autocomplete="username" required></label><label class="field">Hasło<input name="password" type="password" autocomplete="current-password" required></label><div class="actions"><button class="btn primary">Zaloguj się</button><button class="btn" type="button" id="google-login">Zaloguj przez Google</button><button class="btn" type="button" id="reset-password">Nie pamiętam hasła</button></div><p id="login-error" role="status"></p></form>`);
 return intro('Twoje materiały','Dodawaj, edytuj i dziel się wiedzą. Wszystko w jednym miejscu.','PANEL NAUCZYCIELA')+`<div class="notice">${window.FIREBASE_CONFIG?'Pracujesz na lokalnej kopii. Po zmianach użyj „Publikuj w chmurze”, aby udostępnić je uczniom.':'Tryb lokalny: zmiany są widoczne tylko w tej przeglądarce. Eksportuj kopię JSON lub podłącz Firebase, aby udostępniać materiały uczniom.'}</div><div class="admin-bar"><button class="btn primary" id="add-item">+ Dodaj materiał</button><button class="btn" id="export">Eksportuj bazę (JSON)</button><button class="btn" id="import">Importuj bazę (JSON)</button><input type="file" id="import-file" accept=".json,application/json" hidden><button class="btn" id="logout">Wyloguj się</button></div>${examMod?examMod.teacherExam():''}<section class="cloud-box"><h3>Synchronizacja z uczniami</h3>${!window.FIREBASE_CONFIG?'<p>Podłącz własny projekt Firebase w pliku config.js. Instrukcja i reguły dostępu znajdują się w paczce aplikacji.</p>':!cloud?'<p>Łączenie z Firebase… Jeśli połączenie się nie powiedzie, możesz nadal zapisywać lokalnie i eksportować JSON.</p>':`<p id="cloud-info">${dirty?'Masz nieopublikowane zmiany lokalne.':'Kopia lokalna nie zawiera nieopublikowanych zmian.'}</p><button class="btn primary" id="publish">Publikuj w chmurze</button> <button class="btn" id="pull">Pobierz aktualną bazę z chmury</button><p id="cloud-error" role="alert" class="error-text"></p>`}</section><div class="section-heading"><h2>Biblioteka materiałów <span class="pill">${data.items.filter(i=>i.id!==EXAM_ID).length}</span></h2></div><div class="admin-list">${data.items.filter(i=>i.id!==EXAM_ID).map(i=>`<div class="admin-row"><span class="material-icon">${esc(icons[i.type])}</span><div><strong>${esc(i.title)}${i.draft?' · Szkic':''}</strong><small>${esc(TYPES[i.type])} · ${i.grades.length===1?'Klasa ':'Klasy '}${i.grades.join(', ')}</small></div><a class="btn" href="#item/${esc(i.id)}">Podgląd</a><button class="btn" data-edit="${esc(i.id)}">Edytuj</button><button class="btn danger" data-delete="${esc(i.id)}" aria-label="Usuń ${esc(i.title)}">Usuń</button></div>`).join('')}</div>`;
}
function about(){return intro('O pracowni i materiałach','Przykładowa biblioteka, którą nauczyciel może dopasować do swojej klasy.')+`<article class="article"><h2>Autorskie materiały startowe</h2><p>Podział tematów inspirowany dostarczonym rozkładem treści „Informatyka w akcji” dla klas 4–8, rozkładem i wymaganiami dla klasy 4 oraz wymaganiami „Lubię to!” dla klas 5–8. Notatki i ćwiczenia opracowano na potrzeby tej aplikacji. Nie są kopiami podręczników ani pełnym programem nauczania.</p><p>Załączona podstawa programowa z 2026 roku stanowi kontekst tematyczny. Dobór materiałów dla konkretnego rocznika i ocena zgodności należą do nauczyciela. Zeskanowana opinia programu nie była podstawą treści lekcji.</p><h2>Jak działa pracownia?</h2><p>Nie potrzebujesz konta ucznia. Ćwiczenia z kodem dają informację zwrotną, a fiszki pomagają powtarzać. Wyniki nie są wysyłane do nauczyciela. Dwa konkursy są demonstracyjne.</p><h2>Dane i dostęp</h2><p>Bez Firebase materiały są zapisywane wyłącznie w pamięci tej przeglądarki. Wyczyszczenie danych strony może je usunąć — nauczyciel powinien eksportować kopie JSON. Panel otwiera się po zalogowaniu kontem nauczyciela. Publikację w Firebase chroni konto nauczyciela i reguły bazy.</p><p>Wczytanie osadzonego ćwiczenia, filmu lub obrazu powoduje połączenie z jego dostawcą. Używaj zaufanych źródeł. Odpowiedzi do zadań są częścią materiałów publicznych; sprawdzarka służy nauce, a nie chronionym egzaminom.</p></article>`;}
function setMenuOpen(open){document.body.classList.toggle('menu-open',open);$('#menu').setAttribute('aria-expanded',String(open));if($('#sidebar-backdrop'))$('#sidebar-backdrop').hidden=!open;}
function render(){releasePractical?.();releasePractical=undefined;releaseVisuals?.();releaseVisuals=undefined;const curId=++lessonRenderId;const r=route();document.body.dataset.route=r;setMenuOpen(false);$$('[data-nav]').forEach(a=>{const act=a.dataset.nav===r;a.classList.toggle('active',act);if(act)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});$$('#classes a').forEach(a=>{const href=a.getAttribute('href')||'';const active=r.startsWith('class/')?href==='#class/'+grade:href==='#'+r;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});let crumbText=r==='home'?'Start':r.startsWith('class/')?'Klasa '+(classNumerals[grade] || grade):r==='admin'?'Panel nauczyciela':r==='code'?'Ćwiczenia z kodem':r==='contest'?'Konkursy':r==='fact'?'Ciekawostki':'Materiały';if(r!=='home'&&r!=='about'&&r!=='class/5/exam'&&r!=='class/8/exam'&&r!=='admin'&&!notesLoaded){$('#crumb').textContent=crumbText;$('.main-menu-link').textContent=r.startsWith('item/')?'← Strona główna':'← Zmień klasę';$('#main').innerHTML='<p class="muted">Ładowanie materiałów…</p>';ensureNotes().then(()=>{if(curId===lessonRenderId)render();});return;}if(r==='class/5/exam'){$('#crumb').textContent=crumbText;$('.main-menu-link').textContent='← Zmień klasę';$('#main').innerHTML='<p class="muted">Ładowanie sprawdzianu…</p>';loadWordExam().then(m=>{if(curId!==lessonRenderId)return;$('#main').innerHTML=m.wordExamPage();m.mountWordExam($('#word-exam-content'));});return;}if(r==='class/8/exam'){$('#crumb').textContent=crumbText;$('.main-menu-link').textContent='← Zmień klasę';$('#main').innerHTML='<p class="muted">Ładowanie sprawdzianu…</p>';loadExam().then(m=>{if(curId!==lessonRenderId)return;$('#main').innerHTML=m.examPage();if($('#exam-reload'))$('#exam-reload').onclick=()=>location.reload();if(remote||authState==='offline')m.mountExam($('#exam-content'),remote?remote.items:data.items);});return;}if(r==='admin'&&admin&&!examMod){$('#crumb').textContent=crumbText;$('.main-menu-link').textContent='← Zmień klasę';$('#main').innerHTML='<p class="muted">Ładowanie panelu…</p>';loadExam().then(()=>{if(curId===lessonRenderId)render();});return;}if(r.startsWith('item/')){const cur=libraryItems().find(x=>x.id===r.slice(5));if(cur){const cg=(grade&&cur.grades.includes(Number(grade)))?grade:cur.grades[0];const prefix=cur.type==='contest'?'Konkursy':cur.type==='fact'?'Ciekawostki':cg?'Klasa '+(classNumerals[cg]||cg):'Materiały';crumbText=`${prefix} / ${cur.title.length>38?cur.title.slice(0,37)+'…':cur.title}`;}}$('#crumb').textContent=crumbText;$('.main-menu-link').textContent=r==='home'?'Informatyka w akcji':r.startsWith('item/')?'← Strona główna':'← Zmień klasę';$('#main').innerHTML=r==='home'?home():r==='admin'?adminPage():r==='about'?about():r.startsWith('item/')?detail(r.slice(5)):listing();
 if($('#results')){updateResults();$$('[data-type]').forEach(b=>b.onclick=()=>{type=b.dataset.type;render();});for(const [id,key] of [['filter-grade','grade'],['filter-tag','tag'],['filter-section','section']])if($('#'+id))$('#'+id).onchange=e=>{if(key==='grade'){grade=e.target.value;tag='';section='';render();}else{if(key==='tag')tag=e.target.value;else section=e.target.value;updateResults();}};$('#basis-filter').onchange=e=>{basisFilter=e.target.value;updateResults();};$('#ready-filter').onchange=e=>{readyOnly=e.target.checked;updateResults();};$('#clear-filters').onclick=()=>{basisFilter='';readyOnly=false;grade=r.startsWith('class/')?r.split('/')[1]:'';type=['code','fact','contest'].includes(r)?r:'';tag=section=query='';$('#search').value='';render();};}
 if(r.startsWith('item/')){const itemId=r.slice(5);const practice=$('#practice-activity');if(practice)loadPractical().then(m=>{if(curId===lessonRenderId&&$('#practice-activity'))releasePractical=m.mountPractical(itemId,$('#practice-activity'));});const host=$('#worksheet-host');if(host)mountWorksheet(itemId,host,lessonRenderId);const vizSlot=$('#interactive-visual-slot');if(vizSlot)loadVisuals().then(v=>{if(curId===lessonRenderId&&$('#interactive-visual-slot'))releaseVisuals=v.mountInteractiveVisual(itemId,$('#interactive-visual-slot'),toast);});const i=libraryItems().find(x=>x.id===itemId);if(i?.type==='code'&&i.code)bindExercise(i);if($('#load-embed'))$('#load-embed').onclick=()=>{const u=embedURL(i.embed);if(u)$('#embed-slot').innerHTML=`<iframe class="embed" src="${esc(u)}" title="${esc(i.title)} — narzędzie zewnętrzne" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen></iframe>`;$('#load-embed').remove();};const fcSlot=$('#fast-check-slot');if(fcSlot&&i)loadFastCheck().then(fc=>{if(curId!==lessonRenderId||!$('#fast-check-slot'))return;const qs=fc.fastQuestions(i,noteContents);if(qs.length){fcSlot.innerHTML='<section id="fast-check"></section>';fc.mountFastCheck($('#fast-check'),qs);}else if((i.quiz||[]).length){fcSlot.innerHTML=`<section><h2>Sprawdź, ile pamiętasz</h2>${i.quiz.map(q=>`<details class="flashcard"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}</section>`;}});}
 if(r==='admin'){
 bindAdmin();
 if(admin&&examMod&&$('#teacher-exam-files'))examMod.mountTeacherExam($('#teacher-exam-files'),cloud);
 if(admin&&examMod&&$('#exam-settings'))$('#exam-settings').onsubmit=async event=>{
 event.preventDefault();const form=event.currentTarget,b=form.querySelector('button'),message=$('#exam-settings-status');
 if(!remote||!cloud){message.textContent='Poczekaj na połączenie z chmurą.';return;}
 if(dirty){message.textContent='Najpierw opublikuj lub pobierz materiały w sekcji Synchronizacja z uczniami, aby zachować lokalne zmiany.';return;}
 if(form.elements.next.value!==form.elements.repeat.value){message.textContent='Nowe hasła muszą być identyczne.';return;}
 b.disabled=true;message.textContent='Zapisuję nowe hasło…';
 try{
 const expectedRevision=remote.revision||0,config=await examMod.configFrom(remote.items);
 const next=await examMod.changePassword(form.elements.old.value,form.elements.next.value,config);
 await cloud.changeExam(next,expectedRevision);
 form.reset();message.textContent='Nowe hasło zapisane. Podaj je uczniom.';toast('Zmieniono hasło sprawdzianu dla wszystkich uczniów.');
 }catch(error){message.textContent=error.name==='OperationError'?'Obecne hasło sprawdzianu nie pasuje.':error.message||'Nie zapisano hasła. Spróbuj ponownie.';}finally{b.disabled=false;}
 };
 }$$('[data-edit]').forEach(b=>b.onclick=()=>edit(b.dataset.edit));$$('[data-delete]').forEach(b=>b.onclick=()=>removeItem(b.dataset.delete));}
function navigate(){basisFilter='';readyOnly=false;grade='';tag=section='';if(!fromSearch){query='';if($('#search'))$('#search').value='';}fromSearch=false;const r=route();type=['code','contest','fact'].includes(r)?r:'';if(r.startsWith('class/')){const parts=r.split('/');grade=['4','5','6','7','8'].includes(parts[1])?parts[1]:'4';const sub=parts[2]||'';if(sub==='notes'||sub==='note')type='note';else if(sub==='tasks'||sub==='task')type='task';else if(sub==='reviews'||sub==='review')type='review';else if(sub==='code')type='code';}render();window.scrollTo(0,0);}
function modal(title,html){$('#dialog-content').innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${esc(title)}</h2><button class="close" aria-label="Zamknij okno" id="close-dialog">×</button></div>${html}`;$('#close-dialog').onclick=()=>$('#dialog').close();$('#dialog').showModal();}
function exportData(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='informatyka-baza-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Wyeksportowano bazę materiałów.');}
function bindAdmin(){
 if (!admin) {
   const form = $('#login');
   if (!form) return;
   const feedback = $('#login-error');
   async function authenticate(action) {
     try { await action(); } catch(error) {
       if (error.code === 'auth/unauthorized-domain') { feedback.textContent = 'Aby używać Google na tej stronie, dodaj '+location.hostname+' w Firebase → Authentication → Settings → Authorized domains. Możesz też zalogować się e-mailem i hasłem.'; return; }
       feedback.textContent = error.code === 'auth/popup-closed-by-user' ? 'Zamknięto okno logowania.' : 'Logowanie nie powiodło się. Sprawdź konto nauczyciela, hasło i połączenie.';
     }
   }
   form.onsubmit = event => {
     event.preventDefault();
     authenticate(() => cloud.login(form.email.value.trim(),form.password.value));
   };
   $('#google-login').onclick = () => authenticate(() => cloud.googleLogin());
   $('#reset-password').onclick = async () => {
     if (!form.email.reportValidity()) return;
     try {
       await cloud.resetPassword(form.email.value.trim());
       feedback.textContent = 'Jeśli konto obsługuje logowanie hasłem, sprawdź pocztę i folder Spam.';
     } catch { feedback.textContent = 'Nie udało się wysłać prośby. Spróbuj ponownie za chwilę.'; }
   };
   return;
 }
 $('#add-item').onclick=()=>edit();
 $('#export').onclick=exportData;
 $('#import').onclick=()=>$('#import-file').click();
 $('#logout').onclick=async()=>{try{await cloud.logout();}catch{toast('Nie udało się wylogować. Spróbuj ponownie.');}};
 $('#import-file').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>850000)throw Error('Plik jest za duży (maksymalnie 850 kB).');const imported=validateDatabase(JSON.parse(await file.text()));modal('Import bazy',`<p>Plik zawiera ${imported.items.length} materiałów. Import zastąpi bieżące ${data.items.length} materiałów w tej przeglądarce.</p><div class="actions"><button class="btn" id="backup-first">Eksportuj obecną bazę</button><button class="btn primary" id="confirm-import">Zastąp lokalną bazę</button></div>`);$('#backup-first').onclick=exportData;$('#confirm-import').onclick=()=>{if(persist({version:1,items:imported.items})){$('#dialog').close();render();toast('Zaimportowano bazę lokalnie.');}};}catch(err){toast('Import odrzucony: '+err.message);}e.target.value='';};
 if($('#publish'))$('#publish').onclick=async()=>{const b=$('#publish');b.disabled=true;try{validateDatabase(data);const pubItems=data.items.filter(i=>!i.draft);const remoteExam=remote?.items?.find(i=>i.id===EXAM_ID);if(remoteExam&&!pubItems.some(i=>i.id===EXAM_ID))pubItems.push(remoteExam);revision=await cloud.publish({version:1,items:pubItems},revision);dirty=false;syncMeta();render();toast('Opublikowano materiały dla uczniów.');}catch(err){if($('#cloud-error'))$('#cloud-error').textContent='Nie opublikowano: '+err.message;else toast('Nie opublikowano: '+err.message);b.disabled=false;}};
 if($('#pull'))$('#pull').onclick=()=>{if(!remote?.items){toast('W chmurze nie ma jeszcze bazy albo brak połączenia.');return;}modal('Pobierz bazę z chmury',`<p>Ta operacja zastąpi lokalne materiały aktualną wersją z chmury. Najpierw możesz wyeksportować własne zmiany.</p><div class="actions"><button class="btn" id="backup-first">Eksportuj kopię</button><button class="btn primary" id="confirm-pull">Pobierz i zastąp</button></div>`);$('#backup-first').onclick=exportData;$('#confirm-pull').onclick=()=>{if(persist(restorePublished(remote.items))){revision=remote.revision||0;dirty=false;syncMeta();$('#dialog').close();render();toast('Pobrano aktualną bazę.');}};};
}
function removeItem(id){if(!admin)return;const i=data.items.find(i=>i.id===id);if(!i)return;modal('Usunąć materiał?',`<p>Usuniesz „${esc(i.title)}” z lokalnej bazy.</p><button id="confirm-delete" class="btn danger">Usuń materiał</button>`);$('#confirm-delete').onclick=()=>{if(persist({version:1,items:data.items.filter(x=>x.id!==id)})){$('#dialog').close();render();toast('Usunięto materiał lokalnie.');}};}
function edit(id){if(!admin)return;const i=structuredClone(libraryItems().find(x=>x.id===id)||{id:crypto.randomUUID(),type:'note',grades:[4],title:'',summary:'',section:'',tags:[],body:'',answers:{},language:'HTML',ignoreCase:false});
if(i.pending){i.body='';i.summary='';}
const field=(label,name,value='',kind='text')=>`<label class="field">${label}<input name="${name}" type="${kind}" value="${esc(value)}"></label>`;
modal(id?'Edytuj materiał':'Nowy materiał',`<form id="edit-form"><div class="form-grid"><label class="field">Rodzaj materiału<select name="type">${Object.entries(TYPES).map(([k,v])=>`<option value="${k}" ${i.type===k?'selected':''}>${v}</option>`).join('')}</select></label><label class="field">Tytuł<input name="title" maxlength="160" required value="${esc(i.title)}"></label></div><label class="field">Klasy</label><div class="checks">${[4,5,6,7,8].map(g=>`<label><input type="checkbox" name="grade" value="${g}" ${i.grades.includes(g)?'checked':''}> Klasa ${g}</label>`).join('')}</div><div class="form-grid">${field('Dział / kategoria','section',i.section)}${field('Tagi (oddziel przecinkiem)','tags',i.tags.join(', '))}</div>${field('Krótki opis na karcie','summary',i.summary)}<label class="field" id="content-label">Treść materiału</label><div class="toolbar" role="toolbar" aria-label="Formatowanie treści"><button type="button" data-format="bold"><b>B</b></button><button type="button" data-format="italic"><i>I</i></button><button type="button" data-format="insertUnorderedList">• Lista</button><button type="button" data-format="insertOrderedList">1. Lista</button><button type="button" data-format="formatBlock">Nagłówek</button><button type="button" id="insert-link">Link</button><button type="button" id="insert-image">Obraz</button></div><div id="body-editor" class="editor" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="content-label">${sanitize(i.body)}</div><section id="code-fields"><h3 style="margin-top:20px">Ustawienia ćwiczenia z kodem</h3><label class="field">Język<select name="language">${['HTML','Python','Algorytmy'].map(l=>`<option ${i.language===l?'selected':''}>${l}</option>`).join('')}</select></label><label class="field">Kod z lukami<textarea name="code" spellcheck="false" placeholder="&lt;{{LUKA_1}}&gt;Witaj!&lt;/h1&gt;">${esc(i.code||'')}</textarea><small>Oznacz każdą lukę: {{LUKA_1}}, {{LUKA_2}}…</small></label><label class="field">Poprawne odpowiedzi<textarea name="answers" placeholder="LUKA_1 = h1 | H1">${Object.entries(i.answers||{}).map(([k,v])=>esc(k+' = '+v.join(' | '))).join('\n')}</textarea><small>Każda luka w osobnym wierszu. Alternatywy rozdziel znakiem |.</small></label>${field('Podpowiedź','hint',i.hint)}<label><input name="ignoreCase" type="checkbox" ${i.ignoreCase?'checked':''}> Ignoruj wielkość liter</label></section><section id="contest-fields"><div class="form-grid">${field('Początek naboru','start',i.start,'date')}${field('Koniec naboru','end',i.end,'date')}${field('Link do regulaminu','rules',i.rules,'url')}${field('Link do przygotowań','prep',i.prep,'url')}</div><label><input name="demo" type="checkbox" ${i.demo?'checked':''}> Konkurs demonstracyjny</label></section><section id="review-fields"><label class="field">Fiszki: pytanie | odpowiedź<textarea name="quiz" placeholder="Do czego służy pętla? | Do powtarzania instrukcji.">${(i.quiz||[]).map(q=>esc(q.q+' | '+q.a)).join('\n')}</textarea><small>Jedna fiszka w wierszu.</small></label></section>${field('Obraz do materiału (adres HTTPS)','image',i.image,'url')}<label class="field">Osadź narzędzie zewnętrzne lub film<textarea name="embed" placeholder="Wklej kod iframe lub adres do osadzenia">${esc(i.embed||'')}</textarea><small>LearningApps, Wordwall, Scratch, Trinket lub YouTube. Pozostały kod HTML jest pomijany.</small></label>${field('Źródło / autor','source',i.source)}<details><summary>Plan i kryteria lekcji</summary>${Object.entries(studyFields).map(([k,label])=>field(label,'study-'+k,materialStudy(i)[k]||'')).join('')}</details><label><input type="checkbox" name="draft" ${i.draft?'checked':''}> Szkic nauczyciela · zachowaj lokalnie przy publikacji biblioteki</label><p class="error-text" id="edit-error"  role="alert"></p><div class="actions"><button class="btn primary" type="submit">Zapisz materiał</button><button type="button" class="btn" id="cancel-edit">Anuluj</button></div></form>`);
 const form=$('#edit-form');function fields(){const t=form.elements.type.value;$('#code-fields').hidden=t!=='code';$('#contest-fields').hidden=t!=='contest';$('#review-fields').hidden=t!=='review';}fields();form.elements.type.onchange=fields;$('#cancel-edit').onclick=()=>$('#dialog').close();
 $$('[data-format]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{$('#body-editor').focus();document.execCommand(b.dataset.format,false,b.dataset.format==='formatBlock'?'h3':null);};});
 const insert=(image=false)=>{const editor=$('#body-editor'),sel=window.getSelection(),range=sel.rangeCount&&editor.contains(sel.anchorNode)?sel.getRangeAt(0).cloneRange():null;const url=prompt(image?'Adres HTTPS obrazka:':'Adres HTTPS strony:');if(!url)return;if(!validURL(url)){toast('Wpisz poprawny adres HTTPS.');return;}editor.focus();if(range){sel.removeAllRanges();sel.addRange(range);}if(image)document.execCommand('insertImage',false,url);else if(sel.isCollapsed)document.execCommand('insertHTML',false,`<a href="${esc(url)}">${esc(url)}</a>`);else document.execCommand('createLink',false,url);};$('#insert-link').onmousedown=e=>e.preventDefault();$('#insert-image').onmousedown=e=>e.preventDefault();$('#insert-link').onclick=()=>insert();$('#insert-image').onclick=()=>insert(true);
 $('#body-editor').onpaste=e=>{e.preventDefault();const plain=e.clipboardData.getData('text/plain');document.execCommand('insertText',false,plain);};
 form.onsubmit=e=>{e.preventDefault();try{const f=new FormData(form),item={id:i.id,type:f.get('type'),grades:f.getAll('grade').map(Number),title:f.get('title').trim(),section:f.get('section').trim(),summary:f.get('summary').trim(),tags:f.get('tags').split(',').map(s=>s.trim().replace(/^#/, '')).filter(Boolean),body:sanitize($('#body-editor').innerHTML),source:f.get('source').trim(),image:f.get('image').trim(),embed:''};item.draft=f.has('draft');item.study=Object.fromEntries(Object.keys(studyFields).map(k=>[k,f.get('study-'+k).trim()]).filter(([,v])=>v));const raw=f.get('embed').trim();if(raw&&!embedURL(raw))throw Error('Osadzenie musi pochodzić z dozwolonego serwisu.');item.embed=embedURL(raw);
 if(item.type==='code'){item.language=f.get('language');item.code=f.get('code');item.hint=f.get('hint');item.ignoreCase=f.has('ignoreCase');item.answers={};for(const line of f.get('answers').split('\n').filter(s=>s.trim())){const m=line.match(/^\s*(LUKA_\d+)\s*=\s*(.+)$/);if(!m)throw Error('Format odpowiedzi: LUKA_1 = odpowiedź | alternatywa');item.answers[m[1]]=m[2].split('|').map(s=>s.trim()).filter(Boolean);}}
 if(item.type==='contest')Object.assign(item,{start:f.get('start'),end:f.get('end'),rules:f.get('rules').trim(),prep:f.get('prep').trim(),demo:f.has('demo')});
 if(item.type==='note' && i.type==='note'){
   // Fields not exposed by the editor survive an ordinary title/body edit.
   if(i.quiz)item.quiz=structuredClone(i.quiz);
   if(i.practiceCard)item.practiceCard=structuredClone(i.practiceCard);
 }
 if(item.type==='review')item.quiz=f.get('quiz').split('\n').filter(s=>s.trim()).map(line=>{const n=line.indexOf('|');if(n<1||!line.slice(n+1).trim())throw Error('Format fiszki: pytanie | odpowiedź');return {q:line.slice(0,n).trim(),a:line.slice(n+1).trim()};});
 const next={version:1,items:data.items.some(x=>x.id===id)?data.items.map(x=>x.id===id?item:x):[item,...data.items]};validateDatabase(next);if(persist(next)){$('#dialog').close();render();toast('Zapisano materiał na tym urządzeniu.');}}catch(err){$('#edit-error').textContent=err.message;$('#edit-error').scrollIntoView({block:'nearest'});}};
}
function sidebarTaskHref(item) {
  if (item === HTML_LAB) return './html-lab/';
  if (item === PYTHON_LAB) return './python-lab/';
  if (item === TYPING_LAB) return './klawiatura.html';
  if (item === PISMA_WORD) return './pisma-word.html';
  return '#item/' + esc(item.id);
}
function buildSidebarTree() {
  const chevron = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const panelHtmlForGrade = (g) => {
    const notes = curriculum.filter(t => t.grade === g);
    const seen = new Set();
    const tasks = [...BUILTIN_ITEMS.filter(b => b.type !== 'contest' && b.grades.includes(g)), ...allWorksheets.filter(w => w.grades.includes(g))]
      .filter(it => { if (seen.has(it.id)) return false; seen.add(it.id); return true; });
    const noteItems = notes.map(t => {
      const id = `topic-${t.grade}-${t.number.replace('.', '-')}`;
      return `<li><a href="#item/${id}"><span class="sidebar-num">${esc(t.number)}</span><span>${esc(t.title)}</span></a></li>`;
    }).join('');
    const taskItems = tasks.map(it =>
      `<li><a href="${sidebarTaskHref(it)}"><span>${esc(it.title)}</span></a></li>`
    ).join('');
    return `<details class="sidebar-subgroup" data-subgroup="notes">
        <summary><span>Notatki z lekcji</span><span class="sidebar-count">${notes.length}</span></summary>
        <ul class="sidebar-sublist">${noteItems}</ul>
      </details>
      <details class="sidebar-subgroup" data-subgroup="tasks">
        <summary><span>Zadania praktyczne</span><span class="sidebar-count">${tasks.length}</span></summary>
        <ul class="sidebar-sublist">${taskItems}</ul>
      </details>`;
  };
  const groupsHtml = [4, 5, 6, 7, 8].map(g =>
    `<div class="sidebar-grade-group" data-grade-group="${g}">
      <div class="sidebar-grade-row">
        <a class="sidebar-grade-link" href="#class/${g}"><span class="grade-dot" style="${color(g)}">${g}</span><span>Klasa ${classNumerals[g]}</span></a>
        <button type="button" class="sidebar-grade-toggle" data-grade-toggle="${g}" aria-expanded="false" aria-controls="sidebar-grade-panel-${g}" aria-label="Rozwiń notatki i zadania klasy ${classNumerals[g]}">${chevron}</button>
      </div>
      <div id="sidebar-grade-panel-${g}" class="sidebar-grade-panel" hidden></div>
    </div>`
  ).join('');
  const classesNav = $('#classes');
  classesNav.innerHTML = groupsHtml;
  classesNav.addEventListener('click', e => {
    const toggle = e.target.closest('[data-grade-toggle]');
    if (toggle) {
      const targetGrade = toggle.dataset.gradeToggle;
      const panel = $(`#sidebar-grade-panel-${targetGrade}`, classesNav);
      const willOpen = panel.hidden;
      $$('[data-grade-toggle]', classesNav).forEach(btn => {
        const g = btn.dataset.gradeToggle;
        const p = $(`#sidebar-grade-panel-${g}`, classesNav);
        const grp = btn.closest('.sidebar-grade-group');
        const open = willOpen && g === targetGrade;
        btn.setAttribute('aria-expanded', String(open));
        p.hidden = !open;
        p.innerHTML = open ? panelHtmlForGrade(Number(g)) : '';
        grp.classList.toggle('is-open', open);
      });
      return;
    }
    const link = e.target.closest('a[href]');
    if (link && window.matchMedia('(max-width: 800px)').matches) {
      setMenuOpen(false);
    }
  });
}
buildSidebarTree();
$('#search-form').onsubmit=e=>{e.preventDefault();if(window.matchMedia('(max-width:800px),(pointer:coarse)').matches)$('#search').blur();query=$('#search').value.trim();grade=type=tag=section='';fromSearch=true;nav('library');};
$('#menu').onclick=()=>setMenuOpen(!document.body.classList.contains('menu-open'));
if($('#student-progress-btn'))$('#student-progress-btn').onclick=async()=>{setMenuOpen(false);const m=await loadProgress();m.openProgressModal($('#dialog'),$('#dialog-content'),toast);};
if($('#close-sidebar'))$('#close-sidebar').onclick=()=>{setMenuOpen(false);$('#menu').focus();};
if($('#sidebar-backdrop'))$('#sidebar-backdrop').onclick=()=>setMenuOpen(false);
document.addEventListener('click',e=>{if(document.body.classList.contains('menu-open')&&!e.target.closest('#sidebar,#menu'))setMenuOpen(false);});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable&&!$('#dialog').open){e.preventDefault();$('#search').focus();}if(e.key==='Escape'&&document.body.classList.contains('menu-open')){setMenuOpen(false);$('#menu').focus();}});
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus();$('#main').scrollIntoView();};
window.addEventListener('hashchange',navigate);navigate();
window.addEventListener('storage',e=>{if(e.key===KEY)toast('Baza została zmieniona w innej karcie. Wyeksportuj własne zmiany przed odświeżeniem.');});
connectCloud(incoming=>{try{if(incoming.items)validateDatabase(incoming);remote=incoming;if(route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))loadExam().then(m=>{if(route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))m.mountExam($('#exam-content'),incoming.items);});if(!dirty&&incoming.items){data=restorePublished(incoming.items);revision=incoming.revision||0;try{localStorage.setItem(KEY,JSON.stringify(data));syncMeta();}catch{status('Chmura działa, ale nie zapisano kopii lokalnej');}if(!$('#dialog').open&&route()!=='class/5/exam'&&route()!=='class/8/exam'&&!route().startsWith('item/')&&!(route()==='admin'&&!admin))render();status('Materiały pobrane z chmury');}else if(dirty)status('Lokalne zmiany czekają na publikację');}catch{status('Odrzucono niepoprawną bazę z chmury'); }},status,authorized=>{
 if(admin===authorized) return;
 admin=authorized;
 if (!admin && $('#dialog').open) $('#dialog').close();
 render();
}).then(client=>{
 cloud=client;
 authState=client?'ready':'offline';
 admin=!!client?.isTeacher();
 if(route()==='admin') render();
 if(!client&&route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))loadExam().then(m=>{if(route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))m.mountExam($('#exam-content'),data.items);});
}).catch(()=>{
 authState='offline';
 status('Brak połączenia z Firebase');
 if(route()==='admin') render();
 if(route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))loadExam().then(m=>{if(route()==='class/8/exam'&&$('#exam-content')&&!$('#exam-login')&&!$('#exam-result'))m.mountExam($('#exam-content'),data.items);});
});
