const prompt = require('prompt-sync')();
let num1 = Number(prompt("Digite o primeiro número: "));
let num2 = Number(prompt("Digite o segundo número: "));
let diferenca;
if (num1 > num2);
else 
    diferenca = num2 - num1;
console.log("\n--- Resultado ---");
console.log(`A diferença entre o maior e o menor valor é: ${diferenca}`);