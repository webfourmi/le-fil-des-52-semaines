'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const engine=require('../assets/medieval-collection.js');
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [320,390,1280]){
   const page=await browser.newPage({viewport:{width,height:840}});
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
    if(model.solve){
     for(const f of model.fields){let val=f.initial||Math.round((f.min+f.max)/2);if(f.key==='panels')val=4;await page.locator('#xiii-form [name='+f.key+']').fill(String(val));}
     await page.getByRole('button',{name:'Calculer le patron',exact:true}).click();
     await page.getByRole('heading',{name:'Patron de toile'}).waitFor();
     assert.equal(await page.locator('#xiii-output [data-format]').count(),2);
     if(width===390)for(const format of ['A4','A0']){
       const html=await page.evaluate(({slug,values,format})=>{const e=Fil52MedievalCollection,m=e.models.find(x=>x.slug===slug);return e.printable(m,e.calculate(m,values),format);},{slug:model.slug,format,values:await page.locator('#xiii-form').evaluate(form=>Object.fromEntries(new FormData(form)))});
       const print=await page.context().newPage();await print.setContent(html);
       const square=await print.locator('svg').first().boundingBox();assert(Math.abs(square.width-188.98)<1);
       const pdf=await print.pdf({preferCSSPageSize:true,printBackground:true});
       assert(pdf.subarray(0,4).toString()==='%PDF');assert(pdf.length>2000);await print.close();
     }
     await page.locator('#xiii-form [name='+model.fields[0].key+']').fill('incorrect');
     assert.equal(await page.locator('#xiii-output [data-format]').count(),0);
     await page.getByRole('button',{name:'Calculer le patron',exact:true}).click();
     assert.match(await page.locator('#xiii-output').innerText(),/saisis une mesure/);
    }else{
     assert.equal(await page.locator('#xiii-form button[type=submit]').count(),0);
     assert.match(await page.locator('#xiii-form').innerText(),/Pas d’export/);
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+model.slug+' '+width);
    await page.locator('[data-page=historicalCollection]').click();
   }
   assert.deepEqual(await page.evaluate(()=>Fil52Measurements.list('m')),before);
   assert.deepEqual(errors,[]);
   console.log('OK '+width+'px : 25 fiches, 13 calculs, état périmé, données intactes'+(width===390?', 26 PDF A4/A0':''));
   await page.close();
  }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
