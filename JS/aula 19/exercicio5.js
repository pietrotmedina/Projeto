const salaEl = document.querySelector("#sala");
const lampadaEl = document.querySelector("#lampada");
const mensagemLuzEl = document.querySelector("#mensagem-luz");
const btnInterruptor = document.querySelector("#btn-interruptor");

let acesa = true;

btnInterruptor.addEventListener("click", () => {
  acesa = !acesa;

  salaEl.classList.toggle("apagada", !acesa);

  if (acesa) {
    lampadaEl.textContent = "💡";
    mensagemLuzEl.textContent = "A luz está acesa.";
    btnInterruptor.textContent = "Desligar";
  } else {
    lampadaEl.textContent = "🔌";
    mensagemLuzEl.textContent = "A luz está apagada.";
    btnInterruptor.textContent = "Ligar";
  }
});
