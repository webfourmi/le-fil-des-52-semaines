'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {chooseCourse}=require('./current-ui.cjs');
// Published photos are now in the steps of courses 2, 3, 4 and 6;
// course 5 is still a draft, with five honest empty slots.
const slots={1:[0,1,2,3,4],2:[0,1,2,3,4,6],3:[0,1,2,3,4],4:[0,1,2,3,6,4],5:[],6:[0,1,2,7,8,3,4,6]};
async function showGallery(page){
 const fold=page.locator('details.sewing-photo-gallery');
 if(await fold.count()&&!await fold.evaluate(e=>e.open))await fold.locator('summary').click();
}
async function inspectCourse(page,w,online){
 await chooseCourse(page,'sewing',w);await showGallery(page);
 const buttons=page.locator('.lesson-photo-open');
 assert.deepEqual(await buttons.evaluateAll(els=>els.map(e=>e.dataset.lessonPhoto)),slots[w].map(i=>w+':'+i),'Illustrations du cours '+w);
 assert.equal(await page.locator('.lesson-photo-empty').count(),w===5?5:0);
 assert.equal(await page.locator('.patchwork-photo-gallery,.patchwork-one,[data-lesson-patch]').count(),0);
 if(w===1){
  const paths=['01-materiel.webp','02-epinglage.webp','03-coins-degarnis.webp','04-surpiqure.webp','05-marque-page-termine.webp'];
  assert.match(await page.locator('.sewing-photo-gallery').innerText(),/vraies photos/i);
  assert.deepEqual(await buttons.locator('img').evaluateAll(imgs=>imgs.map(i=>i.getAttribute('src').split('/').pop())),paths);
 }
 for(const img of await buttons.locator('img').all()){
  const src=await img.getAttribute('src');
  assert.match(src,/^\.\/assets\//);assert.ok((await img.getAttribute('alt')).length>8);
  await img.scrollIntoViewIfNeeded();
  assert.ok(await img.evaluate(async e=>{await e.decode();return e.naturalWidth>0}),'Image réellement affichée : '+src);
  if(online){
   const response=await page.request.get(new URL(src,'http://127.0.0.1:8765/').href);
   assert.equal(response.status(),200);
   const bytes=await response.body();
   if(/^\.\/assets\/cours-01\/0[2-5]-/.test(src)){assert.equal(bytes.readUInt16BE(0),0xffd8,'Original JPEG conservé malgré le suffixe historique .webp');}
   else if(src.endsWith('.webp')){assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP')}
   else if(/\.jpe?g$/i.test(src))assert.equal(bytes.readUInt16BE(0),0xffd8);
   else assert.ok(bytes.length>100,'Illustration non vide');
  }
 }
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
}
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const context=await browser.newContext({viewport:{width:320,height:740}});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/');
  await page.getByLabel('Prénom ou pseudonyme').fill('Viera');await page.locator('[data-identity="m"]').click();
  await page.locator('#bottomnav [data-page="learn"]').click();
  for(let w=1;w<=6;w++)await inspectCourse(page,w,true);
  await page.locator('#bottomnav [data-page="quilt"]').click();
  assert.equal(await page.locator('.sewing-photo-gallery').count(),0);
  assert.equal(await page.locator('.patchwork-photo-gallery figure').count(),1);
  assert.match(await page.locator('.patchwork-photo-gallery').innerText(),/damier à quatre carrés/);
  assert.doesNotMatch(await page.locator('.patchwork-photo-gallery').innerText(),/marque-page/);
  await page.locator('#bottomnav [data-page="learn"]').click();await chooseCourse(page,'sewing',7);
  assert.equal(await page.locator('.lesson-gallery,.lesson-photo-open').count(),0);
  await chooseCourse(page,'sewing',1);await showGallery(page);
  const snapshot=()=>page.evaluate(()=>JSON.stringify({notes:state.notes,steps:state.steps,blocks:state.blocks,projects:state.projectsDone,mat:state.mat}));
  const before=await snapshot();
  const open=page.locator('.sewing-photo-gallery [data-lesson-photo="1:0"]'),alt=await open.locator('img').getAttribute('alt');
  await open.focus();await page.keyboard.press('Enter');await page.getByRole('dialog',{name:'Photo du cours agrandie'}).waitFor();
  assert.equal(await page.locator('dialog img').getAttribute('alt'),alt);
  await page.getByRole('button',{name:'Voir les détails à 100 %'}).click();assert.ok(await page.locator('dialog').evaluate(e=>e.classList.contains('photo-zoomed')));
  await page.keyboard.press('Escape');assert.ok(await open.evaluate(el=>el===document.activeElement));
  await open.click();await page.getByRole('button',{name:'Fermer la photo'}).click();
  assert.equal(await snapshot(),before,'Zoom et fermeture ne changent pas le carnet');
  await page.locator('#bottomnav [data-page="quilt"]').click();
  await page.locator('.patchwork-photo-gallery .lesson-photo-open').click();
  assert.match(await page.locator('dialog figcaption').innerText(),/Bloc 1 : damier/i);
  await page.keyboard.press('Escape');
  await page.locator('#bottomnav [data-page="learn"]').click();await chooseCourse(page,'sewing',1);await showGallery(page);
  // Simulate one unavailable image; the application must say so, not pretend it loaded.
  await page.locator('.sewing-photo-gallery .lesson-photo-open img').first().dispatchEvent('error');
  assert.equal(await page.getByText('Photo indisponible',{exact:true}).count(),1);
  assert.equal(await snapshot(),before);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);await page.reload();await page.locator('#bottomnav [data-page="learn"]').click();
  for(let w=1;w<=6;w++)await inspectCourse(page,w,false);
  assert.deepEqual(errors,[]);console.log('OK : photos réelles intégrées, images hors ligne, brouillon, clavier, zoom, focus et carnet intact');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
