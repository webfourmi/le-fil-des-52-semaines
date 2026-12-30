# Collection XIIIᵉ · 1.7.0 · 30 décembre 2026

Base fusionnée : 424812ad (1.6.0). Les exemples sont synthétiques, aucune mesure personnelle dans Git. Tous les modèles restent des prototypes de toile.

## Phase 1 — gradation et métrage
M/L/XL à partir d'une référence L choisie localement dans Mes fiches ou saisie manuellement pour les 25 modèles complémentaires. La chemise et la cotte utilisent la fiche existante. Incréments par mesure et par cran, non homothétiques ; dimensions du pied, longueurs finies, aisances et marges fixes. Le calcul ne modifie pas la fiche. Une gradation réelle doit être confirmée à l'essayage. Le métrage repose sur les enveloppes des pièces, toutes les quantités, orientation du biais, une épaisseur, laize utile après lavage ; réserve 10 cm et retrait longitudinal 5 % modifiables. Aumônière et escarcelle : tissus intérieur/extérieur séparés. Une laize trop étroite est signalée sans montant fictif. 
Tests : Node xiii-gradation (324 combinaisons), medieval-collection-unit (25 modèles A4/A0), xiii-geometry (60 tracés) réussis. 
Reprise : générer les planches à partir des solveurs et les quatre tenues, mettre à jour le dossier V9, puis tester navigateur et PWA.

## Phase 2 — atlas et dossier V10
27 planches de tracés calculés sur exemples fictifs, quatre silhouettes homme/femme (quotidien, travail, voyage, hiver). Le PDF de 50 pages comprend 32 pages V10 puis les 18 pages V9 d'archives. Les tableaux M/L/XL à 110/140/150 cm ne sont pas des prescriptions personnelles. Sources et historique antérieurs intégralement conservés ; aucune nouvelle affirmation historique. Génération reproductible par scripts/xiii-atlas.cjs et scripts/xiii-dossier.py avec la V9 source. Vérification : 27 planches, quatre tenues, 50 pages, contrôle du rendu visuel des planches et des contours. Reprise : version PWA 1.7.0 et parcours navigateur / PDF / hors-ligne.
