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
const torso={chest:100,hips:108,waist:90,length:110,head:57,shoulders:42,armhole:23,start:39,hem:240,ease:16,biceps:34,end:26,sleeve:54};
for(const slug of Object.keys(drafts).filter(k=>k.startsWith('surcot-'))){
 for(const ease of [16,24]){
  const parts=verify(slug,{...torso,ease});
  assert.equal(parts[0].w,108/2+ease/2+3);
  assert.equal(parts.length,slug.includes('sans')?3:5);
  assert(Math.abs(parts[2].points[1][0]*2-(240-108-ease)/2)<.01);
 }
 for(const change of [{start:20},{hem:120},{hem:460}])assert.throws(()=>drafts[slug].solve({...torso,...change}),/godet|ampleur/);
}
const trial=verify('surcot-homme-sans-manches',{...torso,start:32});
assert(Math.abs(trial[2].points[1][1]-Math.sqrt(78**2-29**2))<.001);
console.log('Quatre surcots · deux aisances, manches, emmanchures, godets et goussets OK');
const coif={head:58,neck:38,depth:22,arcade:66,face:59,shoulders:42,crown:38,ears:36,nape:13,chin:35,temples:46,cape:15};
for(const cape of [15,25]){
 const p=verify('chaperon',{...coif,cape});
 assert(Math.abs(p[1].points[1][1]-(cape===15?13.4164:21.4476))<.001);
}
verify('cale',coif);assert.throws(()=>drafts.cale.solve({...coif,crown:27,ears:53}),/Arcades/);
const bonnet=verify('bonnet-sainte-brigitte',{...coif,head:57});
assert(Math.abs(bonnet[0].w-24)<.01&&Math.abs(bonnet[0].h-27)<.01);
const travel={...torso,...coif,slit:25,ease:36};
const guard=verify('gardecorps',travel);assert.equal(guard[3].marks.filter(m=>m.label==='P').length,12);
assert.throws(()=>drafts.gardecorps.solve({...travel,slit:52}),/ouverture/);
assert.equal(Object.keys(drafts).length,12);
console.log('Chaperon, cale, bonnet Sainte-Brigitte et garde-corps · essais géométriques OK');
