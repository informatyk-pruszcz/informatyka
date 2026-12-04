// Stan eksperymentu jest oddzielony od starego klucza karty pracy.
const studioKey = 'k7-gimp32-studio-v1';
const formKey = 'k7-gimp32-v1';
const poses = [
  {path:'M146 39 Q165 43 181 62 Q196 40 217 36',description:'skrzydła wysoko'},
  {path:'M143 52 Q164 49 181 62 Q201 51 220 50',description:'skrzydła lekko uniesione'},
  {path:'M147 71 Q166 56 181 62 Q201 58 217 73',description:'skrzydła lekko opuszczone'},
  {path:'M152 84 Q165 63 181 62 Q199 66 214 86',description:'skrzydła nisko'}
];
const $ = selector => document.querySelector(selector);
const initial = () => ({version:1,order:[0,1,2,3],selected:0,delay:250,prediction:'',hint:0,seen:[],checked:false});
let state = initial();
try {
  const saved = JSON.parse(sessionStorage.getItem(studioKey));
  if (saved?.version===1 && Array.isArray(saved.order) && saved.order.length===4 &&
      [...saved.order].sort().join(',')==='0,1,2,3' && saved.order.every(Number.isInteger) &&
      [250,500].includes(saved.delay) && Number.isInteger(saved.selected) && saved.selected>=0 && saved.selected<4 &&
      ['','faster','slower','same'].includes(saved.prediction) && [0,1,2].includes(saved.hint)) {
    state = {...saved,seen:Array.isArray(saved.seen)?saved.seen.filter(x=>[250,500].includes(x)):[],checked:saved.checked===true};
  }
} catch { /* Brak pamięci nie blokuje ćwiczenia. */ }
let timer = null;
let position = state.order.indexOf(state.selected);
const play = $('#play'), delay = $('#frame-delay'), status = $('#studio-status');
const save = () => {try {sessionStorage.setItem(studioKey,JSON.stringify(state));} catch {}};
const buttons = poses.map((pose,index) => {
  const button = document.createElement('button');
  button.type='button';button.dataset.frame=index+1;button.textContent=index+1;
  button.addEventListener('click',()=>{pause();state.selected=index;position=state.order.indexOf(index);show();save();status.textContent=$('#frame-count').textContent;});
  return button;
});
function show() {
  const frame=state.order[position];
  $('#wings').setAttribute('d',poses[frame].path);
  $('#frame-count').textContent=`Klatka ${frame+1} · pozycja ${position+1} z 4 · ${poses[frame].description}`;
  buttons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===state.selected)));
  $('#frame-up').setAttribute('aria-disabled',String(state.order.indexOf(state.selected)===0));
  $('#frame-down').setAttribute('aria-disabled',String(state.order.indexOf(state.selected)===3));
}
function renderOrder() {
  state.order.forEach((frame,index)=>buttons[frame].setAttribute('aria-label',`Wybierz klatkę ${frame+1} do przesunięcia · pozycja ${index+1} · ${poses[frame].description}`));
  $('.frames').replaceChildren(...state.order.map(frame=>buttons[frame]));
  show();
}
function pause() {clearInterval(timer);timer=null;play.textContent='▶ Odtwórz od początku';}
function startTimer() {
  clearInterval(timer);
  // Porównanie wymaga obejrzenia pełnego obiegu przy danym tempie.
  let ticks=0;
  timer=setInterval(()=>{
    position=(position+1)%4;show();ticks++;
    if(ticks>=4&&!state.seen.includes(state.delay)){state.seen.push(state.delay);save();}
  },state.delay);
}
function move(offset) {
  pause();position=state.order.indexOf(state.selected);
  const target=position+offset;
  if(target<0||target>3){status.textContent=target<0?'Ta klatka jest już pierwsza.':'Ta klatka jest już ostatnia.';return;}
  [state.order[position],state.order[target]]=[state.order[target],state.order[position]];
  position=target;state.seen=[];state.checked=false;
  renderOrder();renderPrediction();save();status.textContent=$('#frame-count').textContent;
}
function renderPrediction() {
  const result=$('#prediction-result');result.textContent='';delete result.dataset.correct;
  if(!state.checked)return;
  if(!state.prediction){result.textContent='Najpierw wybierz przewidywanie.';return;}
  if(![250,500].every(value=>state.seen.includes(value))){result.textContent='Obejrzyj pełną sekwencję przy 250 i 500 ms, bez zmiany kolejności. Potem porównaj z przewidywaniem.';return;}
  const correct=state.prediction==='slower';
  result.dataset.correct=String(correct);
  result.textContent=correct?'✓ Dobrze! Przy 500 ms każda klatka trwa dwa razy dłużej, więc ruch zwalnia.':'Spróbuj jeszcze raz. Porównaj czas wyświetlania jednej klatki. Możesz odsłonić wskazówkę.';
}
function renderHints() {
  const messages=['Czas klatki to czas wyświetlania jednego obrazka. Zastanów się, czy 500 ms trwa krócej, czy dłużej niż 250 ms.','Ustaw 250 ms i odtwórz całą sekwencję, potem wybierz 500 ms i odtwórz ją ponownie. Aby odwrócić kolejność, wybierz 4 i przesuwaj w górę na początek, następnie ustaw 3 na drugiej pozycji i 2 na trzeciej.'];
  $('#studio-hints').replaceChildren(...messages.slice(0,state.hint).map((text,index)=>{const p=document.createElement('p');p.textContent=`Wskazówka ${index+1}: ${text}`;return p;}));
  $('#studio-hint').textContent=state.hint===2?'Obie wskazówki są widoczne':`Pokaż wskazówkę ${state.hint+1} z 2`;
  $('#studio-hint').setAttribute('aria-disabled',String(state.hint===2));
}
function resetStudio(announce=true) {
  pause();state=initial();position=0;delay.value='250';
  document.querySelectorAll('[name="prediction"]').forEach(input=>input.checked=false);
  renderOrder();renderHints();renderPrediction();
  try{sessionStorage.removeItem(studioKey);}catch{}
  status.textContent=announce?'Przywrócono kolejność 1, 2, 3, 4 i czas 250 ms. Wybierz nowe przewidywanie.':'';
}
$('#frame-up').addEventListener('click',()=>move(-1));
$('#frame-down').addEventListener('click',()=>move(1));
$('#studio-reset').addEventListener('click',()=>resetStudio());
$('#studio-hint').addEventListener('click',()=>{state.hint=Math.min(2,state.hint+1);renderHints();save();});
$('#check-prediction').addEventListener('click',()=>{state.checked=true;renderPrediction();save();});
document.querySelectorAll('[name="prediction"]').forEach(input=>{
  input.checked=input.value===state.prediction;
  input.addEventListener('change',()=>{state.prediction=input.value;state.checked=false;renderPrediction();save();});
});
delay.value=String(state.delay);
delay.addEventListener('change',()=>{state.delay=Number(delay.value);if(timer!==null)startTimer();save();status.textContent=`Czas jednej klatki: ${state.delay} ms.`;});
play.addEventListener('click',()=>{
  if(timer!==null){pause();status.textContent='Pauza. '+$('#frame-count').textContent;return;}
  position=0;show();play.textContent='Ⅱ Pauza';startTimer();status.textContent=`Odtwarzanie. Czas klatki: ${state.delay} ms.`;
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer!==null){pause();status.textContent='Odtwarzanie zatrzymane po opuszczeniu karty.';}});
renderOrder();renderHints();renderPrediction();

