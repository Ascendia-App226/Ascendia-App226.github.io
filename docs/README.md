# Documentation Ascendia

Cette documentation sert de mémoire durable au projet. Elle doit être relue au début d'une session de travail et mise à jour à chaque décision ou modification significative.

## Documents

1. [PROJECT_BIBLE.md](PROJECT_BIBLE.md) — vision, produit, identité et périmètre.
2. [TECHNICAL_STATUS.md](TECHNICAL_STATUS.md) — architecture et état technique connu.
3. [DECISIONS.md](DECISIONS.md) — décisions validées, règles de changement et points à confirmer.
4. [CHANGELOG.md](CHANGELOG.md) — historique des modifications connues.
5. [NEXT_STEPS.md](NEXT_STEPS.md) — plan de reprise.

## Protocole de session

### Au début
- Lire ce dossier, en particulier NEXT_STEPS.md et TECHNICAL_STATUS.md.
- Vérifier la branche et les derniers commits GitHub.
- Vérifier les éléments qui ont pu évoluer dans Supabase.
- Distinguer les informations documentées des faits nouvellement vérifiés.

### Pendant
- Comprendre le code et ses dépendances avant toute modification.
- Ne pas supprimer ou remplacer un élément sans vérifier ses usages.
- Ne pas modifier la production, les données ou les réglages sensibles sans autorisation explicite.
- Ne jamais annoncer un succès sans résultat observable.

### À la fin
- Mettre à jour CHANGELOG.md et NEXT_STEPS.md.
- Mettre à jour TECHNICAL_STATUS.md si l'état technique a changé.
- Enregistrer toute décision approuvée dans DECISIONS.md.
- Donner un compte rendu : fait, vérifié, non vérifié, bloqué et prochaine action.

## Vocabulaire de statut

- **Vérifié** : contrôlé directement par un test ou une lecture effective.
- **Déclaré** : indiqué dans une note ou par le propriétaire, pas revérifié.
- **À tester** : implémenté ou supposé présent, mais non validé dans les conditions pertinentes.
- **Prévu** : intention ou fonctionnalité future, pas encore réalisée.
- **Bloqué** : dépendance ou risque empêchant de poursuivre.

Ne jamais transformer « déclaré » ou « à tester » en « vérifié » sans preuve.