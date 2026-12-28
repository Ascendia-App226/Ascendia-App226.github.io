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

## 28 décembre 2026 — Reprise technique
- Ajout sur branche dédiée de deux vues joueur en lecture seule : `Ma poule` (classement via `pool_standings`) et `Mes matchs` (journées, adversaire, score et échéance).
- Les vues filtrent d'abord la saison dont le statut est `playing` et n'exposent aucune action d'écriture.
- Contrôle syntaxique JavaScript par analyse V8 réussi. Les tests d'interface et les requêtes en session réelle restent à effectuer.
- Le correctif du service worker reste séparé sur `maintenance/sw-cache-success-only`, non fusionné et non validé sur navigateur.
