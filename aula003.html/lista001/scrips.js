* Solicite ao usuário seu nome e sobrenome. Exiba uma mensagem com o 
nome completo. Ex: Meu primeiro nome é [nome] e sobrenome é 
[sobrenome]. Nome completo é 

let nome = prompt("qual o nome do individuo:");
let sobrenome = prompt("Qual sobrenome do individuo:");
let nomeCompleto = `${nome} ${sobrenome}`;

alert(`Meu primeiro nome é ${nome} e sobrenome é ${sobrenome}. Nome completo é ${nome} ${sobrenome}.`)







/* Pergunte ao usuário seu nome e sua cor favorita. Mostre uma mensagem 
personalizada usando essas informações. Ex: Meu nome é [nome] e minha 
cor favorita é [cor]. */

let nome = prompt("qual o nome do individuo:");
let cor = prompt("Qual a cor favorita do individuo:");

alert(`Meu nome é ${nome} e minha cor favorita é ${cor}.`)







/*Pergunte ao usuário um número. Exiba o número que vem antes dele.*/

let numero = prompt("Digite um número:");
let numeroAnterior = parseInt(numero) - 1;

alert(`O número que vem antes de ${numero} é ${numeroAnterior}.`)










/* Pergunte ao usuário um número. Exiba o número que vem depois dele. */

let numero = prompt("Digite um número:");
let numeroPosterior = parseInt(numero) + 1;

alert(`O número que vem depois de ${numero} é ${numeroPosterior}.`)





/* Pergunte ao usuário um número. Exiba o dobro desse número. */

let numero = prompt("Digite um número:");
let dobro = parseInt(numero) * 2;
alert(`O dobro de ${numero} é ${dobro}.`)






/* Pergunte ao usuário um número. Exiba a metade desse número */


let numero = prompt("Digite um número:");
let metade = parseInt(numero) / 2;

alert(`A metade de ${numero} é ${metade}.`)    




/* Pergunte ao usuário um valor em dólares. Exiba o valor convertido em 
reais (utilize uma taxa de câmbio fixa, por exemplo, 5.30). */


let valorDolar = prompt("Digite um valor em dólares:");
let taxaCambio = 5.30;
let valorReal = parseFloat(valorDolar) * taxaCambio;

alert(`O valor em reais é R$ ${valorReal.toFixed(2)}.`)





/*Pergunte ao usuário um valor em reais. Exiba o valor convertido em 
dólares (utilize uma taxa de câmbio fixa, por exemplo, 5.30.*/

let valorReal = prompt("Digite um valor em reais:");
let taxaCambio = 5.30;
let valorDolar = parseFloat(valorReal) / taxaCambio;

alert(`O valor em dólares é $ ${valorDolar.toFixed(2)}.`)





/* Pergunte ao usuário dois valores e exiba esses valores trocados.*/

let valor1 = prompt("Digite o primeiro valor:");
let valor2 = prompt("Digite o segundo valor:");
let valor1Trocado = valor2;
let valor2Trocado = valor1;

alert(`Os valores trocados são: ${valor1Trocado} e ${valor2Trocado}.`);



/*Pergunte ao usuário o valor do lado de um quadrado. Exiba a área desse 
quadrado.*/

let lado = prompt("Digite o valor do lado do quadrado:");
let area = parseFloat(lado) * parseFloat(lado); 

alert(`A área do quadrado é ${area}.`)



/*Pergunte ao usuário a largura e a altura de um retângulo. Exiba a área 
desse retângulo.*/

let largura = prompt("Digite a largura do retângulo:");
let altura = prompt("Digite a altura do retângulo:");
let areaRetangulo = parseFloat(largura) * parseFloat(altura);

alert(`A área do retângulo é ${areaRetangulo}.`)



/*Pergunte ao usuário um número e exiba a tabuada desse número de 1 a 10.*/

let numero = prompt("Digite um número para ver a tabuada:");
let tabuada = "";
for (let i = 1; i <= 10; i++) {
    tabuada += `${numero} x ${i} = ${parseInt(numero) * i}\n`;
}
alert(`Tabuada de ${numero}:\n${tabuada}`); 



/*Pergunte ao usuário quatro valores. Exiba a média simples deles.*/

let valor1 = prompt("Digite o primeiro valor:");
let valor2 = prompt("Digite o segundo valor:");
let valor3 = prompt("Digite o terceiro valor:");
let valor4 = prompt("Digite o quarto valor:");

let media = (parseFloat(valor1) + parseFloat(valor2) + parseFloat(valor3) + parseFloat(valor4)) / 4;

alert(`A média simples dos valores é ${media}.`)    



/*Pergunte ao usuário o valor de um salário e o valor de um bônus. Exiba o 
valor total com o bônus incluído.*/

let salario = prompt("Digite o valor do salário:");
let bonus = prompt("Digite o valor do bônus:");
let salarioTotal = parseFloat(salario) + parseFloat(bonus);     

alert(`O valor total com o bônus incluído é R$ ${salarioTotal}.`)



/*Pergunte ao usuário a base e a altura de um triângulo. Exiba a área desse 
triângulo.*/

let base = prompt("Digite a base do triângulo:");
let altura = prompt("Digite a altura do triângulo:");
let areaTriangulo = (parseFloat(base) * parseFloat(altura)) / 2;    

alert(`A área do triângulo é ${areaTriangulo}.`)




