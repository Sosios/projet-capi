let joueurs = [];

function initJoueur(){
    const elements  = document.querySelectorAll('.joueur');
    elements.forEach((element)=> {
        joueurs.push(element.value)
    })
    console.log(joueurs);
    clearPlateau();
    afficherImportBacklog();
}