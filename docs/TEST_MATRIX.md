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

## Correctif de concurrence — 28 décembre 2026

| ID | Scénario | Résultat attendu | Méthode |
|---|---|---|---|
| AUTH-06 | Deux refresh tokens de sessions successives se chevauchent | Chaque appel attend sa propre promesse ; l'ancien résultat ne remplace pas la session courante | Test Node avec Auth simulé |
| AUTH-07 | Erreur réseau pendant le refresh | La session est conservée pour permettre une nouvelle tentative | Test Node avec fetch simulé |
| AUTH-08 | Refus Auth 4xx | La session concernée est invalidée | Test Node avec réponse simulée |

Le fichier `tests/auth-refresh.test.cjs` contient les tests exécutables. Le workflow GitHub Actions les lance sur la branche et sur les PR ciblant `main`. Le résultat CI doit être vérifié avant toute fusion.
