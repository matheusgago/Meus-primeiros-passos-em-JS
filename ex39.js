const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Digite um número inteiro: "));

if (numero % 3 === 0 && numero % 5 === 0) {
    console.log(`O número ${numero} é múltiplo de 3 e 5 ao mesmo tempo!`);
} else {
    console.log("Este número não atende aos dois critérios simultaneamente.");
}