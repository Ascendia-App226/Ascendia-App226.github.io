# Ascendia — Prochaines étapes

Point de reprise établi le 29 décembre 2026. Réordonner après chaque session selon les résultats vérifiés.

## Priorité 1 — Stabiliser les branches et l'interface
- [x] Revoir l'effet de la PR #4 : les styles génériques hiver/printemps/été/automne ont été retirés dans la branche de correction de la bêta (PR #5/#13). La correction est proposée, mais `main` n'est pas encore modifié.
- [x] Vérifier les résultats CI des PR #7 à #11 sur les commits actuels : succès confirmé pour chacune. Les tests manuels Android et la revue des dépendances/risques restent à faire avant toute fusion.
- [x] Ajouter des contrôles automatisés dédiés au calendrier de la bêta dans la PR #13 : 5 tests statiques ont passé la première CI. Une anomalie CSS (séquence `\\n` littérale avant `.topbar`) a ensuite été repérée, corrigée dans les branches #5 et #13, et un test de non-régression ajouté ; CI finale du commit `f6b2b82525b54d2f277281a048bdd355d4048367` réussie (workflow `52480937683`). Le rendu Android, les dates officielles annuelles et l'intégration finale restent à vérifier.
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


## Vérification des dépendances GitHub — 29 décembre 2026
- [x] Vérifier les bases et têtes des PR #5 et #7 à #13 : toutes les comparaisons de commits sont en avance sur leur base sans retard ; GitHub signale actuellement les huit PR comme fusionnables.
- [x] Identifier les chaînes : #8 → #9 → #10 ; #11 est une branche sœur de #10, toutes deux basées sur #9 ; #13 dépend de #5 ; #7 et #12 sont indépendantes au niveau applicatif mais touchent des fichiers de documentation communs.
- [x] Repérer les chevauchements documentaires : CHANGELOG.md et NEXT_STEPS.md sont modifiés par plusieurs PR. Une intégration devra être séquencée et relue pour ne pas écraser les entrées.
- [ ] Après autorisation de fusion, intégrer les branches dans un ordre contrôlé, résoudre les éventuels conflits de documentation et relancer les tests sur la branche résultante.
- [ ] Vérifier les comportements réels sur Android ; l'état « fusionnable » de GitHub ne vaut pas validation fonctionnelle.

## Conditions avant toute modification
- Comprendre l'existant et son impact.
- Faire une sauvegarde ou utiliser une branche dédiée quand cela est pertinent.
- Demander l'accord avant une modification destructive, un changement de production, une dépense ou un changement de comportement produit.
- Après modification, tester puis vérifier le diff et le commit.
- Mettre à jour CHANGELOG.md et le présent fichier.

## Limites
Les tâches de cette liste ne constituent pas une autorisation de mettre en service des mécanismes financiers, d'inscription payante ou de récompenses. Les aspects réglementaires, d'âge, financiers et de protection des utilisateurs nécessitent des validations appropriées distinctes.


## Revue complémentaire — centre de matchs
- [ ] Afficher un compte à rebours vivant jusqu'à `deadline_at` sur chaque match (jours, heures, minutes, secondes), et non uniquement une date limite formatée. La PR #8 affiche actuellement `Date limite :` via `fmtDate()` ; le compte à rebours validé reste donc à implémenter et tester.
- [ ] Définir l'affichage des échéances nulles/expirées et vérifier que le compte à rebours s'arrête proprement à zéro sans modifier le statut du match.
- [ ] Ajouter des tests unitaires du calcul de durée restante et un test de mise à jour/arrêt du compteur lors du changement de vue.
