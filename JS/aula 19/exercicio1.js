const inputCasa = document.querySelector("#input-casa");
const inputVisitante = document.querySelector("#input-visitante");
const btnConfigurar = document.querySelector("#btn-configurar");

const nomeCasaEl = document.querySelector("#nome-casa");
const nomeVisitanteEl = document.querySelector("#nome-visitante");
const golsCasaEl = document.querySelector("#gols-casa");
const golsVisitanteEl = document.querySelector("#gols-visitante");

const btnGolCasa = document.querySelector("#btn-gol-casa");
const btnGolVisitante = document.querySelector("#btn-gol-visitante");
const btnZerar = document.querySelector("#btn-zerar");

let golsCasa = 0;
let golsVisitante = 0;

function atualizarPlacar() {
  golsCasaEl.textContent = golsCasa;
  golsVisitanteEl.textContent = golsVisitante;
}

btnConfigurar.addEventListener("click", () => {
  const nomeCasaDigitado = inputCasa.value.trim();
  const nomeVisitanteDigitado = inputVisitante.value.trim();

  if (nomeCasaDigitado !== "") {
    nomeCasaEl.textContent = nomeCasaDigitado;
  }

  if (nomeVisitanteDigitado !== "") {
    nomeVisitanteEl.textContent = nomeVisitanteDigitado;
  }
});

btnGolCasa.addEventListener("click", () => {
  golsCasa += 1;
  atualizarPlacar();
});

btnGolVisitante.addEventListener("click", () => {
  golsVisitante += 1;
  atualizarPlacar();
});

btnZerar.addEventListener("click", () => {
  golsCasa = 0;
  golsVisitante = 0;
  atualizarPlacar();
});
