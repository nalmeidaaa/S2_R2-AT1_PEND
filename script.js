let valor = document.getElementById("inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.getElementById("mensagem");
let valorArmazenado

// Criei um novo item
// Para eu adicionar o item na página, preciso dizer onde ele vai ficar na página:
let item = document.querySelector("#listaTarefas");
let novoItem

btnAdicionar.addEventListener("click", () => {
    valorArmazenado = valor.value

    if (valorArmazenado) {
        novoItem = document.createElement("li");
        novoItem.innerText = valorArmazenado
        item.appendChild(novoItem);
        // .appendChild adiciona elemento filho ao final do elemento pai.
        mensagem.innerText = "Tarefa adicionada com sucesso!"
        mensagem.className = "text-success fw-bold";
        valor.value = ""
    } else {
        mensagem.innerText = "Tarefa vazia!"
        mensagem.className = "text-danger fw-bold";
    }
})