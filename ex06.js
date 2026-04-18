const prompt = require('prompt-sync')();
let A = prompt("Digite o valor da variável A: ");
let B = prompt("Digite o valor da variável B: ");
console.log(`\nAntes da troca: A = ${A}, B = ${B}`);

let temp = A; 
A = B; 
B = temp;       

console.log(`Após a troca: A = ${A}, B = ${B}`);