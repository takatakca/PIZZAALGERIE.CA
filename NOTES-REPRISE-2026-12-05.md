# Reprise du 5 décembre 2026 — Pizza Algérie — Taktak

Heure : 22 h 30, Montréal. Dépôt lu : README, COMPANY-INFORMATION.md, 4 commits (du 2026-10-31), 0 ticket, 0 PR. Drive lu : « SKILL TAKATAK — donnees_canoniques_taktak.md » (2026-12-02, déclaré « la seule référence »).

## Dernier état vérifié
- Marque : une des 18 franchises de Quadro Holdings Ltée (Groupe TAKATAK). Courriel de marque : pizzaalgerie.ca@gmail.com.
- Domaine pizzaalgerie.ca : **pas encore acheté**. Achat = décision de Matt, rien n'a été acheté. Prix public .ca au catalogue : 26,39 $ CA/an (Drive, 2026-12-01).
- Aucun document Drive propre à Pizza Algérie trouvé (recherche par titre et plein texte).
- Aucun site, aucune base de données, aucun code dans ce dépôt : il ne contient que de l'information de marque.

## Écarts trouvés entre le dépôt (v3, 2026-10-31) et la référence Drive (2026-12-02)
1. **Adresse Hochelaga (3583, rue Sainte-Catherine E)** : listée dans README et COMPANY-INFORMATION. Drive : adresse fermée, « ne plus jamais utiliser ». Corrigé dans cette PR. L'ancien code postal du README (H1W 3E4) différait aussi de celui du fichier maître (H1W 2E6) : sans objet une fois l'adresse retirée.
2. **Téléphone de l'agence** : le dépôt disait +1 514-825-2825, Drive dit (833) 825-2825. Corrigé dans cette PR.
3. Emplacements de Pizza Algérie selon Drive (paires TPS/TVQ) : NDG et Saint-Léonard seulement. Cohérent avec la correction 1.

Selon la règle « conflit entre sources = STOP », ces trois corrections attendent l'oui de Matt : la PR est ouverte en brouillon, non fusionnée.

## À ne pas faire dans ce dépôt public
Les numéros TPS/TVQ et les paires par emplacement vivent dans la fiche Drive. Ils ne sont pas copiés ici : le contrôle de confidentialité du dépôt public QUADROHOLDING a échoué le 5 décembre pour ce motif.

## Blocages et décisions pour Matt
- Achat du domaine pizzaalgerie.ca : en attente de l'oui de Matt (aucun achat effectué).
- Aucun envoi externe fait. Aucun mode test, aucun WordPress, aucune base MongoDB.
- Si un site ou une API Pizza Algérie est construit plus tard : PostgreSQL sur Coolify seulement, menu = catalogue v3, LIVE seulement. Le catalogue v3 n'est pas dans ce dépôt ni dans les documents Drive retrouvés : à fournir avant toute construction.

Signé : Taktak
