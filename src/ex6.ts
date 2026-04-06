console.log(`6. Faça um programa TypeScript:
6.1 Crie duas classes que possuam uma interface em comum. Evite criar classes com nomes sem significado (class A, class X). Crie classes com nomes que representem algo significativo.
6.2 As classes devem possuir atributos diferentes. 
6.3 A interface deve possuir pelo menos um método. 
6.4 A implementação desse método nas classes deve utilizar os atributos.
6.5 Escreve um teste que instancie as classes criadas, altera os atributos e teste o método comum na interface.`);

interface Calculavel {
    calcularTotal(): number;
}

export class Pedido implements Calculavel {
    constructor(public prdoduto: string, public quantidade: number, public precoUnitario: number) {}

    calcularTotal(): number {
        return this.quantidade * this.precoUnitario;
    }
}

export class Assinatura implements Calculavel {
    constructor(public plano: string, public meses: number, public precoMensal: number) {}

    calcularTotal(): number {
        return this.precoMensal * this.meses;
    }
}

