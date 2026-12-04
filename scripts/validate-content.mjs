import {readFile,stat} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {realpathSync} from 'node:fs';
import {root,readLessons,generatedSource} from './build-content.mjs';
import {curriculum} from '../curriculum.js';
const require=createRequire(new URL('../tests/package.json',import.meta.url));
const Ajv=require('ajv');
const schema=JSON.parse(await readFile(path.join(root,'content/schema/lesson.schema.json'),'utf8'));
const validate=new Ajv({allErrors:true}).compile(schema);
const sources=JSON.parse(await readFile(path.join(root,'content/sources.json'),'utf8'));

export async function validateLessons(records,{checkGenerated=true}={}) {
  const errors=[],ids=new Set(),sourceIds=new Set(sources.map(s=>s.id));
  if(sourceIds.size!==sources.length)errors.push('Duplicate source ID');
  async function exists(local) {
    const absolute=path.resolve(root,local);
    if(!absolute.startsWith(root+path.sep) || local.includes('..')) {errors.push('Unsafe path: '+local);return;}
    try{if(!(await stat(absolute)).isFile())throw Error();}catch{errors.push('Missing file: '+local);}
  }
  for(const {file,lesson:l} of records) {
    if(!validate(l)){errors.push(file+': '+JSON.stringify(validate.errors));continue;}
    for(const id of [l.id,l.worksheet.id]){if(ids.has(id))errors.push('Duplicate ID: '+id);ids.add(id);}
    const topic=curriculum.find(t=>t.grade===l.grade&&t.number===l.number);
    if(!topic || topic.title!==l.title || l.id!==`topic-${l.grade}-${l.number.replace('.','-')}`)errors.push('Curriculum mismatch: '+l.id);
    if(topic && l.worksheet.section!==topic.section)errors.push('Section mismatch: '+l.id);
    for(const source of l.sourceIds)if(!sourceIds.has(source))errors.push('Unknown source: '+source);
    for(const q of l.quiz)if(q.a.trim()===q.wrong.trim())errors.push('Indistinguishable answers: '+l.id);
    await exists(l.practiceCard.href);
    for(const a of l.attachments)await exists(a.path);
    for(const match of l.note.body.matchAll(/\{\{asset:([^}]+)\}\}/g))await exists(match[1]);
    if(/https:\/\/informatyk-pruszcz.github.io\/informatyka\//.test(l.note.body))errors.push('Use asset token for local files: '+l.id);
  }
  if(checkGenerated){const actual=await readFile(path.join(root,'src/content/generated.js'),'utf8');if(actual!==generatedSource(records.map(x=>x.lesson)))errors.push('Stale generated.js: run node scripts/build-content.mjs');}
  return errors;
}
if(process.argv[1]&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)) {
  const records=await readLessons(),errors=await validateLessons(records);
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
  else console.log(`PASS: ${records.length} lesson(s), schema, curriculum, IDs, sources, links and generated module.`);
}
