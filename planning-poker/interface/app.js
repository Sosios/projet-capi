let nbJoueurs, plateau;

function get(id) {
	return document.getElementById(id);
}

function initPlanningPoker() {
    plateau = get('plateau');
}

function afficherInputJoueur(){
    nbJoueurs = get('inputNbJoueurs').value;
    clearPlateau();
    const phaseTitre = document.createElement('h2');
    phaseTitre.innerHTML="Entrer le nom de chaque joueurs"
    plateau.appendChild(phaseTitre);
    
    const divFormJoueur = document.createElement('div');
    divFormJoueur.style.display = 'grid';
    divFormJoueur.style.alignSelf = 'start';
    divFormJoueur.style.justifySelf = 'center';
    divFormJoueur.style.rowGap = '5px';

    for (let i=0 ; i < nbJoueurs ; i++){
        
        const divJoueur = document.createElement('div');
        divJoueur.style.marginTop = "4px"

        const labelJoueur = document.createElement('label');
        labelJoueur.style.color= "white";
        labelJoueur.innerHTML= "Joueur " + (i+1);
        labelJoueur.style.marginRight = "5px"
        
        const inputJoueur = document.createElement('input');
        inputJoueur.className = 'joueur';

        divJoueur.appendChild(labelJoueur);
        divJoueur.appendChild(inputJoueur);
        divFormJoueur.appendChild(divJoueur);
    }

    const confirmerJoueur = document.createElement('button');
    confirmerJoueur.id = 'confirmerJoueur';
    confirmerJoueur.innerHTML = 'Confirmer';
    confirmerJoueur.onclick = initJoueur;
    confirmerJoueur.style.marginTop = '10px';
    
    divFormJoueur.appendChild(confirmerJoueur);
    plateau.appendChild(divFormJoueur);
}

function clearPlateau(){
    for (const child of plateau.children) {
        child.style.display= "none";
        //plateau.removeChild(child);
    }
}

function afficherImportBacklog(){
    clearPlateau();
    
    const lblBacklog = document.createElement('h2');
    lblBacklog.id = 'lblBacklog';
    lblBacklog.innerHTML= "Importer votre backlog (format JSON) :";

    const divFormBacklog = document.createElement('div');
    divFormBacklog.style.display = 'grid';
    divFormBacklog.style.alignSelf = 'start';
    divFormBacklog.style.justifySelf = 'center';
    divFormBacklog.style.rowGap = '5px';

    const backlog = document.createElement('input');
    backlog.type = 'file';
    backlog.id = 'backlog';

    const lblTypeVote = document.createElement('label');
    lblTypeVote.style.color = 'white';
    lblTypeVote.htmlFor = 'typeVote';
    lblTypeVote.textContent = 'Règle de validation :';

    const selectTypeVote = document.createElement('select');
    selectTypeVote.id = 'typeVote';
    [['strict', 'Stricte'], ['moyenne', 'Moyenne']].forEach(([valeur, texte]) => {
        const option = document.createElement('option');
        option.value = valeur;
        option.textContent = texte;
        selectTypeVote.appendChild(option);
    });

    const confirmerBacklog = document.createElement('button');
    confirmerBacklog.id = 'confirmerBacklog';
    confirmerBacklog.innerHTML = 'Confirmer';
    confirmerBacklog.onclick = initVote;

    divFormBacklog.appendChild(lblBacklog);
    divFormBacklog.appendChild(backlog);
    divFormBacklog.appendChild(lblTypeVote);
    divFormBacklog.appendChild(selectTypeVote);
    divFormBacklog.appendChild(confirmerBacklog);
    plateau.appendChild(divFormBacklog);

}

function afficherFonctionnalite(id){
    clearPlateau();
    const titreFonctionnalite = document.createElement('h2');
    titreFonctionnalite.innerHTML = id +': ' + getFonctionnalite(id);
    plateau.appendChild(titreFonctionnalite);
}

// Écran intermédiaire : aucun vote n'est visible, on invite le joueur suivant
function afficherPasseAppareil(id, nomJoueur){
    afficherFonctionnalite(id);

    const divPasse = document.createElement('div');
    divPasse.className = 'zoneVote';

    const message = document.createElement('p');
    message.className = 'messageVote';
    message.textContent = "Au tour de " + nomJoueur;

    const btnPret = document.createElement('button');
    btnPret.id = 'btnPret';
    btnPret.textContent = "Voir mes cartes";
    btnPret.onclick = demarrerVoteJoueur;

    divPasse.appendChild(message);
    divPasse.appendChild(btnPret);
    plateau.appendChild(divPasse);
}

