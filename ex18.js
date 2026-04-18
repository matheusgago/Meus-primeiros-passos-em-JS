const prompt = require('prompt-sync')();
console.log("--- Apuração de Votos ---");
let candidatoA = parseInt(prompt("Votos válidos para o Candidato A: "));
let candidatoB = parseInt(prompt("Votos válidos para o Candidato B: "));
let nulos = parseInt(prompt("Quantidade de votos nulos: "));
let brancos = parseInt(prompt("Quantidade de votos em branco: "));

let totalEleitores = candidatoA + candidatoB + nulos + brancos;

let percA = (candidatoA / totalEleitores) * 100;
let percB = (candidatoB / totalEleitores) * 100;
let percNulos = (nulos / totalEleitores) * 100;
let percBrancos = (brancos / totalEleitores) * 100;

console.log("\n--- Resultado da Eleição ---");
console.log(`Total de Eleitores: ${totalEleitores}`);
console.log(`------------------------------`);
console.log(`Candidato A: ${percA.toFixed(2)}%`);
console.log(`Candidato B: ${percB.toFixed(2)}%`);
console.log(`Votos Nulos: ${percNulos.toFixed(2)}%`);
console.log(`Votos Brancos: ${percBrancos.toFixed(2)}%`);