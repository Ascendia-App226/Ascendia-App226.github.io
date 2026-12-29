# Ascendia — Prochaines étapes

Point de reprise établi le 29 décembre 2026. Réordonner après chaque session selon les résultats vérifiés.

## Priorité 1 — Stabiliser les branches et l'interface
- [ ] Revoir l'effet de la PR #4 fusionnée dans `main` : vérifier que les ambiances saisonnières automatiques ne contredisent pas la règle validée des décorations liées aux fêtes et événements.
- [ ] Vérifier les PR #7 à #11 sur leurs têtes actuelles, leurs tests et leurs dépendances de branches avant toute proposition de fusion.
- [ ] Examiner la PR #5 : absence de workflow CI détectée sur sa tête actuelle ; ajouter des contrôles adaptés dans une branche dédiée après revue.
- [ ] Contrôler la cohérence visuelle du logo officiel, des gemmes et des divisions.
- [ ] Vérifier les parcours de navigation mobile et les vues joueur/organisateur.

## Priorité 2 — Finaliser l'audit technique en lecture seule
- [ ] Comparer les 11 migrations enregistrées avec le schéma et les contraintes actuels.
- [ ] Terminer l'examen en lecture seule des paramètres Supabase Auth.
- [ ] Vérifier la cohérence des appels frontend avec les tables, colonnes, RPC et politiques existantes.
- [ ] Examiner les points sécurité listés dans TECHNICAL_STATUS.md et distinguer risque confirmé, risque théorique et faux positif.

## Priorité 3 — Tests non destructifs
- [ ] Vérifier l'accessibilité publique du site.
- [ ] Tester l'installation PWA, le service worker et le mode hors ligne sur Android.
- [ ] Vérifier les parcours non financiers et les erreurs d'interface.
- [ ] Préparer une matrice de tests reproductibles avec résultats et captures/logs non sensibles.
- [ ] Concevoir et tester les règles de délais de 48 heures, de preuve obligatoire, de validation adverse et de litige dans un environnement fictif isolé.

## Priorité 4 — Préparation de la maintenance
- [ ] Établir une stratégie de sauvegarde et de restauration vérifiable.
- [ ] Documenter les environnements et la procédure de déploiement.
- [ ] Évaluer MFA et la sécurité des comptes organisateurs.
- [ ] Documenter la surveillance et la gestion des incidents.

## Fonctionnalités futures inscrites au cahier des charges
- [ ] Galerie « Ascendia Live » : lives facultatifs, diffusion possible par chacun des deux joueurs, visionnage des rencontres diffusées.
- [ ] Étude d'une solution vidéo externe et de ses coûts, sans abonnement ni engagement avant autorisation.
- [ ] Photos de profil des joueurs et affichage cohérent dans les classements, rencontres et profils.
- [ ] Illustrations originales des cinq gemmes de division.

## Conditions avant toute modification
- Comprendre l'existant et son impact.
- Faire une sauvegarde ou utiliser une branche dédiée quand cela est pertinent.
- Demander l'accord avant une modification destructive, un changement de production, une dépense ou un changement de comportement produit.
- Après modification, tester puis vérifier le diff et le commit.
- Mettre à jour CHANGELOG.md et le présent fichier.

## Limites
Les tâches de cette liste ne constituent pas une autorisation de mettre en service des mécanismes financiers, d'inscription payante ou de récompenses. Les aspects réglementaires, d'âge, financiers et de protection des utilisateurs nécessitent des validations appropriées distinctes.