// Les cartes d'un joueur ; un clic enregistre le vote et masque tout
function afficherCartes(id, nomJoueur){
    afficherFonctionnalite(id);

    const divVote = document.createElement('div');
    divVote.className = 'zoneVote';

    const message = document.createElement('p');
    message.className = 'messageVote';
    message.textContent = nomJoueur + ", choisissez une carte";
    divVote.appendChild(message);

    const divCartes = document.createElement('div');
    divCartes.id = 'cartes';
    cartes.forEach((carte) => {
        const btn = document.createElement('button');
        btn.className = 'carte';
        btn.textContent = carte;
        btn.onclick = () => vote(carte);
        divCartes.appendChild(btn);
    });
    divVote.appendChild(divCartes);
    plateau.appendChild(divVote);
}

function afficherTousOntVote(id){
    afficherFonctionnalite(id);

    const divFin = document.createElement('div');
    divFin.className = 'zoneVote';

    const message = document.createElement('p');
    message.className = 'messageVote';
    message.textContent = "Tous les joueurs ont voté";

    const btnReveler = document.createElement('button');
    btnReveler.id = 'btnReveler';
    btnReveler.textContent = "Révéler les votes";
    btnReveler.onclick = reveler;

    divFin.appendChild(message);
    divFin.appendChild(btnReveler);
    plateau.appendChild(divFin);
}

function afficherVotesReveles(id, noms, votes, resultat){
    afficherFonctionnalite(id);

    const divResultat = document.createElement('div');
    divResultat.className = 'zoneVote';
    divResultat.id = 'votesReveles';

    noms.forEach((nom, i) => {
        const ligne = document.createElement('p');
        ligne.className = 'messageVote';
        ligne.textContent = nom + " : " + votes[i];
        divResultat.appendChild(ligne);
    });

    const verdict = document.createElement('p');
    verdict.className = 'messageVote';
    const bouton = document.createElement('button');

    if (resultat === -1) {
        verdict.textContent = "Pas de résultat valide au tour " + noTour;
        bouton.id = 'btnNouveauTour';
        bouton.textContent = "Nouveau tour";
        bouton.onclick = nouveauTour;
    } else {
        verdict.textContent = "Estimation validée : " + resultat;
        bouton.id = 'btnSuivant';
        bouton.textContent = (fonctionnalites.length > noFonctionnalite) ? "Fonctionnalité suivante" : "Terminer";
        bouton.onclick = () => terminerVote(resultat);
    }

    divResultat.appendChild(verdict);
    divResultat.appendChild(bouton);
    plateau.appendChild(divResultat);
}

function afficherFinSession(liste){
    clearPlateau();

    const titre = document.createElement('h2');
    titre.textContent = "Estimations terminées";
    plateau.appendChild(titre);

    const divFin = document.createElement('div');
    divFin.className = 'zoneVote';
    divFin.id = 'finSession';
    liste.forEach((e) => {
        const ligne = document.createElement('p');
        ligne.className = 'messageVote';
        ligne.textContent = e.id + " : " + getFonctionnalite(e.id) + " → " + e.estimation;
        divFin.appendChild(ligne);
    });
    plateau.appendChild(divFin);

    const btnExport = document.createElement('button');
    btnExport.id = 'btnExport';
    btnExport.textContent = "Télécharger l'export JSON";
    btnExport.onclick = () => {
        const contenu = JSON.stringify(construireExport(typeVote, fonctionnalites, liste), null, 2);
        telechargerJson('estimations.json', contenu);
    };
    plateau.appendChild(btnExport);
}

// Fin propre quand tous les joueurs ont joué café : plus de vote, seulement la sauvegarde
function afficherPauseCafe(contenuSauvegarde){
    clearPlateau();

    const titre = document.createElement('h2');
    titre.textContent = "Pause café";
    plateau.appendChild(titre);

    const divCafe = document.createElement('div');
    divCafe.className = 'zoneVote';
    divCafe.id = 'pauseCafe';

    const message = document.createElement('p');
    message.className = 'messageVote';
    message.textContent = "Tous les joueurs ont joué café. Téléchargez la sauvegarde pour reprendre plus tard.";

    const btnTelecharger = document.createElement('button');
    btnTelecharger.id = 'btnSauvegarde';
    btnTelecharger.textContent = "Télécharger la sauvegarde";
    btnTelecharger.onclick = () => telechargerJson('sauvegarde-planning-poker.json', contenuSauvegarde);

    const btnMenu = document.createElement('button');
    btnMenu.id = 'btnMenu';
    btnMenu.textContent = "Retour au menu";
    btnMenu.onclick = () => location.reload();

    divCafe.appendChild(message);
    divCafe.appendChild(btnTelecharger);
    divCafe.appendChild(btnMenu);
    plateau.appendChild(divCafe);
}

// Propose un fichier JSON au téléchargement
function telechargerJson(nomFichier, contenu){
    const lien = document.createElement('a');
    lien.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(contenu);
    lien.download = nomFichier;
    lien.click();
}

window.onload = (event) => {
	initPlanningPoker();
};