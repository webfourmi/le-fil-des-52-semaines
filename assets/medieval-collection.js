/* Collection XIIIe — tracés originaux pour toiles, non essayés physiquement. */
(function(root){
'use strict';
const grading=typeof module!=='undefined'?require('./xiii-grading.js'):root.Fil52XiiiGrading;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=(key,label,min,max,initial='')=>({key,label,min,max,initial});
const field={
 neck:F('neck','Tour de cou',20,80), waist:F('waist','Tour de taille',40,200),
 length:F('length','Longueur finie',10,160), width:F('width','Largeur finie',5,180),
 head:F('head','Tour de tête',40,75), height:F('height','Hauteur finie',5,100),
 calf:F('calf','Tour de mollet à l’emplacement choisi',15,85),
 hips:F('hips','Tour de bassin',50,220), chest:F('chest','Tour de poitrine',50,220),
 depth:F('depth','Profondeur de la tête, du front à la nuque',15,45)
};
const rect=(name,w,h,q=1,m=1)=>({name,w:w+2*m,h:h+2*m,q,cut:'M0 0 H'+(w+2*m)+' V'+(h+2*m)+' H0 Z',seam:'M'+m+' '+m+' H'+(w+m)+' V'+(h+m)+' H'+m+' Z'});
// Curved cut, sampled normal offset for an ellipse is unnecessary here: exact SVG arc.
function ellipse(w,h){return {name:'Voile ovale — bord à rouler',w,h,q:1,cut:'M0 '+h/2+' A'+w/2+' '+h/2+' 0 1 0 '+w+' '+h/2+' A'+w/2+' '+h/2+' 0 1 0 0 '+h/2+' Z',seam:''};}
function cape(v){
 const r=(v.neck+4)/Math.PI, R=r+v.length, n=v.panels, a=Math.PI/n, m=1;
 // Exact seam arcs; cut outline comprises parallel offsets of radial sides and concentric arc offsets.
 const p=(x,y)=>x.toFixed(5)+' '+y.toFixed(5);
 const end=(radius,offset)=>[radius*Math.cos(a)-offset*Math.sin(a),radius*Math.sin(a)+offset*Math.cos(a)];
 // Intersection of a parallel radial cutting edge with the inner/outer cut circle.
 const lo=r-m, hi=R+m, xl=Math.sqrt(lo*lo-m*m), xh=Math.sqrt(hi*hi-m*m);
 const [ex,ey]=end(xh,m),[ix,iy]=end(xl,m);
 const cut='M'+p(xl,-m)+' L'+p(xh,-m)+' A'+hi+' '+hi+' 0 0 1 '+p(ex,ey)+' L'+p(ix,iy)+' A'+lo+' '+lo+' 0 0 0 '+p(xl,-m)+' Z';
 const seam='M'+p(r,0)+' L'+p(R,0)+' A'+R+' '+R+' 0 0 1 '+p(R*Math.cos(a),R*Math.sin(a))+' L'+p(r*Math.cos(a),r*Math.sin(a))+' A'+r+' '+r+' 0 0 0 '+p(r,0)+' Z';
 return [{name:'Secteur de manteau (couper '+n+' fois)',w:hi+2*m,h:hi*Math.sin(a)+2*m,q:n,cut,seam,transform:'translate(1 1)'}];
}
const models=[];
function add(slug,title,group,gender,outfits,description,fields,solve,steps,variant='',source=''){
 models.push({slug,page:'xiii-'+slug,title,shortTitle:title,group,gender,outfits,description,keywords:'xiiie moyen âge '+group,fields,solve,steps,variant,source});
}
const under='Sous-vêtements', clothes='Vêtements', coats='Manteaux', hats='Coiffes', accessories='Accessoires';
const all=['quotidienne','travail','voyage','hiver'];
const regia='https://regia.org/members/docs/2019EveshamWomenKitGuide.pdf';
const pouch='https://trcleiden.nl/trc-needles/individual-textiles-and-textile-types/storage/aumoniere';
const drafts=typeof module!=='undefined'?require('./xiii-drafts.js'):root.Fil52XiiiDrafts;
function pilot(slug,title,group,gender,outfits=all){
 const draft=drafts[slug];
 models.push({slug,page:'xiii-'+slug,title,shortTitle:title,group,gender,outfits,keywords:'xiiie moyen âge '+group,
   variant:'Longueur à choisir selon le travail ou la saison.',...draft});
}
pilot('braies','Braies',under,'homme');
pilot('chausses-homme','Chausses longues à pied fermé',under,'homme');
pilot('chausses-etrier','Chausses longues à étrier',under,'homme');
pilot('chausses-femme','Chausses courtes',under,'femme');
for(const [slug,title,gender] of [['surcot-homme-sans-manches','Surcot homme sans manches','homme'],['surcot-homme-manches','Surcot homme à manches au coude','homme'],['surcot-femme-manches','Surcot femme à manches longues','femme'],['surcot-femme-sans-manches','Surcot femme sans manches vers 1300','femme']]){
 pilot(slug,title,clothes,gender,['quotidienne','voyage','hiver']);
}
for(const [slug,title,variant,belt] of [['tablier-rentre','Tablier rentré sous la ceinture','Rectangle replié à la taille',false],['tablier-domestique','Tablier domestique','Ceinture rapportée',true],['tablier-artisan','Tablier d’artisan','Version courte',true]]){
 add(slug,title,clothes,'tous',['travail','quotidienne'],'Tablier rectangulaire en toile de lin.',[F('width','Largeur finie du tablier',35,140,75),F('length','Hauteur totale finie',25,120,65),...(belt?[field.waist]:[F('fold','Hauteur à rentrer sous la ceinture',5,30,15)])],v=>[rect('Tablier',v.width,v.length+(belt?0:v.fold)),...(belt?[rect('Ceinture à nouer',v.waist+60,4)]:[])],['Couper le rectangle dans le droit-fil.','Faire un ourlet de 1 cm sur les côtés et le bas.',''+(belt?'Plier la ceinture, la centrer sur le bord supérieur et la coudre. Nouer sans serrer.':'Ourler le haut et rentrer la réserve sous une ceinture séparée.')],variant);
}
for(const [slug,title,min,max] of [['manteau-court','Manteau court',35,85],['manteau-long','Manteau long',70,145]]){
 add(slug,title,coats,'tous',['voyage','hiver'],'Cape semi-circulaire en laine, construction géométrique originale.',[field.neck,F('length','Longueur depuis l’encolure',min,max),F('panels','Nombre de secteurs (2 ou 4)',2,4,4)],v=>{if(![2,4].includes(v.panels))throw Error('Choisis 2 ou 4 secteurs.');return cape(v);},['Couper les secteurs dans le lainage, les rapprocher par les rayons.','Assembler les coutures radiales à 1 cm, ouvrir les coutures.','Essayer l’encolure sur la cotte et ajuster la fermeture.','Laisser pendre avant de régulariser et ourler le bas.'],'Deux ou quatre secteurs, doublure facultative.',regia);
}
pilot('gardecorps','Garde-corps à manches plissées',coats,'tous',['voyage','hiver']);
pilot('chaperon','Chaperon',hats,'tous');
pilot('cale','Cale masculine',hats,'homme');
pilot('bonnet-sainte-brigitte','Bonnet de type Sainte-Brigitte',hats,'femme');
add('voile-rectangle','Voile rectangulaire',hats,'femme',all,'Rectangle de lin léger, à draper.',[F('width','Largeur finie',40,150,100),F('height','Hauteur finie',30,100,60)],v=>[rect('Voile',v.width,v.height)],['Couper dans le droit-fil.','Faire un ourlet roulé ou double de 1 cm au total.','Draper sur la coiffe et fixer hors du visage.'],'80 × 50, 100 × 60 ou 120 × 70 cm.');
add('voile-ovale','Voile ovale',hats,'femme',all,'Ellipse à bord roulé ; dimensions de coupe, marge intégrée au bord.',[F('width','Grand axe de coupe',40,150,100),F('height','Petit axe de coupe',30,100,60)],v=>{if(v.height>v.width)throw Error('Le petit axe doit être inférieur ou égal au grand axe.');return [ellipse(v.width,v.height)];},['Tracer et découper l’ellipse.','Rouler un bord étroit (environ 0,5 cm) progressivement.','Essayer le drapé et la fixation.'],'Ellipse de longueur personnalisable.');
add('guimpe','Guimpe',hats,'femme',all,'Prototype rectangulaire à draper autour du menton et du cou.',[field.head,F('height','Hauteur couvrante souhaitée',15,50,28)],v=>[rect('Guimpe',v.head+7,v.height)],['Ourler le rectangle de lin fin.','Former le drapé sous le menton sans comprimer le cou.','Fixer sur une coiffe et vérifier la mobilité.'],'Drapé ajusté sur la personne.');
add('barbette','Barbette',hats,'femme',all,'Bande de lin à ajuster sous le menton.',[F('loop','Mesure du trajet sous le menton jusqu’au sommet de la tête',40,100),F('width','Largeur finie',3,10,6)],v=>[rect('Bande',v.loop+7,v.width)],['Ourler les bords.','Positionner sous le menton et sur la tête, ajuster la fermeture.','Garder la mâchoire et le cou libres.'],'Largeur variable.');
add('foulard','Foulard',hats,'tous',['travail','quotidienne'],'Carré de lin à nouer.',[F('width','Côté fini',35,100,65)],v=>[rect('Carré',v.width,v.width)],['Couper le carré dans le droit-fil.','Faire les quatre ourlets.','Plier en triangle et nouer selon l’usage.'],'Carré ou triangle obtenu par pliage.');
add('aumoniere','Aumônière',accessories,'tous',all,'Pochette textile doublée à cordon.',[F('width','Largeur finie',8,30,18),F('height','Hauteur finie',10,40,23)],v=>[rect('Extérieur',v.width,v.height+2,2),rect('Doublure',v.width,v.height+2,2)],['Assembler extérieur et doublure séparément sur trois côtés en laissant une ouverture de retournement.','Assembler les bords supérieurs endroit contre endroit, retourner et fermer.','Piquer une coulisse à 2 cm du bord et insérer un cordon par une ouverture de couture prévue.'],'Broderie facultative.',pouch);
add('escarcelle','Escarcelle textile à rabat',accessories,'tous',all,'Pochette de ceinture ; reconstruction textile, non copie d’un objet conservé.',[F('width','Largeur finie',8,30,15),F('height','Hauteur finie',8,30,16)],v=>[rect('Devant',v.width,v.height,2),rect('Dos et rabat',v.width,v.height+v.height/2,2),rect('Passant',4,8,2)],['Doubler devant et dos séparément, retourner.','Fixer le passant au dos avant assemblage.','Assembler les côtés et le bas, rabattre le dessus et poser un lien.'],'Rabat et passant à adapter.', 'https://cadw.gov.wales/sites/default/files/2019-05/Shoesandbags.pdf');
add('jarretieres','Jarretières',accessories,'tous',all,'Deux liens textiles maintenant les chausses.',[field.calf,F('width','Largeur finie',1,5,3)],v=>[rect('Lien',v.calf+35,v.width,2)],['Couper les deux bandes en droit-fil.','Ourler les bords ou replier et piquer.','Nouer avec une aisance confortable sans entraver la circulation.'],'Lin ou laine tissée.');
const groups=[under,clothes,coats,hats,accessories];
function calculate(model, raw){
 if(!model.solve)throw Error('Courbes encore à valider : pas de patron de coupe.');
 const v={};for(const f of model.fields){const s=String(raw[f.key]??'').trim();if(!/^\d+(?:[.,]\d+)?$/.test(s))throw Error(f.label+' : saisis une mesure en cm.');const n=Number(s.replace(',','.'));if(n<f.min||n>f.max)throw Error(f.label+' : valeur attendue entre '+f.min+' et '+f.max+'.');v[f.key]=n;}
 const parts=model.solve(v);
 if(!parts.length||parts.some(p=>!(p.w>0&&p.h>0&&Number.isFinite(p.w+p.h)&&p.q>0)))throw Error('Tracé impossible.');
 return parts;
}
const fmt=n=>Number(n.toFixed(2)).toLocaleString('fr-FR');
const grain=p=>p.grain==='bias'?'Axe à 45° des lisières':'Axe parallèle aux lisières';
function drawing(p){
 const ink='#155954';
 const marks=(p.marks||[]).map(({label,p:[x,y],end})=>{
  const right=x>p.w/2;
  const line=end?'<path d="M'+x+' '+y+' L'+end.join(' ')+'" stroke="'+ink+'" stroke-dasharray=".3 .23" stroke-width=".045"/>':'';
  return line+'<circle cx="'+x+'" cy="'+y+'" r=".11" fill="'+ink+'"/><text x="'+(x+(right?-.25:.25))+'" y="'+(y<1?y+.62:y-.22)+'" text-anchor="'+(right?'end':'start')+'" font-family="sans-serif" font-size=".42" fill="'+ink+'">'+esc(label)+'</text>';
 }).join('');
 const x=p.w/2,y=p.h*.6,l=Math.min(p.h*.12,5);
 const arrow=p.grain&&p.w>=3&&p.h>=6?'<g transform="translate('+x+' '+y+')" stroke="'+ink+'" fill="none" stroke-width=".055"><path d="M0 '+(-l)+' V'+l+' M-.22 '+(-l+.45)+' L0 '+(-l)+' l.22 .45 M-.22 '+(l-.45)+' L0 '+l+' l.22 -.45"/></g>':'';
 return '<g transform="'+(p.transform||'')+'"><path d="'+p.cut+'" fill="none" stroke="#222" stroke-width=".06"/>'+(p.seam&&p.seam!==p.cut?'<path d="'+p.seam+'" fill="none" stroke="#555" stroke-dasharray=".35 .25" stroke-width=".045"/>':'')+marks+arrow+'</g>';
}
function vector(p){
 const w=p.w+1,h=p.h+1;
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'cm" height="'+h+'cm" viewBox="-.5 -.5 '+w+' '+h+'"><title>'+esc(p.name)+' · × '+p.q+' · '+grain(p)+'</title>'+drawing(p)+'</svg>';
}
// Axis-aligned envelopes after rotation. All copies are counted, on one layer.
function layout(parts,width){
 const copies=parts.flatMap((p,i)=>Array.from({length:p.q},(_,j)=>{
  const rotate=p.grain==='bias',mirror=j%2;
  const points=(p.polygon||[[0,0],[p.w,0],[p.w,p.h],[0,p.h]]).map(([a,b])=>{
   const x=mirror?p.w-a:a;
   return rotate?[(x-b)*Math.SQRT1_2,(x+b)*Math.SQRT1_2]:[x,b];
  });
  const xs=points.map(a=>a[0]),ys=points.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys);
  return {i,w:Math.max(...xs)-x0,h:Math.max(...ys)-y0,points:points.map(([x,y])=>[x-x0,y-y0])};
 })).sort((a,b)=>b.h-a.h);
 const rows=[];
 for(const a of copies){
  if(a.w>width+.0001)return {error:'La pièce '+parts[a.i].name+' exige au moins '+Math.ceil(a.w)+' cm de laize utile dans ce sens. Vérifie le placement avant achat.'};
  let row=rows.find(r=>r.next+a.w<=width);
  if(!row){row={next:0,y:rows.length?rows.at(-1).y+rows.at(-1).h+1:0,h:a.h};rows.push(row);}
  a.x=row.next;a.y=row.y;row.next+=a.w+1;
 }
 return {width,copies,total:Math.ceil(rows.at(-1).y+rows.at(-1).h)};
}
function materialGroups(parts,model){
 if(model.slug==='aumoniere')return [{name:'Extérieur',parts:parts.filter(p=>p.name==='Extérieur')},{name:'Doublure',parts:parts.filter(p=>p.name==='Doublure')}];
 if(model.slug==='escarcelle')return [{name:'Extérieur',parts:parts.map(p=>({...p,q:p.q/2}))},{name:'Doublure',parts:parts.map(p=>({...p,q:p.q/2}))}];
 return [{name:'Tissu principal (bandes comprises)',parts}];
}
function metrics(parts,model,settings){
 return materialGroups(parts,model).map(g=>{
  const lay=layout(g.parts,settings.width);
  return {...g,lay,buy:lay.error?null:grading.purchase(lay.total,settings.shrink,settings.reserve)};
 });
}
function metrage(parts,model,settings){
 return '<h3>Métrage estimatif</h3><p>Laize utile '+fmt(settings.width)+' cm · retrait en longueur '+fmt(settings.shrink)+' % · réserve '+fmt(settings.reserve)+' cm par tissu. Valeurs modifiables ; achat arrondi aux 5 cm supérieurs.</p>'+metrics(parts,model,settings).map(g=>'<h4>'+esc(g.name)+(g.buy===null?'':' · Prévoir '+fmt(g.buy/100)+' m à l’achat')+'</h4><p>'+g.parts.map((p,i)=>(i+1)+' · '+esc(p.name)+' × '+p.q).join(' ; ')+'</p>'+placement(g.parts,settings.width)).join('')+'<p>Estimation par enveloppes, sans optimisation des chutes. Doublure facultative, garnitures, cordons, raccords de motif et essais particuliers à prévoir séparément. Si les tissus ont des laizes différentes, recalculer pour chacun.</p>';
}
function placement(parts,width){
 const lay=layout(parts,width);
 if(lay.error)return '<p class="notice">'+esc(lay.error)+'</p>';
 const diagram=lay.copies.map(a=>'<g transform="translate('+a.x+' '+a.y+')"><polygon points="'+a.points.map(pt=>pt.join(',')).join(' ')+'" fill="#dbe9e2" stroke="#38716b" stroke-width=".35"/><text x="'+a.w/2+'" y="'+a.h*.57+'" text-anchor="middle" font-family="sans-serif" font-size="'+Math.min(5,a.w*.7,a.h*.65)+'">'+(a.i+1)+'</text></g>').join('');
 return '<h4>Placement indicatif · '+fmt(lay.total/100)+' m sur '+fmt(width)+' cm</h4><p>Une épaisseur, lisières verticales. Les numéros suivent l’ordre des pièces de ce tissu. Ce plan regroupe toutes les pièces de toile. Séparer les bandes si elles sont en lin sur un ouvrage en laine. Longueur nette avant réserve et retrait. Les rectangles englobants peuvent laisser des chutes.</p><svg role="img" aria-label="Placement sur la laize" style="width:100%;height:265px" viewBox="-1 -1 '+(width+2)+' '+(lay.total+2)+'"><rect width="'+width+'" height="'+lay.total+'" fill="#fdfbf4" stroke="#444" stroke-width=".45"/>'+diagram+'</svg>';
}
function plan(parts,format){
 const [w,h]=format==='A0'?[81,114]:[18,25];
 // Keep the outside edges inside the image. One centimetre is shared between consecutive tiles.
 return parts.flatMap((p,i)=>{
  const nx=Math.max(1,Math.ceil((p.w+.5-1)/(w-1))),ny=Math.max(1,Math.ceil((p.h+.5-1)/(h-1)));
  return Array.from({length:nx*ny},(_,n)=>({p,i,x:n%nx,y:Math.floor(n/nx),nx,ny,w,h,
   dx:(n%nx)*(w-1)-.25,dy:Math.floor(n/nx)*(h-1)-.25}));
 });
}
function frame(t){
 const cross=(x,y)=>'<path d="M'+(x-.18)+' '+y+'h.36 M'+x+' '+(y-.18)+'v.36"/>';
 return '<g fill="none" stroke="#888" stroke-width=".025"><rect x=".02" y=".02" width="'+(t.w-.04)+'" height="'+(t.h-.04)+'"/>'+
  [.5,t.w-.5].flatMap(x=>[.5,t.h-.5].map(y=>cross(x,y))).join('')+'</g>';
}
const measureList=parts=>parts.map(p=>'<li>'+esc(p.name)+' · '+p.q+' × ('+fmt(p.w)+' × '+fmt(p.h)+' cm)'+(p.grain?' · '+grain(p):'')+'</li>').join('');
function notes(parts){
 return (parts.notes||[]).map(n=>'<p>'+esc(n)+'</p>').join('')+
 (parts.pairs?'<h4>Raccords sur la ligne de couture</h4><ul>'+parts.pairs.map(t=>'<li>'+esc(t.desc)+' · '+fmt(t.a)+' cm</li>').join('')+'</ul>':'');
}
function printable(model,parts,format,options){
 const pages=plan(parts,format),size=format==='A0'?'841mm 1189mm':'210mm 297mm';
 const title=esc(model.title);
 const cover='<section><button onclick="window.print()">Imprimer / Enregistrer le PDF</button><h1>'+title+' · '+format+'</h1><p>Projet en cours d’écriture · toile à essayer. Taille réelle 100 %. Désactiver l’ajustement, les en-têtes et les pieds de page.</p><svg width="5cm" height="5cm" viewBox="0 0 5 5"><rect x=".025" y=".025" width="4.95" height="4.95" stroke="black" stroke-width=".05" fill="none"/></svg><p>Contrôler le carré extérieur de 5 × 5 cm. Aligner les croix des cadres voisins en superposant 1 cm. Trait plein noir pour la coupe, pointillés pour la couture, vert pour les repères et axes. Reporter les repères sans les couper.</p><p>'+esc(model.margin||'Marges comprises selon la fiche.')+'</p><ol>'+measureList(parts)+'</ol><p>Dimensions hors tout. Un exemplaire papier de chaque pièce. Couper en miroir les paires.</p>'+notes(parts)+'</section>';
 const how=model.margin?'<section><h1>'+title+' · montage</h1><p>'+esc(model.supplies)+'</p><ol>'+model.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><p>'+esc(model.variant)+'</p><p>Faire une toile et contrôler les raccords sur la personne avant le tissu définitif.</p></section>':'';
 const extra=options?'<section><h1>'+title+' · taille et métrage</h1><p>'+esc(options.label)+'</p><p>'+esc(options.changes||'Mesures non modifiées.')+'</p>'+metrage(parts,model,options.settings).replaceAll('height:265px','height:180px')+'</section>':'';
 const tiles=pages.map((t,i)=>'<section><div class="bar">'+title+' · '+(i+1)+'/'+pages.length+' · '+esc(t.p.name)+' · couper × '+t.p.q+'</div>'+
 '<svg xmlns="http://www.w3.org/2000/svg" width="'+t.w+'cm" height="'+t.h+'cm" viewBox="0 0 '+t.w+' '+t.h+'">'+frame(t)+'<g transform="translate('+(-t.dx)+' '+(-t.dy)+')">'+drawing(t.p)+'</g></svg><div class="bar">Colonne '+(t.x+1)+'/'+t.nx+' · ligne '+(t.y+1)+'/'+t.ny+' · '+(t.p.grain?grain(t.p)+' · ':'')+'recouvrement 1 cm</div></section>').join('');
 return '<!doctype html><html lang="fr"><meta charset="utf-8"><title>'+title+' — '+format+'</title><style>@page{size:'+size+';margin:9mm}body{margin:0;font:10pt/1.35 Arial,sans-serif;color:#222}section{break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}svg{display:block;max-width:none;overflow:hidden}h1{font-size:15pt}p,li,h4{margin:1.6mm 0}ul,ol{margin:2mm 0}button{padding:10px}.bar{height:6mm;line-height:6mm;font-size:8pt;white-space:nowrap}@media print{button{display:none}}</style><body>'+cover+how+extra+tiles+'</body></html>';
}
function detail(model){
 const material=model.supplies||(model.group===coats?'Lainage, fil assorti, fermeture, éventuelle doublure.':'Lin ou toile adaptée au modèle, fil, ciseaux, mètre et toile d’essai.');
 return '<button class="secondary" data-page="historicalCollection">← Collection XIIIᵉ siècle</button><h1>'+esc(model.title)+'</h1><p class="eyebrow">Projet en cours d’écriture · Toile à essayer</p><p>'+esc(model.description)+'</p><p><a href="./assets/xiii-planches.html#'+model.slug+'">Voir la planche illustrée</a></p>'+
 '<div id="xiii-calculator"></div><section class="card section"><h2>Fournitures</h2><p>'+esc(material)+'</p><h2>Réalisation</h2><ol>'+model.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><h2>Variante</h2><p>'+esc(model.variant)+'</p>'+
 (model.history?'<h2>À savoir</h2><p>'+esc(model.history)+'</p>':'')+(model.source?'<p><a href="'+esc(model.source)+'" target="_blank" rel="noopener">Voir la source comparative ↗</a></p>':'')+'<p><b>Photos à prendre</b> · '+esc(model.photos||'Mesure, pièces découpées, assemblage, essayage et vêtement terminé.')+'</p></section>';
}
const imports=['chest','waist','hips','shoulders','neck','rise','thigh','knee','calf','ankle','biceps'];
function input(f){
 return '<label>'+esc(f.label)+'<input inputmode="decimal" type="text" name="'+f.key+'" value="'+esc(f.initial)+'" autocomplete="off" placeholder="'+f.min+' à '+f.max+'"></label>';
}
async function mount(container,profile,model){
 if(!container)return;
 container.innerHTML='<section class="card section"><h2>Calculer le patron</h2><p>Mesures en cm, sans marges. Choisis une fiche ou saisis tes mesures. Les modifications restent sur cet écran.'+(model.slug.startsWith('surcot-')||model.slug==='gardecorps'?' Vérifie les tours importés sur la cotte. Mesure la manche depuis la couture déportée si le modèle en comporte.':'')+'</p><form id="xiii-form"><label>Fiche de mensurations (facultative)<select id="xiii-person" class="selection"><option value="">Saisie manuelle</option></select></label>'+grading.selector+'<div class="grid2">'+model.fields.map(input).join('')+grading.fabricInputs+'</div><button class="primary" type="submit">Calculer le patron</button></form><div id="xiii-output" aria-live="polite"></div></section>';
 const form=container.querySelector('form'),output=container.querySelector('#xiii-output'),select=container.querySelector('select');
 const clear=()=>output.replaceChildren();
 form.addEventListener('input',clear);
 form.addEventListener('submit',e=>{
  e.preventDefault();clear();
  try{
   const raw=Object.fromEntries(new FormData(form));
   calculate(model,raw); // validate reference L, including geometry
   const graded=grading.grade(raw,raw.grade),parts=calculate(model,graded),settings=grading.settings(raw);
   const options={settings,label:grading.label(raw.grade),changes:grading.summary(raw,graded,model.fields)};
   const cards=parts.map((p,i)=>'<div class="card"><b>'+(i+1)+' · '+esc(p.name)+'</b><p>Couper × '+p.q+' · '+fmt(p.w)+' × '+fmt(p.h)+' cm'+(p.grain?' · '+grain(p):'')+'</p><svg role="img" aria-label="'+esc(p.name)+'" viewBox="-.5 -.5 '+(p.w+1)+' '+(p.h+1)+'" style="height:190px;width:100%">'+drawing(p)+'</svg>'+(model.margin?'<a class="secondary course-pattern-link" download="'+model.slug+'-'+(i+1)+'.svg" href="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(vector(p))+'">SVG à taille réelle</a>':'')+'</div>').join('');
   output.innerHTML='<h3>Patron de toile</h3><p>'+esc(options.label)+' · '+esc(options.changes||'Mesures non modifiées.')+'</p><p>'+esc(model.margin||'Marges comprises selon le tracé. Vérifier le placement sur le tissu.')+'</p><div class="actions">'+['A4','A0'].map(f=>'<button type="button" class="secondary" data-format="'+f+'">Imprimer / PDF '+f+' · '+plan(parts,f).length+' planches</button>').join('')+'</div>'+notes(parts)+'<div class="grid2">'+cards+'</div>'+metrage(parts,model,settings);
   output.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    const url=URL.createObjectURL(new Blob([printable(model,parts,button.dataset.format,options)],{type:'text/html'}));
    window.open(url,'_blank','noopener');
    setTimeout(()=>URL.revokeObjectURL(url),120000);
   });
  }catch(err){output.textContent=err.message;}
 });
 let people=[];
 select.addEventListener('change',()=>{
  clear();const p=select.value===''?null:people[Number(select.value)];
  for(const f of model.fields){
   const n=imports.includes(f.key)?p?.values?.[f.key]:undefined;
   form.elements.namedItem(f.key).value=Number.isFinite(n)?String(n):String(f.initial);
  }
 });
 try{people=await root.Fil52Measurements.list(profile);}
 catch{select.insertAdjacentHTML('afterend','<p>Fiches indisponibles, utilise la saisie manuelle.</p>');}
 if(!container.isConnected)return;
 people.forEach((p,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=p.name||'Fiche '+(i+1);select.append(opt);});
}
root.Fil52MedievalCollection={models,groups,calculate,plan,printable,detail,mount,layout,drawing,vector,metrics,metrage};
if(typeof module!=='undefined')module.exports=root.Fil52MedievalCollection;
})(typeof window!=='undefined'?window:globalThis);
