// Formularze używają zwykłego UI. Podmieniamy jedynie połączenie do chmury.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.BASE_URL||'http://127.0.0.1:4218/';
(async()=>{
 const b=await chromium.launch(process.env.BROWSER_EXE?{executablePath:process.env.BROWSER_EXE}:{});
 try {
  const p=await b.newPage();
  await p.route('**/cloud.js*',route=>route.fulfill({contentType:'text/javascript',body:`
    export async function connectCloud(onData,onStatus,onUser) {
      const published=()=>JSON.parse(localStorage.getItem('mock-published')||'{"version":1,"revision":0,"items":null}');
      onData(published());
      let teacher=true;onUser(teacher);
      return {isTeacher:()=>teacher,logout:async()=>{teacher=false;onUser(false)},publish:async(data,revision)=>{
        if(revision!==published().revision)throw Error('Konflikt');
        const next={...data,revision:revision+1};localStorage.setItem('mock-published',JSON.stringify(next));onData(next);return next.revision;
      }};
    }`}));
  await p.goto(base+'#admin');
  const item={id:'proba-starej-kopii',type:'note',grades:[5],section:'Test',tags:[],title:'Kopia archiwalna',summary:'',body:'<p>Treść kopii.</p>'};
  await p.setInputFiles('#import-file',{name:'kopia.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,items:[item]}))});
  await p.click('#confirm-import');
  await p.click('[data-edit="proba-starej-kopii"]');
  await p.check('input[name=draft]');await p.locator('#edit-form details summary').click();await p.fill('input[name="study-product"]','Plakat');await p.click('#edit-form [type=submit]');
  await p.click('#publish');
  await p.waitForFunction(()=>localStorage.getItem('mock-published'));
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('mock-published')).items),[]);
  await p.reload();await p.click('[data-edit="proba-starej-kopii"]');
  assert.equal(await p.locator('[name=study-product]').inputValue(),'Plakat');
  await p.uncheck('[name=draft]');await p.click('#edit-form [type=submit]');await p.click('#publish');
  await p.click('#logout');await p.goto(base+'#item/proba-starej-kopii');await p.getByRole('heading',{name:'Kopia archiwalna'}).waitFor();
  console.log('OK: import starej bazy, metryka, szkic lokalny, publikacja i dostęp ucznia.');
  // Zwykła zmiana tytułu nie może usuwać elementów nowego rekordu lekcji.
  await p.goto(base+'#item/topic-7-3-2');
  await p.reload(); // Oddzielna sesja nauczyciela w mocku.
  await p.locator('[data-edit="topic-7-3-2"]').waitFor();
  const zip=p.getByRole('link',{name:'trzy klatki piłki (ZIP)',exact:true});
  assert.equal(await zip.getAttribute('href'),new URL('materialy-lekcji/klatki.zip',base).href);
  const response=await p.request.get(await zip.getAttribute('href'));
  assert.equal(response.status(),200);
  assert.equal((await response.body()).subarray(0,2).toString(),'PK');
  assert.equal(await p.locator('#fast-check fieldset').count(),3);
  await p.locator('[data-edit="topic-7-3-2"]').click();
  await p.locator('[name=title]').fill('Animacja — własny tytuł nauczyciela');
  await p.locator('#edit-form [type=submit]').click();
  await p.getByRole('heading',{name:'Animacja — własny tytuł nauczyciela',exact:true}).waitFor();
  assert.equal(await p.locator('#fast-check fieldset').count(),3);
  assert.equal(await p.getByRole('link',{name:/Wypróbuj kolejność i tempo klatek/}).getAttribute('href'),'./klasa7/gimp-animacje.html');
  assert.equal(await zip.getAttribute('href'),new URL('materialy-lekcji/klatki.zip',base).href);
  const urls=await p.evaluate(async()=>{
    const {validURL}=await import('./core.js');
    return [validURL(location.origin+'/informatyka/materialy-lekcji/klatki.zip'),validURL('http://example.com/file'),validURL('http://localhost:1/file'),validURL('javascript:alert(1)')];
  });
  assert.ok(urls[0]);assert.deepEqual(urls.slice(1),['','','']);
  await p.goto(base+'#item/karta-7-3-2-animacje');
  await p.locator('#worksheet-host a').waitFor();
  await p.locator('#main').getByText('Plan i kryteria lekcji',{exact:true}).click();
  assert.match(await p.locator('#main').innerText(),/Projekt XCF z co najmniej trzema klatkami/);
  console.log('OK: lokalne ZIP pod /informatyka/, edycja tytułu zachowuje quiz/link, metryka karty.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
