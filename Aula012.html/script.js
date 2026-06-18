/* Quando clicar no botão ativar o fundo da tela fica escura e as loetras ficam brancas, e quando clicar novamente o fundo volta a ser branco e as letras ficam pretas */

let botaoTrocaTema = document.getElementById("BotaoTrocaTema")
let body = document.querySelector("body")

function TrocaTema() {
    body.classList.toggle("dark-mode")

    if (botaoTrocaTema.textContent == "Ativar") {
        botaoTrocaTema.textContent = "Desativar"
    } else {
        botaoTrocaTema.textContent = "Ativar"
    }
}

botaoTrocaTema.addEventListener("click", TrocaTema)