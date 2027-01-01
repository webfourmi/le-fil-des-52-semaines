# Reprise 1.7.7 — Pochon à coulisse

Base : 763723bc492d640085346e85b9a3326db5cf16dc (1.7.6).

- Deux planches validées par Webfourmi, conservées à 1024 × 1536, WebP qualité 96.
- Étapes 5 et 7 : schémas agrandissables, six photos réelles conservées.
- Repère corrigé à 5 cm, replis 1 + 2 cm, piqûre à 2 mm, parcours détaillés en sens opposé. Patron et nombre d’étapes inchangés. Suivi personnel inchangé.
- Cache, notes de version et détection PWA synchronisés.

## Tests
- PASS : node --check des trois scripts et des scripts intégrés à index.html ; node tests/pochon-coulisse.test.cjs (6 photos, 2 planches, repères et trajets, cache et version, validation et autres cours). Contrôle des deux fichiers WebP 1024 × 1536 : PASS. Installation réelle sur mobile non testée.

## Reprise
Vérifier une fois le déploiement Pages 1.7.7 et l’affichage des deux planches dans le cours 6. Vérifier le zoom et le mode hors connexion sur mobile réel. Ne pas republier si commit présent.
