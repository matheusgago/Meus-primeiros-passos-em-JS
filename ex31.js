
const prompt = require('prompt-sync')();
console.log("--- Equação de 2º Grau (ax² + bx + c = 0) ---");
let a = Number(prompt("Digite o valor de 'a': "));
let b = Number(prompt("Digite o valor de 'b': "));
let c = Number(prompt("Digite o valor de 'c': "));
let delta = (b ** 2) - (4 * a * c);
console.log(`\nDelta calculado: ${delta}`);
if (a === 0) {
    console.log("Erro: Se 'a' é igual a zero, não é uma equação de segundo grau.");
} else if (delta < 0) {
    console.log("Resultado: A equação não possui raízes reais (Delta negativo).");
} else {
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log(`Raiz x1: ${x1.toFixed(2)}`);
    console.log(`Raiz x2: ${x2.toFixed(2)}`);
}