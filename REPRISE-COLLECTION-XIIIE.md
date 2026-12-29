# Reprise — collection XIIIᵉ, version 1.5.0 (30/12/2026)

## Phase 1 — catalogue et prototypes
Base : dossier V9, chemise et cotte existantes V1.4.1.
27 entrées (2 existantes + 25 nouvelles) ; 13 tracés imprimables de toile et 12 études sans export. Aucun nouveau patron n’est validé physiquement.
Sources comparatives : Regia Anglorum, Evesham Women's Kit Guide 2019 (Angleterre, reconstruction régionale) ; TRC Leiden, Aumonière ; Cadw, Shoes and Bags. Ne pas généraliser à la France ni copier des patrons tiers. Les calculs géométriques sont originaux.
Le manteau emploie des secteurs de demi-cercle, encolure de longueur tour de cou + 4 cm, arc extérieur et marges 1 cm. Les liens ne doivent jamais comprimer. Les métrages sont à déterminer par placement réel sur la laize.

## Phase 2 — intégration
Navigation Costume historique > XIIIe siècle, tenue/genre/recherche, 5 catégories, liens profonds. Aucun changement de schéma/stockage des fiches ni des carnets. Mesures additionnelles saisies transitoirement ; la stature ne doit jamais alimenter automatiquement la hauteur d’un vêtement. M/L/XL personnel non inventé : à intégrer après reprise des véritables mesures L et validation de la gradation. La mise à jour est annoncée par notes PWA, cache V1.5.0.

## Tests locaux
- node tests/medieval-collection-unit.cjs : OK (25 modèles, 13 solveurs, 12 refus d'export, entrées et panneaux, 26 plans d'impression).
- node tests/pattern-calculator-unit.cjs : OK (48 cas chemise/cotte).
- node tests/broderie-machine.mjs : OK.
- Syntaxe de tous les scripts inline, module, tests : OK.
- Navigateur local indisponible : binaire Chromium manquant malgré le lanceur. CI GitHub nécessaire pour valider mobile, PDF A4/A0 et PWA. PR #90 ; commits catalogue et intégration déjà déposés. Ne pas fusionner si elle échoue.

## Premier passage CI — run 52638572448
- Chemise/cotte 390 et 1280 : OK ; recherche, navigation, bibliothèque et liens 320/390/1280 : OK ; mensurations et PWA : OK.
- Nouveau parcours : défaut d’import de la taille, corrigé en utilisant namedItem (le champ length entrait en collision avec la propriété length de la collection de contrôles HTML). Relancer CI.

## Deuxième passage CI — run 52639032425
- Tous les parcours existants OK ; 25 fiches et 13 calculs sur 320 px, données intactes, OK.
- Le scénario PDF a buté sur le contexte Playwright implicite (pas sur le patron) ; nouvelle page indépendante pour les impressions. Relancer.

## Prochain point de reprise
1. Consulter CI de la PR ; corriger toute régression et relancer.
2. Braies : raccorder les jambes et le gousset avec longueurs de couture contrôlées ; tester assis et marche. Puis chausses : contrôler biais, passage du talon, pied, genou, mollet, étrier.
3. Surcots : emmanchures, tête de manche, godets et coutures appariées pour les quatre variantes.
4. Chaperon, cale, bonnet de Sainte-Brigitte : toiles et contrôle des courbes ; gardecorps : datation et construction.
5. Pour chaque projet, vérifier une toile sur personne, la laize/métrage et les marges, prévoir photographies et demander la validation éditoriale ; gradation M/L/XL depuis les mesures L réelles de Madame et Monsieur.
6. Ajouter les planches illustrées pédagogiques, puis mettre à jour le dossier PDF V9.
