console.log(`1. Faça um programa TypeScript que calcule o quadrado de cada elemento do array, use as seguintes estratégias:
a. iterando com for simples
b. iterando com forEach
1.1 Escreve um teste com o array [3,5,7,3,8,9,1]`);

export function calcularQuadradoArrayForSimples(numeros: number[]): number[] {
    let quadrados:number[] = [];
    for (const c of numeros) {
        quadrados.push(c * c);
    }
    return quadrados;
}

export function calcularQuadradoArrayForEach(numeros: number[]): number[] {
    let quadrados:number[] = [];
    numeros.forEach((valor) => {
        quadrados.push(valor * valor);
    });
    return quadrados;
}