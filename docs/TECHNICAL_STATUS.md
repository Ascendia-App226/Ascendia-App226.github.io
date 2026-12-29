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

### Audit complémentaire des poules et classements — 28 décembre 2026
- `my_pools()` est SECURITY DEFINER, exécutable par authenticated mais pas par anon. Son corps ne retourne que les `pool_id` des lignes `season_entries` dont `player_id = auth.uid()`. Sans utilisateur authentifié, le filtre ne peut pas correspondre à un joueur.
- `pool_standings(p_pool)` est SECURITY DEFINER, exécutable par authenticated mais pas par anon. Avant de déléguer le calcul, il vérifie que la poule figure dans `my_pools()` ou que `is_organizer()` est vrai.
- `pool_standings_core(p_pool)` est également SECURITY DEFINER, mais n'est exécutable ni par anon ni par authenticated. Elle n'est donc pas directement exposée comme RPC aux joueurs ; elle est appelée par le wrapper protégé.
- Le calcul du classement lit uniquement les entrées et matchs du `p_pool` demandé et ne renvoie que l'identifiant joueur, le pseudo et les statistiques de match.
- Les policies SELECT observées sont cohérentes avec une visibilité partagée au sein d'une poule : `pools_read` autorise les membres via `my_pools()`, `season_entries` autorise le joueur concerné ou les membres de sa poule, et `matches_read` autorise les participants, les membres de la poule ou l'organisateur.
- Conséquence produit/sécurité : un membre d'une poule peut lire les matchs de toute cette poule, pas seulement ses propres matchs. Le filtre de la page `Mes matchs` est un filtre d'interface et non une barrière RLS. Cela paraît cohérent avec le calcul d'un classement collectif, mais doit être confirmé comme règle fonctionnelle souhaitée.
- Les trois fonctions examinées fixent `search_path=public`. Les rôles anon et authenticated n'ont pas le privilège CREATE sur le schéma public lors de la vérification, ce qui réduit le risque d'injection d'objets par ces rôles. Une migration future pourra néanmoins préférer un search_path vide avec des références entièrement qualifiées, après analyse des dépendances.
- Le conseiller Supabase a aussi signalé 30 fonctions SECURITY DEFINER accessibles par authenticated, dont `my_pools()` et `pool_standings()`. Cette alerte est générique : les deux fonctions ont été examinées et possèdent les contrôles décrits ci-dessus. Les autres fonctions restent à auditer individuellement.
- Aucun changement de politique, de fonction ou de donnée Supabase n'a été effectué. Aucun test multi-session réel n'a été exécuté ; les comportements dépendant de auth.uid() restent à confirmer avec deux comptes de test autorisés.

### Frontend et PWA
- Aucun `eval`, `new Function`, `document.write`, `innerHTML =` ou `insertAdjacentHTML` n'a été trouvé dans les recherches statiques précédentes. Cela ne constitue pas une preuve d'absence de XSS.
- Le frontend conserve la session Supabase dans localStorage. Évaluer les implications XSS et la stratégie de session.
- Un risque de course lors de renouvellements simultanés du refresh token a été identifié dans le code : plusieurs requêtes proches de l'expiration peuvent tenter le refresh en parallèle. Hypothèse à reproduire avant correction.
- Le service worker met en cache certaines réponses sans vérifier `response.ok`. Examiner le risque de mise en cache d'erreurs et tester toute modification hors ligne.
- Aucun CSP meta tag n'a été trouvé dans l'inspection statique précédente.
- Le site public et le comportement sur appareil Android n'ont pas été validés lors de cet audit.

## Limites de vérification
- Les constats ci-dessus sont issus d'une inspection statique, de requêtes de lecture et du conseiller Supabase. Ils ne remplacent pas un audit d'intrusion, des tests fonctionnels complets, un audit juridique ou un test réel sur plusieurs appareils.
- La configuration Auth complète et la comparaison exhaustive migration/base n'étaient pas encore finalisées dans le bilan de session.
- Aucun changement de production Supabase n'a été effectué pendant l'audit décrit ici.

