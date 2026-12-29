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

## 28 décembre 2026 — Audit des accès aux poules et classements
- Inspection en lecture seule des définitions, privilèges et politiques RLS de `my_pools()`, `pool_standings()`, `pool_standings_core()`, `pools`, `season_entries` et `matches`.
- `my_pools()` filtre les inscriptions par `auth.uid()`. `pool_standings()` exige une appartenance à la poule ou le rôle organisateur. `pool_standings_core()` n'est pas exécutable directement par anon ou authenticated.
- Les policies confirment une visibilité des matchs et inscriptions à l'échelle de la poule pour ses membres. Le filtre de `Mes matchs` reste un filtre d'interface.
- Vérification des privilèges de schéma : anon et authenticated n'ont pas CREATE sur `public`, malgré le `search_path=public` des fonctions examinées.
- Consultation du conseiller Supabase : alertes sur 30 fonctions SECURITY DEFINER exécutables par authenticated, deux fonctions de validation accessibles à anon et la protection des mots de passe compromis désactivée. Ces alertes nécessitent une revue individuelle ; elles ne prouvent pas à elles seules une faille dans les deux fonctions de classement examinées.
- Documentation technique mise à jour dans `docs/TECHNICAL_STATUS.md`.
- Aucun changement de production Supabase, de policy RLS ou de fonction SQL. Les tests réels avec deux sessions et la confirmation de la règle de visibilité restent en attente.
- Commit de documentation : `07f3c0a4f5bb491979559a99c657ed62529d888c`.


## 28 décembre 2026 — Vérification des validations publiques d'inscription
- Inspection des fonctions SQL `pseudo_available` et `referral_code_valid` ainsi que de leurs appels dans `app.js`.
- Confirmation : elles sont appelables par anon et renvoient un booléen. Elles servent à la validation préalable du pseudo et du code de parrainage avant authentification.
- Risque documenté : tests répétés possibles de pseudos et codes, sans limitation de débit constatée dans le corps SQL.
- La révocation simple d'anon risquerait de casser le parcours actuel ; une correction doit adapter le flux d'inscription et conserver la validation serveur.
- Aucun changement SQL, Auth ou frontend effectué. Analyse consignée dans `docs/TECHNICAL_STATUS.md`.
- Commit précédent de documentation sur l'audit poules/classements : `07f3c0a4f5bb491979559a99c657ed62529d888c`.

## 28 décembre 2026 — Revue des RPC de match
- Inspection des fonctions de score, litige, report, messagerie et administration de statut.
- Contrôles d'appartenance au match et d'organisateur présents dans les fonctions examinées.
- Incohérence documentée : certaines RPC de match mutantes ne revérifient pas le statut actif du compte, contrairement à `submit_score` et `send_match_message`. Risque conditionnel si une session reste valide après suspension.
- Correction proposée à l'étude : vérification serveur du statut dans toutes les RPC joueur concernées, puis tests avec comptes actifs/suspendus/non authentifiés.
- Aucun changement SQL ou production. Détail dans `docs/TECHNICAL_STATUS.md`.

## 28 décembre 2026 — Création de profil et parrainage
- Inspection du trigger `handle_new_user()`, du générateur de codes et des contraintes/index de `profiles`.
- Confirmation des protections d'unicité : index unique sur `lower(pseudo)` et contrainte UNIQUE sur `referral_code`.
- Points documentés : l'âge est contrôlé à partir d'une date déclarée dans les métadonnées client, ce qui ne constitue pas une preuve d'âge indépendante ; le trigger pourrait aussi retirer les espaces du code de parrainage pour normaliser les appels directs.
- Aucun changement SQL ou données. Détail dans `docs/TECHNICAL_STATUS.md`.

## 28 décembre 2026 — Extension de l'audit des RPC privilégiées
- Inventaire des 38 fonctions SECURITY DEFINER du schéma public et contrôle de leurs droits EXECUTE.
- Les fonctions administrateur examinées vérifient le rôle organisateur actif.
- Plusieurs fonctions joueur vérifient l'identité et la propriété des lignes sans vérifier le statut actif du profil (`choose_leftover_option`, `decline_promotion`, et certaines RPC de match déjà recensées). `reserve_seat` vérifie bien le statut actif.
- Les fonctions planifiées inspectées ne sont pas directement exécutables par anon/authenticated.
- Aucun changement de production ni modification SQL. Les constats sont détaillés dans `docs/TECHNICAL_STATUS.md`.

## 28 décembre 2026 — Revue complète RLS et Storage
- Vérification des 18 tables publiques : RLS activé sur chacune.
- Revue des policies et privilèges directs : accès de lecture généralement limité par propriétaire, participant, membre de poule ou organisateur.
- Point de confidentialité documenté : un organisateur actif peut lire toutes les lignes de `profile_private`, y compris des coordonnées et informations personnelles ; les mises à jour directes du joueur restent limitées à quelques colonnes.
- Vérification des policies Storage : avatars accessibles en lecture authentifiée/public selon configuration du bucket ; preuves privées, lecture propriétaire ou organisateur, écriture limitée au dossier UID.
- `match_reminders` conserve RLS sans policy et aucun droit API direct observé.
- Aucun changement de policies, grants, Storage ou données. Détails dans `docs/TECHNICAL_STATUS.md`.

