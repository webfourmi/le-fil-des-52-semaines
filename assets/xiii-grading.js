/* Grading proposal in cm per size step; no personal data stored. */
(function(root){
'use strict';
const increments=Object.freeze({chest:4,waist:4,hips:4,shoulders:1,biceps:1.5,neck:1,wrist:.5,arm:1,thigh:2,mid:2,knee:1.5,below:1.5,calf:1.5,ankle:.5,heel:1,fork:2,armhole:1,end:1,head:1,depth:.5,arcade:1,face:1,crown:.5,ears:.5,nape:.5,chin:.5,temples:1,loop:1});
const parse=v=>/^\d+(?:[.,]\d+)?$/.test(String(v??'').trim())?Number(String(v).trim().replace(',','.')):NaN;
function grade(raw,size){
 if(!['custom','M','L','XL'].includes(size))throw Error('Taille inconnue.');
 const sign=size==='M'?-1:size==='XL'?1:0;
 const result={...raw};
 for(const [key,step] of Object.entries(increments)){
  const value=parse(raw[key]);
  if(sign&&Number.isFinite(value))result[key]=Math.round((value+sign*step)*100)/100;
 }
 return result;
}
const label=size=>size==='custom'?'Sur mesure':size+' · référence L personnelle';
const selector='<label>Taille à calculer<select name="grade"><option value="custom">Sur mesure</option><option value="M">M (depuis L)</option><option value="L">L (référence)</option><option value="XL">XL (depuis L)</option></select></label><p class="small supply-wide">Pour M/L/XL, les mesures saisies ou importées représentent L. Les tours et certaines mesures de forme sont gradés, pas les longueurs finies, les dimensions du pied, l’aisance ou les marges. La fiche reste inchangée. Vérifier chaque taille sur une toile.</p>';
const fabricInputs='<label>Laize utile après lavage (cm)<input name="fabric" inputmode="decimal" value="150"></label><label>Retrait en longueur estimé (%)<input name="shrink" inputmode="decimal" value="5"></label><label>Réserve par tissu (cm)<input name="reserve" inputmode="decimal" value="10"></label>';
function settings(raw){
 const width=parse(raw.fabric),shrink=parse(raw.shrink),reserve=parse(raw.reserve);
 if(!(width>=45&&width<=330))throw Error('Indique une laize utile entre 45 et 330 cm.');
 if(!(shrink>=0&&shrink<=15))throw Error('Indique un retrait entre 0 et 15 %.');
 if(!(reserve>=0&&reserve<=50))throw Error('Indique une réserve entre 0 et 50 cm.');
 return {width,shrink,reserve};
}
const purchase=(length,shrink,reserve)=>Math.ceil((length+reserve)/(1-shrink/100)/5)*5;
function summary(raw,graded,fields){
 const changes=fields.filter(f=>parse(raw[f.key])!==parse(graded[f.key])&&Number.isFinite(parse(graded[f.key])));
 return changes.map(f=>f.label+' : '+parse(graded[f.key]).toLocaleString('fr-FR')+' cm').join(' · ');
}
root.Fil52XiiiGrading={increments,grade,label,selector,fabricInputs,settings,purchase,summary};
if(typeof module!=='undefined')module.exports=root.Fil52XiiiGrading;
})(globalThis);
