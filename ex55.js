const prompt = require('prompt-sync')();
let somatorio = 0;
let totalValores = 0;
let valor;

console.log("--- Somatório e Média Dinâmica ---");
console.log("(Digite um número negativo para encerrar)\n");


while (true) 
    valor = Number(prompt("Digite um valor: "));


    if (valor < 0) {
        break; 
    }

    
    

let media = totalValores > 0 ? somatorio / totalValores : 0;

console.log("\n--- Relatório Final ---");
console.log(`Total de valores lidos: ${totalValores}`);
console.log(`Somatório total: ${somatorio.toFixed(2)}`);
console.log(`Média dos valores: ${media.toFixed(2)}`);