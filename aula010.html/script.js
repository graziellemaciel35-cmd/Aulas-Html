let botaoMudaTexto = document.querySelector('#botaoMudaTexto')
let titulo= document.querySelector('#titulo')

function mudaTexto() {
    titulo.innerHTML = "Bigas"
}

botaoMudaTexto.addEventListener('click', mudaTexto)

