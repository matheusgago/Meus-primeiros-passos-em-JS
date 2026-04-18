const prompt = require('prompt-sync')();
let valor = parseInt(prompt("Digite um valor entre 1 e 9: "));
if (valor >= 1 && valor <= 9) {
    console.log("O valor está na faixa permitida.");
} else {
    console.log("O valor está fora da faixa permitida.");
}