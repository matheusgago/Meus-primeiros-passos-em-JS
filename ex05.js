const prompt = require('prompt-sync')();

let valorOriginal = Number(prompt("Insira o valor original da prestação: "));
let mesesAtraso = Number(prompt("Insira o número de meses em atraso: "));
let taxaJuros = Number(prompt("Insira a taxa de juros mensal (em %): "));
let valorFinal = valorOriginal * (1 + (taxaJuros / 100) * mesesAtraso);

console.log(`\n--- Detalhes da Cobrança ---`);
console.log(`Valor original: R$ ${valorOriginal.toFixed(2)}`);
console.log(`Meses de atraso: ${mesesAtraso}`);
console.log(`Taxa de juros: ${taxaJuros}% ao mês`);
console.log(`Valor total a pagar: R$ ${valorFinal.toFixed(2)}`);