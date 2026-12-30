'use strict';
const assert=require('node:assert/strict');
const engine=require('../assets/medieval-collection.js');
const example=require('./xiii-fixtures.cjs');
assert.equal(engine.models.length,25);
assert.equal(engine.models.filter(m=>m.solve).length,25);
for(const model of engine.models){
 const v=example(model);
 const parts=engine.calculate(model,v);
 assert(parts.every(p=>p.w>0&&p.h>0&&p.q>0&&!p.cut.includes('NaN')));
 for(const format of ['A4','A0']){
  const tiles=engine.plan(parts,format);assert(tiles.length>0);
  assert(engine.printable(model,parts,format).includes('width="5cm" height="5cm"'));
  for(const p of parts){
   const last=tiles.filter(t=>t.p===p).at(-1);assert(last.dx+last.w>=p.w-1e-8&&last.dy+last.h>=p.h-1e-8);
  }
 }
 const first=model.fields[0];assert.throws(()=>engine.calculate(model,{...v,[first.key]:'abc'}));
 assert.throws(()=>engine.calculate(model,{...v,[first.key]:first.max+1}));
 engine.calculate(model,{...v,[first.key]:(Number(v[first.key])+.1).toFixed(1).replace('.',',')});
 if(model.margin){
  for(const p of parts){
   assert(engine.vector(p).includes('width="'+(p.w+1)+'cm"'));
   assert(engine.vector(p).includes(p.cut));
  }
  const lay=engine.layout(parts,150);assert(!lay.error,model.slug);
  assert.equal(lay.copies.length,parts.reduce((s,p)=>s+p.q,0));
  for(const a of lay.copies){
   assert(a.x+a.w<=150+.001&&a.y+a.h<=lay.total+.001);
   for(const b of lay.copies)if(a!==b)assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);
  }
  assert(engine.layout(parts,1).error);
  assert(engine.printable(model,parts,'A4').includes('montage'));
 }
 console.log('OK',model.slug);
}
const cape=engine.models.find(m=>m.slug==='manteau-long');
for(const panels of [2,4])assert.equal(engine.calculate(cape,{neck:40,length:100,panels})[0].q,panels);
assert.throws(()=>engine.calculate(cape,{neck:40,length:100,panels:3}));
assert.throws(()=>engine.calculate(engine.models.find(m=>m.slug==='voile-ovale'),{width:50,height:80}));
console.log('25 modèles, 25 solveurs, placement, A4/A0, entrées invalides : OK.');
