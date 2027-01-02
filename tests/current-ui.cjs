'use strict';
// Interactions with the current public controls, not hidden DOM elements.
const assert=require('node:assert/strict');
const mobilePages=['home','learn','quilt','embroidery','crochet','world','journal','supply'];
const desktopPages=['home','learn','quilt','embroidery','crochet','world','journal','print','backup','supply'];
async function chooseCourse(page,kind,number){
 const id=kind==='sewing'?'#week-select':'#patch-week-select';
 const picker=kind==='sewing'?'[data-sewing-panel="choice"]':'[data-patch-panel="choice"]';
 if(!await page.locator(id).isVisible())await page.locator(picker).click();
 const list=page.locator(id);
 await list.selectOption(String(number));
}
async function chooseArticle(page,id){
 const select=page.locator('#culture-article-select');
 if(!await select.isVisible())await page.locator('[data-travel-panel="choice"]').click();
 await select.selectOption(id);
}
async function verifyCourseNumbers(page,kind){
 const id=kind==='sewing'?'#week-select':'#patch-week-select';
 assert.deepEqual(await page.locator(id+' option').evaluateAll(options=>options.map(o=>Number(o.value))),
  Array.from({length:kind==='sewing'?53:52},(_,i)=>i+(kind==='sewing'?0:1)));
}
module.exports={mobilePages,desktopPages,chooseCourse,chooseArticle,verifyCourseNumbers};
