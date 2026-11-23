const moteurRegles = require('../logique/moteurRegles');

test('test_CA_03_1_tour1_non_unanime', ()=> {
    expect(moteurRegles(1,'moyenne',[5,5,8])).toBe(-1);
})

test('test_CA_03_1_tour1_unanime', ()=> {
    expect(moteurRegles(1,'moyenne',[5,5,5])).toBe(5);
})

test('test_CA_03_1_strict', ()=> {
    expect(moteurRegles(1,'moyenne',[5,5,8])).toBe(-1);
})

test('test_CA_03_1_moyenne', ()=> {
    expect(moteurRegles(1,'moyenne',[5,5,8])).toBe(5);
})

test('test_CA_02_1_moyenne_ecart_parfait', ()=> {
    expect(moteurRegles(1,'moyenne',[5,5,8,8])).toBe(8);
})