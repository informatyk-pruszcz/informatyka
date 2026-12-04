import {lessons} from './generated.js';

// Data is bundled as JS for static hosting and offline-friendly module loading.
// Relative asset URLs are resolved from the portal root, not the current route.
const base = new URL('../../', import.meta.url);
const assetURL = value => new URL(value,base).href;
export const lessonRecords = Object.fromEntries(lessons.map(lesson=>[lesson.id,lesson]));
export const modularNotes = Object.fromEntries(lessons.map(lesson=>[lesson.id,{
  ...lesson.note,
  id:lesson.id,
  title:lesson.title,
  pending:false,
  source:lesson.source,
  body:lesson.note.body.replace(/\{\{asset:([^}]+)\}\}/g,(_,asset)=>assetURL(asset)),
  quiz:lesson.quiz,
  practiceCard:lesson.practiceCard,
  ...lesson.metadata
}]));
export const modularWorksheets = lessons.map(lesson=>({
  ...lesson.worksheet, type:'task', grades:[lesson.grade], topicId:lesson.id,
  source:lesson.source, body:''
}));
export function recordForMaterial(id) {
  return lessonRecords[id] || lessons.find(lesson=>lesson.worksheet.id===id);
}
