# Ascendia — Journal des changements

Ce journal consigne les changements et audits vérifiés, sans remplacer l'historique Git.

## 2026-12-28
- Consolidation initiale de la documentation durable du projet.
- Nettoyage de doublons de fichiers statiques rapporté dans l'historique.
- Audit statique frontend et audit Supabase en lecture seule réalisés. Constats initiaux consignés dans [TECHNICAL_STATUS.md](TECHNICAL_STATUS.md).

## 2026-12-30
- Branche `fix/pwa-cache-safety`, PR #30 : correction du service worker.
- Le cache ne conserve plus les réponses HTTP en erreur ni les réponses `no-store`.
- Le fallback vers `index.html` est limité aux navigations hors ligne ; les fichiers statiques absents ne reçoivent plus une page HTML en secours.
- L'activation supprime uniquement les anciens caches préfixés `asc-`.
- Ajout d'un test Playwright pour le cache du shell, les 404 non mises en cache et le fallback de navigation hors ligne. Le test initial a révélé un blocage d'attente du service worker ; le test a été ajusté pour l'enregistrer explicitement dans l'environnement local.
- Audit Supabase en lecture seule : 11 migrations présentes, RLS activé sur les tables publiques examinées, aucun droit UPDATE direct authenticated sur profiles/profile_private, 2 fonctions SECURITY DEFINER accessibles à anon, 30 accessibles à authenticated, protection des mots de passe compromis désactivée et 2 clés étrangères sans index couvrant.
- Rapport détaillé : [SECURITY_AUDIT_2026-12-30.md](SECURITY_AUDIT_2026-12-30.md).
- Aucun changement de schéma, privilège, donnée Supabase ou configuration Auth de production.
- Commits de la branche : `78ae8f5`, `833f207`, `f8d8a04`, `a4af70f`, `edc6546`.

## Format à utiliser
Pour chaque entrée : date, fichiers concernés, changement, raison, tests et résultats, limites, commit. Ne pas confondre une proposition avec une modification.
