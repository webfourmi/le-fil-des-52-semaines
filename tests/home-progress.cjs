'use strict';
const {chromium}=require('playwright');const assert=require('node:assert/strict');
const {chooseCourse}=require('./current-ui.cjs');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
  const ctx=await browser.newContext({viewport:{width:320,height:740}}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
  await page.getByLabel('Prénom ou pseudonyme').fill('Viera');await page.locator('[data-identity="m"]').click();
  await page.waitForFunction(()=>!!upcomingEditions[6]);
  const home=()=>page.locator('#bottomnav [data-page="home"]').click();
  const learn=()=>page.locator('#bottomnav [data-page="learn"]').click();
  const journal=()=>page.locator('#bottomnav [data-page="journal"]').click();
  const course=()=>page.locator('.feature-sew').getAttribute('data-week');
  assert.equal(await course(),'1','Premier cours approuvé');
  assert.equal(await page.locator('.feature-patch').getAttribute('data-home-patch'),'1','Premier bloc approuvé');
  await page.locator('.feature-patch').click();
  assert.equal(await page.evaluate(()=>state.patchWeek),1);
  await home();await page.locator('.feature-sew').click();
  assert.equal(await page.locator('#week-select').inputValue(),'1');
  // Validate approved courses in the personal journal; the next recommendation must
  // advance in editorial order and skip the still-unapproved course 5.
  await journal();await page.locator('[data-journal-kind="sewing"]').click();
  for(const [done,next] of [[1,'2'],[2,'3'],[3,'4'],[4,'6']]){
   await page.locator('#journal-week').selectOption(String(done));
   await page.locator('[data-journal-complete="'+done+'"]').check();
   await home();assert.equal(await course(),next,'Recommandation après cours '+done);
   await journal();
  }
  await learn();await chooseCourse(page,'sewing',5);
  assert.match(await page.locator('.editorial-head-status').innerText(),/En cours d’écriture/i);
  await page.locator('[data-toggle="steps"]').first().check();
  await home();assert.equal(await course(),'6','Un brouillon ne devance jamais un cours approuvé');
  await page.reload({waitUntil:'domcontentloaded'});await learn();await chooseCourse(page,'sewing',5);
  assert.ok(await page.locator('[data-toggle="steps"]').first().isChecked(),'Le brouillon conserve les essais antérieurs');
  await journal();await page.locator('#journal-week').selectOption('6');await page.locator('[data-journal-complete="6"]').check();
  await home();assert.equal(await course(),null);assert.equal(await page.locator('.feature-sew').getAttribute('data-page'),'learn');
  assert.match(await page.locator('.feature-sew h3').innerText(),/Cours terminés/);
  await journal();await page.locator('#journal-week').selectOption('1');await page.locator('[data-journal-complete="1"]').uncheck();
  await home();assert.equal(await course(),'1');
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:15000});
  await ctx.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});
  assert.equal(await course(),'1','Cours approuvé accessible hors connexion');
  assert.deepEqual(errors,[]);await ctx.setOffline(false);
  const other=await browser.newContext({viewport:{width:320,height:740}}),q=await other.newPage();
  await q.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
  await q.getByLabel('Prénom ou pseudonyme').fill('Mathilde');await q.locator('[data-identity="f"]').click();
  assert.equal(await q.locator('.feature-sew').getAttribute('data-week'),'1');
  assert.equal(await q.locator('.feature-patch').getAttribute('data-home-patch'),'1');
  await other.close();await ctx.close();
  console.log('OK : recommandations approuvées, saut du brouillon 5, essais conservés, profils et offline');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
