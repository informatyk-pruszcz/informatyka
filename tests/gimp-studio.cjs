const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = (process.env.BASE_URL || 'http://127.0.0.1:4218/').replace(/\/?$/, '/');

(async () => {
  const browser = await chromium.launch(process.env.BROWSER_EXE ? {executablePath:process.env.BROWSER_EXE} : {});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+'#class/7/notes');
    await page.locator('a[href="#item/topic-7-3-2"]').first().click();
    const question=page.locator('#fast-check fieldset').first();
    await question.getByRole('button',{name:'Na górze listy warstw.'}).click();
    assert.match(await question.getByRole('status').innerText(),/Spróbuj jeszcze raz/);
    await question.getByRole('button',{name:'Na dole listy warstw.'}).click();
    assert.match(await question.getByRole('status').innerText(),/Dobrze!/);
    await page.getByRole('link',{name:/Wypróbuj kolejność i tempo klatek/}).click();
    await page.waitForURL('**/klasa7/gimp-animacje.html');
    await page.locator('[data-frame="1"]').waitFor();
    const order=()=>page.locator('.frames button').allTextContents();
    const frame=page.locator('#frame-count'),play=page.locator('#play');
    const tempo=page.getByLabel('Czas jednej klatki'),up=page.locator('#frame-up'),down=page.locator('#frame-down');
    const result=page.locator('#prediction-result');
    assert.deepEqual(await order(),['1','2','3','4']);
    assert.equal(await up.getAttribute('aria-disabled'),'true');
    assert.match(await play.innerText(),/Odtwórz/);

    await page.getByRole('radio',{name:'Ruch przyspieszy'}).check();
    await page.locator('#check-prediction').click();
    assert.match(await result.innerText(),/Obejrzyj pełną sekwencję/);
    const time=new Date('2026-11-28T10:00:00Z');
    await page.clock.install({time});
    await page.clock.pauseAt(new Date(time.getTime()+2000));
    await play.click();
    await page.clock.runFor(249);
    assert.match(await frame.innerText(),/Klatka 1/);
    await page.clock.runFor(1);
    assert.match(await frame.innerText(),/Klatka 2/);
    await page.clock.runFor(750);
    await tempo.selectOption('500');
    await page.clock.runFor(499);
    assert.match(await frame.innerText(),/Klatka 1/);
    await page.clock.runFor(1);
    assert.match(await frame.innerText(),/Klatka 2/);
    await page.clock.runFor(1500);
    await play.click();
    const stopped=await frame.innerText();
    await page.clock.runFor(1000);
    assert.equal(await frame.innerText(),stopped);
    await page.locator('#check-prediction').click();
    assert.match(await result.innerText(),/Spróbuj jeszcze raz/);
    await page.locator('#studio-hint').press('Enter');
    assert.equal(await page.locator('#studio-hints p').count(),1);
    await page.locator('#studio-hint').press('Space');
    assert.equal(await page.locator('#studio-hints p').count(),2);
    await page.getByRole('radio',{name:'Ruch zwolni'}).check();
    await page.locator('#check-prediction').click();
    assert.match(await result.innerText(),/Dobrze!/);
    await page.locator('[data-frame="2"]').press('Space');
    await down.press('Enter');
    assert.deepEqual(await order(),['1','3','2','4']);
    assert.equal(await page.evaluate(()=>document.activeElement.id),'frame-down');
    assert.equal(await page.locator('[data-frame="2"]').getAttribute('aria-pressed'),'true');
    await down.press('Space');
    assert.equal(await down.getAttribute('aria-disabled'),'true');
    const edge=await order();
    await down.press('Enter');
    assert.deepEqual(await order(),edge);
    await page.locator('[data-frame="4"]').press('Enter');
    await up.press('Enter');await up.press('Enter');
    assert.deepEqual(await order(),['4','1','3','2']);

    const firstStep=page.locator('[name="first"]');
    await firstStep.check();
    await page.locator('#observation').fill('500 ms: skrzydła zmieniają położenie wolniej.');
    await page.reload();
    await page.locator('[data-frame="4"]').waitFor();
    assert.deepEqual(await order(),['4','1','3','2']);
    assert.equal(await tempo.inputValue(),'500');
    assert.match(await play.innerText(),/Odtwórz/);
    assert.equal(await firstStep.isChecked(),true);
    assert.match(await page.locator('#observation').inputValue(),/500 ms/);
    assert.equal(await page.locator('#studio-hints p').count(),2);
    assert.equal(await page.getByRole('radio',{name:'Ruch zwolni'}).isChecked(),true);
    const afterReload=await frame.innerText();
    await page.clock.runFor(2000);
    assert.equal(await frame.innerText(),afterReload);

    await page.clock.resume();
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    for(const width of [390,1366]){
      await page.setViewportSize({width,height:844});
      for(const dark of [false,true]){
        if(await page.locator('body').evaluate(body=>body.classList.contains('dark'))!==dark)await page.locator('#theme').click();
        assert.equal(await page.locator('body').evaluate(body=>body.classList.contains('dark')),dark);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${width}/${dark}`);
        const audit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));
        assert.deepEqual(audit.violations.map(v=>`${v.id}: ${v.nodes.map(n=>n.target.join(' ')).join(', ')}`),[],`axe ${width}/${dark}`);
      }
    }
    await page.locator('#studio-reset').click();
    assert.deepEqual(await order(),['1','2','3','4']);
    assert.equal(await tempo.inputValue(),'250');
    assert.equal(await page.locator('#studio-hints p').count(),0);
    assert.equal(await firstStep.isChecked(),true,'laboratory reset preserves work checklist');
    await page.getByRole('link',{name:/Zrób swój GIF w GIMP-ie/}).click();
    await page.getByText('Szybszy start z trzema klatkami piłki',{exact:true}).click();
    const pending=page.waitForEvent('download');
    await page.getByRole('link',{name:/Pobierz trzy klatki piłki/}).click();
    const download=await pending;
    assert.equal(download.suggestedFilename(),'klatki.zip');
    const zip=fs.readFileSync(await download.path());
    assert.equal(zip.subarray(0,2).toString(),'PK');
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#reset').click();
    assert.equal(await firstStep.isChecked(),false);
    assert.equal(await page.locator('#observation').inputValue(),'');
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('k7-gimp32-v1')),null);
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('k7-gimp32-studio-v1')),null);

    // Stary format zachowuje ukończone kroki bez przeniesienia pól osobowych.
    await page.evaluate(()=>{const legacy=Array(36).fill(false);legacy[0]='Test';legacy[20]=true;legacy[24]=true;sessionStorage.setItem('k7-gimp32-v1',JSON.stringify(legacy));sessionStorage.setItem('k7-gimp32-studio-v1','{"version":1,"order":[9]}');});
    await page.reload();await page.locator('[data-frame="1"]').waitFor();
    assert.equal(await firstStep.isChecked(),true);
    assert.equal(await page.locator('[name="save"]').isChecked(),true);
    assert.equal(await page.locator('#observation').inputValue(),'');
    assert.deepEqual(await order(),['1','2','3','4']);
    assert.deepEqual(errors,[]);
    console.log('VII 3.2 OK: wejście, quiz, przewidywanie, 2 wskazówki, klawiatura, 250/500 ms, F5, reset, migracja, ZIP, 390/1366 i oba motywy (axe).');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
