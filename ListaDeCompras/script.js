let listaDeCompras = []
 
function atualizarTela(){
    let resultado = document.getElementById("resultado");
    resultado.innerText = listaDeCompras.join(", ");
}
 
function adicionarItem(){
    let input = document.getElementById("itemInput");
    let nomeItem = input.value;
 
    if(nomeItem != ""){
        listaDeCompras.push(nomeItem);
        input.value = "";
        input.focus();
 
    }
   
    atualizarTela();
}
 
function removerItem(){
    listaDeCompras.pop();
    atualizarTela(  )
}