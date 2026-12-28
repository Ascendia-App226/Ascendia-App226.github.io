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
## Recontrôle du 28 décembre 2026
### Vérifications confirmées
- Le dépôt main contient les fichiers principaux attendus et aucun doublon suffixé (1) ou (2) à la racine.
- Le code source de app.js déclare VERSION = '0.3.0'. Cela confirme la version du code sur la branche consultée, pas son déploiement effectif sur GitHub Pages.
- Le manifeste PWA déclare standalone, orientation portrait et les icônes 192/512.
- Le flux de changement de photo existe : compression, upload dans avatars, puis mise à jour de profiles.photo_url. Test réel avec un compte non effectué.
- Les écrans de matchs ne sont pas construits dans le frontend consulté : l'accueil indique encore que poule et matchs apparaîtront plus tard.
- La tuile Litiges de l'organisateur est explicitement marquée bientôt et renvoie à l'accueil organisateur. L'écran de décision n'existe pas dans le code consulté.
- Supabase est ACTIVE_HEALTHY en eu-west-1. Onze migrations sont enregistrées. Les tables publiques observées ont RLS activé.
- Les définitions examinées de confirm_score et dispute_score vérifient l'authentification et l'appartenance au match. pool_standings contrôle l'appartenance à la poule ou le rôle organisateur.
- pseudo_available et referral_code_valid sont des fonctions SECURITY DEFINER exécutables par anon. Elles ne renvoient qu'un booléen, mais permettent des vérifications répétées de disponibilité/validité. Examiner l'intérêt de l'accès public et les limites anti-énumération.
- Supabase signale 30 fonctions SECURITY DEFINER exécutables par authenticated. Quelques fonctions de match ont été vérifiées, pas les 30. Le nombre d'alertes n'est pas une preuve de faille.
- La protection des mots de passe compromis est signalée comme désactivée.
- Le service worker initial mettait en cache toute réponse HTTP, même en erreur. Une correction a été commitée sur la branche maintenance/sw-cache-success-only : seules les réponses res.ok sont désormais mises en cache. Cette correction n'est pas fusionnée dans main et n'est donc pas considérée comme déployée.
### Vérifications non réalisées
- L'URL publique n'a pas pu être ouverte par l'outil de vérification dans cette session. Déploiement réel de la 0.3.0 non confirmé.
- Aucun test sur Android réel, installation PWA réelle, mode avion ou connexion lente.
- Aucun upload de photo avec un vrai compte.
- Aucun second compte créé ni test d'authentification multi-utilisateur.
- Les paramètres Auth complets ne sont pas exposés par les outils connectés utilisés dans cette passe.
- Aucune saison de test ni opération financière n'a été lancée.
### Limites
- L'examen du code et les requêtes Supabase sont des contrôles statiques/lecture seule. Ils ne remplacent pas des tests réels multi-comptes, une revue externe ou une validation juridique.