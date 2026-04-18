const prompt = require('prompt-sync')();
let valorDolar = Number(prompt("Digite o valor em dólar (US$): "));
let cotacaoDolar = 5.25; 
let valorReal = valorDolar * cotacaoDolar;
console.log("\n--- Conversão de Moeda ---");
console.log(`Valor em Dólar: US$ ${valorDolar.toFixed(2)}`);
console.log(`Cotação utilizada: R$ ${cotacaoDolar.toFixed(2)}`);
console.log(`Valor convertido em Real: R$ ${valorReal.toFixed(2)}`);