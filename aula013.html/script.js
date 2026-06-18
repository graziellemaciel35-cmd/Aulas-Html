let dinheiro = 5000
alert(dinheiro.toLocaleString("pt-Br", {style: "currency", currency: "BRL",
})) /*O método toLocaleString() é usado para formatar um número de acordo com as convenções de um idioma específico. No exemplo, o número 5000 será formatado como moeda brasileira (BRL), exibindo o símbolo "R$" e os separadores de milhar e decimal apropriados para o português do Brasil. O resultado do alert será algo como "R$ 5.000,00".*/


let fruta = "Laranja"
alert(fruta.length)  /*A propriedade length retorna o número de caracteres de uma string. No caso, a palavra "Laranja" tem 8 caracteres, então o alert exibirá o número 8.*/


function ex10() {
    parseFloat(document.getElementById("num1").value) /*A função parseFloat() é usada para converter uma string em um número de ponto flutuante. No exemplo, o valor obtido do elemento com id "num1" será convertido para um número decimal. Se o valor não puder ser convertido, a função retornará NaN (Not a Number).*/
    let valor = 
    parseFloat formatado = valor.toLocaleString("pt-Br", {style: "currency", currency: "BRL",})
    document.getElementById("resultado").innerHTML = formatado /*O método toLocaleString() é usado para formatar um número de acordo com as convenções de um idioma específico. No exemplo, o número obtido do elemento com id "num1" será formatado como moeda brasileira (BRL), exibindo o símbolo "R$" e os separadores de milhar e decimal apropriados para o português do Brasil. O resultado formatado será então exibido no elemento com id "resultado".*/
}

function converterMaiuscula() {
    let texto = document.getElementById("textoMaior").value;
    document.getElementById("resultadoMaiuscula").innerHTML = texto.toUpperCase();
}

function 