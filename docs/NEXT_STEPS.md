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
- [ ] Reproduire le risque de renouvellement concurrent des sessions observé dans `app.js`, puis concevoir un correctif multi-onglets avant de modifier le mécanisme.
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


## Recontrôle des têtes actuelles — 28 décembre 2026
- [x] PR #7 — tête `34b48e3568c35aded68ab82fddec99632d537d4c`, workflow `52372316831` : succès.
- [x] PR #8 — tête `6223bd3ad28a48fa34d2ca287b8134967b5bc2bb`, workflow `52380513797` : succès.
- [x] PR #9 — tête `c33f8cd2169793093d5347a194e7d8872f38fb57`, workflow `52388569418` : succès.
- [x] PR #10 — code testé au commit `1258e5f9f44d68b86526dbddde8038627d31819b`, workflow `52391914078` : succès. La tête actuelle `cdb52be0821ba074d25d28ca57e53ff366b79cb9` ajoute uniquement de la documentation ; le workflow ne se relance pas sur ces seuls fichiers.
- Les quatre PR sont toujours ouvertes, en brouillon et non fusionnées au dernier contrôle. Pour la PR #10, les derniers commits après le code testé sont documentaires uniquement.
- Aucun de ces résultats ne remplace les essais sur Android, les tests multi-comptes ou la validation runtime Supabase.
- La vérification de l'URL publique par l'outil de consultation n'a pas abouti ; cela ne permet pas de conclure que le site est hors ligne. Le contrôle navigateur réel reste à faire.


## Consolidation de validation — 29 décembre 2026
- [x] Regrouper les évolutions du centre de matchs, du thème, des événements, du compte à rebours, de l'Auth, des avatars et du service worker dans la PR #16.
- [x] Exécuter node --check app.js et node --test tests/*.test.mjs dans GitHub Actions : 44 tests réussis, 0 échec.
- [x] Vérifier les workflows push et pull request de la branche consolidée.
- [x] Fermer les PR redondantes après reprise de leurs changements dans #16.
- [ ] Effectuer une validation fonctionnelle sur un téléphone Android réel : navigation, affichage, formulaires, installation PWA, reprise après perte de réseau.
- [ ] Tester plusieurs comptes et onglets dans un environnement Auth de test, y compris expiration, changement de compte et déconnexion.
- [ ] Valider les requêtes du centre de matchs avec des données de test et confirmer les permissions Supabase sans toucher à la production.
- [ ] Reprendre séparément la documentation de règles de compétition de la PR #12 et le prototype analytique/calendrier des PR #5/#13.
- [ ] Corriger les points RLS/RPC confirmés uniquement après reproduction et validation dédiée.
