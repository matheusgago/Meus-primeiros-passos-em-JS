const prompt = require('prompt-sync')();


let num1 = parseInt(prompt("Digite o dividendo (número a ser dividido): "));
let num2 = parseInt(prompt("Digite o divisor (número que divide): "));


let resultado = 0;
let dividendo = num1;
let divisor = num2;


if (divisor === 0) {
    console.log("Erro: Não é possível dividir por zero.");
} else {
    
    while (dividendo >= divisor) {
        dividendo = dividendo - divisor;
        resultado++; 
    }


    console.log("\n--- Resultado da Divisão Inteira ---");
    console.log(`${num1} dividido por ${num2} é igual a: ${resultado}`);
    console.log(`O resto da divisão é: ${dividendo}`);
}