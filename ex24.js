const prompt = require('prompt-sync')();
let base= Number(prompt("Digite a base: "));
let índice= Number(prompt("Digite o índice da raiz (ex: 2 para quadrada, 3 para cúbica): ")); 
let resultado = base ** (1 / indice);
console.log("\n--- Cálculo de Raiz ---");
console.log(`A raiz de índice ${indice} de ${base} é: ${resultado.toFixed(2)}`);
