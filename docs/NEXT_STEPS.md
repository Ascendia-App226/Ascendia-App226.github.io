# Ascendia — Prochaines étapes

Point de reprise établi le 28 décembre 2026. Réordonner après chaque session selon les résultats vérifiés.

## Priorité 1 — Finaliser l'audit de référence
- [ ] Comparer les 11 migrations enregistrées avec le schéma et les contraintes actuels.
- [ ] Terminer l'examen en lecture seule des paramètres Supabase Auth.
- [ ] Vérifier la cohérence des appels frontend avec les tables, colonnes, RPC et politiques existantes.
- [ ] Examiner les points sécurité listés dans TECHNICAL_STATUS.md et distinguer risque confirmé, risque théorique et faux positif.
- [ ] Vérifier l'état actuel de la branche main et les commits récents avant toute intervention.

## Priorité 2 — Tests non destructifs
- [ ] Vérifier l'accessibilité publique du site.
- [ ] Tester l'installation PWA, le service worker et le mode hors ligne sur Android.
- [ ] Vérifier les parcours non financiers et les erreurs d'interface.
- [ ] Préparer une matrice de tests reproductibles avec résultats et captures/logs non sensibles.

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

## Correctif service worker v5
- [x] Ne pas mettre en cache les réponses HTTP en erreur.
- [x] Réserver le fallback HTML aux navigations.
- [x] Exclure les réponses opaques du cache dynamique et tolérer les erreurs d'écriture cache.
- [x] Invalider l'ancien cache via `asc-v5`.
- [ ] Tester l'installation, la mise à jour du worker et le mode avion sur Android réel.


## Audit RPC et tests reproductibles
- [x] Comparer les noms des RPC utilisées par le frontend principal au schéma Supabase actuel.
- [x] Vérifier en lecture seule les contrôles d'autorisation des principales RPC sensibles examinées.
- [x] Ajouter des tests Node versionnés pour le service worker et un workflow CI dans la PR #7.
- [ ] Confirmer l'exécution CI de la PR #7.
- [ ] Reconstituer ou retrouver les 11 fichiers SQL de migration pour permettre une comparaison détaillée avec la base.
- [ ] Étudier la limitation anti-énumération de `pseudo_available` et `referral_code_valid`.


## Revue des fonctions SECURITY DEFINER
- [x] Inventorier les 38 fonctions et leurs privilèges anon/authenticated.
- [x] Examiner les contrôles d'identité et d'appartenance dans les RPC joueur et match.
- [x] Vérifier les contrôles organisateur dans les RPC d'administration examinées.
- [ ] Tester les autorisations avec deux comptes bêta distincts.
- [ ] Examiner les fonctions internes et les tâches planifiées séparément.
