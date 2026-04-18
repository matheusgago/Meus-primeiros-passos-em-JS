const prompt = require('prompt-sync')();
let numero = parseInt(prompt("Digite um número inteiro: "));
if (numero % 2 === 0) {
    console.log(`O número ${numero} é PAR.`);
} else {
    console.log(`O número ${numero} é ÍMPAR.`);
}