const luzVermelha = document.querySelector("#luz-vermelha");
const luzAmarela = document.querySelector("#luz-amarela");
const luzVerde = document.querySelector("#luz-verde");
const estadoSemaforo = document.querySelector("#estado-semaforo");
const btnProximo = document.querySelector("#btn-proximo");

// 0 = verde, 1 = amarelo, 2 = vermelho
let etapa = 0;

function atualizarSemaforo() {
  luzVerde.classList.toggle("acesa", etapa === 0);
  luzAmarela.classList.toggle("acesa", etapa === 1);
  luzVermelha.classList.toggle("acesa", etapa === 2);

  if (etapa === 0) {
    estadoSemaforo.textContent = "Siga";
  } else if (etapa === 1) {
    estadoSemaforo.textContent = "Atenção";
  } else {
    estadoSemaforo.textContent = "Pare";
  }
}

btnProximo.addEventListener("click", () => {
  etapa = (etapa + 1) % 3;
  atualizarSemaforo();
});
