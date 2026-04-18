const prompt = require('prompt-sync')();

let raio = Number(prompt("Insira o raio da base da lata (cm): "));
let altura = Number(prompt("Insira a altura da lata (cm): "));

// Cálculo: Pi * raio² * altura
let volume = Math.PI * Math.pow(raio, 2) * altura;

console.log(`O volume da lata de óleo é: ${volume.toFixed(2)} cm³`);