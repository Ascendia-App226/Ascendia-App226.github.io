# Ascendia — Matrice de vérification

État consolidé le 28 décembre 2026. « Réussi » signifie qu'un résultat automatisé ou une lecture ciblée a été observé. Cela ne signifie pas que le parcours complet a été validé en production.

## Tests automatisés

| ID | Domaine | Vérification | Résultat observé | Limite |
|---|---|---|---|---|
| CI-SW-01 | Service worker | Réponses 404 non mises en cache | Réussi dans la suite Node | Cache API simulée |
| CI-SW-02 | Service worker | Réponses 200 mises en cache selon les règles | Réussi dans la suite Node | Cache API simulée |
| CI-SW-03 | Service worker | CSS absent hors ligne ne reçoit pas le fallback HTML | Réussi dans la suite Node | Simulation locale |
| CI-SW-04 | Service worker | JS absent hors ligne ne reçoit pas le fallback HTML | Réussi dans la suite Node | Simulation locale |
| CI-SW-05 | Service worker | Navigation hors ligne utilise le fallback prévu | Réussi dans la suite Node | Simulation locale |
| CI-SW-06 | Service worker | Requêtes Supabase exclues du cache | Réussi dans la suite Node | Simulation locale |
| CI-SW-07 | Service worker | Requêtes POST exclues du cache | Réussi dans la suite Node | Simulation locale |
| CI-SW-08 | Service worker | Réponse opaque non mise en cache | Réussi dans GitHub Actions | Simulation locale |
| CI-SW-09 | Service worker | Échec d'écriture Cache API ne bloque pas la réponse réseau | Réussi dans GitHub Actions | Simulation locale |
| CI-SW-10 | Service worker | URL Google Fonts contenant supabase.co traitée comme Google Fonts | Réussi dans GitHub Actions | Simulation locale |
| CI-MC-01 | Centre de matchs | Routes Ma poule et Mes matchs présentes | Réussi dans la suite Node | Test statique du code |
| CI-MC-02 | Centre de matchs | Mes matchs filtre les deux côtés sur l'utilisateur connecté | Réussi dans la suite Node | Test statique, pas un test RLS |
| CI-MC-03 | Centre de matchs | Relations de profils liées aux clés étrangères réelles | Réussi dans la suite Node | Test statique |
| CI-MC-04 | Centre de matchs | Les deux vues ne contiennent pas d'appel d'écriture Supabase | Réussi dans la suite Node | Test statique, périmètre limité au bloc testé |
| CI-JS-01 | Frontend | Vérification de syntaxe node --check app.js | Réussi sur la tête actuelle de la PR #8 (9c07a500) | À relancer après toute modification du code applicatif |

## Vérifications de sécurité en lecture seule

| ID | Domaine | Résultat observé | Statut |
|---|---|---|---|
| SEC-01 | RLS | RLS activé sur les 18 tables publiques examinées | Confirmé par inspection |
| SEC-02 | RPC publiques | pseudo_available et referral_code_valid exécutables par anon | Exposition confirmée ; impact à limiter sans casser l'inscription |
| SEC-03 | Statut joueur | Plusieurs RPC de match ne vérifient pas explicitement profiles.status = active | À tester avec un compte suspendu autorisé |
| SEC-04 | Sessions | Session frontend stockée dans localStorage | Confirmé par inspection statique |
| SEC-05 | Refresh token | Risque de renouvellements concurrents identifié | Hypothèse à reproduire |
| SEC-06 | Migrations | 11 versions enregistrées côté Supabase, sources SQL non retrouvées dans le dépôt consulté | Comparaison non faite |
| SEC-07 | Auth | Paramètres Auth détaillés non accessibles avec les outils utilisés | Non vérifié |

## Tests manuels encore requis

| ID | Domaine | Action nécessaire | État |
|---|---|---|---|
| MAN-01 | PWA | Installer depuis Chrome sur Android et vérifier le lancement | En attente |
| MAN-02 | Hors ligne | Charger le site, couper le réseau, vérifier les vues et ressources disponibles | En attente |
| MAN-03 | Centre de matchs | Tester Ma poule et Mes matchs avec deux comptes de test autorisés | En attente |
| MAN-04 | Autorisations | Vérifier l'accès aux données entre deux comptes et deux rôles dans un environnement de test | En attente |
| MAN-05 | Suspension | Vérifier qu'un compte suspendu ne peut plus effectuer d'action protégée | En attente |
| MAN-06 | Public | Vérifier l'accès réel au site et les ressources depuis un navigateur | En attente |
| MAN-07 | Restauration | Exécuter un exercice documenté de restauration de sauvegarde | En attente |

## Règles de preuve

- Ne pas transformer un test statique en preuve de sécurité runtime.
- Ne pas présenter une simulation Node comme un test Android ou navigateur réel.
- Ne pas marquer un test manuel comme réussi sans résultat observable.
- Ne jamais inclure de jeton, secret, identifiant personnel, numéro de téléphone ou capture contenant des données privées.
- Les tests d'accès croisés doivent utiliser des comptes de test autorisés et des données non sensibles.


| SEC-08 | Privilèges PostgreSQL | anon/authenticated/service_role n'ont pas CREATE sur public ; seuls postgres l'a | Confirmé par requête SQL en lecture seule |
| SEC-09 | RPC match | Les sept RPC joueur vérifient auth.uid() et l'appartenance au match ; cinq n'ont pas de contrôle explicite du statut actif | Confirmé par lecture des définitions ; impact runtime à tester |
| SEC-10 | SECURITY DEFINER | search_path=public observé sur les fonctions examinées | Durcissement recommandé ; pas une exploitation démontrée, CREATE public refusé aux rôles API |


