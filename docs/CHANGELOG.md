# Ascendia — Journal des changements

Ce journal commence avec les éléments retrouvés dans le contexte de travail. Il ne prétend pas remplacer l'historique Git.

## 2026-12-29
- Documentation uniquement : ajout des décisions confirmées sur la fenêtre de 48 heures par rencontre, le compte à rebours, la capture obligatoire pour chaque résultat, la validation par l'adversaire et l'escalade des contestations à l'organisateur.
- Documentation uniquement : ajout d'« Ascendia Live » comme fonctionnalité future. Les lives restent facultatifs et chaque joueur pourra diffuser son écran. Aucun fournisseur vidéo ni coût n'est engagé.
- Documentation uniquement : précision que les décorations sont liées aux fêtes et événements identifiés, sans adaptation saisonnière automatique générique.
- Ajout des photos de profil et des illustrations originales des gemmes à la liste des fonctionnalités futures.
- Aucun code applicatif, paramètre Supabase, donnée de production ou déploiement n'a été modifié dans cette étape.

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
