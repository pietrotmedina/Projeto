let pessoas = Number(prompt("Pessoas:"));
let pedacosPorPessoa = Number(prompt("Pedaços por pessoa:"));

let totalPedacos = pessoas * pedacosPorPessoa;
let pizzasAPedir = Math.ceil(totalPedacos / 8);
let pedacosSobram = totalPedacos % 8;

console.log("Total de pedaços: " + totalPedacos);
console.log("Pizzas a pedir: " + pizzasAPedir);
console.log("Pedaços que sobram: " + pedacosSobram);