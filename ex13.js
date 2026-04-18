const prompt = require('prompt-sync')();
let n1 = Number(prompt("Digite o primeiro número: "));
let n2 = Number(prompt("Digite o segundo número: "));
let n3 = Number(prompt("Digite o terceiro número: "));
let somaQuadrados = (n1 ** 2) + (n2 ** 2) + (n3 ** 2);
console.log("\n--- Resultado ---");
console.log(`A soma dos quadrados (${n1}², ${n2}², ${n3}²) é: ${somaQuadrados}`);