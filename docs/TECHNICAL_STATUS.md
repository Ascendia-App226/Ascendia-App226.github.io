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

## Mise à jour de la bêta — branche de travail
- La PR #4 a été fusionnée dans `main` avec le commit `287a1469ad1ed53f4b3c7c6b7e5b61bae218166b`. GitHub Actions Pages a terminé avec succès (run 52353256631).
- La branche `feature/beta-analytics-holidays` contient une évolution isolée de `beta.html` et l'ajout de `logo-ascendia.svg`.
- Les statistiques et courbes ajoutées sont des données de démonstration locales ; elles ne sont pas reliées à Supabase.
- Le sélecteur d'ambiance est retiré de l'espace joueur et déplacé dans l'espace organisateur. Le calendrier automatique couvre une première sélection de fêtes fixes et calcule Pâques. Ramadan et Tabaski restent à confirmer chaque année car leurs dates sont lunaires.
- Le SVG du logo a été tracé depuis l'image de référence fournie dans la conversation ; l'intégration est limitée à la bêta de cette branche.
- Analyse syntaxique JavaScript réussie. Aucun test interactif sur navigateur Android ni test réel Supabase n'a été réalisé pour cette branche.
