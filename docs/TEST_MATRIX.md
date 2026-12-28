# Ascendia — Matrice de tests non financiers

Matrice de vérifications locales pour les évolutions de session. Les tests simulés ne remplacent pas les essais avec Supabase Auth et un navigateur réel.

## Renouvellement de session — 28 décembre 2026

| ID | Scénario | Résultat | Méthode |
|---|---|---|---|
| AUTH-01 | Quatre requêtes simultanées partagent un seul renouvellement | Réussi | Test Node avec Auth simulé |
| AUTH-02 | Déconnexion pendant un renouvellement en cours | Réussi | Test Node : la session reste déconnectée |
| AUTH-03 | Nouvelle connexion pendant un ancien renouvellement | Réussi | Test Node : l'ancien résultat ne remplace pas la nouvelle session |
| AUTH-04 | Refus Auth 4xx | Réussi | Test Node avec réponse Auth simulée |
| AUTH-05 | Expiration et déconnexion sur Android réel | À tester | Appareil réel et Auth réel requis |
| AUTH-06 | Deux refresh tokens de sessions successives se chevauchent | Réussi | Test Node : chaque appel attend sa propre promesse |
| AUTH-07 | Erreur réseau pendant le refresh | Réussi | Test Node : la session est conservée |
| AUTH-08 | Erreur Auth 5xx | Réussi | Test Node : la session est conservée |
| AUTH-09 | Ancien refresh refusé après une nouvelle connexion | Réussi | Test Node et GitHub Actions, 8 tests réussis |
| AUTH-10 | Ancien logout terminé après une nouvelle connexion | Réussi | Test Node et GitHub Actions, 8 tests réussis |

Les tests AUTH-01 à AUTH-04 et AUTH-06 à AUTH-08 valident la logique isolément, pas l'intégration complète avec Supabase Auth.

## Limites et validation avant fusion

- Le test Node ne remplace pas un essai navigateur réel.
- Aucun test de connexion/expiration/déconnexion sur Android avec Supabase Auth réel n'est déclaré effectué.
- La PR reste non fusionnée tant que les contrôles requis ne sont pas terminés.
- Le workflow GitHub Actions exécute `node --test tests/auth-refresh.test.cjs` sur les changements concernés. Dernière exécution vérifiée : run 52371126107, 8 tests réussis, 0 échec.
