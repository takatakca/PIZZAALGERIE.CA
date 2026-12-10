# Analyse d'un concurrent direct — Pizza Madona (Anjou / Saint-Léonard)

Date : 2026-12-10 · Auteur : Taktak · Méthode : site officiel **réellement ouvert** (`https://pizzamadonachaumont.com/`, WebFetch). L'URL du site officiel vient de la fiche RestoMontreal (8657 av. Chaumont, H1K 1N5, secteur Anjou-St-Léonard). Aucune donnée ci-dessous ne vient de mémoire.

## Pourquoi ce concurrent
Pizzeria de quartier du même secteur (Anjou-Saint-Léonard), mêmes produits (pizza, poutine, frites, ailes, sous-marins), livraison et emporter, forte base d'avis (233 avis Google affichés sur le site).

## Ce que son site offre (vérifié sur la page)
- Page d'accueil unique, FR/EN, sections : menu, commande, avis, carte, heures, téléphone.
- Commande : par téléphone, ou via DoorDash et Uber Eats (aucune commande directe sur son site).
- Menu : **deux images**, sans noms ni prix en texte.
- Avis : 233 avis Google mis en avant.
- Heures : dim–mer 11 h–20 h 30 ; jeu–sam 11 h–21 h. Tél. 514-351-3516.
- Absents de la page : promotions, cartes-cadeaux, fidélité, suivi de commande, ramassage détaillé, frais/zone de livraison, réseaux sociaux.

## Comparaison avec notre site (état du code, non LIVE)
| Sujet | Pizza Madona | Pizza Algérie (code du PR #2) |
|---|---|---|
| Commande directe en ligne | Non (téléphone + DoorDash/Uber Eats) | Oui : panier, paiement Clover, page `/order` |
| Menu lisible/indexable | Images seulement | Menu texte structuré, indexable |
| Suivi de commande | Non | Oui : `/track`, `/orders/$orderId` |
| Offres / fidélité | Aucune | Pages `/offers`, `/rewards` (aucune offre saisie : à fournir par Matt) |
| Cartes-cadeaux | Non | Page `/gift-cards` présente dans le code |
| Commande par téléphone | Oui | Page `/phone-order` |
| FAQ / aide | Non | `/faq`, `/help`, `/support` |
| Langues | FR/EN | FR/EN/ES |
| Heures | 11 h–20 h 30/21 h | 11 h–23 h (donnée de Matt) |
| Avis Google affichés | 233 avis | Aucun : profil Google non confirmé |

## Écarts à combler (utiles, sans rien inventer)
1. **Avis** : seul avantage net du concurrent. À afficher dès que le profil Google de Pizza Algérie est confirmé par Matt.
2. **Prix** : le concurrent n'en affiche pas en texte ; on ne compare donc pas les prix (impossible à vérifier).
3. **Offres** : `/offers` est vide tant que Matt ne fournit pas de promotions.
4. **Canaux tiers** : le concurrent est sur DoorDash et Uber Eats ; nous n'avons qu'Uber Eats renseigné (DoorDash retiré faute de fiche confirmée).

## Conclusion
Sur les fonctions, notre site dépasse ce concurrent (commande directe, suivi, offres, cartes-cadeaux, aide, 3 langues). Il ne le dépasse réellement qu'une fois LIVE ; l'avantage des avis reste à rattraper. Aucun code n'a été ajouté : rien de manquant à égaler côté fonctions.

— Taktak
