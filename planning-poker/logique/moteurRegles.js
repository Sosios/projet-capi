const CARTES_NUMERIQUES = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100];
const EPSILON = 1e-9;


/**
 * Rôle : Vérifie si un vote est numérique pour mettre de côté les cartes '?' et 'Café' pour ne pas les prendres en compte dans la validation des règles
 * @param {int} vote Ensemble des valeurs des cartes votés par chaque joueurs
 * @returns {Boolean} Si le vote est numérique cela renvoie True sinon False
 * Décision de la table : 
 * - Majorité relative : validé, voir ligne 8
 */
function estVoteNumerique(vote) {
    return typeof vote === 'number';
}

/**
 * Rôle : Donne le résultat du 1er tour, ou d'un tour à partir de la règle stricte
 * @param {int[]} votes Ensemble des valeurs des cartes votés par chaque joueurs
 * @returns {int} Valeur du vote donné à partir des votes, correspond à -1 si le vote n'est pas validé
 * Décision de la table : 
 * - Majorité relative : revote, voir ligne 2,3 et 5
 * - Majorité absolue : validé, voir ligne 1 et ligne 4
 */
function regleStricte(votes) {
    const premier = votes[0];
    return votes.every((v) => v === premier) ? premier : -1;
}

// Carte la plus proche de la valeur ; à égalité, la plus grande des deux
function carteLaPlusProche(valeur) {
    let meilleure = CARTES_NUMERIQUES[0];
    for (const carte of CARTES_NUMERIQUES) {
        // les cartes sont triées par ordre croissant : "<=" avantage la plus grande en cas d'égalité
        if (Math.abs(carte - valeur) <= Math.abs(meilleure - valeur) + EPSILON) {
            meilleure = carte;
        }
    }
    return meilleure;
}

/**
 * Rôle : Donne le résultat d'un tour à partir de la règle moyenne 
 * @param {int[]} votes Ensemble des valeurs des cartes votés par chaque joueurs
 * @returns {int} Valeur du vote calculé à partir des votes
 * Décision de la table : 
 * - Majorité relative : validé, voir ligne 6
 * - Egalité en majorité relative : validé, voir ligne 7
 * - Majorité relative avec vote '?' : validé, voir ligne 8
 */
function regleMoyenne(votes) {
    const moyenne = votes.reduce((somme, v) => somme + v, 0) / votes.length;
    return carteLaPlusProche(moyenne);
}

// Ajouter une règle = ajouter une entrée ici, sans toucher aux règles existantes
const regles = {
    strict: regleStricte,
    moyenne: regleMoyenne,
};

function moteurRegles(noTour, typeVote, votes) {
    if (!regles[typeVote]) {
        throw new Error("Type de vote inconnu : " + typeVote);
    }

    const votesValides = votes.filter(estVoteNumerique);
    if (votesValides.length === 0) {
        return -1;
    }

    // Au premier tour, la règle stricte s'applique quelle que soit la règle choisie
    const regle = noTour === 1 ? regles.strict : regles[typeVote];
    return regle(votesValides);
}

// Dans le navigateur, `module` n'existe pas : l'export ne sert qu'à Jest
if (typeof module !== 'undefined') {
    module.exports = {
        moteurRegles,
        estVoteNumerique,
        regleStricte,
        regleMoyenne,
    };
}
