let preco = Number(prompt("Preço:"));
let parcelas = Number(prompt("Parcelas:"));

let valorParcela = preco / parcelas;

console.log(parcelas + "x de R$ " + valorParcela.toFixed(2));