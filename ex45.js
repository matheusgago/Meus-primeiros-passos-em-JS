let somaPares = 0;

console.log("Calculando a soma dos números pares de 1 a 500...");


for (let i = 2; i <= 500; i += 2) {
    
    somaPares += i;
}

console.log("\n--- Resultado ---");
console.log(`O somatório dos valores pares de 1 a 500 é: ${somaPares}`);