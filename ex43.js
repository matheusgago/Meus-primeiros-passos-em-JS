
const prompt = require('prompt-sync')();
let num = parseInt(prompt("De qual número você deseja ver a tabuada? "));
let multiplicador = 1;

console.log(`\n--- Tabuada do ${num} ---`);
while (multiplicador <= 10); {
    let produto = num * multiplicador;
    console.log(`${num} x ${multiplicador} = ${produto}`);
    }