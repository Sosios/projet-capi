const VERSION_SAUVEGARDE = 1;
const CARTE_CAFE = 'café';

function tousCafe(votes) {
    return votes.length > 0 && votes.every((v) => v === CARTE_CAFE);
}

function construireEtat(joueurs, regle, backlog, estimations, noFonctionnalite) {
    return {
        version: VERSION_SAUVEGARDE,
        joueurs: [...joueurs],
        regle: regle,
        backlog: backlog.map((f) => ({ ...f })),
        estimations: estimations.map((e) => ({ ...e })),
        noFonctionnalite: noFonctionnalite,
    };
}

function validerEtat(etat, reglesConnues) {
    if (etat === null || typeof etat !== 'object' || Array.isArray(etat)) {
        throw new Error("la sauvegarde n'est pas un objet");
    }
    if (etat.version !== VERSION_SAUVEGARDE) {
        throw new Error("version de sauvegarde inconnue");
    }

    if (!Array.isArray(etat.joueurs) || etat.joueurs.length === 0
        || !etat.joueurs.every((j) => typeof j === 'string')) {
        throw new Error("joueurs manquants ou invalides");
    }

    if (typeof etat.regle !== 'string' || etat.regle === ''
        || (reglesConnues && !reglesConnues.includes(etat.regle))) {
        throw new Error("règle manquante ou inconnue");
    }

    if (!Array.isArray(etat.backlog) || etat.backlog.length === 0
        || !etat.backlog.every((f) => f !== null && typeof f === 'object'
            && typeof f.id === 'string' && typeof f.titre === 'string')) {
        throw new Error("backlog manquant ou invalide");
    }

    if (!Number.isInteger(etat.noFonctionnalite)
        || etat.noFonctionnalite < 1 || etat.noFonctionnalite > etat.backlog.length) {
        throw new Error("fonctionnalité courante invalide");
    }

    // Les fonctionnalités avant la courante sont estimées, dans l'ordre du backlog
    if (!Array.isArray(etat.estimations) || etat.estimations.length !== etat.noFonctionnalite - 1) {
        throw new Error("estimations incohérentes avec la fonctionnalité courante");
    }
    etat.estimations.forEach((e, i) => {
        if (e === null || typeof e !== 'object' || e.id !== etat.backlog[i].id
            || typeof e.estimation !== 'number' || !Number.isFinite(e.estimation)) {
            throw new Error("estimation invalide pour " + etat.backlog[i].id);
        }
    });
}

function serialiser(etat) {
    return JSON.stringify(etat, null, 2);
}

function deserialiser(texte, reglesConnues) {
    let etat;
    try {
        etat = JSON.parse(texte);
    } catch (e) {
        throw new Error("le fichier n'est pas du JSON valide");
    }
    validerEtat(etat, reglesConnues);
    return etat;
}

function construireExport(regle, backlog, estimations) {
    return {
        regle: regle,
        fonctionnalites: backlog.map((f) => {
            const estimee = estimations.find((e) => e.id === f.id);
            return {
                id: f.id,
                titre: f.titre,
                difficulte: estimee ? estimee.estimation : null,
            };
        }),
    };
}

if (typeof module !== 'undefined') {
    module.exports = {
        tousCafe,
        construireEtat,
        validerEtat,
        serialiser,
        deserialiser,
        construireExport,
    };
}
