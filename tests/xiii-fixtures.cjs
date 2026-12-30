'use strict';
// Synthetic measurements only. Never store personal measurements in Git.
module.exports=function example(model){
 const v={waist:90,hips:104,thigh:58,fork:72,length:70,mid:53,risePoint:16,knee:41,below:35,kneeLevel:39,calf:38,calfLevel:23,ankle:23,heel:34,stretch:11,foot:26,ballWidth:10,ball:24,heelHeight:7,underfoot:24,
  chest:100,head:58,shoulders:42,armhole:23,start:39,hem:240,biceps:34,end:26,sleeve:54,slit:25,
  neck:38,depth:22,arcade:66,face:59,crown:38,ears:36,nape:13,chin:35,temples:46,loop:61};
 if(model.slug.startsWith('surcot-')||model.slug==='gardecorps')v.length=110;
 if(model.slug==='manteau-long')v.length=100;
 return Object.fromEntries(model.fields.map(f=>[f.key,f.initial!==''?f.initial:v[f.key]??Math.round((f.min+f.max)/2)]));
};
