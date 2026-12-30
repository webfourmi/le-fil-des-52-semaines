'use strict';
const assert=require('node:assert/strict');
const drafts=require('../assets/xiii-drafts.js');
const person={waist:90,hips:104,thigh:58,fork:72,length:70,mid:53,risePoint:16,knee:41,below:35,kneeLevel:39,calf:38,calfLevel:23,ankle:23,heel:34,stretch:11,foot:26,ballWidth:10,ball:24,heelHeight:7,underfoot:24};
function verify(slug,v){
 const parts=drafts[slug].solve(v);
 assert(parts.pairs.length>0);
 for(const test of parts.pairs)assert(Math.abs(test.a-test.b)<.035,test.desc);
 for(const p of parts){
  assert(p.q>0&&p.h>0&&p.w>0&&!/NaN|Infinity/.test(p.seam+p.cut),slug);
  assert(p.polygon.every(([x,y])=>x>=0&&y>=0&&x<=p.w+.001&&y<=p.h+.001));
  for(const mark of p.marks)for(const [x,y] of [mark.p,mark.end].filter(Boolean))assert(x>=-.001&&x<=p.w+.001&&y>=-.001&&y<=p.h+.001,slug+mark.label);
 }
 return parts;
}
const b=verify('braies',person);assert.deepEqual(b.map(p=>[p.w,p.h]),[[81,78],[33,97]]);
assert.throws(()=>drafts.braies.solve({...person,length:48}),/fourche/);
for(const key of ['chausses-homme','chausses-femme','chausses-etrier']){
 for(const stretch of [10,11,12.5])verify(key,{...person,stretch});
 assert.throws(()=>drafts[key].solve({...person,calfLevel:40}),/hauteurs/);
 assert.throws(()=>drafts[key].solve({...person,heel:18}),/talon/);
}
console.log('Braies et trois chausses · points de fourche, biais, talons, raccords et erreurs OK');
