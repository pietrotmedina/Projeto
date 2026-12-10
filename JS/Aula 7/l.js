const idade = Number(prompt("Digite a sua idade:"));
const classificacao = Number(prompt("Digite a classificação indicativa do filme:"));
const comResponsavel = confirm("Está acompanhado de um responsável?");

const podeAssistir = idade >= classificacao || comResponsavel;

console.log(`Pode assistir ao filme? ${podeAssistir}`);