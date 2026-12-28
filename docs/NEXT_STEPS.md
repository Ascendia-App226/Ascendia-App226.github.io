# Ascendia — Prochaines étapes

Point de reprise établi le 28 décembre 2026. Réordonner après chaque session selon les résultats vérifiés.

## Priorité 1 — Finaliser l'audit de référence
- [ ] Comparer les 11 migrations enregistrées avec le schéma et les contraintes actuels.
- [ ] Terminer l'examen en lecture seule des paramètres Supabase Auth.
- [ ] Faire corriger de façon cohérente le contrôle du statut actif dans les cinq RPC de match identifiées, puis tester avec comptes actifs/suspendus avant tout déploiement.
- [ ] Étudier le durcissement `search_path=''` des fonctions SECURITY DEFINER avec noms qualifiés, après tests de non-régression.
- [ ] Obtenir les fichiers sources des 11 migrations enregistrées pour comparer l'historique à l'état réel ; aucun dossier de migrations n'apparaît dans l'arborescence GitHub `main` consultée.
- [ ] Évaluer la minimisation de l'accès organisateur à profile_private.
- [ ] Évaluer le risque d'énumération des pseudos et codes de parrainage avant authentification.
- [ ] Distinguer risque confirmé, risque théorique et faux positif.
- [x] Vérifier l'état actuel des PR #7 et #8 et leurs commits de tête : les deux restent ouvertes, en brouillon, non fusionnées et fusionnables au contrôle du 28 décembre 2026.

## Priorité 2 — Tests non destructifs
- [ ] Vérifier l'accessibilité publique du site.
- [ ] Tester l'installation PWA, le service worker et le mode hors ligne sur Android.
- [ ] Tester le centre de matchs avec deux comptes de test autorisés.
- [ ] Vérifier les parcours non financiers et les erreurs d'interface.
- [ ] Vérifier les accès RLS/Storage avec des comptes de rôles différents dans un environnement de test.
- [x] Créer une matrice de tests reproductibles avec résultats et limites : [TEST_MATRIX.md](TEST_MATRIX.md).

## Priorité 3 — Préparation de la maintenance
- [ ] Établir une stratégie de sauvegarde et de restauration vérifiable.
- [ ] Documenter les environnements et la procédure de déploiement.
- [ ] Évaluer MFA et la sécurité des comptes organisateurs.
- [ ] Documenter la surveillance et la gestion des incidents.

## Conditions avant toute modification
- Comprendre l'existant et son impact.
- Faire une sauvegarde ou utiliser une branche dédiée quand cela est pertinent.
- Demander l'accord avant une modification destructive, un changement de production, une dépense ou un changement de comportement produit.
- Après modification, tester puis vérifier le diff et le commit.
- Mettre à jour CHANGELOG.md et le présent fichier.

## Limites
Les tâches de cette liste ne constituent pas une autorisation de mettre en service des mécanismes de paiement, d'inscription payante ou de récompenses. Les aspects réglementaires, d'âge, financiers et de protection des utilisateurs nécessitent des validations appropriées distinctes.


## Contrôle CI consolidé — 28 décembre 2026
- [x] PR #7 : workflow `Ascendia checks`, exécution `52372316831`, terminée avec succès sur le commit de tête `34b48e3568c35aded68ab82fddec99632d537d4c`.
- [x] PR #8 : workflow `Ascendia app checks`, exécution `52379521761`, terminée avec succès sur le commit de tête `9c07a50074403222aee4e2d48a6be232373c5e67` ; les étapes de syntaxe JavaScript et de tests Node sont réussies.
- [x] Historique Supabase relu : 11 migrations enregistrées, de `20261222155038` à `20261227102600`. Les sources SQL ne sont toujours pas présentes dans l'arborescence GitHub consultée, donc la comparaison complète n'est pas possible.
- [ ] Tests réels Android, multi-comptes et restauration : toujours en attente d'un appareil, de comptes de test et d'un environnement adapté.
- Les deux PR restent ouvertes, en brouillon et non fusionnées. Aucun déploiement ni changement Supabase n'a été effectué.


## Contrôle du renouvellement de session — 28 décembre 2026
- [x] Correctif isolé sur la branche `fix/auth-refresh-coordination` : coordination des appels simultanés dans un onglet.
- [x] Utilisation du verrou navigateur Web Locks lorsqu'il est disponible ; relecture de la session persistée après acquisition du verrou pour éviter un second refresh si un autre onglet a déjà renouvelé le jeton.
- [x] Synchronisation de l'état local lors des changements de session provenant d'un autre onglet.
- [x] Ajout de tests de régression pour les appels simultanés, deux onglets sérialisés, la réutilisation d'une session fraîche et la récupération après une rotation concurrente.
- [x] CI GitHub Actions `52393693403` réussie sur le commit `ead2645e0aafcfbc2d77752447d137b7af7f66f5` : syntaxe JavaScript et 19 tests Node réussis, dont les quatre nouveaux tests de renouvellement.
- [ ] Vérifier le comportement sur un navigateur Android réel et sur un navigateur ne prenant pas en charge Web Locks. Sans Web Locks, la protection garantie est limitée aux appels simultanés du même onglet.
- Aucun changement de production ou de Supabase.
