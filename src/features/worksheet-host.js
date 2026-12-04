import {isWorksheet} from '../../worksheet-catalog.js';

// The caller owns route lifetime; a stale load may not replace the new lesson.
export async function mountWorksheet(id,host,{isCurrent,toast}) {
  try {
    const grade5=isWorksheet(id);
    const modPath=grade5 ? '../../worksheets-grade5.js' : '../../worksheets-478.js';
    let mod=await import(modPath + '?v=20261204');
    if(!host.isConnected || !isCurrent())return;
    let html=grade5 ? mod.renderWorksheet(id) : mod.renderExtraWorksheet(id);
    if(!html) {
      mod=await import(modPath + '?v=' + Date.now());
      if(!host.isConnected || !isCurrent())return;
      html=grade5 ? mod.renderWorksheet(id) : mod.renderExtraWorksheet(id);
    }
    if(!html)throw Error('Brak karty: '+id);
    host.innerHTML=html;
    if(grade5)mod.bindWorksheet(id,toast);else mod.bindExtraWorksheet(id,toast);
  } catch(error) {
    if(!host.isConnected || !isCurrent())return;
    host.innerHTML='<p>Nie udało się otworzyć karty pracy.</p><button class="btn">Spróbuj ponownie</button>';
    host.querySelector('button').onclick=()=>mountWorksheet(id,host,{isCurrent,toast});
    console.error(error);
  }
}
