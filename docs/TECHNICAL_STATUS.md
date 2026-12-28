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
- Un risque de course lors de renouvellements simultanés du refresh token a été identifié dans le code initial. Correction et tests automatisés présents sur `feature/auth-refresh-single-flight` ; `main` n'intègre pas encore cette correction.
- Le service worker met en cache certaines réponses sans vérifier `response.ok`. Examiner le risque de mise en cache d'erreurs et tester toute modification hors ligne.
- Aucun CSP meta tag n'a été trouvé dans l'inspection statique précédente.
- Le site public et le comportement sur appareil Android n'ont pas été validés lors de cet audit.

## Limites de vérification
- Les constats ci-dessus sont issus d'une inspection statique et de requêtes de lecture. Ils ne remplacent pas un audit d'intrusion, des tests fonctionnels complets, un audit juridique ou un test réel sur plusieurs appareils.
- La configuration Auth complète et la comparaison exhaustive migration/base n'étaient pas encore finalisées dans le bilan de session.
- Aucun changement de production Supabase n'a été effectué pendant l'audit décrit ici.

## Règle de mise à jour
Après chaque audit, indiquer la date, la méthode, les éléments vérifiés, les limites et les corrections confirmées. Supprimer ou marquer obsolète un constat uniquement après vérification.

## Renouvellement de session — branche `feature/auth-refresh-single-flight`
- Le code initial pouvait déclencher plusieurs appels `grant_type=refresh_token` lorsque plusieurs requêtes arrivaient pendant la fenêtre d'expiration. Un test simulé a reproduit 3 appels pour 3 requêtes simultanées.
- Une correction dédiée mutualise la requête en cours par refresh token.
- La réponse ne met à jour la session que si le refresh token est toujours celui de la session active. Cela évite qu'une réponse retardée rétablisse une session après déconnexion ou écrase une nouvelle connexion.
- Tests simulés réussis pour les appels concurrents, la déconnexion pendant le refresh et le changement de compte pendant un refresh.
- Aucun test réel Auth/Supabase ni navigateur Android effectué. Branche non fusionnée.


## Revue complémentaire du renouvellement — 28 décembre 2026
- Défaut repéré dans la première version de la PR : une variable globale de promesse pouvait faire attendre à une session la requête de renouvellement d'une autre session.
- Correction appliquée sur `feature/auth-refresh-single-flight` : registre de promesses distinct par refresh token ; chaque appel attend désormais la promesse associée à son propre jeton.
- Huit tests Node reproductibles couvrent les appels concurrents, le changement de session, la déconnexion, les erreurs réseau/Auth, un refus tardif de refresh et un logout tardif.
- GitHub Actions : 8 réussites, 0 échec (run 52371126107).
- Aucun changement sur `main`, aucune modification de configuration Supabase.
