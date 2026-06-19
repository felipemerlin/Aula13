//  Enunciado
 
// Criar um programa que receba o nome e o preço de 5 produtos, armazene os nomes em um array e os preços em outro array. Depois calcular o total da compra, verificar se o cliente terá desconto e mostrar o desconto e mostrar o resultado.
 
// Regras
 
// Se o total for maior ou igual a R$ 200,00, aplicar 10% de desconto.
// Caso contrário, não aplicar desconto.

let nomes = [];
let precos = [];

function processarDados() {
    let conta = 0;

    for (let i = 0; i < precos.length; i++) {
        conta += precos[i];
    }

    if (conta >= 200) {
        conta = conta - (conta * 0.10);
    }

    let resultado = document.getElementById("resultado");

    resultado.innerText =
        `O preço total é de: R$ ${conta.toFixed(2)}
        ㅤ
         E os produtos são: ${nomes.join(", ")}`;   
}

function fazerLista() {
    let inputNome = document.getElementById("produtos");
    let inputPreco = document.getElementById("precos");

    let nomeProduto = inputNome.value.trim();
    let preco = parseFloat(inputPreco.value);

    if (nomeProduto === "") {
        alert("Digite o nome do produto.");
        return;
    }

    if (isNaN(preco)) {
        alert("Digite o preço do produto.");
        return;
    }

    nomes.push(nomeProduto);
    precos.push(preco);

    inputNome.value = "";
    inputPreco.value = "";
    inputNome.focus();

    processarDados();
}