## Règle de mise à jour
Après chaque audit, indiquer la date, la méthode, les éléments vérifiés, les limites et les corrections confirmées. Supprimer ou marquer obsolète un constat uniquement après vérification.
### Validation publique de pseudo et de parrainage — 28 décembre 2026
- Inspection des définitions SQL et des appels frontend : l'inscription appelle `pseudo_available(p_pseudo)` à l'étape 1 et `referral_code_valid(p_code)` à l'étape 2 avant la création du compte.
- Les deux fonctions sont SECURITY DEFINER, exécutables par anon et authenticated, et renvoient uniquement un booléen. Elles ne renvoient pas directement le profil ni l'identité du propriétaire.
- Risque identifié : un visiteur non authentifié peut soumettre des pseudos ou codes successifs et obtenir un oracle vrai/faux. Pour les pseudos, cela facilite l'énumération des pseudos déjà pris ; pour les codes, cela permet de tester des codes de parrainage. Aucun mécanisme de limitation de débit n'est visible dans le corps SQL inspecté.
- Il ne faut pas simplement révoquer anon sans adapter l'inscription : le frontend utilise actuellement ces RPC avant authentification. La validation définitive du code doit aussi rester côté serveur au moment de la création du profil.
- Piste de correction à concevoir : supprimer la dépendance à la validation publique ou la déplacer derrière un endpoint d'inscription contrôlé et limité en débit ; conserver une contrainte d'unicité DB pour les pseudos et valider l'association de parrainage dans le trigger/flux serveur. Aucun changement effectué.

### RPC de match et contrôle du statut du compte — 28 décembre 2026
- Inspection en lecture seule de `submit_score`, `confirm_score`, `dispute_score`, `request_extension`, `accept_extension`, `decline_extension`, `send_match_message`, `resolve_dispute` et `set_player_status`.
- Contrôles positifs observés : les RPC joueur vérifient `auth.uid()` et l'appartenance au match ; `submit_score` valide le statut actif, les bornes de score et le rôle du vainqueur ; `send_match_message` vérifie le statut actif, la longueur, les mots interdits et une limite de 20 messages par minute ; les actions organisateur `resolve_dispute` et `set_player_status` passent par `is_organizer()`.
- Incohérence à corriger/valider : contrairement à `submit_score` et `send_match_message`, les RPC `confirm_score`, `dispute_score`, `request_extension`, `accept_extension` et `decline_extension` ne vérifient pas le statut actif du compte dans leur corps SQL. Si un compte suspendu conserve une session valide, ces RPC pourraient encore lui permettre d'agir sur un match auquel il participe. Le garde-fou frontend ne suffit pas pour une protection serveur.
- Aucun test d'appel réel avec un compte suspendu n'a été exécuté. Le constat est basé sur les définitions SQL et doit être validé dans un environnement de test.
- Correction envisagée, non appliquée : ajouter un contrôle serveur cohérent du statut actif dans ces RPC joueur, puis tester les comptes actifs, suspendus et non authentifiés. Ne pas modifier la base de production sans validation et plan de migration.
- Aucun SQL ni changement de données effectué.

### Création de profil et parrainage — 28 décembre 2026
- Inspection en lecture seule de `handle_new_user()`, `generate_referral_code()`, des contraintes et index de `profiles`.
- La création de profil génère un code de parrainage unique ; une contrainte UNIQUE existe sur `referral_code`. Un index unique sur `lower(pseudo)` protège également contre les doublons de pseudo insensibles à la casse, y compris en cas de requêtes concurrentes.
- Le trigger associe `referred_by` au profil correspondant au code fourni. Si le code n'est pas trouvé, l'inscription continue avec `referred_by = NULL` ; la validation publique préalable n'est donc pas la seule protection de l'intégrité des données.
- Le trigger lit `birth_date` depuis `raw_user_meta_data`, une donnée fournie par le client. Le contrôle SQL rejette une date manquante ou une date correspondant à un âge inférieur à 18 ans, mais une date déclarée par l'utilisateur ne constitue pas une vérification d'identité ou d'âge indépendante. Ne pas présenter ce contrôle comme une vérification d'âge forte.
- Le trigger applique `upper()` au code de parrainage mais ne fait pas lui-même `btrim()`. Le frontend retire les espaces avant l'envoi, mais un client appelant directement Auth pourrait transmettre un code entouré d'espaces et perdre l'association sans erreur. Amélioration mineure possible : normaliser avec `upper(btrim(...))` côté trigger.
- Aucun changement SQL, Auth ou données effectué.

