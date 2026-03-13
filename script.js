let valor = document.getElementById("inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.getElementById("mensagem");
let lista = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
    let tarefa = valor.value;

    if (tarefa) {
        // Criando os elementos
        let novoLi = document.createElement("li");
        let novoLabel = document.createElement("label");
        let checkbox = document.createElement("input");
        let btnRemover = document.createElement("button");

        // Configurando o Li (Flexbox para alinhar tudo na linha)
        novoLi.className = "list-unstyled d-flex align-items-center justify-content-between mb-2";

        // Configurando Checkbox e Texto (dentro da Label)
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input me-2"; // me-2 dá espaço à direita

        novoLabel.className = "form-check-label flex-grow-1"; // Faz o texto ocupar o espaço restante
        novoLabel.appendChild(checkbox);
        novoLabel.append(tarefa); // Adiciona o texto após o checkbox

        // Configurando Botão Remover
        btnRemover.className = "btn btn-danger btn-sm ms-2";
        btnRemover.textContent = "Remover";
        btnRemover.onclick = () => {
            novoLi.remove()
        };

        // Montando a estrutura e adicionando na tela
        novoLi.appendChild(novoLabel);
        novoLi.appendChild(btnRemover);
        lista.appendChild(novoLi);

        mensagem.innerText = "Tarefa adicionada!";
        mensagem.className = "text-success fw-bold";
        valor.value = "";

        checkbox.addEventListener("click", () => {
            if (checkbox.checked) {
                novoLabel.classList.add("text-success"); // Verde se marcado
                novoLabel.style.textDecoration = "line-through"; // risca o texto
            } else {
                novoLabel.classList.remove("text-success"); // Volta ao normal
                novoLabel.style.textDecoration = "none";
            }
        });
    } else {
        mensagem.innerText = "Digite algo primeiro!";
        mensagem.className = "text-danger fw-bold";
    }
});