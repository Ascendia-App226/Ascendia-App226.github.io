# Ascendia — Journal des changements

Ce journal commence avec les éléments retrouvés dans le contexte de travail. Il ne prétend pas remplacer l'historique Git.

## 2026-12-28
- Consolidation initiale de la documentation durable du projet.
- Le dépôt avait précédemment fait l'objet d'un nettoyage de doublons : `index (1).html`, `index (2).html`, `index .html`, `icon-192 (1).png`, `icon-512 (1).png`, `logo (1).png` et `manifest (1).webmanifest`.
- Vérification rapportée après nettoyage : les fichiers principaux étaient toujours présents et les fichiers originaux avaient les mêmes SHA que les doublons correspondants.
- Audit statique frontend et audit Supabase en lecture seule réalisés. Constats consignés dans [TECHNICAL_STATUS.md](TECHNICAL_STATUS.md).
- Aucun changement de production Supabase effectué pendant l'audit décrit.

## 2026-12-30
- Branche `fix/pwa-cache-safety`, PR #30 : correction du service worker.
- Le cache ne conserve plus les réponses HTTP en erreur ni les réponses `no-store`.
- Le fallback vers `index.html` est limité aux navigations hors ligne ; les fichiers statiques absents ne reçoivent plus une page HTML en secours.
- L'activation supprime uniquement les anciens caches préfixés `asc-`.
- Ajout d'un test Playwright pour le cache du shell, les 404 non mises en cache et le fallback de navigation hors ligne.
- Tests navigateur : en cours au moment de cette entrée. Aucun changement Supabase ni déploiement sur `main`.
- Commit : `78ae8f5`, `833f207`, `f8d8a04`.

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