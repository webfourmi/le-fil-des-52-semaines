# Collection XIIIᵉ · version 1.6.0 · 30 décembre 2026

Base GitHub 709ee85, collection V1.5.0. Études converties en toiles d’atelier, statut « Projet en cours d’écriture ». Aucune donnée personnelle dans les exemples ou les calculs enregistrés.

## Lot 1 · braies et chausses
Tracé sur ligne de couture, marges parallèles, repères F, V, R, T, O, E. Ne pas importer la hauteur assise comme fourche complète. Pied symétrique à bout arrondi et talon géométrique, à confronter à l’empreinte en charge. La chausse courte a une couture devant pour conserver le talon intégré. Biais testé sur une chute du tissu réel.
Tests Node xiii-geometry OK, exemple braies 81 × 78 et 33 × 97 cm, trois allongements de biais par variante, contrôles des raccords et mesures incompatibles.
Reprise suivante sur les quatre surcots, puis coiffes et garde-corps. Référence du tracé et bibliographie dans les fiches et le dossier de conception V9.

## Lot 2 · quatre surcots
Calcul des demi-ellipses d’encolure jusqu’au passage de tête + 3 cm. Les manches montées à plat laissent 10 cm développés le long de la pente pour le gousset. Les versions sans manches ont des emmanchures courbes indépendantes.
Tests Node xiii-geometry OK, quatre variantes × deux aisances, trois refus par variante, exemple de la V9 recalculé par Pythagore. Reprendre sur les coiffes et le vêtement de voyage.

## Lot 3 · chaperon, cale, bonnet de type Sainte-Brigitte et garde-corps
Les guides de reconstitution de Guerriers du Moyen Âge, RowanTree Workshop et Cité d’Antan servent de comparaisons. Les courbes et le montage à six plis sont des interprétations de travail. Patron de garde-corps non doublé, ouverture sous le bras et capuche sur encolure.
Tests xiii-geometry OK, godets de 15 et 25 cm de pèlerine, deux arcades distinctes, fente arrière fixe, rectangle de coupe du bonnet 24 × 27 cm sur exemple, six plis et longueur de base de capuche contrôlés. Reprendre sur les planches, la laize, la navigation et la PWA.

## Lot 4 · intégration et mise à jour
Les douze nouvelles fiches complètent les 13 toiles de la V1.5.0. Les deux calculateurs chemise et cotte restent distincts. Placement indicatif sur une épaisseur, enveloppes sans imbrication, pas de rendement garanti. Contrôler le retrait, les lisières et les fournitures à part. Les hauteurs, pieds, arcades et mesures de vêtements restent transitoires. Aucun changement de stockage.
Contrôles locaux réussis le 30/12/2026 : géométrie des 12 variantes, 25 calculs, plans A4/A0, placement sur 150 cm et cas de laize insuffisante, 48 cas chemise/cotte et 172 contrôles broderie. Relecture des contours par planche de travail. Navigateur vérifié dans GitHub Actions, consulter le résultat attaché à la PR pour le dernier commit.
Reprise après déploiement : imprimer un carré de 5 cm à taille réelle sur l’imprimante de l’atelier. Bâtir les braies, contrôler taille et fourche en flexion puis raccorder les chausses. Noter les écarts avec le pied en charge et le biais réel. Relever les longueurs de manche sur la cotte, tester les trois coiffes et les plis de voyage. Conserver le statut de toile jusqu’à essayage et validation éditoriale. La gradation personnalisée, les photographies portées et la refonte du dossier PDF V9 restent séparées.

## Lot 5 · contrôle des courbes et fichier vectoriel
Une marge de 1 cm se recoupait près des épaules sur les petites encolures dos. La profondeur est recalculée pour que le rayon de courbure reste supérieur à la marge, tout en conservant le passage de tête. Contrôle bloquant des intersections sur les nouveaux panneaux. Les fichiers SVG individuels, avec 5 mm de dégagement autour du contour, sont téléchargeables depuis l’aperçu.
Tests locaux OK sur 60 jeux de dimensions, dont les petites encolures. Les 25 calculs, les plans A4/A0, les liens vectoriels et le placement ont été vérifiés au niveau du moteur. La PR conserve les résultats des parcours réels dans Chromium. Sur la personne, contrôler en priorité le talon, l’emmanchure et le passage de tête.
