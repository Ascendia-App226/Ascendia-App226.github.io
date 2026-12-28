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
## Reprise après le contrôle du 28 décembre 2026
- [ ] Vérifier le déploiement GitHub Pages de la 0.3.0 depuis un navigateur accessible.
- [ ] Faire un test Android réel : installation, démarrage, mise à jour, hors-ligne, reconnexion.
- [ ] Tester le changement de photo avec un compte de test autorisé, sans utiliser de données d'identité réelles.
- [ ] Construire les écrans de poule, matchs et détail de match, en commençant par l'affichage en lecture seule.
- [ ] Construire l'écran organisateur de litiges et ses contrôles d'accès.
- [ ] Vérifier la cohérence des appels frontend avec les colonnes et RPC Supabase.
- [ ] Examiner toutes les fonctions SECURITY DEFINER avant d'envisager une ouverture publique.
- [ ] Évaluer la réduction des possibilités d'énumération sur les deux RPC accessibles à anon.
- [ ] Vérifier la configuration Auth par un accès approprié au tableau de bord.
- [ ] Tester les scénarios d'erreur, les permissions et les états vides sans déclencher d'opérations financières.
### Correctif en attente
- Le service worker corrigé est sur maintenance/sw-cache-success-only. Il reste à relire, tester sur navigateur, puis faire approuver avant toute fusion dans main.

## Résultats de la revue complémentaire du 28 décembre 2026
- [x] Vérifier la branche principale et les fichiers présents : dépôt public, branche par défaut main, fichiers principaux présents, aucun doublon suffixé à la racine.
- [x] Confirmer la version source : 0.3.0 dans app.js; le déploiement public reste à confirmer.
- [x] Inventorier les RPC appelées par le frontend : aucune RPC de poule, match ou score n'est encore appelée.
- [x] Vérifier les définitions de confirm_score, dispute_score, pool_standings et les deux RPC accessibles à anon.
- [x] Inventorier les 11 migrations connues dans Supabase.
- [ ] Récupérer et versionner proprement les migrations source, puis comparer avec le schéma réel.
- [ ] Ajouter une protection anti-concurrence au renouvellement de session après création de tests automatisés.
- [ ] Vérifier les limites et erreurs de la compression photo.
- [ ] Effectuer les tests réels navigateur/Android, photo et multi-compte.
- [ ] Faire relire les fonctions SECURITY DEFINER restantes par une personne compétente.
- [ ] Décider avec validation appropriée si l'accès anonyme aux deux fonctions de vérification est nécessaire.


## Mise à jour — correctif service worker
- [x] Corriger la mise en cache des réponses HTTP en erreur.
- [x] Limiter le fallback HTML aux navigations afin de ne pas renvoyer index.html à la place d'un asset CSS/JS.
- [x] Exclure les réponses opaques du cache dynamique et ne pas laisser un échec d'écriture cache casser une réponse réseau valide.
- [x] Incrémenter la version du cache à `asc-v5` pour invalider les anciennes entrées.
- [ ] Tester l'installation, la mise à jour du worker et le mode avion sur un vrai navigateur Android.
