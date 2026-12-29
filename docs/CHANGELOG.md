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

## 28 décembre 2026 — Bêta analytique et calendrier festif
- Sur la branche `feature/beta-analytics-holidays`, ajout d'indicateurs fictifs V/N/D et du taux de victoire dans l'espace joueur.
- Ajout de courbes de démonstration pour le taux de victoire, l'évolution des joueurs et l'activité des rencontres, avec calculs de variation en pourcentage.
- Retrait du sélecteur d'ambiance de l'espace joueur ; aperçu des événements placé dans l'espace organisateur.
- Remplacement du caractère « A » provisoire par un SVG vectoriel tracé depuis la référence du logo fournie.
- Ajout d'une première logique de fêtes à dates fixes et de Pâques ; Ramadan et Tabaski restent des événements lunaires à programmer/valider annuellement.
- Ces écrans restent une simulation locale : aucun chiffre ne provient de Supabase et aucune donnée réelle n'est modifiée.
- Contrôle syntaxique JavaScript réussi et contrôles statiques listés dans la PR. Aucun test Android réel effectué.
