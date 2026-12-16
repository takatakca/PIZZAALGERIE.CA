# Clone pppmtl → PIZZAALGERIE.CA (Pizza Algérie) — préparé 2026-12-14, approuvé Matt — Taktak

- Source re-pinnée : `takatakca/pppmtl` main `a3fbf33ece369690876ec3c7f129208b0a2b6404` (healthz live pppmtl.com = même SHA) ; recette `takatakca/BMBD.CA` `f3d61954bb458e9a1d957f804b48da31f5c90d83`.
- Payload poussé sur `clone-pppmtl-2026-12-14` : `.clone-bootstrap/apply_clone.py` + `locations-72.json` assainies (67 confirmés affichés, 5 pending « à venir » sans adresse, aucune adresse inventée, aucune référence fiscale, aucun candidat) + `clone-bootstrap.yml.txt` + `ci.yml.txt`.
- Canoniques : 450-999-4999, livraison 5,00 $, menu/prix source intacts, marque par défaut `pizzaalgerie`, domaine `pizzaalgerie.ca`. README + COMPANY-INFORMATION préservés byte-identiques par le script. Exclusions : QUADRO-HOLDINGS/, mobile/, workflows ppp seulement.
- Blocage vérifié en direct 2026-12-15 : créer `.github/workflows/*` via l'app GitHub du connecteur = 403 « Resource not accessible by integration » (permission workflows toujours absente malgré l'approbation). Aucun contournement, aucun paiement, aucun courriel, aucun domaine déplacé.
- Geste exact (session GitHub Matt, 2 fichiers, contenu = les .txt du payload) : créer `.github/workflows/ci.yml` puis `.github/workflows/clone-bootstrap.yml` sur cette branche — https://github.com/takatakca/PIZZAALGERIE.CA/new/clone-pppmtl-2026-12-14?filename=.github/workflows/clone-bootstrap.yml — le push du bootstrap déclenche le clone (binaires inclus), puis CI de la PR ; merger seulement CI verte, mergeable revérifié juste avant.
- Alternative durable : accorder « Workflows: Read and write » à l'app GitHub sur takatakca, puis Taktak crée les 2 fichiers et suit les runs.

— Taktak

## Contrôle indépendant du 16 décembre 2026 — audit ChatGPT GPT-6

- PR #4 vérifiée **ouverte, brouillon, non fusionnée**; base `main` `d7502ea55b0e94a069f3f01abba31d3a683f0c5a`, tête `1af3b53c5dd2b9b498ed2cc022945823a66b0f96` au contrôle.
- Le dossier `.clone-bootstrap/` contient bien les quatre éléments préparés : script Python, `ci.yml.txt`, `clone-bootstrap.yml.txt`, `locations-72.json`. Il n'y a **pas** de `.github/workflows/` dans cet arbre candidat. Le statut 403 est documenté par le contrôle du 15 décembre, non retesté par une tentative d'écriture ici.
- **Contradiction de données à trancher avant publication :** `README.md` sur la branche candidate annonce encore Hochelaga (3583 rue Sainte-Catherine E) et « domaine à commander », alors que la PR #1 indique que l'adresse est fermée et que les données canoniques sont en conflit. Ne pas altérer l'information publique sans décision propriétaire; ne pas acheter le domaine.
- **Contrôle de sécurité statique :** `apply_clone.py` efface dans le répertoire cible tous les éléments sauf `.git` et `.clone-bootstrap`, en conservant sous `.github` uniquement `clone-bootstrap.yml`; le workflow prévu refait ensuite un checkout des workflows. Exécuter uniquement dans un clone de travail jetable isolé, jamais dans un répertoire contenant du travail non sauvegardé. Revoir et tester la copie, les exclusions, les données de marque, les prix et les assets avant toute intégration.
- **À finir :** régler le droit GitHub Workflows par une voie autorisée, déclencher le bootstrap sur la branche de PR #4, vérifier CI/typecheck/lint/tests/build et les écarts marque/catalogue, choisir les données canoniques et l'adresse fermée, puis obtenir l'accord explicite pour fusion et déploiement.
- **Verdict : NO-GO LIVE**. Aucune fusion, aucun secret, aucune dépense, aucun DNS, aucune commande ni modification de production dans ce contrôle. Cette mise à jour ne certifie aucun build.

— Audit ChatGPT GPT-6, 2026-12-16
