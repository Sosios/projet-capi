# Planning Poker

[![CI](https://github.com/Sosios/projet-capi/actions/workflows/ci.yml/badge.svg)](https://github.com/Sosios/projet-capi/actions/workflows/ci.yml)

Application web de planning poker qui tourne entièrement dans le navigateur.
On saisit les joueurs, on importe un backlog JSON, puis l'équipe vote fonctionnalité par fonctionnalité.
Le résultat (difficulté par fonctionnalité) s'exporte en JSON, et la session peut être sauvegardée puis reprise.

## Installation et lancement

### Prérequis

| Outil | Version | Usage |
|---|---|---|
| Navigateur récent (Chrome, Firefox, Edge) | Chrome ≥ 120, Firefox ≥ 120, Edge ≥ 120 | Lancer l'application |
| Node.js | 20 (version utilisée par la CI) | Lancer les tests et générer la documentation |
| npm | ≥ 10 (fourni avec Node 20) | Installer les dépendances |
| Git | ≥ 2.30 | Cloner le dépôt |

### Lancer l'application

```bash
git clone https://github.com/Sosios/projet-capi
cd projet-capi
xdg-open index.html     # Linux
# open index.html       # macOS
# start index.html      # Windows
```

Aucune installation ni serveur : on peut aussi ouvrir `index.html` par double-clic.

### Lancer les tests

```bash
npm ci
npm test
```

Ce sont exactement les commandes exécutées par la CI (`.github/workflows/ci.yml`).

## Utilisation

1. Saisir le nombre de joueurs, puis le pseudo de chacun.
2. Choisir la règle de calcul (voir [Règles implémentées](#règles-implémentées)).
3. Importer un fichier backlog JSON (exemple : [`exemples/backlog.json`](exemples/backlog.json)) ou reprendre une session sauvegardée.
4. Voter pour chaque fonctionnalité, jusqu'à la dernière.
5. Exporter les estimations finales, ou sauvegarder la session pour la reprendre plus tard.

En cas de fichier absent ou de JSON invalide, un message d'erreur s'affiche.

## Format des fichiers JSON

### Backlog (entrée)

Fichier importé au démarrage.

```json
{
  "projet": "Bibliothèque en ligne",
  "fonctionnalites": [
    { "id": "F1", "titre": "Rechercher un livre par titre" },
    { "id": "F2", "titre": "Emprunter un livre disponible" },
    { "id": "F3", "titre": "Recevoir un rappel avant la date de retour" }
  ]
}
```

| Champ | Type | Description |
|---|---|---|
| `projet` | chaîne | Nom du projet |
| `fonctionnalites` | tableau | Fonctionnalités à estimer |
| `fonctionnalites[].id` | chaîne | Identifiant de la forme `F1`, `F2`, … numéroté sans trou |
| `fonctionnalites[].titre` | chaîne | Intitulé de la fonctionnalité |

### Export final (sortie)

Produit à la fin du vote : une difficulté par fonctionnalité.

```json
{
  "regle": "moyenne",
  "fonctionnalites": [
    { "id": "F1", "titre": "Rechercher un livre par titre", "difficulte": 5 },
    { "id": "F2", "titre": "Emprunter un livre disponible", "difficulte": 5 },
    { "id": "F3", "titre": "Recevoir un rappel avant la date de retour", "difficulte": 1 }
  ]
}
```

| Champ | Type | Description |
|---|---|---|
| `regle` | chaîne | Règle utilisée pour calculer les difficultés |
| `fonctionnalites[].id` / `titre` | chaîne | Repris du backlog |
| `fonctionnalites[].difficulte` | nombre | Estimation retenue pour la fonctionnalité |

### Sauvegarde (session en cours)

Permet d'interrompre une session et de la reprendre plus tard, avec les votes déjà validés.

```json
{
  "version": 1,
  "joueurs": ["Halim", "Lenny", "Jennifer", "Laila", "Frantxa"],
  "regle": "moyenne",
  "backlog": [
    { "id": "F1", "titre": "Rechercher un livre par titre" },
    { "id": "F2", "titre": "Emprunter un livre disponible" },
    { "id": "F3", "titre": "Recevoir un rappel avant la date de retour" }
  ],
  "estimations": [
    { "id": "F1", "estimation": 5 },
    { "id": "F2", "estimation": 5 }
  ],
  "noFonctionnalite": 3
}
```

| Champ | Type | Description |
|---|---|---|
| `version` | nombre | Version du format de sauvegarde (actuellement `1`) |
| `joueurs` | tableau de chaînes | Pseudos des joueurs |
| `regle` | chaîne | Règle de calcul choisie |
| `backlog` | tableau | Fonctionnalités, même structure que dans le backlog d'entrée |
| `estimations` | tableau | Estimations déjà validées (`id` + `estimation`) |
| `noFonctionnalite` | nombre | Numéro (à partir de 1) de la fonctionnalité en cours de vote |

Dans l'exemple, F1 et F2 sont estimées et la session reprend à la fonctionnalité 3.

Des exemples complets sont disponibles dans le dossier [`exemples/`](exemples/).

## Règles implémentées

| Règle | Valeur de `regle` | Principe |
|---|---|---|
| Stricte | `strict` | La difficulté est retenue s'il y a la majorité absolue pour une carte |
| Moyenne | `moyenne` | La difficulté retenue est la moyenne des votes |

**Comment choisir la règle** : elle se sélectionne dans l'interface avant le début du vote via une liste déroulante. Le choix est inscrit dans le champ `regle` de la sauvegarde et de l'export.

## Documentation générée
 
La documentation est générée avec [TypeDoc](https://typedoc.org/) à partir des commentaires du code. La CI la produit à chaque push ou pull request sur `main`.
 
**Dans la CI** : onglet *Actions* du dépôt → dernier workflow réussi → section *Artifacts* → télécharger `documentation`, puis ouvrir `index.html` dans le dossier extrait.
 
**En local** :
 
```bash
npm ci
npx typedoc
```
 
La documentation est alors générée dans le dossier `docs-site/` ; ouvrir `docs-site/index.html` dans le navigateur.

## Structure du code

| Fichier | Rôle |
|---|---|
| `index.html` | Page et chargement des scripts |
| `app.js` | Interface : affichage du plateau, saisie des joueurs, import du backlog |
| `backlog.js` | Chargement du JSON, `getFonctionnalite(id)` |
| `vote.js` | Déroulement du vote |
| `exemples/` | Backlogs et fichiers JSON d'exemple |

## Choix et justification

Nous avons choisi JavaScript car nous le voyons actuellement en cours, et qu'il est adapté au développement côté client.
Pour la règles suplémentaire suplémentaire nous avons choisi la moyenne, mais celle ci n'est pas très juste est une règle médiane aurait peut être était plus préférable.
On a choisi de prendre en compte la carte café que si tout le monde l'utilise, cela réduit donc son champ d'action, de même pour la carte "?" qui pour seul fonction un vote blanc.