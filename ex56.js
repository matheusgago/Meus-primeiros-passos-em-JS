console.log("--- Fatorial dos Números Ímpares (1 a 100) ---");

for (let impar = 1; impar <= 100; impar += 2) {
    
   
    let fatorial = 1n; 

    
    for (let j = 1n; j <= BigInt(impar); j++) {
        fatorial = fatorial * j;
    }

    
    console.log(`Fatorial de ${impar}: ${fatorial.toString()}`);
    console.log("-------------------------------------------");
}