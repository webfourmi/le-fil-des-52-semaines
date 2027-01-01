# Reprise — Navigation 1.7.4 (01/01/2027)
Base GitHub : main 9cbded19c8859c305c583b15ca5221637beeb654.
- Accueil : deux boutons côte à côte ; Mon atelier ouvre le journal existant ; Histoires à coudre sous ces boutons. Les dernières publications sont déplacées vers Histoires à coudre.
- Histoires : liens vers les derniers articles validés de chaque catalogue, titres recentrés. Statuts éditoriaux inchangés.
- Bonus : 15 projets, 3 Noël, 12 Divers (aucun projet bonus Halloween ou Pâques dans ce catalogue). Favoris existants. Dernier consulté prioritaire, ordre du catalogue conservé pour les autres.
- Reprise par profil intégrée à fil52.progress.v1 ; accès rapide vers cours Couture/Patchwork, broderie à la main/machine, crochet, techniques, bonus et histoires.
- PWA : version 1.7.4, cache et historique de mise à jour synchronisés.
## Vérifications
- `node tests/navigation-1.7.4.cjs` : réussi (catégories, favoris, recherche, priorité, isolation, sérialisation, cohérence PWA).
- Syntaxe JS (script inline extrait de index.html, sw.js, assets/pwa.js) : réussie.
- `git diff --check` : réussi avec fins CRLF autorisées.
- Test navigateur Playwright mobile : bloqué, binaire Chromium absent. Aucun résultat visuel ni test complet hors ligne ne peut être déclaré.
## Prochain point
Après publication GitHub Pages, vérifier la 1.7.4 depuis le téléphone : accès depuis accueil, lecture des deux articles, filtres bonus, réouverture des cours et des fiches, notification et installation PWA. Confirmer l'affichage mobile et la persistance après relance. Les catégories vides restent disponibles pour les futurs projets.
