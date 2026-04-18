let totalGraos = 0n; 
let quadro = 1;

console.log("Calculando o somatório de grãos no tabuleiro de xadrez...");


while (quadro <= 64) {
    
    
    let graosNoQuadro = 2n ** BigInt(quadro - 1);

    
    totalGraos = totalGraos + graosNoQuadro;

    quadro++;
}
console.log("\n--- Resultado Final ---");
console.log(`O total de grãos é: ${totalGraos.toString()}`);