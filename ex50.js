
let anterior = 0;
let atual = 1;

console.log("--- Sequência de Fibonacci (até o 15º termo) ---");


console.log(`1º termo: ${anterior}`);
console.log(`2º termo: ${atual}`);
let i = 3;

while (i <= 15) {
    
    let proximo = anterior + atual;
    
    
    console.log(`${i}º termo: ${proximo}`);

 

    i++;
}