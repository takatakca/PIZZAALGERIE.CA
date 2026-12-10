# Reprise — Pizza Algérie (signé Taktak, 2026-12-06)

## Où on en est

Le site est une **copie conforme du code de pppmtl.com** (TanStack Start, React 19, Tailwind 4, PostgreSQL, Clover Hosted Checkout), rebrandée Pizza Algérie : même structure, mêmes pages (accueil, `/menu`, `/offers`, `/rewards`, `/order`, `/checkout`, `/track`, `/gift-cards`, `/contact`, `/about`, `/locations`, `/faq`, `/support`, compte), mêmes fonctions.

Ce qui a été adapté (et uniquement cela) :

- Nom « Pizza Algérie » partout où PPP apparaissait ; domaine `pizzaalgerie.ca` (par défaut ; `PUBLIC_SITE_URL` peut le remplacer).
- Marque unique (`src/config/brands.ts`) : plus aucune autre franchise, plus de pages franchise/carrières/around-the-web/connect/marques.
- Téléphone 450-999-4999 partout ; adresses 6280 av. Somerled (NDG) et 5839 rue Jean-Talon E (Saint-Léonard) ; heures 11 h–23 h tous les jours (pas l'exception PPP NDG 16 h–3 h).
- Menu : les **10 plats** Pizza Algérie (ids Clover dans `brands.ts`), avec leurs vraies photos Clover ; photos PPP retirées (`src/assets` supprimé, `public/menu/clover` réduit à ces 10 plats).
- `/offers` : « 0 article » (état vide honnête, comme PPP) ; `/rewards` : « Les récompenses s'en viennent » (aucun point, aucune inscription).
- « breuvage » jamais « boisson » dans les libellés affichés (les identifiants/URL gardent l'ancien mot, volontairement).
- Numéro de commande `PA-XXXXX` (préfixe ASCII). Locataire PostgreSQL par défaut `pizzaalgerie`.
- Les identifiants internes du code gardent leur nom d'origine (`usePPP`, `PPPHeader`, `PPP_ADMIN_*`, schéma SQL `ppp`) : renommer est risqué et sans effet visible.

## Blocages / décisions pour Matt (rien n'a été deviné)

1. **Menu maître v3 introuvable** (ni dans le dépôt ni dans Drive) : les prix affichés sont ceux de Clover (instantané `src/data/clover/inventory.snapshot.json`), **non vérifiés** contre les règles v3 (livraison ×1,20, ramassage ×1,15, DUO +2,50 $ breuvage seulement, TRIO +5 $, COMBO +7 $ plats principaux seulement). À fournir ou à valider.
2. **Logo officiel absent** : logo-texte provisoire (`src/components/brand/brand-mark.ts`, `public/icons/pizza-algerie-mark.svg`). Fournir le fichier pour le remplacer à un seul endroit (`ppp-logo.tsx`).
3. **Profils Google / Facebook / Instagram / TikTok de Pizza Algérie non confirmés** : liens à `null`, aucune note Google affichée.
4. **Domaine pizzaalgerie.ca non acheté** (aucun achat permis) ; la page Clover de commande en ligne (`CLOVER_ONLINE_ORDERING_URL`) pointe par défaut sur `https://www.clover.com/online-ordering/6280`, à confirmer.
5. **Identifiants LIVE à poser dans Coolify** (jamais dans le dépôt) : `DATABASE_URL` (PostgreSQL Coolify), `CLOVER_*`, secrets admin ; voir `.env.example`. Aucun mode test n'a été activé.
6. **Saint-Léonard** : affiché (adresse, heures, téléphone) mais pas encore commandable en ligne (cuisine/Clover non confirmés) ; la commande en ligne passe par NDG.
7. **Pages légales** (`public/privacy.html`, `public/data-deletion.html`) rebrandées mais à faire relire (entité : Quadro Holdings Ltée ; numéros TPS/TVQ volontairement absents).
8. Uber Eats est le seul canal de livraison tiers renseigné ; DoorDash/Skip retirés tant qu'aucune fiche n'est confirmée.

## Vérifié

`bun run typecheck` ✔ · `bun run lint` ✔ (0 erreur, 20 avertissements hérités) · `bun run test` ✔ (262 tests ; fixtures déplacées sur le Combo #1) · `NITRO_PRESET=node-server bun run build` ✔ · serveur démarré : `/`, `/menu`, `/offers`, `/rewards`, `/order`, `/contact`, `/about`, `/locations`, `/sitemap.xml`, `/llms.txt`, `/healthz` → 200, sans « PPP », « pppmtl », « boisson » ni autre franchise dans le texte rendu.

## Prochaine action exacte

Matt répond aux points 1 à 4 ; ensuite : poser les variables Coolify, brancher le domaine, exécuter les migrations `db/migrations` sur le PostgreSQL de Coolify, puis tester une commande LIVE réelle (paiement Clover) avant d'annoncer le site.

## Mise à jour 2026-12-06 (après l'ordre « finalisation 100 % »)

- **Menu maître v3** : recherche Drive refaite (titres et texte « 1,20 / DUO / TRIO ») — toujours **aucun document v3 de Pizza Algérie**. Les prix restent ceux de Clover (non vérifiés v3). Décision/fichier requis de Matt ; rien n'a été saisi par déduction.
- **Logo, profils Google/réseaux, domaine** : inchangés — ce sont des décisions ou des achats de Matt (aucun achat permis).
- **Analyse concurrentielle** : NON faite à un niveau « vérifié en direct ». Les recherches web n'ont renvoyé que des fiches d'annuaire (restomontreal.ca : Pizza Madona, Pizza Jumbo, Chaumont, Pizza Hut Saint-Léonard) ; le site officiel d'un concurrent direct n'a pas pu être ouvert. Aucun constat n'est donc consigné. À refaire avec un concurrent choisi par Matt (URL), puis comparer commande en ligne, suivi, offres, cartes-cadeaux, avis.
- **LIVE** : requiert Coolify (DATABASE_URL PostgreSQL, CLOVER_*), migrations `db/migrations`, domaine et un test de commande réel. Aucun de ces accès n'est disponible dans cette session ; rien n'est déployé et le site n'est pas LIVE.

## Mise à jour 2026-12-10 (vérification complète)

- **Défaut corrigé** : le job CI « PostgreSQL schema and tenant isolation » échouait sur le commit `63bd42c` (3 tests `*.pg.test.ts` utilisaient encore un plat PPP, `pita-wrap-mixte-shish-taouk-shawarma`). Fixtures déplacées sur le Combo #1 de Pizza Algérie.
- **Vérifié en local sur un vrai PostgreSQL 16** (instance jetable) : migrations `0001`–`0004` appliquées, rôle limité créé, `db/tests/*.sql` (isolation par locataire, paiements atomiques, baux de cuisine) OK, 14 tests vitest PostgreSQL OK. Les migrations sont donc prêtes à être exécutées sur le PostgreSQL de Coolify.
- Typecheck OK, lint 0 erreur (20 avertissements hérités), 262 tests OK.
- **Drive** : nouvelle recherche (fichiers modifiés depuis le 2026-12-05, et « menu v3 / maître ») : aucun nouveau document. Rien n'a changé côté Matt.
- PR #2 : ouvert, brouillon, aucun commentaire ni revue. Ne pas fusionner sans l'accord de Matt.

### Reste bloqué (Matt doit fournir ou décider)
1. Menu maître v3 (prix) · 2. Logo officiel · 3. Profils Google/Facebook/Instagram/TikTok confirmés · 4. Achat du domaine pizzaalgerie.ca · 5. Variables Coolify (`DATABASE_URL`, `CLOVER_*`, secrets admin) · 6. Commande en ligne Saint-Léonard (cuisine/Clover) · 7. URL d'un concurrent direct à analyser · 8. Relecture légale des pages privacy / data-deletion.

— Taktak

## Mise à jour 2026-12-10 (soir) — concurrent et état LIVE
- **Concurrent analysé en direct** : Pizza Madona, `pizzamadonachaumont.com` (voir `docs/COMPETITOR_ANALYSIS.md`). Constat : commande par téléphone/DoorDash/Uber Eats seulement, menu en images, 233 avis Google ; notre site le dépasse sur les fonctions, il garde l'avantage des avis.
- **État LIVE vérifié** : `pizzaalgerie.ca` ne résout pas (aucun DNS) → site non déployé. Aucun accès Coolify ni secret dans cette session ; rien n'a été inventé.
- **PR #2** : ouvert, brouillon, 0 commentaire, CI verte.
- Blocages inchangés : menu v3, logo, profils Google/réseaux, domaine, variables Coolify/Clover, Saint-Léonard commandable, relecture légale.

## Mise à jour 2026-12-10 (audit du site construit)
- **Audit** (build node-server, 23 routes → toutes 200, liens internes tous 200, aucun « PPP/pppmtl/boisson/Hochelaga/lorem/undefined »).
- **Défauts corrigés** : (1) DoorDash et Skip étaient encore cités dans les textes visibles (aide, FAQ, suivi, checkout, compte, contact, support, sélecteurs de canal) alors qu'aucune fiche n'est confirmée → texte limité à Uber Eats. (2) Code postal **H1S 1M4** de Saint-Léonard retiré : c'est celui du siège REQ (5837), pas confirmé pour 5839 (règle : ne jamais deviner) ; Saint-Léonard s'affiche sans code postal tant que Matt ne le fournit pas.
- **Constat non corrigé (hérité de PPP, copie conforme)** : titres/meta SEO en anglais sur un site fr-CA ; prix affichés « $11.99 » (format anglais) ; la catégorie Clover « Promo Pizza » ; section « Plus commandés » vide (0 produit). À décider par Matt si on les francise.
- Drive : aucun menu v3 (recherche refaite). CI vérifiée verte sur le commit précédent ; voir le PR pour le nouveau commit.
- Blocages inchangés : menu v3, logo, profils, domaine, Coolify/Clover, Saint-Léonard commandable, promotions, relecture légale, **code postal 5839 Jean-Talon E**.


## Audit de finalisation — 2026-12-10 (ChatGPT, GitHub)

- Dépôt confirmé : `takatakca/PIZZAALGERIE.CA`, branche par défaut `main`. La racine de `main` contient uniquement `README.md` et `COMPANY-INFORMATION.md` ; l'application se trouve sur `claude/clone-ppp-pizzaalgerie`, PR #2, toujours en brouillon et non fusionnée.
- HEAD contrôlé : `0baf67862403028f7190205265f3852b7a500dbf`. Le workflow CI #`48592413380` sur ce HEAD est terminé avec succès : job « Typecheck, lint, tests and server build » et job « PostgreSQL schema and tenant isolation » tous deux `success`, y compris build, typecheck, lint, tests, migrations SQL, isolation, paiements et baux de traitement.
- PR #2 : ouverte, brouillon, aucun avis de revue ni fil de revue. PR #1 (corrections des données canoniques) : toujours ouverte en brouillon, en attente de la décision de Matt sur le conflit de source. Aucune fusion effectuée.
- LIVE : l'ouverture HTTP directe de `https://pizzaalgerie.ca` et `https://www.pizzaalgerie.ca` n'a pas fourni de page accessible. Cela ne prouve pas à lui seul l'état DNS actuel ; les notes du 10 décembre rapportent déjà une absence de DNS. Aucun déploiement, serveur Coolify, base PostgreSQL de production ou paiement Clover LIVE n'a pu être vérifié avec les accès disponibles. **Statut non-LIVE / non prouvé ; pas 100 %.**
- Concurrent revérifié en direct : Pizza Madona, site officiel accessible. La page affiche commande par téléphone, DoorDash et Uber Eats, un menu sous forme de deux images, 233 avis Google et les heures 11 h–20 h 30 du dimanche au mercredi / 11 h–21 h du jeudi au samedi. Le code du PR #2 offre une commande directe Clover, un menu structuré, du suivi, des cartes-cadeaux et des pages d'aide ; offres/récompenses sont vides et l'avantage fonctionnel reste théorique tant que le site n'est pas LIVE. L'avantage du concurrent en avis reste à égaler avec le profil officiel confirmé.
- Correctif sûr dans `.env.example` : BMO réglé sur `production` (pas sandbox) et bénéficiaire par défaut « Pizza Algérie » (plus « PPP Pizzeria »). Les secrets, le compte bénéficiaire et les URL de production restent vides ; `bmoConfigured()` demeure donc faux jusqu'à fourniture et configuration des valeurs bancaires officielles. Aucun paiement ni appel externe déclenché.
- Google Drive : aucun connecteur Drive n'est disponible dans cette session ; aucune nouvelle recherche Drive n'a été prétendue. Les fichiers GitHub du projet ont été lus.

### Blocages Matt-only inchangés

1. Menu maître v3 et vérification/validation des prix Clover contre les règles de prix officielles.
2. Logo officiel Pizza Algérie.
3. Profils Google, Facebook, Instagram et TikTok confirmés.
4. Achat/activation du domaine `pizzaalgerie.ca` (décision et paiement de Matt).
5. Variables de production Coolify/PostgreSQL, identifiants Clover et secrets admin, fournis par Matt ; migrations et vérification LIVE ensuite.
6. Confirmation cuisine/Clover et autorisation de commande en ligne pour Saint-Léonard.
7. Relecture et approbation des pages légales.
8. Code postal officiel de 5839 rue Jean-Talon E, s'il doit être affiché ; ne pas inventer.

Ne pas fusionner les PR, acheter le domaine, saisir de secrets, activer de paiement ou annoncer une mise en ligne avant résolution des éléments concernés et preuve LIVE. Prochaine étape : attendre uniquement les décisions/données de Matt ; continuer tout le travail non dépendant sans contourner les blocages.
