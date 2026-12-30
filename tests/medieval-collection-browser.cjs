'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const example=require('./xiii-fixtures.cjs');
const grading=require("../assets/xiii-grading.js");
const engine=require('../assets/medieval-collection.js');
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [320,390,1280]){
   const context=await browser.newContext({viewport:{width,height:840},hasTouch:width<500});
   const page=await context.newPage();page.setDefaultTimeout(10000);
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
   await page.goto(base);
   await page.getByLabel('Prénom ou pseudonyme').fill('Toile test');
   await page.locator('[data-identity=m]').click();
   await page.evaluate(async()=>{await Fil52Measurements.replace('m',[{id:'pilot',name:'Fiche de test',notes:'',updatedAt:'2026-12-30T00:00:00Z',values:{waist:85,chest:95,neck:40,hips:100,height:170}}]);});
   const before=await page.evaluate(()=>Fil52Measurements.list('m'));
   await page.locator((width<=850?'#bottomnav':'#nav')+' [data-page=learn]').click();
   await page.getByRole('button',{name:'Costumes historiques',exact:true}).click();
   await page.locator('[data-page=historicalCollection]').click();
   for(const model of engine.models){
    await page.locator('[data-medieval-model="'+model.slug+'"]').click();
    await page.locator('#xiii-form select option').nth(1).waitFor({state:'attached'});
    await page.locator('#xiii-person').selectOption('0');
    if(model.fields.some(f=>f.key==='waist'))assert.equal(await page.locator('#xiii-form [name=waist]').inputValue(),'85',model.slug+' : import de la taille');
    if(model.fields.some(f=>f.key==='height'))assert.notEqual(await page.locator('#xiii-form [name=height]').inputValue(),'170');
    assert(model.solve,model.slug);
    {
     for(const f of model.fields){const val=example(model)[f.key];await page.locator('#xiii-form [name='+f.key+']').fill(String(val));}
     await page.getByRole('button',{name:'Calculer le patron',exact:true}).click();
     await page.getByRole('heading',{name:'Patron de toile'}).waitFor();
     assert.equal(await page.locator('#xiii-output [data-format]').count(),2);
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'aperçu trop large '+model.slug+' '+width);
     if(model.margin){
      const links=page.locator('#xiii-output a[download]');
      assert.equal(await links.count(),engine.calculate(model,example(model)).length);
      assert((await links.first().getAttribute('href')).startsWith('data:image/svg+xml'));
     }
     for(const size of ['M','L','XL']){
      await page.locator('#xiii-form [name=grade]').selectOption(size);
      await page.getByRole('button',{name:'Calculer le patron',exact:true}).click();
      await page.getByRole('heading',{name:'Patron de toile'}).waitFor();
      assert.match(await page.locator('#xiii-output').innerText(),new RegExp(size+' · référence L personnelle'));
      assert.match(await page.locator('#xiii-output').innerText(),/Métrage estimatif/);
    }
    if(width===390)for(const format of ['A4','A0']){
       const [print]=await Promise.all([context.waitForEvent('page',{timeout:10000}),page.locator('[data-format='+format+']').click()]);
       await print.waitForLoadState('domcontentloaded');
       const sections=await print.locator('section').count();
       assert.equal(sections,engine.plan(engine.calculate(model,grading.grade(example(model),'XL')),format).length+(model.margin?3:2));
       const square=await print.locator('svg').first().boundingBox();assert(Math.abs(square.width-188.98)<1);
       const pdf=await print.pdf({preferCSSPageSize:true,printBackground:true});
       assert(pdf.subarray(0,4).toString()==='%PDF');assert(pdf.length>2000);
       const raw=pdf.toString('latin1');
       const count=(raw.match(/\/Type\s*\/Page\b/g)||[]).length;
       assert.equal(count,sections,model.slug+' pagination '+format);
       const bounds=raw.match(/\/MediaBox\s*\[0 0 ([0-9.]+) ([0-9.]+)\]/);
       assert(bounds,'MediaBox '+format);
       const expected=format==='A4'?[210,297]:[841,1189];
       for(const i of [0,1])assert(Math.abs(Number(bounds[i+1])*25.4/72-expected[i])<1.1,'format physique '+format+' '+bounds);
       await print.close();
     }
     await page.locator('#xiii-form [name='+model.fields[0].key+']').fill('incorrect');
     assert.equal(await page.locator('#xiii-output [data-format]').count(),0);
     await page.getByRole('button',{name:'Calculer le patron',exact:true}).click();
     assert.match(await page.locator('#xiii-output').innerText(),/saisis une mesure/);
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+model.slug+' '+width);
    await page.locator('[data-page=historicalCollection]').click();
   }
   assert.deepEqual(await page.evaluate(()=>Fil52Measurements.list('m')),before);
   assert.deepEqual(errors,[]);
   console.log('OK '+width+'px : 25 fiches, 25 calculs, état périmé, données intactes'+(width===390?', 50 PDF A4/A0':''));
   if(width===390){
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await context.setOffline(true);
    const atlas=await page.evaluate(async()=>{const r=await fetch('./assets/xiii-planches.html');return [r.status,(await r.text()).includes('Quatre propositions de tenues')];});assert.deepEqual(atlas,[200,true]);
    const dossier=await page.evaluate(async()=>{const r=await fetch('./assets/De_fil_en_aiguille_MAJ_collection_XIIIe_V10.pdf');return [r.status,(await r.text()).startsWith('%PDF')];});assert.deepEqual(dossier,[200,true]);
    await page.locator('[data-medieval-model=braies]').click();
    await page.reload();
    await page.locator('#xiii-person option').nth(1).waitFor({state:'attached'});
    await page.locator('#xiii-person').selectOption('0');
    await page.locator('[name=thigh]').fill('58,5');
    await page.locator('[name=fork]').fill('72');
    await page.locator('[name=length]').fill('70');
    await page.locator('#xiii-form button').click();
    await page.locator('#xiii-output [data-format=A4]').waitFor();
    assert.deepEqual(errors,[]);
    console.log('Braies hors ligne, lien direct, import de fiche et virgule OK');
   }
   await context.close();
  }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
