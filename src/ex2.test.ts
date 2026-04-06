import {concatenarArray} from './ex2.js';

let teste: string[] = ['Arrays', 'com', 'TypeScript'];
let resposta: string = "Arrays com TypeScript";

test(`Concatena array ['arrays', 'com', 'TypeScript'] com espaço = "Arrays com TypeScrip"`, () => {
    expect(concatenarArray(teste)).toBe(resposta);
});