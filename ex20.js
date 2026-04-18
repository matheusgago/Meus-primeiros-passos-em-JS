const prompt = require('prompt-sync')();


let distanciaKm = Number(prompt("Digite a distância percorrida (em km): "));
let tempoHoras = Number(prompt("Digite o tempo gasto (em horas): "));
let velocidadeMS = (distanciaKm / tempoHoras) / 3.6;

console.log("\n--- Resultado do Cálculo ---");
console.log(`Velocidade do projétil: ${velocidadeMS.toFixed(2)} m/s`);