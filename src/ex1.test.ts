import {calcularQuadradoArrayForSimples, calcularQuadradoArrayForEach} from './ex1.js';

let teste:number[] =    [3,  5,  7, 3,  8,  9, 1];
let resposta:number[] = [9, 25, 49, 9, 64, 81, 1];
test('Cacular o quadrado do array(for simples) [3,5,7,3,8,9,1] = [9, 25, 49, 9, 64, 81, 1]', () => {
    expect(calcularQuadradoArrayForSimples(teste)).toStrictEqual(resposta);
});

test('Cacular o quadrado do array(for each) [3,5,7,3,8,9,1] = [9, 25, 49, 9, 64, 81, 1]', () => {
    expect(calcularQuadradoArrayForEach(teste)).toStrictEqual(resposta);
});