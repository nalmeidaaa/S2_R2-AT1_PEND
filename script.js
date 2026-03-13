let btnAlterar = document.querySelector("#btnAlterar");
let mensagem = document.querySelector("#mensagem");

btnAlterar.addEventListener("click", () => {
    mensagem.innerText = 'Texto alterado com javascript!'
    mensagem.className = 'text-success fw-bold'
})