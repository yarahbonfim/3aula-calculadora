//Selecionar os elementos do HTMl
const visor = document.querySelector(".result");
const botoes = document.querySelectorAll(".buttons button");
const listaHistorico = document.getElementById("listaHistorico");

//Variáveis para controlar o cálculo
let numeroAtual = "";
let primeiroNumero = null;
let operador = null;
let reiniciar = false;
let ultimoResultado = 0;// Para a função "Ans"

//Função para atualizar o visor
function atualizarVisor() {
    if (numeroAtual === "" || numeroAtual === "0") {
        visor.innerText = '0';
    } else {
        //Mostar o número com vírgula no visor para o usuario
        visor.innerText = numeroAtual.replace(".", ",");
    }
}

//Função para adicionar dígitos
function adicionarDigito(digito) {
    //Se o botoão for ponto ou vírgula, padronizamos para ponto (uso interno do js)
    if (digito === "," || digito === ".") {
        if (numeroAtual.includes(".")) return; // Evitar dois pontos
         digito = ".";
    }
}

if (operdor ==="+") {
    resultado=primeiroNumero + segndoNumero;
} else if (operador === "-") {
    resultado = primeiroNumero - segundoNumero;
}
