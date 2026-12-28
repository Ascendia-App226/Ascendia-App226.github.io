# Ascendia — Matrice de tests non financiers

Dernière révision : 28 décembre 2026.

Cette matrice distingue les vérifications statiques effectuées des essais qui nécessitent un navigateur, un appareil ou un compte de test. Ne pas utiliser de vraies pièces d'identité, coordonnées de paiement ou données personnelles pour les essais.

## Résultats de cette passe

| ID | Contrôle | Résultat | Preuve / limite |
|---|---|---|---|
| S-01 | Dépôt principal et branche par défaut | Réussi | Dépôt accessible, branche main |
| S-02 | Fichiers racine et doublons suffixés | Réussi | Fichiers principaux présents, aucun doublon (1)/(2) à la racine |
| S-03 | Version source | Réussi | app.js déclare 0.3.0 |
| S-04 | Manifeste PWA | Réussi statiquement | standalone, portrait, icônes 192 et 512 |
| S-05 | Écrans poule/match | Non implémentés | Aucun écran ni appel RPC associé dans le frontend examiné |
| S-06 | Écran organisateur de litige | Non implémenté | Tuile présente, écran de décision absent |
| S-07 | Fonctions score/contestation | Contrôle SQL partiel réussi | Vérification d'identité et d'appartenance au match dans confirm_score et dispute_score |
| S-08 | RPC accessibles à anon | À traiter | pseudo_available et referral_code_valid retournent des booléens; essais répétés possibles |
| S-09 | Service worker | Correctif proposé | PR brouillon #1; pas fusionné, pas déployé |
| S-10 | Historique des migrations | Partiel | 11 versions dans Supabase, fichiers source absents du dépôt GitHub |
| S-11 | Site public | Non confirmé | L'outil de navigation n'a pas pu ouvrir l'URL; cela ne prouve pas une panne |
| S-12 | Auth détaillée | Non testé | Paramètres non exposés par les outils utilisés |


| S-13 | Tests automatisés versionnés | Non trouvés | Arbre GitHub consulté : pas de package.json, de dossier tests ni de workflow CI visible. Les tests antérieurs annoncés ne sont donc pas reproductibles depuis le dépôt actuel. |

## Tests à exécuter dans un vrai navigateur

### PWA
- [ ] Ouvrir le site en HTTPS et vérifier l'absence d'erreur de chargement.
- [ ] Vérifier que le service worker est installé et actif.
- [ ] Installer l'application depuis le navigateur Android.
- [ ] Fermer puis relancer l'application installée.
- [ ] Publier une version de test et vérifier que le client récupère les fichiers actualisés.
- [ ] Passer hors connexion : vérifier uniquement les écrans statiques mis en cache.
- [ ] Revenir en ligne : vérifier que l'application se rétablit sans recharger une ancienne page d'erreur.
- [ ] Vérifier qu'une réponse 404/500 n'est pas conservée dans le cache.

### Profil et photo
- [ ] Utiliser un compte de test dédié et une image non personnelle.
- [ ] Choisir une image depuis la galerie.
- [ ] Vérifier le recadrage, la compression, l'aperçu et l'enregistrement.
- [ ] Recharger l'application et vérifier que la photo est toujours affichée.
- [ ] Tester une image trop grande, un format non pris en charge et une annulation.
- [ ] Vérifier que l'échec d'upload laisse l'ancienne photo intacte.

### Accès et navigation
- [ ] Vérifier les états visiteur, compte en attente, compte actif et compte suspendu avec comptes de test prévus à cet effet.
- [ ] Vérifier les langues FR/EN.
- [ ] Vérifier le bouton retour, les erreurs réseau et le diagnostic.
- [ ] Vérifier les tailles d'écran étroites et les préférences de réduction des animations.
- [ ] Vérifier les permissions côté serveur avec deux comptes de test autorisés, sans accéder aux données de l'autre compte.

## Tests automatisés à ajouter avant de modifier l'authentification
- [ ] Plusieurs requêtes simultanées pendant l'expiration de session : un seul renouvellement doit être envoyé.
- [ ] Échec du renouvellement : la session doit être invalidée proprement.
- [ ] Déconnexion pendant un renouvellement en cours : une ancienne réponse ne doit pas rétablir la session.
- [ ] Expiration imminente avec réseau lent.
- [ ] Reprise après perte de réseau.

## Règles de test
- Ne pas effectuer d'opération financière ni de changement de configuration de production.
- Ne pas employer de données réelles de pièce d'identité, téléphone, adresse ou compte de paiement.
- Ne pas considérer un contrôle statique comme un test fonctionnel.
- Noter pour chaque essai : appareil/navigateur, version, étapes, résultat attendu, résultat observé et capture expurgée.


## Vérifications automatisées du correctif PWA — 28 décembre 2026

| ID | Scénario | Résultat | Méthode |
|---|---|---|---|
| PWA-01 | Une réponse HTTP 404 ne doit pas être mise en cache | Réussi | Test Node avec Cache API simulée |
| PWA-02 | Une réponse HTTP 200 doit être mise en cache | Réussi | Test Node avec Cache API simulée |
| PWA-03 | Une feuille CSS déjà mise en cache doit rester disponible hors ligne | Réussi | Test Node avec réseau simulé indisponible |
| PWA-04 | Un fichier JS absent hors ligne ne doit pas recevoir index.html | Réussi | Test Node : réponse réseau en erreur |
| PWA-05 | Une navigation hors ligne doit pouvoir utiliser index.html en cache | Réussi | Test Node avec navigation simulée |
| PWA-06 | Les appels vers *.supabase.co ne doivent pas être interceptés | Réussi | Test Node : absence de respondWith |
| PWA-07 | Les requêtes POST ne doivent pas être interceptées | Réussi | Test Node : absence de respondWith |
| PWA-08 | Installation, activation et mode avion sur Android réel | En attente | Nécessite un navigateur/appareil réel |

Les tests PWA-01 à PWA-07 valident la logique du script dans un environnement simulé. Ils ne prouvent pas le comportement d'un navigateur mobile réel.
