'use strict';
const assert=require('node:assert/strict');
const grade=require('../assets/xiii-grading');
const eng=require('../assets/medieval-collection');
const example=require('./xiii-fixtures.cjs');
require('../assets/medieval-shirt');
const shirt=global.Fil52MedievalShirt;
let counts=0;
for(const m of eng.models){
 const raw=example(m),before=JSON.stringify(raw);
 for(const size of ['M','L','XL','custom']){
  const graded=grade.grade(raw,size),parts=eng.calculate(m,graded);
  for(const key of Object.keys(raw))assert.equal(graded[key],raw[key]+((size==='M'?-1:size==='XL'?1:0)*(grade.increments[key]||0)));
  for(const width of [110,140,150]){
   const settings={width,shrink:5,reserve:10};
   const groups=eng.metrics(parts,m,settings);
   assert.equal(groups.reduce((sum,g)=>sum+g.parts.reduce((n,p)=>n+p.q,0),0),parts.reduce((sum,p)=>sum+p.q,0));
   for(const g of groups){
    if(g.lay.error){assert.equal(g.buy,null);continue;}
    assert(g.buy>=g.lay.total+10);assert.equal(g.buy%5,0);
    for(const a of g.lay.copies)assert(a.x+a.w<=width+.001);
   }
   counts++;
  }
 }
 assert.equal(JSON.stringify(raw),before);
}
for(const garment of ['shirt','cotte'])for(const size of ['M','L','XL','custom']){
 const m={chest:100,hips:104,shoulders:42,arm:60,biceps:34,wrist:17,neck:38,finishedLength:110};
 const pattern=shirt.calculate(grade.grade(m,size),{ease:garment==='shirt'?22:30,margin:1,slit:14,fullness:40},garment);
 const pieces=shirt.metricParts(pattern);
 for(const width of [110,140,150]){assert(eng.metrics(pieces,{slug:garment},{width,shrink:5,reserve:10})[0].lay.total>0);counts++;}
}
assert.equal(grade.grade({waist:'90,5',foot:26,length:100},'M').waist,86.5);
assert.equal(grade.grade({waist:'bad'},'XL').waist,'bad');
assert.throws(()=>grade.settings({fabric:'',shrink:5,reserve:10}));
assert.throws(()=>grade.settings({fabric:150,shrink:16,reserve:10}));
assert.equal(grade.purchase(100,5,10),120);
console.log(counts+' combinaisons taille/laize (27 modèles) : OK');
