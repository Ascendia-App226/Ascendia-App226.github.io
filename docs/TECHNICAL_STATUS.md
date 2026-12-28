# Ascendia — État technique connu

État consolidé au 28 décembre 2026. Ce document est un instantané et doit être revérifié avant toute intervention.

## Dépôt et hébergement
- Dépôt : `Ascendia-App226/Ascendia-App226.github.io`
- Branche de travail connue : `main`
- Hébergement prévu : GitHub Pages.
- Application : frontend vanilla JavaScript/CSS et PWA.
- Fichiers principaux précédemment confirmés : `index.html`, `app.js`, `app.css`, `sw.js`, `manifest.webmanifest`, `logo.png`, `icon-192.png`, `icon-512.png`.
- URL prévue : https://ascendia-app226.github.io/

## Supabase
- Projet associé : `dxhthvmubidybjlpjisb`
- Région observée : EU West.
- Backend utilisé : Supabase Auth, Database, Storage et fonctions RPC.
- Un audit en lecture seule a observé 18 tables publiques avec RLS activé et 11 migrations enregistrées.
- Buckets observés : `avatars` (public) et `proofs` (privé).
- Aucune Edge Function n'était listée lors de l'audit.
- Ne pas inscrire de clés privées, secrets, jetons ou données personnelles dans cette documentation.

## Constats d'audit à suivre
### Sécurité
- Le conseiller Supabase a signalé que `pseudo_available(text)` et `referral_code_valid(text)` sont des fonctions SECURITY DEFINER exécutables par anon. Elles révèlent respectivement un résultat de disponibilité de pseudo et de validité de code. Examiner la nécessité de l'accès anonyme et les protections anti-énumération.
- Le conseiller a signalé l'absence de protection des mots de passe compromis (HaveIBeenPwned) dans Auth.
- 30 fonctions SECURITY DEFINER exécutables par authenticated ont été signalées par le scanner. Ce signal générique ne prouve pas une vulnérabilité : chacune doit être évaluée selon ses contrôles d'autorisation.
- `match_reminders` avait RLS activé sans policy. L'audit a aussi constaté l'absence de droits de table pour anon/authenticated, ce qui réduit l'exposition via ces rôles. Conserver comme point de configuration à documenter.
- Les droits de colonnes vérifiés sur `profile_private` ne permettaient pas au joueur de modifier directement birth_date, WhatsApp ou coordonnées de paiement. Les colonnes modifiables observées incluaient `id_proof_path`, `tutorial_done` et `lang`. Ne pas reprendre l'ancienne alerte plus large sans nouvelle preuve.
- Deux clés étrangères sans index correspondant ont été observées : `audit_log.actor` et `profile_private.referred_by`.
- 20 index ont été signalés comme inutilisés par le conseiller. Ne pas les supprimer sans analyse de charge et d'usage.

### Frontend et PWA
- Aucun `eval`, `new Function`, `document.write`, `innerHTML =` ou `insertAdjacentHTML` n'a été trouvé dans les recherches statiques précédentes. Cela ne constitue pas une preuve d'absence de XSS.
- Le frontend conserve la session Supabase dans localStorage. Évaluer les implications XSS et la stratégie de session.
- Un risque de course lors de renouvellements simultanés du refresh token a été identifié dans le code : plusieurs requêtes proches de l'expiration peuvent tenter le refresh en parallèle. Hypothèse à reproduire avant correction.
- Le service worker met en cache certaines réponses sans vérifier `response.ok`. Examiner le risque de mise en cache d'erreurs et tester toute modification hors ligne.
- Aucun CSP meta tag n'a été trouvé dans l'inspection statique précédente.
- Le site public et le comportement sur appareil Android n'ont pas été validés lors de cet audit.

## Limites de vérification
- Les constats ci-dessus sont issus d'une inspection statique et de requêtes de lecture. Ils ne remplacent pas un audit d'intrusion, des tests fonctionnels complets, un audit juridique ou un test réel sur plusieurs appareils.
- La configuration Auth complète et la comparaison exhaustive migration/base n'étaient pas encore finalisées dans le bilan de session.
- Aucun changement de production Supabase n'a été effectué pendant l'audit décrit ici.

## Règle de mise à jour
Après chaque audit, indiquer la date, la méthode, les éléments vérifiés, les limites et les corrections confirmées. Supprimer ou marquer obsolète un constat uniquement après vérification.

## Reprise du 28 décembre 2026 — Contrôles complémentaires
- `main` est au commit `23b3955beab35770d53f7dfc7a8e3fdc6883a5cb`. La branche `maintenance/sw-cache-success-only` est en avance de trois commits (documentation et service worker) et n'est pas fusionnée.
- Le service worker de cette branche vérifie `res.ok` avant ses deux opérations de mise en cache. Contrôle statique effectué ; aucun test navigateur réel.
- Le frontend `main` déclare `VERSION = '0.3.0'`, mais l'état GitHub Pages public n'est pas confirmé.
- Une branche `feature/match-center-readonly` ajoute des vues de lecture seule pour la poule et les matchs. Le code passe une analyse syntaxique V8. Aucune session réelle n'a permis de tester les requêtes PostgREST.
- Les politiques RLS observées autorisent les joueurs à lire leurs matchs, leurs poules et les entrées de leur poule ; les fonctions de classement sont exposées aux utilisateurs connectés.
- L'analyse des ACL confirme que les fonctions de maintenance système (`apply_forfeits`, `auto_confirm_scores`, `auto_confirm_payouts`, `send_match_reminders`, `cancel_unpaid_entries`) ne sont pas exécutables par `anon` ni `authenticated`.
- Les deux fonctions publiques `pseudo_available` et `referral_code_valid` restent exécutables par `anon` et retournent un booléen. Le risque identifié est l'énumération par requêtes répétées, pas l'accès direct aux profils.
- Les fonctions `SECURITY DEFINER` accessibles à `authenticated` montrent un contrôle d'identité dans leur définition lors du scan statique, mais leurs règles métier n'ont pas toutes fait l'objet d'une revue exhaustive.
- Les paramètres Auth complets ne sont pas accessibles par les connecteurs utilisés ; l'alerte sur la protection des mots de passe compromis reste à vérifier dans le tableau de bord.
- Les migrations SQL n'ont pas été retrouvées dans le dépôt GitHub consulté. La comparaison exhaustive migrations/schéma reste donc bloquée.
