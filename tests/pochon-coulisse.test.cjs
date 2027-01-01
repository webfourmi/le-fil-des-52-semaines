const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sandbox={document:{addEventListener(){}}};vm.createContext(sandbox);vm.runInContext(read('assets/lesson-photos.js'),sandbox);
const lp=sandbox.Fil52LessonPhotos, expected=[23759,23760,23761,23763,23768,23769];
const steps=Array.from({length:9},(_,i)=>lp.renderSewingStep6(i));const html=steps.join('');
assert.equal((html.match(/data-lesson-photo=/g)||[]).length,6);
assert.equal((html.match(/width="1152" height="1536"/g)||[]).length,6);
assert.ok(!html.includes('Photo à venir'));assert.ok(!lp.render(6).includes('Photo à venir'));
assert.ok(lp.renderPatchwork(6).includes('Photo à venir'));assert.ok(lp.renderSewingStep4(0).includes('20566'));
for(const id of expected){let p='assets/cours-06/'+id+'.webp',b=fs.readFileSync(path.join(root,p));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.ok(html.includes(p));assert.ok(read('sw.js').includes('./'+p));}
const index=read('index.html'),d=JSON.parse(read('data/editions.json')),c=JSON.parse(read('data/changelog.json'));
assert.match(index,/sewing:Object.freeze\(\[0,1,2,3,4,6\]\)/);assert.ok(d.approved.sewing.includes(6));assert.ok(!d.approved.sewing.includes(5));assert.equal(d.issues[6].steps.length,9);assert.equal(c.current,'1.7.6');assert.equal(d.appRelease,c.current);assert.match(read('assets/pwa.js'),/APP_BUILD='1\.7\.6'/);assert.match(read('sw.js'),/fil52-shell-v1\.7\.6/);for(const p of ['assets/pwa.js','assets/lesson-photos.js']){assert.ok(index.includes(p+'?v=1.7.6'));assert.ok(read('sw.js').includes(p+'?v=1.7.6'))}
assert.ok(index.includes('Fil52LessonPhotos.renderSewingStep6(i)'));assert.ok(index.includes('w===2||w===3||w===4||w===6?'));console.log('PASS : 6 photos, zoom, correspondance étapes, statut éditorial, conservation patchwork et cours précédents, versions et cache.');
