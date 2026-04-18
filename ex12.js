const prompt = require('prompt-sync')();
let valorReal = Number(prompt("Digite o valor em Reais (R$): "));
let cotacaoDolar = 5.00; 
let valorDolar = valorReal / cotacaoDolar;
console.log("\n--- Conversão para Dólar ---");
console.log(`Valor em Real: R$ ${valorReal.toFixed(2)}`);
console.log(`Cotação considerada: R$ ${cotacaoDolar.toFixed(2)}`);
console.log(`Valor convertido: US$ ${valorDolar.toFixed(2)}`);