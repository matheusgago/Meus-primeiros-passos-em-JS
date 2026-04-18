const prompt = require('prompt-sync')();
let pes = Number(prompt("Digite a medida em pés (ft): "));
let metros = pes * 0.3048;
console.log("\n--- Conversão de Medidas ---");
console.log(`${pes} pés equivalem a: ${metros.toFixed(4)} metros`);