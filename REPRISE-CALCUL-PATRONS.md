# Reprise — correctif 1.3.99 (26 décembre 2026)

## Diagnostic
Version source 1.3.98, commit a79f56a58865a8cc7ae99c506dadc92ae413a7ed.
Les deux modèles intégrés (chemise et cotte) partagent assets/medieval-shirt.js.
Le formulaire utilisait la validation native d'un input number avant le submit :
une valeur invalide peut supprimer l'événement submit, sans message applicatif au clic.
Une modification non encore validée laissait l'ancien aperçu imprimable.
Ce sont des défauts de code identifiés, pas une reproduction sur l'appareil réel.

## Correctif et périmètre
Validation explicite, point/virgule décimale, retour d'erreur près du bouton,
suppression immédiate de l'ancien aperçu, choix de fiche protégé, longueur vide
reprenant celle de la fiche. Aucune écriture de mensurations par ce calculateur ;
aucune migration IndexedDB. Géométrie des patrons inchangée. Aucun ajout de tailles
M/L/XL : les modèles actuellement publiés utilisent des fiches de mensurations ;
les références réelles et la gradation devront être validées séparément.

## Tests réalisés localement
- node --check assets/medieval-shirt.js assets/pwa.js sw.js (individuellement) : OK.
- node tests/pattern-calculator-unit.cjs : OK, 48 combinaisons de planches HTML
  A4/A0 pour 2 vêtements, 3 morphologies fictives et 4 longueurs, erreurs et
  non-mutation des fiches.
- Tests navigateur : non exécutés localement ; Chromium/Playwright ne dispose
  pas de binaire exécutable. Les PDF réels, la navigation mobile et le cycle PWA
  restent à confirmer par la CI dédiée, avec le dépôt complet.

## Prochain point de reprise
1. Consulter le workflow « Calculateurs historiques - validation » de la PR brouillon.
2. Corriger toute régression, notamment les exports A4/A0 (MediaBox, carré 50 mm),
   les profils, les largeurs 390 et 1280 px, le hors-ligne et la mise à jour sans perte.
3. Vérifier les résultats sur le téléphone de l'utilisatrice si possible.
4. Attendre l'accord explicite avant fusion et publication GitHub Pages ;
   ne rien installer sur le site en production pour l'instant.
5. Après fusion autorisée, vérifier le cache fil52-shell-v1.3.99 et l'affichage
   des nouveautés une seule fois après acceptation de la mise à jour.

## Premier essai de CI
Run 52000902482 : tests unitaires et syntaxe OK ; Chromium a démarré mais
le scénario historique s'est arrêté sur l'ancien bouton d'identité « Viera ».
Les quatre scénarios navigateur ont été actualisés pour le formulaire de prénom,
le parcours historique et la confirmation de mise à jour existants.
Relancer la CI et vérifier les résultats complets avant toute fusion.

## Deuxième essai de CI
Run 52001395069 : tests unitaires et syntaxe OK ; le scénario chemise
mobile a franchi la création de fiche, le calcul et les saisies invalides,
la longueur décimale et la valeur de secours. Arrêt sur le sélecteur
Playwright exact « Personne », dont le label englobe les options du menu.
Sélecteur remplacé par le nom stable du champ. La CI poursuit désormais
chaque parcours indépendamment même si un autre échoue.

## Troisième essai de CI
Run 52001594624 : les quatre parcours chemise/cotte à 390 et 1280 px
sont réussis, avec PDF Chromium A4/A0, MediaBox et pagination, carré
témoin, erreurs, choix des fiches et hors ligne. Les tests complémentaires
ont échoué sur des attentes du scénario : alignement horizontal à 320 px
alors que la barre est prévue pour revenir à la ligne ; champ Prénom
ambigu avec le bouton avatar ; dialogue des nouveautés déjà ouvert
automatiquement. Les tests ont été adaptés à ces comportements existants.
Le test PWA avait déjà confirmé la première installation sans perte de
saisie et la proposition de mise à jour sans rechargement forcé.

## Validation finale — 26 décembre 2026
Run 52001872528, commit testé 7430e05d46c9be4247c682a8a8574a6511c3d994 :
SUCCÈS (toutes les étapes de la CI dédiée).
- 48 combinaisons HTML A4/A0, valeurs et intégrité des fiches ; syntaxe OK.
- Chemise et cotte : 4 parcours (390 et 1280 px), PDF réels A4/A0,
  MediaBox, pagination, carré test 50 mm, saisie invalide, sélection et hors ligne.