### Extension de la revue SECURITY DEFINER — RPC de saison et compte — 28 décembre 2026
- Inventaire des 38 fonctions SECURITY DEFINER du schéma public et vérification des droits EXECUTE anon/authenticated. Seules `pseudo_available` et `referral_code_valid` sont exécutables par anon dans cet inventaire ; les fonctions de tâche planifiée ne sont exécutables ni par anon ni par authenticated.
- Les fonctions administrateur examinées (`create_season`, `close_payment_window`, `finish_season`, `run_draw`, `confirm_payment`, `reject_payment`, `mark_payout_sent`, `refund_entry`, `withhold_payout`, `set_player_status`) vérifient `is_organizer()`, qui exige un profil organisateur actif.
- Les fonctions joueur `choose_leftover_option()` et `decline_promotion()` vérifient l'identité et la propriété de la ligne, mais ne vérifient pas explicitement `profiles.status = 'active'`. Même famille de défaut que les RPC de match relevées plus haut : à traiter par un contrôle serveur homogène, sans supposer que la session est révoquée après suspension.
- `reserve_seat()` vérifie explicitement que le profil est actif et a le rôle joueur. `deposit_info()` vérifie l'identité et l'existence d'une réservation mais ne vérifie pas explicitement le statut actif.
- Les fonctions joueur de consultation/confirmation de statut de paiement examinées filtrent les lignes par `player_id = auth.uid()`. Les fonctions organisateur mutantes vérifient le rôle actif via `is_organizer()`. Cela confirme les contrôles d'identité/ownership dans les définitions examinées, mais ne remplace pas les tests multi-session.
- Les tâches planifiées `auto_confirm_payouts()`, `auto_confirm_scores()`, `apply_forfeits()` et `send_match_reminders()` ne sont pas exécutables par anon/authenticated selon les privilèges vérifiés. Leur exécution planifiée et leur configuration restent à vérifier séparément.
- L'ensemble des fonctions SECURITY DEFINER inventoriées utilise `search_path=public`. Les rôles API n'ayant pas CREATE sur ce schéma, le risque d'injection d'objets par ces rôles est limité. Une future migration pourra néanmoins réduire le search_path et qualifier explicitement les objets après tests de dépendances.
- Aucune fonction SQL, permission, policy, donnée ni configuration de production n'a été modifiée. Les constats restent basés sur inspection de définitions et privilèges ; aucun test d'appel avec compte suspendu n'a encore été effectué.

### Audit RLS et Storage — 28 décembre 2026
- Vérification de la liste complète des tables publiques : RLS est activé sur les 18 tables observées. Aucune n'a `FORCE ROW LEVEL SECURITY` ; les fonctions SECURITY DEFINER et le propriétaire de table doivent donc être évalués séparément des accès API ordinaires.
- Les droits directs accordés à `authenticated` sont majoritairement SELECT. Les seules écritures directes visibles sont notamment les annonces (INSERT/DELETE), les mots interdits (INSERT/DELETE), les réglages (SELECT/UPDATE), les divisions (SELECT/UPDATE), les notifications (lecture et mise à jour de `read_at`), et les champs autorisés de profil. Les policies correspondantes vérifient généralement `is_organizer()` ou l'identité propriétaire.
- `profile_private` : la policy autorise le joueur à lire sa propre ligne et un organisateur actif à lire toutes les lignes. Les colonnes comprennent date de naissance, téléphone WhatsApp, numéro et opérateur de paiement, identifiant eFootball et lien de parrainage. Les privilèges UPDATE directs sont limités à `id_proof_path`, `lang` et `tutorial_done`. L'accès organisateur à l'ensemble de ces données est une surface de confidentialité importante, même s'il est réservé au rôle organisateur actif. À minimiser selon les besoins réels de l'interface.
- `payments` et `payouts` sont lisibles par le propriétaire de la ligne et l'organisateur actif. Les preuves de match et de paiement nécessitent une attention particulière car les chemins d'objets sont visibles dans certaines colonnes.
- Storage : le bucket `avatars` est lisible par les utilisateurs authentifiés via policy et a été précédemment observé public ; les insertions, mises à jour et suppressions sont limitées au dossier UID du propriétaire. Le bucket `proofs` est privé ; lecture limitée au propriétaire du dossier ou à l'organisateur, insertion/mise à jour limitées au dossier UID. Aucune policy DELETE pour `proofs` n'a été observée.
- `match_reminders` a RLS activé sans policy et aucun privilège direct anon/authenticated n'a été observé dans l'audit précédent. Cela bloque l'accès API direct pour ces rôles, mais doit rester documenté.
- Les annonces sont lisibles par tous les utilisateurs authentifiés, y compris les comptes qui pourraient être suspendus mais dont la session reste valide. L'accès est en lecture seule pour les joueurs selon les privilèges directs observés. Évaluer si la suspension doit couper immédiatement cette lecture.
- Aucun changement RLS, Storage, grant ou donnée effectué. Les constats sont basés sur les policies et privilèges déclarés, pas sur des essais d'accès avec plusieurs comptes.

