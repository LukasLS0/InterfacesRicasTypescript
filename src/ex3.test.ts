import {arrayOrdernarDescrescente} from './ex3.js';

let teste: string[]= ['carro', 'boneco', 'ave', 'lapis'];
let resultado: string[] = ['lapis', 'carro', 'boneco', 'ave'];

test(`Ordenar array em ordem descresencete ['carro', 'boneco', 'ave', 'lapis'] = ['lapis', 'carro', 'boneco', 'ave']`, () => {
    expect(arrayOrdernarDescrescente(teste)).toEqual(resultado);
});