

const prompt = require('prompt-sync')();


let somatorio = 0;
let contador = 0;
const limite = 10;

console.log(`--- Somatório e Média de ${limite} Valores ---`);

while (contador < limite) {
    
   
    let valor = Number(prompt(`Digite o ${contador + 1}º valor: `));

   
    
  
   
}

let media = somatorio / limite;


console.log("\n-------------------------------------------");
console.log(`Somatório Total: ${somatorio.toFixed(2)}`);
console.log(`Média dos Valores: ${media.toFixed(2)}`);