const cartes = [0,0.5,1,2,3,5,8,13,20,40,100,'?','café']
let typeVote, noTour, fonctionnalite, noFonctionnalite;


async function lancerVote(){
    await chargerBacklog();
    noFonctionnalite = 1;
    afficherFonctionnalite("F" + noFonctionnalite)
}

function vote(carte){
    
}

function terminerVote(proposition){

}

function isConsensus(votes){

}


