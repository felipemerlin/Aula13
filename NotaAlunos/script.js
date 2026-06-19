let listaNotas = [];

function processarDadosDaTurma(){
    let qtdAprovados = 0;
    let qtdRecuperacao = 0;   
    let somaNotas = 0;

    for(let i = 0; i < listaNotas.length; i++){
        if(listaNotas[i] >= 7){
            qtdAprovados++
        }
        else{
            qtdRecuperacao++
        }
        somaNotas += listaNotas[i]
    }


    let mediaTurma = somaNotas/listaNotas.length
    let resultado = document.getElementById("resultado");
    resultado.innerText = `Total de notas: ${listaNotas.length}\n Aprovados: ${qtdAprovados}\n Recuperação: ${qtdRecuperacao}\n Média da turma: ${mediaTurma.toFixed(2)}`
}

function cadastrarNota(){
    let input = document.getElementById("notaInput");
    let nota = parseFloat(input.value);

    if(nota >= 0  && nota <= 10 && !isNaN(nota)){
        listaNotas.push(nota);
        input.value = "";
        processarDadosDaTurma()
    }
    else{
        alert("Digite uma nota válida entre 0 e 10")
    }
}