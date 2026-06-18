let btnSoma = document.querySelector("#btnSoma")
let primeiroInput = document.querySelector("#primeironumero")
let segundoInput = document.querySelector("#segundonumero")
let apresentaResultado = document.querySelector("#resultado")

function soma() {
    let resultado = Number(primeiroInput.value) + Number(segundoInput.value)
    alert(resultado)
    apresentaResultado.innerHTML = `Resupltado: ${resultado}`
}

btnSoma.addEventListener("click", soma) 
