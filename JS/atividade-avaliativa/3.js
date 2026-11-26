let largura = Number(prompt("Largura:"));
let comprimento = Number(prompt("Comprimento:"));
let precoMetroQuadrado = Number(prompt("Preço do m²:"));

let area = largura * comprimento;
let valorTerreno = area * precoMetroQuadrado;

console.log("Área: " + area + " m²");
console.log("Valor do terreno: R$ " + valorTerreno.toFixed(2));