const prompt = require('prompt-sync')();
let a = parseInt(prompt("Digite o primeiro número: "));
let b = parseInt(prompt("Digite o segundo número: "));
let c = parseInt(prompt("Digite o terceiro número: "));
console.log(`\nValores originais: ${a}, ${b}, ${c}`);
let temp;
if (a > b) {
    temp = a;
    a = b;
    b = temp;
}
if (a > c) {
    temp = a;
    a = c;
    c = temp;
}
if (b > c) {
    temp = b;
    b = c;
    c = temp;
}
console.log(`Valores em ordem crescente: ${a}, ${b}, ${c}`);