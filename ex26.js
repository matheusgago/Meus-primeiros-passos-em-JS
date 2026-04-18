const prompt = require('prompt-sync')();
let num1 = Number(prompt("Digite o primeiro número: "));
let num2 = Number(prompt("Digite o segundo número: "));
let divisao = num1 / num2;
let resultadoQuadrado = divisao ** 2;
console.log ("\n--- Resultado ---");
console.log (`O quadrado da divisão de ${num1} por ${num2} é: ${Math.floor(resultadoQuadrado)}`);
