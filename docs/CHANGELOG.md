# Ascendia — Journal des changements

Ce journal commence avec les éléments retrouvés dans le contexte de travail. Il ne prétend pas remplacer l'historique Git.

## 2026-12-29
- Documentation uniquement : ajout des décisions confirmées sur la fenêtre de 48 heures par rencontre, le compte à rebours, la capture obligatoire pour chaque résultat, la validation par l'adversaire et l'escalade des contestations à l'organisateur.
- Documentation uniquement : ajout d'« Ascendia Live » comme fonctionnalité future. Les lives restent facultatifs et chaque joueur pourra diffuser son écran. Aucun fournisseur vidéo ni coût n'est engagé.
- Documentation uniquement : précision que les décorations sont liées aux fêtes et événements identifiés, sans adaptation saisonnière automatique générique.
- Ajout des photos de profil et des illustrations originales des gemmes à la liste des fonctionnalités futures.
- Aucun code applicatif, paramètre Supabase, donnée de production ou déploiement n'a été modifié dans cette étape.

- Bêta événementielle : retrait des anciens styles génériques de saisons et retour au thème neutre hors fête/événement, proposé sur la branche de la PR #5. La PR #13 ajoute cinq tests statiques ; CI `52478806946` : succès. Ces modifications restent en branches de proposition, non fusionnées et non déployées.
- Vérification CI des têtes actuelles des PR #7 à #11 : cinq workflows terminés avec succès. Les essais Android et revues complémentaires restent ouverts.
- Aucun changement de production ni de configuration/donnée Supabase.

- Cartographie des dépendances PR #5 et #7 à #13 : huit PR signalées fusionnables par GitHub au dernier contrôle ; chaînes #8 → #9 → #10, #11 sœur de #10 sur la base #9, #13 dépendante de #5. Chevauchements documentaires identifiés (CHANGELOG.md / NEXT_STEPS.md). Aucun merge effectué.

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


## 29 décembre 2026 — Correction CSS de la bêta événementielle
- Revue du HTML de la branche #13 : détection d'une séquence `\\n` littérale dans la feuille de style avant `.topbar`, susceptible de perturber l'analyse CSS.
- Correction reportée sur les branches des PR #5 et #13.
- Ajout d'un test de non-régression dans `tests/beta-event-calendar.test.mjs`.
- CI finale réussie : workflow `52480937683`, job `beta-event-checks` terminé avec succès après la correction et l'ajout du test de non-régression.
- Aucune validation Android, fusion, publication ou modification de production effectuée.


## 29 décembre 2026 — Revue du compte à rebours des matchs
- Inspection du code de la PR #8 : la page `Mes matchs` affiche actuellement `deadline_at` comme date/heure formatée, sans compte à rebours vivant.
- Écart enregistré dans `NEXT_STEPS.md` et `TECHNICAL_STATUS.md` : affichage jours/heures/minutes/secondes, gestion des échéances absentes/expirées et tests de rafraîchissement restent à faire.
- Aucun code applicatif, aucune donnée Supabase et aucun déploiement modifiés pendant cette revue.
