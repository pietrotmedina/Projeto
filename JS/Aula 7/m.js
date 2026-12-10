const idade = Number(prompt("Digite a sua idade:"));
const classificacao = Number(prompt("Digite a classificação indicativa do filme:"));
const comResponsavel = confirm("Está acompanhado de um responsável?");
const saldo = Number(prompt("Digite o saldo disponível:"));
const valorIngresso = Number(prompt("Digite o valor do ingresso:"));

const acessoLiberado = (idade >= classificacao || comResponsavel) && saldo >= valorIngresso;

console.log(`Acesso liberado? ${acessoLiberado}`);