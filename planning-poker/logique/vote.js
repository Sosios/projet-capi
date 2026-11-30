const cartes = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100, '?', 'café'];
let typeVote, noTour, fonctionnalite, noFonctionnalite;
let indexJoueur, votesTour;

async function initVote() {
    await chargerBacklog();
    // Un backlog invalide ou vide est refusé, jamais utilisé
    if (!Array.isArray(fonctionnalites) || fonctionnalites.length === 0) {
        fonctionnalites = [];
        return;
    }
    noFonctionnalite = 1;
    lancerVote(noFonctionnalite);
}

function lancerVote(noFonct) {
    noFonctionnalite = noFonct;
    noTour = 1;
    lancerTour();
}

// Démarre un tour : les votes sont vides, le premier joueur est invité à voter
function lancerTour() {
    votesTour = [];
    indexJoueur = 0;
    afficherPasseAppareil("F" + noFonctionnalite, joueurs[indexJoueur]);
}

// Appelée par le bouton "Je suis prêt" : affiche les cartes au joueur courant
function demarrerVoteJoueur() {
    afficherCartes("F" + noFonctionnalite, joueurs[indexJoueur]);
}

// Enregistre le vote du joueur courant sans l'afficher, puis passe au suivant
function vote(carte) {
    votesTour.push(carte);
    indexJoueur++;
    if (indexJoueur < joueurs.length) {
        afficherPasseAppareil("F" + noFonctionnalite, joueurs[indexJoueur]);
    } else {
        afficherTousOntVote("F" + noFonctionnalite);
    }
}

// Révélation : affiche les votes de tous les joueurs
function reveler() {
    afficherVotesReveles("F" + noFonctionnalite, joueurs, votesTour);
}

function terminerVote(proposition) {
    if (fonctionnalites.length > noFonctionnalite) {

    }
}

function isConsensus(votes) {

}