const prompt = require('prompt-sync')();
let fahrenheit = Number (prompt(" Digite a temperatura em fahrenheit:"));
let celcius = (fahrenheit - 32) * 5/9;
console.log(`Resultado em celcius: ${celcius.toFixed(2)}`);

