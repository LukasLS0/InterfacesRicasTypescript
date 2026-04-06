import { arrayExtrairPares } from "./ex5.js";

let teste: number[] = [8, 3, 9, 5, 6, 12];
let resultado: number[] = [8, 6, 12];


test(`Extrair números pares de um array [8, 3, 9, 5, 6, 12] = [8, 6, 12]`, () => {
    expect(arrayExtrairPares(teste)).toEqual(resultado);
});