# Planning Poker

Application web de planning poker : saisie des joueurs, import d'un backlog JSON, affichage des fonctionnalités à estimer.

## Prérequis

- Un navigateur récent (Chrome, Firefox, Edge).
- Aucune installation ni serveur : tout tourne côté navigateur.

## Lancer l'application

```bash
git clone <url-du-depot>
cd <nom-du-depot>
```

Ouvrir `index.html` dans le navigateur (double-clic, ou `open index.html` / `xdg-open index.html`).

## Utilisation

1. Saisir le nombre de joueurs, puis le pseudo de chacun.
2. Importer un fichier backlog JSON (un exemple est fourni dans `exemples/backlog.json`).
3. La première fonctionnalité du backlog s'affiche.

## Format du backlog

```json
{
  "projet": "Bibliothèque en ligne",
  "fonctionnalites": [
    { "id": "F1", "titre": "Rechercher un livre par titre" },
    { "id": "F2", "titre": "Emprunter un livre disponible" }
  ]
}
```

- `projet` : nom du projet.
- `fonctionnalites` : tableau d'objets, chacun avec un `id` (chaîne de la forme `F1`, `F2`, ... numérotée sans trou) et un `titre`.

En cas de fichier absent ou de JSON invalide, un message d'erreur s'affiche.

## Structure du code

| Fichier | Rôle |
|---|---|
| `index.html` | Page et chargement des scripts |
| `app.js` | Interface : affichage du plateau, saisie des joueurs, import du backlog |
| `backlog.js` | Chargement du JSON, `getFonctionnalite(id)` |
| `vote.js` | Déroulement du vote (en cours) |
| `exemples/` | Backlogs d'exemple |

## Choix et justification

Nous avons choisi Javascript car nous le voyons actuellement en cours, et qu'il est adapté pour le développement côté client? 
