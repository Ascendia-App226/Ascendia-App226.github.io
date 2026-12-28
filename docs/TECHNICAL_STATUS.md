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

## Correctif service worker v5 — branche `maintenance/sw-cache-v5-clean`
- Version du cache portée à `asc-v5` pour invalider les anciennes entrées.
- Les réponses dynamiques ne sont mises en cache que si `response.ok` et si elles ne sont pas opaques.
- Le fallback `index.html` est réservé aux navigations. Les assets absents hors ligne ne reçoivent plus un document HTML.
- Les requêtes vers `*.supabase.co` et les méthodes non-GET ne sont pas interceptées.
- Sept scénarios ont passé les tests Node avec Cache API simulée. Aucun test Android réel n'a été effectué.


## Audit RPC frontend / Supabase — 28 décembre 2026
- Contrôle en lecture seule des appels RPC extraits de `app.js` sur `main` : 15 noms uniques trouvés, tous présents dans le schéma Supabase courant.
- `pool_standings(p_pool bigint)` est également présent pour la branche du centre de matchs.
- Les RPC administratives inspectées vérifient `is_organizer()`. Les RPC joueur `reserve_seat` et `declare_payment` vérifient l'identité et l'appartenance de la ligne à l'utilisateur ; `deposit_info` exige une session et une inscription réservée.
- `pseudo_available` et `referral_code_valid` restent appelables par `anon`, avec risque d'énumération par répétition. Aucune modification appliquée.
- Les 11 versions de migration existent côté Supabase, mais les fichiers SQL source n'ont pas été trouvés dans le dépôt. Comparaison détaillée différée.
- Aucune modification de schéma, de données ou de configuration Supabase effectuée.


## Précision sur les RPC publiques — 28 décembre 2026
- `pseudo_available(text)` renvoie uniquement un booléen calculé sur la présence d'un pseudo, sans exposer de profil. `referral_code_valid(text)` renvoie uniquement un booléen de validité d'un code.
- Le frontend les appelle pendant les étapes de validation du formulaire d'inscription, pas à chaque frappe selon le code examiné.
- Leur exécution par `anon` permet néanmoins des appels automatisés répétés hors du parcours normal et donc l'énumération de pseudos ou de codes.
- Piste de correction à évaluer : validation côté serveur avec limitation de débit et protection anti-automatisation, tout en conservant une expérience d'inscription utilisable. Ne pas simplement retirer l'accès anon sans remplacer le parcours, car le formulaire appelle ces RPC avant authentification.
- Aucun changement de privilège ou de fonction n'a été appliqué.

## Revue complémentaire des RPC SECURITY DEFINER — 28 décembre 2026
- Inventaire en lecture seule : 38 fonctions `SECURITY DEFINER` dans le schéma public.
- Les fonctions d'arrière-plan (`apply_forfeits`, `auto_confirm_payouts`, `auto_confirm_scores`, `send_match_reminders`) ne sont pas exécutables par `anon` ni `authenticated` selon les privilèges SQL observés.
- Les RPC de match examinées (`request_extension`, `accept_extension`, `decline_extension`, `submit_score`, `confirm_score`, `dispute_score`, `send_match_message`, `confirm_payout_received`, `report_payout_missing`, `choose_leftover_option`, `decline_promotion`) vérifient l'authentification et/ou l'appartenance de la ligne à `auth.uid()`. Les opérations de décision organisateur (`resolve_dispute`) vérifient `is_organizer()`.
- `send_match_message` vérifie le statut actif, la longueur, les mots interdits et une limite de 20 messages par minute.
- `my_pools` ne renvoie que les pools associés à `auth.uid()`; `pool_standings` vérifie que la poule appartient au joueur ou que l'appelant est organisateur.
- Aucun contournement d'autorisation évident n'a été identifié dans les définitions inspectées. Cela ne constitue pas une preuve formelle : tests d'accès croisés avec deux comptes dédiés et revue des fonctions internes encore nécessaires.
- Le point d'exposition le plus clair reste l'exécution anonyme de `pseudo_available` et `referral_code_valid`, documentée ci-dessus.
- Aucun changement de base ni de privilège n'a été effectué.