## État des PR et de la CI — 28 décembre 2026

| PR | Commit de tête contrôlé | Exécution GitHub Actions | État PR |
|---|---|---|---|
| #7 Service worker v5 | `34b48e3568c35aded68ab82fddec99632d537d4c` | `52372316831` : succès | Ouverte, brouillon, non fusionnée |
| #8 Centre de matchs | `9c07a50074403222aee4e2d48a6be232373c5e67` | `52379521761` : succès, syntaxe et tests Node réussis | Ouverte, brouillon, non fusionnée |

L'historique Supabase expose 11 versions de migration (`20261222155038` à `20261227102600`). Les fichiers SQL correspondants n'ont pas été retrouvés dans le dépôt consulté : la comparaison complète entre migrations et schéma courant reste non effectuée.

| CI-A11Y-01 | Accessibilité | Focus clavier visible sur les contrôles interactifs | Réussi dans GitHub Actions | Test statique CSS |
| CI-A11Y-02 | Mobile | Réglages tactiles sans délai de double-tap inutile | Réussi dans GitHub Actions | Test statique CSS, pas une mesure sur appareil |
| CI-A11Y-03 | Accessibilité | État des contrôles désactivés identifiable | Réussi dans GitHub Actions | Test statique CSS |

## Contrôle CI du thème et de l’accessibilité — 28 décembre 2026
- Commit de code contrôlé : `2340251dd415ea3b72098d6db97f423dd143b3db`.
- Exécution GitHub Actions `52386769673` : succès.
- `node --check app.js` et l’ensemble des tests Node : réussis.
- Le commit documentaire ultérieur ne modifie ni le code applicatif ni les tests.
- Rendu réel sur Android : toujours en attente.

| UI-EVENT-01 | Interface | Détection automatique des fêtes et événements datés | Réussi dans GitHub Actions | Test statique du script embarqué |
| UI-EVENT-02 | Interface | Un décor distinct pour chaque événement | Réussi dans GitHub Actions | Test statique CSS |
| UI-EVENT-03 | Accessibilité | Décor non interactif et animation désactivable | Réussi dans GitHub Actions | Test statique CSS ; appareil réel à tester |

| UI-EVENT-04 | Interface | Retour au thème neutre hors événement | Réussi dans GitHub Actions | Test statique |


## Contrôle des têtes actuelles — 28 décembre 2026

| PR | Commit de tête | Workflow | Résultat CI |
|---|---|---|---|
| #7 Service worker | `34b48e3568c35aded68ab82fddec99632d537d4c` | `52372316831` | Succès |
| #8 Centre de matchs | `6223bd3ad28a48fa34d2ca287b8134967b5bc2bb` | `52380513797` | Succès |
| #9 Thème et accessibilité | `c33f8cd2169793093d5347a194e7d8872f38fb57` | `52388569418` | Succès |
| #10 Décorations événementielles | Code testé : `1258e5f9f44d68b86526dbddde8038627d31819b` ; tête documentaire : `cdb52be0821ba074d25d28ca57e53ff366b79cb9` | `52391914078` sur le code testé | Succès |

Les contrôles automatisés des quatre révisions de code sont réussis. La tête documentaire actuelle de la PR #10 n'a pas relancé la CI, car seuls des fichiers de documentation ont changé. Les tests sur appareil Android, navigateur réel, sessions multiples et autorisations Supabase restent en attente. Les quatre PR sont ouvertes, en brouillon et non fusionnées au moment de ce relevé.

## Contrôles complémentaires encore à effectuer

| ID | Domaine | Vérification | État |
|---|---|---|---|
| AUTH-REFRESH-01 | Auth frontend | Reproduire plusieurs appels simultanés au renouvellement d'une session proche de l'expiration | À reproduire |
| AUTH-REFRESH-02 | Auth multi-onglets | Vérifier le comportement lorsque plusieurs onglets partagent la même session | À reproduire |
| PWA-PUBLIC-01 | Hébergement | Vérifier l'accès au site et le chargement des ressources dans un navigateur réel | En attente |


## Suite consolidée — PR #16 — 29 décembre 2026

| ID | Domaine | Vérification | Résultat |
|---|---|---|---|
| INT-01 | JavaScript | node --check app.js | Réussi |
| INT-02 | Régression | node --test tests/*.test.mjs | 44 réussis, 0 échec |
| INT-03 | Service worker | 404, opaque, offline, navigation et exclusion Supabase | Réussi en tests simulés |
| INT-04 | Matchs | Routes joueur et compte à rebours | Réussi en tests automatisés |
| INT-05 | Auth | Coordination intra/inter-onglets et refus tardif | Réussi en tests automatisés |
| INT-06 | Profil | Sélection minimale et validation locale d'avatar | Réussi en tests automatisés |
| INT-07 | Android réel | Navigation, PWA, réseau et rendu | En attente |
| INT-08 | Supabase isolé | RLS/RPC avec comptes de test | En attente |

CI push 52486874933 : succès. CI pull request 52486886184 et 52486886088 : succès. Ces résultats ne remplacent pas les essais sur appareil réel ou sur un projet Supabase isolé.
