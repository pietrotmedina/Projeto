const inputNome = document.querySelector("#input-nome");
const inputCargo = document.querySelector("#input-cargo");
const selectInscricao = document.querySelector("#select-inscricao");

const faixaCracha = document.querySelector("#faixa-cracha");
const nomeCracha = document.querySelector("#nome-cracha");
const cargoCracha = document.querySelector("#cargo-cracha");

function atualizarCracha() {
  const nome = inputNome.value.trim();
  const cargo = inputCargo.value.trim();
  const tipo = selectInscricao.value;

  nomeCracha.textContent = nome !== "" ? nome : "Seu nome aqui";
  cargoCracha.textContent = cargo !== "" ? cargo : "Seu cargo";
  faixaCracha.textContent = tipo;

  faixaCracha.classList.toggle("palestrante", tipo === "Palestrante");
  faixaCracha.classList.toggle("organizacao", tipo === "Organização");
}

inputNome.addEventListener("input", atualizarCracha);
inputCargo.addEventListener("input", atualizarCracha);
selectInscricao.addEventListener("change", atualizarCracha);
