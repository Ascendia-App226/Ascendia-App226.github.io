# Ascendia — Matrice de tests non financiers

Matrice de vérifications locales pour les évolutions de session. Les tests simulés ne remplacent pas les essais avec Supabase Auth et un navigateur réel.

## Renouvellement de session — 28 décembre 2026

| ID | Scénario | Résultat | Méthode |
|---|---|---|---|
| AUTH-01 | Quatre requêtes simultanées partagent un seul renouvellement | Réussi | Test Node avec Auth simulé |
| AUTH-02 | Déconnexion pendant un renouvellement en cours | Réussi | Test Node : la session reste déconnectée |
| AUTH-03 | Nouvelle connexion pendant un ancien renouvellement | Réussi | Test Node : l'ancien résultat ne remplace pas la nouvelle session |
| AUTH-04 | Refus Auth et erreur réseau | À tester | Test navigateur/Auth simulé complémentaire requis |
| AUTH-05 | Expiration et déconnexion sur Android réel | À tester | Appareil réel requis |

Les tests AUTH-01 à AUTH-03 valident la logique isolément, pas l'intégration complète avec Supabase Auth.