- Collection : navigation, recherche et liens à 320, 390 et 1280 px.
- Mensurations : 19 illustrations, 5 fiches, modification, duplication,
  suppression, profils isolés, export, restauration et ancien format.
- PWA : commande d'installation explicite, pas de rechargement forcé,
  note personnelle conservée après mise à jour, première installation intacte.
- Tests Chromium simulés ; aucun essai physique sur téléphone/imprimante.
- Aucune migration des données ; photos/atelier de broderie non modifiés,
  mais pas de test exhaustif indépendant de chaque type de donnée.
- Prochain point : attendre validation explicite de la PR brouillon n°87 ;
  vérifier les éventuels autres contrôles GitHub, fusionner uniquement
  avec autorisation, puis contrôler la publication Pages et réaliser un
  essai utilisateur (sauvegarde préalable recommandée).

## Contrôles généraux du dépôt hors périmètre
Sur le commit validé par la CI dédiée, plusieurs anciens workflows sont
encore rouges. Les logs des jobs 160783789866 (article médiéval),
160783789967 (apparence) et 160783788927 (navigation) confirment
l'attente obsolète du bouton « Viera », remplacé sur main avant ce
correctif. Les autres échecs n'ont pas tous été audités. Ne pas les
ignorer : examiner les contrôles requis et obtenir l'accord de
l'utilisatrice sur le traitement de cette dette de tests avant fusion.

## Reprise du 30 décembre 2026 — adaptation à 1.4.0
Main 736b41372663b9d43c9c1299f66d485d83dd5bd2 a reçu indépendamment les versions
1.3.99 (retrouver la mise à jour) puis 1.4.0 (photos de L’atelier du chef,
accueil et broderie). La PR #87 était en conflit. Résolution à partir de
l'arbre main, sans écraser ses nouveaux fichiers ni revenir à l'ancien
bandeau. Version proposée 1.4.1 ; ancien calculateur et cache invalidés.
Le test PWA de main (point rouge, « Plus tard », installation explicite)
est conservé, avec vérification du titre de la version courante.
Tests locaux : 48 combinaisons OK, syntaxe JS OK.
Prochain point : relancer le workflow dédié sur ce nouvel arbre et vérifier
les anciens scénarios de tests avant de demander l'accord de fusion.

### Mise à niveau des scénarios généraux
37 fichiers de tests activés par les workflows ont reçu le nouveau parcours
d'identification (prénom puis profil), sans modifier les assertions métier.
Le test de broderie est synchronisé avec 1.4.1 (88 versions conservées)
et ajouté à la CI dédiée ; le test Kyoto utilise le nouveau numéro.
Syntaxe des 39 scripts modifiés : OK. Le dépôt local ne contient pas tous
les assets, le test de broderie complet est donc à exécuter sur GitHub.
Les scénarios historiques peuvent encore avoir des attentes antérieures
aux refontes d'interface ; ne pas assimiler un test rouge à un défaut
du calculateur sans inspecter son journal.

### Validation 1.4.1 (30/12/2026)
Commit testé 2800d6a1058b1e89b602ab1fa2ba4c71f7bb4fd6, run dédié 52633623302 : SUCCÈS.
48 combinaisons HTML ; 172 contrôles broderie ; quatre parcours chemise/cotte
avec PDF A4/A0, échelle, pagination, sélection des fiches et hors ligne.
Navigation historique à 320/390/1280 px, 19 illustrations de mesure,
cinq fiches, export/restauration ancienne et courante, point rouge et carnet
préservé après installation explicite. Run Kyoto 52633623492 : SUCCÈS.
Le contrôle global compte 3 jobs verts et 20 rouges sur ce commit.
Les journaux montrent des attentes anciennes : 52 entrées sans cours 0,
ancienne barre de navigation, 2 pictos Voyage au lieu de 4, ancien écran
de projets personnels, ancienne fenêtre automatique de nouveautés, ancienne
migration de prénom, ancien cours de marque-page et choix d'article masqué.
Le diff applicatif par rapport à main est limité au moteur des patrons
et à l'identification 1.4.1 de la PWA. Les anciens scénarios ne sont pas
tous validés ; ne pas présenter cette version comme une validation globale.
Les quatre scénarios d'articles historiques sont adaptés à la navigation et
au statut éditorial actuels, sans modifier l'article ni ses patrons.
