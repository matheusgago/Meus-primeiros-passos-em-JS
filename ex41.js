const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Digite um número inteiro: "));
let resultado = numero * 2;


if (resultado > 30) {
    console.log("\n--- Resultado Permitido ---");
    console.log(`O resultado da multiplicação é: ${resultado}`);
} else {
   
    console.log("\nO resultado não é maior que 30, por isso não será exibido.");
}