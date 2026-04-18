const prompt = require('prompt-sync')();
let n1 = Number(prompt("Digite a 1ª nota: "));
let n2 = Number(prompt("Digite a 2ª nota: "));
let n3 = Number(prompt("Digite a 3ª nota: "));
let n4 = Number(prompt("Digite a 4ª nota: "));
let media = (n1 + n2 + n3 + n4) / 4;
console.log(`\nMédia inicial: ${media.toFixed(1)}`);
if (media >= 7) {
    console.log("Situação: APROVADO!");
} else {

    console.log("Situação: EM EXAME (Média abaixo de 7)");

    let notaExame = Number(prompt("Digite a nota do exame: "));
    let novaMedia = (media + notaExame) / 2;
    
    console.log(`Nova média após exame: ${novaMedia.toFixed(1)}`);
    
    if (novaMedia >= 5) {
        console.log("Situação: APROVADO EM EXAME!");
    } else {
        console.log("Situação: REPROVADO.");
    }
    }