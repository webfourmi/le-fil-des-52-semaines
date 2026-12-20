(() => {
  'use strict';
  const source = 'https://www.mondialtissus.fr/tissu-jacquard-souvenirs-kyoto-multicolore-364594.html';
  const projects = [
    {id:'kyotoTableau', title:'Tableau textile Kyoto', icon:'🖼️', description:'Un jacquard tendu sur châssis, en paysage, sans couture.', keywords:'kyoto japon jacquard décoration cadre tableau maneki neko'},
    {id:'kyotoSac', title:'Sac à ouvrage Kyoto', icon:'🧶', description:'Un cabas doublé avec une poche intérieure pour les crochets et les ciseaux.', keywords:'kyoto japon jacquard couture crochet sac ouvrage poche'},
    {id:'kyotoTrousse', title:'Trousse zippée Kyoto', icon:'✂️', description:'Une trousse doublée à coudre dans les chutes du sac ou du tableau.', keywords:'kyoto japon jacquard couture trousse fermeture zip chutes'}
  ];
  const needle = 'Sur la B79, commence avec une aiguille de couture Jeans 90/14 (130/705 H‑J) et du fil polyester tout usage. Fais un essai sur les mêmes épaisseurs. Si les points sautent aux surépaisseurs, essaie une Jeans 100/16 sans forcer.';
  const fiches = {
    kyotoTableau: {
      time:'Sans couture', size:'120 × 80 cm en paysage', cut:'1 rectangle de jacquard de 130 × 90 cm pour un châssis peu profond. Vérifie que le rabat de 5 cm couvre la tranche et laisse de la prise au dos.',
      supplies:['Châssis nu de 120 × 80 cm, de préférence avec traverse', 'Agrafeuse manuelle et agrafes adaptées au bois', 'Règle, ciseaux, papier pour le cadrage', 'Cadre fin en bois clair sans vitre (facultatif), attache et fixation murale adaptées'],
      steps:[
        ['Cadrer','Étends le coupon sans tirer. Déplace un gabarit de 120 × 80 cm pour centrer le chat et garder la carpe au-dessus. Marque le contour visible, puis les rabats.'],
        ['Préparer','Coupe le rectangle à 130 × 90 cm. Pose-le endroit contre la table, centre le châssis au dos.'],
        ['Tendre','Agrafe une fois au milieu de chaque côté en alternant les côtés opposés. Poursuis du centre vers les coins, par paires, en lissant le jacquard sans déformer le motif.'],
        ['Finir','Replie les angles à plat et agrafe-les au dos. Vérifie de face que le motif est droit et que les bords ne gondolent pas. Ajoute, si tu veux, un cadre compatible avec l’épaisseur du châssis.']
      ]
    },
    kyotoSac: {
      time:'Couture | Point droit', size:'42 × 44 cm environ, à plat', cut:'Coupe 2 rectangles de 44 × 46 cm en jacquard, 2 identiques en doublure et un rectangle de poche de 26 × 20 cm en doublure. Marges de 1 cm incluses.',
      supplies:['Coton uni pour la doublure et la poche', '2 sangles de 60 cm, largeur 25 à 30 mm', 'Pinces, fil polyester, aiguille de couture Jeans'],
      steps:[
        ['Placer le dessin','Choisis un motif lisible sur une face et garde les deux panneaux dans le même sens. Surfile les bords du jacquard s’ils s’effilochent.'],
        ['Préparer la poche','Fais un double rentré de 1 cm sur le haut. Replie les côtés et le bas de 1 cm, puis pique ces trois côtés sur l’endroit d’une doublure. Une piqûre verticale peut séparer les crochets des ciseaux.'],
        ['Assembler les deux sacs','Pique les côtés et le fond de chaque paire, endroit contre endroit, à 1 cm. Laisse 12 à 15 cm non cousus au fond de la doublure.'],
        ['Poser les anses','Sur chaque face extérieure, centre les extrémités d’une sangle à 10 cm des bords latéraux finis. Bâtis à 5 mm du bord haut, anses rabattues vers le bas et sans torsion.'],
        ['Fermer','Glisse le sac extérieur à l’endroit dans la doublure à l’envers. Pique tout le haut à 1 cm en renforçant les passages sur les sangles. Retourne par l’ouverture, ferme celle-ci puis surpique le haut.']
      ]
    },
    kyotoTrousse: {
      time:'Couture | Pied à fermeture', size:'23 × 14 cm environ, à plat', cut:'Coupe 2 rectangles de 25 × 16 cm en jacquard et 2 identiques en doublure. Marges de 1 cm incluses.',
      supplies:['Fermeture nylon au mètre, environ 25 cm, et un curseur', 'Coton de doublure, pinces, fil polyester', 'Aiguille de couture Jeans et pied à fermeture'],
      steps:[
        ['Préparer','Choisis un éventail ou un daruma sur le devant. Monte le curseur et bâtis les deux extrémités du zip pour éviter qu’il ne sorte.'],
        ['Monter le zip','Place le zip endroit contre endroit sur un grand bord de jacquard. Place par-dessus la doublure, endroit contre l’envers du zip. Pique à 1 cm avec le pied adapté. Répète sur l’autre côté du zip, puis surpique les tissus repliés à l’écart des dents.'],
        ['Fermer les contours','Ouvre le zip à moitié. Mets les deux extérieurs endroit contre endroit, idem pour les doublures. Pique le pourtour à 1 cm en laissant 8 cm dans le fond de la doublure. À la jonction du zip, tourne doucement à la main et évite de piquer sur une butée dure.'],
        ['Retourner','Dégarnis les angles, retourne par la doublure puis par le zip. Referme le fond de doublure et vérifie que le curseur coulisse sans prendre le tissu.']
      ]
    }
  };
  function render(id, badge) {
    const p = projects.find(x => x.id === id), f = fiches[id];
    return `<button class="ghost" type="button" data-page="bonus">← Projets bonus</button>
    <section class="lessonhead section"><div><span class="eyebrow">Mini-collection · Souvenirs Kyoto</span>${badge}<h1>${p.icon} ${p.title}</h1><p>${p.description}</p><p><strong>${f.size}</strong> · ${f.time}</p></div></section>
    <section class="card section"><h2>Un métrage pour les trois</h2><p>Prévois <strong>1,80 m en laize de 140 cm</strong>, ou 2 m si tu veux plus de choix pour placer les dessins. Le fournisseur annonce un retrait de 4 % : prélave si tu souhaites laver tes ouvrages, puis remesure. Dispose toutes les pièces avant de couper : tableau d’abord, panneaux du sac côte à côte, puis rectangles de trousse dans les chutes.</p><p>Le raccord est de 72 cm dans la longueur. Choisis le cadrage dans le tissu réel plutôt que de compter sur un emplacement précis du motif. <a href="${source}" target="_blank" rel="noopener noreferrer">Fiche du jacquard Souvenirs Kyoto</a>.</p></section>
    <section class="card section"><h2>Matériel et coupe</h2><ul>${f.supplies.map(x=>`<li>${x}</li>`).join('')}</ul><p><strong>Coupe :</strong> ${f.cut}</p>${id==='kyotoTableau'?'':`<p class="tip">${needle}</p>`}</section>
    <section class="card section"><h2>Pas à pas</h2><ol>${f.steps.map(([title,body])=>`<li class="section"><strong>${title}</strong><p>${body}</p></li>`).join('')}</ol></section>
    <section class="card section"><h2>Les deux autres projets</h2><div class="actions">${projects.filter(x=>x.id!==id).map(x=>`<button type="button" class="secondary" data-page="${x.id}">${x.title}</button>`).join('')}</div></section>`;
  }
  window.Fil52Kyoto = Object.freeze({projects, render});
})();
