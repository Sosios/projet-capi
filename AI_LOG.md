# AI_LOG.md : journal d'usage de l'IA

> À placer à la racine du dépôt. À remplir **au fil de l'eau**, pas en fin de projet. Une entrée par tâche (pas par message), en 5 lignes.
> Rappel : l'IA est autorisée pour le **code de production** et la **configuration d'outils** uniquement. Qui a fait la demande, les fichiers touchés et les commits se retrouvent dans l'historique Git : ne les recopiez pas.

## Outils utilisés (à remplir une fois)

| Outil | Modèle (si connu) | Mode (autocomplétion, chat, agent) |
|---|---|---|
| ChatGpt | - | Chat |
| Claude | Sonnet 5.5 | Chat |

Fichier d'instructions pour agent versionné (`CLAUDE.md`, `AGENTS.md`...) : oui : /agents.md

## Entrées

### AAAA-MM-JJ : <tâche en une ligne> (US-xx)

- **Demande (résumé fidèle)** : <ce que vous avez demandé, avec le contexte fourni : fichiers, tests...>
- **Résultat** : <accepté tel quel / modifié / rejeté>
- **Ce que nous avons vérifié** : <tests lancés, lecture ligne à ligne, essai manuel...>
- **Ce que nous avons changé ou rejeté, et pourquoi** : Modification du badge de ci et des prérequis, car l'ia n'avait pas toutes les informations nécessaire

### AAAA-MM-JJ : Rédaction Readme

- **Demande (résumé fidèle)** : Mettre à jour le readme, on lui a donné les nouveaux fichiers d'exemples json et les consignes 1 à 4 de la partie Readme du rendu final.
- **Résultat** : modifié 
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** : 

### 2026-11-30 : Vote caché, tour par tour (US-01, US-02, US-03)

- **Demande (résumé fidèle)** : Développe le moteur de règle, il renvoit -1 si il n'y a pas de résultat valide sinon la valeur du vote obtenu. On a fourni l'ensemble du projet ainsi que le Bloc C de la S2 et une description détaillé des différents cas possible à l'issu d'un vote.
- **Résultat** : tel quel 
- **Ce que nous avons vérifié** :  essai manuel
- **Ce que nous avons changé ou rejeté, et pourquoi** :

### 2026-11-30 : Vote caché, tour par tour (US-01)

- **Demande (résumé fidèle)** : Développe le vote caché, chaque joueur vote à son tour. On a fourni l'ensemble du projet ainsi que le Bloc C de la S2.
- **Résultat** : tel quel 
- **Ce que nous avons vérifié** :  essai manuel
- **Ce que nous avons changé ou rejeté, et pourquoi** :

### 2026-11-23 : Rédaction de l'intégration continue

- **Demande (résumé fidèle)** : Ecrit moi le CI pour le projet, le agents.md a été fourni ainsi que la consigne du Bloc B de la séance 2
- **Résultat** : modifié 
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** : On a changé les commentaires qui devaient être écrit par nous même

### 2026-11-09 : Séparation interface et logique

- **Demande (résumé fidèle)** : ça consiste en quoi de séparer l'interface et la logique
- **Résultat** : tel quel
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** :

### 2026-11-09 : (US-05)

- **Demande (résumé fidèle)** : Développe une fonction qui récupère toutes les fonctionnalités du backlog fichier JSON et les mets dans une variable fonctionnalites déclaré au préalable, et une fonction getFonctionnalite, c'est deux fonctions iront dans un fichier backlog.js. On a fourni le fichier exemples/backlog.json et le fichier /interface/app.js
- **Résultat** : modifié
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** : On a changé la fonction getFonctionnalite, elle renvoyait l'objet en entier mais on voulait juste le titre 

### 2026-11-09 : (US-05)

- **Demande (résumé fidèle)** : Rédige la partie technique du README. On lui a fournit le sujet de la séance 1 ainsi que la charte d'usage de l'IA qui est présent dans la partie organisation ainsi que les différents fichiers du projet
- **Résultat** : tel quel
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** : 
  
### 2026-12-06 : Bloc D, export JSON, pause café, sauvegarde et reprise

- **Demande (résumé fidèle)** : Écris le code de production du Bloc D (export JSON final, carte café avec sauvegarde, reprise depuis le menu). On a fourni le projet complet et l'énoncé du Bloc D. Les tests sont écrits par nous.
- **Résultat** : accepté tel quel
- **Ce que nous avons vérifié** : lecture ligne à ligne
- **Ce que nous avons changé ou rejeté, et pourquoi** :

## Bilan (à compléter en séance 4, 3 lignes)

- Nombre d'entrées et de propositions rejetées ou corrigées : 2
- Tâches où l'IA a fait gagner du temps : 6
- Tâches où l'IA a fait perdre du temps : 0
