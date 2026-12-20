const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined,args:['--no-sandbox']});
  try {
    for (const width of [390,1280]) {
      const context = await browser.newContext({viewport:{width,height:850}});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.addInitScript(() => {
        if (!localStorage.getItem('fil52.identity')) {
          localStorage.setItem('fil52.identity','m');
          localStorage.setItem('fil52.progress.v1', JSON.stringify({notes:{m:{1:'note conservée'},f:{}}}));
        }
        localStorage.setItem('fil52.changelog.seenVersion','1.3.97');
      });
      await page.goto('http://127.0.0.1:8765/');
      await page.locator((width<850?'#bottomnav':'#nav')+' [data-page="learn"]').click();
      await page.locator('[data-sewing-section="bonus"]').click();
      assert.equal(await page.locator('[data-bonus-project^="kyoto"]').count(),3);
      await page.locator('[data-bonus-project="kyotoTableau"] [data-page]').click();
      await page.getByRole('heading',{name:/Tableau textile Kyoto/}).waitFor();
      assert.match(await page.locator('#app').innerText(),/130 × 90 cm/);
      await page.getByRole('button',{name:'Sac à ouvrage Kyoto',exact:true}).click();
      assert.match(await page.locator('#app').innerText(),/Jeans 90\/14/);
      await page.getByRole('button',{name:'Trousse zippée Kyoto',exact:true}).click();
      assert.match(await page.locator('#app').innerText(),/25 × 16 cm/);
      assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fil52.progress.v1')).notes.m[1]),'note conservée');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
      await page.waitForFunction(()=>navigator.serviceWorker.controller);
      await context.setOffline(true);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.getByRole('heading',{name:/Trousse zippée Kyoto/}).waitFor();
      await page.getByRole('button',{name:/Projets bonus/}).click();
      assert.equal(await page.locator('[data-bonus-project^="kyoto"]').count(),3);
      await page.locator('[data-bonus-project="hpTelephone"] [data-page]').click();
      await page.getByRole('heading',{name:/La chouette postière/}).waitFor();
      const hp = await page.locator('#app').innerText();
      for (const label of [/Anya de Majam/,/25 × 30 cm/g,/7 mm déjà comprises/,/sans découper/,/WB10012-02/,/53 × 52 mm/,/901/,/13 × 20,5 cm/,/12,5 × 11,5 cm/,/pression magnétique/,/cordon/]) assert.match(hp,label);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
      await page.reload({waitUntil:'domcontentloaded'});
      await page.getByRole('heading',{name:/La chouette postière/}).waitFor();
      assert.match(await page.locator('#app').innerText(),/25 × 30 cm/);
      assert.deepEqual(errors,[]);
      console.log('OK : Kyoto et Harry Potter, note conservée, affichage et hors-ligne à '+width+' px');
      await context.close();
    }
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
