const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={document:{addEventListener(){}}};vm.createContext(sandbox);vm.runInContext(read('assets/lesson-photos.js'),sandbox);
const lp=sandbox.Fil52LessonPhotos, expected=[23759,23760,23761,23763,23768,23769];
const steps=Array.from({length:9},(_,i)=>lp.renderSewingStep6(i));const html=steps.join('');
assert.equal((html.match(/data-lesson-photo=/g)||[]).length,8);
assert.equal((html.match(/width="1152" height="1536"/g)||[]).length,6);
assert.ok(!html.includes('Photo à venir'));assert.ok(!lp.render(6).includes('Photo à venir'));
assert.ok(lp.renderPatchwork(6).includes('Photo à venir'));assert.ok(lp.renderSewingStep4(0).includes('20566'));
for(const id of expected){let p='assets/cours-06/'+id+'.webp',b=fs.readFileSync(path.join(root,p));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.ok(html.includes(p));assert.ok(read('sw.js').includes('./'+p));}
const index=read('index.html'),d=JSON.parse(read('data/editions.json')),c=JSON.parse(read('data/changelog.json'));
assert.match(index,/sewing:Object.freeze\(\[0,1,2,3,4,6\]\)/);assert.ok(d.approved.sewing.includes(6));assert.ok(!d.approved.sewing.includes(5));assert.equal(d.issues[6].steps.length,9);assert.equal(c.current,'1.7.7');assert.equal(d.appRelease,c.current);assert.match(read('assets/pwa.js'),/APP_BUILD='1\.7\.7'/);assert.match(read('sw.js'),/fil52-shell-v1\.7\.7/);for(const p of ['assets/pwa.js','assets/lesson-photos.js']){assert.ok(index.includes(p+'?v=1.7.7'));assert.ok(read('sw.js').includes(p+'?v=1.7.7'))}
assert.ok(index.includes('Fil52LessonPhotos.renderSewingStep6(i)'));assert.ok(index.includes('w===2||w===3||w===4||w===6?'));assert.ok(steps[4].includes('coudre-les-coulisses.webp'));assert.ok(steps[6].includes('trajet-des-rubans.webp'));
for(const p of ['coudre-les-coulisses','trajet-des-rubans']){const file='assets/cours-06/'+p+'.webp';assert.ok(fs.existsSync(path.join(root,file)));assert.ok(read('sw.js').includes('./'+file));}
assert.match(d.issues[6].steps[2].detail,/5 cm/);assert.match(d.issues[6].steps[4].detail,/2 mm/);assert.match(d.issues[6].steps[7].detail,/deux cordons/);assert.match(d.issues[6].steps[6].detail,/gauche.*droite.*gauche/);assert.match(d.issues[6].steps[7].detail,/droite.*gauche.*droite/);
console.log('PASS : 6 photos, 2 planches, zoom, correspondance étapes, statut éditorial, conservation patchwork et cours précédents, versions et cache.');
