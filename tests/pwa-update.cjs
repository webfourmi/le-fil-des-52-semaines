'use strict';
/* Essai réel de cycle de mise à jour du service worker, exécuté avec Chromium.
   Le script sert deux versions successives du même service worker sur localhost,
   puis vérifie que le rechargement se fait uniquement après acceptation.
*/
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
let revision=1;
async function serve(req,res){
 try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  let relative=decodeURIComponent(pathname).replace(/^\/+/, '') || 'index.html';
  const absolute=path.resolve(root,relative);
  if(!absolute.startsWith(root+path.sep))throw Error('Invalid path');
  let bytes=await fs.readFile(absolute);
  if(relative==='sw.js'){
   let source=bytes.toString('utf8');
   source=source.replace(/fil52-shell-v[\d.]+/,'fil52-shell-v0.6.test.'+revision);
   bytes=Buffer.from(source+'\n// Browser test revision: '+revision+'\n');
  }
  res.writeHead(200,{'Content-Type':mime[path.extname(relative)]||'application/octet-stream','Cache-Control':'no-store'});
  res.end(bytes);
 }catch(_){res.writeHead(404);res.end('Not found');}
}
async function main(){
 const server=http.createServer((req,res)=>{serve(req,res).catch(e=>{console.error(e);res.writeHead(500);res.end()})});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const port=server.address().port,origin='http://127.0.0.1:'+port+'/';
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
  const context=await browser.newContext({viewport:{width:390,height:844}});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    if(!localStorage.getItem('fil52.identity')){
      localStorage.setItem('fil52.identity','m');
      localStorage.setItem('fil52.progress.v1',JSON.stringify({notes:{m:{1:'note conservée'},f:{}}}));
    }
  });
  await page.goto(origin,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await page.evaluate(()=>window.__notReloadedMarker='atelier');
  assert.equal(await page.locator('#pwa-dot').isVisible(),false);
  revision=2;
  await page.evaluate(async()=>{await (await navigator.serviceWorker.ready).update()});
  await page.locator('#pwa-dot').waitFor();
  const dialog=page.locator('#pwa-changelog-overlay');
  assert.equal(await dialog.isVisible(),false);
  await page.locator('.pwa-panel summary').click();
  await page.locator('#pwa-check').click();
  await dialog.waitFor();
  const changelog=JSON.parse(await fs.readFile(path.join(root,'data/changelog.json'),'utf8'));
  const latest=changelog.releases.find(r=>r.version===changelog.current);
  assert.ok((await dialog.innerText()).includes(latest.title));
  await dialog.getByText('Plus tard',{exact:true}).click();
  assert.equal(await page.locator('#pwa-dot').isVisible(),true);
  assert.equal(await page.locator('#pwa-notice').isVisible(),false);
  assert.equal(await page.evaluate(async()=>!!(await navigator.serviceWorker.ready).waiting),true);
  await page.locator('#pwa-check').click();
  await dialog.waitFor({timeout:5000});
  assert.equal(await page.evaluate(()=>window.__notReloadedMarker),'atelier');
  console.log('OK : mise à jour retrouvée après Plus tard avec point rouge');
  await dialog.getByText('Installer la mise à jour',{exact:true}).click();
  await page.waitForFunction(()=>!window.__notReloadedMarker);
  await page.locator('.pwa-panel summary').waitFor();
  assert.equal(await page.locator('#pwa-dot').isVisible(),false);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('fil52.progress.v1')).notes.m[1]),'note conservée');
  assert.equal(await page.evaluate(async()=>!!(await navigator.serviceWorker.ready).waiting),false);
  assert.equal(await dialog.isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log('OK : installation explicite, carnet conservé et aucune seconde fenêtre');
  await context.close();
 }finally{
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
 }
}
main().catch(err=>{console.error('Échec test de mise à jour',err.stack||err);process.exitCode=1});
