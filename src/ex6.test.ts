import {Pedido, Assinatura} from './ex6.js';



test('Pedido', () => {
    const pedidoTeste = new Pedido('Air Cooler', 3, 100);
    pedidoTeste.prdoduto = "Memória RAM 8GB DDR4";
    pedidoTeste.quantidade = 1
    pedidoTeste.precoUnitario = 550;
    expect(pedidoTeste.calcularTotal()).toBe(550);
});

test('Assinatura', () => {
    const assinaturaTeste = new Assinatura('Diamante', 12, 200);
    assinaturaTeste.meses = 6;
    expect(assinaturaTeste.calcularTotal()).toBe(1200);
});