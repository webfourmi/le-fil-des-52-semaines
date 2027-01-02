'use strict';
const {mobilePages,desktopPages}=require('./current-ui.cjs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs/promises');
const url='http://127.0.0.1:8765/';
const must=(x,why)=>assert.ok(x,why);
async function main(){
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 await fs.mkdir('tests/screenshots',{recursive:true});
 try{
  for(const width of [320,390,1440]){
   const ctx=await browser.newContext({viewport:{width,height:width>850?900:844},deviceScaleFactor:1});
   const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url,{waitUntil:'domcontentloaded'});
   await page.getByLabel('Prénom ou pseudonyme').fill('Viera');await page.locator('[data-identity="'+'m'+'"]').click();
   const theme=await page.evaluate(()=>({
     loaded:[...document.styleSheets].some(s=>s.href?.includes('romantic-theme.css')),
     paper:getComputedStyle(document.documentElement).getPropertyValue('--paper').trim(),
     button:getComputedStyle(document.querySelector('.feature-sew')).borderRadius,
     stitch:getComputedStyle(document.querySelector('.pwa-panel')).borderTopStyle,
     hero:getComputedStyle(document.querySelector('.fil-home .hero-visual')).backgroundImage
   }));
   must(theme.loaded,'La feuille de style V1.1 doit être chargée.');
   assert.equal(theme.paper.toLowerCase(),'#f7f0e7');
   must(theme.stitch==='dashed','Bordure cousue du volet installation');
   must(theme.hero.includes('atelier.webp'),'Photo de couverture du nouvel accueil');
   must(parseFloat(theme.button)>0,'Carte arrondie');
   for(const path of ['romantic-theme.css','romantic-botanical.svg','nav-history.svg','atelier.webp']){
    const res=await page.request.get(url+'assets/'+path);assert.equal(res.status(),200,'Fichier manquant : '+path);
   }
   await page.screenshot({path:'tests/screenshots/v11-accueil-'+width+'.png',fullPage:width===390});
   const nav=width<=850?'#bottomnav':'#nav';
   assert.equal(await page.locator(nav+' .nav-art').count(),width<=850?mobilePages.length:desktopPages.length);
   await page.locator(nav+' [data-page="learn"]').click();
   await page.getByRole('heading',{name:'Mes cours'}).waitFor();
   must(await page.locator('.weektop').count()===1,'Entête du cours conservé');
   if(width===390)await page.screenshot({path:'tests/screenshots/v11-cours-mobile.png',fullPage:false});
   await page.locator(nav+' [data-page="quilt"]').click();
   await page.getByRole('heading',{name:'Mes cours de patchwork'}).waitFor();await page.locator('[data-patch-cover]').click();
   must(await page.locator('.quilt .block').count()===56,'56 cases de couverture préservées');
   if(width===390)await page.screenshot({path:'tests/screenshots/v11-patchwork-mobile.png',fullPage:false});
   await page.locator(nav+' [data-page="world"]').click();
   await page.locator('[data-culture-tab] img').first().waitFor();
   assert.equal(await page.locator('[data-culture-tab] img').count(),2);
   for(const im of await page.locator('[data-culture-tab] img').all()){
    must(await im.evaluate(e=>e.complete&&e.naturalWidth>0),'Bouton culturel illustré visible');
   }
   await page.locator('[data-culture-tab="history"]').click();
   await page.getByRole('heading',{name:/Bien avant nos machines/}).waitFor();
   if(width===390)await page.screenshot({path:'tests/screenshots/v11-voyage-mobile.png',fullPage:false});
   await page.locator(nav+' [data-page="journal"]').click();
   await page.getByRole('heading',{name:'Mon journal d’atelier'}).waitFor();
   if(width===390)await page.screenshot({path:'tests/screenshots/v11-journal-mobile.png',fullPage:false});
   if(width>850){
     await page.locator('[data-journal-kind="personal"]').click();
     await page.getByRole('heading',{name:'Projets persos'}).waitFor();
     await page.screenshot({path:'tests/screenshots/v11-projets-desktop.png',fullPage:false});
   }
   const overflow=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+3;}).slice(0,12).map(e=>({tag:e.tagName,cls:e.className,scroll:e.scrollWidth,rect:e.getBoundingClientRect().toJSON()}))}));
   if(overflow.scroll>overflow.w+2)console.error('Overflow diagnostic :',JSON.stringify(overflow));
   must(overflow.scroll<=overflow.w+2,'Aucun débordement horizontal, '+width+' px');
   await page.locator(nav+' [data-page="home"]').click();
   await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,{timeout:15000});
   await ctx.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});
   const offline=await page.evaluate(()=>{
     const color=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
     const hero=getComputedStyle(document.querySelector('.fil-home .hero-visual')).backgroundImage;
     return {color,hero,nav:document.querySelectorAll('#bottomnav img.nav-art').length};
   });
   assert.equal(offline.color.toLowerCase(),'#f7f0e7');
   must(offline.hero.includes('atelier.webp'),'Photo de couverture hors connexion');
   assert.equal(offline.nav,mobilePages.length);
   await ctx.setOffline(false);assert.deepEqual(errors,[],errors.join('; '));
   await ctx.close();console.log('OK : carnet romantique et PWA à '+width+' px');
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error('Test V1.1 :',e.stack||e);process.exitCode=1});