### Fonctions automatiques et rappels — 28 décembre 2026
- Inspection des définitions de `apply_forfeits()`, `auto_confirm_scores()`, `send_match_reminders()` et `contains_banned_word()`. Les tâches automatiques examinées ne sont pas exécutables par anon/authenticated.
- `apply_forfeits()` détermine la présence d'un joueur à partir de l'existence d'au moins un message envoyé dans le chat du match. C'est une règle métier à confirmer : un message prouve une interaction dans l'application, pas nécessairement que le match a été joué. Aucun changement appliqué.
- `auto_confirm_scores()` valide automatiquement les scores en attente après le délai configuré. Le comportement dépend du paramètre et doit être testé avec des scénarios de contestation/absence avant toute mise en service fonctionnelle.
- `send_match_reminders()` vérifie les rappels existants avant insertion. Une clé primaire composite unique sur `(match_id, kind)` empêche les doublons persistants même en cas de concurrence. Le comportement en cas de conflit concurrent mérite un test, mais l'intégrité est protégée par l'index unique.
- `match_reminders` a RLS activé sans policy ; les utilisateurs API n'ont pas de droits directs observés. La fonction privilégiée insère les rappels côté serveur.
- Aucun changement de fonction, de contrainte, de planification ou de donnée effectué.

### Vérification finale du tableau de bord Supabase — 28 décembre 2026
- Projet Supabase observé en état `ACTIVE_HEALTHY`, PostgreSQL 17.12, région EU West.
- Le contrôle `get_issues` confirme les alertes déjà relevées : 2 fonctions SECURITY DEFINER accessibles à anon (`pseudo_available`, `referral_code_valid`), 30 accessibles à authenticated, protection des mots de passe compromis désactivée, 1 table RLS sans policy (`match_reminders`), 2 clés étrangères sans index couvrant et 20 index signalés inutilisés.
- Le compteur de 30 fonctions est une alerte de lint sur l'exposition EXECUTE, pas 30 vulnérabilités prouvées. Les fonctions doivent être conservées accessibles si elles font partie de l'API voulue et si leur corps contrôle correctement l'identité, la propriété et le rôle.
- Les 2 fonctions anon sont les deux surfaces les plus clairement exposées à un usage d'énumération. La protection HaveIBeenPwned est un réglage Auth à examiner, mais l'outil disponible ne donne pas accès à son paramètre détaillé ; aucun changement n'a été fait.
- Les index inutilisés et clés étrangères sans index sont des recommandations de performance. Aucune suppression ou création d'index n'a été faite sans analyse de charge.
- Le contrôle Supabase a déclaré les catégories sécurité, performance et santé comme terminées. Cela ne remplace pas les essais réels avec des comptes de rôles différents.

### Revue frontend Auth — 28 décembre 2026
- Inspection de `app.js` sur `main` : l'application appelle directement les endpoints Supabase Auth via un petit wrapper REST maison (`signUp`, `signIn`, `signOut`, renouvellement du token). Le frontend ne contient pas actuellement d'intégration Google OAuth ni d'OTP email.
- La session (access token, refresh token et utilisateur) est conservée dans `localStorage` sous la clé `asc.session`. C'est fonctionnel mais augmente l'impact potentiel d'une faille XSS ; aucune donnée de session ne doit être journalisée ni copiée dans les rapports.
- Le renouvellement est déclenché lorsque le token expire dans moins de 60 secondes. La fonction `token()` n'utilise pas de promesse partagée/verrou : plusieurs requêtes simultanées peuvent tenter un renouvellement avec le même refresh token. C'est un risque de concurrence à reproduire avec des requêtes parallèles ; l'effet exact dépend aussi de la politique de rotation/réutilisation de Supabase Auth. Pas de correction appliquée.
- Si le renouvellement échoue avec une erreur HTTP 4xx, la session locale est supprimée. Une erreur serveur laisse l'ancienne session en place et renvoie l'erreur à l'appelant.
- Les routes principales protégées par `authed(..., ['active'])` filtrent les comptes actifs côté interface. Ce contrôle d'interface ne remplace pas les vérifications du statut dans chaque RPC sensible côté serveur.
- Les paramètres Auth détaillés (durée de session, confirmation email, protection des mots de passe compromis, fournisseurs OAuth, SMTP) ne sont pas lisibles via les outils actuellement disponibles. Le tableau de bord Supabase signale toutefois la protection des mots de passe compromis désactivée.
- Aucun changement Auth, session ou frontend effectué pendant cette revue.

