'use strict';
const assert = require('node:assert/strict');
require('../assets/medieval-shirt.js');
const { calculate, printable, resolveMeasures } = globalThis.Fil52MedievalShirt;
const fixtures = [
 {chest:72,hips:76,shoulders:32,arm:49,biceps:22,wrist:13,neck:29,finishedLength:85},
 {chest:94,hips:101,shoulders:39,arm:59,biceps:30,wrist:17,neck:36,finishedLength:110},
 {chest:145,hips:151,shoulders:55,arm:74,biceps:47,wrist:24,neck:49,finishedLength:120},
];
let count=0;
for(const garment of ['shirt','cotte']){
 const options={ease:garment==='shirt'?22:30,margin:1,slit:14,fullness:40};
 for(const values of fixtures){
  const person={id:'pilot',values};
  const snapshot=JSON.stringify(person);
  for(const length of ['', '100', '100,5','100.5']){
   const measures=resolveMeasures(person,length);
   const p=calculate(measures,options,garment);
   assert.equal(p.length, (length?Number(length.replace(',','.')):values.finishedLength)*10);
   assert.equal(Object.keys(p.positions).length,garment==='shirt'?4:5);
   for(const format of ['A4','A0']){
    const html=printable(p,format);
    assert(html.includes('Carré test 5 × 5 cm'));
    assert(html.includes(format==='A4'?'size: 210mm 297mm':'size: 841mm 1189mm'));
    assert(!html.includes('NaN'));
    count++;
   }
  }
  assert.equal(JSON.stringify(person),snapshot,'La fiche ne doit pas changer');
 }
 assert.throws(()=>resolveMeasures(null,''),/Sélectionne/);
 for(const length of ['abc','12,4,5','1e2','-2'])assert.throws(()=>resolveMeasures({values:fixtures[1]},length),/Longueur invalide/);
 for(const length of ['0','151','20'])assert.throws(()=>calculate(resolveMeasures({values:fixtures[1]},length),options,garment),/hors plage/);
 assert.throws(()=>calculate(resolveMeasures({values:{...fixtures[1],wrist:undefined}},''),options,garment),/poignet/);
}
console.log(count+' combinaisons de planches HTML A4/A0, mensurations fictives, virgule, erreurs explicites et intégrité des fiches : OK.');
