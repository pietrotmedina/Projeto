const horas = Number(prompt("Digite as horas (0 a 23):"));
const minutos = Number(prompt("Digite os minutos (0 a 59):"));

const horarioValido = (horas >= 0 && horas <= 23) && (minutos >= 0 && minutos <= 59);

console.log(`Horário válido? ${horarioValido}`);