## 28 décembre 2026 — Revue des tâches automatiques de match
- Inspection des fonctions de forfait, validation automatique de score et rappels.
- Confirmation : les fonctions planifiées examinées ne sont pas directement exécutables par anon/authenticated.
- Règle métier à confirmer : la détection de présence dans `apply_forfeits` se base sur l'existence d'un message dans le chat, pas sur une preuve de match joué.
- La table `match_reminders` possède une clé unique composite `(match_id, kind)`, qui empêche les doublons persistants.
- Aucun changement de code SQL, de planification ou de données. Détail dans `docs/TECHNICAL_STATUS.md`.

## 28 décembre 2026 — Revue frontend Auth
- Inspection du wrapper Auth maison dans `app.js` : inscription, connexion par mot de passe, déconnexion et renouvellement REST ; aucune intégration Google OAuth ou OTP email dans le frontend actuel.
- Session conservée dans localStorage ; risque XSS et concurrence de renouvellement documentés.
- Paramètres détaillés Supabase Auth non accessibles avec les outils disponibles. L'alerte de protection des mots de passe compromis désactivée est confirmée par le tableau de bord.
- Aucun changement Auth ou session effectué.

## 28 décembre 2026 — Précision sur les RPC de match
- Relecture intégrale des sept fonctions joueur de match.
- Confirmation : `accept_extension`, `confirm_score`, `decline_extension`, `dispute_score` et `request_extension` ne vérifient pas le statut actif du profil ; `submit_score` et `send_match_message` le vérifient.
- Constat documentaire uniquement : aucun appel de mutation ni changement de base.


## 28 décembre 2026 — Matrice de vérification
- Création de `docs/TEST_MATRIX.md` pour distinguer les tests automatisés, les constats d'audit en lecture seule et les vérifications manuelles encore en attente.
- Ajout des limites de preuve : les tests statiques ne prouvent pas le comportement runtime, et les simulations Node ne remplacent pas les essais Android ou multi-comptes.
- Suppression d'une tâche dupliquée dans `docs/NEXT_STEPS.md` et lien vers la matrice.
- Documentation uniquement ; aucun code applicatif, schéma Supabase, paramètre Auth ou déploiement modifié.
- Commit de création de la matrice : `63b9440c03cc6ddcd28d295ba450e9f565cb654a` ; commit de mise à jour des prochaines étapes : `d3a209bc6f07aed27895d9f23ea021e7e7680794`.


## 28 décembre 2026 — Vérification des privilèges et du contrôle de suspension
- Vérification directe des privilèges de schéma : les rôles API n'ont pas CREATE sur public ; seul postgres l'a.
- Reconfirmation sur les définitions actuelles : les sept RPC joueur de match vérifient auth.uid() et l'appartenance au match ; cinq ne contrôlent pas explicitement le statut actif, tandis que submit_score et send_match_message le font.
- Nuance ajoutée : EXECUTE pour authenticated n'est pas automatiquement une vulnérabilité ; le contrôle interne de chaque RPC détermine le risque. Le défaut identifié concerne la cohérence de la suspension.
- Recommandation de défense en profondeur : search_path vide et noms qualifiés pour les fonctions SECURITY DEFINER, après tests exhaustifs.
- Audit strictement en lecture seule. Aucun changement de privilèges ou de fonction.


## 28 décembre 2026 — Validation CI de la tête actuelle de la branche
- Vérification de l'exécution GitHub Actions déclenchée par pull request sur le commit `c015626b88ca9779c187ab46367d4588b3f5f389`.
- Le job `app-checks` est terminé avec succès : installation de Node, contrôle `node --check app.js` et exécution de `node --test tests/*.test.mjs`.
- Aucun avis de revue GitHub ni fil de commentaire de revue n'est enregistré sur la PR #8 au moment du contrôle.
- Cette réussite confirme les contrôles automatisés configurés, pas le rendu navigateur/Android, le comportement multi-comptes ou la sécurité runtime Supabase.


## 28 décembre 2026 — Consolidation finale des vérifications CI
- Recontrôle de la tête de PR #7 : workflow `Ascendia checks` (exécution `52372316831`) terminé avec succès sur `34b48e3568c35aded68ab82fddec99632d537d4c`.
- Recontrôle de la tête de PR #8 : workflow `Ascendia app checks` (exécution `52379521761`) terminé avec succès sur `9c07a50074403222aee4e2d48a6be232373c5e67`, y compris `node --check app.js` et `node --test tests/*.test.mjs`.
- Relecture de l'historique Supabase : 11 versions de migration enregistrées ; les sources SQL ne figurent toujours pas dans le dépôt consulté.
- Mise à jour de `docs/NEXT_STEPS.md` et `docs/TEST_MATRIX.md` pour refléter les états réellement vérifiés et les limites restantes.
- Les PR #7 et #8 restent ouvertes, en brouillon et non fusionnées. Aucun changement de `main`, de Supabase ou du site public.

