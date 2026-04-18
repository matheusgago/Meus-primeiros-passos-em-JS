const prompt = require('prompt-sync')();

let maior = null;
let menor = null;

console.log("--- Localizador de Maior e Menor ---");
console.log("(Digite um número negativo para sair)\n");


while (true) {
    let valor = parseInt(prompt("Informe um valor: "));

   
    if (valor < 0) {
        break;
    }

    
    if (maior === null && menor === null) {
        maior = valor;
        menor = valor;
    } else {
        
        if (valor > maior) {
            maior = valor;
        }
        if (valor < menor) {
            menor = valor;
        }
    }
}

console.log("\n--- Resultado Final ---");

if (maior !== null) {
    console.log(`O maior valor informado foi: ${maior}`);
    console.log(`O menor valor informado foi: ${menor}`);
} else {
    console.log("Nenhum valor positivo foi informado.");
}