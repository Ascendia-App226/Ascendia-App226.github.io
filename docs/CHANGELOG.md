# Ascendia — Journal des changements

Ce journal commence avec les éléments retrouvés dans le contexte de travail. Il ne prétend pas remplacer l'historique Git.

## 2026-12-28
- Consolidation initiale de la documentation durable du projet.
- Le dépôt avait précédemment fait l'objet d'un nettoyage de doublons : `index (1).html`, `index (2).html`, `index .html`, `icon-192 (1).png`, `icon-512 (1).png`, `logo (1).png` et `manifest (1).webmanifest`.
- Vérification rapportée après nettoyage : les fichiers principaux étaient toujours présents et les fichiers originaux avaient les mêmes SHA que les doublons correspondants.
- Audit statique frontend et audit Supabase en lecture seule réalisés. Constats consignés dans [TECHNICAL_STATUS.md](TECHNICAL_STATUS.md).
- Aucun changement de production Supabase effectué pendant l'audit décrit.

## Format à utiliser
Pour chaque nouvelle entrée, préciser :
- date ;
- fichiers ou composants concernés ;
- changement effectué ;
- raison ;
- tests réalisés et résultats ;
- limites ou risques restants ;
- commit GitHub si disponible.

Ne consigner que les changements réellement effectués. Ne pas confondre une proposition avec une modification.

## 28 décembre 2026 — Renouvellement de session (branche de travail)
- Ajout d'un renouvellement mutualisé du jeton : les requêtes concurrentes partageant le même refresh token attendent une seule requête Auth.
- Un résultat de renouvellement ancien ne peut plus restaurer une session après déconnexion ni écraser une nouvelle connexion.
- Le changement reste isolé sur `feature/auth-refresh-single-flight`, sans modification de `main` ni des paramètres Supabase.
- Tests Node/GitHub Actions : 8 scénarios réussis, 0 échec (run 52371126107). Les scénarios incluent concurrence, changement de compte, erreurs réseau/Auth, ancien refresh et ancien logout.
- À compléter : tests navigateur réel et Android avec Supabase Auth avant fusion.


## 28 décembre 2026 — Revue complémentaire Auth (branche de travail)
- Correction d'une course entre deux renouvellements de sessions différentes : les promesses sont désormais isolées par refresh token.
- Ajout de tests Node exécutables et d'un workflow GitHub Actions couvrant concurrence, changement de session, erreur réseau et refus Auth.
- GitHub Actions a confirmé 8 tests réussis et 0 échec (run 52371126107). La PR demeure non fusionnée.
