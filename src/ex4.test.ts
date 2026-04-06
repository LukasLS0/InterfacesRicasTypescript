import { selecionarDoisPrimeirosElementos } from "./ex4.js";

let teste: number[] = [2,4,6,2,8,9,5];
let resultado: number[] = [2, 4];

test(`Selecionar os dois primeiros elementos de um array [2,4,6,2,8,9,5] = [2, 4]`, () => {
    expect(selecionarDoisPrimeirosElementos(teste)).toEqual(resultado)
});