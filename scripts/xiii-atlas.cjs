/* Reproducible technical atlas: intentionally synthetic example size L. */
const fs=require('node:fs');
const eng=require('../assets/medieval-collection');
const grading=require('../assets/xiii-grading');
const example=require('../tests/xiii-fixtures.cjs');
require('../assets/medieval-shirt');
const shirt=global.Fil52MedievalShirt;
const sharp=require('sharp');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const outdir=process.argv[2]||'/tmp/xiii-atlas';
fs.mkdirSync(outdir,{recursive:true});
const metrics=(m,solve,base)=>['M','L','XL'].map(size=>({size,values:grading.grade(base,size),widths:[110,140,150].map(width=>eng.metrics(solve(grading.grade(base,size)),m,{width,shrink:5,reserve:10}).map(g=>g.buy===null?'laize insuffisante':(g.buy/100).toFixed(2).replace('.',',')+' m').join(' + '))}));
const cards=eng.models.map(m=>{
 const base=example(m);return {slug:m.slug,title:m.title,group:m.group,description:m.description,parts:eng.calculate(m,base),base,fields:m.fields,metrics:metrics(m,v=>eng.calculate(m,v),base)};
});
for(const garment of ['shirt','cotte']){
 const base={chest:100,hips:104,shoulders:42,arm:60,biceps:34,wrist:17,neck:38,finishedLength:garment==='shirt'?90:110};
 const calc=v=>shirt.calculate(v,{ease:garment==='shirt'?22:30,margin:1,slit:14,fullness:40},garment);
 const m={slug:garment==='shirt'?'chemise-medievale':'cotte-medievale'};
 const p=calc(base);
 cards.unshift({...m,title:garment==='shirt'?'Chemise médiévale':'Cotte médiévale',group:garment==='shirt'?'Sous-vêtements':'Vêtements',description:'Patron géométrique à goussets'+(garment==='cotte'?' et godets.':'.'),parts:shirt.metricParts(p).map((part,i)=>({...part,shirtPiece:Object.values(p.positions)[i]})),base,fields:Object.keys(base).map(key=>({key,label:({chest:'Poitrine',hips:'Bassin',shoulders:'Carrure',arm:'Bras',biceps:'Biceps',wrist:'Poignet',neck:'Cou',finishedLength:'Longueur finie'})[key]})),metrics:metrics(m,v=>shirt.metricParts(calc(v)),base)});
}
function panel(p){
 const ink=svg=>svg.replace('</svg>','<style>path {vector-effect:non-scaling-stroke;stroke-width:1.35px} path[stroke-dasharray],g[stroke-dasharray] path {stroke-width:.8px;stroke-dasharray:3 2}</style></svg>');
 if(p.shirtPiece){const q=p.shirtPiece;return ink(shirt.diagram(q,-4,-4,q.w+8,q.h+8).replace(/width="[^"]+" height="[^"]+"/,'width="100%" height="100%"'));}
 return ink('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-.5 -.5 '+(p.w+1)+' '+(p.h+1)+'">'+eng.drawing(p)+'</svg>');
}
const palette={lin:'#e7d8b7',ocre:'#bd8351',bleu:'#527b84',brun:'#795740',vert:'#718166',rouge:'#ae6252'};
function person(female,style,x){
 const c=palette, long=female?242:185, coat=style==='hiver'||style==='voyage', work=style==='travail', winter=style==='hiver';
 const outer=style==='quotidienne'?(female?c.rouge:c.bleu):work?c.lin:winter?c.brun:c.vert;
 return `<g transform="translate(${x} 12)" stroke="#4a403a" stroke-width="1.5" stroke-linejoin="round">
 <path d="M56 178 L48 265 59 269 72 185 M84 178 L86 266 97 269 98 180" fill="${c.bleu}"/>
 <path d="M48 263 Q35 269 34 275 H60 L62 266 M86 265 Q100 269 108 275 H85Z" fill="#62463b"/>
 <path d="M57 64 Q38 65 34 91 L19 145 33 151 52 112 L48 161 39 ${long} Q72 ${long+11} 105 ${long} L94 157 93 111 111 151 125 145 109 88 Q104 65 84 64 Z" fill="${c.lin}"/>
 <path d="M55 65 Q70 79 87 65 L103 85 92 116 96 151 113 ${long-4} Q72 ${long+6} 31 ${long-4} L47 150 51 115 41 85 Z" fill="${outer}"/>
 <path d="M49 140 L94 140 95 146 48 146 Z" fill="#634637"/>
 ${work?`<path d="M48 144 Q70 137 95 144 L103 ${long-5} Q73 ${long+1} 40 ${long-5}Z" fill="#eee2c9"/><path d="M48 144L94 144" stroke="#997348"/>`:''}
 ${coat?`<path d="M56 66 Q70 75 84 66 Q105 66 117 86 L136 ${winter?215:186} Q72 ${winter?234:201} 7 ${winter?215:186} L26 86 Q40 67 56 66Z" fill="${outer}"/><path d="M67 77L60 ${winter?222:190}M77 77L85 ${winter?222:190}" fill="none" stroke="#524838"/><circle cx="72" cy="82" r="3" fill="#cfa56b"/>`:''}
 <ellipse cx="70" cy="40" rx="18" ry="24" fill="#e1b695"/>
 <path d="M51 40 Q46 11 70 13 Q94 11 90 40 L84 31 Q66 24 55 38Z" fill="#6c4b35"/>
 ${coat?`<path d="M49 55 Q37 22 58 11 Q88 0 101 26 L102 66 87 79 56 79 41 67Z" fill="${winter?c.brun:c.vert}"/><path d="M57 29 Q72 15 86 31 L86 50 Q72 61 57 49Z" fill="#e1b695"/>`:female?`<path d="M50 30 Q48 8 71 8 Q95 8 95 34 L108 84 Q72 93 39 83 L48 54Z" fill="#f3ead7"/><path d="M57 30 Q70 22 84 30V50 Q71 64 58 51Z" fill="#e1b695"/>`:`<path d="M51 35Q45 13 68 13Q89 12 91 37L82 26 58 28Z" fill="#f0e2c4"/><path d="M89 36L87 64M51 35L57 64" stroke="#aa9577"/>`}
 </g>`;
}
const outfits=[
 ['quotidienne','Tenue quotidienne','Chemise, chausses adaptées, cotte, cale ou bonnet et voile, aumônière. Surcot facultatif.'],
 ['travail','Tenue de travail','Chemise, cotte courte ou relevée, braies et chausses selon la personne, tablier, coiffe ou foulard.'],
 ['voyage','Tenue de voyage','Sous-vêtements, cotte, garde-corps ou cape, chaperon, escarcelle et jarretières.'],
 ['hiver','Tenue d’hiver','Chemise, cotte en laine, surcot selon l’aisance, manteau long et chaperon ; doublure facultative.']
].map(([slug,title,caption])=>({slug,title,caption,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 310"><rect width="340" height="310" rx="12" fill="#f6f1e7"/>${person(false,slug,12)}${person(true,slug,180)}<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#493d32"><text x="82" y="302">Homme</text><text x="250" y="302">Femme</text></g></svg>`}));
const table=c=>'<table><thead><tr><th>Taille</th><th>110 cm</th><th>140 cm</th><th>150 cm</th></tr></thead><tbody>'+c.metrics.map(r=>'<tr><th>'+r.size+'</th>'+r.widths.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const body= '<p><a href="../index.html">← De fil en aiguille</a></p><h1>Costumes du XIIIᵉ siècle</h1><p>Atlas technique · Projet en cours d’écriture · 27 modèles. Illustrations originales schématiques, pas des reproductions de vêtements conservés. Les contours sont calculés sur des exemples fictifs, réduits et non à l’échelle. Le patron réel est calculé dans l’application.</p><h2>Quatre propositions de tenues</h2><div class="outfits">'+outfits.map(o=>'<article><h3>'+o.title+'</h3>'+o.svg+'<p>'+o.caption+'</p></article>').join('')+'</div><h2>Les 27 planches de coupe</h2><p>Métrage illustratif sur une référence L fictive : laize utile après lavage, 5 % de retrait longitudinal et 10 cm de réserve par tissu ; estimation prudente, sans prévision de doublure facultative ni de raccords. Si deux valeurs, extérieur puis doublure.</p><nav>'+cards.map(c=>'<a href="#'+c.slug+'">'+esc(c.title)+'</a>').join(' · ')+'</nav>'+cards.map(c=>'<article class="plate" id="'+c.slug+'"><h2>'+esc(c.title)+'</h2><p>'+esc(c.group)+' · '+esc(c.description)+'</p><div class="pieces">'+c.parts.map(p=>'<figure>'+panel(p)+'<figcaption>'+esc(p.name)+' · × '+p.q+' · '+p.w.toFixed(1)+' × '+p.h.toFixed(1)+' cm</figcaption></figure>').join('')+'</div><p><strong>Référence L fictive :</strong> '+c.fields.map(f=>esc(f.label)+' '+c.base[f.key]).join(' · ')+' (cm, sauf réglages sans unité ou en %).</p>'+table(c)+'</article>').join('');
const html='<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Atlas XIIIᵉ siècle</title><style>body{max-width:980px;margin:auto;padding:16px;background:#fcfaf5;color:#403b33;font:16px/1.5 system-ui}h1,h2,h3{font-family:Georgia,serif;color:#315b50}a{color:#315b50}nav{margin:1rem 0}.outfits,.pieces{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:12px}.outfits{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}article{background:white;border:1px solid #e4dcc7;border-radius:12px;padding:14px;margin:12px 0;scroll-margin-top:12px}figure{margin:0;text-align:center}figure svg{width:100%;height:150px;display:block}figcaption{font-size:.85rem}table{width:100%;border-collapse:collapse;font-size:.88rem;table-layout:fixed}td,th{padding:5px;border:1px solid #c9c4b6;overflow-wrap:anywhere}th{background:#e8ede7}svg{max-width:100%}@media print{body{padding:0}.plate{break-inside:avoid}nav{display:none}}</style><body>'+body+'</body></html>';
fs.writeFileSync('assets/xiii-planches.html',html);
(async()=>{
 for(const card of cards){
  for(const [i,p] of card.parts.entries()){
   const svg=panel(p).replace(/<svg /,'<svg width="280" height="280" ').replace('width="100%" height="100%"','');
   const file=outdir+'/'+card.slug+'-'+i+'.png';
   await sharp(Buffer.from(svg)).resize(320,220,{fit:'contain',background:'#ffffff'}).flatten({background:'#ffffff'}).png({palette:true}).toFile(file);
   p.image=file;
  }
 }
 for(const o of outfits){o.image=outdir+'/'+o.slug+'.png';await sharp(Buffer.from(o.svg)).resize(680,620).png({palette:true}).toFile(o.image);}
 fs.writeFileSync(outdir+'/atlas.json',JSON.stringify({cards,outfits,increments:grading.increments}));
 console.log(cards.length+' planches de coupe, '+outfits.length+' tenues, contours et tableaux générés.');
})().catch(e=>{console.error(e);process.exit(1)});
