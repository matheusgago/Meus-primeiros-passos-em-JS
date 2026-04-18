const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Digite um número inteiro: "));
console.log("\n--- Classificação ---");
if (numero > 0) {
    console.log(`O número ${numero} é POSITIVO.`);
} else if (numero < 0) {
    console.log(`O número ${numero} é NEGATIVO.`);
} else 
    console.log("O número digitado é NEUTRO (Zero).");