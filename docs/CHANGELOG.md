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

## 28 décembre 2026 — Centre de matchs, filtre joueur
- Ajout des vues joueur en lecture seule `Ma poule` et `Mes matchs` sur une branche issue du `main` courant.
- La requête `Mes matchs` filtre explicitement les lignes où le joueur connecté est `player_a` ou `player_b`, en plus du filtre de poule.
- Contrôles navigateur, relations PostgREST et affichage Android encore à effectuer ; aucune donnée de production modifiée.

## 28 décembre 2026 — Vérifications du centre de matchs
- Ajout d'un workflow GitHub Actions dédié : `node --check app.js` et tests Node du centre de matchs.
- Exécution CI du commit `9d1ac4ca7c0fac8cae8b72577911fd3df864183e` : succès ; analyse syntaxique et 4 tests de régression réussis.
- Vérification en lecture seule du schéma Supabase : les deux contraintes `matches_player_a_fkey` et `matches_player_b_fkey` existent et pointent vers `profiles(id)`.
- Point de sécurité à ne pas confondre : la politique RLS `matches_read` autorise aussi les membres d'une même poule via `my_pools()`. Le filtre de `Mes matchs` limite l'affichage côté application, mais ne constitue pas une isolation RLS des matchs entre membres d'une poule.
- Les essais avec deux sessions réelles et le rendu Android restent à faire. Aucun changement de politique RLS ni de données Supabase.
