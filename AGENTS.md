## Règle du journal de travail (tout agent : Claude, Codex, Cursor, personnes)

1. **Avant de commencer :** lire le haut de `WORKLOG.md` (`head -40 WORKLOG.md`) et `docs/AGENT_HANDOFF.md`.
2. **Réserver le travail :** ajouter une ligne en haut du journal, statut `active`.
3. **Avant de s'arrêter :** mettre la ligne à jour (`done`, `PR #n`, `blocked: raison`) avec la prochaine étape ; commit + push avec le travail.
4. Une ligne par travail, la plus récente en haut. Format : `AAAA-MM-JJ | agent | branche → PR | statut | quoi | prochaine étape`.

## Règles de Matt (propriétaire) — obligatoires

- Aucun achat. Aucun envoi externe (courriel, SMS, publication, soumission) sans l'accord de Matt **par item**.
- LIVE seulement : jamais de mode test, jamais de données factices affichées au public.
- Aucun WordPress. MongoDB interdit : PostgreSQL sur Coolify seulement.
- Si on bloque : noter le blocage dans le dépôt (`docs/AGENT_HANDOFF.md`) et continuer le reste.
- Conflit entre sources = STOP : ne rien saisir, demander à Matt. Ne jamais deviner une donnée d'entreprise.
- Ne jamais mettre les numéros de TPS/TVQ dans ce dépôt (public).

## Règles de contenu du site

- Ce site est une **copie conforme de pppmtl.com** (dépôt `takatakca/pppmtl`) avec le nom, le logo, les textes, le menu et les données de **Pizza Algérie**. Adapter, ne pas réinventer la structure.
- Téléphone 450-999-4999 partout. Adresses : 6280 av. Somerled (NDG) et 5839 rue Jean-Talon E (Saint-Léonard). Heures 11 h–23 h tous les jours.
- Le mot est « breuvage », jamais « boisson ». Photos réelles seulement. Aucun prix dans les visuels ni les publications.
- Données de marque : `src/config/brands.ts`, `src/config/business.ts`, `src/config/locations.ts`.
- Ne jamais modifier `src/routeTree.gen.ts` à la main (régénéré par `bun run build`).

## Vérifier avant de livrer

`bun run typecheck && bun run lint && bun run test && NITRO_PRESET=node-server bun run build`
