const n1 = Number(prompt("Digite o primeiro número:"));
const n2 = Number(prompt("Digite o segundo número:"));
const n3 = Number(prompt("Digite o terceiro número:"));

const primeiroEhMaior = n1 > n2 && n1 > n3;

console.log(`O primeiro número é o maior dos três? ${primeiroEhMaior}`);