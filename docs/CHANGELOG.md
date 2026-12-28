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

## 28 décembre 2026 — Correctif PWA v5
- Cache du service worker porté à `asc-v5` pour invalider les anciennes entrées.
- Mise en cache dynamique uniquement des réponses réussies et non opaques ; une erreur d'écriture du cache ne bloque pas la réponse réseau.
- Fallback `index.html` limité aux navigations ; un asset CSS/JS absent hors ligne ne reçoit plus du HTML.
- Les requêtes Supabase et les méthodes autres que GET restent hors cache.
- Tests automatisés simulés réussis : 404, 200, CSS hors ligne, JS manquant, navigation de secours, contournement Supabase et POST.
- Tests réels Android encore requis.

 
## 28 décembre 2026 — Tests reproductibles et audit RPC
- Ajout de `tests/service-worker.test.mjs` avec sept tests Node intégrés au runner natif.
- Ajout de `.github/workflows/tests.yml` pour exécuter les tests lors des pull requests.
- Contrôle SQL en lecture seule : les 15 RPC trouvées dans le frontend principal existent dans le schéma ; vérification de plusieurs garde-fous d'autorisation.
- Confirmation que les sources SQL des 11 migrations Supabase ne sont pas présentes dans le dépôt consulté.
- PR #7 reste non fusionnée ; l'exécution GitHub Actions doit encore être confirmée.

- Revue SQL en lecture seule des 38 fonctions SECURITY DEFINER : inventaire des privilèges et examen des principales RPC joueur, match et organisateur.
- Aucun contournement d'autorisation évident relevé dans les définitions examinées ; tests croisés réels encore nécessaires.


## 28 décembre 2026 — Renforcement des tests PWA
- Ajout de trois scénarios : réponse opaque non mise en cache, échec d'écriture Cache API sans perte de la réponse réseau, et contrôle d'un domaine de polices Google.
- La première exécution des 10 tests a révélé une hypothèse erronée dans le test du domaine tiers (9 réussites, 1 échec). Le test a été corrigé ; le commit corrigé `b6a6c4781c28067501af02eb7f08363880b5440b` a ensuite passé GitHub Actions (job `service-worker-tests`, succès).
- Aucun changement de `main`, du service Supabase ou du déploiement public.
