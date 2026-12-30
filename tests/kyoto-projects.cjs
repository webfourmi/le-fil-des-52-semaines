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
        localStorage.setItem('fil52.changelog.seenVersion','1.7.1');
      });
      await page.goto('http://127.0.0.1:8765/');
      const nav=page.locator(width<850?'#bottomnav':'#nav');
      assert.equal(await page.locator('.fil-home h1').textContent(),'de Fil en Aiguille');
      assert.equal(await page.locator('#app [data-page="bmAtelier"], #pwa-quick-check').count(),0);
      assert.equal(await nav.locator('[data-page="embroideryMachine"]').count(),0);
      await page.locator('.pwa-panel + .fil-travel').click();
      await page.locator('[data-culture-tab="world"][aria-pressed="true"]').waitFor();
      await nav.locator('[data-page="embroidery"]').click();
      await page.locator('[data-needle-courses]').waitFor();
      const tabs=page.locator('.fil-tabs');
      for(const [id,target] of [['embroideryMachine','#bm-cours'],['bmAtelier','[data-bm-tab]'],['embroidery','[data-needle-courses]']]){
        await tabs.locator('[data-page="'+id+'"]').click();
        await page.locator(target).first().waitFor({state:'attached'});
        assert.equal(await tabs.locator('[aria-pressed="true"]').getAttribute('data-page'),id);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),'largeur '+id);
      }
      console.log('OK : accueil, voyage et trois onglets de broderie à '+width+' px');
      await nav.locator('[data-page="learn"]').click();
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
      assert.equal(await page.locator('[data-bonus-project="hpTelephone"] .editorial-writing').count(),0);
      await page.locator('[data-bonus-project="hpTelephone"] [data-page]').click();
      await page.getByRole('heading',{name:/La chouette postière/}).waitFor();
      const hp = await page.locator('#app').innerText();
      assert.equal(await page.locator('#app .editorial-writing').count(),0);
      const hpPhotos=page.locator('#app figure img');
      assert.equal(await hpPhotos.count(),8);
      for(const img of await hpPhotos.all()){
        await img.scrollIntoViewIfNeeded();
        assert.ok(await img.evaluate(async i=>{await i.decode();return i.naturalWidth===1152 && i.naturalHeight===1536 && i.parentElement.href===i.src}));
      }
      assert.match(hp,/stabilisateur endommagé/);
      console.log('OK : huit photos Harry Potter originales hors ligne à '+width+' px');
      for (const label of [/Anya de Majam/,/25 × 30 cm/g,/7 mm déjà comprises/,/sans découper/,/WB10012-02/,/53 × 52 mm/,/901/,/13 × 20,5 cm/,/12,5 × 11,5 cm/,/pression magnétique/,/cordon/]) assert.match(hp,label);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
      await page.reload({waitUntil:'domcontentloaded'});
      await page.getByRole('heading',{name:/La chouette postière/}).waitFor();
      assert.match(await page.locator('#app').innerText(),/25 × 30 cm/);
      for(const [id,title,bytes] of [['rouleauCouture','Mon atelier enroulable',12433],['rouleauPinceaux','L’atelier de l’artiste',17094],['rouleauCuisine','L’atelier du chef',17094]]){
        await page.locator('#app [data-page="bonus"]').first().click();
        await page.locator('[data-bonus-project="'+id+'"] [data-page]').click();
        await page.locator('#app h1').filter({hasText:title}).waitFor();
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
        if(id==='rouleauCuisine'){
          assert.equal(await page.locator('#app .editorial-writing').count(),0);
          const photos=page.locator('#app figure img');
          assert.equal(await photos.count(),4);
          for(const img of await photos.all()){
            await img.scrollIntoViewIfNeeded();
            assert.ok(await img.evaluate(async i=>{await i.decode();return Math.max(i.naturalWidth,i.naturalHeight)===1536}));
          }
          console.log('OK : quatre photos originales hors ligne à '+width+' px');
        }
        const pdf=page.locator('#app a[download]').first();
        const result=await pdf.evaluate(async a=>{const b=await (await fetch(a.href)).arrayBuffer();return [new TextDecoder().decode(b.slice(0,5)),b.byteLength]});
        assert.deepEqual(result,['%PDF-',bytes]);
      }
      console.log('OK : trois pochettes hors ligne et PDF complets à '+width+' px');
      assert.deepEqual(errors,[]);
      console.log('OK : Kyoto et Harry Potter, note conservée, affichage et hors-ligne à '+width+' px');
      await context.close();
    }
  } finally {await browser.close();}
  require('node:child_process').execFileSync(process.execPath,[require.resolve('./pwa-update.cjs')],{stdio:'inherit'});
})().catch(err=>{console.error(err);process.exitCode=1;});
