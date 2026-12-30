# Ascendia — Prochaines étapes

Point de reprise établi le 30 décembre 2026. Les constats vérifiés et les limites sont consignés dans le dépôt pour éviter les pertes entre conversations.

## Priorité 1 — Sécurité et Auth
- [x] Vérifier en lecture seule l'état Supabase, les 11 migrations, les tables publiques et l'activation RLS.
- [x] Vérifier que les rôles authenticated ne disposent pas de droits UPDATE directs sur profiles et profile_private.
- [x] Vérifier les ACL des fonctions SECURITY DEFINER : deux fonctions publiques anon, fonctions métier authenticated, fonctions de maintenance limitées à postgres.
- [ ] Revoir exhaustivement le corps de chaque fonction SECURITY DEFINER et ses appels imbriqués.
- [ ] Tester les refus d'accès avec identités fictives : joueur contre action organisateur, joueur A contre match de B, accès à profil privé tiers.
- [ ] Examiner la protection des mots de passe compromis et les réglages MFA sans modifier les comptes existants.

## Priorité 2 — PWA et parcours navigateur
- [x] Corriger le service worker pour ne mettre en cache que les réponses réussies, isoler les caches Ascendia et limiter le fallback HTML aux navigations.
- [ ] Valider le test PWA Playwright sur Chromium desktop et mobile.
- [ ] Vérifier l'accessibilité publique du site et l'installation PWA sur Android.
- [ ] Vérifier les parcours non financiers et les erreurs d'interface.
- [ ] Préparer une matrice de tests reproductibles avec captures/logs non sensibles.

## Priorité 3 — Livraison produit
- [ ] Vérifier de bout en bout les espaces joueur et organisateur sur les données de test autorisées.
- [ ] Vérifier tournois, inscriptions, tirages, matchs, scores, preuves, litiges et notifications.
- [ ] Terminer le module de communication connecté au backend, avec programmation et affiches.
- [ ] Établir une stratégie de sauvegarde/restauration et documenter les procédures de déploiement.

## Constats Supabase du 30 décembre
Voir [l'audit de sécurité en lecture seule](SECURITY_AUDIT_2026-12-30.md). Aucun changement de base de production n'a été effectué.

## Conditions avant toute modification
- Comprendre l'existant et son impact.
- Utiliser une branche dédiée pour les changements de code.
- Ne pas modifier la base de production ni déployer la racine sans autorisation explicite.
- Après modification, tester puis vérifier le diff et le commit.
- Mettre à jour CHANGELOG.md et le présent fichier.

## Limites
Aucune mise en service de paiements, inscriptions payantes ou récompenses n'est autorisée par ce suivi. Les aspects réglementaires, d'âge, financiers et de protection des utilisateurs nécessitent des validations appropriées distinctes.
