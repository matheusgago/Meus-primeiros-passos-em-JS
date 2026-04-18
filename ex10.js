
const prompt = require('prompt-sync')();
let num1 = parseInt(prompt("Digite o primeiro número inteiro: "));
let num2 = parseInt(prompt("Digite o segundo número inteiro: "));
let diferenca = num1 - num2;
console.log(`\n--- Resultado ---`);
console.log(`A diferença entre ${num1} e ${num2} é: ${diferenca}`);