const prompt = require('prompt-sync')();
let n1 = parseInt(prompt("Digite o 1º número: "));
let n2 = parseInt(prompt("Digite o 2º número: "));
let n3 = parseInt(prompt("Digite o 3º número: "));
let n4 = parseInt(prompt("Digite o 4º número: "));
let n5 = parseInt(prompt("Digite o 5º número: "));
let maior = n1;
let menor = n1;
let outrosNumeros = [n2, n3, n4, n5];

outrosNumeros.forEach((num) => {
    if (num > maior) {
        maior = num;
    }
    if (num < menor) {
        menor = num;
    }
});
console.log("\n--- Resultado da Análise ---");
console.log(`O MAIOR valor digitado foi: ${maior}`);
console.log(`O MENOR valor digitado foi: ${menor}`);