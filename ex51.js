console.log("--- Conversão de Celsius para Fahrenheit ---");
console.log("-------------------------------------------");

for (let celsius = 10; celsius <= 100; celsius += 10) {
    
   
    let fahrenheit = (celsius * 9 / 5) + 32;

    
    console.log(`${celsius}°C é igual a ${fahrenheit.toFixed(1)}°F`);
}