const prompt = require('prompt-sync')();
let celsius = Number(prompt("Digite a temperatura em graus Celsius:"));
let fahrenheit = (celsius * 9/5) + 32;
console.log(`temperatura em fahrenheit:${fahrenheit}`);
