let fonctionnalites = [];

async function chargerBacklog() {
    const fichier = get('backlog').files[0];
    if (!fichier) {
        alert("Veuillez choisir un fichier JSON.");
        return;
    }

    try {
        const contenu = await fichier.text();
        const donnees = JSON.parse(contenu);
        fonctionnalites = donnees.fonctionnalites;
    } catch (e) {
        alert("Fichier JSON invalide.");
        console.error(e);
    }
}

function getFonctionnalite(id) {
    const f = fonctionnalites.find(f => f.id === id);
    return f ? f.titre : undefined;
}
