let nome = document.getElementById("nome");
let btnConfirmar = document.querySelector("#btnConfirmar");
let mensagem = document.querySelector("#mensagem");
let nomeArmazenado

btnConfirmar.addEventListener("click", () => {
    nomeArmazenado = nome.value

    if (nomeArmazenado) {
        mensagem.innerText = 'Bem-vindo(a), ' + nomeArmazenado + '!'
        mensagem.className = 'text-success fw-bold'
    }
})