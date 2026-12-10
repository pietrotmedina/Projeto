const pontosCasaEl = document.querySelector("#pontos-casa");
const pontosVisitanteEl = document.querySelector("#pontos-visitante");

let pontosCasa = 0;
let pontosVisitante = 0;

function atualizarPlacar() {
  pontosCasaEl.textContent = pontosCasa;
  pontosVisitanteEl.textContent = pontosVisitante;

  pontosCasaEl.classList.toggle("vencendo", pontosCasa > pontosVisitante);
  pontosVisitanteEl.classList.toggle("vencendo", pontosVisitante > pontosCasa);
}

function somarCasa(pontos) {
  pontosCasa += pontos;
  atualizarPlacar();
}

function somarVisitante(pontos) {
  pontosVisitante += pontos;
  atualizarPlacar();
}

function casaMais1() {
  somarCasa(1);
}

function casaMais2() {
  somarCasa(2);
}

function casaMais3() {
  somarCasa(3);
}

function visitanteMais1() {
  somarVisitante(1);
}

function visitanteMais2() {
  somarVisitante(2);
}

function visitanteMais3() {
  somarVisitante(3);
}

document.querySelector("#casa-mais-1").addEventListener("click", casaMais1);
document.querySelector("#casa-mais-2").addEventListener("click", casaMais2);
document.querySelector("#casa-mais-3").addEventListener("click", casaMais3);

document.querySelector("#visitante-mais-1").addEventListener("click", visitanteMais1);
document.querySelector("#visitante-mais-2").addEventListener("click", visitanteMais2);
document.querySelector("#visitante-mais-3").addEventListener("click", visitanteMais3);