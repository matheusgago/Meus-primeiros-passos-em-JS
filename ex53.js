const prompt = require('prompt-sync')();

let somatorio = 0;

console.log("--- Somatório de 15 Fatoriais ---");


    let valor = parseInt(prompt(`Digite o ${i}º número: `));

    
    let fatorial = 1;

 
    for (let j = 1; j <= valor; j++) {
        fatorial = fatorial * j;
    }

  
    somatorio = somatorio + fatorial;
    
    console.log(`> Fatorial de ${valor} é ${fatorial}`);


console.log("\n-------------------------------------------");
console.log(`O somatório total das fatoriais é: ${somatorio}`);