const coracoesEl = document.querySelector("#coracoes");
const mensagemEl = document.querySelector("#mensagem");
const btnDano = document.querySelector("#btn-dano");
const btnPocao = document.querySelector("#btn-pocao");
const btnRecomecar = document.querySelector("#btn-recomecar");

const MAX_VIDAS = 3;
let vidas = MAX_VIDAS;

function atualizarCoracoes() {
  const cheios = "❤️".repeat(vidas);
  const vazios = "🤍".repeat(MAX_VIDAS - vidas);
  coracoesEl.textContent = cheios + vazios;
}

btnDano.addEventListener("click", () => {
  if (vidas === 0) {
    return;
  }

  vidas -= 1;
  atualizarCoracoes();

  if (vidas === 0) {
    mensagemEl.textContent = "Game Over";
    mensagemEl.classList.add("game-over");
  } else {
    mensagemEl.textContent = "Ai! Você perdeu uma vida.";
    mensagemEl.classList.remove("game-over");
  }
});

btnPocao.addEventListener("click", () => {
  if (vidas === 0) {
    return;
  }

  if (vidas === MAX_VIDAS) {
    mensagemEl.textContent = "Suas vidas já estão cheias.";
    return;
  }

  vidas += 1;
  atualizarCoracoes();
  mensagemEl.textContent = "Você recuperou uma vida.";
  mensagemEl.classList.remove("game-over");
});

btnRecomecar.addEventListener("click", () => {
  vidas = MAX_VIDAS;
  atualizarCoracoes();
  mensagemEl.textContent = "Boa sorte!";
  mensagemEl.classList.remove("game-over");
});