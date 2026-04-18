const prompt = require('prompt-sync')();


let base = Number(prompt("Digite o valor da base: "));
let expoente = Number(prompt("Digite o valor do expoente: "));

let potencia = base;


for (let i = 1; i < expoente; i++) {
    potencia = potencia * base;
}


if (expoente === 0) {
    potencia = 1;
}

console.log(`\n--- Resultado ---`);
console.log(`${base} elevado a ${expoente} é igual a: ${potencia}`);