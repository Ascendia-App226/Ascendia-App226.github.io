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

## 2026-12-28 — Revue complémentaire et correctif PWA
- Vérification du dépôt main, du manifeste et de la version source 0.3.0.
- Confirmation que le frontend ne contient pas encore les écrans de poules, matchs et décision de litige, ni les appels RPC correspondants.
- Vérification en lecture seule des définitions de confirm_score, dispute_score, pool_standings, pseudo_available et referral_code_valid.
- Inventaire des fonctions SECURITY DEFINER et de leurs privilèges. Les alertes génériques ne sont pas assimilées à des failles confirmées.
- Constat : les 11 migrations sont présentes dans l'historique Supabase, mais aucun dossier de migrations n'est versionné dans le dépôt GitHub.
- Correctif du service worker préparé sur maintenance/sw-cache-success-only, avec vérification response.ok avant mise en cache.
- Pull request brouillon #1 ouverte, non fusionnée et non déployée : https://github.com/Ascendia-App226/Ascendia-App226.github.io/pull/1
- Tests réels Android, navigateur, photo et multi-compte non réalisés.