## 28 décembre 2026 — Finitions d’accessibilité visuelle
- Fichier : `app.css`.
- Ajout d’un indicateur de focus clavier visible, d’un retour tactile léger, de la suppression du délai tactile non nécessaire et d’un état désactivé plus lisible.
- Ajout de trois tests de régression dans `tests/accessibility-theme.test.mjs`.
- GitHub Actions `52386769673` : succès ; syntaxe JavaScript et suite complète de tests réussies.
- Aucun test Android réel ni déploiement effectué.

## 28 décembre 2026 — Décor événementiel adaptatif
- Fichiers : `index.html`, `app.css`.
- Détection locale automatique des fêtes et événements datés, avec un décor distinct et discret limité à l’écran d’accueil.
- Animation légère, désactivée si l’appareil demande une réduction des mouvements ; décor non interactif et adapté aux petits écrans.
- Tests de régression ajoutés dans `tests/event-decorations.test.mjs`.
- CI GitHub Actions réussie sur le code au commit `1258e5f9f44d68b86526dbddde8038627d31819b` (exécution `52391914078`). La tête actuelle de PR #10 (`cdb52be0821ba074d25d28ca57e53ff366b79cb9`) contient ensuite uniquement des mises à jour documentaires ; rendu réel sur Android toujours à tester.
- Aucun changement de production, de Supabase, de paiement ou de données.

## Correction de périmètre — Décorations par fêtes et événements
- Remplacement de la logique saisonnière par une détection d'événements datés.
- Événements fixes : Nouvel An, Saint-Valentin, Halloween et Noël.
- Prévu pour les événements mobiles (fêtes lunaires, compétitions) via des dates officielles configurées, sans inventer leur calendrier.
- Retour automatique à l'identité Ascendia neutre hors événement.


## 28 décembre 2026 — Clarification des tests événementiels
- Renommage du fichier de test `tests/seasonal-theme.test.mjs` en `tests/event-decorations.test.mjs` pour refléter le périmètre validé : fêtes et événements, pas saisons.
- Mise à jour de la matrice : les quatre contrôles statiques de la PR #10 sont marqués réussis après CI ; le test Android reste en attente.
- Aucun changement de logique applicative, de Supabase ou de production.


## 28 décembre 2026 — Recontrôle CI des branches
- Vérification des révisions de code des PR #7 à #10 : les quatre workflows GitHub Actions associés sont terminés avec succès. Pour la PR #10, les commits documentaires postérieurs n'ont pas relancé le workflow, car les fichiers de documentation ne font pas partie des chemins déclencheurs.
- Commits et exécutions : #7 `34b48e3568c35aded68ab82fddec99632d537d4c` / `52372316831` ; #8 `6223bd3ad28a48fa34d2ca287b8134967b5bc2bb` / `52380513797` ; #9 `c33f8cd2169793093d5347a194e7d8872f38fb57` / `52388569418` ; #10 `1258e5f9f44d68b86526dbddde8038627d31819b` / `52391914078`.
- Les quatre PR restent ouvertes, en brouillon et non fusionnées.
- Inspection statique du client Auth : le renouvellement du jeton peut être lancé par plusieurs appels simultanés lorsque l'expiration approche. Le risque de concurrence reste à reproduire, notamment entre onglets, avant de concevoir un correctif.
- La tentative de vérification de l'URL publique avec l'outil de consultation n'a pas permis d'obtenir la page ; aucune conclusion sur la disponibilité réelle du site n'est tirée.
- Aucun changement de production, de Supabase, de données ou de mécanisme financier.


## 29 décembre 2026 — Consolidation de validation (PR #16)
- Création de la branche integration/ascendia-core-validation pour réunir le centre de matchs, le thème indigo/perle, les décorations événementielles, le compte à rebours, la coordination Auth, les protections d'avatar et le service worker.
- La coordination Auth utilise Web Locks entre onglets compatibles, relit le stockage après acquisition et évite qu'un refus tardif d'un ancien jeton supprime une nouvelle session encore en cours de renouvellement.
- Ajout d'un test ciblé pour ce dernier cas.
- CI de la branche consolidée : exécution 52486874933 réussie ; contrôle syntaxique réussi ; 44 tests réussis, 0 échec.
- CI de la PR #16 : exécutions 52486886184 et 52486886088 réussies.
- Les PR #7 à #11, #14 et #15 ont été fermées comme remplacées par la PR #16. La PR #6 a été fermée comme redondante avec la coordination plus complète de #11.
- La PR #16 reste ouverte en brouillon, non fusionnée. Aucun changement de production ni de Supabase.
- Les tests sur téléphone Android réel, navigateur réel et environnement Supabase isolé restent à effectuer.
