const prompt = require('prompt-sync')();
let v1 = Number(prompt("Digite o 1º valor: "));
let v2 = Number(prompt("Digite o 2º valor: "));
let v3 = Number(prompt("Digite o 3º valor: "));

let somaTotal = v1 + v2 + v3;
if (somaTotal > 100) {
    console.log("\n--- Resultado ---");
    console.log(`A soma dos valores é: ${somaTotal}`);
} else {

    console.log("\nA soma não ultrapassou 100, por isso o resultado não será exibido.");
}