### Précision après relecture intégrale des RPC de match — 28 décembre 2026
- La relecture complète des définitions confirme que les RPC joueur suivantes vérifient la session et l'appartenance au match, mais pas le statut actif du profil : `accept_extension`, `confirm_score`, `decline_extension`, `dispute_score` et `request_extension`.
- À l'inverse, `submit_score` et `send_match_message` vérifient explicitement `profiles.status = 'active'`.
- Cette liste remplace la formulation plus générale précédente : les cinq fonctions nommées sont les cas confirmés dans les définitions consultées. L'impact réel dépend du maintien ou de la révocation des sessions après suspension ; aucun essai d'appel avec un compte suspendu n'a été effectué.
- Aucun correctif ni appel RPC de mutation n'a été exécuté.


### Complément audit RPC et schéma public — 28 décembre 2026
- Nouvelle lecture des droits PostgreSQL : `anon`, `authenticated` et `service_role` ont USAGE sur `public` mais aucun n'a le privilège CREATE. Seul `postgres` peut créer dans ce schéma.
- Les RPC de match examinées sont exécutables par `authenticated` mais pas par `anon`. L'accès est donc réservé aux sessions authentifiées, puis contrôlé dans le corps de chaque fonction.
- Les sept fonctions joueur de match recensées vérifient toutes `auth.uid()` et l'appartenance au match. Cinq ne vérifient pas explicitement que le profil est actif : `accept_extension`, `confirm_score`, `decline_extension`, `dispute_score` et `request_extension`. Deux vérifient le statut actif : `submit_score` et `send_match_message`.
- La liste précédente est confirmée par une requête ciblée sur les définitions actuelles. L'exposition EXECUTE à `authenticated` n'est pas à elle seule une faille : l'identité, l'appartenance et les validations internes restent essentielles. Le point à corriger en priorité est la cohérence du contrôle de suspension.
- Les fonctions `SECURITY DEFINER` examinées fixent `search_path=public`. La documentation Supabase recommande `search_path=''` et des noms de tables/fonctions qualifiés. L'absence de CREATE pour les rôles API réduit le risque de substitution d'objets par un utilisateur ordinaire, mais ne remplace pas cette défense en profondeur.
- Aucune mutation SQL, modification de privilège, appel RPC métier ou changement de production n'a été effectué.


## État consolidé de la branche de validation — 29 décembre 2026
- La PR #16 (integration/ascendia-core-validation) regroupe les changements joueur et techniques des PR #7 à #11, #14 et #15, ainsi que les éléments visuels des PR #8 à #10.
- Le client Auth coordonne les renouvellements dans un onglet et, lorsque Web Locks est disponible, entre onglets. Les refus tardifs ne doivent invalider que la session dont le jeton a échoué ; ce cas dispose désormais d'un test de régression.
- Le centre de matchs affiche un compte à rebours calculé depuis deadline_at et arrêté à expiration ou lorsque la carte est retirée.
- Le client ne charge plus que lang et tutorial_done depuis profile_private ; le contrôle d'avatar côté client accepte JPEG/PNG/WebP et limite le fichier source à 10 MiB. Ce contrôle client ne remplace pas une validation serveur.
- Le service worker ne met pas en cache les requêtes Supabase, les réponses HTTP non réussies ou opaques. Le fallback index.html est réservé aux navigations.
- CI push 52486874933 et CI pull request 52486886184 / 52486886088 : succès ; 44 tests automatisés réussis, 0 échec.
- Les constats RLS/RPC de l'audit précédent restent des observations non corrigées. Aucune modification Supabase ou donnée de production n'a été effectuée.
- La version n'est pas déclarée prête pour production : Android réel, multi-comptes réel et intégration Supabase isolée restent à valider.
