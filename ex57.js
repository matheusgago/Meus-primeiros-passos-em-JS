const prompt = require('prompt-sync')();

let areaTotal = 0;
let continuar;

console.log("--- Calculadora de Área Residencial ---");

do {
    console.log("\nNovo cômodo:");
    
    let nome = prompt("Nome do cômodo (ex: Sala, Cozinha): ");
    let largura = Number(prompt(`Largura da ${nome} (m): `));
    let comprimento = Number(prompt(`Comprimento da ${nome} (m): `));

    let areaComodo = largura * comprimento;
    
    areaTotal += areaComodo;

    console.log(`Área da ${nome}: ${areaComodo.toFixed(2)}m²`);

    continuar = prompt("Deseja adicionar outro cômodo? (S/N): ").toUpperCase();

} while (continuar !== "N" && continuar !== "NÃO"); 
console.log("\n-------------------------------------------");
console.log(`Área Total da Residência: ${areaTotal.toFixed(2)}m²`);
console.log("-------------------------------------------");