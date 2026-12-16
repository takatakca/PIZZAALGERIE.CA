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
4. **Domaine pizzaalgerie.ca non acheté** (aucun achat permis). *Obsolète depuis le 2026-12-14 :* la page Clover de commande en ligne n'a plus de valeur par défaut (garde « fail closed » : l'ancien lien hérité `https://www.clover.com/online-ordering/6280` est retiré). `VITE_CLOVER_ONLINE_ORDERING_URL` reste vide tant que Matt n'a pas confirmé la vitrine Clover de Pizza Algérie.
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

## Mise à jour 2026-12-16 — reprise Taktak (Claude Sonnet 5.5) : défauts corrigés, preuves, état LIVE

**Verdict : NON LIVE, non terminé.** Aucun marqueur de fin (`TAKTAK_DONE`) n'est écrit. Aucun courriel, achat, paiement, déploiement, fusion, reset ni déconnexion.

### État relu avant de coder (puis relu après la pause)
- PR #2 : ouvert, brouillon, fusionnable, 0 commentaire ; avant mon travail, tête `d535173` (CI verte). Issue #3 et PR #1 : inchangés. `main` : `d7502ea` (COMPANY-INFORMATION v3 du 2026-10-31, inchangé).
- DNS (DoH, lecture seule, 2026-12-16 20 h 09 UTC) : `pizzaalgerie.ca` et `www.pizzaalgerie.ca` répondent **NXDOMAIN** : domaine non enregistré, donc site impossible à mettre LIVE.
- Drive : aucun document de Matt sur Pizza Algérie (ni menu maître v3, ni logo, ni profils, ni décision de domaine).

### Défauts réels du site construit, corrigés (chaque test écrit d'abord, vu échouer pour la bonne raison, puis vert)
Commit `2f13bc2` :
1. **Plantage dans le navigateur de `/faq`, `/support` et `/track`** : le serveur répondait 200 mais la page cassait au chargement. Cause : `orderingChannels` ne contient plus qu'Uber Eats, et le code déréférençait DoorDash/Skip avec `!` (`src/data/support.ts`, `src/routes/track.tsx`). Test : `single-brand-modules.test.ts`.
2. **Adresse de Saint-Léonard** : espace final dans `kitchenAddress()` et `postalCode` vide dans le JSON-LD de la marque (`src/lib/brand/facts.ts`, `schema.ts`). Test : `unconfirmed-postal-code.test.ts`.
3. **Badge « 20 % de rabais » écrit en dur** sur la page de commande, chiffre inventé : remplacé par « En rabais », le badge vient de `compareAtPrice` (`src/routes/order.tsx`). Test : `no-invented-promotions.test.ts`.
4. **`/privacy.html` et `/data-deletion.html`** : 404 sur `/favicon.ico` ; icône déclarée. Test : `static-legal-pages.test.ts`.

Commit `ef2d2dc` :
5. **Méta de `/locations`** (résultats de recherche, liens partagés) : citait Sainte-Catherine E (adresse fermée de PPP), « notre cuisine originale de Montréal-Nord » et des magasins « bientôt ». Le texte vient maintenant de `restaurantLocations` (NDG et Saint-Léonard).
6. **Zone de recherche du support** : suggérait « Où est ma commande DoorDash? » alors que seul Uber Eats est confirmé ; remplacé par Uber Eats. Tests des points 5 et 6 : `inherited-copy.test.ts`.

### Preuves sur la construction de `ef2d2dc` (commit servi = tête de branche)
- `tsc --noEmit` : sortie 0 · `eslint .` : 0 erreur, 20 avertissements hérités · `vitest run` : 34 fichiers réussis + 4 ignorés, **277 tests réussis**, 14 ignorés (tests PostgreSQL, il faut une base), 0 échec (base de départ : 262) · `NITRO_PRESET=node-server vite build` : sortie 0.
- `/healthz` : `{"status":"ok","service":"pizzaalgerie","commit":"ef2d2dcafefea7730b35bc5c02412bab18a89e24"}` = `git rev-parse HEAD`.
- Chrome réel (fr-CA), 23 pages : toutes 200, aucune erreur de console ni requête en échec, 18 liens internes tous < 400, `html lang="fr-CA"`, JSON-LD avec le seul code postal `H3X 2B6` (NDG) ; dans le texte visible de ces pages (état initial), aucune mention DoorDash, Sainte-Catherine, PPP ni « boisson ».
- Parcours sans paiement : `/order` → Pizza Philly steak → format 8" + ingrédient → « Ajouter à la commande · $11.99 » → `/checkout` affiche l'article (le bouton « Commander » n'a **pas** été cliqué ; aucune requête autre que GET vers le serveur du site, seulement des appels internes de Google Maps). Langues EN / ES / FR : `html lang` = `en-CA` / `es` / `fr-CA`, choix conservé dans `localStorage['ppp.session.v1']` et après rechargement. Aucun lien `clover.com` sur l'accueil ni sur `/checkout`.
- Les 10 plats sont présents : 2 dans « Pizza », 8 combos dans « Promo Pizza » (la pastille « Tout · 2 » compte les catégories, pas les articles).
- CI GitHub sur `ef2d2dc` : run 49893650870, les deux jobs (« Typecheck, lint, tests and server build », « PostgreSQL schema and tenant isolation ») en `success`.

