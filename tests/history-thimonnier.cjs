'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const index=read('index.html'),sw=read('sw.js'),pwa=read('assets/pwa.js');
const editions=JSON.parse(read('data/editions.json')),changelog=JSON.parse(read('data/changelog.json'));
const context={window:{}};vm.runInNewContext(read('assets/history-thimonnier.js'),context);
const html=context.window.Fil52HistoryThimonnier.render();
assert.equal(editions.appRelease,'1.7.3');assert.equal(changelog.current,'1.7.3');assert.equal(changelog.releases[0].version,'1.7.3');
assert.ok(pwa.includes("APP_BUILD='1.7.3'"));assert.ok(index.includes('./assets/pwa.js?v=1.7.3'));assert.ok(sw.includes('fil52-shell-v1.7.3'));assert.ok(sw.includes('./assets/pwa.js?v=1.7.3'));
assert.ok(editions.approved.history.includes('thimonnier-06'));assert.match(index,/history:Object.freeze\([^\n]*'thimonnier-06'/);
assert.ok(index.includes("id:'history:thimonnier-06'"));assert.ok(index.includes("article.id==='history:thimonnier-06'?Fil52HistoryThimonnier.render()"));
assert.ok(index.includes('src="./assets/history-thimonnier.js"'));assert.ok(sw.includes('./assets/history-thimonnier.js'));
assert.equal([...html.matchAll(/<section class="patents-chapter"/g)].length,9);assert.ok(html.includes('thimonnier-exercice'));assert.ok(html.includes('patents-sources'));assert.ok(!html.includes('Projet en cours'));
const ids=[...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
for(const m of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]),m[1]);
const images=[...html.matchAll(/<img[^>]+src="\.\/([^"]+)"[^>]+alt="([^"]+)"/g)];
assert.equal(images.length,3);for(const [,p,alt] of images){assert.ok(alt.length>10);assert.ok(sw.includes('./'+p));const b=fs.readFileSync(path.join(root,p));assert.equal(b.readUInt16BE(0),0xffd8);assert.ok(b.length>10000);assert.ok(html.includes('href="./'+p+'"'));}
assert.equal((html.match(/CC BY-SA 4\.0/g)||[]).length,3);
for(const m of index.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(!/\bsrc\s*=|type\s*=\s*["'](?:application\/json|application\/ld\+json)/i.test(m[1])&&m[2].trim())new vm.Script(m[2]);}
new vm.Script(sw);new vm.Script(pwa);
console.log('OK : version, cache, article approuvé, navigation, neuf sections, trois JPEG locaux et crédits, syntaxe JavaScript.');
