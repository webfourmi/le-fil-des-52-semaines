'use strict';
const assert=require('node:assert/strict');
const engine=require('../assets/medieval-collection.js');
const values={neck:40,waist:85,length:80,width:65,height:30,head:57,calf:38,hips:100,chest:95,depth:30,fold:15,panels:4,loop:61};
assert.equal(engine.models.length,25);
assert.equal(engine.models.filter(m=>m.solve).length,13);
for(const model of engine.models){
 if(!model.solve){assert.throws(()=>engine.calculate(model,values),/Courbes/);continue;}
 const v=Object.fromEntries(model.fields.map(f=>[f.key,Math.max(f.min,Math.min(f.max,values[f.key]??f.initial??f.min))]));
 if(model.slug==='voile-ovale')v.height=Math.min(v.height,v.width);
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
 engine.calculate(model,{...v,[first.key]:String(v[first.key]).replace('.',',')});
 console.log('OK',model.slug);
}
const cape=engine.models.find(m=>m.slug==='manteau-long');
for(const panels of [2,4])assert.equal(engine.calculate(cape,{neck:40,length:100,panels})[0].q,panels);
assert.throws(()=>engine.calculate(cape,{neck:40,length:100,panels:3}));
assert.throws(()=>engine.calculate(engine.models.find(m=>m.slug==='voile-ovale'),{width:50,height:80}));
console.log('25 modèles, 13 solveurs, 12 études, A4/A0, entrées invalides : OK.');