// Zachowujemy klucz formularza. Dawne tablice przenoszą tylko odpowiadające im kroki,
// bez dawnych danych osobowych ucznia. Nowe pola mają stabilne nazwy.
const form=$('#lesson-form'), fields=[...form.elements].filter(field=>field.name);
const stepNames=['first','duplicate','modify','third','save','export'];
try {
  const saved=JSON.parse(sessionStorage.getItem(formKey));
  // form.elements starej karty zawierał też fieldset; projekt zajmował indeksy 20–25.
  const values=Array.isArray(saved)?Object.fromEntries(stepNames.map((name,index)=>[name,saved[20+index]===true])):saved?.version===2?saved.values:null;
  if(values&&typeof values==='object')for(const field of fields){
    if(field.type==='checkbox')field.checked=values[field.name]===true;
    else if(typeof values[field.name]==='string')field.value=values[field.name].slice(0,500);
  }
}catch{}
function progress(){const completed=fields.filter(field=>field.type==='checkbox'&&field.checked).length;$('#done').value=completed;$('#count').textContent=`${completed} / 6`;}
form.addEventListener('input',()=>{
  progress();
  const values=Object.fromEntries(fields.map(field=>[field.name,field.type==='checkbox'?field.checked:field.value]));
  try{sessionStorage.setItem(formKey,JSON.stringify({version:2,values}));}catch{}
});
form.addEventListener('submit',event=>event.preventDefault());
$('#btn-print')?.addEventListener('click', () => window.print());
$('#reset').addEventListener('click',()=>{
  if(!confirm('Wyczyścić tę kartę dla nowego ucznia?'))return;
  form.reset();resetStudio(false);progress();
  try{sessionStorage.removeItem(formKey);}catch{}
  $('#lesson-status').textContent='Karta jest gotowa dla nowego ucznia.';
});
progress();
