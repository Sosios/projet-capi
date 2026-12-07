const { construireEtat,
        serialiser,
        deserialiser  } = require('../logique/sauvegarde');



test('test_aller_retour_sauvegarde', ()=> {
    const etat = {joueurs: ['j1', 'j2'],
            regle: 'strict',
            backlog: [{ id: 'F1', titre: 'Rechercher un livre' }, { id: 'F2', titre: 'Emprunter un livre' }],
            estimations: [{ id: 'F1', estimation: 5 }],
            noFonctionnalite: 2
    };
    const etatConstruit = construireEtat(etat.joueurs, etat.regle, etat.backlog, etat.estimations, etat.noFonctionnalite);
    const texte = serialiser(etatConstruit);
    const deserial = deserialiser(texte,['strict','moyenne']);
    expect(deserial).toEqual({version: 1, ...etat});
})