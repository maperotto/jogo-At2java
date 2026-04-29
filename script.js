var numeroSecreto = Math.floor(Math.random() * 20) + 1;
var tentativa = null;

while (tentativa !== numeroSecreto) {
  tentativa = Number(prompt("Adivinhe o numero entre 1 e 20:"));
  if (tentativa > numeroSecreto) {
    console.log("O numero digitado e maior que o numero secreto.");
  } else if (tentativa < numeroSecreto) {
    console.log("O numero digitado e menor que o numero secreto.");
  } else if (tentativa === numeroSecreto) {
    console.log("Voce acertou!");
  }
}

var opcoes = ["pedra", "papel", "tesoura"];
var escolhaUsuario = prompt("Escolha pedra, papel ou tesoura:");
var escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)];

console.log("Computador escolheu: " + escolhaComputador);

if (escolhaUsuario === escolhaComputador) {
  console.log("Empate!");
} else if (
  (escolhaUsuario === "pedra" && escolhaComputador === "tesoura") ||
  (escolhaUsuario === "papel" && escolhaComputador === "pedra") ||
  (escolhaUsuario === "tesoura" && escolhaComputador === "papel")
) {
  console.log("Voce venceu!");
} else {
  console.log("Computador venceu!");
}

var numeroTabuada = Number(prompt("Digite um numero para a tabuada:"));
for (var i = 1; i <= 10; i++) {
  console.log(numeroTabuada + " x " + i + " = " + numeroTabuada * i);
}

var linhas = Number(prompt("Digite o numero de linhas do triangulo:"));
var linhaAtual = "";
for (var j = 1; j <= linhas; j++) {
  linhaAtual += "*";
  console.log(linhaAtual);
}

var quantidadeTermos = Number(prompt("Digite a quantidade de termos:"));
var soma = 0;
var termo = "";
var exibicao = [];

for (var k = 1; k <= quantidadeTermos; k++) {
  termo += "1";
  soma += Number(termo);
  exibicao.push(termo);
}

console.log(exibicao.join(" + "));
var somaTexto = String(soma).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
console.log("A soma e: " + somaTexto);
