const prompt = require('prompt-sync')();
let nota1 = Number(prompt("Digite a 1ª nota: "));
let nota2 = Number(prompt("Digite a 2ª nota: "));
let nota3 = Number(prompt("Digite a 3ª nota: "));
let nota4 = Number(prompt("Digite a 4ª nota: "));
let media = (nota1 + nota2 + nota3 + nota4) / 4;
console.log("\n--- Boletim Escolar ---");
console.log(`Média Final: ${media.toFixed(1)}`);
if (media >= 5) {
    console.log("Status: APROVADO");
} else {
    console.log("Status: REPROVADO. .");
}