const prompt = require('prompt-sync')();

let distancia = Number(prompt("Digite a distância percorrida (km): "));
let consumo = Number(prompt("Digite o consumo do veículo (km/l): "));


let litrosGastos = distancia / consumo;

console.log(`\n--- Relatório da Viagem ---`);
console.log(`Distância: ${distancia} km`);
console.log(`Consumo: ${consumo} km/l`);
console.log(`Total de combustível gasto: ${litrosGastos.toFixed(2)} litros`);