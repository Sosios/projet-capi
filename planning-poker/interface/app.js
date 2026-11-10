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

    const confirmerBacklog = document.createElement('button');
    confirmerBacklog.id = 'confirmerBacklog';
    confirmerBacklog.innerHTML = 'Confirmer';
    confirmerBacklog.onclick = lancerVote;

    divFormBacklog.appendChild(lblBacklog);
    divFormBacklog.appendChild(backlog);
    divFormBacklog.appendChild(confirmerBacklog);
    plateau.appendChild(divFormBacklog);

}

function afficherFonctionnalite(id){
    clearPlateau();
    const titreFonctionnalite = document.createElement('h2');
    titreFonctionnalite.innerHTML = id +': ' + getFonctionnalite(id);
    plateau.appendChild(titreFonctionnalite);
}

window.onload = (event) => {
	initPlanningPoker();
};