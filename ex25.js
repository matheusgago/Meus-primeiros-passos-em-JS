const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Digite um número inteiro: "));
let antecessor = numero - 1;
let sucessor = numero + 1;
console.log("\n--- Vizinhos do Número ---");
console.log(`Antecessor: ${antecessor}`);
console.log(`Número digitado: ${numero}`);
console.log(`Sucessor: ${sucessor}`);