### Décisions prises ou laissées à Matt
- **Code postal de 5839 rue Jean-Talon E : non rétabli.** Le fichier maître COMPANY-INFORMATION v3 donne l'adresse sans code postal ; `H1S 1M4` est celui du siège (5837). Saint-Léonard s'affiche donc sans code postal. Le `README.md` (copie non maîtresse) liste encore `H1S 1M4` et aussi l'adresse fermée de Hochelaga (3583 rue Sainte-Catherine E) ; le fichier maître dit que l'autre copie se corrige ; la correction du README est dans le PR #1, non fusionné. Rien changé ici.
- **Détection de la langue du navigateur** (case de l'issue #3) : non faite, exprès. Le choix mémorisé existe déjà ; la langue par défaut d'un site québécois est une décision de Matt (PPP démarre en français).
- Skill TAKATAK `verification_deploiement` : introuvable (skills de la session et Drive). Standard de preuve appliqué : commit servi = tête de branche, CI verte, vrai navigateur, DNS.

### Constats hérités laissés tels quels (copie conforme ; à arbitrer par Matt)
Titres et méta SEO en anglais sur un site fr-CA ; prix « $11.99 » (format anglais) ; catégorie « Promo Pizza » ; section « Plus commandés » vide ; date « Dernière mise à jour : 21 novembre 2026 » de `public/privacy.html` (date héritée de PPP) et désignation du responsable de la Loi 25 (relecture légale) ; texte de la caisse « Livré par un livreur DoorDash ou Uber, ou par notre livreur » (décrit la répartition par coursiers, pas des fiches de marché : confirmer quels coursiers Pizza Algérie utilise vraiment) ; exemples de téléphone `514 000 0000` et `(514) 555-0100` dans des champs (indices de format seulement).

### Deux véhicules de code pour la même marque — faits seulement, aucune recommandation
| | PR #2 (`claude/clone-ppp-pizzaalgerie`, tête `ef2d2dc`) | PR #4 (`clone-pppmtl-2026-12-14`, tête `67363c2`) |
| --- | --- | --- |
| Auteur | Taktak (Claude) | « TAKATAK MARKETING » (6 commits, le dernier le 2026-12-16 à 16 h 42 UTC) |
| Contenu | L'application complète, copie de pppmtl faite le 2026-12-06 (SHA source non consigné) rebrandée Pizza Algérie : 2 cuisines (NDG, Saint-Léonard), 10 plats Clover | Un script de clonage (`.clone-bootstrap/`), `locations-72.json` (72 emplacements : 67 avec adresse, 5 « à venir » sans adresse) et un workflow de vérification ; pas d'application dans l'arbre |
| Source | pppmtl au moment du clone (2026-12-06) | pppmtl `a3fbf33e` (épinglé) ; le script efface l'arbre cible sauf `README.md` et `COMPANY-INFORMATION.md` |
| CI | verte sur `ef2d2dc` (2 jobs) | verte sur `67363c2` (job « build » : génère le clone dans un dossier jetable, puis build, typecheck, lint, tests, migrations et tests PostgreSQL) |
| Menu et prix | 10 plats Clover de Pizza Algérie, prix Clover non validés v3 | le document de la PR indique « menu/prix source intacts » (je n'ai pas exécuté le script ni examiné le menu généré) |
| Statut | brouillon, non fusionné | brouillon, non fusionné ; son document porte un contrôle indépendant « NO-GO LIVE » |

L'ordre de Matt du 2026-12-14 (« cloner pppmtl dans chaque dépôt de marque, même exact sauf logo/texte, + les 72 adresses de centres d'achat ») est cité par des textes écrits par des agents ; je n'ai trouvé aucun message de Matt lui-même. Il paraît entrer en conflit avec la règle d'`AGENTS.md` (adresses de la marque : NDG et Saint-Léonard) : **conflit entre sources = STOP**. Rien des 72 emplacements n'est appliqué dans le PR #2. Matt tranche : PR #2, PR #4 ou autre, et la règle d'adresses à afficher.

### Blocages Matt-only (une ligne chacun ; Taktak s'occupe de GitHub, Drive et Coolify dès qu'il a l'accès)
1. Acheter `pizzaalgerie.ca` (NXDOMAIN) et décider du DNS.
2. Accès Coolify et valeurs des variables : voir `docs/COOLIFY-CHECKLIST.md` ; migrations 0001 à 0004 ; commande LIVE réelle avec paiement Clover.
3. Adresse de la vitrine Clover de Pizza Algérie (`VITE_CLOVER_ONLINE_ORDERING_URL`).
4. Menu maître v3 (prix ×1,20 livraison, ×1,15 ramassage, DUO +2,50 $, TRIO +5 $, COMBO +7 $) : absent du dépôt et de Drive.
5. Logo officiel · 6. Profils Google, Facebook, Instagram, TikTok confirmés · 7. Commande en ligne de Saint-Léonard · 8. Promotions de `/offers`.
9. Relecture légale (confidentialité, suppression des données, responsable Loi 25, date héritée).
10. Code postal de 5839 rue Jean-Talon E (ou confirmation qu'on l'affiche sans).
11. Conflit de sources du PR #1 (README vs fichier maître) et choix du véhicule PR #2 / PR #4 ; règle d'adresses (2 ou 72).
12. Langue par défaut du site ; francisation des titres SEO et du format des prix.

### Prochaine action exacte
Matt répond aux points 1 à 12 (une phrase par point suffit). Taktak : pose les variables, exécute les migrations et suit le déploiement dès l'accès Coolify ; relance la preuve `/healthz` + 23 pages + CI sur la tête déployée ; n'écrit le marqueur de fin qu'après une commande LIVE réelle.

— Taktak (Claude Sonnet 5.5), 2026-12-16
