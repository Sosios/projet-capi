const VERSION_SAUVEGARDE = 1;
const CARTE_CAFE = 'café';

/**
 * Rôle : détecte la pause café, c'est-à-dire tous les joueurs qui jouent la carte café
 * @param {(number|string)[]} votes Cartes jouées par chaque joueur au tour courant
 * @returns {Boolean} True seulement si tous les votes sont la carte café (un seul café parmi d'autres cartes ne compte pas)
 */
function tousCafe(votes) {
    return votes.length > 0 && votes.every((v) => v === CARTE_CAFE);
}

/**
 * Rôle : rassemble l'état d'une partie en un objet simple, prêt à être écrit en JSON
 * @param {string[]} joueurs Pseudos des joueurs
 * @param {string} regle Règle de validation choisie ('strict', 'moyenne'...)
 * @param {{id: string, titre: string}[]} backlog Toutes les fonctionnalités du backlog
 * @param {{id: string, estimation: number}[]} estimations Fonctionnalités déjà estimées
 * @param {number} noFonctionnalite Numéro (à partir de 1) de la fonctionnalité en cours d'estimation
 * @returns {Object} L'état de la partie
 */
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

/**
 * Rôle : vérifie qu'un état chargé est complet et cohérent ; un état invalide est refusé, jamais utilisé
 * @param {Object} etat L'état lu dans un fichier
 * @param {string[]} [reglesConnues] Règles acceptées ; si absent, seule la présence d'une règle est vérifiée
 * @throws {Error} Si l'état est invalide, avec la raison dans le message
 */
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

/**
 * Rôle : transforme un état en texte JSON pour le fichier de sauvegarde
 * @param {Object} etat L'état de la partie
 * @returns {string} Le texte JSON
 */
function serialiser(etat) {
    return JSON.stringify(etat, null, 2);
}

/**
 * Rôle : relit un fichier de sauvegarde et vérifie son contenu
 * @param {string} texte Contenu du fichier JSON
 * @param {string[]} [reglesConnues] Règles acceptées (voir validerEtat)
 * @returns {Object} L'état de la partie
 * @throws {Error} Si le texte n'est pas du JSON ou si l'état est invalide
 */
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

/**
 * Rôle : construit l'export de fin de session, chaque fonctionnalité avec sa difficulté estimée
 * @param {string} regle Règle de validation choisie
 * @param {{id: string, titre: string}[]} backlog Toutes les fonctionnalités du backlog
 * @param {{id: string, estimation: number}[]} estimations Estimations validées
 * @returns {{regle: string, fonctionnalites: {id: string, titre: string, difficulte: (number|null)}[]}} L'export (difficulte vaut null si la fonctionnalité n'a pas été estimée)
 */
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
