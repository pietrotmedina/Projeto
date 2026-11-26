let nome = prompt("Nome:");
let sobrenome = prompt("Sobrenome:");

let email = nome.toLowerCase() + "." + sobrenome.toLowerCase().replace(/ /g, ".") + "@aluno.ifsp.edu.br";

console.log(email);