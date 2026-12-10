const dia = Number(prompt("Digite o dia:"));
const mes = Number(prompt("Digite o mês:"));

const dataValida = (dia >= 1 && dia <= 31) && (mes >= 1 && mes <= 12);

console.log(`Data válida? ${dataValida}`);
