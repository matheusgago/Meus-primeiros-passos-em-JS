const prompt = require('prompt-sync')();

let salarioMensal = Number(prompt("Digite o valor do salário mensal: "));
let porcentagemAumento = Number(prompt("Digite a porcentagem de aumento: "));

let valorAumento = salarioMensal * (porcentagemAumento / 100);
let novoSalario = salarioMensal + valorAumento;

console.log("\n--- Reajuste Salarial ---");
console.log(`Salário Original: R$ ${salarioMensal.toFixed(2)}`);
console.log(`Aumento Concedido (${porcentagemAumento}%): R$ ${valorAumento.toFixed(2)}`);
console.log(`Novo Salário: R$ ${novoSalario.toFixed(2)}`);
