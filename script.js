let valor = document.getElementById("inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.getElementById("mensagem");
let valorArmazenado

// Criei um novo item
// Para eu adicionar o item na página, preciso dizer onde ele vai ficar na página:
let item = document.querySelector("#listaTarefas");


btnAdicionar.addEventListener("click", () => {
    valorArmazenado = valor.value

    if (valorArmazenado) {
        let novoLi
        let novoBotao

        novoLi = document.createElement("li");
        novoLi.className = "d-flex justify-content-between align-items-center mb-2";
        novoLi.innerText = valorArmazenado

        item.appendChild(novoLi); // .appendChild adiciona elemento filho ao final do elemento pai.

        novoBotao = document.createElement("button"); // Crio um novo botão
        novoBotao.className = "btn btn-danger float-end" // Deixo ele vermelho no canto

        novoBotao.textContent = "Remover" // Escrevo o texto do botão (remover)
        novoLi.appendChild(novoBotao) // Adiciono o botão como elemento filho do novoLi

        mensagem.innerText = "Tarefa adicionada com sucesso!"
        mensagem.className = "text-success fw-bold";
        valor.value = ""

        novoBotao.addEventListener("click", () => {
            novoLi.remove(novoLi)
        })
    } else {
        mensagem.innerText = "Tarefa vazia!"
        mensagem.className = "text-danger fw-bold";
    }
})