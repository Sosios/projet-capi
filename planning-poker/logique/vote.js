const cartes = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100, '?', 'café'];
let typeVote, noTour, fonctionnalite, noFonctionnalite;
let indexJoueur, votesTour;
let estimations = [];

async function initVote() {
    // Le type de vote est choisi sur l'écran d'import du backlog
    typeVote = get('typeVote').value;
    await chargerBacklog();
    // Un backlog invalide ou vide est refusé, jamais utilisé
    if (!Array.isArray(fonctionnalites) || fonctionnalites.length === 0) {
        fonctionnalites = [];
        return;
    }
    estimations = [];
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

// Appelée par le bouton "Voir mes cartes" : affiche les cartes au joueur courant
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

// Révélation : le moteur dit si la fonctionnalité est validée (valeur) ou non (-1)
function reveler() {
    const resultat = moteurRegles(noTour, typeVote, votesTour);
    afficherVotesReveles("F" + noFonctionnalite, joueurs, votesTour, resultat);
}

// Pas de résultat valide : nouveau tour sur la même fonctionnalité
function nouveauTour() {
    noTour++;
    lancerTour();
}

// Fonctionnalité validée : on enregistre l'estimation puis on passe à la suivante
function terminerVote(proposition) {
    estimations.push({ id: fonctionnalites[noFonctionnalite - 1].id, estimation: proposition });
    if (fonctionnalites.length > noFonctionnalite) {
        lancerVote(noFonctionnalite + 1);
    } else {
        afficherFinSession(estimations);
    }
}