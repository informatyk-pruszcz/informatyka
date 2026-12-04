const {test}=require('node:test');
const assert=require('node:assert/strict');
test('lesson validator detects broken links, duplicates, invalid quiz and stale curriculum',async()=>{
  const {readLessons}=await import('../scripts/build-content.mjs');
  const {validateLessons}=await import('../scripts/validate-content.mjs');
  const records=await readLessons();
  assert.deepEqual(await validateLessons(records),[]);
  const bad=structuredClone(records);
  bad[0].lesson.quiz[0].wrong=bad[0].lesson.quiz[0].a;
  bad[0].lesson.attachments[0].path='missing-file.zip';
  bad[0].lesson.title='Wrong topic';
  const errors=await validateLessons([...bad,...bad],{checkGenerated:false});
  for(const expected of ['Missing file','Duplicate ID','Curriculum mismatch','Indistinguishable answers'])assert(errors.some(e=>e.includes(expected)),expected);
});
test('record supplies metadata, worksheet and quiz; teacher-edited quiz is not replaced',async()=>{
  const {modularNotes,modularWorksheets}=await import('../src/content/lessons.js');
  const {fastQuestions}=await import('../fast-check.js');
  const {lessonMetadata}=await import('../curriculum-metadata.js');
  const {notePracticeLink}=await import('../src/components/practice-link.js');
  const note={...modularNotes['topic-7-3-2'],type:'note',grades:[7]};
  assert.equal(fastQuestions(note,modularNotes).length,3);
  assert.deepEqual(fastQuestions({...note,quiz:[{q:'Teacher',a:'Changed'}]},modularNotes),[]);
  const teacherQuiz=structuredClone(note.quiz);teacherQuiz[0].hint='Własna wskazówka nauczyciela';
  assert.equal(fastQuestions({...note,quiz:teacherQuiz},modularNotes)[0].hint,teacherQuiz[0].hint);
  assert.equal(lessonMetadata(modularWorksheets[0]).product,note.outcome);
  assert(notePracticeLink(note).includes('gimp-animacje.html'));
  assert.equal(notePracticeLink({...note,practiceCard:{href:'javascript:alert(1)',label:'bad'}}),'');
});
