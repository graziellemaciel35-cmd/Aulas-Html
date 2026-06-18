let idade = Number(prompt("Digite a sua idade: "))
let habilitado = prompt("Você tem habilitação? 
    1 - Sim
    2 - Não
''

if (habilitado == "1") {
    habilitado = true
}else {
    habilitado = false
}

if (idade >= 18 && habilitado == true) {
    alert('Pode dirigir !')
}else {
    alert('Não pode dirigir!')
}   