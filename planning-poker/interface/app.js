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
    
    const divForm = document.createElement('div');
    divForm.style.display = 'grid';
    divForm.style.alignSelf = 'start';
    divForm.style.justifySelf = 'center';
    divForm.style.rowGap = '5px';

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
        divForm.appendChild(divJoueur);
    }

    const confirmerJoueur = document.createElement('button');
    confirmerJoueur.id = 'confirmerJoueur';
    confirmerJoueur.innerHTML = 'Confirmer';
    confirmerJoueur.onclick = initJoueur;
    confirmerJoueur.style.marginTop = '10px';
    
    divForm.appendChild(confirmerJoueur);
    plateau.appendChild(divForm);
}

function clearPlateau(){
    for (const child of plateau.children) {
        child.style.display= "none";
        //plateau.removeChild(child);
    }
}


window.onload = (event) => {
	initPlanningPoker();
};