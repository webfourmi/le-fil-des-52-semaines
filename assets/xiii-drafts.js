/* Patrons de toile XIIIe. Géométrie en cm sur les lignes de couture.
   Les marges sont appliquées ensuite, indépendamment de la morphologie. */
(function(root){
'use strict';
const drafts={};
const check=(condition,message)=>{if(!condition)throw Error(message);};
const F=(key,label,min,max,initial='')=>({key,label,min,max,initial});
const nn=n=>Math.round(n*100)/100;
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const length=points=>points.slice(1).reduce((s,p,i)=>s+d(points[i],p),0);
const sample=(fn,steps=32)=>Array.from({length:steps+1},(_,i)=>fn(i/steps));
const curve=(a,b,c,e)=>sample(t=>lerp(lerp(lerp(a,b,t),lerp(b,c,t),t),lerp(lerp(b,c,t),lerp(c,e,t),t),t));
const path=(ps,close=false)=>'M'+ps.map(p=>p.map(nn).join(' ')).join(' L')+(close?' Z':'');
function fit(fn,target,lo,hi,message){
 check(fn(lo)<=target+.0001&&fn(hi)>=target-.0001,message);
 for(let i=0;i<42;i++){const m=(lo+hi)/2;if(fn(m)<target)lo=m;else hi=m;}
 return (lo+hi)/2;
}
// Clockwise in SVG coordinates. The two parallel offsets meet at a mitre.
// At very narrow tips, bevel the surplus beyond four seam allowances.
function outline(vertices,margins){
 const n=vertices.length, delta=(p,q)=>[q[0]-p[0],q[1]-p[1]];
 const area=vertices.reduce((s,[x,y],i)=>{const [u,v]=vertices[(i+1)%n];return s+x*v-y*u;},0);
 check(area>0,'Sens du contour incorrect.');
 const dirs=vertices.map((p,i)=>{const v=delta(p,vertices[(i+1)%n]),l=Math.hypot(...v);check(l>1e-6,'Deux repères se confondent.');return v.map(x=>x/l);});
 const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 return vertices.flatMap(([x,y],i)=>{
  const j=(i+n-1)%n,a=dirs[j],b=dirs[i],offset=k=>[x+dirs[k][1]*margins[k],y-dirs[k][0]*margins[k]];
  const u=offset(j),v=offset(i),det=cross(a,b);
  if(Math.abs(det)<1e-7)return d(u,v)<.00001?[u]:[u,v];
  const t=cross(delta(u,v),b)/det,tip=[u[0]+t*a[0],u[1]+t*a[1]];
  const limit=4*Math.max(margins[i],margins[j]);
  if(d(tip,[x,y])>limit&&det>0)return [[u[0]+a[0]*limit,u[1]+a[1]*limit],[v[0]-b[0]*limit,v[1]-b[1]*limit]];
  return [tip];
 });
}
function intersects(points){
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 for(let i=0;i<points.length;i++)for(let j=i+2;j<points.length;j++){
  const a=points[i],b=points[i+1],c=points[j],d=points[(j+1)%points.length];
  if(cross(a,b,c)*cross(a,b,d)<-1e-10&&cross(c,d,a)*cross(c,d,b)<-1e-10)return true;
 }
 return false;
}
function piece(name,q,points,m=1,marks=[],grain='vertical'){
 const margins=Array.isArray(m)?m:points.map(()=>m);
 check(margins.length===points.length,'Marges incomplètes.');
 const cut=outline(points,margins);
 check(!intersects(points)&&!intersects(cut),name+' · ces mesures font se croiser les marges. Vérifie les proportions avant la coupe.');
 const box=cut.concat(points),xs=box.map(p=>p[0]),ys=box.map(p=>p[1]);
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 const shift=p=>[p[0]-x,p[1]-y];
 return {name,q,w,h,cut:path(cut.map(shift),true),seam:path(points.map(shift),true),grain,
   marks:marks.map(([label,p,end])=>({label,p:shift(p),end:end?shift(end):null})),points,margins,polygon:cut.map(shift)};
}
function box(name,q,w,h,m=1,marks=[],grain){return piece(name,q,[[0,0],[w,0],[w,h],[0,h]],m,marks,grain);}
function match(desc,a,b){
 check(Math.abs(a-b)<.035,'Raccord à revoir · '+desc);
 return {desc,a,b};
}
function finish(parts,notes,pairs){parts.notes=notes;parts.pairs=pairs;return parts;}
const man='https://guerriersma.com/costume-paysan.html',woman='https://guerriersma.com/costume-paysanne.html';
const waist=F('waist','Taille',40,200), hips=F('hips','Bassin',50,220), thigh=F('thigh','Haut de cuisse',30,120);
const head=F('head','Tour de tête',40,75),neck=F('neck','Tour de cou',20,80);
const shoulders=F('shoulders','Carrure, d’une épaule à l’autre',25,75);
const depth=F('depth','Profondeur de tête, front à arrière du crâne',13,35);
const arcade=F('arcade','Arcade par le sommet, de la base du cou à l’autre',38,88);
drafts.braies={
 fields:[waist,hips,thigh,F('fork','Fourche complète, taille devant → entrejambe → taille dos',40,130),F('length','Taille au bas de jambe souhaité',30,125)],
 source:man,description:'Braies de lin à trois panneaux et coulisse. Le panneau central passe sous la fourche.',
 history:'Les modèles de reconstitution vers 1250 présentent des braies amples, un braiel et des ouvertures pour attacher les chausses. Le volume du panneau central est une proposition de toile.',
 supplies:'Lin souple prélavé de 130 à 180 g/m², fil assorti, cordon de lin pour le braiel, deux liens de relevage facultatifs.',
 margin:'Côtés 1,5 cm · coulisse 5 cm aux bords de taille · ourlet des jambes 3 cm.',
 steps:['Relever la fourche au ruban souple en passant entre les jambes. La hauteur assise de la fiche ne convient pas. Reporter F sur les quatre bords de jambe et au milieu des deux grands côtés du centre.',
 'Sur chaque côté du panneau C, épingler une jambe ouverte. Faire coïncider les deux bords de taille et les points F. Piquer de la taille à F sur le devant, puis sur le dos.',
 'Réunir les bords libres de chaque jambe à partir de F. Bâtir puis essayer assis et accroupi. Pour la variante de travail, laisser une fente intérieure et renforcer son sommet.',
 'Rabattre les coutures. Ménager deux ouvertures renforcées pour les attaches. Replier la taille de 1 puis 4 cm, enfiler le braiel. Replier les bas de 1 puis 2 cm et régler les liens.'],
 photos:'Fourche au ruban, repères F, raccord central à plat, ouverture du braiel, fente relevée et essayage assis.',
 solve(v){
  const w=v.thigh+20,h=v.length,s=(v.fork+15)/2,c=Math.max(30,(Math.max(v.waist,v.hips)+35-2*w)/2);
  check(h-s>=10,'Allonge les jambes ou vérifie la fourche complète. Il faut 10 cm minimum sous F.');
  const leg=box('A · Jambe',2,w,h,[5,1.5,3,1.5],[['F',[0,s],[w,s]],['Pli extérieur',[w/2,0],[w/2,h]]]);
  const center=box('C · Entrejambe',1,c,2*s,[5,1.5,5,1.5],[['F',[0,s],[c,s]]]);
  const cord=Math.max(v.waist+60,v.hips+30);
  return finish([leg,center],['Tour avant fronçage '+nn(2*(w+c))+' cm. Sous la fourche '+nn(h-s)+' cm. Braiel fini '+nn(cord)+' cm minimum. Enfiler le cordon avant de fermer la dernière portion de coulisse.'],
   [match('Chaque taille → F',leg.marks[0].p[1]-leg.marks[1].p[1],d(...center.points.slice(1,3))/2)]);
 }
};
function hose(female,strap){
 const fields=[...(female?[F('below','Tour sous le genou',18,75)]:[thigh,F('mid','Tour de mi-cuisse',25,110),F('length','Cheville au haut de cuisse',40,108),F('risePoint','Haut de cuisse au braiel devant',5,42)]),
 F('knee','Tour de genou fléchi',20,85),F('kneeLevel',female?'Cheville à la jarretière sous le genou':'Cheville au genou',18,65),
 F('calf','Tour de mollet',15,85),F('calfLevel','Cheville à la partie la plus forte du mollet',7,45),
 F('ankle','Tour de cheville',12,55),F('heel','Tour oblique talon et cou-de-pied',20,65),F('stretch','Longueur de 10 cm de biais étiré sans forcer',10,14,11),
 ...(strap?[F('underfoot','Longueur sous le pied entre les fixations',10,48)]:[F('foot','Longueur du pied en charge',15,37),F('ballWidth','Largeur maximale du pied à plat',5,16),F('ball','Tour de l’avant-pied',14,40),F('heelHeight','Du bas de la cheville au sol',3,13)])];
 return {fields,source:female?woman:man,
 description:female?'Chausses en biais à talon intégré, dessus de pied, demi-semelle et jarretières.':strap?'Chausses indépendantes en biais, avec une bande réglable sous le pied.':'Chausses en biais, dessus du pied intégré à la jambe et semelle rapportée.',
 history:'Le port des chausses et la coupe en biais sont documentés par les reconstitutions des Guerriers du Moyen Âge. '+(strap?'La bande sous le pied est une interprétation de l’iconographie.':'La construction géométrique du pied est une adaptation d’atelier. Comparer chaque semelle au contour réel du pied avant de couper.'),
 supplies:'Lainage souple 180 à 250 g/m², chute de même élasticité pour la toile, fil fin. '+(female?'Deux jarretières de toile prévues au plan.':'Deux renforts de lin pour les pointes et deux cordons à ajuster au braiel.'),
 margin:'Jambe 2 cm le long des coutures verticales · pied et autres assemblages 1 cm · '+(female?'haut 2 cm en plus du rabat de 4 cm.':'pointe 1 cm.'),
 variant:female?'Deux jarretières indépendantes. Recalculer chaque côté séparément en cas d’asymétrie.':strap?'Étrier fini de 3 cm, à ajuster chaussé.':'Pied fermé avec semelle entière remplaçable.',
 photos:'Test de biais, niveaux de jambe, pointe ou rabat, montage du talon ou de l’étrier, profil chaussé et flexion.',
 steps:['Décatir le lainage. Mesurer un segment de 10 cm dans le biais, l’étirer doucement et vérifier son retour. Relever les hauteurs depuis la cheville. Couper en miroir, axe de jambe à 45° des lisières.',
 female?'Placer le milieu de la jambe au dos. Fermer la couture devant jusqu’à la cheville. Les deux demi-bords V forment le départ du dessus du pied.':'Placer la pointe au milieu devant. Bâtir la couture arrière de haut en bas. Essayer à l’envers sans épingles, marcher et fléchir le genou.',
 strap?'Ourler le bas de 1 cm. Pour chaque bande, rentrer les longs côtés de 1 cm puis les extrémités. Bâtir aux deux repères E et régler sous la voûte avec les chaussures.':
 female?'Replier la languette du talon à la ligne T. Assembler ses deux petits côtés aux deux segments latéraux T. Coudre le haut du dessus B aux bords V réunis, puis ses côtés jusqu’à R contre les hauteurs du talon.':'Faire correspondre le milieu du talon de la semelle à la couture dos. Le bas de jambe, de R à R par le dos, reçoit l’arrière et les deux côtés du talon de la semelle.',
 ...(strap?[]:[female?'Assembler la tranche droite de C au bout de la languette du talon. Bâtir B sur C en partant de chaque R vers la pointe O.':'Bâtir le dessus intégré sur la partie avant de la semelle, de chaque R à O. Répartir régulièrement le tissu autour des orteils.','Comparer au pied en charge, essayer dans la chaussure et corriger sur toile. Aplatir les coutures et renforcer les zones de frottement.']),
 female?'Replier le haut de 1 puis 1 cm. Rentrer les bouts des bandes, plier les bords longs vers le centre puis en deux. Nouer sans comprimer, rabattre le haut de la chausse.':'Ourler la pointe sur le renfort, poser les attaches et régler au braiel debout puis assis.'],
 solve(v){
  const H=female?v.kneeLevel+4:v.length,tip=female?0:v.risePoint;
  check(v.calfLevel+3<v.kneeLevel&&(female||v.kneeLevel+10<H),'Vérifie les hauteurs depuis la cheville. Le mollet précède le genou, puis vient la cuisse.');
  check(v.heel>v.ankle,'Le tour oblique par le talon doit dépasser le tour de cheville.');
  const pass=v.heel*10/v.stretch+1;
  let c=Math.max(v.ankle+2,pass),w,V,y,D,bottom,top,front;
  if(!strap){
   w=v.ballWidth+1;V=v.ball+2-w;
   check(V>=w-1&&V<=w*2.15&&v.foot>1.55*v.ballWidth,'Vérifie la largeur, la longueur et le tour complet de l’avant-pied.');
   c=Math.max(c,V+w+6);y=(c-V-w)/2;D=v.foot+1-y;
   check(y<v.foot*.48&&D>w/2+3,'Le talon prend trop de place. Vérifie le tour oblique, le biais et la longueur du pied.');
   // Both toe arcs have the same depth. Solve the straight portion to walk equal seam lengths.
   const toe=width=>sample(t=>[width/2*Math.cos(Math.PI*t),w/2*Math.sin(Math.PI*t)],48);
   bottom=toe(w);top=toe(V);front=D-w/2+(length(bottom)-length(top))/2;
   check(front>3,'Vérifie le tour de l’avant-pied, la partie droite du dessus est trop courte.');
  }
  const levels=female?[[0,Math.max(v.knee,v.below)+2],[4,Math.max(v.knee,v.below)+2]]:
    [[0,v.thigh+3],[(H-v.kneeLevel)/2,v.mid+3],[H-v.kneeLevel,v.knee+3]];
  levels.push([H-v.calfLevel,v.calf+(female?2:3)],[H,c]);
  check(levels.every(([,width])=>width>=pass-.01),'Le talon ne passerait pas à un niveau de la jambe. Vérifie les tours et le test de biais.');
  const right=levels.map(([h,width])=>[width/2,h]),left=right.map(([x,h])=>[-x,h]).reverse();
  const pts=[left.at(-1),...(female?[]:[[0,-tip]]),...right],margins=[...(female?[2]:[1,1]),...right.slice(1).map(()=>2)];
  const marks=levels.slice(1).map(([z,k],i)=>[[...(female?['Rabat']:['Mi-cuisse','Genou']),'Mollet','Cheville'][i],[-k/2,z],[k/2,z]]);
  const parts=[],pairs=[],notes=['Cheville de toile '+nn(c)+' cm. Passage minimal calculé '+nn(pass)+' cm. Tester le retour du biais avant de réduire les réserves.'];
  function lineTo(p,m=1){pts.push(p);margins.push(m);}
  if(strap){
   marks.push(['E',[-c/4,H]],['E',[c/4,H]]);
   parts.push(box('B · Étrier',2,3,v.underfoot));
  }else{
   const h=v.heelHeight,z=H+h,side=(c-V)/2;
   if(female){
    lineTo([side,H]);lineTo([side,z]);lineTo([w/2,z]);lineTo([w/2,z+y]);lineTo([-w/2,z+y]);lineTo([-w/2,z]);lineTo([-side,z]);lineTo([-side,H]);
    marks.push(['T',[-w/2,z],[w/2,z]],['V',[side,H]],['V',[-side,H]]);
    const upper=[[ -V/2,0],[V/2,0],...top.map(([x,t])=>[x,h+front+t])];
    const sole=[[-w/2,0],[w/2,0],...bottom.map(([x,t])=>[x,D-w/2+t])];
    parts.push(piece('B · Dessus du pied',2,upper,1,[['V',[0,0]],['R',[-V/2,h]],['R',[V/2,h]],['O',[0,h+front+w/2]]],'bias'),
      piece('C · Demi-semelle avant',2,sole,1,[['R',[-w/2,0]],['R',[w/2,0]],['O',[0,D]]],'bias'),
      box('D · Jarretière à plier en quatre',2,6,v.below+35));
    pairs.push(match('Haut B et deux bords V',d(upper[0],upper[1]),c-2*side),match('Retour du talon T',side-w/2,y),match('Languette et demi-semelle',w,d(sole[0],sole[1])));
   }else{
    lineTo([c/2,z],2);
    for(const [x,t] of [[V/2,0],...top.map(([a,b])=>[a,front+b]),[-V/2,0]])lineTo([x,z+t]);
    lineTo([-c/2,z]);marks.push(['R',[V/2,z]],['R',[-V/2,z]],['O',[0,z+front+w/2]]);
    const sole=[[-w/2,0],[w/2,0],...bottom.map(([x,t])=>[x,D+y-w/2+t])];
    parts.push(piece('B · Semelle entière',2,sole,1,[['Dos',[0,0]],['R',[-w/2,y]],['R',[w/2,y]],['O',[0,D+y]]],'bias'));
    pairs.push(match('Talon, de R à R',c-V,2*y+d(sole[0],sole[1])));
   }
   notes.push('Talon de '+nn(y)+' cm sous le pied. Semelle et talon réunis '+nn(D+y)+' cm. Vérifier la largeur sur le contour du pied nu, puis bâtir.');
   pairs.push(match('Dessus et semelle, de R à O',front+length(top)/2,D-w/2+length(bottom)/2));
  }
  lineTo(left[0],!female&&!strap?2:1);
  for(const p of left.slice(1,-1))lineTo(p,2);
  margins.push(2);
  parts.unshift(piece('A · '+(strap?'Jambe':female?'Jambe et talon':'Jambe et dessus du pied'),2,pts,margins,marks,'bias'));
  pairs.push(match('Deux bords de jambe',length(right),length(left)));
  return finish(parts,notes,pairs);
 }};
}
drafts['chausses-homme']=hose(false,false);
drafts['chausses-etrier']=hose(false,true);
drafts['chausses-femme']=hose(true,false);
function gore(name,q,s,b,m=1.5,hem=3){
 check(b>0&&b<2*s,'Le tour de bas doit ajouter de l’ampleur et rester compatible avec la longueur des godets.');
 const h=Math.sqrt(s*s-b*b/4);
 check(h>=5&&b>=5,'Godet trop plat ou trop étroit. Modifier le tour de bas ou remonter le départ.');
 return piece(name,q,[[0,0],[b/2,h],[-b/2,h]],[m,hem,m],[['G',[0,0]],['Milieu',[0,h]]]);
}
function neckline(span,depth){
 return sample(t=>[-span*Math.cos(Math.PI*t),depth*Math.sin(Math.PI*t)],64);
}
function upperFields(sleeved,female,guard=false){
 return [F('chest','Poitrine sur les vêtements de dessous',55,200),waist,hips,head,
 F('length','Épaule au bas du vêtement',60,175),F('start','Épaule au départ des godets',20,105),
 F('hem','Tour de bas visé avant égalisation',110,500),F('ease','Aisance totale ajoutée aux tours',12,60,guard?36:16),
 ...(sleeved?[F('biceps','Tour de bras habillé',15,85),F('armhole','Profondeur d’emmanchure mesurée sur la cotte',12,48),
 F('sleeve',guard?'Longueur de manche pendante depuis le montage':female?'Du montage au poignet':'Du montage au coude',18,110),
 ...(guard?[F('slit','Longueur laissée ouverte sous le bras jusqu’au coude',12,55),arcade,depth]:
 [F('end',female?'Tour de main au plus large, pouce rentré':'Tour du coude fléchi',12,68)])]:
 [shoulders,F('armhole','Profondeur d’emmanchure de la cotte',12,48)])];
}
function torso(v,sleeved,female,guard=false){
 const W=(Math.max(v.chest,v.waist,v.hips)+v.ease)/2,H=v.length,J=v.start,b=(v.hem-2*W)/2;
 const U=sleeved?Math.max(v.biceps+(guard?18:12),2*(v.armhole+(guard?4:0))):0;
 const A=sleeved?U/2:v.armhole+3,side=A+(sleeved&&!guard?10:0);
 check(J>side+1&&J<H-5,'Place le départ des godets à plus de '+nn(side+1)+' cm de l’épaule et au moins 5 cm au-dessus du bas.');
 const shoulder=sleeved?W/2:v.shoulders/2;
 check(sleeved||W>=v.shoulders+2,'La carrure dépasse le panneau. Vérifie les mesures prises sur la cotte.');
 // The radius at an ellipse end is depth²/span. Keep it greater than
 // the seam allowance to avoid a loop in a shallow back neckline.
 const backDepth=a=>Math.max(.28*a,Math.sqrt(1.35*a));
 const span=fit(a=>length(neckline(a,a*.84))+length(neckline(a,backDepth(a))),v.head+3,4,19,'Vérifie le tour de tête.');
 check(shoulder-span>4,'Épaule trop étroite à côté de l’encolure. Vérifie la carrure.');
 const parts=[],pairs=[],notes=['Panneau fini '+nn(W)+' cm. Tour de bas avant égalisation '+nn(v.hem)+' cm. Godets de '+nn(b)+' cm à la base.'];
 let collar=0,frontArm;
 for(const front of [true,false]){
  const neckPts=neckline(span,front ? span*.84 : backDepth(span));collar+=length(neckPts);
  const pts=[[-shoulder,0]],m=[];
  const join=(p,margin)=>{pts.push(p);m.push(margin);};
  neckPts.forEach((p,i)=>join(p,i===0?1.5:1));
  join([shoulder,0],1.5);
  const R=W/2-shoulder;
  const arm=sleeved?[[shoulder,0],[W/2,A]]:curve([shoulder,0],[shoulder,.55*A],[shoulder+.15*R,.85*A],[W/2,A]);
  arm.slice(1).forEach(p=>join(p,sleeved?1.5:1));
  join([W/2,H],1.5);join([-W/2,H],3);
  const reflected=arm.slice(1).reverse().map(([x,y])=>[-x,y]);
  reflected.forEach((p,i)=>join(p,i===0?1.5:1));m.push(sleeved?1.5:1);
  const marks=[['G',[-W/2,J]],['G',[W/2,J]],['U',[W/2,A]],['U',[-W/2,A]],['Milieu',[0,H]]];
  if(side>A)marks.push(['X',[W/2,side]],['X',[-W/2,side]]);
  parts.push(piece(front?'A · Devant':'B · Dos',1,pts,m,marks));
  if(front)frontArm=length(arm);
  else if(!sleeved)notes.push('Finir chaque emmanchure de '+nn(frontArm+length(arm))+' cm avec une bande de biais de lin de 4 cm de large. Prévoir 4 cm de raccord par boucle.');
 }
 pairs.push(match('Encolure et passage de tête',collar,v.head+3));
 if(!guard)notes.push('Encolure '+nn(collar)+' cm. Prévoir un biais de lin de 4 × '+Math.ceil(collar+4)+' cm, raccord compris.');
 const g=gore('C · Godet latéral',2,H-J,b);parts.push(g);
 pairs.push(match('Côté du godet et ouverture G → bas',d(g.points[0],g.points[1]),H-J));
 if(sleeved){
  const L=v.sleeve,wide=guard?U+24:U,narrow=guard?U:v.end+(female?16:14);
  const sleeveSide=Math.hypot(L,(wide-narrow)/2);
  const marks=[['Épaule',[0,0]]];
  if(guard){
   check(v.slit+8<sleeveSide,'Réduis l’ouverture de manche pour garder au moins 8 cm fermés.');
   for(const sign of [-1,1]){
    marks.push(['F',lerp([sign*wide/2,0],[sign*narrow/2,L],v.slit/sleeveSide)]);
    for(let i=0;i<3;i++){
     const x=sign*(i+0.5)*wide/6;
     marks.push(['P',[x-2,0]],['P',[x+2,0]]);
    }
   }
   notes.push('Sur chaque manche, rapprocher les deux P de chacun des six plis de 4 cm. Largeur avant plis '+nn(wide)+' cm, après plis '+nn(U)+' cm. Ouverture sous le bras jusqu’à F sur '+nn(v.slit)+' cm.');
  }else{
   for(const sign of [-1,1])marks.push(['X',lerp([sign*wide/2,0],[sign*narrow/2,L],10/sleeveSide)]);
   notes.push('Montage du haut de manche '+nn(U)+' cm. Réserver sur chacun des deux bords inférieurs les 10 premiers centimètres mesurés le long de la pente pour le gousset.');
  }
  const sleeve=piece('D · Manche '+(guard?'à plis':female?'longue':'au coude'),2,[[-wide/2,0],[wide/2,0],[narrow/2,L],[-narrow/2,L]],[1.5,1.5,3,1.5],marks);
  parts.push(sleeve);
  pairs.push(match('Haut de manche monté et deux bords jusqu’à U',d(...sleeve.points.slice(0,2))-(guard?24:0),2*frontArm));
  if(!guard){
   const gusset=box('E · Gousset sous le bras',2,10,10,1.5);
   parts.push(gusset);
   pairs.push(match('Bord du carré et segment U → X',d(...gusset.points.slice(0,2)),side-A),
    match('Gousset et pente de manche',d(sleeve.marks[1].p,[sleeve.marks[0].p[0]-wide/2,sleeve.marks[0].p[1]]),10));
  }else{
   const hood=hoodSide(v,collar/2);
   parts.push(hood);
   pairs.push(match('Deux bases de capuche et encolure',2*d(...hood.points.slice(-2)),collar));
  }
 }
 return finish(parts,notes,pairs);
}
for(const female of [false,true])for(const sleeved of [false,true]){
 const id='surcot-'+(female?'femme':'homme')+(sleeved?'-manches':'-sans-manches');
 drafts[id]={
  fields:upperFields(sleeved,female),source:female?woman:man,
  description:'Surcot à deux godets latéraux, '+(sleeved?female?'manches longues et goussets.':'manches au coude et goussets.':'emmanchures courbes sans manches.'),
  history:(female&&!sleeved?'Cette variante évoque la transition vers 1300. ':'Le surcot se superpose à la cotte. ')+'Les proportions et les courbes proposées sont celles de notre toile de reconstitution.',
  supplies:'Lainage de 200 à 300 g/m² ou toile de poids comparable, fil assorti, lin fin pour les finitions en biais.',
  margin:'Coutures 1,5 cm · encolure et emmanchures libres 1 cm · bas et bouts de manches 3 cm.',
  variant:'Aisance totale de 16 cm pour la toile légère, 24 cm pour essayer sur les couches d’hiver.',
  photos:'Mesures sur la cotte, épaules, '+(sleeved?'carré sous le bras':'courbe et finition d’emmanchure')+', pointes des godets, tombé après suspension.',
  steps:['Mesurer par-dessus la cotte. Vérifier la position G avant de couper les deux panneaux entiers. Aligner le milieu sur le droit-fil et reporter U et G des deux côtés.',
  'Assembler les épaules endroit contre endroit. Vérifier le passage de tête sur toile, puis border l’encolure avec le biais de lin.',
  ...(sleeved?['Monter la manche à plat en plaçant son milieu sur la couture d’épaule. Ses extrémités rejoignent les deux U. La couture est déportée sur le bras. Relever la longueur de manche depuis cette couture.',
   'Appliquer les quatre côtés du même carré contre les deux segments U–X du corps et les deux premiers segments de manche jusqu’à X. Piquer en s’arrêtant à chaque angle, sans prendre les marges. Fermer le dessous de manche et les côtés de X à G.']:
  ['Bâtir les côtés entre U et G. Vérifier que la cotte passe sous les bras sans tirer. Ajuster sur toile, fermer les côtés et border chaque emmanchure de biais.']),
  'Insérer un godet par côté. Faire coïncider la pointe avec G et coudre séparément vers le bas sans étirer le biais.',
  'Suspendre 24 à 48 h. Essayer sur la cotte, égaliser le bas et faire un ourlet de 1 puis 2 cm. Vérifier la marche et la position assise.'],
  solve:v=>torso(v,sleeved,female)
 };
}
// Crown and nape are sewn in mirror pairs. The last two points on a
// separate hood are its back and front attachment to the neckline.
function hoodSide(v,base,cape=false){
 const h=Math.max(v.arcade/2+3,cape?v.face/2+4:0),P=Math.max(v.depth+4,(v.head+3)/2);
 const crown=curve([0,0],[.28*P,-2],[.76*P,-2],[P+5,0]);
 const back=curve([P+5,0],[P+1,.32*h],[P,.72*h],[base,h]);
 const pts=[...crown,...back.slice(1)],marks=[['Front',[0,0]],['Dos',[base,h]]];
 const m=pts.slice(1).map(()=>1);
 if(!cape){
  pts.push([0,h]);m.push(1,2);
  return piece('E · Demi-capuche',2,pts,m,marks);
 }
 const L=v.cape,s=L+3,x=Math.sqrt(s*s-L*L),b=1.2*L+6;
 const hem=curve([base+x,h+L],[base*.72,h+L+2],[base*.28,h+L+2],[-x,h+L]);
 const chin=[0,v.face/2+1];
 pts.push(...hem,[0,h],chin);
 m.push(1,...hem.slice(1).map(()=>2),1,1,2);
 marks.push(['G',[0,h]],['M',chin]);
 const side=piece('A · Capuche et pèlerine',2,pts,m,marks);
 const gorePiece=gore('B · Godet devant et dos',2,s,b,1,2);
 return finish([side,gorePiece],['Passage au cou '+nn(2*base)+' cm. Ouverture de visage '+nn(2*chin[1])+' cm. Les deux godets ont chacun une base de '+nn(b)+' cm. Vérifier la rotation de tête et égaliser le bas après suspension.'],
  [match('Godet avant G',d(hem.at(-1),[0,h]),d(gorePiece.points[0],gorePiece.points[1])),
  match('Godet arrière Dos',d(hem[0],[base,h]),d(gorePiece.points[0],gorePiece.points[2]))]);
}
drafts.chaperon={
 fields:[head,neck,arcade,depth,F('face','Tour du visage, front puis sous le menton',38,85),shoulders,F('cape','Longueur de pèlerine depuis le cou',10,40,15)],
 description:'Capuche à pointe courte prolongée par une pèlerine avec godets devant et dos.',
 history:'Le chaperon de laine peut se porter sur une cale. Le volume de cette pèlerine et le choix de deux godets relèvent de la reconstitution.',
 source:man,outfits:['travail','voyage','hiver'],
 supplies:'Laine souple de 220 à 300 g/m² ou drap d’hiver de 300 à 450 g/m², fil assorti et toile de même épaisseur.',
 margin:'Assemblage 1 cm · bord du visage et bas 2 cm. Patron non doublé.',
 variant:'Pèlerine de travail de 15 cm ou version d’hiver de 25 cm. Mesurer par-dessus la coiffe portée dessous.',
 steps:['Couper deux côtés en miroir et deux godets. Reporter Front, M, Dos et G sur la ligne de couture.',
 'Fermer les deux côtés du Front au repère Dos en passant par la pointe. Bâtir la couture sous le menton de M à G. Laisser le contour entre Front et M libre.',
 'Insérer un godet, pointe à G, puis le second, pointe à Dos. Coudre de la pointe vers le bas sans tirer sur le biais.',
 'Essayer capuche levée puis rabattue, vérifier la visibilité et la rotation de tête. Ajuster le bord du visage, égaliser le bas et faire deux replis de 1 cm.'],
 photos:'Mesures sur cale, pointe, menton, insertion des deux godets, vue de profil et pèlerine rabattue.',
 solve:v=>hoodSide(v,Math.max((v.head+5)/2,(v.neck+8)/2,v.shoulders*.6),true)
};
drafts.cale={
 fields:[head,F('crown','Front à nuque par le sommet',26,60),F('ears','Oreille à oreille par le sommet',24,56),depth,
 F('nape','Sous l’oreille au milieu de la nuque',6,25),F('chin','Oreille à oreille sous le menton',16,55)],
 description:'Cale de lin à deux côtés symétriques et galon continu prolongé en liens.',
 source:'https://rowantreeworkshop.com.au/mans-coif-12th-14th-centuries/2018/',
 history:'La cale en deux parties est une reconstitution. Les fronces aux tempes et les petites pinces de nuque se règlent pendant l’essayage.',
 supplies:'Lin écru 120 à 180 g/m², fil de lin et galon confectionné avec la bande du patron.',
 margin:'Couture centrale et ourlet de nuque 1 cm. Bord du visage pris à cru dans le galon. Bande à couper au trait plein.',
 variant:'Lin fin et couture rabattue ou fronces discrètes aux tempes.',
 steps:['Mesurer les deux arcades distinctes et la profondeur. Couper les deux côtés en miroir. Marquer Front, Nuque et Oreille.',
 'Réunir les côtés du Front à la Nuque. Bâtir puis essayer sans épingles. Ajuster la nuque et le bord de l’oreille avant de rabattre la couture centrale.',
 'Finir le bas, d’une Oreille à l’autre par la Nuque, avec deux replis de 5 mm. Poser le milieu du galon au Front. Épingler à plat jusqu’aux oreilles, répartir les fronces si souhaité.',
 'Rentrer les longs bords du galon au centre puis plier en deux sur le tissu. Prolonger la couture sur les liens et rentrer les extrémités. Contrôler le nouage souple sous le menton.'],
 photos:'Profil de la toile, couture centrale, ajustement de nuque, galon, attaches et cale sous le chaperon.',
 solve(v){
  const h=v.ears/2+1,N=v.nape+.5;
  const arc=w=>curve([0,0],[w*.82,0],[w,.26*h],[w,h]);
  const w=fit(a=>length(arc(a)),v.crown+1,Math.max(N+1,v.depth*.7,v.head*.24),Math.min(v.depth+10,v.head/2+2),'Arcades et profondeur incompatibles. Relever les mesures au ruban en suivant le crâne.');
  const center=arc(w),edge=curve([w-N,h],[w-N,h*.72],[1,h*.5],[0,0]);
  const ps=center.concat(edge.slice(0,-1)),m=[...center.map(()=>1),...edge.slice(1).map(()=>0)];
  const side=piece('A · Côté de cale',2,ps,m,[['Front',[0,0]],['Nuque',[w,h]],['Oreille',[w-N,h]]]);
  const tie=v.chin/2+15,total=2*(length(edge)+tie+1);
  return finish([side,box('B · Galon et liens',1,4,total,0,[['Front',[0,total/2],[4,total/2]]])],
   ['Galon de '+nn(total)+' cm dont deux liens libres de '+nn(tie)+' cm. Le repère Front du galon se place sur la couture centrale.'],
   [match('Couture centrale front → nuque',length(center),v.crown+1),match('Ourlet de chaque demi-nuque',d(center.at(-1),edge[0]),N)]);
 }
};
drafts['bonnet-sainte-brigitte']={
 fields:[F('head','Tour à la naissance des cheveux',44,73),F('temples','Tempe à tempe derrière la coiffure',30,68)],
 description:'Bonnet de lin à calotte arrondie, fente arrière, fronces et longue boucle croisée.',
 source:'https://rowantreeworkshop.com.au/birgitte-cap-13th-15th-centuries/2018/',
 history:'Le bonnet attribué à sainte Brigitte est associé au XIVᵉ siècle. Les représentations plus anciennes inspirent cette variante de travail. Sa coupe ne prétend pas reproduire la relique.',
 supplies:'Lin fin 90 à 140 g/m², fil de lin, fil de bâti pour les fronces. Les bandes sont comprises dans le plan.',
 margin:'1 cm sur la couture centrale et les bords de fente. Les bords froncés sont pris à cru dans la bordure. Bandes à couper au trait plein.',
 variant:'Couture centrale simple ou décorée après l’essai. Ajuster la boucle avec la coiffure définitive.',
 steps:['Couper deux côtés en miroir, une bordure et un lien. Reporter F à 7 cm du bas sur le dos et R à 7 cm du bas sur le devant.',
 'Assembler du Front à F en suivant l’arrondi, à 1 cm. Laisser les 7 derniers centimètres ouverts, replier et finir les deux bords de fente.',
 'Passer deux fils de fronces depuis chaque R jusqu’à la fente par le bas. Placer le milieu de la bordure au Front. Répartir les fronces pour loger chaque demi-bonnet sur la moitié de la bordure, extrémités rentrées de 1 cm.',
 'Envelopper les bords dans la bordure pliée en quatre et piquer. Former la boucle avec la bande de 3 cm repliée. Fixer un bout, croiser à la nuque, essayer sans serrer et régler le second bout avant de fermer.'],
 photos:'Arrondi à plat, repères R et F, fente, fronces, pose de bordure et boucle croisée.',
 solve(v){
  const w=v.temples/2,h=(v.head-5)/2;
  const arch=curve([w*.375,0],[w*.745,0],[w,h*.24],[w,h*.59]);
  const corner=curve([3,h],[1,h],[0,h-1],[0,h-3]);
  const ps=[[0,0],...arch,[w,h],...corner];
  const m=ps.map((_,i)=>i<=arch.length?1:0);
  const a=piece('A · Demi-bonnet',2,ps,m,[['Front',[0,0]],['F',[w,h-7]],['R',[0,h-7]]]);
  const band=box('B · Bordure',1,4,v.head+2,0,[['Front',[0,(v.head+2)/2],[4,(v.head+2)/2]]]);
  const loop=box('C · Boucle',1,3,2*v.head+20,0);
  return finish([a,band,loop],['Fente arrière de 7 cm. Ramener chaque zone de fronces à '+nn(v.head/2-(h-7))+' cm entre R et le bas de la fente. Régler la boucle sur la personne.'],
   [match('Fente libre',d([w,h-7],[w,h]),7),match('Bordure après rentrés',band.h-2,v.head)]);
 }
};
drafts.gardecorps={
 title:'Garde-corps à manches plissées',fields:upperFields(true,false,true),
 description:'Vêtement de voyage à capuche montée et manches amples ouvertes sous le bras.',
 history:'Les images médiévales montrent différentes façons de porter les manches. Nous proposons un montage d’atelier à six plis par manche, avec ouverture sous le bras. Cette coupe ne peut pas être attribuée à tous les paysans ou artisans du XIIIᵉ siècle.',
 source:'https://citedantan.jimdofree.com/2019/05/15/le-garde-corps-xiiie-tutoriel-pas-%C3%A0-pas/',
 supplies:'Drap de laine souple, fil solide, chutes de lin pour renforcer les ouvertures. Prévoir une toile de poids comparable.',
 margin:'Assemblages et ouvertures de manches 1,5 cm · encolure et capuche 1 cm · visage 2 cm · bas et bouts de manches 3 cm.',
 variant:'Manches pendantes ou bras passés dans les manches. Patron sans doublure. Régler la longueur des ouvertures avec le coude fléchi.',
 steps:['Prendre les tours sur les couches prévues. Couper devant, dos, deux godets, deux manches et deux demi-capuches. Reporter les paires P et les arrêts F sur chaque manche.',
 'Piquer les épaules. Placer sur chaque manche trois plis de part et d’autre du milieu en réunissant les deux P consécutifs de chaque paire. Bâtir et fixer les plis avec deux rangs de maintien.',
 'Faire correspondre le milieu du haut de manche à la couture d’épaule et les extrémités aux repères U. Monter à plat. Coudre le dessous de manche de F au poignet uniquement. Finir séparément les deux bords libres, renforcer F et vérifier le passage du bras.',
 'Fermer les côtés de U à G, puis rapporter chaque godet depuis G vers le bas. Vérifier les ouvertures en portant le vêtement sur la cotte.',
 'Assembler le haut et le dos de la capuche du Front au Dos. Monter la base sur l’encolure en alignant le Dos au milieu dos et les deux bords libres au milieu devant. Finir le visage par deux replis de 1 cm.',
 'Essayer en tournant la tête et en levant les bras. Suspendre 24 à 48 h avant d’égaliser et d’ourler le bas et les manches.'],
 photos:'Plis ouverts puis bâtis, épaules, arrêt F renforcé, capuche à plat, raccord d’encolure et bras passés par les ouvertures.',
 solve:v=>torso(v,true,false,true)
};
root.Fil52XiiiDrafts=drafts;
if(typeof module!=='undefined')module.exports=drafts;
})(typeof window!=='undefined'?window:globalThis);
