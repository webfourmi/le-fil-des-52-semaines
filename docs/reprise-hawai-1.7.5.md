# Reprise 1.7.5 — Hawaï et appliqué invisible

Date : 1 janvier 2027. Base : main ea2611388aa7baf655c8e4114924acf887d4cdb0 (1.7.4).

## Phase intégration (Sol, raisonnement moyen)
- Article historique validé ; modèle pratique non testé sur tissu, conservé en cours d’écriture.
- Deux planches Hawaï et fiche technique originale à pleine résolution, converties en WebP haute qualité ; patron PDF vectoriel 1:1, carré témoin 50 mm.
- Lien Projet → Couture/Techniques : sélection ciblée, mémorisation récente, historique de navigation ; accès au patron depuis Patchwork/Patrons. Article référencé comme dernier voyage validé.
- Sources muséales liées plutôt que copier des photos de droits non confirmés. Guide technique : International Quilt Museum, Appliqué Tutorial for Project Walk Together.
- Cache et notes 1.7.5, mécanisme existant conservé, aucune migration de données.

## Tests réels
- node tests/hawai-applique.test.cjs : PASS (fiche, article, gestionnaire de redirection simulé, simulation conservation des notes, cache, versions et retour d'un article existant).
- node --check sur scripts modifiés et scripts inline : PASS.
- PDF : A4 210 × 297 mm, carré témoin 50 × 50 mm : PASS.
- Images WebP validées : 1054 × 1492, 1055 × 1491 et 1024 × 1536 : PASS.
- Playwright/Chromium : BLOQUÉ, binaire Chromium absent dans le conteneur. Pas de test visuel mobile ni d'installation hors ligne en navigateur réel à ce stade. Ne pas déclarer ces tests réussis.

## Point de reprise
Après mise à jour de la référence main, vérifier la publication GitHub Pages et ouvrir la PWA sur téléphone : Histoires à coudre → dernier voyage Hawaï → étape 4 → lien technique → bouton retour ; vérifier l’agrandissement et les favoris puis l’installation V1.7.5 et le fonctionnement hors ligne. Faire un essai textile réel avant de retirer le statut en cours d’écriture du projet.
