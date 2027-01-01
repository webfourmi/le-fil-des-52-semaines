/* Bibliothèque éditoriale des fiches techniques illustrées. */
(function(root){
'use strict';
const records=Object.freeze([
 Object.freeze({
  id:'sous-doublure',
  title:'La sous-doublure',
  subtitle:'Une épaisseur en plus pour plus de tenue',
  description:'Définition, différences avec la doublure et l’entoilage, pose en six étapes, choix des tissus, avantages et inconvénients.',
  keywords:'sous doublure sous-doublure doublure entoilage épaisseur tissu renfort bati batir robe veste vêtement transparence tenue organza batiste voile flanelle popeline finition',
  image:'./assets/techniques/sous-doublure.webp',
  alt:'Fiche illustrée La sous-doublure : définition, différences avec la doublure et l’entoilage, pose en six étapes, choix des tissus, avantages et inconvénients.'
 }),
 Object.freeze({
  id:'doublure',
  title:'La doublure en couture',
  subtitle:'Fiche technique · Couture vestimentaire',
  description:'Définition, différences avec la sous-doublure et l’entoilage, étapes de réalisation d’une doublure, choix des tissus, aisance, avantages et inconvénients.',
  keywords:'doublure doubler doublé doublée couture vestimentaire sous-doublure sous doublure entoilage veste robe manteau jupe fourreau aisance ourlet parementure encolure manches tissu intérieur viscose cupro coton soie polyester doublure en fourreau',
  image:'./assets/techniques/doublure.jpg',
  alt:'Fiche illustrée La doublure en couture : définition, comparaison avec la sous-doublure et l’entoilage, montage en six étapes, choix des tissus, avantages et inconvénients.'
 }),
 Object.freeze({
  id:'ourlet-invisible',
  title:'L’ourlet invisible',
  subtitle:'Technique ma machine · Janome Cherry 21',
  description:'Ourlet invisible avec le pied G : réglages E ou F, pliage, couture, repassage avec pattemouille, avantages, limites et dépannage.',
  keywords:'ourlet invisible janome cherry 21 machine pied G point E point F réglages tension longueur pli accordéon surfilage repassage pattemouille linge humide protection anti lustrage pli ourlet envers jupe pantalon robe',
  image:'./assets/techniques/ourlet-invisible-v2.webp',
  alt:'Deuxième version de la fiche illustrée Ourlet invisible avec ma Janome Cherry 21 : réglages, pied G, six étapes, coupe, avantages, limites et dépannage.'
 }),
 Object.freeze({
  id:'applique-invisible', title:'Le point d’appliqué invisible', subtitle:'Appliqué à bords rentrés · Couture à la main', description:'Fixer un motif de tissu sur un fond sans laisser de marge apparente. Cette technique est idéale pour les feuilles du quilt hawaïen, les fleurs et autres formes appliquées.', keywords:'appliqué applique invisible bords rentrés needle turn couture main hawai hawaï patchwork motif feuille point courbe pointe', image:'./assets/techniques/applique-invisible.webp', alt:'Illustration en six étapes : préparer le bord, rentrer la marge, sortir dans le pli, piquer dans le fond, avancer et soigner la pointe.', steps:['Tracer le contour fini du motif et ajouter environ 5 mm de marge pour le modèle hawaïen. Poser et bâtir le motif sur le tissu de fond.','Rentrer une courte portion de la marge sur l’envers du motif avec la pointe de l’aiguille. Maintenir le repli sans l’étirer.','Faire remonter l’aiguille dans le pli ; cacher le nœud sous le motif.','Piquer dans le fond juste à côté du point de sortie, au ras du pli. Avancer de 2 à 3 mm sous le fond et prendre un ou deux fils du pli en ressortant.','Répéter avec un fil assorti et une tension souple. Sur une courbe, rentrer la marge progressivement ; si nécessaire réduire le surplus sans entamer le tracé.','À une pointe, réduire prudemment l’excédent, rentrer les deux marges et rapprocher les points de part et d’autre de la pointe. Arrêter le fil sous le motif.'], source:'https://www.internationalquiltmuseum.org/sites/default/files/wysiwyg/applique_tutorial_for_fabric_art_web.pdf'
 })
]);
root.Fil52Techniques={list:()=>records};
})(globalThis);
