let kmRetirada = Number(prompt("Km na retirada:"));
let kmDevolucao = Number(prompt("Km na devolução:"));
let litrosReabastecidos = Number(prompt("Litros reabastecidos:"));

let distancia = kmDevolucao - kmRetirada;
let consumoMedio = distancia / litrosReabastecidos;

console.log("Distância percorrida: " + distancia + " km");
console.log("Consumo médio: " + consumoMedio.toFixed(1) + " km/l");