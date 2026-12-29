/* Collection XIIIe — tracés originaux pour toiles, non essayés physiquement. */
(function(root){
'use strict';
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
add('braies','Braies',under,'homme',all,'Étude du pantalon de dessous ample et de son entrejambe.',[field.waist,field.hips,F('thigh','Tour de cuisse',30,120),F('rise','Hauteur de fourche mesurée assis',15,70),field.length],null,['Mesurer la taille, le bassin, la cuisse et la fourche.','Tracer une toile de chaque jambe et éprouver le gousset en position assise.','Contrôler l’aisance de l’entrejambe avant de définir le contour de coupe.'],'Courtes ou longues.');
add('chausses-homme','Chausses longues à pied fermé',under,'homme',all,'Étude du biais et du chaussant du pied.',[F('thigh','Tour de cuisse',30,120),field.calf,F('ankle','Tour de cheville',15,50),field.length],null,['Relever les tours à plusieurs hauteurs.','Tracer le pied en charge et contrôler le passage du talon.','Éprouver le biais du lainage puis raccorder jambe et pied sur toile.'],'Pied fermé.');
add('chausses-etrier','Chausses longues à étrier',under,'homme',all,'Prototype à étrier sous le pied, à ajuster sur la jambe. ',[F('thigh','Tour de cuisse',30,120),F('knee','Tour de genou',20,90),field.calf,F('ankle','Tour de cheville',15,50),F('length','Longueur cuisse-cheville',35,110),F('underfoot','Longueur de l’étrier sous le pied',12,45)],null,['Mesurer la jambe et le passage du talon.','Éprouver la ligne de genou et de mollet en biais sur toile.','Reporter le contour ajusté et fixer l’étrier sans tension.'],'Étrier en lainage.');
add('chausses-femme','Chausses courtes',under,'femme',all,'Étude des chausses sous la cotte, maintenues par jarretières.',[field.calf,F('ankle','Tour de cheville',15,50),field.length],null,['Relever la forme de la jambe et du pied.','Essayer une toile de biais, vérifier le passage talon.','Ajuster la jarretière séparément.'],'Pied fermé ou étrier.');
for(const [slug,title,gender,variant] of [['surcot-homme-sans-manches','Surcot homme sans manches','homme','Sans manches'],['surcot-homme-manches','Surcot homme à manches courtes','homme','Manches au coude'],['surcot-femme-manches','Surcot femme à manches','femme','Manches longues'],['surcot-femme-sans-manches','Surcot femme sans manches','femme','Style fin XIIIe / vers 1300']]){
 add(slug,title,clothes,gender,['quotidienne','voyage','hiver'],'Étude du vêtement porté sur la cotte.',[field.chest,field.waist,field.hips,field.length,F('shoulders','Carrure',25,70)],null,['Prendre les mesures au-dessus de la cotte.','Vérifier sur toile les emmanchures, l’encolure et l’aisance.','Apparier les côtés et les godets avant de tracer la coupe définitive.'],variant);
}
for(const [slug,title,variant,belt] of [['tablier-rentre','Tablier rentré sous la ceinture','Rectangle replié à la taille',false],['tablier-domestique','Tablier domestique','Ceinture rapportée',true],['tablier-artisan','Tablier d’artisan','Version courte',true]]){
 add(slug,title,clothes,'tous',['travail','quotidienne'],'Tablier rectangulaire en toile de lin.',[F('width','Largeur finie du tablier',35,140,75),F('length','Hauteur totale finie',25,120,65),...(belt?[field.waist]:[F('fold','Hauteur à rentrer sous la ceinture',5,30,15)])],v=>[rect('Tablier',v.width,v.length+(belt?0:v.fold)),...(belt?[rect('Ceinture à nouer',v.waist+60,4)]:[])],['Couper le rectangle dans le droit-fil.','Faire un ourlet de 1 cm sur les côtés et le bas.',''+(belt?'Plier la ceinture, la centrer sur le bord supérieur et la coudre. Nouer sans serrer.':'Ourler le haut et rentrer la réserve sous une ceinture séparée.')],variant);
}
for(const [slug,title,min,max] of [['manteau-court','Manteau court',35,85],['manteau-long','Manteau long',70,145]]){
 add(slug,title,coats,'tous',['voyage','hiver'],'Cape semi-circulaire en laine, construction géométrique originale.',[field.neck,F('length','Longueur depuis l’encolure',min,max),F('panels','Nombre de secteurs (2 ou 4)',2,4,4)],v=>{if(![2,4].includes(v.panels))throw Error('Choisis 2 ou 4 secteurs.');return cape(v);},['Couper les secteurs dans le lainage, les rapprocher par les rayons.','Assembler les coutures radiales à 1 cm, ouvrir les coutures.','Essayer l’encolure sur la cotte et ajuster la fermeture.','Laisser pendre avant de régulariser et ourler le bas.'],'Deux ou quatre secteurs, doublure facultative.',regia);
}
add('gardecorps','Gardecorps',coats,'tous',['voyage','hiver'],'Étude d’un vêtement de dessus à manches, attribution et coupe à préciser.',[field.chest,field.length],null,['Préciser l’époque et le milieu social.','Étudier les sources iconographiques et la construction des manches.','Ne pas couper le tissu définitif avant une toile complète.'],'Longueur et manches à documenter.');
add('chaperon','Chaperon',hats,'tous',['voyage','hiver'],'Étude de la capuche et de la pèlerine.',[field.head,field.depth,field.neck],null,['Tracer la capuche en fonction du profil réel de la tête.','Contrôler l’ouverture du visage et l’encolure.','Apparier les godets de la pèlerine et essayer avec la cotte.'],'Pèlerine courte ou longue.');
add('cale','Cale masculine',hats,'homme',all,'Étude de la coiffe de lin ajustée.',[field.head,field.depth],null,['Relever le profil de la tête et la ligne de la nuque.','Essayer la courbe de la calotte en toile souple.','Ajuster les liens sous le menton sans compression.'],'Deux ou trois pièces à étudier.');
add('bonnet-sainte-brigitte','Bonnet de Sainte-Brigitte',hats,'femme',all,'Étude d’une coiffe ajustée à deux parties et bande.',[field.head,field.depth],null,['Tracer les deux côtés, essayer la toile et repérer la fente.','Contrôler les fronces et l’ajustement à la nuque.','Adapter la longueur de la bande au mode de nouage.'],'Simple ou décoré.');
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
const fmt=n=>Number(n.toFixed(1)).toLocaleString('fr-FR');
function drawing(p){return '<g transform="'+(p.transform||'')+'"><path d="'+p.cut+'" fill="none" stroke="#222" stroke-width=".08"/>'+(p.seam?'<path d="'+p.seam+'" fill="none" stroke="#555" stroke-dasharray=".35 .25" stroke-width=".06"/>':'')+'</g>';}
function plan(parts,format){
 const [w,h]=format==='A0'?[82,116]:[18,25];const overlap=1;
 return parts.flatMap((p,i)=>{const nx=Math.max(1,Math.ceil((p.w-overlap)/(w-overlap))),ny=Math.max(1,Math.ceil((p.h-overlap)/(h-overlap)));return Array.from({length:nx*ny},(_,n)=>({p,i,x:n%nx,y:Math.floor(n/nx),nx,ny,w,h,dx:(n%nx)*(w-overlap),dy:Math.floor(n/nx)*(h-overlap)}));});
}
function printable(model,parts,format){
 const pages=plan(parts,format), a0=format==='A0';
 return '<!doctype html><html lang="fr"><meta charset="utf-8"><title>'+esc(model.title)+' — '+format+'</title><style>@page{size:'+format+' portrait;margin:8mm}*{box-sizing:border-box}body{margin:0;font:14px Arial,sans-serif;color:#222}section{break-after:page;page-break-after:always}section:last-child{break-after:auto;page-break-after:auto}svg{display:block;max-width:none}h1{font-size:20px}p{margin:4px 0}button{padding:10px}@media print{button{display:none}}</style><body><section><button onclick="window.print()">Imprimer / Enregistrer le PDF</button><h1>'+esc(model.title)+' — toile expérimentale</h1><p>Taille réelle 100 % ; désactiver Ajuster et les en-têtes. Contrôler le carré avant découpe.</p><svg width="5cm" height="5cm" viewBox="0 0 5 5"><rect x=".025" y=".025" width="4.95" height="4.95" stroke="black" stroke-width=".05" fill="none"/></svg><p>5 × 5 cm · trait continu : coupe ; pointillé : couture. Recouvrement des feuilles : 1 cm.</p><ul>'+parts.map(p=>'<li>'+esc(p.name)+' : '+p.q+' × '+fmt(p.w)+' × '+fmt(p.h)+' cm (encombrement)</li>').join('')+'</ul><p>Ne pas couper le tissu définitif avant essayage d’une toile.</p></section>'+pages.map(t=>'<section><p>'+esc(t.p.name)+' · pièce '+(t.i+1)+' · colonne '+(t.x+1)+'/'+t.nx+' · ligne '+(t.y+1)+'/'+t.ny+'</p><svg xmlns="http://www.w3.org/2000/svg" width="'+t.w+'cm" height="'+t.h+'cm" viewBox="'+[t.dx,t.dy,t.w,t.h].join(' ')+'"><rect x="'+(t.dx+.04)+'" y="'+(t.dy+.04)+'" width="'+(t.w-.08)+'" height="'+(t.h-.08)+'" fill="none" stroke="#aaa" stroke-width=".04"/>'+drawing(t.p)+'</svg><p>Assembler par le recouvrement de 1 cm. Couper uniquement le contour du patron.</p></section>').join('')+'</body></html>';
}
function detail(model){
 return '<button class="secondary" data-page="historicalCollection">← Collection XIIIᵉ siècle</button><h1>'+esc(model.title)+'</h1><p class="eyebrow">Projet en cours d’écriture · '+(model.solve?'Toile à essayer':'Étude, coupe non disponible')+'</p><p>'+esc(model.description)+'</p><section class="card section"><h2>Fournitures</h2><p>'+esc(model.group===coats?'Lainage, fil assorti, fermeture, éventuelle doublure.':model.slug.includes('chausses')?'Lainage souple, fil, lien.':'Lin ou toile adaptée au modèle, fil, ciseaux, mètre et toile d’essai.')+'</p><h2>Réalisation</h2><ol>'+model.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><h2>Variante</h2><p>'+esc(model.variant)+'</p><p><b>Photos à prendre :</b> mesure, pièces découpées, assemblage, essayage et vêtement terminé.</p>'+(model.source?'<p><a href="'+esc(model.source)+'" target="_blank" rel="noopener">Source comparative ↗</a></p>':'')+'</section><div id="xiii-calculator"></div>';
}
async function mount(container,profile,model){
 if(!container)return;
 container.innerHTML='<section class="card section"><h2>'+(model.solve?'Calculer le patron':'Mensurations à relever')+'</h2><p>Mesures en cm. Les valeurs proposées ne sont pas des tailles M/L/XL personnelles. Aucune mesure n’est enregistrée ici. Vérifie chaque mesure importée ; les hauteurs de vêtement sont indépendantes de la stature.</p><form id="xiii-form"><label>Fiche de mensurations (facultative)<select id="xiii-person" class="selection"><option value="">Saisie manuelle</option></select></label><div class="grid2">'+model.fields.map(f=>'<label>'+esc(f.label)+'<input style="width:100%;min-width:0" inputmode="decimal" type="text" name="'+f.key+'" value="'+esc(f.initial)+'" autocomplete="off"></label>').join('')+'</div>'+(model.solve?'<button class="primary" type="submit">Calculer le patron</button>':'<p class="notice">Pas d’export : géométrie à valider sur toile avant la coupe.</p>')+'</form><div id="xiii-output" aria-live="polite"></div></section>';
 const form=container.querySelector('form'), output=container.querySelector('#xiii-output'), select=container.querySelector('select');
 let people=[];try{people=await root.Fil52Measurements.list(profile);}catch(e){select.insertAdjacentHTML('afterend','<p>Fiches indisponibles, utilise la saisie manuelle.</p>');}
 if(!container.isConnected)return;
 people.forEach((p,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=p.name||'Fiche '+(i+1);select.append(opt);});
 let url;const clear=()=>{if(url)URL.revokeObjectURL(url);url=null;output.replaceChildren();};
 form.addEventListener('input',clear);
 select.addEventListener('change',()=>{clear();const p=select.value===''?null:people[Number(select.value)];for(const f of model.fields){const n=['chest','waist','hips','shoulders','neck','rise','thigh','knee','calf','ankle'].includes(f.key)?p?.values?.[f.key]:undefined;form.elements.namedItem(f.key).value=Number.isFinite(n)?String(n):String(f.initial);}});
 form.addEventListener('submit',e=>{e.preventDefault();clear();if(!model.solve)return;try{
 const parts=calculate(model,Object.fromEntries(new FormData(form)));
 output.innerHTML='<h3>Patron de toile</h3><p>Marges comprises : 1 cm sauf voile ovale (bord roulé). Prévoir un métrage après disposition sur la laize réelle, plus une réserve.</p>'+parts.map(p=>'<div class="card"><b>'+esc(p.name)+'</b> · '+p.q+' × '+fmt(p.w)+' × '+fmt(p.h)+' cm<svg role="img" aria-label="'+esc(p.name)+'" viewBox="0 0 '+p.w+' '+p.h+'" style="max-width:100%;height:160px;width:100%">'+drawing(p)+'</svg></div>').join('')+'<div class="actions">'+['A4','A0'].map(f=>'<button type="button" class="secondary" data-format="'+f+'">Imprimer / PDF '+f+'</button>').join('')+'</div>';
 output.querySelectorAll('button').forEach(button=>button.onclick=()=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([printable(model,parts,button.dataset.format)],{type:'text/html'}));window.open(url,'_blank','noopener');});
 }catch(err){output.textContent=err.message;}});
}
root.Fil52MedievalCollection={models,groups,calculate,plan,printable,detail,mount};
if(typeof module!=='undefined')module.exports=root.Fil52MedievalCollection;
})(typeof window!=='undefined'?window:globalThis);
