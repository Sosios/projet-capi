const CARTES_NUMERIQUES = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100];
const EPSILON = 1e-9;

// "?" et "café" sont des votes blancs : ignorés par toutes les règles
function estVoteNumerique(vote) {
    return typeof vote === 'number';
}

// Règle stricte : consensus total, sinon -1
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

// Règle moyenne : moyenne des votes arrondie à la carte la plus proche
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

// Export pour Jest (Node) ; dans le navigateur, la fonction reste globale
if (typeof module !== 'undefined') {
    module.exports = moteurRegles;
}