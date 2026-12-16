# Liste de contrôle Coolify — Pizza Algérie

Signé Taktak (Claude Sonnet 5.5), 2026-12-16. **Noms de variables seulement : aucune valeur, aucun secret dans ce dépôt public.**
Rien de ceci n'a été exécuté : la session n'a aucun accès Coolify, aucun accès Clover et aucun domaine. Le site n'est **pas LIVE**.

## 0. Ce que seul Matt peut faire d'abord

- Acheter `pizzaalgerie.ca` et pointer `pizzaalgerie.ca` et `www.pizzaalgerie.ca` vers le serveur Coolify (le 2026-12-16 à 20 h 09 UTC, les deux noms répondent NXDOMAIN : le domaine n'est pas enregistré).
- Choisir quel code est déployé (voir `docs/AGENT_HANDOFF.md`, section « Deux véhicules de code »).
- Poser les valeurs ci-dessous dans Coolify. Aucun mode test : LIVE seulement.

## 1. Ressource Coolify

| Élément | Valeur |
| --- | --- |
| Dépôt | `takatakca/PIZZAALGERIE.CA` (branche à choisir par Matt ; aujourd'hui l'application est sur `claude/clone-ppp-pizzaalgerie`, PR #2, brouillon) |
| Installation | `bun install --frozen-lockfile` (fichier `bun.lock`) |
| Build | `bun run build` avec la variable de **build** `NITRO_PRESET=node-server` (sans elle, le serveur Node n'est pas produit) |
| Démarrage | `node .output/server/index.mjs` ; le port est lu dans `PORT` |
| Contrôle de santé | `GET /healthz` → `{"status":"ok","service":"pizzaalgerie","commit":"<40 caractères>"}` |
| Dockerfile | aucun dans cette branche (la recette BMBD en fournit un : voir PR #4) |

Le SHA de `/healthz` vient de `git rev-parse HEAD` au build, ou de `SOURCE_COMMIT` fourni par Coolify au conteneur. **Preuve de déploiement : le SHA servi est égal à la tête de branche déployée.** Noter le SHA du déploiement précédent pour pouvoir revenir en arrière.

## 2. PostgreSQL (sur Coolify seulement ; MongoDB interdit)

- Variable : `DATABASE_URL`.
- Exécuter dans l'ordre : `db/migrations/0001_ppp_orders.sql`, `0002_ppp_atomic_payments.sql`, `0003_ppp_fulfillment_leases.sql`, `0004_ppp_integration_tokens.sql` (schéma `ppp`).
- Utiliser un rôle applicatif limité, comme la CI (job « PostgreSQL schema and tenant isolation », PostgreSQL 16 jetable : migrations, isolation par locataire, paiements atomiques, baux de cuisine).

## 3. Variables d'environnement (noms de `.env.example`)

| Groupe | Noms | Remarque |
| --- | --- | --- |
| Site | `PUBLIC_SITE_URL`, `PPP_TENANT_ID` | `PUBLIC_SITE_URL=https://pizzaalgerie.ca` ; locataire par défaut `pizzaalgerie` |
| Clover | `CLOVER_ENV`, `CLOVER_MERCHANT_ID`, `CLOVER_API_TOKEN`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_TAX_RATES`, `CLOVER_PRINT_WEB_ORDERS` | `CLOVER_ENV` = `production` (le choix `sandbox` existe : ne pas l'utiliser) |
| Lien de commande Clover | `VITE_CLOVER_ONLINE_ORDERING_URL` | Variable de **build** (préfixe `VITE_`, incorporée au build). Vide = aucun lien Clover externe (garde « fail closed »). La poser seulement après confirmation de la vitrine Clover de Pizza Algérie par Matt |
| Administration | `PPP_ADMIN_ACCESS_TOKEN`, `PPP_ADMIN_SESSION_SECRET`, `PPP_ORDER_ACCESS_SECRET` | Générés par Matt ; jamais dans le dépôt |
| Identité TAKATAK | `TAKATAK_AUTH_ISSUER`, `TAKATAK_OAUTH_CLIENT_ID`, `TAKATAK_OAUTH_CLIENT_SECRET`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Le client OAuth doit être enregistré côté TAKATAK |
| Optionnels | `BMO_*` (dont `BMO_ENV=production`, `BMO_CREDITOR_NAME`), `INTERAC_*`, `TWILIO_*` | Ne rien activer sans l'accord de Matt ; vides = fonction désactivée |

Les variables de livraison par coursier (DoorDash Drive, Uber Direct) ne sont pas dans `.env.example` ; le code les prévoit (`src/config/delivery-dispatch.ts`). Matt décide s'il active cette fonction.

## 4. Preuves à réunir avant de dire « LIVE » (dans cet ordre)

1. DNS : les deux noms résolvent vers le serveur.
2. `https://pizzaalgerie.ca/healthz` : 200, `service` = `pizzaalgerie`, `commit` = tête de branche déployée.
3. Les 23 pages de l'audit (`/`, `/menu`, `/offers`, `/rewards`, `/order`, `/checkout`, `/contact`, `/about`, `/faq`, `/help`, `/support`, `/support/order`, `/gift-cards`, `/phone-order`, `/track`, `/locations`, `/locations/ndg`, `/locations/saint-leonard`, `/account`, `/account/sign-in`, `/orders`, `/privacy.html`, `/data-deletion.html`) répondent 200 dans un vrai navigateur, sans erreur de console.
4. Migrations appliquées sur le PostgreSQL de Coolify.
5. Une commande réelle de Matt avec un vrai paiement Clover, la commande reçue et imprimée en cuisine. Seul Matt autorise un paiement.
6. Aucune annonce publique avant les cinq points ci-dessus.
