const prompt = require('prompt-sync')();
let base = parseInt(prompt("Digite o valor da base: "));
let expoente = parseInt(prompt("Digite o valor do expoente: "));
let resultado = base ** expoente;
console.log("\n--- Resultado da Potenciação ---");
console.log(`${base} elevado a ${expoente} é igual a: ${resultado}`);