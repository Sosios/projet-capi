## Projet
Application de planning poker. Un responsable crée une session, les participants votent avec des cartes pour chaque fonctionnalités, la session produit un fichier JSON avec les estimations.

## Domaine
- Cartes : 0, 1/2, 1, 2, 3, 5, 8, 13, 20, 40, 100, plus la carte café (demande de pause).
- Règles de validation d'une estimation :
  - **strict** : validée seulement si tous les votes sont identiques, sinon nouveau tour.
  - **moyenne** : à partir du second tour, la moyenne est arrondie à la carte supérieure la plus proche (une moyenne qui est déjà une carte reste inchangée).
  - **premier tour** : quelle que soit la règle sélectionnée, le premier tour exige l'unanimité.
- Carte café jouée par tous : la session est sauvegardée en JSON et proposée au téléchargement.
- Un backlog invalide est refusé, jamais utilisé.

## Stack
- Langage / framework : JavaScript

## Définition de Done
Une US est **terminée** quand **toutes** les conditions suivantes sont vraies (DoD proposée : adoptez-la ou modifiez-en une).

| # | Condition | Comment on la vérifie |
|---|---|---|
| 1 | Les critères d'acceptation de l'US sont satisfaits | Un test par critère, nommé avec son identifiant (à partir de la séance 2) ; sinon essai à la main |
| 2 | Le code a été relu par le copilote | La PR porte un commentaire ou une approbation du copilote |
| 3 | Les tests passent | La commande de test du README réussit ; la CI est verte (à partir de la séance 2) |
| 4 | Le README est à jour si la façon de lancer ou de tester a changé | Les commandes du README fonctionnent après un `git clone` |
| 5 | Si l'IA a servi, une entrée existe dans `AI_LOG.md` | L'entrée cite l'US |

## À ne pas faire
- Ne pas ajouter de fonctionnalité hors des user stories du sprint en cours.