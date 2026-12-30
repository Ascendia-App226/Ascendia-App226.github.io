# Ascendia — Audit technique en lecture seule
Date : 30 décembre 2026
Projet Supabase : `dxhthvmubidybjlpjisb`
Périmètre : schéma public, migrations, privilèges SQL, politiques RLS et advisors Supabase.
Aucune donnée n'a été modifiée. Aucun SQL d'écriture n'a été exécuté.

## État général observé

- Projet Supabase actif et sain, PostgreSQL 17.
- 11 migrations enregistrées côté Supabase, correspondant aux 11 migrations décrites dans le suivi du dépôt au moment de l'audit.
- Toutes les tables examinées dans le schéma `public` ont RLS activé.
- Les tables exposées disposent de politiques spécifiques. `match_reminders` n'a aucune politique : son accès direct via la Data API est donc bloqué par RLS, ce qui est cohérent si elle est exclusivement manipulée par les fonctions serveur.
- Les privilèges directs UPDATE vérifiés sur `profiles` et `profile_private` ne sont pas accordés à `authenticated`. Les mises à jour doivent passer par les chemins serveur prévus.

## Points de sécurité à traiter

### 1. Fonctions SECURITY DEFINER exposées à authenticated

L'advisor remonte 30 fonctions exécutables par le rôle `authenticated`. Ce signal n'est pas à lui seul la preuve d'une faille : plusieurs fonctions contrôlent explicitement `auth.uid()`, l'appartenance au match ou `is_organizer()`. Un échantillon des fonctions sensibles (création de saison, confirmation de paiement, tirage, décision de litige, statut joueur, soumission et confirmation de score) contient bien des contrôles de rôle ou de propriété.

Action requise avant lancement public : revue exhaustive fonction par fonction, puis tests négatifs avec des identités fictives pour confirmer qu'un joueur ne peut pas exécuter une action organisateur ni agir sur les données d'un autre joueur. Ne pas retirer globalement EXECUTE : cela casserait les appels frontend légitimes.

### 2. Deux fonctions SECURITY DEFINER accessibles à anon

- `pseudo_available(text)`
- `referral_code_valid(text)`

Ces deux fonctions sont volontairement utilisées dans le parcours public d'inscription, mais leur corps et les données qu'elles exposent doivent être revus pour éviter toute fuite ou énumération excessive. Aucun changement de privilèges n'a été effectué.

### 3. Protection contre les mots de passe compromis

L'advisor indique que la protection Supabase Auth contre les mots de passe divulgués est désactivée. C'est un réglage Auth de production. Il n'a pas été modifié dans cet audit.

### 4. Index de clés étrangères

Deux clés étrangères sont signalées sans index couvrant :
- `audit_log.actor`
- `profile_private.referred_by`

À évaluer avec les requêtes réelles et la charge avant toute création d'index. Les 20 index signalés comme inutilisés ne doivent pas être supprimés sur la seule base de cet indicateur, particulièrement avec un faible volume de données.

## Conclusion

Aucun élément observé ne justifie une modification automatique de la base de production. Les politiques RLS sont activées et les droits directs d'édition de profils sont restreints. Les priorités de revue sont l'analyse complète des fonctions SECURITY DEFINER, la validation des deux fonctions publiques d'inscription et l'activation contrôlée de la protection des mots de passe compromis.

## Vérifications à réaliser ensuite

- Revue de toutes les fonctions SECURITY DEFINER et de leurs appels imbriqués.
- Tests d'autorisation négatifs avec comptes fictifs : joueur contre action organisateur, joueur A contre match du joueur B, et accès aux données privées d'un autre compte.
- Vérification de la configuration Auth avant d'activer la protection des mots de passe compromis.
- Mesure des requêtes avant ajout d'index.
