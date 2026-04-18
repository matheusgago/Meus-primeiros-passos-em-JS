const prompt = require('prompt-sync')();
let n3 = Number(prompt("Digite o terceiro número: "));
let n4 = Number(prompt("Digite o quarto número: "));
let produto = n1 * n3;
let soma = n2 + n4;
console.log("\n--- Resultados Selecionados ---");
console.log(`Produto do 1º (${n1}) pelo 3º (${n3}): ${produto}`);
console.log(`Soma do 2º (${n2}) com o 4º (${n4}): ${soma}`);