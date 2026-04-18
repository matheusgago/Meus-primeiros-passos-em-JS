const prompt = require('prompt-sync')();
let n1 = parseInt(prompt("Digite o primeiro número inteiro: "));
let n2 = parseInt(prompt("Digite o segundo número inteiro: "));
let n3 = parseInt(prompt("Digite o terceiro número inteiro: "));
let n4 = parseInt(prompt("Digite o quarto número inteiro: "));
let soma = n1 + n2 + n3 + n4;
let multiplicacao = n1 * n2 * n3 * n4;

console.log("\n--- Resultados ---");
console.log(`${n1} + ${n2} + ${n3} + ${n4} = ${soma}`);
console.log(`${n1} x ${n2} x ${n3} x ${n4} = ${multiplicacao}`);