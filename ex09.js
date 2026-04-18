const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Digite um número inteiro: "));
let quadrado = numero * numero;
console.log(`O quadrado de ${numero} é: ${quadrado}`);