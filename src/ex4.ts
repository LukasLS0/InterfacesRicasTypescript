console.log(`4. Faça um programa que leia o array pegue apenas os dois primeiros elementos. Use o método SLICE da classe Array.
4.1 Escreva um teste com o array [2,4,6,2,8,9,5]`);

export const selecionarDoisPrimeirosElementos = (array: number[]): number[] => array.slice(0, 2);
