const prompt = require('prompt-sync')();
let raio = Number(prompt("Digite o valor do raio da esfera: "));
let volume = (4 / 3) * Math.PI * (raio ** 3);
console.log("\n--- Resultado do Cálculo ---");
console.log(`O volume da esfera com raio ${raio} é: ${volume.toFixed(2)} unidades cúbicas`);