const prompt = require('prompt-sync')();
let raio = Number(prompt("Digite o valor do raio da circunferência: "));
let area = Math.PI * (raio ** 2);
console.log("\n--- Cálculo da Área ---");
console.log(`Raio inserido: ${raio}`);
console.log(`A área da circunferência é: ${area.toFixed(2)}`);
