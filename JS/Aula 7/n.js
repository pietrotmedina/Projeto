const emailCadastrado = "usuario@email.com";
const senhaCadastrada = "123456";

const emailInformado = prompt("Digite seu e-mail:");
const senhaInformada = prompt("Digite sua senha:");

const acessoLiberado = emailInformado === emailCadastrado && senhaInformada === senhaCadastrada;

console.log(`Acesso liberado? ${acessoLiberado}`);