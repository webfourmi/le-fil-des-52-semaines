(() => {
  'use strict';
  const projects = [
    {id:'rouleauCouture',icon:'🧵',title:'Mon atelier enroulable',keywords:'couture ciseaux aiguilles découd-vite règle stylo mercerie',
     description:'Six logements sur mesure et un petit rabat pour la boîte à aiguilles.',size:'36 × 40',cut:'38 × 42',pocket:'38 × 15',tie:55,fold:14,pages:'1 à 6',
     fabric:'Toile de coton, doublure et poche en coton contrastant. Aiguille universelle 80/12 ou 90/14 selon les épaisseurs.',
     layout:'De gauche à droite, prévois 10 cm pour les grands ciseaux, 5 cm pour la règle, 3 cm pour le stylo, 3 cm pour le découd-vite, 5 cm pour les petits ciseaux et 10 cm pour la boîte à aiguilles.',
     safety:'Ferme les ciseaux et protège leurs pointes avec des étuis. Remets le capuchon du découd-vite. Range les aiguilles dans une boîte fermée, jamais en vrac.',
     variant:'Ajoute une boucle de ruban pour suspendre la pochette vide ou réserve un logement au mètre plié.'},
    {id:'rouleauPinceaux',icon:'🎨',title:'L’atelier de l’artiste',keywords:'pinceaux aquarelle peinture crayons maquillage',
     description:'Huit poches pour les pinceaux et un rabat souple pour préserver leurs pointes.',size:'32 × 38',cut:'34 × 40',pocket:'34 × 15',tie:45,fold:12,pages:'1 à 5',
     fabric:'Cotonnade imprimée, doublure unie et poche en coton. Aiguille universelle 80/12.',
     layout:'Prévois huit poches de 4 cm de large et 12 cm de profondeur pour des pinceaux de 24 cm maximum. Élargis une case en réduisant sa voisine pour un manche épais.',
     safety:'Laisse sécher complètement les pinceaux. Range les manches vers le bas. Vérifie que le rabat ne plie pas les poils et enroule sans serrer.',
     variant:'Pour des crayons, réduis la largeur des logements. Prévois une pochette distincte pour les pinceaux de maquillage.'},
    {id:'rouleauCuisine',icon:'🍴',title:'L’atelier du chef',keywords:'couteaux cuisine chef couverts',
     description:'Une poche en jean sur une doublure rayée, avec des compartiments adaptés aux ustensiles.',size:'48 × 50',cut:'50 × 52',pocket:'50 × 23',tie:65,fold:14,pages:'1 puis 6 à 11',
     fabric:'Toile de coton résistante ou jean, doublure et poche en toile serrée. Aiguille Jeans 90/14 à essayer sur une chute. Prévois un étui rigide adapté par couteau.',
     layout:'Le patron propose six logements de 8 cm de large sur 20 cm de profondeur. Pour reproduire la version photographiée, répartis les 48 cm de largeur utile entre les ustensiles. Réserve davantage de place à la natte roulée et aux couteaux sous étui, puis resserre les cases de la pince et des baguettes. Vérifie que chaque couteau avec son étui mesure au plus 34 cm, que son manche reste accessible et que la lame protégée tient dans la poche.',
     safety:'Le tissu ne protège pas des coupures. Couvre intégralement chaque lame et sa pointe avec un étui rigide qui tient bien. Pour les essais de couture, utilise des gabarits en carton. Range la pochette hors de portée des enfants.',
     variant:'Pour une version pique-nique, répartis les logements selon tes couverts et réserve une poche à une serviette pliée.'}
  ];
  for (const p of projects) {
    p.keywords += ' pochette enroulable rouleau rangement trousse';
    p.pdf = './assets/Pochette_' + (p.id==='rouleauCouture'?'couture':'enroulable') + '_A4.pdf';
  }
  const link=p=>`<a class="primary course-pattern-link" href="${p.pdf}" download>Télécharger le patron A4</a>`;
  function cards(badge){
    return projects.map(p=>`<div class="patterncard" data-pattern-group="bonus" data-bonus-pattern="${p.id}">
      <div class="pattern-thumb" aria-hidden="true"><span style="font-size:2rem">${p.icon}</span></div>
      <div class="desc">${badge('bonus',p.id)}<h3>${p.title}</h3><p>${p.description} Imprime les pages ${p.pages} à 100 %.</p>
      ${link(p)} <button class="secondary" type="button" data-page="${p.id}">Voir le tutoriel</button></div></div>`).join('');
  }
  function render(p,badge){
    const sewing=p.id==='rouleauCouture';
    const chef=p.id==='rouleauCuisine';
    const photos={
      'Placer la poche':[34,'Maintiens les côtés de la bande de jean sur la doublure rayée avec des pinces. Laisse libre le bord surpiqué.'],
      'Ajuster les compartiments':[36,'Pique les séparations du bas vers l’ouverture. Retire les pinces avant le passage du pied et renforce chaque entrée.'],
      'Installer les liens':[35,'Le lien en tissu assorti est surpiqué sur toute sa longueur. Place les longueurs au centre avant de fermer le corps.'],
      'Terminer et enrouler':[33,'La pochette ouverte accueille les couteaux, la natte de bambou, la pince et les baguettes. Pour le rangement, protège chaque lame et sa pointe avec un étui rigide.']
    };
    const photo=title=>{
      if(!chef||!photos[title])return '';
      const [id,caption]=photos[title],url='./assets/chef/'+id+'.webp';
      return `<figure style="margin:1rem 0"><a href="${url}" target="_blank" rel="noopener" aria-label="Agrandir la photo · ${title}"><img src="${url}" alt="${caption}" loading="lazy" style="display:block;width:100%;max-height:65vh;object-fit:contain;border-radius:12px"></a><figcaption class="small" style="margin-top:.5rem">${caption}</figcaption></figure>`;
    };
    const steps=[
      ['Préparer les pièces','Lave et repasse les tissus. Coupe le corps dans le droit-fil, une fois dans chaque tissu. Décalque la poche sous le trait rouge et coupe-la séparément. Reporte les plis, les coutures et les repères des liens.'],
      ['Personnaliser la toile, si tu le souhaites','Roule la toile de gauche à droite pour repérer la zone qui restera visible près des liens. Déroule-la et brode un prénom ou un motif à plat avant le montage.'],
      ...(sewing?[['Préparer le petit rabat','Pique la face douce du ruban autoagrippant sur l’endroit de la poche B et la face à crochets sur l’endroit du rabat intérieur C aux repères rouges. Assemble les deux pièces C endroit contre endroit à 1 cm en laissant 5 cm ouverts en haut. Dégarnis les angles, retourne, rentre les marges et surpique à 2 mm.']]:[]),
      ['Ourler la poche','Replie deux fois le haut de la poche de 1 cm vers l’envers. Repasse et pique à 2 mm du pli intérieur.'],
      ['Placer la poche','Pose l’envers de la poche contre l’endroit de la doublure. Aligne les côtés et le bas. Bâtis ces trois bords à 5 mm.'],
      ['Ajuster les compartiments',p.layout+' '+(sewing?'Depuis le bord gauche brut, marque les séparations à 11, 16, 19, 22 et 27 cm. Les trois premières poches font 12 cm de profondeur. Dans les trois dernières, trace un fond à 7, 8 et 9 cm respectivement sous l’ouverture.':'Pars de la ligne de couture à 1 cm du bord gauche. Si un objet est trop court, remonte le fond de sa case par une couture horizontale.')+' Bâtis et vérifie les volumes. Vide les poches puis pique les lignes sur la poche et la doublure uniquement. Renforce chaque entrée par un aller-retour.'],
      ...(sewing?[['Fixer le petit rabat','Ferme les deux faces du ruban. Le haut du rabat arrive à 2 cm au-dessus de l’ouverture. Pique son bord haut sur la doublure à 2 puis 5 mm. Vérifie que la boîte entre et ressort facilement.']]:[]),
      ['Installer les liens','Fais un petit ourlet à une extrémité de chaque lien. Superpose les deux bouts bruts au repère du bord droit, longueurs vers le centre. Fixe-les à 5 mm du bord par plusieurs passages. Épingle les longueurs loin des coutures.'],
      ['Assembler le corps','Pose la toile sur la doublure, endroit contre endroit, poches et liens à l’intérieur. Pique le tour à 1 cm en laissant 12 cm ouverts dans le haut du rabat intégré. Dégarnis les angles sans couper le fil et retourne.'],
      ['Terminer et enrouler','Rentre les marges, repasse et surpique le tour à 3 mm pour fermer l’ouverture. Marque le pli à '+p.fold+' cm du haut fini. Range les accessoires, rabats le haut, roule de gauche à droite et noue les liens sans forcer.']
    ];
    return `<button type="button" class="ghost" data-page="bonus">← Projets bonus</button>
    <section class="lessonhead section"><div><span class="eyebrow">Pochettes enroulables · Débutant avancé</span>${badge}<h1>${p.icon} ${p.title}</h1>
    <p>${p.description} À plat, ${p.size} cm. Prévois ${sewing?'2 à 3 h':'1 h 30 à 2 h 30'}.</p></div></section>
    <section class="card section"><h2>À savoir</h2><p>${p.safety}</p><p>${p.layout}</p></section>
    <section class="card section"><h2>Fournitures pour une pochette</h2><p>${p.fabric}</p><ul>
    <li>Extérieur et doublure de ${p.cut} cm chacun.</li><li>Poche de ${p.pocket} cm.</li>
    <li>Deux liens en sergé de ${p.tie} × 1,5 cm et fil polyester assorti.</li>
    ${sewing?'<li>Deux rectangles de 11 × 8 cm et les deux faces d’un ruban autoagrippant à coudre de 2 × 1,5 cm.</li>':''}</ul></section>
    <section class="card section"><h2>Patron à taille réelle</h2><p>Imprime les pages <strong>${p.pages}</strong> en A4 à 100 %, sans ajustement. Mesure le carré de 5 cm puis assemble les feuilles bord à bord. Les marges de 1 cm et l’ourlet sont compris.</p>${link(p)}</section>
    <section class="card section"><h2>Montage pas à pas</h2><ol>${steps.map(([t,s])=>`<li class="section"><strong>${t}</strong><p>${s}</p>${photo(t)}</li>`).join('')}</ol></section>
    <section class="card section"><h2>Variante</h2><p>${p.variant}</p>${chef?'':`<h2>Photos à prendre</h2><p>Pièces découpées, broderie éventuelle, ${sewing?'petit rabat et fermeture, ':''}ourlet, tracé des cases, coutures, fixation des liens, montage avant retournement, pochette garnie puis roulée.</p>`}</section>`;
  }
  const routes=badge=>Object.fromEntries(projects.map(p=>[p.id,()=>render(p,badge('bonus',p.id))]));
  window.Fil52Rouleaux={projects,cards,routes};
})();