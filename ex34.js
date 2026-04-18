const prompt = require('prompt-sync')();
let n1 = Number(prompt("Digite o 1º número: "));
let n2 = Number(prompt("Digite o 2º número: "));
let n3 = Number(prompt("Digite o 3º número: "));
let n4 = Number(prompt("Digite o 4º número: "));
console.log("\n--- Valores divisíveis por 2 OU 3 ---");

if (n1 % 2 === 0 || n1 % 3 === 0) {
    console.log(`${n1}`);
}
if (n2 % 2 === 0 || n2 % 3 === 0) {
    console.log(`${n2}`);
}
if (n3 % 2 === 0 || n3 % 3 === 0) {
    console.log(`${n3}`);
}
if (n4 % 2 === 0 || n4 % 3 === 0) {
    console.log(`${n4}`);
}