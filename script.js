let valor = document.getElementById("valor");
let btnAdicionar = document.querySelector("#btnAdicionar");
let valorArmazenado

// Criei um novo item
// Para eu adicionar o item na página, preciso dizer onde ele vai ficar na página:
let item = document.querySelector(".lista");
let novoItem

btnAdicionar.addEventListener("click", () => {
    valorArmazenado = valor.value

    if (valorArmazenado) {
        novoItem = document.createElement("li");
        novoItem.innerText = valorArmazenado
        item.appendChild(novoItem);
        // .appendChild adiciona elemento filho ao final do elemento pai.
    }
})