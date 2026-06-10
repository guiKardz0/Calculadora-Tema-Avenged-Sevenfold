/*referência para o campo de tela (display)*/

const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}

/*Função para limpar a tela (display)*/
function limparTela(){
    tela.value = ""
}

/*Função para o botão delete*/
function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

/*Função para os operadores*/

function calcularResultado(){

    try{
        tela.value = eval(tela.value)
    }
    catch(Erro){
        tela.value = "Syntax Error"
    }
}

/*Função para possibilitar digitação pelo teclado*/

document.addEventListener("keydown", function(evento){
        const tecla = evento.key
        if("0123456789/*+-.".includes(tecla)){
            adicionarValor(tecla) 
        }
        if(tecla === "Enter" || tecla === "="){
            calcularResultado()
        }
        if(tecla === "Backspace"){
            apagarUltimo()
        }
        if(tecla === "Escape"){
            limparTela()
        }
    })
