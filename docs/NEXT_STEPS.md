# Ascendia — Prochaines étapes

Point de reprise établi le 28 décembre 2026. Réordonner après chaque session selon les résultats vérifiés.

## Priorité 1 — Finaliser l'audit de référence
- [ ] Comparer les 11 migrations enregistrées avec le schéma et les contraintes actuels.
- [ ] Terminer l'examen en lecture seule des paramètres Supabase Auth.
- [ ] Vérifier la cohérence des appels frontend avec les tables, colonnes, RPC et politiques existantes.
- [ ] Auditer les RPC restantes et confirmer les contrôles de statut actif pour toutes les actions joueur.
- [ ] Évaluer la minimisation de l'accès organisateur à profile_private.
- [ ] Évaluer le risque d'énumération des pseudos et codes de parrainage avant authentification.
- [ ] Vérifier la cohérence des appels frontend avec les tables, colonnes, RPC et politiques existantes.
- [ ] Distinguer risque confirmé, risque théorique et faux positif.
- [ ] Vérifier l'état actuel de la branche main et les commits récents avant toute intervention.

## Priorité 2 — Tests non destructifs
- [ ] Vérifier l'accessibilité publique du site.
- [ ] Tester l'installation PWA, le service worker et le mode hors ligne sur Android.
- [ ] Tester le centre de matchs avec deux comptes de test autorisés.
- [ ] Vérifier les parcours non financiers et les erreurs d'interface.
- [ ] Préparer une matrice de tests reproductibles avec résultats et captures/logs non sensibles.
- [ ] Vérifier les accès RLS/Storage avec des comptes de rôles différents dans un environnement de test.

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