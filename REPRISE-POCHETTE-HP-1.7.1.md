# Pochette téléphone Harry Potter — 1.7.1
30 décembre 2026

Phase unique, complexité faible à moyenne (Sol, raisonnement moyen) : intégration des huit photos, validation éditoriale demandée, synchronisation PWA.

- Photos originales WebP 1152 × 1536, SHA Git vérifiés contre les fichiers reçus. Placement du dos photographié distinct de la variante devant. Encadré sur l’incident de broderie sans diagnostic affirmatif.
- Contrôles locaux réussis : syntaxe JS (module, PWA, SW et test), rendu du projet, 8 liens et images, validation dans index et éditions, versions synchronisées, cache et conservation des dimensions des deux variantes.
- Test Chromium tests/kyoto-projects.cjs enrichi : images décodées hors ligne à 390 et 1280 px, absence du badge dans catalogue et fiche, notes préservées, simulation de mise à jour. Voir résultats CI de la PR.
- Aucune migration des données personnelles.

Reprise : ajouter les photos du montage et de la pochette terminée si elles sont fournies ; contrôler le placement choisi sur la pièce réellement assemblée. Le projet est validé à la demande de l’utilisatrice, sans inventer des photos de couture.
